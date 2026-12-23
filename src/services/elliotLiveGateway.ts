import http from 'http';
import express from 'express';
import { WebSocketServer, WebSocket } from 'ws';
import {
  GoogleGenAI,
  LiveServerMessage,
  Modality,
  Content,
  GenerateContentResponse,
  EndSensitivity,
  StartSensitivity,
} from '@google/genai';
import {
  ELLIOT_FUNCTION_DECLARATIONS,
  ELLIOT_SYSTEM_INSTRUCTION,
  executeElliotTool,
  VisitorActionReceipt,
} from './elliotAgent';
import {
  bookDiscoveryCall,
  checkCalendarAvailability,
  saveLeadToCompCrm,
} from './compCrmService';
import { clientIp, createLimiter, isOwnOrigin, rateLimit } from './requestGuards';

const MAX_LIVE_CALLS = 10;
const MAX_CALL_MS = 15 * 60 * 1000;

function getGenAIClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is missing. Please check your environment configuration.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isTransientDemandError(err: any): boolean {
  const raw = String(err?.message || err || '').toLowerCase();
  return (
    raw.includes('503') ||
    raw.includes('unavailable') ||
    raw.includes('high demand') ||
    raw.includes('overloaded') ||
    raw.includes('429') ||
    raw.includes('resource_exhausted')
  );
}

function formatFriendlyErrorMessage(err: any): string {
  const raw = String(err?.message || err || '');
  if (isTransientDemandError(err)) {
    return 'High traffic detected on the primary voice channel. Automatically switching to backup channel...';
  }
  try {
    const parsed = JSON.parse(raw);
    if (parsed?.error?.message) {
      return String(parsed.error.message);
    }
  } catch {
    // not JSON
  }
  return raw || 'Unable to process request right now.';
}

/**
 * Multi-model generateContent with automatic exponential backoff across:
 * 1. gemini-3.8-flash
 * 2. gemini-flash-latest
 * 3. gemini-3.1-flash-lite
 */
async function generateElliotTurnWithFallback(
  ai: GoogleGenAI,
  contents: Content[]
): Promise<GenerateContentResponse> {
  const candidateModels = [
    'gemini-3.5-flash-lite',
    'gemini-3.8-flash',
    'gemini-flash-latest',
    'gemini-3-flash-preview',
  ];

  let lastErr: any = null;

  for (const modelName of candidateModels) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        return await ai.models.generateContent({
          model: modelName,
          contents,
          config: {
            systemInstruction: ELLIOT_SYSTEM_INSTRUCTION,
            tools: [{ functionDeclarations: ELLIOT_FUNCTION_DECLARATIONS }],
          },
        });
      } catch (err: any) {
        lastErr = err;
        if (isTransientDemandError(err)) {
          await sleep(450 * (attempt + 1));
          continue;
        }
        break;
      }
    }
  }

  throw lastErr;
}

/**
 * Ensures spoken and text replies stay in simple everyday business language
 * and never ask more than one question per turn.
 */
