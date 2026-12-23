/** Elliot's link to Macro: busy times, bookings and contacts. Every function throws when Macro did not confirm. */
import { createHash } from 'crypto';

const CALENDAR = 'https://gateway.macro.com/calendar';
const STORAGE = 'https://gateway.macro.com/dss';
const TIMEOUT_MS = 10_000;

export interface Interval {
  start: string;
  end: string;
}

export const isMacroConfigured = () => Boolean(process.env.MACRO_API_KEY);

async function macro(method: 'GET' | 'POST', url: string, body?: unknown, onCalendar = false): Promise<any> {
  if (!process.env.MACRO_API_KEY) throw new Error('MACRO_API_KEY is not set');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'x-macro-user-api-key': process.env.MACRO_API_KEY,
  };
  // Set when the key belongs to a separate Elliot account that the owner lets manage only their calendar.
  if (onCalendar && process.env.MACRO_CALENDAR_GRANT) {
    headers['x-macro-account-manager-grant'] = process.env.MACRO_CALENDAR_GRANT;
  }
  const res = await fetch(url, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Macro answered ${res.status} for ${new URL(url).pathname}`);
  return res.json();
}

/** Throws when Macro could not see the whole calendar, because a gap would then not mean free. */
export async function getBusyTimes(start: Date, end: Date): Promise<Interval[]> {
  const result = await macro(
    'POST',
    `${STORAGE}/calendar-events/team/availability`,
    { start: start.toISOString(), end: end.toISOString(), userIds: [] },
    true
  );
  if (result.complete !== true || !result.members?.length) throw new Error('Macro could not read the whole calendar');
  return result.members.flatMap((m: { busy: Interval[] }) => m.busy);
}

export async function createMeeting(input: {
  start: Date;
  end: Date;
  title: string;
  description: string;
  guestEmail: string;
}): Promise<{ id: string; meetingUrl?: string }> {
  const startsAt = input.start.toISOString();
  const event = await macro(
    'POST',
    `${CALENDAR}/events`,
    {
      title: input.title,
      description: input.description,
      time: { kind: 'timed', startsAt, endsAt: input.end.toISOString(), timeZone: 'America/Edmonton' },
      attendees: [{ email: input.guestEmail }],
      conference: 'google_meet',
      idempotencyKey: createHash('sha256').update(`${startsAt}|${input.guestEmail.toLowerCase()}`).digest('hex'),
    },
    true
  );
  if (!event.id) throw new Error('Macro did not return the event');
  return { id: event.id, meetingUrl: event.conferenceUrl || undefined };
}

export async function saveMacroContact(name: string, email: string): Promise<void> {
  const found = await macro('GET', `${STORAGE}/crm/contacts/by-email?email=${encodeURIComponent(email)}`);
  if (!found.contact) await macro('POST', `${STORAGE}/crm/contacts`, { name, email });
}

export async function pingMacroCalendar(): Promise<void> {
  await getBusyTimes(new Date(), new Date(Date.now() + 24 * 60 * 60 * 1000));
}
