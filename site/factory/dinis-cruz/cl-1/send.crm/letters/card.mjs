/* card.mjs: makes a card of letters, and reads one, with the code of send.sgit.ai. Nothing is sent anywhere. */
import { BAND, drawingFrom, letterCard, letters } from './shape.mjs';
import { SCENES } from './scenes.mjs';
const AT = 'https://send.sgit.ai/assets/secret/';
const [{ drawCard, readCards }, { ALL }, { loadPicture }, { readPicture }, secret] = await Promise.all(['drawn/engine.mjs', 'drawn/index.mjs', 'picture.mjs', 'kinds/index.mjs'].map((f) => import(AT + f)).concat(import('https://api.send.sgit.ai/v0.1.3/send/send-secret.js')));

export async function make(canvas, { lines, shape = null, title, message, scene, words = {} }) {
  const bytes = await secret.seal({ text: message, opens: 'open', endsAt: null });
  const drawing = letterCard({ draw: shape ?? letters(lines, { high: SCENES[scene].high }), scene: SCENES[scene], says: words.says ?? ['The letters are the message. Read the marks', 'from left to right, from the top down.'] });
  const { size } = drawCard(canvas, { bytes, drawing, mood: 0, words: { title, who: words.who ?? 'Whoever has this can read it.', alarm: true, how: words.how ?? 'A trial card: open it on the page that made it', note: words.note ?? 'Not sure who sent you this? Call them first.', until: words.until ?? 'It has no end date. Beta.' } });
  return { size, band: drawing.band };
}
/** The message in a picture: first a card that says itself how it is read, then every other card of send.sgit.ai. Only for cards that everybody may open. */
export async function read(file) {
  const picture = await loadPicture(file); let bytes = null;
  try {
    const px = picture.pixels(1600), known = ALL.splice(0);
    try { ALL.push(BAND); const band = readCards(px).found.map(drawingFrom).find(Boolean); ALL.splice(0); if (band) { ALL.push(band); bytes = readCards(px).found[0] ?? null; } } finally { ALL.splice(0); ALL.push(...known); }
    bytes ??= await readPicture(picture);
  } finally { picture.close(); }
  return (await secret.open(bytes)).text;
}
export { SCENES };
