/* page.mjs: the page of a trial (Issues__Send 574): keys, letters and people, in this browser only. The encryption, the card and the reader are the code of send.sgit.ai.
 * Nothing is sent anywhere: a person carries the pictures. Everything that comes in is a stranger's, and is only ever shown as text. */
import * as L from './letter.mjs'; import { ENVELOPE, letterWords } from './envelope.mjs'; import { STAMPED, drawPattern, envelope } from './stamp.mjs';
const AT = 'https://send.sgit.ai/assets/secret/', [send, kc, engine, { KEY_DRAWING, ALL }, { loadPicture }, { default: drawn }, { toPng }] = await Promise.all(['https://api.send.sgit.ai/v0.1.3/send/send-api.js', ...['key-card.mjs', 'drawn/engine.mjs', 'drawn/index.mjs', 'picture.mjs', 'kinds/drawn.mjs', 'drawn/png.mjs'].map((f) => AT + f)].map((f) => import(f)));
ALL.unshift(STAMPED, ENVELOPE);
const $ = (id) => document.getElementById(id), DAY = 86400e3, enc = (s) => new TextEncoder().encode(s), b64 = (b) => btoa(String.fromCharCode(...b)), un = (t) => Uint8Array.from(atob(t), (c) => c.charCodeAt(0)), hex = (b) => [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
const h = (tag, more = {}, ...inside) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(more)) k.startsWith('on') ? e.addEventListener(k.slice(2), v) : v === true ? e.setAttribute(k, '') : v !== false && v != null && e.setAttribute(k, v); e.append(...inside.flat().filter((x) => x || x === 0)); return e; };
const when = (t) => new Date(t).toLocaleString('en-GB', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });

/* ---- what this browser keeps */
const db = await new Promise((ok, no) => { const r = indexedDB.open('send-letter-trial', 1); r.onupgradeneeded = () => { r.result.createObjectStore('keys', { keyPath: 'id' }); r.result.createObjectStore('people', { keyPath: 'id' }); }; r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }).catch(() => null);
if (!db) { $('says').textContent = 'This browser lets this page keep nothing. Open it in a usual window of Safari or Chrome.'; throw new Error('no storage'); }
const ask = (store, how, f) => new Promise((ok, no) => { const t = db.transaction(store, how), r = f(t.objectStore(store)); t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => no(t.error); });
const all = (s) => ask(s, 'readonly', (o) => o.getAll()), put = (s, v) => ask(s, 'readwrite', (o) => o.put(v)), drop = (s, id) => ask(s, 'readwrite', (o) => o.delete(id)), one = (s, id) => ask(s, 'readonly', (o) => o.get(id));
async function keys() { const now = Date.now(), list = await all('keys'); for (const k of list) if (k.until && k.until < now) await drop('keys', k.id); return list.filter((k) => !k.until || k.until >= now).sort((a, b) => b.made - a.made); }
async function makeKey(name, once) {
  const p = await send.keys.makeKeyPair(), s = await kc.makeSigningKey(), card = await kc.makeCard({ encryptKey: p.publicKey, signing: s, name: name.normalize('NFC').trim() });
  const fixed = async (k, how, uses) => crypto.subtle.importKey('pkcs8', await crypto.subtle.exportKey('pkcs8', k), how, false, uses);                   // what is kept cannot be taken out of this browser
  const key = { id: hex((await kc.readCard(card)).id), name: name.trim(), card: b64(card), opens: await fixed(p.privateKey, { name: 'RSA-OAEP', hash: 'SHA-256' }, ['decrypt']), signs: await fixed(s.privateKey, { name: 'ECDSA', namedCurve: 'P-256' }, ['sign']), made: Date.now(), until: once ? Date.now() + DAY : null };
  await put('keys', key); return key;
}

