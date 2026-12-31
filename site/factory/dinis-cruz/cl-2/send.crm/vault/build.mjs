// The first files of the private CRM vault of cl-2.send.crm: MADE-UP PEOPLE ONLY. No network, no key, no token: it fills an empty folder.
// Usage: node build.mjs <clone of SovereignWebsite/Site__Tool__CRM> <new folder> [day, for example 2027-01-02]
// The ids are made by chance, never from a name. Each person is there to try one rule; the rule stands beside the person.
import { pathToFileURL } from 'node:url';
import { join, dirname, resolve } from 'node:path';
import { mkdirSync, writeFileSync, existsSync, readdirSync } from 'node:fs';

const [tool, folder, day] = process.argv.slice(2);
if (!folder) { console.log('Usage: node build.mjs <clone of Site__Tool__CRM> <new folder> [day]'); process.exit(1); }
if (existsSync(folder) && readdirSync(folder).some((n) => n !== '.sg_vault')) { console.log('That folder is not empty.'); process.exit(1); }
const m = await import(pathToFileURL(resolve(tool, 'crm/model/crm.mjs')));
const NOW = day ? Date.parse(day + 'T09:00:00Z') : Date.now(), BY = 'cl-2.send.crm@dinis', OWNER = 'Dinis';
const at = (days) => new Date(NOW + days * m.DAY).toISOString().replace(/\.\d+Z$/, 'Z'), on = (days) => at(days).slice(0, 10);

const files = Object.fromEntries(m.newVaultFiles({ owner: OWNER, at: at(0), name: 'Send: who we talk to (made-up people)', access: 'people-and-agents' }).map((f) => [f.path, f.text]));
files['manifest.json'] = JSON.stringify({ ...JSON.parse(files['manifest.json']), synthetic: true, created_by: BY,
  about: 'Every person here is made up. No real person goes into this vault.',
  sections: ['today', 'outbox', 'board', 'follow-ups', 'contacts'].map((id) => ({ id })) }, null, 2) + '\n';
// "new", "won" and "parked" have a meaning in the tool, so those ids stay.
files['crm/stages.json'] = JSON.stringify({ schema: 'crm.stages/1', stages: [['new', 'Heard of it'], ['contacted', 'Talking with us'], ['tried', 'Tried it once'], ['sent', 'Sent to somebody'], ['back', 'Came back in two weeks'], ['won', 'Uses it every week'], ['parked', 'Not now']].map(([id, name]) => ({ id, name })) }, null, 2) + '\n';
const put = (l) => { for (const f of [l].flat()) files[f.path] = f.text; }, v = () => m.readVault(files);

const groups = { logins: 'People who hand over logins', agents: 'People who work with AI agents', msps: 'Companies that look after the IT of others' };
for (const [id, title] of Object.entries(groups)) put(m.initiativeFile(v(), { id, title, owner: OWNER, at: at(0) }));

