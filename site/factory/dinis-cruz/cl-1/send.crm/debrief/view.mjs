// view.mjs: opens a debrief: a picture with the briefing in it. The picture is a parcel of the newsroom (parcel.js), and what is in it is checked first.
// Everything in the picture was written by somebody else. So every word goes in as text, a link is only https and shows where it leads, and a page (HTML) runs in a frame with no origin and no network.
import { open as openParcel, fingerprint } from './parcel.js';
import { plain, look, kind } from './both.js';
const $ = (i) => document.getElementById(i), TD = new TextDecoder(), WORD = { live: 'Live', waits: 'Waits', next: 'Next', blocked: 'Blocked' };
document.head.append(Object.assign(document.createElement('meta'), { httpEquiv: 'Content-Security-Policy', content: "frame-src 'none'" }));   // a page out of a picture cannot take its frame to another address
const el = (t, a = {}, ...k) => { const { data, ...p } = a, e = Object.assign(document.createElement(t), p); if (data) Object.assign(e.dataset, data); e.append(...k.flat().filter((x) => x || x === 0)); return e; };
const str = (x, n = 900) => (typeof x === 'string' ? x : typeof x === 'number' ? String(x) : '').replace(/[\u202a-\u202e\u2066-\u2069\u200e\u200f]/g, '').slice(0, n), list = (x, n = 60) => (Array.isArray(x) ? x.filter((y) => y && typeof y === 'object').slice(0, n) : []);
const state = (s) => (Object.hasOwn(WORD, s) ? s : 'next'), tag = (s) => el('span', { className: 'tag', data: { s: state(s) } }, WORD[state(s)]);
const link = (u, text) => { try { const x = new URL(u); if (x.protocol !== 'https:') return null; return el('a', { href: x.href, target: '_blank', rel: 'noopener noreferrer' }, `${str(text, 80) || 'Look at it'} (${x.host})`); } catch { return null; } };
const size = (n) => (n < 1e3 ? `${n} bytes` : n < 1e6 ? `${Math.round(n / 1e3)} KB` : `${(n / 1e6).toFixed(1)} MB`), TYPE = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif', mp4: 'video/mp4', webm: 'video/webm', pdf: 'application/pdf' }, end = (n) => /\.([a-z0-9]{1,5})$/i.exec(n)?.[1].toLowerCase() ?? '';
let urls = [], turn = 0; const url = (b, type) => { const u = URL.createObjectURL(new Blob([b], { type })); urls.push(u); return u; };
const say = (t) => { $('says').textContent = t; };

/** Whose signature is it? The public key of an agent is on this site, under /keys/. A name in a picture is only text, so the key of that name is fetched and compared. */
async function whose(step, print) {
  const name = /^(cl-\d+\.[a-z0-9.-]{2,60})@dinis$/.exec(step.by)?.[1]; if (!name) return 'unknown';
  try {
    const r = await fetch(`/keys/${name}.json`); if (!r.ok) return 'unknown';
    const der = Uint8Array.from(atob((await r.json()).bundle.sign.replace(/-----[^-]+-----|\s/g, '')), (c) => c.charCodeAt(0)), key = await crypto.subtle.importKey('spki', der, { name: 'ECDSA', namedCurve: 'P-256' }, true, ['verify']);
    return await fingerprint(await crypto.subtle.exportKey('jwk', key)) === print ? 'known' : 'other';
  } catch { return 'unknown'; }
}

async function take(file) {
  if (!file) return; const mine = ++turn; say('Opening it…');
  try {
    if (file.size > 2e8) return say('This is larger than 200 MB. This page does not open it.');
    const bytes = new Uint8Array(await file.arrayBuffer()), p = await openParcel(bytes); if (mine !== turn) return;
    if (!p) return say(look(bytes).zip ? 'There are files in this picture, and they are not a debrief of this kind.' : kind(bytes) === 'other' ? 'This is not a picture that this page knows.' : 'Only the picture arrived, and nothing is inside it any more. A chat does that when it sends a picture as a photo. Ask for it again, as a file.');
    const get = new Map(p.files.filter((f) => f.state === 'same').map((f) => [f.name, f])), D = get.has('debrief.json') ? JSON.parse(TD.decode(await get.get('debrief.json').take())) : null, first = p.steps[0], who = first?.good ? await whose(first.step, first.fingerprint) : 'unknown'; if (mine !== turn) return;
    for (const u of urls) URL.revokeObjectURL(u); urls = []; await show({ bytes, p, get, D: D?.format === 'debrief/1' ? D : null, who }); say('');
  } catch (e) { console.error(e); if (mine === turn) say('This picture could not be opened. It may be damaged on its way.'); }
}

