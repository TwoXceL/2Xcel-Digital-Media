// Checks the website from outside. Exits with 1 when something is down, which makes GitHub email the owner.
// Run by hand: node scripts/site-health.mjs https://2xcel.net
const site = (process.argv[2] || 'https://2xcel.net').replace(/\/$/, '');
const tries = Number(process.env.HEALTH_TRIES || 3);
const waitMs = Number(process.env.HEALTH_WAIT_MS || 70_000); // longer than the minute the server reuses its answer
const NAMES = { leadStorage: 'Lead storage', elliot: "Elliot's AI connection", calendar: 'Google Calendar', paypal: 'PayPal' };

const get = (path) => fetch(site + path, { signal: AbortSignal.timeout(20_000), headers: { 'user-agent': 'site-health-check' } });

async function findProblems() {
  const problems = [];
  try {
    const res = await get('/');
    if (!res.ok || !(await res.text()).includes('id="root"')) problems.push(`Homepage is not loading properly (code ${res.status})`);
  } catch (err) {
    return [`The website is not answering (${err.cause?.code || err.message})`];
  }
  try {
    const { checks } = await (await get('/api/health/full')).json();
    for (const name of Object.keys(NAMES)) if (checks[name] !== true) problems.push(`${NAMES[name]} is not working`);
  } catch {
    problems.push('The server health check is not answering');
  }
  return problems;
}

let problems = [];
for (let i = 1; i <= tries; i++) {
  problems = await findProblems();
  if (!problems.length) break;
  console.log(`Try ${i} of ${tries}: ${problems.join('; ')}`);
  if (i < tries) await new Promise((r) => setTimeout(r, waitMs));
}
for (const p of problems) console.log(process.env.GITHUB_ACTIONS ? `::error title=${site}::${p}` : `DOWN: ${p}`);
if (!problems.length) console.log(`All good: ${site}`);
process.exitCode = problems.length ? 1 : 0;
