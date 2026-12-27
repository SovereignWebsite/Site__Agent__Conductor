/* word-card.mjs: a card whose message is in a word, and in one of the seven drawings of send.sgit.ai under it (an idea of Dinis Cruz, 27 December 2026).
 * It is a card that says itself where its marks are (Issues__Send 555), so /open/ reads it as it is. Every word, every drawing and all their colours: nothing here is made for one of them.
 *
 *   wordCard({ lines, drawing, mood })   a drawing for drawCard. lines: the words, one to three. drawing: one of DRAWINGS, or null for the words alone. mood: the number of its colours
 *   LIMITS                               letters in a line, and lines, with and without a drawing */
import { letterCard, letters } from './shape.mjs';
export const LIMITS = { letters: 12, lines: 3, withDrawing: 1 };
const HIGH = 284, TOP = 826, FROM = 335, TO = 1660, S = (1536 - TOP) / (TO - FROM);          // the word, and under it the part of the plan that a drawing has, so that its marks end where the cells end
const place = (k) => { k.translate(800 * (1 - S), TOP - FROM * S); k.scale(S, S); };
/** The parts of a drawing that are full of marks, as one shape. */
function marksOf(d) { const p = new Path2D(); for (const [a, b] of d.patches) { const back = []; for (let i = b.length - 2; i >= 0; i -= 2) back.push(b[i], b[i + 1]); const along = (e) => { for (let i = 2; i + 5 < e.length; i += 6) p.bezierCurveTo(...e.slice(i, i + 6)); }; p.moveTo(a[0], a[1]); along(a); p.lineTo(back[0], back[1]); along(back); p.closePath(); } return p; }

export function wordCard({ lines, drawing = null, mood = 0, colours = null, says = null }) {
  const m = colours ?? drawing.moods[mood], word = letters(lines, { high: drawing ? HIGH : 1000 }), marks = drawing && marksOf(drawing);
  const draw = (k) => { k.save(); word(k); k.restore(); if (marks && k.lineWidth < 1) { k.save(); place(k); k.lineWidth = 2; k.strokeStyle = k.fillStyle; k.fill(marks); k.stroke(marks); k.restore(); } };          // the rim is for the letters. The drawing has its own
  const scene = { mood: m, rim: m.night ? m.colours[2] : m.colours[1], paint(b) {
    const { ctx, rand, clear, dot, mix, ground, colours: c, night } = b;
    for (let i = 0; i < 60; i++) { const x = 30 + rand() * 1540, y = 450 + rand() * 1230; if (clear(x, y, 14)) dot(x, y, 2 + rand() ** 2 * 7, mix(ground, c[1 + i % 2], night ? .5 : .28)); }
    if (!drawing) return;
    const frame = (d) => { ctx.beginPath(); ctx.roundRect(800 - 780 * S - d, TOP - 14 - d, 1560 * S + 2 * d, (TO - FROM) * S + 40 + 2 * d, 34 + d); };
    ctx.save(); frame(9); ctx.fillStyle = mix(ground, c[night ? 2 : 1], .55); ctx.fill(); frame(0); ctx.clip(); ctx.fillStyle = ground; ctx.fillRect(0, 0, 1600, 2000); place(ctx); drawing.under(b); ctx.restore();
  } };
  const card = letterCard({ draw, scene, says: says ?? (drawing ? ['The word and the drawing are the message. Read', 'the marks from left to right, from the top down.'] : ['The words are the message. Read the marks', 'from left to right, from the top down.']) }), over = card.over;
  card.over = (b) => { if (drawing?.over) { b.ctx.save(); place(b.ctx); drawing.over(b); b.ctx.restore(); } over(b); };
  card.alt = `${lines.join(' ')}, in large letters${drawing ? `, and under them ${drawing.alt}` : ''}`; return card;
}