function check(p, who) {
  const step = p.steps[0]?.step, good = p.whole && who === 'known', by = str(step?.by, 60) || 'somebody';
  const text = !p.whole ? `Something in this picture was changed after it was signed: ${p.problems.slice(0, 3).join(' ')} Do not rely on it.` : who === 'known' ? `Signed by ${by}, with the key that this site has for that agent. Nothing was changed.` : who === 'other' ? `It says that it is from ${by}, but the key is another one. Ask before you act on it.` : `Nothing was changed since it was signed. Who has the key ${p.steps[0].fingerprint} is not known here.`;
  return el('p', { className: 'check', data: { s: good ? 'live' : p.whole ? 'waits' : 'blocked' } }, text);
}

async function show({ bytes, p, get, D, who }) {
  const V = $('view'), step = p.steps[0]?.step ?? {}, cover = url(bytes, 'image/png'), when = D && !Number.isNaN(Date.parse(D.at)) ? new Date(D.at) : null, st = state(D?.status);
  const old = when ? Math.floor((Date.now() - when) / 36e5) : 0, age = !when ? '' : old < 1 ? 'less than an hour old' : old < 48 ? `${old} hours old` : `${Math.floor(old / 24)} days old`;
  const T = D && talk(D);
  const parts = D ? [['now', 'Now', now(D, T)], ['since', 'What happened', since(D, T)], ['slides', 'Slides', await slides(D, get)], ['files', 'Files', files(bytes, p, who)]] : [['files', 'Files', files(bytes, p, who)]];
  const tabs = el('div', { className: 'tabs', role: 'tablist' }), panes = parts.map(([id, name, node]) => { const b = el('button', { type: 'button', id: `t-${id}`, onclick: () => { pick(id); if (id === 'slides') V.querySelector('#p-slides .stage[tabindex]')?.focus({ preventScroll: true }); } }, name); b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', `p-${id}`); tabs.append(b); const s = el('section', { id: `p-${id}`, hidden: true }, node); s.setAttribute('role', 'tabpanel'); s.setAttribute('aria-labelledby', `t-${id}`); return s; });
  tabs.setAttribute('aria-label', 'The parts of the debrief');
  const pick = (id) => { for (const [x] of parts) { const on = x === id, b = V.querySelector(`#t-${x}`); b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; V.querySelector(`#p-${x}`).hidden = !on; } };
  tabs.onkeydown = (e) => { const i = parts.findIndex(([x]) => !V.querySelector(`#p-${x}`).hidden), n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : -9; if (n === -9) return; const [id] = parts[(n + parts.length) % parts.length]; pick(id); V.querySelector(`#t-${id}`).focus(); };
  const small = el('button', { type: 'button', className: 'cover', onclick: () => { const w = window.open(cover, '_blank'); if (w) w.opener = null; } }, el('img', { src: cover, alt: 'The cover of the debrief. Press to see it large' }));
  V.replaceChildren(el('div', { className: 'head' }, small, el('div', {},
    el('p', { className: 'row' }, D && el('span', { className: 'tag', data: { s: st } }, str(D.status_says, 90)), D && el('span', { className: 'mute' }, str(D.class_says, 90))),
    el('h1', { tabIndex: -1 }, str(D?.headline, 160) || str(step.title, 90) || 'Files in a picture'),
    el('p', { className: 'facts' }, [`From ${str(D?.from ?? step.by, 60)}`, D && `debrief ${str(D.number, 6)}, version ${str(D.version, 10)}`, when && `${when.toLocaleString('en-GB', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}, ${age}`].filter(Boolean).join(' · ')), check(p, who))), tabs, ...panes, ...(T ? [T.box] : []));
  $('door').hidden = true; V.hidden = false; $('other').hidden = false; pick(parts[0][0]); V.querySelector('h1').focus({ preventScroll: true }); scrollTo(0, 0);
}

// What the reader says: an answer to each thing that is needed, and a note on any other item. One text to copy, for all tabs.
const ASKS = ['Give me the link', 'Tell me more'];
function talk(D) {
  const said = [], box = el('div', { className: 'answer', hidden: true }), pre = el('pre', { tabIndex: 0 }), count = el('summary'), whole = el('details', {}, count, pre), done = el('span', { role: 'status', className: 'mute' });
  const write = () => {
    const words = (a) => [...a.picks, a.text].filter(Boolean).join('. '), has = said.filter((a) => a.picks.size || a.text), A = has.filter((a) => a.need), N = has.filter((a) => !a.need);
    box.hidden = !has.length; done.textContent = ''; count.textContent = [A.length && `${A.length} ${A.length > 1 ? 'answers' : 'answer'}`, N.length && `${N.length} ${N.length > 1 ? 'notes' : 'note'}`].filter(Boolean).join(', ');
    pre.textContent = [`My answers to debrief ${str(D.number, 6)} of ${str(D.from, 60)} (${str(D.at, 20)}):`, ...A.map((a) => `${a.need}. ${a.title}: ${words(a)}`), ...(N.length ? ['Notes:'] : []), ...N.map((a) => `- ${a.where}, "${a.title}": ${words(a)}`)].join('\n');
  };
  box.setAttribute('role', 'region'); box.setAttribute('aria-label', 'Your answers'); box.append(whole, el('div', { className: 'row' }, el('button', { type: 'button', className: 'go', onclick: async () => { try { await navigator.clipboard.writeText(pre.textContent); done.textContent = 'Copied. Paste it in the session of the agent.'; } catch { whole.open = true; getSelection().selectAllChildren(pre); done.textContent = 'Copy it by hand: it is marked now.'; } } }, 'Copy my answers'), done));
  let n = 0;
  const field = (about, options, label, one) => {
    const a = { ...about, picks: new Set(), text: '' }, id = `say-${n++}`; said.push(a);
    const row = el('div', { className: 'pick' }, options.map((o) => { const b = el('button', { type: 'button', onclick: () => { const on = a.picks.has(o); if (one) a.picks.clear(); if (on) a.picks.delete(o); else a.picks.add(o); for (const x of row.children) x.setAttribute('aria-pressed', String(a.picks.has(x.textContent))); write(); } }, o); b.setAttribute('aria-pressed', 'false'); return b; }));
    const tx = el('textarea', { id, oninput: () => { a.text = tx.value.trim(); write(); } }); return [row, el('label', { htmlFor: id }, label), tx];
  };
  const note = (where, title) => { const s = el('summary', {}, 'Add a note'); s.setAttribute('aria-label', `Add a note on: ${title}`); return el('details', { className: 'note' }, s, ...field({ where, title }, ASKS, 'Your question or note', false)); };
  return { box, note, need: (i, title, options) => field({ need: i, title }, options, 'In your words', true) };
}

function now(D, T) {
  const needs = list(D.needs).map((n, i) => { const title = str(n.title, 160), opts = (Array.isArray(n.options) ? n.options : []).slice(0, 5).map((o) => str(o, 60)).filter(Boolean);
    return el('article', { className: 'card b', data: { s: 'waits' } }, el('h3', {}, `${i + 1}. ${title}`), n.text && el('p', {}, str(n.text)), n.why && el('p', { className: 'mute' }, `Why: ${str(n.why)}`), n.link && el('p', {}, link(n.link, n.link_says)), ...T.need(i + 1, title, opts)); });
  return [el('h2', {}, needs.length ? 'What is needed from you' : 'Nothing is needed from you'), el('div', { className: 'cards' }, needs),
    !!list(D.blockers).length && el('h2', {}, 'What is blocked'), el('div', { className: 'cards' }, list(D.blockers).map((b) => el('article', { className: 'card b', data: { s: 'blocked' } }, el('h3', {}, str(b.what, 160)), el('p', {}, el('strong', {}, 'Waits for: '), str(b.who, 120)), el('p', { className: 'mute' }, str(b.says)), b.link && el('p', {}, link(b.link, b.link_says)), T.note('What is blocked', str(b.what, 160))))),
    el('h2', {}, 'Where each thing stands'), el('div', { className: 'cards' }, list(D.work).map((w) => el('article', { className: 'card' }, el('h3', {}, str(w.name, 120), ' ', tag(w.state)), el('p', {}, str(w.says)), w.link && el('p', {}, link(w.link)), T.note('Where each thing stands', str(w.name, 120))))),
    !!list(D.next).length && el('h2', {}, 'What comes next'), el('ul', {}, list(D.next).map((n) => el('li', {}, `${str(n.what)} (${str(n.who, 60)})`, T.note('What comes next', str(n.what, 160)))))];
}
const since = (D, T) => [el('h2', {}, `Since ${str(D.since_says, 60) || 'the last time'}`), el('ul', { className: 'log' }, list(D.since_last).map((x) => el('li', {}, el('b', {}, str(x.when, 30)), el('span', {}, str(x.what), T.note('What happened', str(x.what, 160)))))), el('h2', {}, 'Good to know'), el('ul', {}, (Array.isArray(D.know) ? D.know : []).slice(0, 20).map((k) => el('li', {}, str(k), T.note('Good to know', str(k, 160))))), D.cost && el('p', { className: 'mute' }, str(D.cost, 300))];

// The arrow keys turn the slides from anywhere on the page while their tab is open, but not while somebody writes, or on the tabs.
let keys = null; addEventListener('keydown', (e) => { if (keys && $('p-slides') && !$('p-slides').hidden && !$('view').hidden) keys(e); });
const svg = (d) => { const N = 'http://www.w3.org/2000/svg', s = document.createElementNS(N, 'svg'), p = document.createElementNS(N, 'path'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', d < 0 ? 'M15 4 7 12l8 8' : 'm9 4 8 8-8 8'); s.append(p); return s; };
async function slides(D, get) {
  keys = null;
  const S = []; for (const s of list(D.slides, 40)) { const f = get.get(str(s.file, 200)), t = TYPE[end(str(s.file, 200))]; if (f && t?.startsWith('image/')) S.push({ src: url(await f.take(), t), title: str(s.title, 90) }); }
  const out = [], film = D.film && get.get(str(D.film.file, 200));
  if (S.length) {
    let i = 0; const img = el('img', { alt: '' }), stage = el('div', { className: 'stage', tabIndex: 0 }, img), at = el('span', { role: 'status' }), th = el('div', { className: 'thumbs' }, S.map((s, n) => { const b = el('button', { type: 'button', onclick: () => go(n) }, el('img', { src: s.src, alt: `Slide ${n + 1}: ${s.title}` })); return b; }));
    stage.setAttribute('role', 'group'); stage.setAttribute('aria-label', 'The slides. The arrow keys go on and back');
    const arrow = (side, says, d) => { const b = el('button', { type: 'button', className: `arrow ${side}`, ariaLabel: says, onclick: () => go(i + d) }); b.append(svg(d)); return b; }, back = arrow('left', 'Slide before', -1), on = arrow('right', 'Next slide', 1); stage.append(back, on);
    const go = (n) => { const had = document.activeElement; i = Math.max(0, Math.min(S.length - 1, n)); back.hidden = i === 0; on.hidden = i === S.length - 1; if ((had === back || had === on) && had.hidden) stage.focus({ preventScroll: true }); img.src = S[i].src; img.alt = `Slide ${i + 1}: ${S[i].title}`; at.textContent = `${i + 1} of ${S.length}: ${S[i].title}`; [...th.children].forEach((b, k) => b.setAttribute('aria-current', String(k === i))); };
    keys = (e) => { if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.target.closest?.('textarea,input,select,video,[role=tablist]')) return; const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); go(i + d); } };
    stage.onkeydown = (e) => { if (e.key === ' ' && e.target === stage) { e.preventDefault(); go(i + 1); } }; let x0 = null; stage.onpointerdown = (e) => { x0 = e.target.closest('button') ? null : e.clientX; }; stage.onpointerup = (e) => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 40) go(i + (d < 0 ? 1 : -1)); else go(e.clientX < stage.getBoundingClientRect().left + stage.clientWidth / 3 ? i - 1 : i + 1); };
    go(0); out.push(el('h2', {}, 'The slides'), stage, el('div', { className: 'bar' }, el('span', { className: 'row' }, el('button', { type: 'button', className: 'two', onclick: () => go(i - 1) }, 'Back'), el('button', { type: 'button', className: 'go', onclick: () => go(i + 1) }, 'Next slide'), stage.requestFullscreen && el('button', { type: 'button', className: 'two', onclick: () => stage.requestFullscreen().then(() => stage.focus()).catch(() => {}) }, 'Whole screen')), at), th);
  }
  if (film) out.push(el('h2', {}, 'The film'), el('p', {}, str(D.film.says, 300)), el('div', { className: 'stage' }, el('video', { src: url(await film.take(), TYPE[end(film.name)] ?? 'video/mp4'), controls: true, playsInline: true, preload: 'metadata' })));
  return out.length ? out : [el('p', {}, 'There are no slides in this one.')];
}

