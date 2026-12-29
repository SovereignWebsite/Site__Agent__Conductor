// Reads a clone of the CRM vault and prints numbers and record marks only: no name, address, message, file name or path.
// Usage: node look.mjs <folder of the vault> <file with the key for the marks, made if it is not there>
// A mark (r-1a2b3c4d5e) is an HMAC of the id, because the ids in the vault are made from names. The key stays private.
import { createHmac, randomBytes } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync, lstatSync } from 'node:fs';
import { join } from 'node:path';

const STAGES = ['new', 'contacted', 'tried', 'sent', 'back', 'won', 'parked'], DAY = 864e5, KEEP_MONTHS = 12;
const out = [], say = (words, n) => out.push(`${words}: ${Number(n)}`);                 // every value is a number
const stop = (words) => { process.stdout.write(`${words}\n`); process.exit(1); };       // our words only, never those of an error

try {
  const [folder, keyFile] = process.argv.slice(2);
  if (!folder || !keyFile) stop('Usage: node look.mjs <folder> <key file>');
  let key;
  try { key = readFileSync(keyFile); } catch { key = randomBytes(32); writeFileSync(keyFile, key, { mode: 0o600, flag: 'wx' }); }
  if (key.length < 32) stop('The key for the marks is too short.');
  try { if (!lstatSync(folder).isDirectory()) throw 0; } catch { stop('There is no vault in that place.'); }
  const mark = (id) => 'r-' + createHmac('sha256', key).update(String(id)).digest('hex').slice(0, 10);

  let broken = 0;
  const read = (dir) => {
    let names = []; try { names = readdirSync(join(folder, dir)); } catch { return []; }
    const all = [];
    for (const n of names.filter((x) => x.endsWith('.json'))) {
      try { const p = join(folder, dir, n); if (!lstatSync(p).isFile()) throw 0; const o = JSON.parse(readFileSync(p, 'utf8')); if (!o || typeof o !== 'object' || Array.isArray(o)) throw 0; all.push(o); } catch { broken++; }
    }
    return all;
  };
  const people = read('people'), orgs = read('orgs'), leads = read('crm/leads'), actions = read('crm/actions'), drafts = read('drafts'), sent = read('sent');
  const now = Date.now(), time = (x) => { const t = Date.parse(x); return Number.isFinite(t) && t <= now ? t : 0; };

  const last = new Map(), seen = (id, t) => { if (id != null && t) last.set(String(id), Math.max(last.get(String(id)) ?? 0, t)); };
  for (const a of actions) if (a.kind !== 'note') seen(a.org, time(a.at));
  const draftOrg = new Map(drafts.map((d) => [String(d.id), d.crm?.org]));
  for (const s of sent) seen(draftOrg.get(String(s.draft_id)), time(s.sent_at));

  say('people', people.length); say('organisations', orgs.length); say('leads', leads.length); say('things that happened', actions.length);
  say('drafts not sent', drafts.filter((d) => !sent.some((s) => String(s.draft_id) === String(d.id))).length);
  for (const s of STAGES) say(`stage ${s}`, leads.filter((l) => l.stage === s).length);
  say('stage not known', leads.filter((l) => !STAGES.includes(l.stage)).length);
  say('files that cannot be read', broken);

  const open = leads.filter((l) => l.stage !== 'won' && l.stage !== 'parked');
  say('open, with no next step', open.filter((l) => !String(l.next_step ?? '').trim()).length);
  out.push('', 'due (mark, days late):');
  for (const l of open) { const t = Date.parse(l.next_step_due); if (Number.isFinite(t) && t <= now) out.push(`${mark(l.org)} ${Math.floor((now - t) / DAY)}`); }

  const edge = new Date(now); edge.setUTCMonth(edge.getUTCMonth() - KEEP_MONTHS);
  out.push('', `to forget, more than ${KEEP_MONTHS} months after the last contact (mark, days since):`);
  const undated = [];
  for (const p of people) {
    const t = last.get(String(p.org)) || time(p.added_at);                               // no contact written down: from the day it was added
    if (!t) undated.push(p); else if (t < edge.getTime()) out.push(`${mark(p.id)} ${Math.floor((now - t) / DAY)}`);
  }
  out.push('', 'with no day at all, so the 12 months cannot be counted (mark):', ...undated.map((p) => mark(p.id)));
  out.push('', 'not told yet that we keep a note (mark, days since it was made):', ...people.filter((p) => p.held && !p.held.told).map((p) => `${mark(p.id)} ${Math.max(0, Math.floor((now - (time(p.added_at) || now)) / DAY))}`));
  out.push('', 'with no legal reason written down (mark):', ...people.filter((p) => !String(p.held?.basis ?? '').trim()).map((p) => mark(p.id)));
  process.stdout.write(out.join('\n') + '\n');
} catch { stop('The vault could not be read. The reason is not printed, because it can hold a name.'); }
