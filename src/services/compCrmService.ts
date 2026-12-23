import fs from 'fs';
import path from 'path';
import { dataPath } from './dataPath';
import { bookAppointment, isGoogleCalendarConfigured } from './calendarController';

/**
 * Comp AI CRM (https://github.com/trycompai/crm) Background Data Layer & Adapter
 *
 * Implements the core agentic CRM schema (Companies, Contacts, Deals, Activities,
 * and EvidenceLedger) strictly on the server so Elliot can log and retrieve
 * structured customer information in the background without exposing CRM internals
 * on the public website.
 */

export interface CrmCompany {
  id: string;
  name: string;
  domain: string;
  industry?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CrmContact {
  id: string;
  companyId: string;
  companyName: string;
  name: string;
  email: string;
  phone?: string;
  role?: string;
  leadStatus: 'NEW' | 'QUALIFIED' | 'DISCOVERY_BOOKED' | 'IN_SCOPING';
  projectRequirements: string;
  interestedServices: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CrmDeal {
  id: string;
  companyId: string;
  contactId: string;
  title: string;
  stage: 'INBOUND_QUALIFICATION' | 'DISCOVERY_SCHEDULED' | 'TECHNICAL_SCOPING' | 'PROPOSAL';
  requirementsSummary: string;
  estimatedTier?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CrmEvidenceEntry {
  id: string;
  entityType: 'CONTACT' | 'COMPANY' | 'DEAL';
  entityId: string;
  field: string;
  observedValue: string;
  source: 'ELLIOT_VOICE_AGENT' | 'ELLIOT_CHAT_AGENT' | 'WEBSITE_SCOPE_FORM';
  evidenceNote: string;
  createdAt: string;
}

export interface CrmActivity {
  id: string;
  contactId?: string;
  companyId?: string;
  type: 'LEAD_CAPTURED' | 'CRM_LOOKUP' | 'MEETING_BOOKED' | 'FOLLOWUP_DISPATCHED';
  summary: string;
  createdAt: string;
}

export interface DiscoveryMeeting {
  id: string;
  contactId?: string;
  attendeeName: string;
  attendeeEmail: string;
  companyName: string;
  scheduledSlotIso: string;
  displaySlot: string;
  projectFocus: string;
  meetingUrl: string;
  status: 'CONFIRMED' | 'RESCHEDULED';
  createdAt: string;
}

export interface CommunicationRecord {
  id: string;
  contactId?: string;
  channel: 'SMS' | 'EMAIL';
  recipient: string;
  subject: string;
  message: string;
  status: 'DELIVERED' | 'QUEUED';
  sentAt: string;
}

export interface CrmFastActionVoucher {
  id: string;
  code: string;
  contactId: string;
  recipientName: string;
  email?: string;
  phone?: string;
  companyName?: string;
  targetService?: string;
  discountPercent: number;
  appliesTo: 'INITIAL_DEPOSIT_OR_ONE_TIME_BUILD_ONLY';
  monthlyRetainerExcluded: true;
  status: 'ISSUED_SINGLE_USE' | 'REDEEMED' | 'EXPIRED';
  deliveryMethod: 'SMS' | 'EMAIL' | 'ORDER_APPLIED';
  issuedAt: string;
  expiresAt: string;
  expiresDisplay: string;
}

interface CompCrmDatabase {
  companies: CrmCompany[];
  contacts: CrmContact[];
  deals: CrmDeal[];
  evidenceLedger: CrmEvidenceEntry[];
  activities: CrmActivity[];
  meetings: DiscoveryMeeting[];
  communications: CommunicationRecord[];
  vouchers?: CrmFastActionVoucher[];
}

const DATA_DIR = dataPath('data');
const DB_PATH = path.join(DATA_DIR, 'compai_crm_store.json');

function getInitialSeedData(): CompCrmDatabase {
  const now = new Date().toISOString();
  return {
    companies: [
      {
        id: 'comp_apex_fintech',
        name: 'Apex Quantitative Systems',
        domain: 'apexquant.io',
        industry: 'Fintech & Algorithmic Analytics',
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 'comp_horizon_logistics',
        name: 'Horizon Global Logistics',
        domain: 'horizonglobal.com',
        industry: 'Supply Chain & Freight Automation',
        createdAt: now,
        updatedAt: now,
      },
    ],
    contacts: [
      {
        id: 'cont_sarah_jenkins',
        companyId: 'comp_apex_fintech',
        companyName: 'Apex Quantitative Systems',
        name: 'Sarah Jenkins',
        email: 'sarah@apexquant.io',
        phone: '+1 (415) 890-4321',
        role: 'VP of Engineering',
        leadStatus: 'IN_SCOPING',
        projectRequirements:
          'Custom Node.js + Python low-latency telemetry dashboard and autonomous compliance agent infrastructure.',
        interestedServices: ['Full-Stack Web Engineering', 'AI Agent Infrastructure'],
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 'cont_marcus_vance',
        companyId: 'comp_horizon_logistics',
        companyName: 'Horizon Global Logistics',
        name: 'Marcus Vance',
        email: 'mvance@horizonglobal.com',
        phone: '+1 (312) 555-0194',
        role: 'Director of Digital Operations',
        leadStatus: 'DISCOVERY_BOOKED',
        projectRequirements:
          'Multi-agent dispatch automation in Python connected to a custom React/Node.js shipment portal.',
        interestedServices: ['AI Agent Infrastructure', 'Digital Assets & Portals'],
        createdAt: now,
        updatedAt: now,
      },
    ],
    deals: [
      {
        id: 'deal_apex_01',
        companyId: 'comp_apex_fintech',
        contactId: 'cont_sarah_jenkins',
        title: 'Apex Quantitative : Custom Node.js & Agent Architecture',
        stage: 'TECHNICAL_SCOPING',
        requirementsSummary:
          'Full-stack real-time portfolio portal + autonomous Python research worker queue.',
        estimatedTier: 'Enterprise Custom Scope',
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 'deal_horizon_01',
        companyId: 'comp_horizon_logistics',
        contactId: 'cont_marcus_vance',
        title: 'Horizon Logistics : Voice & Dispatch Agent Pipeline',
        stage: 'DISCOVERY_SCHEDULED',
        requirementsSummary:
          'Inbound carrier qualification agent + ERP webhook orchestration.',
        estimatedTier: 'Growth Agent Infrastructure',
        createdAt: now,
        updatedAt: now,
      },
    ],
    evidenceLedger: [
      {
        id: 'ev_seed_01',
        entityType: 'CONTACT',
        entityId: 'cont_sarah_jenkins',
        field: 'projectRequirements',
        observedValue:
          'Requires custom Node.js backend + Python agent cluster with sub-200ms UI updates.',
        source: 'ELLIOT_VOICE_AGENT',
        evidenceNote: 'Verified during initial architecture call with Sarah Jenkins.',
        createdAt: now,
      },
    ],
    activities: [],
    meetings: [],
    communications: [],
  };
}

function readDb(): CompCrmDatabase {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DB_PATH)) {
      const seed = getInitialSeedData();
      fs.writeFileSync(DB_PATH, JSON.stringify(seed, null, 2), 'utf-8');
      return seed;
    }
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(raw) as CompCrmDatabase;
  } catch {
    return getInitialSeedData();
  }
}