function files(bytes, p, who) {
  const here = el('div'), save = (name, b, type = 'application/octet-stream') => { const a = el('a', { href: url(b, type), download: name.split('/').at(-1) }); a.click(); };
  async function see(f) {
    const b = await f.take(), e = end(f.name), t = TYPE[e], title = el('h3', { tabIndex: -1 }, str(f.name, 200)); let n;
    if (t?.startsWith('image/')) n = el('div', { className: 'stage' }, el('img', { src: url(b, t), alt: str(f.name, 200) }));
    else if (t?.startsWith('video/')) n = el('div', { className: 'stage' }, el('video', { src: url(b, t), controls: true, playsInline: true }));
    else if (/^html?$/.test(e)) { n = el('iframe', { title: str(f.name, 200) }); n.setAttribute('sandbox', p.whole && who === 'known' ? 'allow-scripts' : ''); n.srcdoc = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; media-src data:; form-action 'none'; base-uri 'none'">${TD.decode(b)}`; }          // no origin, no network, no storage; scripts only from a signer that this site knows
    else n = el('pre', { className: 'text', tabIndex: 0 }, TD.decode(b).slice(0, 2e5));
    here.replaceChildren(title, n); title.focus({ preventScroll: true }); here.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  return [el('h2', {}, `${p.files.length} files inside`), el('ul', { className: 'files' }, p.files.map((f) => el('li', {}, el('span', {}, str(f.name, 200)), el('span', { className: 'mute' }, f.state === 'same' ? size(f.size) : f.state === 'changed' ? 'was changed' : 'is missing'), f.state === 'same' && !/^(pdf|zip)$/.test(end(f.name)) && el('button', { type: 'button', className: 'plain', ariaLabel: `Look at ${str(f.name, 200)}`, onclick: () => see(f) }, 'Look'), f.state === 'same' && el('button', { type: 'button', className: 'plain', ariaLabel: `Save ${str(f.name, 200)}`, onclick: async () => save(f.name, await f.take()) }, 'Save')))),
    el('p', { className: 'row' }, el('button', { type: 'button', className: 'two', onclick: () => save('debrief-files.zip', plain(bytes), 'application/zip') }, 'Save all as a ZIP')), here];
}

$('choose').onclick = () => $('file').click(); $('file').onchange = () => { take($('file').files[0]); $('file').value = ''; };
$('other').onclick = () => { turn++; $('view').hidden = true; $('view').replaceChildren(); $('door').hidden = false; $('other').hidden = true; $('choose').focus(); };
addEventListener('paste', (e) => { const f = [...e.clipboardData.files][0]; if (f) { e.preventDefault(); take(f); } });
for (const t of ['dragenter', 'dragover']) addEventListener(t, (e) => { e.preventDefault(); document.body.classList.add('over'); }); addEventListener('dragleave', (e) => { if (!e.relatedTarget) document.body.classList.remove('over'); });
addEventListener('drop', (e) => { e.preventDefault(); document.body.classList.remove('over'); const f = e.dataTransfer.files[0]; if (f) take(f); else say('This browser gave no file. Save the picture first, and then choose it here.'); });
$('example').onclick = async () => { say('Getting the example…'); try { const r = await fetch('example.png'); if (!r.ok) throw Error(r.status); take(await r.blob()); } catch { say('The example did not load. Try again.'); } };
