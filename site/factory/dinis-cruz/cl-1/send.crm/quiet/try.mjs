// Made-up vault where every value and every file name holds a word that must never come out. Usage: node try.mjs
import { mkdtempSync, mkdirSync, writeFileSync, symlinkSync, statSync, rmSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const W = 'zanzibar', T = mkdtempSync(join(tmpdir(), 'quiet-')), V = join(T, 'v'), K = join(T, 'k'); let bad = 0;
const ok = (n, v) => { if (!v) bad++; console.log(v ? 'ok   ' : 'WRONG', n); }, ago = (d) => new Date(Date.now() - d * 864e5).toISOString();
const put = (p, o) => writeFileSync(join(V, p), typeof o === 'string' ? o : JSON.stringify(o));
const run = (...a) => { const r = spawnSync(process.execPath, [new URL('look.mjs', import.meta.url).pathname, ...a], { encoding: 'utf8' }); return { all: r.stdout + r.stderr, code: r.status }; };
for (const d of ['people', 'orgs', 'crm/leads', 'crm/actions', 'drafts', 'sent']) mkdirSync(join(V, d), { recursive: true });
const person = (n, added, x = {}) => put(`people/${W}-${n}.json`, { id: `${W}-${n}`, name: W, emails: [`${W}@example.com`], org: `${W}-o${n}`, added_at: added, email_basis: { text: `${W} wrote to us` }, ...x });
person(1, ago(500)); person(2, ago(500)); person(3, ago(5), { email_basis: null }); person(4, W); person(5, ago(364)); person(6, ago(500));
put(`orgs/${W}.json`, { id: W, name: W });
put('crm/leads/1.json', { org: `${W}-o1`, stage: 'tried', next_step: `call ${W}`, next_step_due: ago(3).slice(0, 10) });
put('crm/leads/2.json', { org: `${W}-o2`, stage: W, next_step: '' }); put('crm/leads/3.json', { org: `${W}-o3`, stage: 'won', next_step_due: ago(9).slice(0, 10) });
put('crm/actions/1.json', { org: `${W}-o1`, kind: 'email', at: ago(10), summary: W }); put('crm/actions/2.json', { org: `${W}-o6`, kind: 'note', at: ago(1), summary: W });
put(`drafts/${W}.json`, { id: W, text: W, to: [`${W}@example.com`], crm: { org: `${W}-o9` } });
put(`people/broken-${W}.json`, `{"name": "${W}`); put('people/list.json', `["${W}"]`); symlinkSync(`/nowhere/${W}`, join(V, 'people/link.json'));
const a = run(V, K), rows = (h) => a.all.split(h)[1].split('\n\n')[0].split('\n').slice(1).filter(Boolean);
ok('no word of the vault comes out', !a.all.toLowerCase().includes(W) && a.code === 0);
ok('only our words, numbers and marks', a.all.split('\n').every((l) => !l || /^[a-z0-9 ,()]+: ?\d*$/.test(l) || /^(r-[0-9a-f]{10})( \d+)?$/.test(l)));
ok('people 6, broken 3', /people: 6\n/.test(a.all) && /cannot be read: 3\n/.test(a.all)); ok('one unknown stage', /stage not known: 1\n/.test(a.all));
ok('one is due, 3 days late', rows('due (mark, days late):').length === 1 && / 3$/.test(rows('due (mark, days late):')[0]));
ok('two to forget: a contact 10 days ago saves one, a note of ours does not', rows('to forget').length === 2);
ok('one with no day', rows('with no day at all').length === 1); ok('one with no reason', rows('with no reason').length === 1);
ok('the same marks again', run(V, K).all === a.all); ok('other marks with another key', run(V, K + '2').all !== a.all);
ok('the key is private', (statSync(K).mode & 0o77) === 0);
for (const [n, x] of [['a folder that is not there', [join(T, W), K]], ['a file in its place', [K, K]], ['no key file possible', [V, join(T, W, W)]], ['nothing given', []]]) { const r = run(...x); ok(n + ': stops, and says no name', r.code === 1 && !r.all.includes(W)); }
rmSync(T, { recursive: true }); console.log(bad ? `${bad} wrong` : 'all right'); process.exit(bad ? 1 : 0);
