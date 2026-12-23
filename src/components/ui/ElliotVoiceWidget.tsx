import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Mic,
  MicOff,
  PhoneOff,
  Send,
  Volume2,
  VolumeX,
  Calendar,
  CheckCircle2,
  MessageSquare,
  X,
  Minimize2,
  Maximize2,
  ArrowUpRight,
  Radio,
  AudioLines,
} from 'lucide-react';
import {
  GoogleGenAI,
  Modality,
  StartSensitivity,
  EndSensitivity,
} from '@google/genai';
import {
  ELLIOT_SYSTEM_INSTRUCTION,
  ELLIOT_DIRECT_LIVE_INSTRUCTION,
} from '../../services/elliotPrompt';

export interface VisitorActionReceipt {
  type:
    | 'LEAD_REGISTERED'
    | 'DISCOVERY_CALL_BOOKED'
    | 'FOLLOWUP_SENT'
    | 'FAST_ACTION_VOUCHER';
  title: string;
  subtitle: string;
  meta: string;
  timestamp: string;
  voucherCode?: string;
}

export interface ChatTurn {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  isLiveTranscript?: boolean;
  receipts?: VisitorActionReceipt[];
}

export type ElliotVoiceOption =
  | 'Charon'
  | 'Fenrir'
  | 'Orus'
  | 'Iapetus'
  | 'Enceladus';
export type InteractionMode = 'voice-only' | 'text-plus-voice';

export const ELLIOT_VOICES: Array<{
  id: ElliotVoiceOption;
  label: string;
  tone: string;
}> = [
  {
    id: 'Charon',
    label: 'Charon (Default)',
    tone: 'Executive & Deep Baritone (Male)',
  },
  {
    id: 'Fenrir',
    label: 'Fenrir',
    tone: 'Commanding & Resonant (Male)',
  },
  {
    id: 'Orus',
    label: 'Orus',
    tone: 'Confident & Mature Baritone (Male)',
  },
  {
    id: 'Iapetus',
    label: 'Iapetus',
    tone: 'Grounded & Steady (Male)',
  },
  {
    id: 'Enceladus',
    label: 'Enceladus',
    tone: 'Smooth & Articulate (Male)',
  },
];

interface ElliotVoiceWidgetProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  standalone?: boolean;
  initialPrompt?: string | null;
  onClearInitialPrompt?: () => void;
  autoStartVoice?: boolean;
  onClearAutoStartVoice?: () => void;
  theme?: 'dark' | 'light';
}

// Encode Float32Array [-1, 1] to 16-bit PCM little-endian base64
function float32ToPcm16Base64(float32: Float32Array): string {
  const buffer = new ArrayBuffer(float32.length * 2);
  const view = new DataView(buffer);
  for (let i = 0; i < float32.length; i++) {
    const s = Math.max(-1, Math.min(1, float32[i]));
    view.setInt16(i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x2000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

// Resample hardware mic Float32Array to 16kHz PCM16 base64 for Gemini Live
function downsampleFloat32ToPcm16Base64(
  float32: Float32Array,
  inputSampleRate: number,
  targetSampleRate = 16000
): string {
  if (!inputSampleRate || inputSampleRate === targetSampleRate) {
    return float32ToPcm16Base64(float32);
  }
  const ratio = inputSampleRate / targetSampleRate;
  const outLength = Math.max(1, Math.floor(float32.length / ratio));
  const resampled = new Float32Array(outLength);
  for (let i = 0; i < outLength; i++) {
    const pos = i * ratio;
    const idx = Math.floor(pos);
    const frac = pos - idx;
    const s0 = float32[idx] ?? 0;
    const s1 = float32[Math.min(float32.length - 1, idx + 1)] ?? s0;
    resampled[i] = s0 + (s1 - s0) * frac;
  }
  return float32ToPcm16Base64(resampled);
}

function sanitizeDirectReply(rawText: string): string {
  return rawText
    .replace(/[—–]/g, ', ')
    .replace(/\/\//g, ' ')
    .trim();
}

async function generateDirectGeminiReply(
  conversationTurns: Array<{ role: 'user' | 'model'; text: string }>
): Promise<string | null> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey || conversationTurns.length === 0) return null;

  // Ensure contents start with a user turn and alternate cleanly
  const normalizedContents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];
  for (const turn of conversationTurns) {
    if (normalizedContents.length === 0 && turn.role !== 'user') continue;
    const prev = normalizedContents[normalizedContents.length - 1];
    if (prev && prev.role === turn.role) {
      prev.parts[0].text = `${prev.parts[0].text}\n${turn.text}`.trim();
    } else {
      normalizedContents.push({
        role: turn.role,
        parts: [{ text: turn.text }],
      });
    }
  }
  if (normalizedContents.length === 0) return null;

  const ai = new GoogleGenAI({ apiKey });
  for (const modelName of ['gemini-3.5-flash-lite', 'gemini-3.8-flash']) {
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents: normalizedContents,
        config: {
          systemInstruction: ELLIOT_SYSTEM_INSTRUCTION,
        },
      });
      const text = response.text ? sanitizeDirectReply(response.text) : '';
      if (text) return text;
    } catch (err) {
      console.warn(`[Direct Gemini Chat] ${modelName} warning:`, err);
    }
  }
  return null;
}

// Decode 16-bit PCM little-endian base64 to Float32Array safely
function pcm16Base64ToFloat32(base64: string): Float32Array {
  if (!base64 || typeof base64 !== 'string') {
    return new Float32Array(0);
  }
  try {
    const normalized = base64.replace(/-/g, '+').replace(/_/g, '/').replace(/\s/g, '');
    const binary = atob(normalized);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const view = new DataView(bytes.buffer);
    const numSamples = Math.floor(bytes.byteLength / 2);
    if (numSamples <= 0) {
      return new Float32Array(0);
    }
    const float32 = new Float32Array(numSamples);
    for (let i = 0; i < numSamples; i++) {
      const int16 = view.getInt16(i * 2, true);
      float32[i] = int16 / 32768;
    }
    return float32;
  } catch (err) {
    console.warn('[Elliot Audio] Failed to decode PCM chunk:', err);
    return new Float32Array(0);
  }
}

function saveOfflineLeadIfPresent(text: string) {
  try {
    const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    const phoneMatch = text.match(/(?:\+?1[-.\s]?)?\(?[0-9]{3}\)?[-.\s]?[0-9]{3}[-.\s]?[0-9]{4}/);
    if (emailMatch || phoneMatch) {
      const existing = JSON.parse(localStorage.getItem('2xcel_captured_leads') || '[]');
      existing.push({
        capturedAt: new Date().toISOString(),
        email: emailMatch ? emailMatch[0] : null,
        phone: phoneMatch ? phoneMatch[0] : null,
        rawText: text,
      });
      localStorage.setItem('2xcel_captured_leads', JSON.stringify(existing));
    }
  } catch {}
}

function buildClientElliotReply(prompt: string): string {
  const q = prompt.toLowerCase();
  if (q.includes('price') || q.includes('cost') || q.includes('how much') || q.includes('rate') || q.includes('fee')) {
    if (q.includes('video') || q.includes('commercial')) {
      return 'Our Starter AI Video Ad Pack is $1,949 one-time and our Scaled Pack is $4,499. No camera crew is needed since we produce them with artificial intelligence. Would you like to schedule a quick call to discuss your creative direction?';
    }
    if (q.includes('website') || q.includes('web') || q.includes('crm')) {
      return 'Our custom high-speed website is $3,499 one-time (starting with a 50% deposit of $1,749.50) and includes our built-in customer tracking system with zero monthly software seat fees. Who am I speaking with today?';
    }
    if (q.includes('phone') || q.includes('receptionist') || q.includes('inbound')) {
      return 'Our 24/7 Inbound Phone Assistant is $1,999 setup plus $349 per month. It answers calls on the first ring, answers common customer questions, and books appointments directly onto your calendar. Which solution are you interested in?';
    }
    return 'Here is our core pricing: Custom Websites are $3,499 one-time with zero monthly software fees. 24/7 AI Phone Assistants are $1,999 setup plus $349 per month. AI Video Ad Packs start at $1,949. And our 17 Digital Store guides range from $39 to $197. Which of these fits your business goals best?';
  }
  if (q.includes('video') || q.includes('commercial') || q.includes('crew') || q.includes('film')) {
    return 'We create all of our video ads using Artificial Intelligence video production, so no camera crew is ever needed. We start with a consultation call about what you want and how you want the ad to look, then develop drafts for your approval. Our Starter Pack is $1,949 and Scaled Pack is $4,499. Who am I speaking with today?';
  }
  if (q.includes('voice') || q.includes('inbound') || q.includes('outbound') || q.includes('agent') || q.includes('phone') || q.includes('call')) {
    return 'We offer three individual AI voice assistants: our 24/7 Inbound Phone Assistant is $1,999 setup plus $349 per month; our Outbound Follow-Up Assistant is $2,499 setup plus $599 per month; and our interactive Website Assistant is $1,249 setup plus $199 per month. We also bundle Inbound plus Website for $2,499 setup plus $499 per month. Which voice solution are you looking to add?';
  }
  if (q.includes('website') || q.includes('web') || q.includes('crm') || q.includes('redesign')) {
    return 'Our custom multi-page website is $3,499 one-time with a 50% deposit of $1,749.50, and includes an integrated customer tracking system with zero recurring software fees. Would you like to schedule a free 30-minute discovery call to review your current site?';
  }
  if (q.includes('store') || q.includes('template') || q.includes('guide') || q.includes('blueprint') || q.includes('download')) {
    return 'We offer 17 downloadable guides, checklists, and operational templates ranging from $39 to $197 for a single business license with instant delivery. You can explore them in our Store section. Which topic are you looking for?';
  }
  if (q.includes('guarantee') || q.includes('warranty') || q.includes('own') || q.includes('ip')) {
    return 'Once your project is paid off, you own 100 percent of your website, code, and digital assets. Everything is backed by our 30-day launch guarantee and flexible month-to-month plans. Who am I speaking with today?';
  }
  if (q.includes('replace') || q.includes('employee') || q.includes('staff') || q.includes('job')) {
    return 'Our AI assistants never replace your human team. They support your staff by answering overflow calls when lines are busy, covering after-hours inquiries, and eliminating missed voicemail leads so your team can focus on in-person clients. How can we help your business today?';
  }
  if (q.includes('voucher') || q.includes('discount') || q.includes('coupon') || q.includes('promo')) {
    return 'I can issue you our single-use 10% Fast-Action voucher right now. Use promo code FAST10 at checkout or mention it when scheduling your consultation call. Would you like me to book your call?';
  }
  if (q.includes('book') || q.includes('consult') || q.includes('appointment') || q.includes('schedule') || q.includes('audit')) {
    return 'I would be happy to get you scheduled for a free 30-minute consultation call with our leadership team. You can pick your preferred time directly at 2xcel.net/audit or leave your name, phone number, and email here and I will confirm your spot!';
  }
  return 'Hello, my name is Elliot, your Senior Growth Concierge at 2XceL Digital Media. We specialize in custom high-speed websites, 24/7 AI voice receptionists, paid ad campaigns, and automated lead follow-ups. Who do I have the pleasure of speaking with today?';
}

