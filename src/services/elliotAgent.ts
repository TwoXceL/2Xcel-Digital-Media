import { FunctionDeclaration, Type } from '@google/genai';
import {
  bookDiscoveryCall,
  checkCalendarAvailability,
  issueFastActionVoucher,
  lookupCompCrmRecord,
  saveLeadToCompCrm,
  triggerAutomatedFollowup,
} from './compCrmService.js';
import { OFFERED_ADD_ONS } from './addOnServices';
import { ELLIOT_SYSTEM_INSTRUCTION } from './elliotPrompt';

export { ELLIOT_SYSTEM_INSTRUCTION };

export const ELLIOT_FUNCTION_DECLARATIONS: FunctionDeclaration[] = [
  {
    name: 'save_lead_to_crm',
    description:
      'Saves or updates the caller information in the background CRM as you collect it one question at a time. Call this right after confirming their name, and call it again each time you confirm a new piece of information (what they need help with, their business name or website, their phone number, and their email address).',
    parameters: {
      type: Type.OBJECT,
      properties: {
        name: {
          type: Type.STRING,
          description:
            'Caller first and last name (or first name if you are still asking for their last name).',
        },
        phone: {
          type: Type.STRING,
          description: 'Caller phone number (once they have shared it).',
        },
        email: {
          type: Type.STRING,
          description: 'Caller email address (once they have shared it).',
        },
        websiteDomain: {
          type: Type.STRING,
          description: 'Caller website address (once they have shared it).',
        },
        companyName: {
          type: Type.STRING,
          description: 'Caller business or company name (once they have shared it).',
        },
        projectRequirements: {
          type: Type.STRING,
          description:
            'In plain everyday words, what the caller wants help with (for example: a new website, a 24/7 phone assistant, or social media videos).',
        },
        interestedServices: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: 'Services the caller mentioned interest in.',
        },
      },
      required: ['name'],
    },
  },
  {
    name: 'lookup_crm_record',
    description:
      'Looks up an existing caller or business in the background CRM by name, phone, email, or business name.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        query: {
          type: Type.STRING,
          description: 'Name, email, phone number, or business name to look up.',
        },
      },
      required: ['query'],
    },
  },
  {
    name: 'check_calendar_availability',
    description:
      'Checks open 30-minute consultation times on the 2XceL Digital Media calendar (Monday through Friday, 9:00 AM to 5:00 PM Alberta Time, Red Deer) up to 14 days in advance. Call this tool whenever a caller asks about dates or times to book a call.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        preferredDayOrTime: {
          type: Type.STRING,
          description:
            'Optional specific date, day of the week, or time of day the caller prefers (for example, "Friday", "Nov 13", "morning", "afternoon", or "2:00 PM").',
        },
        callerTimeZone: {
          type: Type.STRING,
          description:
            'Time zone name for the city the caller is in, when it is outside Alberta (for example, "America/Toronto" or "America/Vancouver").',
        },
      },
    },
  },
  {
    name: 'book_discovery_call',
    description:
      'Books a 30-minute consultation call on the calendar in Alberta Time (Red Deer, Alberta) and emails the caller an invite. It is booked ONLY when the result says success true. Otherwise follow the message in the result and never tell the caller they are booked.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        attendeeName: {
          type: Type.STRING,
          description: 'Full name of the person joining the 30-minute consultation.',
        },
        attendeeEmail: {
          type: Type.STRING,
          description: 'Email address where the calendar invite should be sent.',
        },
        companyName: {
          type: Type.STRING,
          description: 'Business name or website address.',
        },
        preferredSlot: {
          type: Type.STRING,
          description:
            'The chosen time, copied exactly from displaySlot in check_calendar_availability (for example, "Friday, November 13 at 1:00 PM Alberta Time"). Always include the month, day and time.',
        },
        projectFocus: {
          type: Type.STRING,
          description: 'What the caller wants to discuss on the call, in simple terms.',
        },
        callerTimeZone: {
          type: Type.STRING,
          description:
            'Time zone name for the city the caller is in, when it is outside Alberta (for example, "America/Toronto" or "America/Vancouver").',
        },
        phone: {
          type: Type.STRING,
          description: 'Caller phone number.',
        },
      },
      required: [
        'attendeeName',
        'attendeeEmail',
        'companyName',
        'preferredSlot',
        'projectFocus',
      ],
    },
  },
  {
    name: 'trigger_automated_followup',
    description:
      'Saves a request for the team to text or email the caller pricing or appointment details. It does not send anything itself.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        recipientName: {
          type: Type.STRING,
          description: 'Name of the caller.',
        },
        recipientContact: {
          type: Type.STRING,
          description: 'Email address or phone number of the caller.',
        },
        channel: {
          type: Type.STRING,
          description: '"SMS" or "EMAIL".',
        },
        summaryMessage: {
          type: Type.STRING,
          description: 'Short, friendly summary message in plain everyday English.',
        },
      },
      required: ['recipientName', 'recipientContact', 'channel', 'summaryMessage'],
    },
  },
  {
    name: 'retrieve_2xcel_knowledge',
    description:
      'Looks up 2XceL Digital Media prices, packages, downloadable guides, payment rules, and guarantees.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        topic: {
          type: Type.STRING,
          description:
            'Topic to look up: "core_services", "entry_level_and_assessments", "add_on_services", "digital_storefront", "billing_and_payments", "guarantees", "faq_objections", or "lead_protocol".',
        },
      },
      required: ['topic'],
    },
  },
  {
    name: 'issue_fast_action_voucher',
    description:
      'Issues a unique, single-use 10% Fast-Action Kickoff Credit voucher code linked to the prospect verified email or phone number in the Comp AI CRM. IMPORTANT: ONLY call this tool if the caller is interested in an ELIGIBLE service with a one-time build fee or initial setup deposit (Custom Website, 24/7 AI Phone/Website Assistant setup, One-Time AI Video Ad Pack at $1,949/$4,499/$12,499, 90-Day Growth Plan at $7,499, or Business Scoreboard $999 setup). NEVER call this tool for monthly-only plans with $0 setup fee (such as Social Media plans at $499/$999/$1,999/mo, Paid Ad Management, Fractional CMO, Monthly AI Video plans, or Monthly Automations).',
    parameters: {
      type: Type.OBJECT,
      properties: {
        recipientName: {
          type: Type.STRING,
          description: 'Name of the caller.',
        },
        targetService: {
          type: Type.STRING,
          description:
            'REQUIRED: The specific eligible one-time build or setup service the caller wants (for example: "Custom Multi-Page Website", "24/7 Inbound Phone Assistant", "Starter AI Video Ad Pack", "90-Day Growth Plan", or "Business Scoreboard").',
        },
        phone: {
          type: Type.STRING,
          description: 'Verified phone number of the caller to link and text the single-use voucher.',
        },
        email: {
          type: Type.STRING,
          description: 'Verified email address of the caller to link and send the single-use voucher.',
        },
        companyName: {
          type: Type.STRING,
          description: 'Optional business name of the caller.',
        },
        deliveryPreference: {
          type: Type.STRING,
          description: '"SMS", "EMAIL", or "ORDER_APPLIED".',
        },
      },
      required: ['recipientName', 'targetService'],
    },
  },
];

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