function sanitizeSpokenReplyForPlainEnglish(rawText: string): string {
  let text = rawText
    .replace(/\bEastern Standard Time\b/gi, 'Mountain Standard Time')
    .replace(/\bEastern Time\b/gi, 'Mountain Standard Time')
    .replace(/\b(EST|EDT)\b/g, 'MST')
    .replace(/\bsend(ing)? (out )?a (video|camera|film) crew\b/gi, 'create your video ads using AI video production')
    .replace(/\bsub-second\b/gi, 'fast')
    .replace(/\brecurring software seat fees\b/gi, 'monthly software fees')
    .replace(/\bseat licenses\b/gi, 'monthly software fees')
    .replace(/\bpriority engineering queue\b/gi, 'our specialist team')
    .replace(/\barchitecture team\b/gi, 'our team')
    .replace(/\bcryptographic download link\b/gi, 'secure download link')
    .replace(/\bcryptographic link\b/gi, 'secure download link')
    .replace(/\bbilled in arrears\b/gi, 'billed at the end of the month')
    .replace(/\bpooled minutes\b/gi, 'call minutes')
    .replace(/\bautonomous AI enterprise suite\b/gi, 'All-In-One Assistant Package')
    .replace(/\bhigh-throughput outbound\b/gi, 'Outbound Follow-Up')
    .replace(/[—–]/g, ', ')
    .replace(/\/\//g, ' ')
    .trim();

  // Enforce at most ONE question per turn
  const firstQuestionIdx = text.indexOf('?');
  if (firstQuestionIdx !== -1 && firstQuestionIdx < text.length - 1) {
    const afterFirstQuestion = text.slice(firstQuestionIdx + 1).trim();
    if (afterFirstQuestion.includes('?')) {
      text = text.slice(0, firstQuestionIdx + 1).trim();
    }
  }

  return text;
}

function buildOperatingMatrixFallbackReply(userText: string): string {
  const q = userText.toLowerCase();
  if (q.includes('video') || q.includes('commercial') || q.includes('crew') || q.includes('film')) {
    return 'We create all of our video ads using Artificial Intelligence video production, so no camera crew is ever needed. We start with a consultation call about what you want, what you are looking for, and how you want the ad to look, and then we develop it from there and send you draft copies to approve before we finalize it. Our Starter AI Video Ad Pack is $1,949 one-time and our Scaled Pack is $4,499. Who am I speaking with today?';
  }
  if (q.includes('voice') || q.includes('inbound') || q.includes('outbound') || q.includes('agent') || q.includes('phone') || q.includes('widget')) {
    return 'We offer three individual AI voice assistants plus money-saving bundles: our 24/7 Inbound Phone Assistant is $1,999 setup plus $349 per month; our Outbound Follow-Up Assistant is $2,499 setup plus $599 per month; and our interactive Website Voice and Chat Assistant is $1,249 setup plus $199 per month. We also package them together: our Omnichannel Inbound plus Website bundle is $2,499 setup plus $499 per month, or our All-In-One suite with all three voice agents is $4,499 setup plus $899 per month. Which voice solution are you looking to add?';
  }
  if (q.includes('website') || q.includes('web') || q.includes('crm')) {
    return 'Our custom multi-page website is $3,499 one-time (starting with a 50% deposit of $1,749.50) and includes a built-in customer tracking system with zero monthly software fees. You can also bundle the website and our 24/7 phone assistant for $4,499 setup plus $349 per month, which saves you $999 on setup. Who do I have the pleasure of speaking with today?';
  }
  if (q.includes('store') || q.includes('template') || q.includes('blueprint') || q.includes('download')) {
    return 'We have 17 ready-to-use downloadable guides, checklists, and templates ranging from $39 to $197 for a single business license. As soon as you purchase, you get an instant download link sent right to you. Which type of guide are you looking for?';
  }
  if (q.includes('own') || q.includes('ip') || q.includes('code') || q.includes('warranty') || q.includes('replace')) {
    return 'Once your project is paid off, you own 100 percent of your website and everything we built for you, backed by a 30-day launch guarantee and flexible month-to-month plans. And our phone assistants only support your existing staff after hours or when lines are busy, never replacing your team. Who am I speaking with today?';
  }
  return 'Hello, my name is Elliot, your Senior Growth Concierge at 2XceL Digital Media. Who am I speaking with today?';
}

async function synthesizeElliotSpeechPcm24k(
  ai: GoogleGenAI,
  text: string,
  voiceName: string,
  onAudioChunk: (base64Pcm: string) => void
): Promise<boolean> {
  const candidateTtsModels = [
    'gemini-2.5-flash-preview-tts',
    'gemini-2.5-pro-preview-tts',
  ];

  for (const ttsModel of candidateTtsModels) {
    try {
      const stream = await ai.models.generateContentStream({
        model: ttsModel,
        contents: [
          {
            role: 'user',
            parts: [{ text }],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName,
              },
            },
          },
        },
      });

      let emittedAny = false;
      for await (const chunk of stream) {
        const data = chunk.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (data) {
          emittedAny = true;
          onAudioChunk(data);
        }
      }
      if (emittedAny) return true;
    } catch (ttsErr) {
      console.warn(`TTS stream (${ttsModel}) warning:`, formatFriendlyErrorMessage(ttsErr));
    }
  }
  return false;
}

