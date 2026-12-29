// Writes in a clone of the CRM vault, and prints marks and our own words only. Uses the CRM tool's own model, so the CRM tool reads it.
// Usage: node write.mjs <folder of the vault> <key file of the marks> <clone of Site__Tool__CRM> <job.json>
// The job is a file, so that nothing of a person is in a command. Its words are never printed, and it is not deleted.
//   { "do": "add", "name", "email"?, "org"?, "kind"?, "came_from", "type"? }   came_from: how the conversation began, one line
//   { "do": "happened", "who": "r-…", "kind", "direction", "day", "summary" }
//   { "do": "next", "who": "r-…", "stage"?, "next_step"?, "due"? }             what is not given stays; "" takes it away
import { createHmac } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync, renameSync, mkdirSync, lstatSync, rmSync } from 'node:fs';
import { join, dirname, resolve, relative } from 'node:path';
import { pathToFileURL } from 'node:url';

export const REAL_PEOPLE = false;          // true only when the licence allows it (conditions P1 to P5) and Dinis has said yes to that vault
const BY = 'cl-1.send.crm@dinis', FIELDS = { add: ['do', 'name', 'email', 'org', 'kind', 'came_from', 'type'], happened: ['do', 'who', 'kind', 'direction', 'day', 'summary'], next: ['do', 'who', 'stage', 'next_step', 'due'] };
class Say extends Error {}
const no = (words) => { throw new Say(words); }, print = (words) => process.stdout.write(words + '\n');
let done = [];
try {
  const [folder, keyFile, tool, jobFile] = process.argv.slice(2); if (!jobFile) no('Usage: node write.mjs <folder> <key file> <clone of the CRM tool> <job.json>');
  let key, job, m;
  try { key = readFileSync(keyFile); if (key.length < 32) throw 0; } catch { no('There is no key for the marks. look.mjs makes it.'); }
  try { job = JSON.parse(readFileSync(jobFile, 'utf8')); } catch { no('The job cannot be read.'); }
  if (!Object.hasOwn(FIELDS, String(job?.do))) no('The job does not say add, happened or next.');
  if (Object.keys(job).some((k) => !FIELDS[job.do].includes(k)) || Object.values(job).some((x) => typeof x !== 'string' || x.length > 2000)) no('The job has a field that I do not know, or one that is not short text.');
  try { m = await import(pathToFileURL(resolve(tool, 'crm/model/crm.mjs'))); } catch { no('The CRM tool is not in that place.'); }
  const mark = (id) => 'r-' + createHmac('sha256', key).update(String(id)).digest('hex').slice(0, 10);

  const files = {}, walk = (d) => { for (const n of readdirSync(join(folder, d))) { if (n.startsWith('.')) continue; const p = d ? `${d}/${n}` : n, s = lstatSync(join(folder, p)); if (s.isDirectory()) walk(p); else if (s.isFile() && /\.(json|eml|md)$/.test(n)) files[p] = readFileSync(join(folder, p), 'utf8'); } };
  try { walk(''); } catch { no('There is no vault in that place.'); }
  const read = () => m.readVault(files), before = m.checkCrm(read()).length, now = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
  const put = (list) => { for (const f of list) { if (relative(folder, resolve(folder, f.path)).startsWith('..')) no('A file would land outside of the vault.'); files[f.path] = f.text; done.push(f.path); } };
  let who;
  if (job.do === 'add') {
    if (!REAL_PEOPLE && job.type !== 'synthetic') no('Only made-up people, on example addresses: the licence does not allow real ones yet.');
    if (!job.name?.trim()) no('There is no name.'); if (!job.came_from?.trim()) no('It is not said how the conversation began. Without it nobody is written down.');
    const org = m.newId('o'), id = m.newId('p');                                  // by chance, and not made from the name
    put(m.companyFiles(read(), { id: org, name: job.org?.trim() || job.name, kind: job.kind || 'prospect', owner: BY, at: now }));
    const [p] = m.personFile(read(), { id, name: job.name, email: job.email ?? '', org, type: job.type ?? '', met: job.came_from, by: BY, at: now });
    p.record.held = { basis: 'legitimate interests', from: job.came_from.trim().slice(0, 300), since: now.slice(0, 10), told: null };   // told: the day on which Dinis told them
    put([{ ...p, text: JSON.stringify(p.record, null, 2) + '\n' }]); who = id;
  } else {
    const v = read(), person = v.people.find((p) => mark(p.id) === job.who), org = person?.org ?? v.orgs.find((o) => mark(o.id) === job.who)?.id; if (!org) no('Nobody here has that mark.');
    who = person?.id ?? org;
    if (job.do === 'happened') put(m.actionFile(v, { id: m.newId('a'), org, person: person?.id ?? null, kind: job.kind, direction: job.direction, at: job.day, by: BY, summary: job.summary, logged_at: now }));
    else { const l = v.leads.find((x) => x.org === org) ?? {}; put(m.leadEditFile(v, org, { stage: job.stage ?? l.stage ?? 'new', owner: l.owner ?? BY, next_step: job.next_step ?? l.next_step ?? '', next_step_due: job.due ?? l.next_step_due ?? '', at: now })); }
  }
  if (m.checkCrm(read()).length > before) no('The CRM tool would not accept this vault afterwards.');
  const old = new Map(); try {                                                    // all of it, or nothing
    for (const f of new Set(done)) { const p = join(folder, f); try { old.set(p, readFileSync(p)); } catch { old.set(p, null); } mkdirSync(dirname(p), { recursive: true }); writeFileSync(p + '.part', files[f], { mode: 0o600 }); renameSync(p + '.part', p); }
  } catch { for (const [p, b] of old) { rmSync(p + '.part', { force: true }); if (b) writeFileSync(p, b); else rmSync(p, { force: true }); } no('It could not be written. Nothing was changed.'); }
  print(`written: ${mark(who)}`);
} catch (e) { print(e instanceof Say ? e.message : 'It was not written: the CRM tool refused a field. The reason is not printed, because it can hold a name.'); process.exitCode = 1; }
