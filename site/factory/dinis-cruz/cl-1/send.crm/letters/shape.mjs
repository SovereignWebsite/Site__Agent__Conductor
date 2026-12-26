/* shape.mjs: a trial. A card of any shape that says itself where its marks are (Issues__Send 555).
 * A grid of 64 x 48 cells lies over the picture. The band, at a fixed place, holds which cells have data. The reader needs no alphabet, no font and no SVG: it gets cells, and a checksum over them.
 * The way to write the cells: each line is compared with the line above, and only the lengths of the runs of "the same" and "changed" are kept, in Elias gamma. Letters need 100 to 250 bytes in place of 384. */
const AT = 'https://send.sgit.ai/assets/secret/drawn/';
const [{ rowsOf, howMany }, { pack, blocksFor }] = await Promise.all([import(AT + 'marks.mjs'), import(AT + 'coded.mjs')]);
export const GRID = { cols: 64, rows: 48, cell: 22, x: 96, y: 480 }, KIND = 3, MOST = 330;
/** Measured on 26 December 2026: 58 shapes, 48 of them 1 to 4 lines of letters, and 10 logos and figures. The most patches in one that fits the band were 231, and the limit is 384. 100 cells are the least with room for a short message (147 bytes, and a sealed message needs about 75 more than its letters). */
export const PATCHES = 384, FEWEST = 100;
const COUNT = GRID.cols * GRID.rows, bar = (x, y, z) => [x, y, x + (z - x) / 3, y, z - (z - x) / 3, y, z, y];

