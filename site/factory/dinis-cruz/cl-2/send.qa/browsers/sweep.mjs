/* sweep.mjs: opens every page of a build once, and says which of them has an error. For twins, never for the live site: node sweep.mjs <www/> [part/parts] */
import { readdirSync } from 'node:fs'; import path from 'node:path'
import { meet, go } from './people.mjs'
const www = process.argv[2], [n, of] = (process.argv[3] ?? '1/1').split('/').map(Number), all = readdirSync(www, { recursive: true }).filter(f => /(^|\/)index\.html$/.test(f) && !/^(r|api)\//.test(f)).map(f => '/' + f.replace(/index\.html$/, '')).sort().filter((_, i) => i % of === n - 1)
const { c, leave } = await meet(['anna', 'dario', 'edda', 'gil'][n - 1]), bad = new Map(); let seen = 0
const p = await c.newPage(); let at = ''; const note = t => bad.set(`${at}\t${t.replace(/https:\/\/send\.sgit\.ai|\/r\/[0-9a-f]{10}/g, '').replace(/\?via=\S+/, '').slice(0, 170)}`, 1)
p.on('pageerror', e => note('error ' + e)); p.on('console', m => m.type() === 'error' && note(m.text())); p.on('response', r => r.status() >= 400 && note(`${r.status()} ${new URL(r.url()).pathname}`))
for (at of all) { await go(p, at).catch(e => note('does not open ' + e.message.split('\n')[0])); await p.waitForTimeout(350); seen++; if (!(await p.innerText('body').catch(() => '')).trim()) note('an empty page'); if (await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1).catch(() => false)) note('scrolls sideways') }
await p.close(); await leave(); console.log([...bad.keys()].sort().join('\n')); console.error(`${seen} pages`)