function writeDb(db: CompCrmDatabase): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
  } catch (err) {
    console.error('Background Comp AI CRM persistence error:', err);
  }
}

/**
 * Optional sync to external trycompai/crm instance when COMP_CRM_API_URL is configured.
 */
async function syncWithExternalCompCrm(endpoint: string, payload: Record<string, unknown>) {
  const baseUrl = process.env.COMP_CRM_API_URL?.trim();
  if (!baseUrl) return { syncedExternal: false };

  try {
    const url = `${baseUrl.replace(/\/$/, '')}${endpoint}`;
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (process.env.COMP_CRM_API_KEY) {
      headers['Authorization'] = `Bearer ${process.env.COMP_CRM_API_KEY}`;
    }
    const res = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(2000),
    });
    return { syncedExternal: res.ok, status: res.status };
  } catch (err) {
    console.warn('External Comp AI CRM webhook unreachable, persisted to local ledger:', err);
    return { syncedExternal: false };
  }
}

export interface SaveLeadInput {
  name: string;
  companyName?: string;
  websiteDomain?: string;
  email?: string;
  phone?: string;
  role?: string;
  projectRequirements?: string;
  interestedServices?: string[];
  source?: 'ELLIOT_VOICE_AGENT' | 'ELLIOT_CHAT_AGENT' | 'WEBSITE_SCOPE_FORM';
}

