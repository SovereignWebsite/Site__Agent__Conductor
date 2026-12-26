// The first files of the vault that Dinis and cl-1.send.crm share. Made-up people only: names "Example", reserved addresses.
// Usage: node build-shared.mjs <clone of SovereignWebsite/Site__Tool__CRM> <../drafts/index.html> <empty vault folder>
import { pathToFileURL } from 'node:url';
import { resolve, join, dirname } from 'node:path';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const [clone, draftsPage, dst] = process.argv.slice(2);
const m = await import(pathToFileURL(resolve(clone, 'crm/model/crm.mjs')));
const AT = new Date().toISOString().replace(/\.\d+Z$/, 'Z'), ME = 'cl-1.send.crm', OWNER = 'Dinis';
const files = Object.fromEntries(m.newVaultFiles({ owner: OWNER, at: AT, name: 'Send outreach: a trial (made-up people)', access: 'people-and-agents' }).map((f) => [f.path, f.text]));
files['manifest.json'] = JSON.stringify({ ...JSON.parse(files['manifest.json']), synthetic: true, created_by: ME,
  about: 'Dinis and the CRM agent of Send try the way of working here. Every person is made up. No real person goes into this vault.',
  sections: ['today', 'decisions', 'outbox', 'board', 'follow-ups', 'contacts'].map((id) => ({ id })) }, null, 2) + '\n';
files['crm/stages.json'] = JSON.stringify({ schema: 'crm.stages/1', stages: [['new', 'Heard of it'], ['contacted', 'Talking with us'], ['tried', 'Tried it once'], ['sent', 'Sent to somebody'], ['back', 'Came back in two weeks'], ['won', 'Uses it every week'], ['parked', 'Not now']].map(([id, name]) => ({ id, name })) }, null, 2) + '\n';
const put = (l) => { for (const f of [l].flat()) files[f.path] = f.text; }, v = () => m.readVault(files);
put(m.initiativeFile(v(), { id: 'march', title: 'Bought credits in March', owner: OWNER, at: AT }));
put(m.initiativeFile(v(), { id: 'logins', title: 'People who hand over logins', owner: OWNER, at: AT }));
const un = (s) => s.replace(/<[^>]+>/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const drafts = [...readFileSync(draftsPage, 'utf8').matchAll(/<blockquote><p class="sub">(.*?)<\/p>(.*?)<\/blockquote>/gs)].map((x) => ({ subject: un(x[1]), text: [...x[2].matchAll(/<p>(.*?)<\/p>/gs)].map((p) => un(p[1])).join('\n\n') }));
const who = [['ana', 'march', 'back'], ['bruno', 'march', 'tried'], ['carla', 'march', 'tried'], ['diogo', 'logins', 'new'], ['eva', 'logins', 'contacted']];
if (drafts.length !== who.length) throw new Error('drafts and people do not match');
who.forEach(([id, group, stage], i) => {
  const name = id[0].toUpperCase() + id.slice(1) + ' Example';
  put(m.companyFiles(v(), { id: `o-${id}`, name: `${name} (made up)`, kind: 'prospect', owner: OWNER, at: AT, stage, next_step: 'Read the draft in the Outbox' }));
  put(m.personFile(v(), { id: `p-${id}`, name, email: `${id}@${group}.example.com`, org: `o-${id}`, met: group === 'march' ? 'Bought credits in March (made up)' : 'Builds sites for clients (made up)', type: 'synthetic', by: ME, at: AT }));
  put(m.leadInitiativesFile(v(), `o-${id}`, { add: [group], at: AT }));
  put(m.basisFile(v(), { person: `p-${id}`, text: group === 'march' ? 'Is a customer since March (made up)' : 'Knows Dinis (made up)', by: ME, at: AT }));
  if (id === 'eva') put(m.actionFile(v(), { id: 'a-eva-1', org: 'o-eva', person: 'p-eva', kind: 'email', direction: 'in', at: AT.slice(0, 10), by: ME, summary: 'We text the password, and hope that it gets deleted (made up)', logged_at: AT, simulated: false }));
  put(m.outboxDraftFile(v(), { id: `d-${id}`, org: `o-${id}`, person: `p-${id}`, subject: drafts[i].subject, text: drafts[i].text, created_at: AT, created_by: ME }));
});
const dec = (id, d) => { files[`crm/decisions/${id}.json`] = JSON.stringify({ schema: 'crm.decision/1', id, ...d, asked_by: ME, asked_at: AT }, null, 2) + '\n'; };
dec('who-sends', { title: 'Who sends the mails', question: 'Does your rule of 15 December stay: only you send, and the CRM makes drafts at most?', options: [{ id: 'stays', label: 'Yes, only I send' }, { id: 'press', label: 'The CRM may send, when I press the button' }, { id: 'later', label: 'Ask me after the first ten' }], recommendation: 'stays', why: 'Ten mails by hand cost little, and we learn what the tool needs.' });
dec('whom-first', { title: 'Whom we write to first', question: 'Who are the first ten?', options: [{ id: 'march', label: 'Five who bought in March, then see' }, { id: 'mix', label: 'Five from March, five who hand over logins' }, { id: 'msps', label: 'Talks with MSPs first' }], recommendation: 'march', why: 'They paid once, and we do not know if they came back.' });
files['README.md'] = '# Send outreach: a trial\n\nDinis and cl-1.send.crm work here together, to try the way before any real person is in it. Every person is made up.\n\n**Please add no real person here.** The real records get a vault of their own, after the licence and the rule for forgetting somebody.\n\nIn the CRM: Outbox has five drafts, Decisions has two questions.\n';
const errors = m.checkCrm(v());
if (errors.length) throw new Error(errors.join('; '));
for (const [p, t] of Object.entries(files)) { mkdirSync(dirname(join(dst, p)), { recursive: true }); writeFileSync(join(dst, p), t); }
console.log(`${Object.keys(files).length} files, 0 errors, ${v().outbox.length} drafts, ${v().decisions.length} decisions`);