const tooSmall = () => Object.assign(new Error('These letters are too small or too thin to hold a message. Take larger or fatter letters, or fewer of them.'), { code: 'ESMALL' });
const tooFine = () => Object.assign(new Error('This shape has too many small details for a card. Take fewer or larger letters, or a simpler shape.'), { code: 'ESHAPE' });
/** The bytes for the band. An area that needs more than MOST bytes is refused here, with words for a person. */
export function writeArea(on) {
  const bits = []; let same = 0, run = 0;
  const gamma = (n) => { const b = n.toString(2); bits.push(...Array(b.length - 1).fill(0), ...[...b].map(Number)); };
  for (let i = 0; i < COUNT; i++) { const d = (on[i] ? 1 : 0) ^ (i >= GRID.cols && on[i - GRID.cols] ? 1 : 0); if (d === same) run++; else { gamma(run + 1); same = d; run = 1; } }
  gamma(run + 1);
  if (2 + Math.ceil(bits.length / 8) > MOST) throw tooFine();
  const out = new Uint8Array(2 + Math.ceil(bits.length / 8)); out[0] = 1; out[1] = KIND; bits.forEach((b, i) => { if (b) out[2 + (i >> 3)] |= 128 >> (i & 7); }); return out;
}
/** The cells from the band, or null. Hostile input: every length is checked, and the cells have to come out at exactly the size of the grid. */
export function readArea(b) {
  if (!(b instanceof Uint8Array) || b.length < 3 || b.length > MOST || b[0] !== 1 || b[1] !== KIND) return null;
  const total = (b.length - 2) * 8, on = new Uint8Array(COUNT); let p = 0, i = 0, d = 0;
  const bit = () => (p < total ? b[2 + (p >> 3)] >> (7 - (p++ & 7)) & 1 : -1);
  while (i < COUNT) {
    let zeros = 0, v = bit(); while (v === 0) { if (++zeros > 12) return null; v = bit(); } if (v < 0) return null;
    let n = 1; for (let k = 0; k < zeros; k++) { const w = bit(); if (w < 0) return null; n = n * 2 + w; }
    n -= 1; if (i + n > COUNT || (n === 0 && i > 0)) return null;
    for (; n > 0; n--, i++) on[i] = d ^ (i >= GRID.cols ? on[i - GRID.cols] : 0);
    d ^= 1;
  }
  if (!on.some(Boolean)) return null;
  let same; try { same = writeArea(on); } catch { return null; }          // one area has one way to be written: anything else is refused, the unused bits at the end too
  return same.length === b.length && same.every((v, k) => v === b[k]) ? on : null;
}
/** The places of the marks: runs of cells, up to four lines of cells together where they are the same, from the top down and from left to right. It stops at PATCHES: an area with more is refused, by the maker with words and by the reader with null. */
export function patchesOf(on) {
  if (on.reduce((n, v) => n + v, 0) < FEWEST) throw tooSmall();
  const { cols, rows, cell, x, y } = GRID, out = [], used = new Uint8Array(COUNT), free = (c, r) => c < cols && r < rows && on[r * cols + c] && !used[r * cols + c];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (free(c, r)) {
    let e = c; while (free(e + 1, r)) e++;
    let h = 1; while (h < 4) { let all = true; for (let k = c; k <= e; k++) if (!free(k, r + h)) { all = false; break; } if (!all) break; h++; }
    for (let a = r; a < r + h; a++) for (let k = c; k <= e; k++) used[a * cols + k] = 1;
    if (out.length === PATCHES) throw tooFine();
    out.push([bar(x + c * cell, y + r * cell, x + (e + 1) * cell), bar(x + c * cell, y + (r + h) * cell, x + (e + 1) * cell)]); c = e;
  }
  return out;
}
export const BAND = { id: 'letters band', name: 'Band', patches: [[bar(178, 340, 1422), bar(178, 432, 1422)]] };
const SIZES = [20.5, 18.5, 16.7, 15.1, 13.7, 12.5, 11.4, 10.5, 9.7, 9.2, 8.8, 8.4];
export function drawBand({ path, colours }, bytes) {
  for (const size of SIZES) {
    const rows = rowsOf(BAND.patches, size), coded = howMany(rows) >> 2; if (coded < 71 || blocksFor(coded).room - 6 < bytes.length) continue;
    const data = pack(bytes, coded), g = .055; let i = 0; path([[168, 330], [1432, 330], [1432, 442], [168, 442]], colours[0]);
    for (const { n, at } of rows) for (let j = 0; j < n; j++, i++) { const v = i >> 2 < coded ? data[i >> 2] >> (6 - 2 * (i % 4)) & 3 : i & 3; if (v) path([[g, g], [1 - g, g], [1 - g, 1 - g], [g, 1 - g]].map(([a, s]) => at(j + a, s)), colours[v]); }
    return size;
  }
  throw tooFine();
}
/** draw(ctx) fills and strokes the shape: letters in any font, or the path of a logo. The cells that are wholly inside it hold data. */
export function cellsOf(draw) {
  const canvas = Object.assign(document.createElement('canvas'), { width: 1600, height: 2000 }), k = canvas.getContext('2d', { willReadFrequently: true }); k.lineWidth = .1; draw(k);
  const { data } = k.getImageData(0, 0, 1600, 2000), { cols, rows, cell, x, y } = GRID, on = new Uint8Array(COUNT), inside = (a, b) => data[(b * 1600 + a) * 4 + 3] > 127;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { let all = 1; for (let i = 0; i < 5 && all; i++) for (let j = 0; j < 5; j++) if (!inside(x + c * cell + 1 + j * 5, y + r * cell + 1 + i * 5)) { all = 0; break; } on[r * cols + c] = all; }
  return on;
}
/** Lines of letters that fill the space, each letter a little apart from the next, and FAT units fatter than the font. */
export function letters(lines, { font = '900 400px system-ui, -apple-system, "Segoe UI", Roboto, "Arial Black", sans-serif', fat = 12, gap = 34, between = 66, high = 1056 } = {}) {
  const n = lines.length, tall = (high - between * (n - 1)) / n, H = tall + between, k0 = document.createElement('canvas').getContext('2d'); k0.font = font;
  const plan = lines.map((t, i) => {
    const all = [...t], m = all.map((c) => k0.measureText(c)), up = Math.max(...m.map((x) => x.actualBoundingBoxAscent)), down = Math.max(0, ...m.map((x) => x.actualBoundingBoxDescent)), ink = m.map((x, j) => (all[j] === ' ' ? 90 : x.actualBoundingBoxRight + x.actualBoundingBoxLeft));
    const room = 1396 - gap * (all.length - 1) - fat, sy = (tall - fat) / (up + down), sx = Math.min(room / ink.reduce((a, b) => a + b, 0), sy * 1.35), yy = Math.min(sy, sx * 2.6), wide = ink.reduce((a, b) => a + b * sx, 0) + gap * (all.length - 1); let x = 800 - wide / 2;
    return all.map((c, j) => { const o = { c, x: x + m[j].actualBoundingBoxLeft * sx, y: 480 + H * i + (tall - (up + down) * yy) / 2 + up * yy, sx, sy: yy }; x += ink[j] * sx + gap; return o; });
  }).flat();
  // The line has the same width in every letter, whatever the letter is stretched by: the letter is made as a stroke of many small moves.
  return (k) => { const w = k.lineWidth + fat, base = k.getTransform(); k.font = font; k.textAlign = 'left'; k.textBaseline = 'alphabetic'; const n = w > 40 ? 48 : 24;
    for (const o of plan) for (let i = 0; i <= n; i++) { const a = i * 2 * Math.PI / n, r = i === n ? 0 : w / 2; k.setTransform(base.multiply(new DOMMatrix([o.sx, 0, 0, o.sy, o.x + r * Math.cos(a), o.y + r * Math.sin(a)]))); k.fillText(o.c, 0, 0); } k.setTransform(base); };
}
/** A drawing for drawCard of send.sgit.ai: the shape, a scene behind it, and its colours. */
export function letterCard({ draw, scene, says }) {
  const on = cellsOf(draw), bytes = writeArea(on), patches = patchesOf(on), out = { size: 0, bytes: bytes.length };
  return { id: `letters ${bytes.join()}`, name: 'Letters', by: 'Claude', patches, says, alt: 'letters made of small marks in four colours', moods: [scene.mood], band: out,
    under(b) { scene.paint(b); const { ctx, colours: [dark, , glow, pale], mix, ground } = b; for (const [w, c] of [[58, ground], [40, scene.rim ?? mix(pale, glow, .18)], [16, dark]]) { ctx.fillStyle = c; ctx.lineWidth = w; draw(ctx); } },
    over(b) { out.size = drawBand(b, bytes); } };
}
/** For the reader: a drawing from what the band says, or null. */
export const drawingFrom = (bytes) => { const on = readArea(bytes); if (!on) return null; try { return { id: `letters ${bytes.join()}`, name: 'Letters', patches: patchesOf(on) }; } catch { return null; } };