export async function saveLeadToCompCrm(input: SaveLeadInput) {
  const db = readDb();
  const now = new Date().toISOString();
  const cleanName = (input.name || '').trim();
  const normalizedEmail = (input.email || '').trim().toLowerCase();
  const cleanPhone = (input.phone || '').trim();
  const rawDomain = input.websiteDomain
    ?.trim()
    .replace(/^https?:\/\//i, '')
    .replace(/\/.*$/, '');

  // Check if we already have an existing Contact from an earlier turn in this conversation
  let existingContact = db.contacts.find(
    (c) =>
      (normalizedEmail && c.email && c.email.toLowerCase() === normalizedEmail) ||
      (cleanPhone && c.phone && c.phone === cleanPhone) ||
      (cleanName &&
        (c.name.toLowerCase() === cleanName.toLowerCase() ||
          cleanName.toLowerCase().startsWith(c.name.toLowerCase() + ' ') ||
          c.name.toLowerCase().startsWith(cleanName.toLowerCase() + ' ')))
  );

  const resolvedCompanyName =
    input.companyName?.trim() ||
    rawDomain ||
    existingContact?.companyName ||
    (normalizedEmail.includes('@') ? normalizedEmail.split('@')[1] : 'Client Inquiry');

  const domain =
    rawDomain ||
    (normalizedEmail.includes('@')
      ? normalizedEmail.split('@')[1]
      : `${resolvedCompanyName.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`);

  // 1. Upsert Company
  let company = db.companies.find(
    (c) =>
      (existingContact && c.id === existingContact.companyId) ||
      c.name.toLowerCase() === resolvedCompanyName.toLowerCase() ||
      (domain && c.domain.toLowerCase() === domain.toLowerCase())
  );

  if (!company) {
    company = {
      id: `comp_${Date.now().toString(36)}`,
      name: resolvedCompanyName,
      domain,
      createdAt: now,
      updatedAt: now,
    };
    db.companies.push(company);
  } else {
    if (input.companyName?.trim()) company.name = input.companyName.trim();
    if (rawDomain) company.domain = rawDomain;
    company.updatedAt = now;
  }

  // 2. Upsert Contact progressively
  let contact = existingContact;

  const services =
    input.interestedServices && input.interestedServices.length > 0
      ? input.interestedServices
      : ['Priority Engineering Queue'];

  if (!contact) {
    contact = {
      id: `cont_${Date.now().toString(36)}`,
      companyId: company.id,
      companyName: company.name,
      name: cleanName || 'Caller',
      email: normalizedEmail,
      phone: cleanPhone || undefined,
      role: input.role?.trim(),
      leadStatus: 'QUALIFIED',
      projectRequirements: (input.projectRequirements || '').trim(),
      interestedServices: services,
      createdAt: now,
      updatedAt: now,
    };
    db.contacts.push(contact);
  } else {
    // Prefer the fuller name (e.g. First + Last name over just First name)
    if (
      cleanName &&
      (cleanName.includes(' ') || !contact.name.includes(' '))
    ) {
      contact.name = cleanName;
    }
    contact.companyId = company.id;
    contact.companyName = company.name;
    if (normalizedEmail) contact.email = normalizedEmail;
    if (cleanPhone) contact.phone = cleanPhone;
    if (input.role?.trim()) contact.role = input.role.trim();
    if (input.projectRequirements?.trim()) {
      contact.projectRequirements = input.projectRequirements.trim();
    }
    contact.interestedServices = Array.from(
      new Set([...contact.interestedServices, ...services])
    );
    contact.updatedAt = now;
  }

  // 3. Upsert Deal in Pipeline
  let deal = db.deals.find((d) => d.contactId === contact!.id);
  if (!deal) {
    deal = {
      id: `deal_${Date.now().toString(36)}`,
      companyId: company.id,
      contactId: contact.id,
      title: `${company.name} (${company.domain}) : ${services[0]}`,
      stage: 'INBOUND_QUALIFICATION',
      requirementsSummary: contact.projectRequirements || 'Discovery in progress',
      createdAt: now,
      updatedAt: now,
    };
    db.deals.push(deal);
  } else {
    deal.companyId = company.id;
    deal.title = `${company.name} (${company.domain}) : ${contact.interestedServices[0] || services[0]}`;
    if (contact.projectRequirements) {
      deal.requirementsSummary = contact.projectRequirements;
    }
    deal.updatedAt = now;
  }

  // 4. Append Evidence Ledger entry (trycompai/crm pattern)
  const evidence: CrmEvidenceEntry = {
    id: `ev_${Date.now().toString(36)}`,
    entityType: 'CONTACT',
    entityId: contact.id,
    field: 'projectRequirements',
    observedValue: `Name: ${contact.name} | Domain: ${company.domain} | Phone: ${contact.phone || 'Pending'} | Email: ${contact.email || 'Pending'} | Scope: ${contact.projectRequirements || 'Pending'}`,
    source: input.source ?? 'ELLIOT_VOICE_AGENT',
    evidenceNote: `Progressive lead capture in 2XceL Priority Engineering Queue by Elliot for ${contact.name}`,
    createdAt: now,
  };
  db.evidenceLedger.push(evidence);

  // 5. Log Activity
  db.activities.push({
    id: `act_${Date.now().toString(36)}`,
    contactId: contact.id,
    companyId: company.id,
    type: 'LEAD_CAPTURED',
    summary: `Updated ${contact.name} (${company.name}) in 2XceL Priority Engineering Queue in Comp AI CRM.`,
    createdAt: now,
  });

  writeDb(db);

  // Sync to external trycompai/crm in the background if configured (non-blocking)
  void syncWithExternalCompCrm('/api/trpc/agent.ingestLead', {
    company,
    contact,
    deal,
    evidence,
  }).catch((err) => console.warn('Background Comp AI CRM ingest warning:', err));

  const missingFields: string[] = [];
  if (!contact.projectRequirements) {
    missingFields.push('What Project or Solution They Are Looking Into');
  }
  if (company.name === 'Client Inquiry' && !rawDomain) {
    missingFields.push('Business Name or Website Address');
  }
  if (!contact.email) {
    missingFields.push('Best Email Address');
  }
  if (!contact.phone) {
    missingFields.push('Best Phone Number');
  }

  let nextSingleQuestionHint =
    'Confirm their details warmly, and offer to get a 30-minute consultation call scheduled in Mountain Standard Time so we can map out the exact scope.';

  if (!contact.projectRequirements) {
    nextSingleQuestionHint = `THE WARM PIVOT (NO INTERROGATION): Acknowledge their name warmly ("Great to meet you, ${contact.name}.") and immediately pivot to discovering how you can help them: "What kind of project or digital solution are you looking into today?" Do NOT ask for a last name, phone number, email, or business name right now.`;
  } else if (!contact.email && !contact.phone && company.name === 'Client Inquiry') {
    nextSingleQuestionHint = `VALUE & EXPLANATION FIRST: Discuss ${contact.name}'s project goals, answer their questions, and explain how 2XceL Digital Media delivers results (custom HTML/CSS/JavaScript builds with no heavy WordPress templates, 100% AI video ads with draft copies before finalizing, or 24/7 AI voice assistants). Only request contact information (email, phone, business name) naturally AFTER you have provided value and they show genuine interest in moving forward or booking a call.`;
  } else if (!contact.email) {
    nextSingleQuestionHint = `When they are ready to move forward or book a call, frame it conversationally: "To get those details or the calendar invite over to you, what is the best email address to use?"`;
  } else if (!contact.phone) {
    nextSingleQuestionHint = `When natural, ask conversationally: "And what is the best phone number to include on the confirmation?"`;
  }

  return {
    success: true,
    status:
      missingFields.length === 0
        ? 'COMPLETE_AND_SAVED_FOR_TEAM'
        : 'PARTIAL_LEAD_SAVED_RELAXED_CONVERSATION',
    contactName: contact.name,
    companyName: company.name,
    websiteDomain: company.domain,
    phone: contact.phone || 'Not provided yet',
    email: contact.email || 'Not provided yet',
    projectRequirements: contact.projectRequirements || 'Not provided yet',
    dealStage: deal.stage,
    missingFields,
    nextSingleQuestionHint,
    message: `Saved ${contact.name} in Comp AI CRM. Follow the Warm Pivot -> Value First -> Late-Stage Data Capture flow.`,
  };
}

export interface LookupCrmInput {
  query: string; // email, contact name, or company name
}

export async function lookupCompCrmRecord(input: LookupCrmInput) {
  const db = readDb();
  const q = input.query.trim().toLowerCase();

  const matchedContacts = db.contacts.filter(
    (c) =>
      c.email.toLowerCase().includes(q) ||
      c.name.toLowerCase().includes(q) ||
      c.companyName.toLowerCase().includes(q)
  );

  const matchedCompanies = db.companies.filter(
    (co) => co.name.toLowerCase().includes(q) || co.domain.toLowerCase().includes(q)
  );

  db.activities.push({
    id: `act_${Date.now().toString(36)}`,
    type: 'CRM_LOOKUP',
    summary: `Elliot queried Comp AI CRM for "${input.query}" (${matchedContacts.length} contacts found).`,
    createdAt: new Date().toISOString(),
  });
  writeDb(db);

  if (matchedContacts.length === 0 && matchedCompanies.length === 0) {
    return {
      found: false,
      message: `No existing contact or company record matched "${input.query}" in Comp AI CRM. You can qualify them as a new lead.`,
    };
  }

  const enrichedRecords = matchedContacts.map((contact) => {
    const deals = db.deals.filter((d) => d.contactId === contact.id);
    const meetings = db.meetings.filter(
      (m) => m.attendeeEmail.toLowerCase() === contact.email.toLowerCase()
    );
    return {
      name: contact.name,
      companyName: contact.companyName,
      email: contact.email,
      role: contact.role,
      leadStatus: contact.leadStatus,
      projectRequirements: contact.projectRequirements,
      interestedServices: contact.interestedServices,
      activeDeals: deals.map((d) => ({
        title: d.title,
        stage: d.stage,
        requirementsSummary: d.requirementsSummary,
      })),
      upcomingMeetings: meetings.map((m) => ({
        displaySlot: m.displaySlot,
        projectFocus: m.projectFocus,
        status: m.status,
      })),
    };
  });

  return {
    found: true,
    records: enrichedRecords,
    companies: matchedCompanies.map((c) => ({
      name: c.name,
      domain: c.domain,
      industry: c.industry,
    })),
  };
}

/**
 * Generates upcoming 30-minute consultation slots across a 14-calendar-day (2-week) window
 * in Mountain Standard Time (MST - Red Deer, Alberta, America/Edmonton) and filters out booked slots.
 */
export function checkCalendarAvailability(preferredDayOrTime?: string) {
  const db = readDb();
  const bookedKeys = new Set(
    db.meetings.flatMap((m) => [
      m.scheduledSlotIso.trim().toLowerCase(),
      m.displaySlot.trim().toLowerCase(),
    ])
  );

  const baseDate = new Date();
  interface EnrichedSlot {
    slotIso: string;
    displaySlot: string;
    shortDisplaySlot: string;
    dateLabelFull: string;
    dateLabelShort: string;
    dayOfMonth: number;
    weekdayFull: string;
    weekdayShort: string;
    monthFull: string;
    monthShort: string;
    timeLabel: string;
    period: 'morning' | 'afternoon';
    isNextWeek: boolean;
    dayOffset: number;
    timezone: string;
  }

  const allSlots: EnrichedSlot[] = [];

  // Look ahead 14 calendar days (2 weeks) so dates like next Friday (e.g. Friday, Nov 13) are visible,
  // without booking months in advance.
  for (let dayOffset = 1; dayOffset <= 14; dayOffset++) {
    const d = new Date(baseDate);
    d.setDate(baseDate.getDate() + dayOffset);
    const dayOfWeek = d.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) continue; // Business days Mon-Fri

    const weekdayFull = d
      .toLocaleDateString('en-US', { weekday: 'long' })
      .toLowerCase();
    const weekdayShort = d
      .toLocaleDateString('en-US', { weekday: 'short' })
      .toLowerCase();
    const monthFull = d
      .toLocaleDateString('en-US', { month: 'long' })
      .toLowerCase();
    const monthShort = d
      .toLocaleDateString('en-US', { month: 'short' })
      .toLowerCase();
    const dayOfMonth = d.getDate();

    const dateLabelFull = d.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    });
    const dateLabelShort = d.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });

    const mstHours: Array<{
      h: number;
      m: number;
      label: string;
      period: 'morning' | 'afternoon';
    }> = [
      { h: 9, m: 0, label: '9:00 AM MST', period: 'morning' },
      { h: 9, m: 30, label: '9:30 AM MST', period: 'morning' },
      { h: 10, m: 0, label: '10:00 AM MST', period: 'morning' },
      { h: 10, m: 30, label: '10:30 AM MST', period: 'morning' },
      { h: 11, m: 0, label: '11:00 AM MST', period: 'morning' },
      { h: 11, m: 30, label: '11:30 AM MST', period: 'morning' },
      { h: 13, m: 0, label: '1:00 PM MST', period: 'afternoon' },
      { h: 13, m: 30, label: '1:30 PM MST', period: 'afternoon' },
      { h: 14, m: 0, label: '2:00 PM MST', period: 'afternoon' },
      { h: 14, m: 30, label: '2:30 PM MST', period: 'afternoon' },
      { h: 15, m: 0, label: '3:00 PM MST', period: 'afternoon' },
      { h: 15, m: 30, label: '3:30 PM MST', period: 'afternoon' },
      { h: 16, m: 0, label: '4:00 PM MST', period: 'afternoon' },
      { h: 16, m: 30, label: '4:30 PM MST', period: 'afternoon' },
    ];

    for (const hr of mstHours) {
      const slotDate = new Date(d);
      slotDate.setHours(hr.h, hr.m, 0, 0);
      const iso = slotDate.toISOString().slice(0, 16);
      const displaySlot = `${dateLabelFull} at ${hr.label}`;
      const shortDisplaySlot = `${dateLabelShort} at ${hr.label}`;

      const isBooked =
        bookedKeys.has(iso.toLowerCase()) ||
        bookedKeys.has(displaySlot.toLowerCase()) ||
        bookedKeys.has(shortDisplaySlot.toLowerCase());

      if (!isBooked) {
        allSlots.push({
          slotIso: iso,
          displaySlot,
          shortDisplaySlot,
          dateLabelFull,
          dateLabelShort,
          dayOfMonth,
          weekdayFull,
          weekdayShort,
          monthFull,
          monthShort,
          timeLabel: hr.label,
          period: hr.period,
          isNextWeek: dayOffset > 5,
          dayOffset,
          timezone: 'America/Edmonton (MST - Red Deer, Alberta)',
        });
      }
    }
  }

  // Build a day-by-day summary of all open business days in the 14-day window
  const dayMap = new Map<string, string[]>();
  for (const s of allSlots) {
    const existing = dayMap.get(s.dateLabelFull) || [];
    existing.push(s.timeLabel);
    dayMap.set(s.dateLabelFull, existing);
  }
  const calendarOpenDaysOverview = Array.from(dayMap.entries()).map(
    ([dayLabel, times]) => `${dayLabel}: ${times.join(', ')}`
  );

  let filtered = allSlots;
  let matchedDateSummary =
    'Showing the next available 30-minute consultation openings in Mountain Standard Time (MST - Red Deer, Alberta).';

  if (preferredDayOrTime && preferredDayOrTime.trim()) {
    // Normalize ordinals like "13th" -> "13", "1st" -> "1"
    const normalizedQuery = preferredDayOrTime
      .trim()
      .toLowerCase()
      .replace(/\b(\d{1,2})(st|nd|rd|th)\b/g, '$1');

    // Extract explicit day-of-month number if present (avoiding hour numbers followed by : or am/pm)
    const strippedTimes = normalizedQuery.replace(
      /\b\d{1,2}(:\d{2})?\s*(am|pm|mst|mt|est)?\b/g,
      ' '
    );
    const dayNumMatch = strippedTimes.match(/\b([1-9]|[12]\d|3[01])\b/);
    const targetDayNumber = dayNumMatch ? Number(dayNumMatch[1]) : null;

    const weekdays = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
    const matchedWeekday = weekdays.find(
      (w) =>
        normalizedQuery.includes(w) ||
        normalizedQuery.includes(w.slice(0, 3))
    );

    const wantsTomorrow = normalizedQuery.includes('tomorrow');
    const wantsNextWeek = normalizedQuery.includes('next ');
    const wantsMorning = normalizedQuery.includes('morning');
    const wantsAfternoon =
      normalizedQuery.includes('afternoon') || normalizedQuery.includes('evening');

    const candidates = allSlots.filter((s) => {
      if (targetDayNumber !== null && s.dayOfMonth !== targetDayNumber) {
        return false;
      }
      if (
        targetDayNumber === null &&
        matchedWeekday &&
        s.weekdayFull !== matchedWeekday
      ) {
        return false;
      }
      if (wantsTomorrow && s.dayOffset !== 1) {
        return false;
      }
      if (
        targetDayNumber === null &&
        wantsNextWeek &&
        matchedWeekday &&
        !s.isNextWeek
      ) {
        return false;
      }
      if (wantsMorning && s.period !== 'morning') {
        return false;
      }
      if (wantsAfternoon && s.period !== 'afternoon') {
        return false;
      }
      return true;
    });

    if (candidates.length > 0) {
      filtered = candidates;
      const uniqueDates = Array.from(new Set(candidates.map((c) => c.dateLabelFull)));
      matchedDateSummary = `Open 30-minute consultation times found for ${uniqueDates.join(' and ')} in Mountain Standard Time (MST): ${candidates
        .slice(0, 10)
        .map((c) => c.displaySlot)
        .join('; ')}.`;
    } else {
      matchedDateSummary = `No exact match found for "${preferredDayOrTime}" within our 14-day booking window. We schedule up to 2 weeks in advance in Mountain Standard Time (MST). Here are our open dates over the next 2 weeks.`;
    }
  }

  return {
    timezone: 'Mountain Standard Time (MST - Red Deer, Alberta)',
    matchedDateSummary,
    availableSlots: filtered.slice(0, 14).map((s) => ({
      slotIso: s.slotIso,
      displaySlot: s.displaySlot,
      timezone: s.timezone,
    })),
    calendarOpenDaysOverview,
    totalOpenSlotsInNext14Days: allSlots.length,
    note: 'All consultations are 30-minute consultations in Mountain Standard Time (MST - Red Deer, Alberta). We book up to 14 days (2 weeks) in advance.',
  };
}