async function runElliotConversationTurn(
  ai: GoogleGenAI,
  history: Content[],
  source: 'ELLIOT_VOICE_AGENT' | 'ELLIOT_CHAT_AGENT',
  onToolActivity?: (toolName: string) => void
): Promise<{
  reply: string;
  receipts: VisitorActionReceipt[];
  updatedHistory: Content[];
}> {
  const contents: Content[] = [...history];
  const receipts: VisitorActionReceipt[] = [];
  let loopCount = 0;

  try {
    let response = await generateElliotTurnWithFallback(ai, contents);

    while (
      response.functionCalls &&
      response.functionCalls.length > 0 &&
      loopCount < 4
    ) {
      loopCount++;
      const modelTurnContent = response.candidates?.[0]?.content;
      if (modelTurnContent) {
        contents.push(modelTurnContent);
      }

      const functionResponseParts = [];
      for (const call of response.functionCalls) {
        onToolActivity?.(call.name || '');
        const { toolResult, visitorReceipt } = await executeElliotTool(
          call.name || '',
          (call.args as Record<string, unknown>) || {},
          source
        );
        if (visitorReceipt) {
          receipts.push(visitorReceipt);
        }
        functionResponseParts.push({
          functionResponse: {
            id: call.id,
            name: call.name,
            response: toolResult,
          },
        });
      }

      contents.push({
        role: 'user',
        parts: functionResponseParts,
      });

      response = await generateElliotTurnWithFallback(ai, contents);
    }

    const rawReply =
      response.text ||
      "Thank you, I have saved that for our team. Would you like to pick a time for a quick 30-minute consultation call?";
    const replyText = sanitizeSpokenReplyForPlainEnglish(rawReply);

    contents.push({
      role: 'model',
      parts: [{ text: replyText }],
    });

    return {
      reply: replyText,
      receipts,
      updatedHistory: contents,
    };
  } catch (err: any) {
    console.warn('All text models busy, using Operating Matrix responder:', formatFriendlyErrorMessage(err));
    const lastUserPart =
      [...contents]
        .reverse()
        .find((c) => c.role === 'user')
        ?.parts?.find((p) => 'text' in p && p.text)?.text || '';
    const fallbackReply = buildOperatingMatrixFallbackReply(String(lastUserPart));
    contents.push({
      role: 'model',
      parts: [{ text: fallbackReply }],
    });
    return {
      reply: fallbackReply,
      receipts,
      updatedHistory: contents,
    };
  }
}