// since, log and due are in days from today. told: the day on which Dinis told them that we keep a note, or null.
const people = [
  { rule: 'their word is the last one: they wait for us, and the answer is a draft', name: 'Filipa Example', mail: 'filipa@studio.example.com', group: 'logins', from: 'Answered a post', since: -16, told: -14, stage: 'tried', next: 'Answer: how to stop a file that was sent', due: 0,
    log: [[-15, 'message', 'none', 'Opened a made-up secret on a phone'], [-1, 'email', 'in', 'Asks: can I stop a file after I sent it?']],
    draft: ['Stopping a file that you sent', 'Hello Filipa,\n\nYes, if it went as a link through our server: open the page "What you sent" in the browser that sent it, and stop it there. What somebody has saved already stays with them. A file inside a picture cannot be taken back.\n\nDinis'] },
  { rule: 'the next step is late', name: 'Gustavo Example', org: 'Example Harbour IT', kind: 'partner', mail: 'gustavo@harbour.example.com', group: 'msps', from: 'Introduced by Filipa Example', since: -20, told: -19, stage: 'contacted', next: 'Ask for 20 minutes: what do your customers ask you for?', due: -3,
    log: [[-19, 'email', 'out', 'Sent the page for companies that look after others']] },
  { rule: 'all is well: nothing to do today', name: 'Helena Example', mail: 'helena@agents.example.org', group: 'agents', from: 'Wrote to us', since: -30, told: -29, stage: 'back', next: 'Ask what made the second time easy', due: 6,
    log: [[-25, 'message', 'in', 'Two agents exchanged a file'], [-8, 'message', 'in', 'Did it again with a new project'], [-7, 'message', 'out', 'Said thank you, asked nothing']] },
  { rule: 'open, and with no next step', name: 'Igor Example', mail: 'igor@web.example.net', group: 'logins', from: 'Tried the trial page', since: -27, told: -26, stage: 'tried', next: '', due: null,
    log: [[-24, 'message', 'in', 'It works, and I would like folders'], [-23, 'message', 'out', 'Told where the list of wishes is']] },
  { rule: 'not told yet that we keep a note', name: 'Joana Example', mail: 'joana@clinic.example.org', group: 'logins', from: 'Asked a question after a talk', since: -2, told: null, stage: 'new', next: 'Tell them that we keep a note, and send the first page', due: 1, log: [[-2, 'meeting', 'in', 'Asked how a password gets to a patient']] },
  { rule: 'more than 12 months without a word: to forget', name: 'Kofi Example', mail: 'kofi@print.example.com', group: 'logins', from: 'Answered a letter', since: -430, told: -429, stage: 'parked', next: '', due: null, log: [[-420, 'email', 'out', 'Sent the page on passwords'], [-400, 'email', 'in', 'Not now, thank you']] },
  { rule: 'uses it: we ask for nothing', name: 'Lara Example', org: 'Lara Example Translations', kind: 'customer', mail: 'lara@words.example.net', group: 'logins', from: 'Came back by themself', since: -60, told: -58, stage: 'won', next: '', due: null, log: [[-50, 'email', 'in', 'Sends the finished work with it every week'], [-49, 'email', 'out', 'Said thank you']] },
  { rule: 'no address: only a chat', name: 'Miguel Example', mail: '', group: 'agents', from: 'Wrote in a public forum', since: -9, told: -9, stage: 'sent', next: 'Ask if the other person could open it', due: 3, log: [[-9, 'message', 'in', 'Sent a picture to a friend'], [-8, 'message', 'out', 'Asked which chat it was']] },
];
for (const p of people) {
  const org = m.newId('o'), id = m.newId('p');
  put(m.companyFiles(v(), { id: org, name: p.org ?? p.name, kind: p.kind ?? 'prospect', owner: BY, at: at(p.since), stage: p.stage }));
  const [f] = m.personFile(v(), { id, name: p.name, email: p.mail, org, met: p.from, type: 'synthetic', by: BY, at: at(p.since) });
  f.record.held = { basis: 'legitimate interests', from: p.from, since: on(p.since), told: p.told == null ? null : on(p.told) };
  put({ ...f, text: JSON.stringify(f.record, null, 2) + '\n' });
  put(m.leadEditFile(v(), org, { stage: p.stage, owner: BY, next_step: p.next, next_step_due: p.due == null ? '' : on(p.due), at: at(0) }));
  put(m.leadInitiativesFile(v(), org, { add: [p.group], at: at(0) }));
  for (const [d, kind, direction, summary] of p.log) put(m.actionFile(v(), { id: m.newId('a'), org, person: id, kind, direction, at: on(d), by: BY, summary, logged_at: at(0) }));
  if (p.draft) put(m.basisFile(v(), { person: id, text: 'Wrote to us and asked a question', by: BY, at: at(0) }));
  if (p.draft) put(m.outboxDraftFile(v(), { id: m.newId('d'), org, person: id, subject: p.draft[0], text: p.draft[1], created_at: at(0), created_by: BY }));
}
const wrong = m.checkCrm(v()), text = Object.values(files).join('\n');
const outside = [...text.matchAll(/[\w.+-]+@([\w-]+(?:\.[\w-]+)+)/g)].filter((x) => !/(^|\.)example\.(com|net|org)$/.test(x[1]));
if (wrong.length || outside.length || v().people.some((p) => p.type !== 'synthetic')) { console.log('Not written.', wrong, outside.map((x) => x[0])); process.exit(1); }
for (const [path, t] of Object.entries(files)) { const p = join(folder, path); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, t, { mode: 0o600 }); }
console.log(`${Object.keys(files).length} files, ${people.length} made-up people, the CRM tool finds nothing wrong`);