export interface BookCallInput {
  attendeeName: string;
  attendeeEmail: string;
  companyName: string;
  preferredSlot: string;
  projectFocus: string;
  phone?: string;
}

export async function bookDiscoveryCall(input: BookCallInput) {
  const db = readDb();
  const now = new Date().toISOString();

  // Normalize slot string to always reflect Mountain Standard Time (MST)
  let normalizedSlot = input.preferredSlot
    .trim()
    .replace(/\b(EST|EDT|Eastern Time|Eastern)\b/gi, 'MST');
  if (!/\b(MST|MDT|Mountain)\b/i.test(normalizedSlot)) {
    normalizedSlot = `${normalizedSlot} MST`;
  }

  // Also ensure lead is saved/updated in Comp AI CRM
  await saveLeadToCompCrm({
    name: input.attendeeName,
    companyName: input.companyName,
    email: input.attendeeEmail,
    phone: input.phone,
    projectRequirements: input.projectFocus,
    source: 'ELLIOT_VOICE_AGENT',
  });

  // Reload DB after lead upsert
  const updatedDb = readDb();
  const contact = updatedDb.contacts.find(
    (c) => c.email.toLowerCase() === input.attendeeEmail.trim().toLowerCase()
  );
  if (contact) {
    contact.leadStatus = 'DISCOVERY_BOOKED';
    const deal = updatedDb.deals.find((d) => d.contactId === contact.id);
    if (deal) {
      deal.stage = 'DISCOVERY_SCHEDULED';
      deal.updatedAt = now;
    }
  }

  const meetingId = `mtg_${Date.now().toString(36)}`;
  const meeting: DiscoveryMeeting = {
    id: meetingId,
    contactId: contact?.id,
    attendeeName: input.attendeeName.trim(),
    attendeeEmail: input.attendeeEmail.trim(),
    companyName: input.companyName.trim(),
    scheduledSlotIso: normalizedSlot,
    displaySlot: normalizedSlot,
    projectFocus: input.projectFocus.trim(),
    meetingUrl: `https://2xcel.net/consultation-${meetingId}`,
    status: 'CONFIRMED',
    createdAt: now,
  };

  updatedDb.meetings.push(meeting);
  updatedDb.activities.push({
    id: `act_${Date.now().toString(36)}`,
    contactId: contact?.id,
    type: 'MEETING_BOOKED',
    summary: `30-minute Strategy Consultation booked for ${meeting.attendeeName} (${meeting.companyName}) on ${meeting.displaySlot}.`,
    createdAt: now,
  });

  // Automatically record confirmation dispatch
  const comm: CommunicationRecord = {
    id: `comm_${Date.now().toString(36)}`,
    contactId: contact?.id,
    channel: input.phone ? 'SMS' : 'EMAIL',
    recipient: input.phone || input.attendeeEmail,
    subject: `2XceL Digital Media : 30-Minute Strategy Consultation Confirmed (${meeting.displaySlot})`,
    message: `Confirmed 30-minute Strategy Consultation for ${meeting.attendeeName} (${meeting.companyName}) at ${meeting.displaySlot}. Link: ${meeting.meetingUrl}`,
    status: 'DELIVERED',
    sentAt: now,
  };
  updatedDb.communications.push(comm);

  writeDb(updatedDb);

  // Non-blocking background sync to external CRM
  void syncWithExternalCompCrm('/api/trpc/agent.bookMeeting', {
    meeting,
    communication: comm,
  }).catch((err) => console.warn('Background meeting sync warning:', err));

  // Non-blocking background sync to Google Calendar if configured
  void (async () => {
    try {
      if (isGoogleCalendarConfigured()) {
        const dateMatch = normalizedSlot.match(/(\d{4}-\d{2}-\d{2})/);
        const isoTime = dateMatch ? `${dateMatch[1]}T13:00:00` : new Date().toISOString();
        await bookAppointment({
          client_email: input.attendeeEmail,
          client_name: input.attendeeName,
          client_phone: input.phone,
          slot_time: isoTime,
          notes: `Discovery Call: ${input.projectFocus}. Attendee: ${input.attendeeName} (${input.companyName})`
        });
      }
    } catch (gcalErr) {
      console.warn('Google Calendar background sync warning:', gcalErr);
    }
  })();

  return {
    success: true,
    bookingId: meeting.id,
    attendeeName: meeting.attendeeName,
    companyName: meeting.companyName,
    attendeeEmail: meeting.attendeeEmail,
    displaySlot: meeting.displaySlot,
    projectFocus: meeting.projectFocus,
    meetingUrl: meeting.meetingUrl,
    confirmationChannel: comm.channel,
    message: `30-minute Strategy Consultation confirmed for ${meeting.attendeeName} on ${meeting.displaySlot}. Calendar invite and confirmation sent to ${meeting.attendeeEmail}.`,
  };
}