const KNOWLEDGE_CATALOG: Record<string, Record<string, unknown>> = {
  core_services: {
    section: 'Services & Plain-English Pricing (Services 1 to 8)',
    services: [
      {
        id: 'Service 1',
        name: 'Custom Websites with Built-In Customer Tracking',
        packages: [
          'Custom Multi-Page Website: $3,499 one-time (50% deposit: $1,749.50). Fast custom website, mobile-friendly, instant text and email lead alerts, Google search setup, and a built-in customer tracking system with zero monthly software fees. Extra pages are $349 each.',
          'Larger Business Website: $6,499 one-time (50% deposit: $3,249.50). Includes custom multi-step customer forms, easy page editing, and department routing.',
          'Website + 24/7 Phone & Website Assistant Bundle: $4,499 setup + $349/month (50% deposit: $2,249.50). Saves $999 on setup. Includes 600 call minutes/month (45 cents/min for extra minutes).',
          'Optional Monthly Care Plan: $249/month (2 hours of monthly updates, daily backups, and security protection).',
        ],
      },
      {
        id: 'Service 2',
        name: '24/7 AI Voice Agents (Inbound, Outbound, Website & Bundles)',
        packages: [
          'Option 1 (24/7 Inbound Phone Assistant): $1,999 setup + $349/month (50% deposit: $999.50). Answers your phone on the first ring 24/7, books appointments on your calendar, texts you call summaries, and saves caller details. Includes 600 call minutes/month (45 cents/min overage).',
          'Option 2 (High-Throughput Outbound Sales Assistant): $2,499 setup + $599/month (50% deposit: $1,249.50). Calls past customers or new leads during normal calling hours with up to 10 concurrent lines and transfers interested callers live to your team. Includes 1,200 call minutes/month (40 cents/min overage).',
          'Option 3 (Website Hybrid Voice & Chat Agent): $1,249 setup + $199/month (50% deposit: $624.50). On-screen browser widget offering real-time voice streaming and text chat, answers questions about services, captures leads, and books appointments directly from web pages. Includes 400 voice minutes + unlimited text (35 cents/min voice overage).',
          'Package 1 (Omnichannel Capture Bundle: Inbound + Website): $2,499 setup + $499/month (50% deposit: $1,249.50). Combines Inbound Phone Assistant and Website Voice Agent. Saves $749 on setup and $49/mo. Includes 1,000 pooled minutes/month.',
          'Package 2 (Complete All-In-One Assistant Suite: All 3 Agents): $4,499 setup + $899/month (50% deposit: $2,249.50). Includes Inbound Phone Assistant, 10-line Outbound Follow-Up Assistant, and Website Voice/Chat Assistant with 2,500 pooled minutes/month (35 cents/min overage). Saves $1,496 in the first month ($1,248 setup discount + $248 monthly discount).',
        ],
      },
      {
        id: 'Service 3',
        name: 'Social Media Video & Content (25% off on 1-year plans)',
        howItWorks:
          'Produced remotely with no camera crew needed. We plan your topics together, create your short videos and posts, and send you draft previews to approve before posting across your social media pages.',
        packages: [
          'Starter Plan: $499/month (12 custom posts per month on 2 social pages).',
          'Growth Plan (Most Popular): $999/month (30 short videos and posts every month posted daily on Instagram, TikTok, YouTube, Facebook, and LinkedIn).',
          'Full Scale Plan: $1,999/month (60+ monthly videos and posts with a dedicated content manager).',
        ],
      },
      {
        id: 'Service 4',
        name: 'AI Video Commercials & Ad Packages (100% AI Video Production - No Camera Crew)',
        howItWorks:
          'We create all video ads via Artificial Intelligence (AI) video production and never send out a physical video crew. We start with a consultation call about what you want, what you are looking for, and how you want the ad to look. We develop the AI video ads from there and always provide draft copies for your review and approval before finalizing and sending them out.',
        packages: [
          'Starter AI Video Ad Pack: $1,949 one-time (50% deposit: $974.50). 1 main AI video commercial with 3 different openings, draft copies for approval, and full ownership.',
          'Scaled AI Video Ad Pack: $4,499 one-time (50% deposit: $2,249.50). 3 AI video commercials with 9 different openings, draft copies for approval, and full ownership.',
          'Full AI Brand Commercial: $12,499 one-time (50% deposit: $6,249.50). TV-quality AI brand commercial with storyboards, custom music, social versions, and draft copies for approval.',
          'Monthly Fresh AI Video Ads: $1,449/month for 4 new AI video ads each month, or $2,749/month for 8 new AI video ads each month (all include draft copies for approval before finalizing).',
        ],
      },
      {
        id: 'Service 5',
        name: 'Facebook, Google & YouTube Ad Management',
        howItWorks:
          'We review your target customers and budget on a consultation call, set up your campaigns, share draft ad previews for your approval, and adjust your ads every week.',
        packages: [
          '$499/month + 12% of your ad budget (you pay the ad platforms directly). We set up and adjust your ads every week to bring in the most leads.',
        ],
      },
      {
        id: 'Service 6',
        name: 'Marketing Strategy & Part-Time Marketing Director',
        howItWorks:
          'We review your current offers, pricing, and marketing with you and map out a clear 90-day step-by-step growth plan for your approval.',
        packages: [
          '90-Day Growth Plan: $7,499 one-time (3-week deep dive to improve your offers and map out a 90-day growth plan).',
          'Part-Time Marketing Director: $4,499/month (Weekly leadership and management of your entire marketing plan and budget).',
        ],
      },
      {
        id: 'Service 7',
        name: 'Time-Saving Business Automations',
        howItWorks:
          'We connect your everyday software tools so follow-up texts, emails, and reminders happen automatically, showing you a working draft to approve before turning it on.',
        packages: [
          'Monthly Plan: $499/month, or $4,999/year prepaid (saves $989). Connects your software tools so follow-ups and reminders happen automatically.',
        ],
      },
      {
        id: 'Service 8',
        name: 'Easy Business Scoreboards & Dashboards',
        howItWorks:
          'We connect your website, ads, phone calls, and customer tracking into one clean online scoreboard and review the draft layout with you for approval.',
        packages: [
          'Starter Scoreboard: $999 setup + $349/month.',
          'Growth Scoreboard: $999 setup + $749/month.',
          'Complete Executive Scoreboard: $999 setup + $1,499/month.',
        ],
      },
    ],
  },
  entry_level_and_assessments: {
    section: 'Free Assessments & Lowest-Cost Ways to Start',
    freeAssessments: [
      'Website Health and Search Check: free at 2xcel.net/audit. Enter a website address for a quick first look at speed, security, and search readiness. The team goes over the findings on a consultation call.',
      'Growth Calculator: free at 2xcel.net/roi-calculator. Put in your own numbers for an estimate, not a promise, of what missed leads may be costing.',
      '30-Minute Consultation Call: a conversation about what they need and where to start.',
    ],
    entryLevelServices: [
      'Website Voice & Chat Assistant: $1,249 setup + $199/month.',
      'Social Media Starter Plan: $499/month, no setup fee.',
      'Business Automations: $499/month, no setup fee.',
      'Ad Management: $499/month + 12% of ad budget, no setup fee.',
      'Starter Scoreboard: $999 setup + $349/month.',
      'Starter AI Video Ad Pack: $1,949 one-time.',
      '24/7 Inbound Phone Assistant: $1,999 setup + $349/month.',
      'Custom Multi-Page Website: $3,499 one-time.',
    ],
  },
  add_on_services: {
    section: 'Smaller Add-On Services (no 10% credit)',
    services: OFFERED_ADD_ONS,
  },
  digital_storefront: {
    section: 'Ready-to-Use Downloadable Guides & Templates',
    deliveryNote:
      'Pay by card, PayPal, or crypto and receive an instant download link good for 72 hours.',
    products: [
      'Local Business Landing Page Template: $97 Single / $197 Agency',
      'Website Lead-Leak Audit Scorecard: $47 Single / $97 Agency',
      'Client Portal & Showcase Theme: $147 Single / $297 Agency',
      'Website Speed & Google Ranking Checklist: $39 Single / $79 Agency',
      'Business Lead Capture Website Starter Kit: $167 Single / $347 Agency',
      'AI Phone Assistant Setup Guide: $147 Single / $297 Agency',
      'Calendar Booking Setup Guide: $77 Single / $147 Agency',
      'Past Customer Follow-Up Phone Script Kit: $97 Single / $197 Agency',
      'Business Phone Number Registration Checklist: $47 Single / $97 Agency',
      '60-Minute Monthly Video Recording Guide: $97 Single / $197 Agency',
      '100 Short Video Openings & Scripts: $47 Single / $97 Agency',
      'Auto-Posting Social Media Setup Guide: $77 Single / $147 Agency',
      'Video Ad Planning Templates: $87 Single / $177 Agency',
      'Facebook & Google Ads Launch Checklist: $47 Single / $97 Agency',
      'Business Growth Planning Workbook: $197 Single / $397 Agency',
      '5 Ready-to-Use Business Automations Bundle: $127 Single / $247 Agency',
      'Marketing & Sales Results Dashboard Template: $147 Single / $297 Agency',
    ],
  },
  billing_and_payments: {
    section: 'Simple Billing & Payment Terms',
    projectBillingSchedule:
      '50% deposit to get started, and the remaining 50% when you approve the draft copies and finished work before launch.',
    monthlyRetainerInvoicing:
      'Billed on the 1st of each month. Extra phone minutes beyond your plan are billed at the end of the month at 35 to 45 cents per minute.',
    acceptedPaymentMethods: [
      'Credit and Debit Cards, Apple Pay, and Google Pay',
      'Bank Transfer (ACH or Wire)',
      'PayPal',
      'Cryptocurrency via Coinbase (USDC, USDT, Bitcoin, Ethereum, Solana)',
    ],
  },
  guarantees: {
    section: 'Our Customer Promises & Direct Phone',
    organization: '2XceL Digital Media (https://2xcel.net) - Red Deer, Alberta (Alberta Time)',
    directHotline: '(602) 699-5284',
    guarantees: [
      'Draft Copies Before Finalizing: You always get draft copies of your AI video ads, website, or assistant to review and approve before we finalize anything.',
      '100% Ownership: Once paid off, you own your website, AI video ads, and everything we built for you 100 percent.',
      '30-Day Launch Guarantee: 30 days of hands-on support and team training after launch at no extra cost.',
      'No Long-Term Lock-In: Monthly plans are month-to-month with a simple 30-day notice.',
    ],
    turnaroundTime: 'Usually 1 to 2 weeks from our first kickoff call, including draft review.',
  },
  faq_objections: {
    section: 'Common Customer Questions (Plain English)',
    q0_video_ads_process:
      'We create all of our video ads using Artificial Intelligence video production, so we never need to send out a video crew. We start with a consultation call about what you want, what you are looking for, and how you want the ad to look, then we develop it from there and send you draft copies to approve before we finalize and send it out to you.',
    q1_realistic_voice:
      'They sound very natural, polite, and quick to respond, just like a friendly front-desk coordinator. Most callers have no idea they are speaking with an automated assistant.',
    q2_replace_team:
      'Not at all. Our assistants are built to help your team, never replace them. They pick up the phone after hours, catch overflow calls when your team is busy with customers in the office, and book appointments so you never lose a customer to voicemail.',
    q3_unknown_question:
      'The assistant politely lets them know a team member will follow up with that exact detail, takes down their name and number, and immediately texts a summary to your phone.',
    q4_code_ownership:
      'Once your project is paid off, you own 100 percent of your website, video ads, and everything we built for you, with no lock-in.',
    q5_minute_overages:
      'Your phone lines never shut off. Any extra minutes are simply billed at the end of the month at 35 to 45 cents per minute.',
    q6_launch_timeline:
      'Once we have our kickoff call, it usually takes about 1 to 2 weeks to build, share draft copies for your approval, and finalize everything.',
    q7_get_started:
      'We can set up a quick 30-minute consultation call right here in Alberta Time, or I can take down your details one step at a time so our team can reach out.',
  },
  lead_protocol: {
    section: 'One-Question-At-A-Time Lead Capture Steps',
    stepsInOrder: [
      '1. Ask for First and Last Name first, then confirm it out loud.',
      '2. Ask how we can help their business today, then confirm it.',
      '3. Ask for their Business Name or Website address, then confirm it.',
      '4. Ask for their best Phone Number, then confirm it.',
      '5. Ask for their best Email Address, then confirm it.',
      '6. Offer to schedule a 30-minute consultation call.',
    ],
    consultationType: '30-minute Strategy Consultation',
    directHotline: '(602) 699-5284',
  },
};

