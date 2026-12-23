// Run with: npm run test:booking. Uses a stand-in for Macro, so nothing real is booked.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test, { beforeEach } from 'node:test';

process.chdir(fs.mkdtempSync(path.join(os.tmpdir(), '2xcel-booking-')));
const { callerTime, consultationSlots, findSlot } = await import('../src/services/consultationSlots');
const { executeElliotTool } = await import('../src/services/elliotAgent');

let requests: { path: string; headers: any; body: any }[] = [];
let busy: { start: string; end: string }[] = [];
let answer: Record<string, () => Response> = {};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

globalThis.fetch = (async (url: string, init: any) => {
  const { pathname } = new URL(url);
  requests.push({ path: pathname, headers: init.headers, body: init.body && JSON.parse(init.body) });
  if (answer[pathname]) return answer[pathname]();
  if (pathname.endsWith('/availability')) return json({ complete: true, members: [{ busy }] });
  if (pathname.endsWith('/events')) return json({ id: 'evt_1', conferenceUrl: 'https://meet.example/abc' }, 201);
  return json({ contact: null });
}) as typeof fetch;

beforeEach(() => {
  requests = [];
  busy = [];
  answer = {};
  process.env.MACRO_API_KEY = 'test-only';
  process.env.MACRO_CALENDAR_GRANT = 'grant-1';
});

const EVENTS = '/calendar/events';
const AVAILABILITY = '/dss/calendar-events/team/availability';
const created = () => requests.filter((r) => r.path === EVENTS);
const book = (preferredSlot: string, attendeeEmail = 'guest@example.com') =>
  executeElliotTool('book_discovery_call', { attendeeName: 'Test Guest', attendeeEmail, companyName: 'Test Co', preferredSlot, projectFocus: 'A website' });
const openTimes = async () => ((await executeElliotTool('check_calendar_availability', {})).toolResult as any).availableSlots;

test('9:00 AM in Red Deer is the right moment in winter and in summer', () => {
  assert.equal(consultationSlots(new Date('2026-01-05T18:00:00Z'), [])[0].slotIso, '2026-01-06T16:00:00.000Z');
  assert.equal(consultationSlots(new Date('2026-07-06T18:00:00Z'), [])[0].slotIso, '2026-07-07T15:00:00.000Z');
});

test('late evening in Red Deer still counts as today, and weekends are never offered', () => {
  const slots = consultationSlots(new Date('2026-01-09T05:00:00Z'), []); // Thursday 10 PM
  assert.equal(slots[0].dateLabelFull, 'Friday, January 9');
  assert.ok(slots.every((s) => !['saturday', 'sunday'].includes(s.weekdayFull)));
});

test('a caller elsewhere hears the time on their own clock', async () => {
  assert.equal(callerTime('2026-12-24T15:00:00.000Z', 'America/Toronto'), 'Thursday, December 24 at 10:00 AM Eastern Time');
  assert.equal(callerTime('2026-12-24T15:00:00.000Z', 'Toronto'), undefined);
  assert.equal(callerTime('2026-12-24T15:00:00.000Z'), undefined);
  const { toolResult } = await executeElliotTool('check_calendar_availability', { callerTimeZone: 'America/Toronto' });
  const [slot] = (toolResult as any).availableSlots;
  assert.equal(slot.callerTime, callerTime(slot.slotIso, 'America/Toronto'));
});

test('a time given in another zone is never booked as Alberta Time', () => {
  const open = consultationSlots(new Date('2026-01-05T18:00:00Z'), []);
  assert.equal(findSlot(open, 'Tuesday, January 6 at 1:00 PM Eastern Time'), undefined);
  assert.equal(findSlot(open, 'January 6 at 1 pm EST'), undefined);
  assert.ok(findSlot(open, 'January 6 at 1 pm'));
});

test('a busy time hides every slot it touches, and only those', () => {
  const now = new Date('2026-01-05T18:00:00Z');
  const open = consultationSlots(now, [{ start: '2026-01-06T17:15:00Z', end: '2026-01-06T18:00:00Z' }]); // 10:15 to 11:00
  const tuesday = open.filter((s) => s.dayOfMonth === 6).map((s) => s.timeLabel);
  assert.ok(!tuesday.includes('10:00 AM Alberta Time') && !tuesday.includes('10:30 AM Alberta Time'));
  assert.ok(tuesday.includes('9:30 AM Alberta Time') && tuesday.includes('11:00 AM Alberta Time'));
});

test('an unclear time never matches a slot', () => {
  const open = consultationSlots(new Date('2026-01-05T18:00:00Z'), []);
  assert.equal(findSlot(open, 'Tuesday, January 6th at 1 pm')?.displaySlot, 'Tuesday, January 6 at 1:00 PM Alberta Time');
  for (const unclear of ['', 'tomorrow', 'Tuesday at 1 PM', 'January 6', 'January 6 at 1:15 PM', 'January 6 at 8 PM']) {
    assert.equal(findSlot(open, unclear), undefined, unclear);
  }
});

