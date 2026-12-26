/* A trial. A drawing made of letters and numbers, that says itself how it is read.
 * A band of marks, always at the same place, holds the FORMULA: version, kind (1: signs), and the signs, "12J". Every reader knows the band and the shapes of the signs, and works out where the marks are.
 * It is data and never code: a list of signs that we know, eight at most, and the checksum of the band has to fit. */
import { arc, rowsOf, howMany } from './marks.mjs'
import { pack, blocksFor } from './coded.mjs'
const TOP = 480, FOOT = 1530, TAU = 2 * Math.PI, OUT = 225, IN = 65, END = .7, NECK = 1372
const bar = (x, y, z, w) => [x, y, x + (z - x) / 3, y + (w - y) / 3, z - (z - x) / 3, w - (w - y) / 3, z, w]
const ring = (x, y, r, from, to, n) => arc(t => [x + r * Math.cos(t), y + r * Math.sin(t)], from, to, n)
/** Each sign: how wide it is, and its patches from its left side. Three for the trial; the whole alphabet is the work of a designer. */
export const SIGNS = {
    1: { w: 268, at: x => [[bar(x, 660, x + 108, TOP), bar(x, 836, x + 108, 656)], [bar(x + 108, TOP, x + 108, FOOT), bar(x + 268, TOP, x + 268, FOOT)]] },
    2: { w: 452, at: x => { const cx = x + 225, cy = TOP + OUT, p = r => [cx + r * Math.cos(END), cy + r * Math.sin(END)].map(Math.round), o = p(OUT), i = p(IN)
        return [[ring(cx, cy, OUT, Math.PI * .97, TAU + END, 4), ring(cx, cy, IN, Math.PI * .97, TAU + END, 4)], [[...o, o[0] - 88, o[1] + 105, x + 246, 1210, x + 220, NECK], [...i, i[0] - 70, i[1] + 84, x + 30, 1120, x, NECK]], [bar(x, NECK, x + 452, NECK), bar(x, FOOT, x + 452, FOOT)]] } },
    J: { w: 450, at: x => { const cx = x + 225, cy = FOOT - OUT; return [[bar(x + 120, TOP, x + 290, TOP), bar(x + 120, TOP + 150, x + 290, TOP + 150)], [bar(x + 450, TOP, x + 450, cy), bar(x + 290, TOP, x + 290, cy)], [ring(cx, cy, OUT, 0, Math.PI * .97, 3), ring(cx, cy, IN, 0, Math.PI * .97, 3)]] } },
}
const GAP = 71
export function patchesOf(signs) { const all = [...signs].map(s => SIGNS[s]); if (!all.length || all.length > 8 || all.some(s => !s)) throw Error('unknown sign'); let x = Math.round(784 - (all.reduce((n, s) => n + s.w, 0) + GAP * (all.length - 1)) / 2); return all.flatMap(s => { const p = s.at(x); x += s.w + GAP; return p }) }
const BY = globalThis.BY ?? 346
export const BAND = { id: 'formula', name: 'Formula', patches: [[bar(200, BY, 1400, BY), bar(200, BY + 68, 1400, BY + 68)]] }
const SIZES = [32, 28.5, 25.5, 23, 20.5, 18.5, 16.7, 15.1, 13.7, 12.5, 11.4, 10.5, 9.7, 8.8, 8.1]
export const formula = signs => Uint8Array.of(1, 1, ...[...signs].map(c => c.charCodeAt(0)))
export const readFormula = b => { if (b.length < 3 || b.length > 10 || b[0] !== 1 || b[1] !== 1) return null; const s = String.fromCharCode(...b.subarray(2)); try { return { id: `signs ${s}`, name: s, signs: s, patches: patchesOf(s) } } catch { return null } }
export function drawBand({ path, colours }, bytes) {
    for (const size of SIZES) { const rows = rowsOf(BAND.patches, size), coded = howMany(rows) >> 2; if (coded < 71 || blocksFor(coded).room - 6 < bytes.length) continue
        const data = pack(bytes, coded), g = .055; let i = 0; path([[190, BY - 10], [1410, BY - 10], [1410, BY + 78], [190, BY + 78]], colours[0])
        for (const { n, at } of rows) for (let j = 0; j < n; j++, i++) { const v = i >> 2 < coded ? data[i >> 2] >> (6 - 2 * (i % 4)) & 3 : i & 3; if (v) path([[g, g], [1 - g, g], [1 - g, 1 - g], [g, 1 - g]].map(([a, s]) => at(j + a, s)), colours[v]) }
        return size }
    throw Error('no room')
}

/** Kind 2, an AREA: a grid of 32 x 24 cells of 44, and one bit for each: is there data in it? 96 bytes, whatever the shape is. Each run of cells in a line is a patch, read from left to right and from the top down. */
export const GRID = { cols: 32, rows: 24, cell: 44, x: 96, y: 478 }
export const area = on => { const b = new Uint8Array(2 + 96); b[0] = 1; b[1] = 2; on.forEach((v, i) => { if (v) b[2 + (i >> 3)] |= 128 >> (i & 7) }); return b }
export function patchesOfArea(b) { const { cols, rows, cell, x, y } = GRID, on = (c, r) => c < cols && b[2 + ((r * cols + c) >> 3)] >> (7 - ((r * cols + c) & 7)) & 1, out = []
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (on(c, r)) { const from = c; while (on(c + 1, r)) c++; const [l, t, m] = [x + from * cell, y + r * cell, x + (c + 1) * cell]; out.push([bar(l, t, m, t), bar(l, t + cell, m, t + cell)]) }
    return out }
export const readAny = b => b.length === 98 && b[0] === 1 && b[1] === 2 ? { id: `area ${b.join()}`, name: 'area', signs: 'an area', patches: patchesOfArea(b) } : readFormula(b)