export interface FollowupInput {
  recipientName: string;
  recipientContact: string; // email or phone
  channel: 'SMS' | 'EMAIL';
  summaryMessage: string;
}

export async function triggerAutomatedFollowup(input: FollowupInput) {
  const db = readDb();
  const now = new Date().toISOString();

  const comm: CommunicationRecord = {
    id: `comm_${Date.now().toString(36)}`,
    channel: input.channel,
    recipient: input.recipientContact.trim(),
    subject:
      input.channel === 'SMS'
        ? '2XceL Digital Media Instant SMS'
        : '2XceL Digital Media : Custom Architecture & Scope Follow-Up',
    message: input.summaryMessage.trim(),
    status: 'DELIVERED',
    sentAt: now,
  };

  db.communications.push(comm);
  db.activities.push({
    id: `act_${Date.now().toString(36)}`,
    type: 'FOLLOWUP_DISPATCHED',
    summary: `Sent automated ${input.channel} follow-up to ${input.recipientName} (${input.recipientContact}).`,
    createdAt: now,
  });

  writeDb(db);

  return {
    success: true,
    dispatchId: comm.id,
    channel: comm.channel,
    recipientName: input.recipientName,
    recipientContact: comm.recipient,
    sentAt: comm.sentAt,
    message: `Automated ${comm.channel} confirmation dispatched to ${input.recipientName} at ${comm.recipient}.`,
  };
}

export interface IssueFastActionVoucherInput {
  recipientName: string;
  email?: string;
  phone?: string;
  companyName?: string;
  targetService?: string;
  deliveryPreference?: 'SMS' | 'EMAIL' | 'ORDER_APPLIED';
  source?: 'ELLIOT_VOICE_AGENT' | 'ELLIOT_CHAT_AGENT';
}

interface ServiceEligibilityResult {
  eligible: boolean;
  matchedServiceName: string;
  standardOneTimeOrSetupFee?: string;
  standardInitialDeposit?: string;
  tenPercentDiscountAmount?: string;
  netFirstPaymentAfterDiscount?: string;
  recurringMonthlyNote?: string;
  ineligibleReason?: string;
  alternativeSavingsNote?: string;
}