test('Elliot books the exact time chosen, with an invite to the guest', async () => {
  const slot = (await openTimes())[3];
  const { toolResult, visitorReceipt } = await book(slot.displaySlot);
  assert.equal(toolResult.success, true);
  assert.equal(visitorReceipt?.type, 'DISCOVERY_CALL_BOOKED');
  const [event] = created();
  assert.equal(event.body.time.startsAt, slot.slotIso);
  assert.equal(Date.parse(event.body.time.endsAt) - Date.parse(event.body.time.startsAt), 30 * 60 * 1000);
  assert.deepEqual(event.body.attendees, [{ email: 'guest@example.com' }]);
});

test('a time that filled up since it was offered is refused', async () => {
  const slot = (await openTimes())[0];
  busy = [{ start: slot.slotIso, end: new Date(Date.parse(slot.slotIso) + 1).toISOString() }];
  const { toolResult, visitorReceipt } = await book(slot.displaySlot);
  assert.equal(toolResult.reason, 'TIME_NOT_OPEN');
  assert.ok(!visitorReceipt && !created().length && (toolResult.openTimes as string[]).length);
});

test('two callers cannot get the same time at the same moment', async () => {
  const slot = (await openTimes())[1];
  const results = await Promise.all([book(slot.displaySlot, 'a@example.com'), book(slot.displaySlot, 'b@example.com')]);
  assert.equal(results.filter((r) => r.toolResult.success).length, 1);
  assert.equal(created().length, 1);
});

test('when Macro is down, refuses, or only sees part of the calendar, nothing is called open or booked', async () => {
  const slot = (await openTimes())[2];
  const failures: Record<string, () => Response>[] = [
    { [EVENTS]: () => json({}, 503) },
    { [EVENTS]: () => json({}, 201) },
    { [EVENTS]: () => { throw new Error('offline'); } },
    { [AVAILABILITY]: () => json({}, 401) },
    { [AVAILABILITY]: () => json({ complete: false, members: [{ busy: [] }] }) },
  ];
  for (const failure of failures) {
    answer = failure;
    const { toolResult, visitorReceipt } = await book(slot.displaySlot);
    assert.equal(toolResult.reason, 'CALENDAR_UNAVAILABLE');
    assert.equal(visitorReceipt, undefined);
    if (failure[AVAILABILITY]) assert.deepEqual(await openTimes(), []);
  }
  answer = {};
  delete process.env.MACRO_API_KEY;
  assert.equal((await book(slot.displaySlot)).toolResult.success, false);
  const saved = JSON.parse(fs.readFileSync('data/compai_crm_store.json', 'utf8')).meetings;
  assert.equal(saved.at(-1).status, 'REQUESTED');
});

test('the calendar permission goes only to calendar requests, and the caller becomes a contact', async () => {
  await book((await openTimes())[4].displaySlot);
  await new Promise((r) => setTimeout(r, 20));
  const contact = requests.find((r) => r.path === '/dss/crm/contacts');
  assert.deepEqual(contact?.body, { name: 'Test Guest', email: 'guest@example.com' });
  assert.equal(contact?.headers['x-macro-account-manager-grant'], undefined);
  assert.equal(created()[0].headers['x-macro-account-manager-grant'], 'grant-1');
});

test('a bad email is refused, and a follow-up is never reported as sent', async () => {
  assert.equal((await book('January 6 at 1 PM', 'not-an-email')).toolResult.reason, 'INVALID_EMAIL');
  const { toolResult, visitorReceipt } = await executeElliotTool('trigger_automated_followup', { recipientName: 'T', recipientContact: 't@example.com' });
  assert.match(String(toolResult.message), /NOT sent/);
  assert.equal(visitorReceipt?.title, 'Follow-Up Requested');
});

test('Elliot offers only the two chosen add-ons, and the 10% credit never applies to any of them', async () => {
  const { ADD_ON_SERVICES, OFFERED_ADD_ONS } = await import('../src/services/addOnServices');
  const { ELLIOT_SYSTEM_INSTRUCTION } = await import('../src/services/elliotPrompt');
  assert.deepEqual(OFFERED_ADD_ONS.map((s) => s.name), ['Lead Response Assessment', 'Speed to Lead']);
  for (const s of ADD_ON_SERVICES) assert.equal(ELLIOT_SYSTEM_INSTRUCTION.includes(`**${s.name}**: ${s.price}`), OFFERED_ADD_ONS.includes(s), s.name);
  const credit = (targetService: string) =>
    executeElliotTool('issue_fast_action_voucher', { recipientName: 'Credit Test', email: 'credit@example.com', targetService });
  for (const name of [...ADD_ON_SERVICES.map((s) => s.name), 'Owner Dashboard']) {
    assert.equal((await credit(name)).toolResult.eligible, false, name);
  }
  assert.equal((await credit('Business Scoreboard')).toolResult.eligible, true);
});
