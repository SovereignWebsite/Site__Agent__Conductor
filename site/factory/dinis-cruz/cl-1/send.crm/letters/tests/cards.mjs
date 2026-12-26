/* cards.mjs: the cards for the test of a reader. Every message is made up. */
import { make } from '../card.mjs'; import { SCENES } from '../scenes.mjs'; import * as shape from '../shape.mjs';
const { drawCard } = await import('https://send.sgit.ai/assets/secret/drawn/engine.mjs'), secret = await import('https://api.send.sgit.ai/v0.1.3/send/send-secret.js');
const BIRD = 'M3 3L38 14L29 30ZM6 61L27 40L22 51ZM25 49L30 39H46Z M32 30L40 15L47 25ZM2 38L51 26Q57 24 63 30Q56 28 47 37Z';
const bird = (k) => { const s = 14.5; k.save(); k.translate(800 - 33 * s, 890 - 32 * s); k.scale(s, s); k.lineWidth /= s; k.strokeStyle = k.fillStyle; const p = new Path2D(BIRD); k.stroke(p); k.fill(p); k.restore(); };
export const GOOD = [
  { name: '1-line', lines: ['12J'], scene: 'algarve', message: 'A made-up message on one line of letters.' },
  { name: '1-long-line', lines: ['OBRIGADO'], scene: 'sky', message: 'Obrigado! São letras de teste, com ç, ã e é.' },
  { name: '2-lines', lines: ['HELLO', '2027'], scene: 'london', message: 'Two lines of letters, and a made-up message with 😀 in it.' },
  { name: '3-lines', lines: ['THREE', 'LINES', 'OF TEXT'], scene: 'london', message: `A longer made-up message. ${'It goes on for a while, to fill the letters. '.repeat(5)}The end.` },
  { name: '4-lines', lines: ['FELIZ', 'ANO', 'NOVO', '2027'], scene: 'green', message: 'Four lines, and a made-up message.' },
  { name: 'accents', lines: ['OLÁ', 'JOÃO'], scene: 'algarve', message: 'Letters with accents. João is made up.' },
  { name: 'logo', shape: bird, scene: 'sky', message: 'The shape is a logo here.' },
  { name: 'full-square', shape: (k) => k.fillRect(90, 474, 1420, 1070), scene: 'green', message: 'The whole space is full of data.' },
];
export async function good({ name, ...o }) { const c = document.createElement('canvas'); await make(c, { title: 'A test card', ...o }); return c.toDataURL('image/png'); }
/** Cards that must not open. */
export const BAD = {
  /** The band is covered in the middle: more damage than the repair code can mend. */
  async 'bad-damaged-band'() { const c = document.createElement('canvas'); await make(c, { title: 'A test card', lines: ['HELLO', '2027'], scene: 'london', message: 'This must not be shown.' }); const k = c.getContext('2d'); k.resetTransform(); k.fillStyle = '#6b4a2f'; k.fillRect(300, 250, 600, 80); return c.toDataURL('image/png'); },
  /** The band is whole, and says a chequered area: 1,536 patches, over the limit of 384. */
  async 'bad-over-the-limit'() { const on = new Uint8Array(3072).map((_, i) => (i + (i >> 6)) % 2), bytes = shape.writeArea(on), scene = SCENES.london, letters = shape.cellsOf(shape.letters(['HELLO', '2027'], { high: 800 }));
    const drawing = { id: 'test over the limit', name: 'Test', by: 'Claude', alt: 'test', says: ['A test card. It must not open.', ''], patches: shape.patchesOf(letters), moods: [scene.mood], under: scene.paint, over: (b) => shape.drawBand(b, bytes) };
    const c = document.createElement('canvas'); drawCard(c, { bytes: await secret.seal({ text: 'This must not be shown.', opens: 'open', endsAt: null }), drawing, mood: 0, words: { title: 'A test card', who: 'It must not open.', alarm: true, how: 'A trial card', note: '', until: 'Beta.' } }); return c.toDataURL('image/png'); },
};