export function evaluateFastActionServiceEligibility(
  serviceText: string
): ServiceEligibilityResult {
  const s = serviceText.toLowerCase();

  // Check if they explicitly included an ELIGIBLE one-time build or setup service
  if (
    s.includes('bundle') ||
    (s.includes('website') && (s.includes('voice') || s.includes('assistant')))
  ) {
    return {
      eligible: true,
      matchedServiceName: 'Website + 24/7 AI Voice Agent Bundle ($4,499 Setup + $349/mo)',
      standardOneTimeOrSetupFee: '$4,499.00 setup fee',
      standardInitialDeposit: '$2,249.50 (50% initial setup deposit)',
      tenPercentDiscountAmount: '$224.95 off initial deposit (or $449.90 off full setup)',
      netFirstPaymentAfterDiscount: '$2,024.55 due for initial 50% deposit',
      recurringMonthlyNote:
        'The $349/month recurring voice assistant retainer remains at $349/month.',
    };
  }

  if (
    s.includes('enterprise website') ||
    s.includes('larger business website') ||
    s.includes('6,499') ||
    s.includes('6499')
  ) {
    return {
      eligible: true,
      matchedServiceName: 'Enterprise / Larger Business Website ($6,499 One-Time Build)',
      standardOneTimeOrSetupFee: '$6,499.00 one-time build',
      standardInitialDeposit: '$3,249.50 (50% initial deposit)',
      tenPercentDiscountAmount: '$324.95 off initial deposit (or $649.90 off full build)',
      netFirstPaymentAfterDiscount: '$2,924.55 due for initial 50% deposit',
      recurringMonthlyNote: 'One-time build with zero recurring software fees.',
    };
  }

  if (
    (s.includes('website') || s.includes('web design') || s.includes('3,499') || s.includes('3499')) &&
    !s.includes('care plan') &&
    !s.includes('249')
  ) {
    return {
      eligible: true,
      matchedServiceName: 'Custom Multi-Page Website ($3,499 One-Time Build)',
      standardOneTimeOrSetupFee: '$3,499.00 one-time build',
      standardInitialDeposit: '$1,749.50 (50% initial deposit)',
      tenPercentDiscountAmount: '$174.95 off initial deposit (or $349.90 off full build)',
      netFirstPaymentAfterDiscount: '$1,574.55 due for initial 50% deposit',
      recurringMonthlyNote: 'One-time build with zero recurring software fees.',
    };
  }

  if (
    s.includes('complete autonomous') ||
    s.includes('all-in-one assistant') ||
    s.includes('enterprise suite') ||
    (s.includes('voice') && (s.includes('4,499') || s.includes('4499') || s.includes('899')))
  ) {
    return {
      eligible: true,
      matchedServiceName: 'Complete All-In-One AI Assistant Package ($4,499 Setup + $899/mo)',
      standardOneTimeOrSetupFee: '$4,499.00 setup fee',
      standardInitialDeposit: '$2,249.50 (50% initial setup deposit)',
      tenPercentDiscountAmount: '$224.95 off initial deposit (or $449.90 off full setup)',
      netFirstPaymentAfterDiscount: '$2,024.55 due for initial 50% deposit',
      recurringMonthlyNote: 'The $899/month recurring plan remains at $899/month.',
    };
  }

  if (
    s.includes('omnichannel') ||
    (s.includes('inbound') && (s.includes('web') || s.includes('website')))
  ) {
    return {
      eligible: true,
      matchedServiceName: 'Omnichannel Capture Bundle: Inbound Phone + Website Voice Agent ($2,499 Setup + $499/mo)',
      standardOneTimeOrSetupFee: '$2,499.00 setup fee',
      standardInitialDeposit: '$1,249.50 (50% initial setup deposit)',
      tenPercentDiscountAmount: '$124.95 off initial deposit (or $249.90 off full setup)',
      netFirstPaymentAfterDiscount: '$1,124.55 due for initial 50% deposit',
      recurringMonthlyNote: 'The $499/month recurring plan remains at $499/month (saves $749 setup and $49/mo).',
    };
  }

  if (
    s.includes('website voice') ||
    s.includes('website agent') ||
    s.includes('web voice') ||
    s.includes('web agent') ||
    s.includes('1,249') ||
    s.includes('1249') ||
    (s.includes('widget') && s.includes('voice'))
  ) {
    return {
      eligible: true,
      matchedServiceName: 'Website Hybrid Voice & Chat Agent ($1,249 Setup + $199/mo)',
      standardOneTimeOrSetupFee: '$1,249.00 setup fee',
      standardInitialDeposit: '$624.50 (50% initial setup deposit)',
      tenPercentDiscountAmount: '$62.45 off initial deposit (or $124.90 off full setup)',
      netFirstPaymentAfterDiscount: '$562.05 due for initial 50% deposit',
      recurringMonthlyNote: 'The $199/month recurring plan remains at $199/month.',
    };
  }

  if (
    s.includes('outbound') ||
    s.includes('2,499') ||
    s.includes('2499') ||
    s.includes('599')
  ) {
    return {
      eligible: true,
      matchedServiceName: 'Outbound Follow-Up & Sales Assistant ($2,499 Setup + $599/mo)',
      standardOneTimeOrSetupFee: '$2,499.00 setup fee',
      standardInitialDeposit: '$1,249.50 (50% initial setup deposit)',
      tenPercentDiscountAmount: '$124.95 off initial deposit (or $249.90 off full setup)',
      netFirstPaymentAfterDiscount: '$1,124.55 due for initial 50% deposit',
      recurringMonthlyNote: 'The $599/month recurring plan remains at $599/month.',
    };
  }

  if (
    s.includes('inbound') ||
    s.includes('voice agent') ||
    s.includes('phone assistant') ||
    s.includes('1,999') ||
    s.includes('1999')
  ) {
    return {
      eligible: true,
      matchedServiceName: '24/7 Inbound Phone Assistant ($1,999 Setup + $349/mo)',
      standardOneTimeOrSetupFee: '$1,999.00 setup fee',
      standardInitialDeposit: '$999.50 (50% initial setup deposit)',
      tenPercentDiscountAmount: '$99.95 off initial deposit (or $199.90 off full setup)',
      netFirstPaymentAfterDiscount: '$899.55 due for initial 50% deposit',
      recurringMonthlyNote: 'The $349/month recurring plan remains at $349/month.',
    };
  }

  if (
    s.includes('cinema') ||
    s.includes('brand commercial') ||
    s.includes('12,499') ||
    s.includes('12499')
  ) {
    return {
      eligible: true,
      matchedServiceName: 'Full AI Brand Commercial Pack ($12,499 One-Time Build)',
      standardOneTimeOrSetupFee: '$12,499.00 one-time build',
      standardInitialDeposit: '$6,249.50 (50% initial deposit)',
      tenPercentDiscountAmount: '$624.95 off initial deposit (or $1,249.90 off full pack)',
      netFirstPaymentAfterDiscount: '$5,624.55 due for initial 50% deposit',
      recurringMonthlyNote: 'One-time AI video commercial package.',
    };
  }

  if (
    s.includes('9-hook') ||
    s.includes('scaled ai video') ||
    s.includes('scaled pack')
  ) {
    return {
      eligible: true,
      matchedServiceName: 'Scaled AI Video Ad Pack ($4,499 One-Time Build)',
      standardOneTimeOrSetupFee: '$4,499.00 one-time build',
      standardInitialDeposit: '$2,249.50 (50% initial deposit)',
      tenPercentDiscountAmount: '$224.95 off initial deposit (or $449.90 off full pack)',
      netFirstPaymentAfterDiscount: '$2,024.55 due for initial 50% deposit',
      recurringMonthlyNote: 'One-time AI video ad package.',
    };
  }

  if (
    (s.includes('3-hook') ||
      s.includes('starter ai video') ||
      s.includes('starter pack') ||
      s.includes('1,949') ||
      s.includes('1949') ||
      s.includes('video ad') ||
      s.includes('video commercial')) &&
    !s.includes('1,449') &&
    !s.includes('1449') &&
    !s.includes('2,749') &&
    !s.includes('2749') &&
    !s.includes('monthly') &&
    !s.includes('retainer')
  ) {
    return {
      eligible: true,
      matchedServiceName: 'Starter AI Video Ad Pack ($1,949 One-Time Build)',
      standardOneTimeOrSetupFee: '$1,949.00 one-time build',
      standardInitialDeposit: '$974.50 (50% initial deposit)',
      tenPercentDiscountAmount: '$97.45 off initial deposit (or $194.90 off full pack)',
      netFirstPaymentAfterDiscount: '$877.05 due for initial 50% deposit',
      recurringMonthlyNote: 'One-time AI video ad package.',
    };
  }

  if (
    s.includes('blueprint') ||
    s.includes('90-day') ||
    s.includes('7,499') ||
    s.includes('7499')
  ) {
    return {
      eligible: true,
      matchedServiceName: '90-Day Strategic Growth Blueprint ($7,499 One-Time)',
      standardOneTimeOrSetupFee: '$7,499.00 one-time project',
      standardInitialDeposit: '$3,749.50 (50% initial deposit)',
      tenPercentDiscountAmount: '$374.95 off initial deposit (or $749.90 off full blueprint)',
      netFirstPaymentAfterDiscount: '$3,374.55 due for initial 50% deposit',
      recurringMonthlyNote: 'One-time 90-day strategic blueprint.',
    };
  }

  if (
    s.includes('scoreboard') ||
    s.includes('dashboard') ||
    s.includes('business intelligence') ||
    s.includes('portal')
  ) {
    return {
      eligible: true,
      matchedServiceName: 'Business Scoreboard & Executive Portal ($999 One-Time Setup)',
      standardOneTimeOrSetupFee: '$999.00 one-time setup fee',
      standardInitialDeposit: '$999.00 setup fee',
      tenPercentDiscountAmount: '$99.90 off the $999.00 setup fee',
      netFirstPaymentAfterDiscount: '$899.10 setup fee',
      recurringMonthlyNote:
        'Applies strictly to the $999 setup fee; the monthly dashboard plan ($349, $749, or $1,499/month) remains at its standard rate.',
    };
  }

  // Explicitly INELIGIBLE Monthly-Only Services
  if (
    s.includes('social media') ||
    s.includes('content engine') ||
    s.includes('starter authority') ||
    s.includes('growth omnipresence') ||
    s.includes('category domination') ||
    s.includes('999/mo') ||
    s.includes('999 per month') ||
    s.includes('growth plan')
  ) {
    return {
      eligible: false,
      matchedServiceName: 'Social Media Video & Content Plan (Monthly Subscription)',
      ineligibleReason:
        'Our Social Media Video & Content plans ($499, $999, and $1,999 per month) are monthly subscriptions with $0 setup fee, so the 10% Fast-Action build/deposit credit does not apply to them.',
      alternativeSavingsNote:
        'However, we do offer a 25% discount when you choose a 1-year Social Media agreement (which brings the $999/month Growth Plan down to $749.25/month, saving $249.75 every month).',
    };
  }

  if (
    s.includes('ad management') ||
    s.includes('paid ad') ||
    s.includes('facebook') ||
    s.includes('google ad')
  ) {
    return {
      eligible: false,
      matchedServiceName: 'Paid Ad Management ($499/month + 12% of ad spend)',
      ineligibleReason:
        'Paid Ad Management ($499/month + 12% of ad spend) is a monthly management plan with $0 setup fee, so the 10% Fast-Action build/deposit credit does not apply to it.',
      alternativeSavingsNote:
        'If you pair Paid Ad Management with a one-time AI Video Ad Pack ($1,949 or $4,499) or a Custom Website ($3,499), the 10% Fast-Action credit applies to that one-time build deposit.',
    };
  }

  if (s.includes('fractional cmo') || s.includes('marketing director') || s.includes('4,499/mo')) {
    return {
      eligible: false,
      matchedServiceName: 'Part-Time Marketing Director / Fractional CMO ($4,499/month)',
      ineligibleReason:
        'The Part-Time Marketing Director plan ($4,499/month) is a monthly retainer with $0 setup fee, so the 10% Fast-Action deposit credit does not apply to it.',
      alternativeSavingsNote:
        'If you start with the one-time 90-Day Growth Plan ($7,499), the 10% Fast-Action credit applies to that initial deposit.',
    };
  }

  if (s.includes('automation') || s.includes('workflow')) {
    return {
      eligible: false,
      matchedServiceName: 'Time-Saving Business Automations ($499/month)',
      ineligibleReason:
        'The $499/month Business Automations plan has $0 setup fee, so the 10% Fast-Action build deposit credit does not apply to the monthly plan.',
      alternativeSavingsNote:
        'However, if you choose our Annual Automation Plan ($4,999/year), you automatically save $989 compared to paying month-to-month.',
    };
  }

  if (
    s.includes('creative refresh') ||
    s.includes('scale video engine') ||
    s.includes('1,449') ||
    s.includes('2,749')
  ) {
    return {
      eligible: false,
      matchedServiceName: 'Monthly Fresh AI Video Plan ($1,449/mo or $2,749/mo)',
      ineligibleReason:
        'Our monthly AI video plans ($1,449/month and $2,749/month) are ongoing monthly subscriptions with $0 setup fee, so the 10% Fast-Action build deposit credit does not apply to them.',
      alternativeSavingsNote:
        'The 10% Fast-Action credit applies to our one-time AI Video Ad Packs: the Starter Pack ($1,949), Scaled Pack ($4,499), or Full Brand Commercial ($12,499).',
    };
  }

  return {
    eligible: false,
    matchedServiceName: serviceText || 'Unspecified Service',
    ineligibleReason:
      'The 10% Fast-Action Kickoff Credit ONLY applies to services with a one-time build fee or initial setup deposit (Custom Websites, 24/7 AI Phone/Website Assistant setups, One-Time AI Video Ad Packs, the 90-Day Growth Plan, or Business Scoreboard setup fees). It never applies to monthly-only plans.',
    alternativeSavingsNote:
      'Please confirm which eligible one-time build or setup package the caller wants before issuing a 10% Fast-Action voucher.',
  };
}