/* ---- pictures */
async function picture(what, file, alt) {
  const canvas = h('canvas', { role: 'img', 'aria-label': alt }); engine.drawCard(canvas, what); const blob = await toPng(canvas), says = h('p', { class: 'says', role: 'status' }), f = new File([blob], file, { type: 'image/png' }), row = h('div', { class: 'row' });
  const act = (label, go, main) => h('button', { type: 'button', class: main && 'go', onclick: async () => { try { says.textContent = await go(); } catch (e) { if (e.name !== 'AbortError') says.textContent = 'That did not work here. Use another button.'; } } }, label);
  if (navigator.canShare?.({ files: [f] })) row.append(act('Share the picture', async () => { await navigator.share({ files: [f] }); return 'Shared.'; }, true));
  if (globalThis.ClipboardItem && navigator.clipboard?.write) row.append(act('Copy the picture', async () => { await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]); return 'Copied. Paste it in your chat.'; }, !row.children.length));
  row.append(act('Save the picture', async () => { const a = h('a', { href: URL.createObjectURL(blob), download: file }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60e3); return `Saved as ${file}.`; }));
  return h('div', { class: 'made' }, canvas, h('div', {}, row, says));
}
const keyPicture = async (k) => { const r = await kc.readCard(un(k.card)); return picture({ bytes: kc.toStrip(kc.CARD, un(k.card)), drawing: KEY_DRAWING, words: { title: r.name, who: 'Here is my key. Write me a letter.', how: 'A trial: give it to the letter page', note: `To compare: ${r.compare}`, mono: true, until: k.until ? 'A key for one exchange. It opens nothing.' : 'It opens nothing. Answer it with your key.' } }, 'my-key.png', `The picture of the public key of ${r.name}`); };

/* ---- people. A card that is new never takes the place of another one. */
async function meet(card, bytes, more = {}) {
  const id = hex(card.id), was = await one('people', id), list = await all('people'), twin = list.find((p) => p.id !== id && (p.name === card.name || p.calls === card.name)), half = list.find((p) => p.id !== id && p.print === card.fingerprint);
  const person = { ...was, id, calls: card.name, name: was?.name ?? card.name, print: card.fingerprint, card: b64(bytes), first: was?.first ?? Date.now(), ...more }; await put('people', person);
  return { person, known: !!was, warn: half ? `Careful: this uses the encryption key of ${half.name}, with another signature. Do not trust it before you compare the number.` : twin && !was ? `Careful: you know a ${twin.name} with another key. This may be somebody else. Compare the number.` : '' };
}
/** The pattern of a key: the same on its stamp, in this list, and for everybody who has it. id: hex. */
const raw = (id) => Uint8Array.from(id.match(/../g), (x) => parseInt(x, 16)), face = (id, name) => { const c = h('canvas', { class: 'face', width: '96', height: '96', role: 'img', 'aria-label': `The pattern of the key of ${name}` }); drawPattern(c.getContext('2d'), raw(id), 0, 0, 96); return c; };
const who = (p) => p.compared ? `${p.name}, compared` : `${p.name}, not compared yet`;
async function numberBox(person, key) {
  if (!key) return ''; const groups = await kc.pairCompare(await kc.readCard(un(key.card)), await kc.readCard(un(person.card))), says = h('p', { class: 'says', role: 'status' });
  return h('details', {}, h('summary', {}, person.compared ? 'Compared. Show the number again' : 'Is it really them? Compare a number'), h('p', {}, 'Read it to each other on a call. You both see the same number when you both have the other one\'s key. If it is not the same, somebody may be in between.'), h('p', { class: 'number' }, groups.join(' ')),
    h('button', { type: 'button', onclick: async () => { const p = await one('people', person.id); if (p) await put('people', { ...p, compared: key.id }); says.textContent = 'Written down: compared.'; await people(); } }, 'It is the same'), says);
}
/** A field to give somebody the name that I use for them. */
function rename(person) { const i = h('input', { type: 'text', maxlength: '40', value: person.name, 'aria-label': `Your name for ${person.name}` }), says = h('span', { class: 'k', role: 'status' }); i.addEventListener('change', async () => { const p = await one('people', person.id), n = i.value.trim(); if (p && n) { await put('people', { ...p, name: n }); says.textContent = 'Kept.'; await people(); } }); return h('div', { class: 'name' }, h('label', {}, 'Your name for them ', i), says); }