interface VoiceEqualizerFlowProps {
  voiceState: 'idle' | 'connecting' | 'listening' | 'speaking' | 'error';
  audioLevelRef: React.MutableRefObject<number>;
  isMuted: boolean;
  variant?: 'compact' | 'stage';
  isLight?: boolean;
}

const VoiceEqualizerFlow: React.FC<VoiceEqualizerFlowProps> = ({
  voiceState,
  audioLevelRef,
  isMuted,
  variant = 'compact',
  isLight = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let phase = 0;
    let smoothedLevel = 0.12;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    resize();
    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => resize())
        : null;
    ro?.observe(canvas);

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      if (w === 0 || h === 0) {
        if (!prefersReducedMotion) rafId = requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, w, h);

      const isSpeaking = voiceState === 'speaking';
      const isListening = voiceState === 'listening';
      const isConnecting = voiceState === 'connecting';
      const active = isSpeaking || isListening || isConnecting;

      let target = 0.08;
      if (isConnecting) {
        target = 0.32;
      } else if (isSpeaking) {
        target = Math.max(0.28, audioLevelRef.current);
      } else if (isListening) {
        target = isMuted ? 0.06 : Math.max(0.16, audioLevelRef.current);
      }

      smoothedLevel += (target - smoothedLevel) * 0.18;
      phase += isSpeaking ? 0.085 : isConnecting ? 0.065 : isListening ? 0.045 : 0.018;

      const midY = h / 2;
      const barCount = variant === 'stage' ? 38 : 26;
      const gap = w / (barCount + 1);
      const barWidth = Math.max(2, gap * 0.42);
      const maxBarHalf = h * (variant === 'stage' ? 0.42 : 0.4);

      const grad = ctx.createLinearGradient(0, 0, w, 0);
      if (isSpeaking) {
        grad.addColorStop(0, '#FE5000');
        grad.addColorStop(0.5, '#FF8A00');
        grad.addColorStop(1, '#00F5D4');
      } else if (isListening && !isMuted) {
        grad.addColorStop(0, '#00F5D4');
        grad.addColorStop(0.5, '#00B0FF');
        grad.addColorStop(1, '#FE5000');
      } else if (isConnecting) {
        grad.addColorStop(0, '#00B0FF');
        grad.addColorStop(0.5, '#00F5D4');
        grad.addColorStop(1, '#00B0FF');
      } else {
        grad.addColorStop(0, isLight ? 'rgba(100,116,139,0.35)' : 'rgba(148,163,184,0.28)');
        grad.addColorStop(0.5, isLight ? 'rgba(254,80,0,0.55)' : 'rgba(254,80,0,0.45)');
        grad.addColorStop(1, isLight ? 'rgba(100,116,139,0.35)' : 'rgba(148,163,184,0.28)');
      }

      // 1. Harmonic Equalizer Spectrum Bars
      ctx.save();
      ctx.fillStyle = grad;
      for (let i = 0; i < barCount; i++) {
        const normX = (i + 1) / (barCount + 1);
        const centerWindow = Math.sin(normX * Math.PI);
        const harmonic =
          0.52 * Math.sin(phase * 1.4 + i * 0.48) +
          0.32 * Math.cos(phase * 2.3 - i * 0.72) +
          0.16 * Math.sin(phase * 3.1 + i * 1.15);
        const energy = active
          ? Math.max(0.12, Math.abs(harmonic) * smoothedLevel * 1.35 + smoothedLevel * 0.25)
          : 0.1 + 0.06 * Math.abs(harmonic);
        const halfH = Math.max(2, Math.min(maxBarHalf, maxBarHalf * energy * (0.35 + 0.65 * centerWindow)));
        const x = gap * (i + 1) - barWidth / 2;
        const y = midY - halfH;
        const radius = barWidth / 2;

        ctx.globalAlpha = active ? 0.35 + 0.55 * centerWindow : 0.45;
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, halfH * 2, radius);
        ctx.fill();
      }
      ctx.restore();

      // 2. Dual Flowing Harmonic Sine Waveforms
      const drawWave = (ampScale: number, freq: number, speed: number, alpha: number, lineWidth: number) => {
        ctx.save();
        ctx.strokeStyle = grad;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = lineWidth;
        if (active) {
          ctx.shadowColor = isSpeaking ? 'rgba(254,80,0,0.55)' : 'rgba(0,245,212,0.5)';
          ctx.shadowBlur = variant === 'stage' ? 12 : 7;
        }
        ctx.beginPath();
        const steps = 64;
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const x = t * w;
          const envelope = Math.sin(t * Math.PI);
          const yOffset =
            Math.sin(t * Math.PI * freq + phase * speed) *
            Math.cos(t * Math.PI * 1.5 - phase * 0.6) *
            (h * 0.34) *
            smoothedLevel *
            ampScale *
            envelope;
          const y = midY + yOffset;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      };

      drawWave(1.0, 3.2, 1.3, active ? 0.92 : 0.45, variant === 'stage' ? 2.4 : 1.8);
      drawWave(0.65, 4.8, -1.0, active ? 0.48 : 0.2, variant === 'stage' ? 1.4 : 1.1);

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
    };
  }, [voiceState, audioLevelRef, isMuted, variant, isLight]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="h-full w-full block"
    />
  );
};

