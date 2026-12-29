// debriefs.mjs: the list of debriefs of Send. It fetches the picture with a number and hands it to the page of cl-1.send.crm (view.mjs), as if somebody had chosen the file.
// What was seen is kept in this browser only. The words that it copies tell the agent.
const $ = (i) => document.getElementById(i), KEY = 'send.debriefs.seen', el = (t, p = {}, ...k) => { const e = Object.assign(document.createElement(t), p); e.append(...k); return e }
const seen = () => { try { return JSON.parse(localStorage.getItem(KEY)) ?? {} } catch { return {} } }
const LIST = await (await fetch('list.json', { cache: 'no-cache' })).json(); let now = 0
const words = (n) => `I have seen Send debrief ${n}.`
function draw() {
  const S = seen(); $('all').replaceChildren(...LIST.map((d) => { const tag = el('span', { className: 'tag' }, S[d.n] ? 'Seen' : 'New'); tag.dataset.s = S[d.n] ? 'live' : 'waits'
    return el('li', {}, el('button', { type: 'button', onclick: () => { history.pushState(null, '', `?n=${d.n}`); go() } }, el('img', { src: `${d.n}.png`, alt: '', loading: 'lazy' }), el('span', { className: 'row' }, el('strong', {}, `${d.n}`), tag, el('span', { className: 'mute' }, d.date)), el('strong', {}, d.title))) }))
}
function bar() { const on = !!seen()[now]; $('mark').textContent = on ? 'Copy that you have seen it' : 'I have seen it'; $('mark-says').textContent = on ? `Debrief ${now} is marked as seen here.` : `Debrief ${now} is new.` }
async function go() {
  const n = Number(new URLSearchParams(location.search).get('n')), d = LIST.find((x) => x.n === n); now = 0; $('seen').hidden = true
  if (!d) { if (!$('view').hidden) $('other').click(); return }
  $('says').textContent = `Getting debrief ${n}…`
  try { const r = await fetch(`${n}.png`, { cache: 'no-cache' }); if (!r.ok) throw Error(r.status); const t = new DataTransfer(); t.items.add(new File([await r.blob()], `send-debrief-${n}.png`, { type: 'image/png' })); $('file').files = t.files; $('file').dispatchEvent(new Event('change')); now = n; bar(); $('seen').hidden = false } catch { $('says').textContent = 'It did not load. Try again.' }
}
$('mark').onclick = async () => { const n = now; try { localStorage.setItem(KEY, JSON.stringify({ ...seen(), [n]: Date.now() })) } catch { } bar(); draw()
  try { await navigator.clipboard.writeText(words(n)); $('mark-says').textContent = `Marked here, and copied: "${words(n)}" Paste it in the session of the conductor.` } catch { $('mark-says').textContent = `Marked here. Tell the conductor: "${words(n)}"` } }
$('other').addEventListener('click', () => { now = 0; $('seen').hidden = true; if (location.search) history.pushState(null, '', location.pathname) }); $('file').addEventListener('change', (e) => { if (e.isTrusted) { now = 0; $('seen').hidden = true } })
addEventListener('popstate', go); draw(); go()