export function attachElliotLiveGateway(app: express.Express, server: http.Server) {
  // Public calendar availability endpoint
  app.get('/api/public/availability', rateLimit(60, 600), async (req, res) => {
    try {
      const preferred =
        typeof req.query.preferred === 'string' ? req.query.preferred : undefined;
      const availability = await checkCalendarAvailability(preferred);
      res.json(availability);
    } catch (err: any) {
      res.status(500).json({ error: formatFriendlyErrorMessage(err) });
    }
  });

  // Public direct scope / discovery booking form endpoint
  app.post('/api/public/inquiry', rateLimit(10, 60), async (req, res) => {
    try {
      const {
        name,
        companyName,
        websiteDomain,
        email,
        phone,
        projectRequirements,
        interestedServices,
        preferredSlot,
      } = req.body || {};

      if (!name || !email || !projectRequirements) {
        res.status(400).json({
          error: 'Please provide your name, email, and project requirements.',
        });
        return;
      }

      if (preferredSlot) {
        const booking = await bookDiscoveryCall({
          attendeeName: name,
          attendeeEmail: email,
          companyName: companyName || websiteDomain || 'Client',
          preferredSlot,
          projectFocus: projectRequirements,
          phone,
        });
        res.status(booking.success ? 200 : 409).json({
          success: booking.success,
          mode: 'BOOKING',
          booking,
        });
        return;
      }

      const lead = await saveLeadToCompCrm({
        name,
        companyName,
        websiteDomain,
        email,
        phone,
        projectRequirements,
        interestedServices,
        source: 'WEBSITE_SCOPE_FORM',
      });

      res.json({
        success: true,
        mode: 'LEAD',
        lead,
      });
    } catch (err: any) {
      res.status(500).json({ error: formatFriendlyErrorMessage(err) });
    }
  });

  // Text Chat with Elliot (uses multi-model retry & fallback + Comp AI CRM tools)
  app.post('/api/elliot/chat', rateLimit(40, 300), async (req, res) => {
    try {
      const { messages } = req.body as {
        messages: Array<{ role: 'user' | 'model'; text: string }>;
      };

      if (!Array.isArray(messages) || messages.length === 0) {
        res.status(400).json({ error: 'Messages array is required.' });
        return;
      }

      const ai = getGenAIClient();
      const initialContents: Content[] = messages.slice(-40).map((m) => ({
        role: m.role === 'model' ? 'model' : 'user',
        parts: [{ text: String(m.text ?? '').slice(0, 4000) }],
      }));

      const { reply, receipts } = await runElliotConversationTurn(
        ai,
        initialContents,
        'ELLIOT_CHAT_AGENT'
      );

      res.json({
        reply,
        receipts,
      });
    } catch (err: any) {
      console.error('Elliot chat error:', err);
      res.status(500).json({
        error: formatFriendlyErrorMessage(err),
      });
    }
  });

  // WebSocket Live Voice API Bridge (/ws/elliot-live)
  const wss = new WebSocketServer({ noServer: true, maxPayload: 512 * 1024 });
  const allowCall = createLimiter(10, 60);

  server.on('upgrade', (request, socket, head) => {
    const pathname = new URL(
      request.url || '/',
      `http://${request.headers.host}`
    ).pathname;
    if (pathname === '/ws/elliot-live') {
      if (!isOwnOrigin(request) || wss.clients.size >= MAX_LIVE_CALLS || !allowCall(clientIp(request))) {
        socket.end('HTTP/1.1 429 Too Many Requests\r\nConnection: close\r\n\r\n');
        return;
      }
      wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit('connection', ws, request);
      });
    }
  });

  wss.on('connection', async (clientWs: WebSocket, request: http.IncomingMessage) => {
    let liveSession: any = null;
    let isClosed = false;
    const callTimer = setTimeout(() => clientWs.close(1000, 'Call time limit reached'), MAX_CALL_MS);
    clientWs.on('error', (err) => console.warn('Elliot call connection error:', err.message));
    let isHybridFallbackMode = false;
    let hybridHistory: Content[] = [];
    let hybridTurnSeq = 0;
    let isGeneratingReply = false;

    const reqUrl = new URL(request.url || '/', `http://${request.headers.host}`);
    const isVoiceSwitch = reqUrl.searchParams.get('switch') === 'true';
    const selectedVoice = 'Orus';

    const sendToClient = (payload: Record<string, unknown>) => {
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(JSON.stringify(payload));
      }
    };

    const ai = (() => {
      try {
        return getGenAIClient();
      } catch (e: any) {
        sendToClient({
          type: 'error',
          message: formatFriendlyErrorMessage(e),
        });
        clientWs.close();
        return null;
      }
    })();

    if (!ai) return;

    let lastActionSummary = '';

    const activateHybridVoiceBridge = async (speechOverrideText?: string) => {
      if (isClosed || isHybridFallbackMode) return;
      isHybridFallbackMode = true;

      sendToClient({
        type: 'status',
        status: 'connected',
        mode: 'hybrid_tts',
      });

      const spokenText = speechOverrideText || (
        isVoiceSwitch
          ? `I am right here with you. How can I help you today?`
          : `Hey, my name is Elliot, the AI concierge for 2XceL Digital Media. Who am I speaking with?`
      );

      hybridHistory.push({
        role: 'model',
        parts: [{ text: spokenText }],
      });

      sendToClient({
        type: 'output_transcript',
        text: spokenText,
      });

      const streamedPcm = await synthesizeElliotSpeechPcm24k(
        ai,
        spokenText,
        selectedVoice,
        (base64Pcm) => {
          sendToClient({ type: 'audio', audio: base64Pcm });
        }
      );

      if (!streamedPcm) {
        sendToClient({
          type: 'browser_tts_speak',
          text: spokenText,
          voice: selectedVoice,
        });
      }

      isGeneratingReply = false;
      sendToClient({ type: 'turn_complete' });
    };

    const handleHybridUserUtterance = async (userText: string) => {
      const cleaned = userText.trim();
      if (!cleaned || isClosed) return;

      isGeneratingReply = true;
      const mySeq = ++hybridTurnSeq;

      const lastEntry = hybridHistory[hybridHistory.length - 1];
      if (lastEntry && lastEntry.role === 'user') {
        const prevText = lastEntry.parts?.map((p: any) => p.text || '').join(' ') || '';
        lastEntry.parts = [{ text: `${prevText} ${cleaned}`.trim() }];
      } else {
        hybridHistory.push({
          role: 'user',
          parts: [{ text: cleaned }],
        });
      }

      const { reply, receipts, updatedHistory } = await runElliotConversationTurn(
        ai,
        hybridHistory,
        'ELLIOT_VOICE_AGENT',
        (toolName) => {
          if (mySeq === hybridTurnSeq) {
            sendToClient({ type: 'tool_activity', toolName });
          }
        }
      );

      if (isClosed || mySeq !== hybridTurnSeq) return;

      hybridHistory = updatedHistory;

      for (const receipt of receipts) {
        sendToClient({
          type: 'visitor_receipt',
          receipt,
        });
      }

      sendToClient({
        type: 'output_transcript',
        text: reply,
      });

      const streamedPcm = await synthesizeElliotSpeechPcm24k(
        ai,
        reply,
        selectedVoice,
        (base64Pcm) => {
          if (mySeq === hybridTurnSeq && !isClosed) {
            sendToClient({ type: 'audio', audio: base64Pcm });
          }
        }
      );

      if (isClosed || mySeq !== hybridTurnSeq) return;

      if (!streamedPcm) {
        sendToClient({
          type: 'browser_tts_speak',
          text: reply,
          voice: selectedVoice,
        });
      }

      isGeneratingReply = false;
      sendToClient({ type: 'turn_complete' });
    };

    clientWs.on('message', (raw) => {
      try {
        const data = JSON.parse(raw.toString());
        if (data.type === 'user_barge_in') {
          // Only increment turn sequence if we are currently speaking or generating
          if (isGeneratingReply) {
            hybridTurnSeq++;
            isGeneratingReply = false;
          }
          return;
        }

        if (isHybridFallbackMode) {
          if ((data.type === 'text' || data.type === 'speech_transcript') && data.text) {
            if (data.type === 'speech_transcript') {
              sendToClient({
                type: 'input_transcript',
                text: String(data.text),
              });
            }
            handleHybridUserUtterance(String(data.text));
          }
          return;
        }

        if (data.type === 'audio' && data.audio && liveSession) {
          liveSession.sendRealtimeInput({
            audio: {
              data: data.audio,
              mimeType: 'audio/pcm;rate=16000',
            },
          });
        } else if (
          (data.type === 'text' || data.type === 'speech_transcript') &&
          data.text &&
          liveSession
        ) {
          liveSession.sendRealtimeInput({
            text: String(data.text),
          });
        }
      } catch (parseErr) {
        console.error('Failed to parse client WS message:', parseErr);
      }
    });

    clientWs.on('close', () => {
      isClosed = true;
      clearTimeout(callTimer);
      if (liveSession) {
        try {
          liveSession.close();
        } catch {}
      }
    });

    const candidateLiveModels = [
      'gemini-4-live',
      'gemini-3.8-live',
      'gemini-3.1-flash-live-preview',
      'gemini-2.5-flash-native-audio-latest',
    ];
    let connectedLive = false;
    for (let attempt = 0; attempt < candidateLiveModels.length; attempt++) {
      if (isClosed) return;
      const liveModel = candidateLiveModels[attempt];
      try {
        const sessionPromise = ai.live.connect({
          model: liveModel,
          config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: {
                  voiceName: selectedVoice,
                },
              },
            },
            contextWindowCompression: { slidingWindow: {} },
            sessionResumption: {},
            realtimeInputConfig: {
              automaticActivityDetection: {
                disabled: false,
                startOfSpeechSensitivity: StartSensitivity.START_SENSITIVITY_HIGH,
                endOfSpeechSensitivity: EndSensitivity.END_SENSITIVITY_HIGH,
                prefixPaddingMs: 200,
                silenceDurationMs: 1100,
              },
            },
            systemInstruction: ELLIOT_SYSTEM_INSTRUCTION,
            tools: [{ functionDeclarations: ELLIOT_FUNCTION_DECLARATIONS }],
            inputAudioTranscription: {},
            outputAudioTranscription: {},
          },
          callbacks: {
            onopen: () => {
              sendToClient({
                type: 'status',
                status: 'connected',
                mode: 'live_native',
              });
            },
            onmessage: async (message: LiveServerMessage) => {
              try {
                const content = message.serverContent;

                if (content?.inputTranscription?.text) {
                  sendToClient({
                    type: 'input_transcript',
                    text: content.inputTranscription.text,
                  });
                }

                if (content?.outputTranscription?.text) {
                  sendToClient({
                    type: 'output_transcript',
                    text: content.outputTranscription.text,
                  });
                }

                for (const part of content?.modelTurn?.parts ?? []) {
                  if (part.inlineData?.data) {
                    sendToClient({
                      type: 'audio',
                      audio: part.inlineData.data,
                    });
                  }
                }

                if (content?.interrupted) {
                  sendToClient({ type: 'interrupted' });
                }

                if (content?.turnComplete) {
                  isGeneratingReply = false;
      sendToClient({ type: 'turn_complete' });
                }

                const functionCalls = message.toolCall?.functionCalls;
                if (functionCalls && functionCalls.length > 0) {
                  const functionResponses = [];

                  for (const call of functionCalls) {
                    sendToClient({
                      type: 'tool_activity',
                      toolName: call.name,
                    });

                    const { toolResult, visitorReceipt } = await executeElliotTool(
                      call.name || '',
                      (call.args as Record<string, unknown>) || {},
                      'ELLIOT_VOICE_AGENT'
                    );

                    if (visitorReceipt) {
                      sendToClient({
                        type: 'visitor_receipt',
                        receipt: visitorReceipt,
                      });
                      if (visitorReceipt.type === 'DISCOVERY_CALL_BOOKED') {
                        lastActionSummary = `Your 30-minute consultation is confirmed for ${visitorReceipt.subtitle}. A calendar invite is on its way to your email. Is there anything else you'd like to ask before our call?`;
                      } else if (visitorReceipt.type === 'LEAD_REGISTERED') {
                        lastActionSummary = `I have your information saved for our team. What other questions can I answer for you?`;
                      }
                    }

                    functionResponses.push({
                      id: call.id || `call_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
                      name: call.name,
                      response: toolResult,
                    });
                  }

                  try {
                    const activeSession = await sessionPromise;
                    activeSession.sendToolResponse({
                      functionResponses,
                    });
                  } catch (toolSendErr) {
                    console.warn(
                      'Could not deliver tool response to liveSession, failing gracefully over to hybrid bridge:',
                      toolSendErr
                    );
                    if (!isClosed && !isHybridFallbackMode) {
                      await activateHybridVoiceBridge(
                        lastActionSummary ||
                        `The requested action has been processed. Is there anything else I can help you with today?`
                      );
                    }
                  }
                }
              } catch (msgErr: any) {
                console.error('Error processing LiveServerMessage:', msgErr);
              }
            },
            onerror: (err: any) => {
              console.warn(
                'Gemini Live runtime warning:',
                formatFriendlyErrorMessage(err)
              );
              if (isTransientDemandError(err) && !isHybridFallbackMode) {
                activateHybridVoiceBridge();
              }
            },
            onclose: async (evt: any) => {
              console.log('Gemini Live closed connection:', {
                code: evt?.code,
                reason: evt?.reason,
              });
              if (!isClosed && !isHybridFallbackMode) {
                console.log('Seamlessly activating hybrid voice bridge to keep Elliot online.');
                await activateHybridVoiceBridge(
                  lastActionSummary ||
                  (hybridHistory.length > 0 ? "I am right here with you. What else can I help you with?" : undefined)
                );
              }
            },
          },
        });

        liveSession = await sessionPromise;
        connectedLive = true;

        if (isVoiceSwitch) {
          liveSession.sendRealtimeInput({
            text: `In a warm, relaxed, laid-back, and unhurried tone as Elliot, let the caller know you are right here with them and gently ask how you can help.`,
          });
        } else {
          liveSession.sendRealtimeInput({
            text: 'The visitor just connected to the live voice widget on the 2XceL Digital Media website. Speak in a warm, relaxed, laid-back, unhurried, and friendly tone (not stiff, intense, or pushy). Greet them warmly as Elliot by saying: "Hey, my name is Elliot, the AI concierge for 2XceL Digital Media. Who am I speaking with?"',
          });
        }
        break;
      } catch (connErr: any) {
        console.warn(
          `Gemini Live connect attempt ${attempt + 1} (${liveModel}) warning:`,
          formatFriendlyErrorMessage(connErr)
        );
        if (attempt < candidateLiveModels.length - 1) {
          await sleep(isTransientDemandError(connErr) ? 600 * (attempt + 1) : 250);
          continue;
        }
        break;
      }
    }

    if (!connectedLive && !isClosed) {
      await activateHybridVoiceBridge();
    }
  });
}