export const ElliotVoiceWidget: React.FC<ElliotVoiceWidgetProps> = ({
  isOpen,
  onOpenChange,
  standalone = false,
  initialPrompt,
  onClearInitialPrompt,
  autoStartVoice,
  onClearAutoStartVoice,
  theme = 'dark',
}) => {
  const isLight = theme === 'light';
  const [voiceState, setVoiceState] = useState<
    'idle' | 'connecting' | 'listening' | 'speaking' | 'error'
  >('idle');
  const voiceStateRef = useRef<'idle' | 'connecting' | 'listening' | 'speaking' | 'error'>('idle');
  useEffect(() => {
    voiceStateRef.current = voiceState;
  }, [voiceState]);
  const dispatchSpokenTurnRef = useRef<(spokenText: string) => void>(() => {});
  const [interactionMode, setInteractionMode] =
    useState<InteractionMode>('text-plus-voice');
  const [selectedVoice] = useState<ElliotVoiceOption>('Orus');
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerMuted, setIsSpeakerMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeToolLabel, setActiveToolLabel] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [textInput, setTextInput] = useState('');
  const [isSendingText, setIsSendingText] = useState(false);

  const [turns, setTurns] = useState<ChatTurn[]>([]);

  const wsRef = useRef<WebSocket | null>(null);
  const directLiveSessionRef = useRef<any>(null);
  const sessionIdRef = useRef<number>(0);
  const hybridModeRef = useRef<boolean>(false);
  const resumptionHandleRef = useRef<string | null>(null);
  const reconnectAttemptsRef = useRef<number>(0);
  const isReconnectingRef = useRef<boolean>(false);
  const reconnectTimerRef = useRef<number | null>(null);
  const audioLevelRef = useRef<number>(0.12);
  const lastAudioLevelTimeRef = useRef<number>(0);
  const turnIdSeqRef = useRef<number>(0);
  const turnsRef = useRef<ChatTurn[]>(turns);
  const inputAudioCtxRef = useRef<AudioContext | null>(null);
  const outputAudioCtxRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const micSourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const silentGainRef = useRef<GainNode | null>(null);
  const speechRecRef = useRef<any>(null);
  const pendingSpeechChunksRef = useRef<string[]>([]);
  const interimSpeechRef = useRef<string>('');
  const speechSilenceTimerRef = useRef<number | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<AudioBufferSourceNode[]>([]);
  const isMutedRef = useRef<boolean>(false);
  const isSpeakerMutedRef = useRef<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    turnsRef.current = turns;
  }, [turns]);

  const nextTurnId = useCallback((prefix: string) => {
    turnIdSeqRef.current += 1;
    return `${prefix}_${Date.now()}_${turnIdSeqRef.current}`;
  }, []);

  const updateAudioLevelThrottled = useCallback((level: number, force = false) => {
    if (!Number.isFinite(level)) return;
    const clamped = Math.min(1, Math.max(0.12, level));
    audioLevelRef.current = clamped;
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (!force && now - lastAudioLevelTimeRef.current < 90) return;
    lastAudioLevelTimeRef.current = now;
  }, []);

  const updateVoiceState = useCallback(
    (
      next:
        | 'idle'
        | 'connecting'
        | 'listening'
        | 'speaking'
        | 'error'
        | ((
            prev: 'idle' | 'connecting' | 'listening' | 'speaking' | 'error'
          ) => 'idle' | 'connecting' | 'listening' | 'speaking' | 'error')
    ) => {
      if (typeof next === 'function') {
        setVoiceState((prev) => {
          const resolved = next(prev);
          voiceStateRef.current = resolved;
          return resolved;
        });
      } else {
        voiceStateRef.current = next;
        setVoiceState(next);
      }
    },
    []
  );

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    isSpeakerMutedRef.current = isSpeakerMuted;
  }, [isSpeakerMuted]);

  // Notify parent window when embedded via /elliot-widget.js on Antigravity site
  useEffect(() => {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage(
        {
          source: 'elliot-voice-widget',
          state: !isOpen ? 'minimized' : isExpanded ? 'expanded' : 'open',
        },
        '*'
      );
    }
  }, [isOpen, isExpanded]);

  useEffect(() => {
    if (isOpen && interactionMode === 'text-plus-voice') {
      const latestTurn = turns[turns.length - 1];
      messagesEndRef.current?.scrollIntoView({
        behavior: latestTurn?.isLiveTranscript ? 'auto' : 'smooth',
      });
    }
  }, [turns, isOpen, activeToolLabel, interactionMode]);

  const stopAllPlayback = useCallback(() => {
    for (const src of activeSourcesRef.current) {
      try {
        src.stop();
        src.disconnect();
      } catch {
        // ignore already stopped source
      }
    }
    activeSourcesRef.current = [];
    if (outputAudioCtxRef.current) {
      nextStartTimeRef.current = outputAudioCtxRef.current.currentTime;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const disconnectMicPipeline = useCallback(() => {
    if (processorRef.current) {
      try {
        processorRef.current.onaudioprocess = null;
        processorRef.current.disconnect();
      } catch {
        // ignore
      }
      processorRef.current = null;
    }

    if (micSourceRef.current) {
      try {
        micSourceRef.current.disconnect();
      } catch {
        // ignore
      }
      micSourceRef.current = null;
    }

    if (silentGainRef.current) {
      try {
        silentGainRef.current.disconnect();
      } catch {
        // ignore
      }
      silentGainRef.current = null;
    }
  }, []);

  const stopVoiceSession = useCallback(() => {
    sessionIdRef.current += 1;
    hybridModeRef.current = false;
    resumptionHandleRef.current = null;
    reconnectAttemptsRef.current = 0;
    isReconnectingRef.current = false;
    if (reconnectTimerRef.current !== null) {
      window.clearTimeout(reconnectTimerRef.current);
      reconnectTimerRef.current = null;
    }
    stopAllPlayback();

    if (speechSilenceTimerRef.current !== null) {
      window.clearTimeout(speechSilenceTimerRef.current);
      speechSilenceTimerRef.current = null;
    }
    pendingSpeechChunksRef.current = [];
    interimSpeechRef.current = '';

    if (speechRecRef.current) {
      try {
        speechRecRef.current.onresult = null;
        speechRecRef.current.onerror = null;
        speechRecRef.current.onend = null;
        speechRecRef.current.stop();
      } catch {
        // ignore
      }
      speechRecRef.current = null;
    }

    disconnectMicPipeline();

    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }

    if (directLiveSessionRef.current) {
      try {
        directLiveSessionRef.current.close();
      } catch {
        // ignore
      }
      directLiveSessionRef.current = null;
    }

    if (inputAudioCtxRef.current) {
      inputAudioCtxRef.current.close().catch(() => {});
      inputAudioCtxRef.current = null;
    }

    if (outputAudioCtxRef.current) {
      outputAudioCtxRef.current.close().catch(() => {});
      outputAudioCtxRef.current = null;
    }

    if (wsRef.current) {
      try {
        wsRef.current.onopen = null;
        wsRef.current.onmessage = null;
        wsRef.current.onerror = null;
        wsRef.current.onclose = null;
        wsRef.current.close();
      } catch {
        // ignore
      }
      wsRef.current = null;
    }

    updateVoiceState('idle');
    setActiveToolLabel(null);
    updateAudioLevelThrottled(0.12, true);
  }, [disconnectMicPipeline, stopAllPlayback, updateAudioLevelThrottled, updateVoiceState]);

  useEffect(() => {
    return () => {
      stopVoiceSession();
    };
  }, [stopVoiceSession]);

  const speechRecStarterRef = useRef<() => void>(() => {});

  const playPcm24kChunk = useCallback(
    (base64Audio: string, onFinished?: () => void) => {
      if (isSpeakerMutedRef.current) {
        onFinished?.();
        return;
      }
      const outCtx = outputAudioCtxRef.current;
      if (!outCtx || outCtx.state === 'closed') {
        onFinished?.();
        return;
      }

      if (outCtx.state === 'suspended') {
        outCtx.resume().catch(() => {});
      }

      const float32 = pcm16Base64ToFloat32(base64Audio);
      if (float32.length === 0) {
        onFinished?.();
        return;
      }

      try {
        let sumSq = 0;
        for (let i = 0; i < float32.length; i += 8) {
          sumSq += float32[i] * float32[i];
        }
        const sampleCount = Math.max(1, Math.ceil(float32.length / 8));
        const rms = Math.sqrt(sumSq / sampleCount);
        updateAudioLevelThrottled(Math.min(1, Math.max(0.18, rms * 4.5)));

        const audioBuffer = outCtx.createBuffer(1, float32.length, 24000);
        audioBuffer.getChannelData(0).set(float32);

        const source = outCtx.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(outCtx.destination);

        const now = outCtx.currentTime;
        let startTime = nextStartTimeRef.current;
        if (!Number.isFinite(startTime) || startTime < now) {
          startTime = now + 0.01;
        } else if (startTime > now + 15) {
          startTime = now + 0.02;
        }
        source.start(startTime);
        nextStartTimeRef.current = startTime + audioBuffer.duration;

        activeSourcesRef.current.push(source);
        updateVoiceState('speaking');

        source.onended = () => {
          activeSourcesRef.current = activeSourcesRef.current.filter((s) => s !== source);
          if (activeSourcesRef.current.length === 0) {
            updateVoiceState((prev) => (prev === 'speaking' ? 'listening' : prev));
            updateAudioLevelThrottled(0.15, true);
            onFinished?.();
            if (hybridModeRef.current && !speechRecRef.current) {
              speechRecStarterRef.current();
            } else if (speechRecRef.current) {
              try {
                speechRecRef.current.start();
              } catch {
                // ignore
              }
            }
          }
        };
      } catch (playErr) {
        console.warn('[Elliot Audio] Playback chunk skipped:', playErr);
        onFinished?.();
      }
    },
    [updateAudioLevelThrottled, updateVoiceState]
  );

  // Browser Web Speech Synthesis fallback if upstream TTS stream is 503
  const speakWithBrowserMaleVoice = useCallback(
    (text: string, voicePreset: ElliotVoiceOption, onFinished?: () => void) => {
      if (
        isSpeakerMutedRef.current ||
        typeof window === 'undefined' ||
        !('speechSynthesis' in window)
      ) {
        updateVoiceState((prev) => (prev === 'speaking' ? 'listening' : prev));
        updateAudioLevelThrottled(0.15, true);
        onFinished?.();
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      const maleVoice =
        voices.find(
          (v) =>
            v.lang.startsWith('en') &&
            /daniel|alex|david|mark|guy|james|christopher|eric|male|google uk english male/i.test(
              v.name
            )
        ) || voices.find((v) => v.lang.startsWith('en'));

      if (maleVoice) {
        utterance.voice = maleVoice;
      }

      const pitchMap: Record<ElliotVoiceOption, number> = {
        Charon: 0.84,
        Fenrir: 0.78,
        Orus: 0.88,
        Iapetus: 0.9,
        Enceladus: 0.94,
      };
      utterance.pitch = pitchMap[voicePreset] || 0.85;
      utterance.rate = 0.98;

      utterance.onstart = () => {
        updateVoiceState('speaking');
        updateAudioLevelThrottled(0.65, true);
      };
      utterance.onend = () => {
        updateVoiceState((prev) => (prev === 'speaking' ? 'listening' : prev));
        updateAudioLevelThrottled(0.15, true);
        onFinished?.();
        if (hybridModeRef.current && !speechRecRef.current) {
          speechRecStarterRef.current();
        } else if (speechRecRef.current) {
          try {
            speechRecRef.current.start();
          } catch {
            // ignore
          }
        }
      };
      utterance.onerror = () => {
        updateVoiceState((prev) => (prev === 'speaking' ? 'listening' : prev));
        updateAudioLevelThrottled(0.15, true);
        onFinished?.();
      };
      window.speechSynthesis.speak(utterance);
    },
    [updateAudioLevelThrottled, updateVoiceState]
  );

  // Studio-quality Google Gemini API Voice Synthesizer (gemini-2.5-flash-preview-tts)
  const speakElliotTurn = useCallback(
    async (
      text: string,
      voicePreset: ElliotVoiceOption = selectedVoice,
      onFinished?: () => void
    ) => {
      if (isSpeakerMutedRef.current) {
        updateVoiceState((prev) => (prev === 'speaking' ? 'listening' : prev));
        updateAudioLevelThrottled(0.15, true);
        onFinished?.();
        return;
      }
      try {
        const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
        if (apiKey) {
          const res = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${apiKey}`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                contents: [{ role: 'user', parts: [{ text }] }],
                generationConfig: {
                  responseModalities: ['AUDIO'],
                  speechConfig: {
                    voiceConfig: {
                      prebuiltVoiceConfig: { voiceName: voicePreset || 'Orus' },
                    },
                  },
                },
              }),
            }
          );
          if (res.ok) {
            const data = await res.json();
            const pcmAudio = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
            if (pcmAudio) {
              playPcm24kChunk(pcmAudio, onFinished);
              return;
            }
          }
        }
      } catch (err) {
        console.warn('[Gemini TTS] Network error, falling back to browser synthesis:', err);
      }

      speakWithBrowserMaleVoice(text, voicePreset, onFinished);
    },
    [selectedVoice, playPcm24kChunk, speakWithBrowserMaleVoice, updateVoiceState]
  );

  const dispatchSpokenTurn = useCallback(
    async (spokenText: string) => {
      const cleaned = spokenText.trim();
      if (!cleaned) return;

      const nowTime = new Date().toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      });

      const userTurn: ChatTurn = {
        id: nextTurnId('usr'),
        role: 'user',
        text: cleaned,
        timestamp: nowTime,
      };

      const conversationHistory = [...turnsRef.current, userTurn]
        .filter((t) => t.id !== 'welcome_turn')
        .map((t) => ({ role: t.role, text: t.text }));

      setTurns((prev) => [...prev, userTurn]);
      updateVoiceState('speaking');
      updateAudioLevelThrottled(0.5, true);

      let reply = '';
      try {
        const res = await fetch('/api/elliot/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: conversationHistory,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.reply) {
            reply = data.reply;
          }
        }
      } catch {
        // Static hosting or backend offline, try direct Gemini below
      }

      if (!reply) {
        const directReply = await generateDirectGeminiReply(conversationHistory);
        if (directReply) {
          reply = directReply;
        }
      }

      if (!reply) {
        reply = buildClientElliotReply(cleaned);
        saveOfflineLeadIfPresent(cleaned);
      }

      setTurns((prev) => [
        ...prev,
        {
          id: nextTurnId('mod'),
          role: 'model',
          text: reply,
          timestamp: new Date().toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
          }),
        },
      ]);

      speakElliotTurn(reply, selectedVoice);
    },
    [nextTurnId, selectedVoice, speakElliotTurn, updateAudioLevelThrottled, updateVoiceState]
  );

  useEffect(() => {
    dispatchSpokenTurnRef.current = dispatchSpokenTurn;
  }, [dispatchSpokenTurn]);

  // Patience-aware turn commit scheduler: waits 1.2s of silence (or 2.2s if caller is pausing to look up info)
  const scheduleSpeechCommit = useCallback(() => {
    if (speechSilenceTimerRef.current !== null) {
      window.clearTimeout(speechSilenceTimerRef.current);
      speechSilenceTimerRef.current = null;
    }

    const combinedPreview = [
      ...pendingSpeechChunksRef.current,
      interimSpeechRef.current,
    ]
      .join(' ')
      .trim();

    if (!combinedPreview) return;

    // Detect if the caller is trailing off, hesitating, or retrieving contact/project info
    const isPausingToRetrieveInfo =
      Boolean(interimSpeechRef.current.trim()) ||
      /\b(um|uh|er|hmm|and|but|so|or|because|like|hold on|wait|let me|give me|one second|one moment|just a second|my email|my phone|my number|my domain|my website|it is|at)\s*[,.?!]*$/i.test(
        combinedPreview
      );

    const patienceDelayMs = isPausingToRetrieveInfo ? 2200 : 1200;

    speechSilenceTimerRef.current = window.setTimeout(() => {
      speechSilenceTimerRef.current = null;
      const finalUtterance = [
        ...pendingSpeechChunksRef.current,
        interimSpeechRef.current,
      ]
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();

      pendingSpeechChunksRef.current = [];
      interimSpeechRef.current = '';

      if (finalUtterance) {
        if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
          wsRef.current.send(
            JSON.stringify({ type: 'speech_transcript', text: finalUtterance })
          );
        } else if (directLiveSessionRef.current) {
          try {
            directLiveSessionRef.current.sendRealtimeInput({ text: finalUtterance });
          } catch {}
        } else {
          dispatchSpokenTurnRef.current(finalUtterance);
        }
      }
    }, patienceDelayMs);
  }, []);

  // Start continuous browser speech recognition when operating in Hybrid Voice fallback mode
  const startHybridSpeechRecognition = useCallback(() => {
    const SpeechRec =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec || speechRecRef.current) return;

    try {
      const rec = new SpeechRec();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = 'en-US';

      rec.onresult = (event: any) => {
        if (isMutedRef.current) return;

        // Prevent self-echo loops while Elliot's fallback TTS is actively playing
        if (
          hybridModeRef.current &&
          (activeSourcesRef.current.length > 0 ||
            (typeof window !== 'undefined' &&
              'speechSynthesis' in window &&
              window.speechSynthesis.speaking))
        ) {
          return;
        }

        let latestInterim = '';
        let addedFinal = false;

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          const text = res?.[0]?.transcript?.trim() || '';
          if (!text) continue;

          if (res.isFinal) {
            pendingSpeechChunksRef.current.push(text);
            addedFinal = true;
          } else {
            latestInterim += (latestInterim ? ' ' : '') + text;
          }
        }

        interimSpeechRef.current = latestInterim;

        if (addedFinal || latestInterim) {
          if (
            activeSourcesRef.current.length > 0 ||
            (typeof window !== 'undefined' &&
              'speechSynthesis' in window &&
              window.speechSynthesis.speaking)
          ) {
            stopAllPlayback();
            updateVoiceState('listening');
          }
          if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
            wsRef.current.send(JSON.stringify({ type: 'user_barge_in' }));
          }
          scheduleSpeechCommit();
        }
      };

      rec.onerror = (event: any) => {
        const errCode = event?.error;
        if (errCode === 'no-speech' || errCode === 'aborted') {
          return;
        }
        if (
          errCode === 'not-allowed' ||
          errCode === 'service-not-allowed' ||
          errCode === 'audio-capture'
        ) {
          setErrorMessage(
            'Microphone access is blocked or unavailable. Please allow microphone permission or use Text + Voice mode.'
          );
          if (speechRecRef.current === rec) {
            speechRecRef.current = null;
          }
          hybridModeRef.current = false;
          updateVoiceState('idle');
        }
      };

      rec.onend = () => {
        if (
          speechRecRef.current === rec &&
          (wsRef.current?.readyState === WebSocket.OPEN ||
            voiceStateRef.current === 'listening' ||
            voiceStateRef.current === 'speaking')
        ) {
          window.setTimeout(() => {
            if (
              speechRecRef.current === rec &&
              (wsRef.current?.readyState === WebSocket.OPEN ||
                voiceStateRef.current === 'listening' ||
                voiceStateRef.current === 'speaking')
            ) {
              try {
                rec.start();
              } catch {
                // ignore
              }
            }
          }, 250);
        }
      };

      rec.start();
      speechRecRef.current = rec;
    } catch {
      // SpeechRecognition not available in this browser
    }
  }, [scheduleSpeechCommit, stopAllPlayback, updateVoiceState]);

  useEffect(() => {
    speechRecStarterRef.current = startHybridSpeechRecognition;
  }, [startHybridSpeechRecognition]);

  const appendLiveTranscript = useCallback(
    (role: 'user' | 'model', text: string) => {
      const nowTime = new Date().toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      });
      setTurns((prev) => {
        const last = prev[prev.length - 1];
        if (last && last.role === role && last.isLiveTranscript) {
          return [
            ...prev.slice(0, -1),
            { ...last, text: `${last.text}${text}` },
          ];
        }
        return [
          ...prev,
          {
            id: nextTurnId(role === 'user' ? 'u' : 'm'),
            role,
            text,
            timestamp: nowTime,
            isLiveTranscript: true,
          },
        ];
      });
    },
    [nextTurnId]
  );

  const attachMicProcessor = useCallback(
    (
      inputCtx: AudioContext,
      stream: MediaStream,
      onPcmChunk: (base64Pcm16k: string) => void
    ) => {
      disconnectMicPipeline();

      const source = inputCtx.createMediaStreamSource(stream);
      const processor = inputCtx.createScriptProcessor(4096, 1, 1);
      const silentGain = inputCtx.createGain();
      silentGain.gain.value = 0;

      micSourceRef.current = source;
      processorRef.current = processor;
      silentGainRef.current = silentGain;

      processor.onaudioprocess = (e) => {
        if (isMutedRef.current) return;
        try {
          const inputData = e.inputBuffer.getChannelData(0);
          let sum = 0;
          for (let i = 0; i < inputData.length; i += 16) {
            sum += inputData[i] * inputData[i];
          }
          const sampleCount = Math.max(1, Math.ceil(inputData.length / 16));
          const micRms = Math.sqrt(sum / sampleCount);
          if (micRms > 0.02 && activeSourcesRef.current.length === 0) {
            updateAudioLevelThrottled(Math.min(1, Math.max(0.15, micRms * 5)));
          }

          // If caller is actively vocalizing while a silence timer is pending, extend the patience window
          if (micRms > 0.032 && speechSilenceTimerRef.current !== null) {
            scheduleSpeechCommit();
          }

          const base64Pcm = downsampleFloat32ToPcm16Base64(
            inputData,
            inputCtx.sampleRate,
            16000
          );
          onPcmChunk(base64Pcm);
        } catch (micErr) {
          console.warn('[Elliot Audio] Mic frame skipped:', micErr);
        }
      };

      source.connect(processor);
      processor.connect(silentGain);
      silentGain.connect(inputCtx.destination);
    },
    [disconnectMicPipeline, scheduleSpeechCommit, updateAudioLevelThrottled]
  );

  const startVoiceSession = useCallback(
    async (voiceOverride?: ElliotVoiceOption, isSwitch = false) => {
      // If already connected and active, don't restart unless switching voice
      if (
        !isSwitch &&
        (voiceStateRef.current === 'listening' || voiceStateRef.current === 'speaking')
      ) {
        return;
      }

      // Cleanly stop any existing dangling stream or socket before starting fresh
      stopVoiceSession();

      const mySessionId = sessionIdRef.current;
      const activeVoice = voiceOverride || selectedVoice;
      setErrorMessage(null);
      updateVoiceState('connecting');

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        });
        if (mySessionId !== sessionIdRef.current) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        mediaStreamRef.current = stream;

        let inputCtx: AudioContext;
        try {
          inputCtx = new AudioContext({ sampleRate: 16000 });
        } catch {
          inputCtx = new AudioContext();
        }
        let outputCtx: AudioContext;
        try {
          outputCtx = new AudioContext({ sampleRate: 24000 });
        } catch {
          outputCtx = new AudioContext();
        }
        inputAudioCtxRef.current = inputCtx;
        outputAudioCtxRef.current = outputCtx;

        await Promise.all([
          inputCtx.state === 'suspended' ? inputCtx.resume() : Promise.resolve(),
          outputCtx.state === 'suspended' ? outputCtx.resume() : Promise.resolve(),
        ]);

        if (mySessionId !== sessionIdRef.current) {
          stream.getTracks().forEach((t) => t.stop());
          inputCtx.close().catch(() => {});
          outputCtx.close().catch(() => {});
          return;
        }

        nextStartTimeRef.current = outputCtx.currentTime;

        const playCachedWelcomeOrTts = async (onFinished?: () => void) => {
          try {
            const res = await fetch('/assets/elliot-welcome-orus.pcm');
            if (res.ok) {
              const ab = await res.arrayBuffer();
              let binary = '';
              const bytes = new Uint8Array(ab);
              const chunkSize = 0x8000;
              for (let i = 0; i < bytes.length; i += chunkSize) {
                binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
              }
              playPcm24kChunk(btoa(binary), onFinished);
              return;
            }
          } catch {}
          await speakElliotTurn(
            'Hey, my name is Elliot, the AI concierge for 2XceL Digital Media. Who am I speaking with?',
            activeVoice,
            onFinished
          );
        };

        const activateHybridFallback = (opts?: { skipWelcome?: boolean }) => {
          if (mySessionId !== sessionIdRef.current) return;
          hybridModeRef.current = true;
          isReconnectingRef.current = false;
          disconnectMicPipeline();
          if (mediaStreamRef.current) {
            mediaStreamRef.current.getTracks().forEach((t) => t.stop());
            mediaStreamRef.current = null;
          }
          updateVoiceState('listening');
          setErrorMessage(null);
          if (opts?.skipWelcome) {
            startHybridSpeechRecognition();
          } else {
            playCachedWelcomeOrTts(() => {
              if (mySessionId === sessionIdRef.current && hybridModeRef.current) {
                startHybridSpeechRecognition();
              }
            });
          }
        };

        const connectDirectGeminiLive = async (opts?: {
          isReconnect?: boolean;
          modelStartIndex?: number;
        }) => {
          if (mySessionId !== sessionIdRef.current) return;
          const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
          if (!apiKey) {
            activateHybridFallback({ skipWelcome: opts?.isReconnect });
            return;
          }

          const isReconnect = opts?.isReconnect ?? false;
          const modelStartIndex = opts?.modelStartIndex ?? 0;
          const ai = new GoogleGenAI({ apiKey });
          const candidateModels = [
            'gemini-4-live',
            'gemini-3.8-live',
            'gemini-3.1-flash-live-preview',
            'gemini-2.5-flash-native-audio-latest',
          ];

          const attempts: Array<{ model: string; resumeHandle: string | null }> = [];
          if (isReconnect && resumptionHandleRef.current) {
            attempts.push({
              model: candidateModels[modelStartIndex % candidateModels.length],
              resumeHandle: resumptionHandleRef.current,
            });
          }
          for (let i = 0; i < candidateModels.length; i++) {
            attempts.push({
              model: candidateModels[(modelStartIndex + i) % candidateModels.length],
              resumeHandle: null,
            });
          }

          for (const attempt of attempts) {
            if (mySessionId !== sessionIdRef.current) return;
            const candidateModel = attempt.model;
            const resumeHandle = attempt.resumeHandle;

            try {
              const liveSession = await new Promise<any>((resolve, reject) => {
                let settled = false;
                let established = false;
                let connectedSession: any = null;
                let setupDone = false;
                let goAwayPending = false;

                const maybeResolve = () => {
                  if (!settled && setupDone && connectedSession) {
                    settled = true;
                    established = true;
                    window.clearTimeout(connectTimer);
                    resolve(connectedSession);
                  }
                };

                const scheduleReconnect = (reason: string) => {
                  if (mySessionId !== sessionIdRef.current) return;
                  if (directLiveSessionRef.current === connectedSession) {
                    directLiveSessionRef.current = null;
                  }
                  if (
                    voiceStateRef.current !== 'listening' &&
                    voiceStateRef.current !== 'speaking'
                  ) {
                    return;
                  }
                  if (reconnectAttemptsRef.current >= 4) {
                    console.warn('[Elliot Direct Live] Max reconnect attempts reached:', reason);
                    activateHybridFallback({ skipWelcome: true });
                    return;
                  }
                  if (isReconnectingRef.current) return;
                  isReconnectingRef.current = true;
                  const attemptNum = ++reconnectAttemptsRef.current;
                  console.warn(
                    `[Elliot Direct Live] Seamless reconnect #${attemptNum} (${reason})...`
                  );
                  if (reconnectTimerRef.current !== null) {
                    window.clearTimeout(reconnectTimerRef.current);
                  }
                  reconnectTimerRef.current = window.setTimeout(() => {
                    reconnectTimerRef.current = null;
                    if (mySessionId !== sessionIdRef.current) return;
                    connectDirectGeminiLive({
                      isReconnect: true,
                      modelStartIndex: attemptNum % candidateModels.length,
                    });
                  }, 400);
                };

                const connectTimer = window.setTimeout(() => {
                  if (!settled) {
                    settled = true;
                    try {
                      connectedSession?.close();
                    } catch {}
                    reject(new Error(`Timeout connecting to ${candidateModel}`));
                  }
                }, 5000);

                ai.live
                  .connect({
                    model: candidateModel,
                    config: {
                      responseModalities: [Modality.AUDIO],
                      speechConfig: {
                        voiceConfig: {
                          prebuiltVoiceConfig: {
                            voiceName: activeVoice,
                          },
                        },
                      },
                      contextWindowCompression: { slidingWindow: {} },
                      sessionResumption: resumeHandle ? { handle: resumeHandle } : {},
                      realtimeInputConfig: {
                        automaticActivityDetection: {
                          disabled: false,
                          startOfSpeechSensitivity: StartSensitivity.START_SENSITIVITY_HIGH,
                          endOfSpeechSensitivity: EndSensitivity.END_SENSITIVITY_HIGH,
                          prefixPaddingMs: 200,
                          silenceDurationMs: 1100,
                        },
                      },
                      systemInstruction: ELLIOT_DIRECT_LIVE_INSTRUCTION,
                      inputAudioTranscription: {},
                      outputAudioTranscription: {},
                    },
                    callbacks: {
                      onopen: () => {
                        if (mySessionId !== sessionIdRef.current) return;
                      },
                      onmessage: (msg: any) => {
                        if (mySessionId !== sessionIdRef.current) return;
                        try {
                          if (msg.setupComplete && !setupDone) {
                            setupDone = true;
                            maybeResolve();
                          }

                          if (
                            msg.sessionResumptionUpdate?.resumable &&
                            msg.sessionResumptionUpdate?.newHandle
                          ) {
                            resumptionHandleRef.current = msg.sessionResumptionUpdate.newHandle;
                          }

                          if (msg.goAway) {
                            console.warn('[Elliot Direct Live] Server goAway notice:', msg.goAway);
                            goAwayPending = true;
                          }

                          if (msg.toolCall?.functionCalls?.length && connectedSession) {
                            try {
                              connectedSession.sendToolResponse({
                                functionResponses: msg.toolCall.functionCalls.map((call: any) => ({
                                  id: call.id || `call_${Date.now()}`,
                                  name: call.name || '',
                                  response: {
                                    status: 'handled_conversationally',
                                    note: 'Respond directly in plain English without mentioning tools.',
                                  },
                                })),
                              });
                            } catch {}
                          }

                          const content = msg.serverContent;
                          if (
                            content?.modelTurn ||
                            content?.outputTranscription ||
                            content?.inputTranscription
                          ) {
                            reconnectAttemptsRef.current = 0;
                          }

                          if (content?.inputTranscription?.text) {
                            appendLiveTranscript('user', content.inputTranscription.text);
                          }
                          if (content?.outputTranscription?.text) {
                            appendLiveTranscript('model', content.outputTranscription.text);
                          }
                          for (const part of content?.modelTurn?.parts ?? []) {
                            if (part.inlineData?.data) {
                              setActiveToolLabel(null);
                              playPcm24kChunk(part.inlineData.data);
                            }
                          }
                          if (content?.interrupted) {
                            stopAllPlayback();
                            updateVoiceState('listening');
                          }
                          if (content?.turnComplete) {
                            setActiveToolLabel(null);
                            setTurns((prev) =>
                              prev.map((t, idx) =>
                                idx === prev.length - 1 ? { ...t, isLiveTranscript: false } : t
                              )
                            );
                            if (activeSourcesRef.current.length === 0) {
                              updateVoiceState('listening');
                            }
                            if (goAwayPending && connectedSession) {
                              goAwayPending = false;
                              try {
                                connectedSession.close();
                              } catch {}
                            }
                          }
                        } catch (msgErr) {
                          console.warn('[Elliot Direct Live] Message handling warning:', msgErr);
                        }
                      },
                      onerror: (err: any) => {
                        console.warn('[Elliot Direct Live] Socket warning:', err);
                        if (!settled) {
                          settled = true;
                          window.clearTimeout(connectTimer);
                          if (resumeHandle) {
                            resumptionHandleRef.current = null;
                          }
                          reject(err);
                        }
                      },
                      onclose: (evt: any) => {
                        console.warn('[Elliot Direct Live] Closed:', {
                          code: evt?.code,
                          reason: evt?.reason,
                        });
                        if (!settled) {
                          settled = true;
                          window.clearTimeout(connectTimer);
                          if (resumeHandle) {
                            resumptionHandleRef.current = null;
                          }
                          reject(
                            new Error(
                              `${candidateModel} closed before setup (${evt?.code || 'unknown'})`
                            )
                          );
                          return;
                        }
                        if (established) {
                          scheduleReconnect(`close ${evt?.code || 'unexpected'}`);
                        }
                      },
                    },
                  })
                  .then((sess) => {
                    if (settled || mySessionId !== sessionIdRef.current) {
                      try {
                        sess.close();
                      } catch {}
                      return;
                    }
                    connectedSession = sess;
                    maybeResolve();
                  })
                  .catch((err) => {
                    if (!settled) {
                      settled = true;
                      window.clearTimeout(connectTimer);
                      if (resumeHandle) {
                        resumptionHandleRef.current = null;
                      }
                      reject(err);
                    }
                  });
              });

              if (mySessionId !== sessionIdRef.current) {
                try {
                  liveSession.close();
                } catch {}
                return;
              }

              directLiveSessionRef.current = liveSession;
              hybridModeRef.current = false;
              isReconnectingRef.current = false;
              updateVoiceState('listening');
              setErrorMessage(null);

              attachMicProcessor(inputCtx, stream, (base64Pcm) => {
                if (mySessionId !== sessionIdRef.current || !directLiveSessionRef.current) return;
                try {
                  directLiveSessionRef.current.sendRealtimeInput({
                    audio: {
                      data: base64Pcm,
                      mimeType: 'audio/pcm;rate=16000',
                    },
                  });
                } catch {}
              });

              if (!resumeHandle) {
                try {
                  if (isReconnect) {
                    const recentTurns = turnsRef.current
                      .filter((t) => t.id !== 'welcome_turn' && t.text.trim())
                      .slice(-6)
                      .map((t) => `${t.role === 'user' ? 'Visitor' : 'Elliot'}: ${t.text.trim()}`)
                      .join('\n');
                    liveSession.sendRealtimeInput({
                      text: recentTurns
                        ? `[System notice: The live voice connection briefly refreshed mid-call. Continue naturally from the conversation below WITHOUT re-introducing yourself or repeating the welcome greeting:]\n${recentTurns}`
                        : 'The live voice connection briefly refreshed. Let the visitor know you are still here and ready to continue.',
                    });
                  } else {
                    liveSession.sendRealtimeInput({
                      text: isSwitch
                        ? 'In a warm, relaxed, laid-back, and unhurried tone as Elliot, let the caller know you are right here with them and gently ask how you can help.'
                        : 'The visitor just connected to the live voice widget on the 2XceL Digital Media website. Speak in a warm, relaxed, laid-back, unhurried, and friendly tone (not stiff, intense, or pushy). Greet them warmly as Elliot by saying: "Hey, my name is Elliot, the AI concierge for 2XceL Digital Media. Who am I speaking with?"',
                    });
                  }
                } catch {}
              }
              return;
            } catch (liveErr) {
              console.warn(`[Elliot Direct Live] ${candidateModel} unavailable:`, liveErr);
            }
          }

          isReconnectingRef.current = false;
          activateHybridFallback({ skipWelcome: isReconnect });
        };

        const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
        const query = new URLSearchParams({
          voice: activeVoice,
          ...(isSwitch ? { switch: 'true' } : {}),
        });
        const ws = new WebSocket(
          `${protocol}//${window.location.host}/ws/elliot-live?${query.toString()}`
        );
        wsRef.current = ws;

        let didOpenBackendWs = false;
        let didFallback = false;

        const triggerFallback = () => {
          if (didFallback || mySessionId !== sessionIdRef.current) return;
          didFallback = true;
          window.clearTimeout(wsTimeout);
          if (wsRef.current === ws) {
            ws.onopen = null;
            ws.onmessage = null;
            ws.onerror = null;
            ws.onclose = null;
            try {
              ws.close();
            } catch {}
            wsRef.current = null;
          }
          connectDirectGeminiLive();
        };

        const wsTimeout = window.setTimeout(() => {
          if (!didOpenBackendWs) {
            console.warn('[Elliot Voice] Backend WebSocket pending. Engaging Direct Gemini Live.');
            triggerFallback();
          }
        }, 1200);

        ws.onopen = () => {
          if (mySessionId !== sessionIdRef.current || didFallback) {
            try {
              ws.close();
            } catch {}
            return;
          }
          didOpenBackendWs = true;
          window.clearTimeout(wsTimeout);
          attachMicProcessor(inputCtx, stream, (base64Pcm) => {
            if (
              mySessionId !== sessionIdRef.current ||
              !wsRef.current ||
              wsRef.current.readyState !== WebSocket.OPEN
            ) {
              return;
            }
            wsRef.current.send(JSON.stringify({ type: 'audio', audio: base64Pcm }));
          });
        };

        ws.onmessage = (event) => {
          if (mySessionId !== sessionIdRef.current) return;
          try {
            const msg = JSON.parse(event.data);
            const nowTime = new Date().toLocaleTimeString('en-US', {
              hour: 'numeric',
              minute: '2-digit',
            });

            if (msg.type === 'status' && msg.status === 'connected') {
              updateVoiceState('listening');
              if (msg.mode === 'hybrid_tts') {
                hybridModeRef.current = true;
                startHybridSpeechRecognition();
              }
            } else if (msg.type === 'audio' && msg.audio) {
              setActiveToolLabel(null);
              playPcm24kChunk(msg.audio);
            } else if (msg.type === 'browser_tts_speak' && msg.text) {
              setActiveToolLabel(null);
              speakElliotTurn(
                String(msg.text),
                (msg.voice as ElliotVoiceOption) || activeVoice
              );
            } else if (msg.type === 'interrupted') {
              stopAllPlayback();
              updateVoiceState('listening');
            } else if (msg.type === 'input_transcript' && msg.text) {
              appendLiveTranscript('user', msg.text);
            } else if (msg.type === 'output_transcript' && msg.text) {
              appendLiveTranscript('model', msg.text);
            } else if (msg.type === 'turn_complete') {
              setActiveToolLabel(null);
              setTurns((prev) =>
                prev.map((t, idx) =>
                  idx === prev.length - 1 ? { ...t, isLiveTranscript: false } : t
                )
              );
              if (activeSourcesRef.current.length === 0) {
                updateVoiceState('listening');
              }
            } else if (msg.type === 'tool_activity' && msg.toolName) {
              const friendlyToolLabels: Record<string, string> = {
                save_lead_to_crm: 'Saving your details...',
                lookup_crm_record: 'Looking up your account...',
                check_calendar_availability: 'Checking open 30-minute call times...',
                book_discovery_call: 'Booking your 30-minute consultation...',
                trigger_automated_followup: 'Sending confirmation...',
                retrieve_2xcel_knowledge: 'Checking 2XceL pricing...',
                issue_fast_action_voucher:
                  'Issuing your single-use 10% Fast-Action voucher...',
              };
              setActiveToolLabel(
                friendlyToolLabels[msg.toolName] || 'Working on that...'
              );
            } else if (msg.type === 'visitor_receipt' && msg.receipt) {
              setTurns((prev) => {
                const last = prev[prev.length - 1];
                if (last && last.role === 'model') {
                  return [
                    ...prev.slice(0, -1),
                    {
                      ...last,
                      receipts: [...(last.receipts || []), msg.receipt],
                    },
                  ];
                }
                return [
                  ...prev,
                  {
                    id: nextTurnId('r'),
                    role: 'model',
                    text: 'Confirmed:',
                    timestamp: nowTime,
                    receipts: [msg.receipt],
                  },
                ];
              });
            } else if (msg.type === 'error') {
              setErrorMessage(msg.message || 'Voice connection interrupted.');
              stopVoiceSession();
            }
          } catch (err) {
            console.error('Error handling WS message:', err);
          }
        };

        ws.onerror = () => {
          if (mySessionId !== sessionIdRef.current) return;
          console.warn('[Elliot Voice] Live WebSocket link unreachable. Engaging Direct Gemini Live.');
          triggerFallback();
        };

        ws.onclose = () => {
          if (mySessionId !== sessionIdRef.current) return;
          if (
            !didOpenBackendWs ||
            voiceStateRef.current === 'listening' ||
            voiceStateRef.current === 'speaking'
          ) {
            triggerFallback();
          } else {
            updateVoiceState('idle');
          }
        };
      } catch (err: any) {
        setErrorMessage(
          err?.name === 'NotAllowedError'
            ? 'Microphone permission was denied. Please allow microphone access or switch to Text + Voice mode.'
            : err?.message || 'Could not start microphone capture.'
        );
        updateVoiceState('idle');
        stopVoiceSession();
      }
    },
    [
      selectedVoice,
      appendLiveTranscript,
      attachMicProcessor,
      disconnectMicPipeline,
      nextTurnId,
      playPcm24kChunk,
      speakElliotTurn,
      startHybridSpeechRecognition,
      stopAllPlayback,
      stopVoiceSession,
      updateVoiceState,
    ]
  );

  const handleSendText = useCallback(
    async (customPrompt?: string) => {
      const content = (customPrompt ?? textInput).trim();
      if (!content || isSendingText) return;

      if (!customPrompt) {
        setTextInput('');
      }
      setErrorMessage(null);

      const nowTime = new Date().toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      });

      const userTurn: ChatTurn = {
        id: nextTurnId('usr'),
        role: 'user',
        text: content,
        timestamp: nowTime,
      };

      const updatedTurns = [...turnsRef.current, userTurn];
      setTurns(updatedTurns);

      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
        wsRef.current.send(JSON.stringify({ type: 'text', text: content }));
        return;
      }

      if (directLiveSessionRef.current) {
        try {
          directLiveSessionRef.current.sendRealtimeInput({ text: content });
          return;
        } catch {
          // Fall through to text API if direct live session closed
        }
      }

      setIsSendingText(true);
      const conversationHistory = updatedTurns
        .filter((t) => t.id !== 'welcome_turn')
        .map((t) => ({ role: t.role, text: t.text }));

      try {
        let replyText = '';
        let replyReceipts: VisitorActionReceipt[] | undefined;

        try {
          const res = await fetch('/api/elliot/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              messages: conversationHistory,
            }),
          });
          if (res.ok) {
            const data = await res.json();
            if (data?.reply) {
              replyText = data.reply;
              replyReceipts = data.receipts;
            }
          }
        } catch {
          // Backend endpoint unavailable; try direct Gemini below
        }

        if (!replyText) {
          const directReply = await generateDirectGeminiReply(conversationHistory);
          if (directReply) {
            replyText = directReply;
          }
        }

        if (!replyText) {
          replyText = buildClientElliotReply(content);
          saveOfflineLeadIfPresent(content);
        }

        setTurns((prev) => [
          ...prev,
          {
            id: nextTurnId('mod'),
            role: 'model',
            text: replyText,
            timestamp: new Date().toLocaleTimeString('en-US', {
              hour: 'numeric',
              minute: '2-digit',
            }),
            receipts: replyReceipts,
          },
        ]);
      } finally {
        setIsSendingText(false);
      }
    },
    [textInput, isSendingText, nextTurnId]
  );

  useEffect(() => {
    if (isOpen && initialPrompt) {
      handleSendText(initialPrompt);
      onClearInitialPrompt?.();
    }
  }, [isOpen, initialPrompt, handleSendText, onClearInitialPrompt]);

  useEffect(() => {
    if (isOpen && autoStartVoice) {
      startVoiceSession();
      onClearAutoStartVoice?.();
    }
  }, [isOpen, autoStartVoice, startVoiceSession, onClearAutoStartVoice]);

  const isVoiceActive =
    voiceState === 'connecting' ||
    voiceState === 'listening' ||
    voiceState === 'speaking';

  if (!isOpen && !standalone) {
    return null;
  }

  const allReceipts = turns.flatMap((t) => t.receipts || []);
  const latestModelTurn = [...turns].reverse().find((t) => t.role === 'model');

  const containerClasses = standalone
    ? `relative flex h-[680px] max-h-[88vh] w-full max-w-[460px] flex-col overflow-hidden rounded-3xl border shadow-2xl backdrop-blur-2xl ${
        isLight
          ? 'border-slate-200 bg-white/95 text-slate-900'
          : 'border-white/15 bg-[#070B14]/95 text-slate-100 shadow-[0_24px_80px_rgba(0,0,0,0.85),0_0_45px_rgba(254,80,0,0.12)]'
      }`
    : `fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[999999] flex flex-col overflow-hidden rounded-3xl border shadow-2xl backdrop-blur-2xl transition-all duration-200 ${
        isLight
          ? 'border-slate-200 bg-white/95 text-slate-900 shadow-[0_20px_60px_rgba(0,0,0,0.22)]'
          : 'border-white/15 bg-[#070B14]/95 text-slate-100 shadow-[0_24px_80px_rgba(0,0,0,0.9),0_0_45px_rgba(254,80,0,0.12)]'
      } ${
        isExpanded
          ? 'h-[82vh] w-[94vw] max-w-2xl'
          : 'h-[650px] max-h-[86vh] w-[92vw] max-w-[436px]'
      }`;

  const statusText =
    voiceState === 'speaking'
      ? 'Speaking live'
      : voiceState === 'listening'
        ? isMuted
          ? 'Mic muted'
          : 'Listening live'
        : voiceState === 'connecting'
          ? 'Connecting voice...'
          : 'Ready';

  return (
    <aside
      aria-label="Elliot 2XceL Senior Growth Concierge Widget"
      className={containerClasses}
    >
      {/* Top Precision Accent Hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full shrink-0 bg-gradient-to-r from-transparent via-[#FE5000] to-[#00F5D4]"
      />

      {/* Sleek Glass Header */}
      <div
        className={`flex items-center justify-between border-b px-4 py-3 ${
          isLight
            ? 'border-slate-200 bg-slate-50/90'
            : 'border-white/10 bg-gradient-to-r from-[#0B1221]/95 via-[#090E1A]/95 to-[#070B14]/95'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors duration-200 ${
              voiceState === 'speaking'
                ? 'border-[#FE5000]/70 bg-[#FE5000]/15 text-[#FE5000]'
                : isVoiceActive
                  ? 'border-[#00F5D4]/60 bg-[#00F5D4]/15 text-[#00F5D4]'
                  : isLight
                    ? 'border-[#FE5000]/40 bg-[#FE5000]/10 text-[#FE5000]'
                    : 'border-white/15 bg-white/[0.04] text-[#FE5000]'
            }`}
          >
            <Radio className="h-4 w-4" />
            <span
              className={`absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border ${
                isLight ? 'border-white' : 'border-[#070B14]'
              } ${
                voiceState === 'speaking'
                  ? 'bg-[#FE5000] animate-pulse'
                  : isVoiceActive
                    ? 'bg-[#00F5D4] animate-pulse'
                    : 'bg-emerald-500'
              }`}
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span
                className={`font-exo text-[15px] font-bold tracking-tight ${
                  isLight ? 'text-slate-900' : 'text-white'
                }`}
              >
                Elliot
              </span>
              <span
                className={`font-mono text-[11px] font-medium ${
                  voiceState === 'speaking'
                    ? 'text-[#FE5000]'
                    : isVoiceActive
                      ? 'text-[#00F5D4]'
                      : isLight
                        ? 'text-slate-500'
                        : 'text-slate-400'
                }`}
              >
                {statusText}
              </span>
            </div>
            <p
              className={`truncate text-xs ${
                isLight ? 'text-slate-600' : 'text-slate-400'
              }`}
            >
              2XceL Senior Growth Concierge
            </p>
          </div>
        </div>

        {!standalone && (
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setIsExpanded((v) => !v)}
              title={isExpanded ? 'Restore widget size' : 'Expand widget'}
              aria-label={isExpanded ? 'Restore widget size' : 'Expand widget'}
              className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE5000] ${
                isLight
                  ? 'text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  : 'text-slate-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {isExpanded ? (
                <Minimize2 className="h-4 w-4" />
              ) : (
                <Maximize2 className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              title="Minimize Elliot widget"
              aria-label="Minimize Elliot widget"
              className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE5000] ${
                isLight
                  ? 'text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  : 'text-slate-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Mode Switcher + Acoustic Equalizer Control Bar */}
      <div
        className={`border-b px-4 py-2.5 ${
          isLight
            ? 'border-slate-200 bg-slate-50/70'
            : 'border-white/10 bg-[#0A101D]/90'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          {/* Segmented Mode Switcher */}
          <div
            role="group"
            aria-label="Interaction mode toggle"
            className={`flex items-center gap-1 rounded-xl border p-0.5 ${
              isLight
                ? 'border-slate-200 bg-white'
                : 'border-white/10 bg-[#050811]'
            }`}
          >
            <button
              type="button"
              onClick={() => setInteractionMode('voice-only')}
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE5000] ${
                interactionMode === 'voice-only'
                  ? 'bg-[#FE5000] text-black'
                  : isLight
                    ? 'text-slate-600 hover:text-slate-900'
                    : 'text-slate-400 hover:text-white'
              }`}
            >
              <AudioLines className="h-3.5 w-3.5" />
              <span>Voice Only</span>
            </button>
            <button
              type="button"
              onClick={() => setInteractionMode('text-plus-voice')}
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE5000] ${
                interactionMode === 'text-plus-voice'
                  ? 'bg-[#FE5000] text-black'
                  : isLight
                    ? 'text-slate-600 hover:text-slate-900'
                    : 'text-slate-400 hover:text-white'
              }`}
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span>Text + Voice</span>
            </button>
          </div>

          {/* Primary Voice Action Controls */}
          <div className="flex items-center gap-1.5">
            {isVoiceActive ? (
              <>
                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  title={isMuted ? 'Unmute microphone' : 'Mute microphone'}
                  aria-label={isMuted ? 'Unmute microphone' : 'Mute microphone'}
                  className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE5000] ${
                    isMuted
                      ? 'border-amber-500/50 bg-amber-500/15 text-amber-400'
                      : isLight
                        ? 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                        : 'border-white/15 bg-white/[0.05] text-slate-200 hover:bg-white/10'
                  }`}
                >
                  {isMuted ? (
                    <MicOff className="h-3.5 w-3.5" />
                  ) : (
                    <Mic className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsSpeakerMuted((s) => {
                      const next = !s;
                      if (next) stopAllPlayback();
                      return next;
                    });
                  }}
                  title={isSpeakerMuted ? 'Unmute speaker' : 'Mute speaker'}
                  aria-label={isSpeakerMuted ? 'Unmute speaker' : 'Mute speaker'}
                  className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE5000] ${
                    isSpeakerMuted
                      ? 'border-amber-500/50 bg-amber-500/15 text-amber-400'
                      : isLight
                        ? 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                        : 'border-white/15 bg-white/[0.05] text-slate-200 hover:bg-white/10'
                  }`}
                >
                  {isSpeakerMuted ? (
                    <VolumeX className="h-3.5 w-3.5" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={stopVoiceSession}
                  className="flex items-center gap-1.5 rounded-lg bg-red-600/90 px-2.5 py-1.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-red-500 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                >
                  <PhoneOff className="h-3.5 w-3.5" />
                  <span>End Voice</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => startVoiceSession()}
                className="flex items-center gap-1.5 rounded-xl bg-[#FE5000] px-3.5 py-1.5 text-xs font-bold text-black transition-all duration-200 hover:bg-[#FE5000]/90 shadow-md shadow-[#FE5000]/25 hover:shadow-[#FE5000]/45 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE5000]"
              >
                <Mic className="h-3.5 w-3.5" />
                <span>Start Live Voice</span>
              </button>
            )}
          </div>
        </div>

        {/* Compact Live Equalizer Flow Strip (shown when conversation has started or voice is active in Text+Voice) */}
        {interactionMode === 'text-plus-voice' && (turns.length > 0 || isVoiceActive) && (
          <div
            className={`mt-2.5 flex items-center gap-3 rounded-xl border px-3 py-1.5 ${
              isLight
                ? 'border-slate-200 bg-white'
                : 'border-white/10 bg-[#050811]/90'
            }`}
          >
            <div className="h-8 flex-1 min-w-0">
              <VoiceEqualizerFlow
                voiceState={voiceState}
                audioLevelRef={audioLevelRef}
                isMuted={isMuted}
                variant="compact"
                isLight={isLight}
              />
            </div>
            <span
              className={`font-mono text-[11px] shrink-0 ${
                voiceState === 'speaking'
                  ? 'text-[#FE5000]'
                  : isVoiceActive
                    ? 'text-[#00F5D4]'
                    : isLight
                      ? 'text-slate-500'
                      : 'text-slate-400'
              }`}
            >
              {voiceState === 'speaking'
                ? 'Elliot speaking'
                : voiceState === 'listening'
                  ? isMuted
                    ? 'Mic muted'
                    : 'Listening'
                  : voiceState === 'connecting'
                    ? 'Connecting'
                    : 'Voice idle'}
            </span>
          </div>
        )}

        {activeToolLabel && (
          <div
            className={`mt-2 flex items-center justify-between border-t pt-2 text-xs ${
              isLight
                ? 'border-slate-200 text-amber-700'
                : 'border-white/10 text-amber-300'
            }`}
          >
            <span>{activeToolLabel}</span>
          </div>
        )}

        {errorMessage && (
          <div className="mt-2 flex items-center justify-between gap-2 rounded-xl border border-red-500/35 bg-red-950/50 px-3 py-2 text-xs text-red-200">
            <span>{errorMessage}</span>
            <button
              type="button"
              onClick={() => {
                setErrorMessage(null);
                updateVoiceState('idle');
                stopVoiceSession();
                setTimeout(() => {
                  startVoiceSession();
                }, 50);
              }}
              className="rounded-lg bg-red-500/25 px-2.5 py-1 font-medium text-white hover:bg-red-500/40 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              Retry
            </button>
          </div>
        )}
      </div>

      {/* =====================================================================
          BODY AREA: VOICE-ONLY MODE vs TEXT-PLUS-VOICE MODE
      ===================================================================== */}
      {interactionMode === 'voice-only' ? (
        <div
          className={`flex flex-1 flex-col items-center justify-between overflow-y-auto px-6 py-7 text-center ${
            isLight
              ? 'bg-gradient-to-b from-white to-slate-50'
              : 'bg-[radial-gradient(circle_at_50%_38%,rgba(254,80,0,0.09),rgba(0,245,212,0.04)_42%,transparent_72%)]'
          }`}
        >
          <div className="my-auto flex w-full flex-col items-center">
            {/* High-Tech Acoustic Equalizer Stage */}
            <button
              type="button"
              onClick={() =>
                isVoiceActive ? stopVoiceSession() : startVoiceSession()
              }
              aria-label={isVoiceActive ? 'Stop voice session' : 'Start voice session'}
              className={`group relative flex h-40 w-full max-w-[300px] flex-col items-center justify-center overflow-hidden rounded-3xl border px-4 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE5000] ${
                voiceState === 'speaking'
                  ? 'border-[#FE5000]/60 bg-[#FE5000]/[0.07] shadow-[0_0_40px_rgba(254,80,0,0.2)]'
                  : isVoiceActive
                    ? 'border-[#00F5D4]/55 bg-[#00F5D4]/[0.06] shadow-[0_0_36px_rgba(0,245,212,0.16)]'
                    : isLight
                      ? 'border-slate-200 bg-white shadow-sm hover:border-[#FE5000]/50'
                      : 'border-white/12 bg-white/[0.03] hover:border-[#FE5000]/50 hover:bg-white/[0.05]'
              }`}
            >
              <div className="h-24 w-full">
                <VoiceEqualizerFlow
                  voiceState={voiceState}
                  audioLevelRef={audioLevelRef}
                  isMuted={isMuted}
                  variant="stage"
                  isLight={isLight}
                />
              </div>
              <span
                className={`mt-1 font-mono text-[11px] uppercase tracking-widest ${
                  voiceState === 'speaking'
                    ? 'text-[#FE5000]'
                    : isVoiceActive
                      ? 'text-[#00F5D4]'
                      : isLight
                        ? 'text-slate-500'
                        : 'text-slate-400'
                }`}
              >
                {isVoiceActive ? 'Tap to end voice' : 'Tap to speak'}
              </span>
            </button>

            <h3
              className={`mt-5 font-exo text-base font-bold ${
                isLight ? 'text-slate-900' : 'text-white'
              }`}
            >
              {voiceState === 'speaking'
                ? 'Elliot is speaking'
                : voiceState === 'listening'
                  ? isMuted
                    ? 'Microphone is muted'
                    : 'Listening live, speak naturally'
                  : voiceState === 'connecting'
                    ? 'Connecting live audio...'
                    : 'Start a live voice conversation'}
            </h3>

            <p
              className={`mt-1.5 max-w-[32ch] text-xs leading-relaxed ${
                isLight ? 'text-slate-600' : 'text-slate-400'
              }`}
            >
              Voice-Only Mode active. Switch to{' '}
              <button
                type="button"
                onClick={() => setInteractionMode('text-plus-voice')}
                className="font-semibold text-[#FE5000] underline underline-offset-2 hover:text-[#FE5000]/80 cursor-pointer"
              >
                Text + Voice
              </button>{' '}
              anytime to view live captions or type.
            </p>

            {latestModelTurn && (
              <div
                className={`mt-5 max-w-sm rounded-2xl border px-4 py-3 text-xs leading-relaxed ${
                  isLight
                    ? 'border-slate-200 bg-white text-slate-700 shadow-sm'
                    : 'border-white/10 bg-white/[0.04] text-slate-200'
                }`}
              >
                {latestModelTurn.text}
              </div>
            )}
          </div>

          {allReceipts.length > 0 && (
            <div className="mt-4 w-full space-y-2 text-left">
              {allReceipts.slice(-2).map((rcpt, idx) => (
                <div
                  key={idx}
                  className={`rounded-2xl border p-3 text-xs ${
                    isLight
                      ? 'border-slate-200 bg-white text-slate-800'
                      : 'border-white/12 bg-white/[0.04] text-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 font-semibold">
                      {rcpt.type === 'DISCOVERY_CALL_BOOKED' ? (
                        <Calendar className="h-3.5 w-3.5 text-[#00B0FF]" />
                      ) : (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      )}
                      {rcpt.title}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                      {rcpt.timestamp}
                    </span>
                  </div>
                  <p className="mt-1 font-medium">{rcpt.subtitle}</p>
                  <p className="mt-0.5 text-slate-400">{rcpt.meta}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <>
          {/* Text + Voice Mode: Clean Empty Equalizer Stage OR Live Conversation Transcript */}
          <div
            className={`flex-1 overflow-y-auto px-4 py-4 ${
              turns.length === 0
                ? 'flex flex-col items-center justify-center'
                : 'space-y-3.5'
            }`}
          >
            {turns.length === 0 ? (
              <div className="flex w-full max-w-[330px] flex-col items-center text-center">
                <button
                  type="button"
                  onClick={() =>
                    isVoiceActive ? stopVoiceSession() : startVoiceSession()
                  }
                  aria-label={isVoiceActive ? 'Stop voice session' : 'Start live voice'}
                  className={`group w-full rounded-3xl border p-4 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE5000] ${
                    isVoiceActive
                      ? 'border-[#00F5D4]/50 bg-[#00F5D4]/[0.05] shadow-[0_0_32px_rgba(0,245,212,0.14)]'
                      : isLight
                        ? 'border-slate-200 bg-slate-50/90 hover:border-[#FE5000]/50 hover:bg-white'
                        : 'border-white/10 bg-white/[0.03] hover:border-[#FE5000]/45 hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="h-24 w-full">
                    <VoiceEqualizerFlow
                      voiceState={voiceState}
                      audioLevelRef={audioLevelRef}
                      isMuted={isMuted}
                      variant="stage"
                      isLight={isLight}
                    />
                  </div>
                  <p
                    className={`mt-2 font-exo text-sm font-semibold ${
                      isLight ? 'text-slate-900' : 'text-white'
                    }`}
                  >
                    {isVoiceActive ? 'Voice channel active' : 'Talk or type to begin'}
                  </p>
                  <p
                    className={`mt-1 text-xs leading-relaxed ${
                      isLight ? 'text-slate-600' : 'text-slate-400'
                    }`}
                  >
                    Tap the equalizer for live voice, or type a question below.
                  </p>
                </button>
              </div>
            ) : (
              <>
                {turns.map((turn) => (
                  <div
                    key={turn.id}
                    className={`flex flex-col ${
                      turn.role === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <span
                      className={`mb-1 px-1 font-mono text-[10px] tabular-nums ${
                        isLight ? 'text-slate-500' : 'text-slate-400'
                      }`}
                    >
                      {turn.role === 'user' ? 'You' : 'Elliot'} · {turn.timestamp}
                    </span>

                    <div
                      className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                        turn.role === 'user'
                          ? 'border border-[#FE5000]/50 bg-gradient-to-br from-[#0A2558] to-[#071D49] text-white shadow-md'
                          : isLight
                            ? 'border border-slate-200 bg-slate-100 text-slate-900 shadow-sm'
                            : 'border border-white/10 bg-white/[0.05] text-slate-100'
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{turn.text}</p>
                    </div>

                    {turn.receipts && turn.receipts.length > 0 && (
                      <div className="mt-2 w-[88%] space-y-2">
                        {turn.receipts.map((rcpt, idx) => (
                          <div
                            key={idx}
                            className={`rounded-2xl border p-3 text-xs ${
                              isLight
                                ? 'border-slate-200 bg-slate-50 text-slate-800'
                                : 'border-white/12 bg-white/[0.04] text-slate-200'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="flex items-center gap-1.5 font-semibold">
                                {rcpt.type === 'DISCOVERY_CALL_BOOKED' ? (
                                  <Calendar className="h-3.5 w-3.5 text-[#00B0FF]" />
                                ) : (
                                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                                )}
                                {rcpt.title}
                              </span>
                              <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                                {rcpt.timestamp}
                              </span>
                            </div>
                            <p className="mt-1 font-medium">{rcpt.subtitle}</p>
                            <p className="mt-0.5 text-slate-400">{rcpt.meta}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {isSendingText && (
                  <div className="flex items-start">
                    <div
                      className={`rounded-2xl border px-3.5 py-2.5 text-xs ${
                        isLight
                          ? 'border-slate-200 bg-slate-100 text-slate-600'
                          : 'border-white/10 bg-white/[0.05] text-slate-400'
                      }`}
                    >
                      Elliot is responding...
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </>
            )}
          </div>

          {/* Quick Conversation Starters */}
          {turns.length === 0 && !isVoiceActive && (
            <div
              className={`border-t px-4 py-2 ${
                isLight
                  ? 'border-slate-200 bg-slate-50/70'
                  : 'border-white/10 bg-[#0A101D]/80'
              }`}
            >
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                <button
                  type="button"
                  onClick={() =>
                    handleSendText(
                      'How much do your custom websites and 24/7 phone assistants cost?'
                    )
                  }
                  className={`flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE5000] ${
                    isLight
                      ? 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
                      : 'border-white/12 bg-white/[0.04] text-slate-300 hover:border-[#FE5000]/50 hover:text-white'
                  }`}
                >
                  <span>Website & Phone Assistant Prices</span>
                  <ArrowUpRight className="h-3 w-3 text-[#FE5000]" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleSendText(
                      'What downloadable guides and templates do you have in your store?'
                    )
                  }
                  className={`flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE5000] ${
                    isLight
                      ? 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
                      : 'border-white/12 bg-white/[0.04] text-slate-300 hover:border-[#FE5000]/50 hover:text-white'
                  }`}
                >
                  <span>Downloadable Guides</span>
                  <ArrowUpRight className="h-3 w-3 text-[#FE5000]" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleSendText(
                      'How does the 24/7 phone assistant help our staff, and do we own our website 100%?'
                    )
                  }
                  className={`flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE5000] ${
                    isLight
                      ? 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
                      : 'border-white/12 bg-white/[0.04] text-slate-300 hover:border-[#FE5000]/50 hover:text-white'
                  }`}
                >
                  <span>How It Helps Your Team</span>
                  <ArrowUpRight className="h-3 w-3 text-[#FE5000]" />
                </button>
              </div>
            </div>
          )}

          {/* Sleek Pill Text Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendText();
            }}
            className={`border-t p-3 ${
              isLight
                ? 'border-slate-200 bg-white'
                : 'border-white/10 bg-[#090E1A]'
            }`}
          >
            <div
              className={`flex items-center gap-2 rounded-2xl border px-3 py-1.5 transition-colors duration-200 focus-within:border-[#FE5000]/70 focus-within:ring-1 focus-within:ring-[#FE5000]/30 ${
                isLight
                  ? 'border-slate-300 bg-slate-50'
                  : 'border-white/12 bg-white/[0.04]'
              }`}
            >
              <MessageSquare
                className={`h-4 w-4 shrink-0 ${
                  isLight ? 'text-slate-500' : 'text-slate-400'
                }`}
              />
              <input
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder={
                  isVoiceActive
                    ? 'Type your email, phone, or domain...'
                    : 'Ask Elliot about services, pricing, or book a call...'
                }
                className={`w-full bg-transparent py-1 text-sm focus:outline-none ${
                  isLight
                    ? 'text-slate-900 placeholder-slate-500'
                    : 'text-white placeholder-slate-400'
                }`}
              />
              <button
                type="submit"
                disabled={!textInput.trim() || isSendingText}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FE5000] text-black font-bold transition-colors duration-200 hover:bg-[#FE5000]/90 disabled:opacity-30 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE5000]"
                title="Send message to Elliot"
                aria-label="Send message to Elliot"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        </>
      )}
    </aside>
  );
};
