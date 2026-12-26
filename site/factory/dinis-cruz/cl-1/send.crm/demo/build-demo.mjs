// Made-up people only. Builds a small Send CRM in memory with the CRM tool's own model, and prints what its pages would say.
// Usage: node build-demo.mjs <clone of SovereignWebsite/Site__Tool__CRM> [out.json]
// out.json is a bundle for the tool's demo mode (site/app/demo/twin.json in a local copy). No network, no vault.
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { writeFileSync } from 'node:fs';

const [clone, out] = process.argv.slice(2);
const m = await import(pathToFileURL(resolve(clone, 'crm/model/crm.mjs')));
const AT = '2026-12-26T09:00:00Z', now = Date.parse(AT), BY = 'Owner A';

// The tool counts "won" and "parked" as closed, and starts at "new", so those three ids stay and only their names change.
const stages = [
  { id: 'new', name: 'Heard of it' }, { id: 'contacted', name: 'Talking with us' }, { id: 'tried', name: 'Tried it once' },
  { id: 'sent', name: 'Sent to somebody' }, { id: 'back', name: 'Came back in two weeks' },
  { id: 'won', name: 'Uses it every week' }, { id: 'parked', name: 'Not now' },
];
const files = Object.fromEntries(m.newVaultFiles({ owner: BY, at: AT, name: 'Send (made up)' }).map((f) => [f.path, f.text]));
files['manifest.json'] = JSON.stringify({ ...JSON.parse(files['manifest.json']), synthetic: true, generated_at: AT }, null, 2) + '\n';
files['crm/stages.json'] = JSON.stringify({ schema: 'crm.stages/1', stages }, null, 2) + '\n';
const put = (list) => { for (const f of list) files[f.path] = f.text; };
const v = () => m.readVault(files);

const groups = { logins: 'People who hand over logins', agents: 'People who work with AI agents', msps: 'MSPs' };
for (const [id, title] of Object.entries(groups)) put(m.initiativeFile(v(), { id, title, owner: BY, at: AT }));

const people = [
  { id: 'ana', org: 'Ana Example (demo)', kind: 'prospect', name: 'Ana Example', mail: 'ana@studio.example.com', met: 'Answered a post, 15 Dec', group: 'logins',
    stage: 'tried', next: 'Tell Ana how to stop a file that was sent', due: '2026-12-26',
    log: [['2026-12-16', 'message', 'none', 'Opened a made-up secret on a phone'], ['2026-12-24', 'email', 'in', 'Asks: can I stop a file after I sent it?']] },
  { id: 'bruno', org: 'Example Harbour IT (demo)', kind: 'partner', name: 'Bruno Example', mail: 'bruno@harbour.example.com', met: 'Introduced by Ana Example, 10 Dec', group: 'msps',
    stage: 'contacted', next: 'Ask for 20 minutes: what do your customers ask you for?', due: '2026-12-29',
    log: [['2026-12-15', 'email', 'out', 'Sent the page for MSPs']] },
  { id: 'carla', org: 'Carla Example (demo)', kind: 'prospect', name: 'Carla Example', mail: 'carla@agents.example.org', met: 'Wrote to us, 1 Dec', group: 'agents',
    stage: 'back', next: 'Ask what made the second time easy', due: '2027-01-02',
    log: [['2026-12-08', 'message', 'in', 'Two agents exchanged a file'], ['2026-12-19', 'message', 'in', 'Did it again with a new project'], ['2026-12-20', 'message', 'out', 'Thanked, asked nothing']] },
  { id: 'diogo', org: 'Diogo Example (demo)', kind: 'prospect', name: 'Diogo Example', mail: 'diogo@web.example.net', met: 'Tried the trial page, 2 Dec', group: 'logins',
    stage: 'tried', next: '', due: '', log: [['2026-12-05', 'message', 'in', 'Works, and I would like folders']] },
];
for (const p of people) {
  put(m.companyFiles(v(), { id: `o-${p.id}`, name: p.org, kind: p.kind, owner: BY, at: '2026-12-05T09:00:00Z', stage: p.stage }));
  put(m.personFile(v(), { id: `p-${p.id}`, name: p.name, email: p.mail, org: `o-${p.id}`, met: p.met, type: 'synthetic', by: BY, at: '2026-12-05T09:00:00Z' }));
  put(m.leadEditFile(v(), `o-${p.id}`, { stage: p.stage, owner: BY, next_step: p.next, next_step_due: p.due, at: '2026-12-05T09:00:00Z' }));
  put([m.leadInitiativesFile(v(), `o-${p.id}`, { add: [p.group], at: '2026-12-05T09:00:00Z' })].flat());
  p.log.forEach(([at, kind, direction, summary], i) => put(m.actionFile(v(), { id: `a-${p.id}-${i}`, org: `o-${p.id}`, person: `p-${p.id}`, kind, direction, at, by: BY, summary, logged_at: AT })));
}
const errors = m.checkCrm(v());
const day = m.theDay(v(), now), dash = m.dashboard(v(), now, { me: BY });
// The one list the tool does not have: the last word is theirs, so they wait for us.
const waitsForUs = v().orgs.filter((o) => m.timeline(v(), o.id).find((e) => e.direction !== 'none')?.direction === 'in').map((o) => o.name);
console.log(JSON.stringify({
  errors,
  today: day.cards.map((c) => `${c.name}: ${c.reasons.map((r) => `${r.why} (${r.detail})`).join(', ')}`),
  quiet_14_days: dash.stale.map((r) => `${r.name}: ${r.days} days`),
  steps: day.stages.map((s) => `${s.name}: ${s.count}`),
  waits_for_us_worked_out_here: waitsForUs,
}, null, 2));
if (out) writeFileSync(out, JSON.stringify({ schema: 'crm.demo/1', synthetic: true, files }));