/* ---- writing */
async function writeBox(person, mineId = null) {
  const list = await keys(), text = h('textarea', { rows: '5', id: 'text' }), left = h('p', { class: 'k', role: 'status' }), says = h('p', { class: 'says', role: 'status' }), out = h('div'), count = () => { const n = L.LIMITS.text - enc(text.value.normalize('NFC')).length; left.textContent = n < 0 ? `${-n} too many.` : n < 200 ? `Room for ${n} more.` : ''; go.disabled = n < 0 || !text.value.trim(); };
  const name = h('input', { type: 'text', id: 'my-name', maxlength: '40', autocomplete: 'name' }), once = lifetime('w'), from = h('select', { id: 'from' }, ...list.map((k) => h('option', { value: k.id, selected: k.id === (mineId ?? person.mine) }, `${k.name}${k.until ? ', for one exchange' : ''}`)), h('option', { value: '' }, 'A new key, for this letter'), h('option', { value: 'none' }, 'Nobody: no key in it, and no signature')), look = h('select', { id: 'look' }, h('option', { value: 'stamp' }, 'With a stamp and a seal'), h('option', { value: 'flaps' }, 'From behind, with four flaps')), signs = h('ul', { class: 'signs' }), tell = () => { const none = list.length > 0 && from.value === 'none'; signs.replaceChildren(h('li', {}, `Your message, for ${person.name} only`), ...(none ? [h('li', { class: 'no' }, 'No key: they cannot write back'), h('li', { class: 'no' }, 'No signature: they cannot see that it is from you')] : [h('li', {}, 'Your public key goes with it: the stamp'), h('li', {}, 'Signed by you: the seal')])); }, shown = h('input', { type: 'checkbox', id: 'shown', checked: true }), fresh = h('div', { hidden: list.length > 0 }, h('label', { for: 'my-name' }, 'Your name, as they will see it'), name, once.box);
  from.addEventListener('change', () => { fresh.hidden = from.value !== ''; tell(); }); tell();
  const go = h('button', { type: 'button', class: 'go', disabled: true, onclick: async () => {
    if ((!list.length || !from.value) && !name.value.trim()) { says.textContent = 'First type your name.'; name.focus(); return; } go.disabled = true; says.textContent = 'Making your letter, in this browser…'; await new Promise((r) => setTimeout(r, 30));
    try {
      if (list.length && from.value === 'none') { const p = await one('people', person.id) ?? person, bytes = await send.secret.seal({ text: text.value.normalize('NFC'), opens: 'person', to: (await kc.readCard(un(p.card))).encryptKey, endsAt: null }); out.replaceChildren(h('h3', {}, 'Your letter is ready'), h('p', {}, 'Only their key opens it. It has no key and no signature in it, so say who you are in the chat.'), await picture({ bytes, drawing: envelope({ key: false, sealed: false }), words: letterWords(shown.checked ? { to: p.name, unsigned: true } : {}) }, 'a-letter.png', 'The picture of your letter: an envelope with no stamp and no seal')); says.textContent = ''; go.disabled = false; out.scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
      const key = (list.length && from.value && await one('keys', from.value)) || await makeKey(name.value, once.value()), p = await one('people', person.id) ?? person, to = await kc.readCard(un(p.card)), l = await L.writeLetter({ send, kc, mine: { card: un(key.card), signingKey: key.signs }, to, text: text.value, echo: p.echo && p.mine === key.id ? un(p.echo) : null });
      await put('people', { ...p, mine: key.id, expect: b64(l.ask) }); const names = shown.checked ? { from: key.name, to: p.name } : {};
      out.replaceChildren(h('h3', {}, 'Your letter is ready'), h('p', {}, 'Send this picture in your chat. It has your message, your public key and your signature. Only their key opens it.'), await picture({ bytes: L.toStrip(l.bytes), drawing: look.value === 'flaps' ? ENVELOPE : envelope({ key: shown.checked ? raw(key.id) : true }), words: letterWords(names) }, 'a-letter.png', 'The picture of your letter: an envelope with a seal')); says.textContent = ''; await mine(); out.scrollIntoView({ block: 'start', behavior: 'smooth' });
    } catch (e) { says.textContent = e.message; } go.disabled = false;
  } }, 'Make the letter');
  text.addEventListener('input', count);
  return h('div', { class: 'write' }, h('label', { for: 'text' }, `Your message to ${person.name}`), text, left, list.length ? [h('label', { for: 'from' }, 'Signed with'), from] : '', fresh, h('label', { for: 'look' }, 'The envelope'), look, h('p', { class: 'check' }, shown, h('label', { for: 'shown' }, ' Show the names and your stamp')), h('p', { class: 'k' }, 'Your name and your stamp are shown on the picture. Anyone who sees two of your letters can tell they come from the same key.'), signs, go, says, out);
}
function lifetime(id) { const a = h('input', { type: 'radio', name: `life-${id}`, id: `${id}-once`, checked: true }), b = h('input', { type: 'radio', name: `life-${id}`, id: `${id}-keep` }); return { value: () => a.checked, box: h('fieldset', {}, h('legend', {}, 'How long do you want this key?'), h('p', { class: 'check' }, a, h('label', { for: `${id}-once` }, ' For one exchange. It goes away by itself after a day')), h('p', { class: 'check' }, b, h('label', { for: `${id}-keep` }, ' Keep it in this browser')), h('p', { class: 'k' }, 'You can close this page and come back: the key stays in this browser. It is lost when you use a private window and close it, clear the browser, or open the letter in another browser. Then nobody can open what was written for it.')) }; }

/* ---- a picture that somebody gave */
let turn = 0;
async function given(file) {
  const mineNow = ++turn, got = $('got'), say = (t) => { if (mineNow === turn) got.replaceChildren(h('p', { class: 'bad', role: 'alert' }, t)); }; got.replaceChildren(h('p', { role: 'status' }, 'Reading the picture…')); await new Promise((r) => setTimeout(r, 30)); let pic = null, bytes = null;
  try { pic = await loadPicture(file); bytes = drawn.read(pic)[0]; } catch (e) { return say(e.code === 'EDAMAGED' ? 'This is a card, but it was changed too much on the way. Ask for it again, as a file.' : e.code === 'ESLOW' ? 'This took too long on this device. Cut the picture to the card alone, and try again.' : 'This is no picture that we can read. Save it as PNG or JPEG.'); } finally { pic?.close(); }
  if (!bytes) return say('No key and no letter was found in this picture. Is the whole card in it, with its four round corner marks?');
  const show = (...x) => { if (mineNow === turn) { got.replaceChildren(...x.flat().filter(Boolean)); got.scrollIntoView({ block: 'start', behavior: 'smooth' }); } }, letter = L.fromStrip(bytes), strip = kc.fromStrip(bytes);
  try {
    const list = await keys();
    if (letter) {
      let error = new Error('You have no key in this browser yet, so you cannot open a letter here.');
      for (const k of list) {
        let r; try { r = await L.readLetter({ send, kc, bytes: letter, me: await kc.readCard(un(k.card)), privateKey: k.opens }); } catch (e) { if (e.code !== 'forOther' || error.code === undefined) error = e; continue; }
        const was = await one('people', hex(r.card.id)), back = !!r.record.echo && b64(r.record.echo) === was?.expect && was?.mine === k.id, again = was?.seen?.includes(r.record.hash), late = !again && r.record.time < (was?.last ?? 0), { person, known, warn } = await meet(r.card, r.cardBytes, { echo: b64(r.record.ask), mine: k.id, seen: [...(was?.seen ?? []), r.record.hash].slice(-200), last: Math.max(was?.last ?? 0, r.record.time) }); await people();
        const ticks = ['Your key opened it, and it was written for your key', 'Signed with the key inside it: nobody changed it on the way', back && 'It answers your last letter: your number came back', known ? `You know this key: ${person.name}` : `${person.name} is in your contacts now`].filter(Boolean);
        const end = k.until && h('button', { type: 'button', onclick: async (e) => { await drop('keys', k.id); await mine(); e.target.replaceWith(h('p', {}, 'The key is deleted. This letter cannot be opened again.')); } }, 'I am done: delete this one-time key');
        return show(h('h2', {}, person.compared ? `A letter from ${person.name}, compared` : `A letter from somebody who calls themselves ${r.card.name}`), warn && h('p', { class: 'bad' }, warn), again && h('p', { class: 'bad' }, 'You opened this same letter before.'), late && h('p', { class: 'bad' }, 'This letter is older than the last one from them. Somebody may have sent it again.'), h('p', { class: 'k' }, when(r.record.time)), h('div', { class: 'text' }, r.text), h('ul', { class: 'signs' }, ...ticks.map((t) => h('li', {}, t))), h('p', { class: 'who' }, face(person.id, person.name), h('span', {}, `This is the pattern of the key of ${person.name}, drawn from the key itself. The stamp helps you recognise a key. It is not a proof: only the number you compare together is.`)), await numberBox(person, k), rename(person), h('h3', {}, 'Write back'), await writeBox(person, k.id), end && h('div', { class: 'row' }, end));
      }
      return say(error.message);
    }
    if (strip?.kind === 'card') {
      const card = await kc.readCard(strip.bytes), own = list.find((k) => k.id === hex(card.id)); if (own) return show(h('p', {}, h('strong', {}, 'This is your own key.'), ' Send the picture to somebody. When their letter comes, give it to this page.'));
      const { person, known, warn } = await meet(card, strip.bytes); await people();
      return show(h('h2', {}, known ? `You know ${person.name} already` : `${person.name} is in your contacts now`), h('p', {}, `They call themselves ${card.name}. ${person.compared ? 'You compared the number.' : 'Not compared yet.'}`), warn && h('p', { class: 'bad' }, warn), h('p', { class: 'who' }, face(person.id, person.name), h('span', {}, 'The pattern of this key, as on the stamp of their letters. The stamp helps you recognise a key. It is not a proof: only the number you compare together is.')), rename(person), h('h3', {}, `Write to ${person.name}`), await writeBox(person));
    }
    if (strip?.kind === 'answer') return say('This is an answer from "Swap keys" on send.sgit.ai. Open it there, where you asked.');
    for (const k of list) { let r; try { r = await send.secret.open(bytes, { privateKey: k.opens }); } catch { continue; } if (r.template === 'signed') return say('This is a signed secret of send.sgit.ai for your key. This page cannot check its signature yet.'); return show(h('h2', {}, 'A letter that does not say who wrote it'), h('div', { class: 'text' }, r.text), h('ul', { class: 'signs' }, h('li', {}, 'Your key opened it, and it was written for your key'), h('li', { class: 'no' }, 'Not signed: anybody who has your key can have written it'), h('li', { class: 'no' }, 'No key inside: you cannot write back with a letter'))); }
    return say('This was not written for a key in this browser. Is it from send.sgit.ai? Then open it at send.sgit.ai/open/.');
  } catch (e) { return say(e.name === 'CardError' || e.name === 'LetterError' ? e.message : 'Something went wrong while this was opened. Load the page again.'); }
}
$('file').addEventListener('change', (e) => { const f = e.target.files[0]; e.target.value = ''; if (f) given(f); });
$('paste').addEventListener('click', async () => { try { for (const item of await navigator.clipboard.read()) { const t = item.types.find((x) => x.startsWith('image/')); if (t) return given(await item.getType(t)); } $('got').replaceChildren(h('p', { class: 'bad', role: 'alert' }, 'There is no picture to paste. Copy the picture itself, or choose it.')); } catch { $('got').replaceChildren(h('p', { class: 'bad', role: 'alert' }, 'This browser did not let us paste. Choose the picture.')); } });
if (!navigator.clipboard?.read) $('paste').hidden = true;
addEventListener('paste', (e) => { const f = [...(e.clipboardData?.files ?? [])].find((x) => x.type.startsWith('image/')); if (f) { e.preventDefault(); given(f); } });
for (const t of ['dragover', 'dragenter']) addEventListener(t, (e) => { e.preventDefault(); $('give').classList.add('over'); }); for (const t of ['dragleave', 'drop']) addEventListener(t, () => $('give').classList.remove('over'));
addEventListener('drop', (e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) given(f); });