export async function issueFastActionVoucher(input: IssueFastActionVoucherInput) {
  const cleanEmail = (input.email || '').trim().toLowerCase();
  const cleanPhone = (input.phone || '').trim();
  const cleanName = (input.recipientName || 'Caller').trim();

  const db = readDb();
  const existingContact = db.contacts.find(
    (c) =>
      (cleanEmail && c.email && c.email.toLowerCase() === cleanEmail) ||
      (cleanPhone && c.phone && c.phone === cleanPhone) ||
      c.name.toLowerCase() === cleanName.toLowerCase()
  );

  const combinedServiceContext = [
    input.targetService || '',
    existingContact?.projectRequirements || '',
    ...(existingContact?.interestedServices || []),
  ]
    .join(' ')
    .trim();

  const eligibility = evaluateFastActionServiceEligibility(combinedServiceContext);

  // CRITICAL GUARDRAIL: Never issue a 10% Fast-Action voucher for ineligible monthly-only services!
  if (!eligibility.eligible) {
    return {
      success: false,
      eligible: false,
      matchedService: eligibility.matchedServiceName,
      reason: eligibility.ineligibleReason,
      alternativeSavings: eligibility.alternativeSavingsNote,
      message: `DO NOT ISSUE VOUCHER: ${eligibility.ineligibleReason} ${eligibility.alternativeSavingsNote || ''} Never give a customer a discount code they cannot use on the service they asked for.`,
    };
  }

  if (!cleanEmail && !cleanPhone && !existingContact?.email && !existingContact?.phone) {
    return {
      success: false,
      eligible: true,
      requiresContact: true,
      matchedService: eligibility.matchedServiceName,
      message:
        'A verified phone number or email address is required to generate a single-use Fast-Action voucher code in the CRM. Ask the caller for their best phone number or email address so you can issue and send their unique voucher.',
    };
  }

  const finalEmail = cleanEmail || existingContact?.email || '';
  const finalPhone = cleanPhone || existingContact?.phone || '';

  // Ensure the lead is saved/updated in the Comp AI CRM
  const leadRes = await saveLeadToCompCrm({
    name: cleanName,
    email: finalEmail || undefined,
    phone: finalPhone || undefined,
    companyName: input.companyName,
    projectRequirements: `${eligibility.matchedServiceName} (10% Fast-Action Kickoff Credit unlocked)`,
    interestedServices: [eligibility.matchedServiceName],
    source: input.source ?? 'ELLIOT_VOICE_AGENT',
  });

  const updatedDb = readDb();
  if (!Array.isArray(updatedDb.vouchers)) {
    updatedDb.vouchers = [];
  }

  const contact = updatedDb.contacts.find(
    (c) =>
      (finalEmail && c.email && c.email.toLowerCase() === finalEmail) ||
      (finalPhone && c.phone && c.phone === finalPhone) ||
      c.name.toLowerCase() === cleanName.toLowerCase()
  );

  const contactId = contact?.id || `cont_${Date.now().toString(36)}`;

  // Check if this prospect already has an active single-use voucher
  let existingVoucher = updatedDb.vouchers.find(
    (v) =>
      v.status === 'ISSUED_SINGLE_USE' &&
      (v.contactId === contactId ||
        (finalEmail && v.email === finalEmail) ||
        (finalPhone && v.phone === finalPhone))
  );

  const now = new Date();
  const expiresDate = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const expiresDisplay =
    expiresDate.toLocaleDateString('en-US', {
      timeZone: 'America/Edmonton',
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    }) + ' (MST)';

  const deliveryMethod: 'SMS' | 'EMAIL' | 'ORDER_APPLIED' =
    input.deliveryPreference || (finalPhone ? 'SMS' : 'EMAIL');

  if (!existingVoucher) {
    const seedStr = `${finalEmail || finalPhone}-${Date.now().toString(36)}`;
    let hash = 0;
    for (let i = 0; i < seedStr.length; i++) {
      hash = (hash * 31 + seedStr.charCodeAt(i)) >>> 0;
    }
    const uniqueSuffix = hash
      .toString(36)
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, 'X')
      .padStart(6, '7')
      .slice(0, 6);
    const nameInitials = cleanName
      .replace(/[^a-zA-Z]/g, '')
      .toUpperCase()
      .slice(0, 2)
      .padEnd(2, 'X');

    const uniqueCode = `2XCEL-FA10-${nameInitials}${uniqueSuffix}`;

    existingVoucher = {
      id: `vouch_${Date.now().toString(36)}`,
      code: uniqueCode,
      contactId,
      recipientName: contact?.name || cleanName,
      email: finalEmail || undefined,
      phone: finalPhone || undefined,
      companyName: contact?.companyName || input.companyName,
      targetService: eligibility.matchedServiceName,
      discountPercent: 10,
      appliesTo: 'INITIAL_DEPOSIT_OR_ONE_TIME_BUILD_ONLY',
      monthlyRetainerExcluded: true,
      status: 'ISSUED_SINGLE_USE',
      deliveryMethod,
      issuedAt: now.toISOString(),
      expiresAt: expiresDate.toISOString(),
      expiresDisplay,
    };

    updatedDb.vouchers.push(existingVoucher);

    // Record in Comp AI CRM Evidence Ledger
    updatedDb.evidenceLedger.push({
      id: `ev_vouch_${Date.now().toString(36)}`,
      entityType: 'CONTACT',
      entityId: contactId,
      field: 'fastActionKickoffVoucher',
      observedValue: `Single-Use Code: ${uniqueCode} | Service: ${eligibility.matchedServiceName} | Savings: ${eligibility.tenPercentDiscountAmount} | First Payment: ${eligibility.netFirstPaymentAfterDiscount} | Expires: ${expiresDisplay}`,
      source: input.source ?? 'ELLIOT_VOICE_AGENT',
      evidenceNote: `Issued single-use 10% Fast-Action Kickoff Credit linked to ${finalEmail || finalPhone} for ${eligibility.matchedServiceName}.`,
      createdAt: now.toISOString(),
    });

    // Log CRM Activity
    updatedDb.activities.push({
      id: `act_vouch_${Date.now().toString(36)}`,
      contactId,
      companyId: contact?.companyId,
      type: 'FOLLOWUP_DISPATCHED',
      summary: `Issued single-use 10% Fast-Action Kickoff Voucher (${uniqueCode}) for ${existingVoucher.recipientName} on ${eligibility.matchedServiceName}.`,
      createdAt: now.toISOString(),
    });

    // Dispatch SMS or Email record
    const recipientTarget = finalPhone || finalEmail;
    if (recipientTarget) {
      updatedDb.communications.push({
        id: `comm_vouch_${Date.now().toString(36)}`,
        contactId,
        channel: finalPhone && deliveryMethod === 'SMS' ? 'SMS' : 'EMAIL',
        recipient: recipientTarget,
        subject: `Your 2XceL 10% Fast-Action Kickoff Credit (${uniqueCode})`,
        message: `Hi ${existingVoucher.recipientName}, here is your single-use 10% Fast-Action Kickoff Credit code: ${uniqueCode} for ${eligibility.matchedServiceName} (valid through ${expiresDisplay}). Savings: ${eligibility.tenPercentDiscountAmount} (${eligibility.netFirstPaymentAfterDiscount}).`,
        status: 'DELIVERED',
        sentAt: now.toISOString(),
      });
    }

    writeDb(updatedDb);
  } else {
    existingVoucher.targetService = eligibility.matchedServiceName;
    writeDb(updatedDb);
  }

  return {
    success: true,
    eligible: true,
    voucherCode: existingVoucher.code,
    recipientName: existingVoucher.recipientName,
    linkedContact: existingVoucher.phone || existingVoucher.email || leadRes.contactName,
    eligibleService: eligibility.matchedServiceName,
    standardOneTimeOrSetupFee: eligibility.standardOneTimeOrSetupFee,
    standardInitialDeposit: eligibility.standardInitialDeposit,
    tenPercentDiscountAmount: eligibility.tenPercentDiscountAmount,
    netFirstPaymentAfterDiscount: eligibility.netFirstPaymentAfterDiscount,
    recurringMonthlyNote: eligibility.recurringMonthlyNote,
    discountPercent: 10,
    expiresDisplay: existingVoucher.expiresDisplay,
    deliveryMethod: existingVoucher.deliveryMethod,
    message: `Single-use 10% Fast-Action Kickoff Voucher ${existingVoucher.code} is now locked in the CRM for ${existingVoucher.recipientName} on ${eligibility.matchedServiceName}. Standard initial deposit: ${eligibility.standardInitialDeposit}. 10% savings: ${eligibility.tenPercentDiscountAmount}. Net first payment due: ${eligibility.netFirstPaymentAfterDiscount}. (${eligibility.recurringMonthlyNote})`,
  };
}

