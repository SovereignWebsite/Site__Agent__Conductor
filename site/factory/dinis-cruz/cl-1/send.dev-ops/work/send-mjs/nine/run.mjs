/* run.mjs: which of the nine cells pass today, for each kind. It ends with 0 only when each cell that has a maker and an opener passes; what is missing is shown as missing.
 *   node run.mjs SITE NINE.MJS [GOREAD [GOMAKE DRAWINGS.JSON [strip]]] */
import path from 'node:path'; import { pathToFileURL } from 'node:url'; import { adapters, KINDS } from './adapters.mjs'
const [site, nineFile, goread, gomake, drawings] = process.argv.slice(2, 7).map(f => path.resolve(f)), form = process.argv[7] ?? 'drawing', { nine } = await import(pathToFileURL(nineFile).href), { routes, close } = await adapters({ site, goread, gomake, drawings, form }), names = ['page', 'program', 'description']; let bad = 0
const TEXTS = { short: 'Blue canoe. Maré alta. é🙂', lines: 'Blue canoe,\n\n  two lines and "quotes" \\ <b>x</b>\tand a tab.' }
for (const kind of KINDS) for (const [what, text] of Object.entries(TEXTS)) {
    const r = routes(kind), rows = await nine(new Uint8Array(new TextEncoder().encode(text)), names.map(n => r[n]), { timeout: 90000 })
    console.log(`\n${kind}, ${what}\nmade by \\ opened by | ${names.join(' | ')}`); rows.forEach((row, i) => { console.log([names[i], ...row].join(' | ')); bad += row.filter(c => c !== 'pass' && !c.startsWith('missing')).length })
}
await close(); console.log(bad ? `\n${bad} cells did not pass` : '\nEach cell that has a maker and an opener passes'); process.exit(bad ? 1 : 0)
