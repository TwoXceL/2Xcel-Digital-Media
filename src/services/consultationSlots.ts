/** Consultation times in Red Deer: weekdays 9:00 to 5:00 with lunch free, over the next 14 days. */
import type { Interval } from './macro';

export const SLOT_MINUTES = 30;
const ZONE = 'America/Edmonton';
const START_TIMES = [9, 9.5, 10, 10.5, 11, 11.5, 13, 13.5, 14, 14.5, 15, 15.5, 16, 16.5];

export interface ConsultationSlot {
  slotIso: string;
  displaySlot: string;
  dateLabelFull: string;
  dayOfMonth: number;
  weekdayFull: string;
  monthFull: string;
  timeLabel: string;
  period: 'morning' | 'afternoon';
  isNextWeek: boolean;
  dayOffset: number;
}

/** What a clock in Red Deer shows at this instant, written as if it were UTC. */
function wallClock(at: Date): number {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone: ZONE, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric',
    }).formatToParts(at).map((x) => [x.type, Number(x.value)])
  );
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute);
}

/** `busy` is every time the calendar is taken. */
export function consultationSlots(now: Date, busy: Interval[]): ConsultationSlot[] {
  const taken = busy.map((b) => [Date.parse(b.start), Date.parse(b.end)]);
  const today = new Date(wallClock(now));
  const slots: ConsultationSlot[] = [];

  for (let dayOffset = 1; dayOffset <= 14; dayOffset++) {
    const day = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() + dayOffset));
    if (day.getUTCDay() === 0 || day.getUTCDay() === 6) continue;
    const label = (options: Intl.DateTimeFormatOptions) => day.toLocaleDateString('en-US', { ...options, timeZone: 'UTC' });
    const dateLabelFull = label({ weekday: 'long', month: 'long', day: 'numeric' });

    for (const hour of START_TIMES) {
      const wall = day.getTime() + hour * 60 * 60 * 1000;
      const start = wall + (wall - wallClock(new Date(wall)));
      const end = start + SLOT_MINUTES * 60 * 1000;
      if (taken.some(([from, to]) => from < end && to > start)) continue;

      const timeLabel = `${Math.floor(hour) % 12 || 12}:${hour % 1 ? '30' : '00'} ${hour < 12 ? 'AM' : 'PM'} Alberta Time`;
      slots.push({
        slotIso: new Date(start).toISOString(),
        displaySlot: `${dateLabelFull} at ${timeLabel}`,
        dateLabelFull,
        dayOfMonth: day.getUTCDate(),
        weekdayFull: label({ weekday: 'long' }).toLowerCase(),
        monthFull: label({ month: 'long' }).toLowerCase(),
        timeLabel,
        period: hour < 12 ? 'morning' : 'afternoon',
        isNextWeek: dayOffset > 5,
        dayOffset,
      });
    }
  }
  return slots;
}

/** The same moment on the caller's own clock, or undefined when the zone is missing or not a real one. */
export function callerTime(slotIso: string, timeZone?: string): string | undefined {
  if (!timeZone) return undefined;
  try {
    return new Date(slotIso).toLocaleString('en-US', {
      timeZone, weekday: 'long', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'longGeneric',
    });
  } catch {
    return undefined;
  }
}

const OTHER_ZONE = /\b(eastern|central|pacific|atlantic|newfoundland|[ecpn][sd]?t|a[sd]t|utc|gmt)\b/;

/** The open slot a caller chose. Needs a month, a day and a time, so an unclear answer never books a guess. */
export function findSlot(open: ConsultationSlot[], chosen: string): ConsultationSlot | undefined {
  const text = chosen.trim().toLowerCase();
  if (OTHER_ZONE.test(text)) return undefined; // 1 PM Eastern must never be booked as 1 PM Alberta
  const time = text.match(/\b(\d{1,2})(?::(\d{2}))?\s*([ap])\.?m\b/);
  const date = text.match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+(\d{1,2})(?:st|nd|rd|th)?\b/);
  return open.find((s) => {
    if (s.slotIso.toLowerCase() === text) return true;
    if (!time || !date) return false;
    const wanted = `${Number(time[1])}:${time[2] || '00'} ${time[3].toUpperCase()}M Alberta Time`;
    return s.timeLabel === wanted && s.monthFull.startsWith(date[1]) && s.dayOfMonth === Number(date[2]);
  });
}