/* ---- my keys, and the people */
async function mine() {
  const list = await keys(); $('mine').replaceChildren(...list.map((k) => { const place = h('div'); return h('li', {}, face(k.id, k.name), h('strong', {}, k.name), h('span', { class: 'k' }, k.until ? ` for one exchange, until ${when(k.until)}` : ' kept in this browser'), h('div', { class: 'row' }, h('button', { type: 'button', onclick: async () => { place.replaceChildren(place.children.length ? '' : await keyPicture(k)); } }, 'Show the picture'), h('button', { type: 'button', onclick: async (e) => { if (e.target.dataset.sure) { await drop('keys', k.id); return mine(); } e.target.dataset.sure = 1; e.target.textContent = 'Delete it for ever? Press again'; } }, 'Delete')), place); }));
}
async function people() {
  const list = (await all('people')).sort((a, b) => b.first - a.first); $('nobody').hidden = list.length > 0;
  $('people').replaceChildren(...list.map((p) => h('li', {}, face(p.id, p.name), h('strong', {}, who(p)), p.name !== p.calls && h('span', { class: 'k' }, ` calls themselves ${p.calls}`), h('div', { class: 'row' }, h('button', { type: 'button', onclick: async () => { turn++; const q = await one('people', p.id), k = (await keys()).find((x) => x.id === q.mine); $('got').replaceChildren(h('h2', {}, `Write to ${q.name}`), rename(q), await numberBox(q, k) || '', await writeBox(q)); $('got').scrollIntoView({ block: 'start', behavior: 'smooth' }); } }, 'Write'), h('button', { type: 'button', onclick: async () => { await drop('people', p.id); await people(); } }, 'Remove')))));
}
const life = lifetime('m'); $('life').append(life.box);
$('make').addEventListener('submit', async (e) => { e.preventDefault(); const name = $('name').value.trim(); if (!name) { $('make-says').textContent = 'First type a name.'; return; } $('make-go').disabled = true; $('make-says').textContent = 'Making your key, in this browser…'; await new Promise((r) => setTimeout(r, 30)); try { const k = await makeKey(name, life.value()); await mine(); $('made').replaceChildren(h('h3', {}, 'Here is your key, as a picture'), h('p', {}, 'Send it to somebody. It is no secret: it can only encrypt. When their letter comes, give it to this page.'), await keyPicture(k)); $('make-says').textContent = ''; } catch (x) { $('make-says').textContent = x.name === 'CardError' ? x.message : 'The key was not made. Try a shorter name.'; } $('make-go').disabled = false; });
await mine(); await people(); $('says').textContent = ''; for (const b of document.querySelectorAll('[data-wait]')) b.disabled = false;