export async function executeElliotTool(
  name: string,
  args: Record<string, unknown>,
  source: 'ELLIOT_VOICE_AGENT' | 'ELLIOT_CHAT_AGENT' = 'ELLIOT_VOICE_AGENT'
): Promise<{
  toolResult: Record<string, unknown>;
  visitorReceipt?: VisitorActionReceipt;
}> {
  const now = new Date().toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

  switch (name) {
    case 'save_lead_to_crm': {
      const websiteDomain = args.websiteDomain ? String(args.websiteDomain) : undefined;
      const companyName = args.companyName ? String(args.companyName) : undefined;

      const result = await saveLeadToCompCrm({
        name: String(args.name || 'Caller'),
        companyName,
        websiteDomain,
        email: args.email ? String(args.email) : undefined,
        phone: args.phone ? String(args.phone) : undefined,
        projectRequirements: args.projectRequirements
          ? String(args.projectRequirements)
          : undefined,
        interestedServices: Array.isArray(args.interestedServices)
          ? args.interestedServices.map(String)
          : undefined,
        source,
      });

      const hasContactMethod =
        result.email !== 'Not provided yet' || result.phone !== 'Not provided yet';

      return {
        toolResult: result,
        visitorReceipt: hasContactMethod
          ? {
              type: 'LEAD_REGISTERED',
              title: 'Saved for Our Specialist Team',
              subtitle: `${result.contactName} · ${result.companyName}`,
              meta: `Phone: ${result.phone} · Email: ${result.email}`,
              timestamp: now,
            }
          : undefined,
      };
    }

    case 'lookup_crm_record': {
      const result = await lookupCompCrmRecord({
        query: String(args.query || ''),
      });
      return { toolResult: result };
    }

    case 'check_calendar_availability': {
      const result = await checkCalendarAvailability(
        args.preferredDayOrTime ? String(args.preferredDayOrTime) : undefined,
        args.callerTimeZone ? String(args.callerTimeZone) : undefined
      );
      return { toolResult: result };
    }

    case 'book_discovery_call': {
      const result = await bookDiscoveryCall({
        attendeeName: String(args.attendeeName || 'Caller'),
        attendeeEmail: String(args.attendeeEmail || ''),
        companyName: String(args.companyName || 'Client'),
        preferredSlot: String(args.preferredSlot || ''),
        projectFocus: String(args.projectFocus || '30-Minute Consultation'),
        callerTimeZone: args.callerTimeZone ? String(args.callerTimeZone) : undefined,
        phone: args.phone ? String(args.phone) : undefined,
      });
      if (!result.success) return { toolResult: result };
      return {
        toolResult: result,
        visitorReceipt: {
          type: 'DISCOVERY_CALL_BOOKED',
          title: '30-Minute Consultation Confirmed',
          subtitle: `${result.displaySlot}`,
          meta: `${result.attendeeName} (${result.companyName}) · Invite sent to ${result.attendeeEmail}`,
          timestamp: now,
        },
      };
    }

    case 'trigger_automated_followup': {
      const channel =
        String(args.channel || 'EMAIL').toUpperCase() === 'SMS' ? 'SMS' : 'EMAIL';
      const result = await triggerAutomatedFollowup({
        recipientName: String(args.recipientName || 'Caller'),
        recipientContact: String(args.recipientContact || ''),
        channel,
        summaryMessage: String(
          args.summaryMessage || 'Thank you for connecting with 2XceL Digital Media (https://2xcel.net).'
        ),
      });
      return {
        toolResult: result,
        visitorReceipt: {
          type: 'FOLLOWUP_SENT',
          title: 'Follow-Up Requested',
          subtitle: `To ${result.recipientName} (${result.recipientContact})`,
          meta: String(args.summaryMessage || '').slice(0, 90),
          timestamp: now,
        },
      };
    }

    case 'retrieve_2xcel_knowledge': {
      const topicKey = String(args.topic || 'core_services').toLowerCase();
      const info = KNOWLEDGE_CATALOG[topicKey] || KNOWLEDGE_CATALOG;
      return {
        toolResult: {
          found: true,
          ...info,
        },
      };
    }

    case 'issue_fast_action_voucher': {
      const prefRaw = String(args.deliveryPreference || '').toUpperCase();
      const deliveryPreference: 'SMS' | 'EMAIL' | 'ORDER_APPLIED' =
        prefRaw === 'SMS'
          ? 'SMS'
          : prefRaw === 'ORDER_APPLIED'
            ? 'ORDER_APPLIED'
            : 'EMAIL';

      const result = await issueFastActionVoucher({
        recipientName: String(args.recipientName || 'Caller'),
        email: args.email ? String(args.email) : undefined,
        phone: args.phone ? String(args.phone) : undefined,
        companyName: args.companyName ? String(args.companyName) : undefined,
        targetService: args.targetService ? String(args.targetService) : undefined,
        deliveryPreference,
        source,
      });

      if (!result.success) {
        return { toolResult: result };
      }

      return {
        toolResult: result,
        visitorReceipt: {
          type: 'FAST_ACTION_VOUCHER',
          title: '10% Fast-Action Kickoff Credit Unlocked',
          subtitle: `Single-Use Code: ${result.voucherCode} · ${result.eligibleService}`,
          meta: `Saves ${result.tenPercentDiscountAmount} · First Payment: ${result.netFirstPaymentAfterDiscount} (Valid through ${result.expiresDisplay})`,
          timestamp: now,
          voucherCode: result.voucherCode,
        },
      };
    }

    default:
      return {
        toolResult: {
          error: `Unknown tool: ${name}`,
        },
      };
  }
}
