import fs from 'fs';
import { dataPath } from './dataPath';
import { pingMacroCalendar } from './macro';

export type HealthReport = { ok: boolean; checkedAt: string; checks: Record<string, boolean> };

const CHECK_TIMEOUT_MS = 10_000;
const REUSE_MS = 60_000;

/** Runs every check at once. A check fails by throwing or by taking too long. Reasons go to the server log, never to visitors. */
export async function runChecks(checks: Record<string, () => unknown>, timeoutMs = CHECK_TIMEOUT_MS): Promise<HealthReport> {
  const results = await Promise.all(
    Object.entries(checks).map(async ([name, check]) => {
      let timer: NodeJS.Timeout | undefined;
      try {
        await Promise.race([
          (async () => check())(),
          new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('timed out')), timeoutMs); }),
        ]);
        return [name, true] as const;
      } catch (err: any) {
        console.error(`[Health] ${name} failed:`, err?.message || err);
        return [name, false] as const;
      } finally {
        clearTimeout(timer);
      }
    })
  );
  return { ok: results.every(([, ok]) => ok), checkedAt: new Date().toISOString(), checks: Object.fromEntries(results) };
}

function checkLeadStorage() {
  const file = dataPath('data', 'compai_crm_store.json');
  if (!fs.existsSync(file)) {
    // Created with the first lead, so only the folder has to be writable.
    fs.mkdirSync(dataPath('data'), { recursive: true });
    fs.accessSync(dataPath('data'), fs.constants.W_OK);
    return;
  }
  fs.accessSync(file, fs.constants.W_OK);
  JSON.parse(fs.readFileSync(file, 'utf8'));
}

async function checkElliot() {
  if (!process.env.GEMINI_API_KEY) throw new Error('GEMINI_API_KEY is not set');
  const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=1', {
    headers: { 'x-goog-api-key': process.env.GEMINI_API_KEY },
  });
  if (!res.ok) throw new Error(`Gemini answered ${res.status}`);
}

let last: { at: number; report: Promise<HealthReport> } | null = null;

/** Shared for a minute, so nobody can use the public address to flood PayPal, Google or Macro. */
export function getHealth(checkPayPal: () => Promise<unknown>): Promise<HealthReport> {
  if (!last || Date.now() - last.at > REUSE_MS) {
    last = {
      at: Date.now(),
      report: runChecks({ leadStorage: checkLeadStorage, elliot: checkElliot, calendar: pingMacroCalendar, paypal: checkPayPal }),
    };
  }
  return last.report;
}
