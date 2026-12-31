/* view.js: the issues of Send, read from the files that Issues__Send publishes at each push. No token, and nothing goes to GitHub's API.
 * What comes from there is shown as text, never as markup, and an address is made here from the number, never taken from the data. */
const AT = 'https://sovereignwebsite.github.io/Issues__Send/', HUB = 'https://github.com/SovereignWebsite/Issues__Send/issues/'
const $ = s => document.querySelector(s), num = id => Number(/^send-(\d{1,6})$/.exec(id)?.[1]) || 0
const el = (tag, props = {}, ...kids) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(props)) if (v !== undefined && v !== false) k in n ? n[k] = v : n.setAttribute(k, v); n.append(...kids.flat().filter(Boolean)); return n }
const get = async path => { const r = await fetch(AT + path, { cache: 'no-cache', credentials: 'omit' }); if (!r.ok) throw new Error(`${r.status}`); return { data: await r.json(), at: r.headers.get('last-modified') } }
const WHICH = [['open', 'Open', i => i.open], ['you', 'Marked for you', i => i.open && i.you], ['free', 'Ready', i => i.open && i.free], ['next', 'Next', i => i.open && i.labels.includes('next')], ['shut', 'Closed', i => !i.open], ['all', 'All', () => true]]
const HOW = [['list', 'Newest first'], ['map', 'By what it belongs to']]
const ALL = new Map(); let which = 'open', how = 'list', shown = 0
const FORWARD = { blocks: 'Has to come before', affects: 'Affects', 'found-in': 'Found in', 'worked-around-by': 'Worked around by', 'closed-following': 'Closed following' }
const BACK = { blocks: 'Waits for', affects: 'Affected by', 'found-in': 'Found here', 'worked-around-by': 'Works around', 'closed-following': 'Closed after this' }

const tags = i => [i.you && el('span', { className: 'tag you' }, i.waiting ? `Waits for ${i.waiting}` : 'Marked for you'), i.free && i.open && el('span', { className: 'tag free' }, 'Ready'), i.labels.includes('next') && i.open && el('span', { className: 'tag' }, 'Next'), i.labels.includes('security') && el('span', { className: 'tag' }, 'Security'), !i.open && el('span', { className: 'tag' }, 'Closed')].filter(Boolean)
const row = i => el('a', { href: `#${i.number}`, className: i.open ? 'row' : 'row shut', 'aria-current': i.number === shown && 'true' }, el('span', { className: 'no' }, `${i.number}`), el('b', {}, i.title), tags(i).length ? el('span', { className: 'tags' }, tags(i)) : null)
const link = n => { const i = ALL.get(n); return i ? el('a', { href: `#${n}`, className: i.open ? '' : 'shut' }, `${n}: ${i.title}${i.open ? '' : ' (closed)'}`) : `${n}` }

function list() {
    const words = $('#q').value.trim().toLowerCase().replace(/^#/, '').split(/\s+/).filter(Boolean), keep = WHICH.find(w => w[0] === which)[2]
    const hits = [...ALL.values()].filter(i => (words.length === 1 && /^\d+$/.test(words[0]) ? `${i.number}`.startsWith(words[0]) || i.title.includes(words[0]) : keep(i) && words.every(w => i.text.includes(w)))).sort((a, b) => b.number - a.number)
    const box = $('#list'), head = el('p', { className: 'soft', role: 'status' }, hits.length === 1 ? '1 issue' : `${hits.length} issues`)
    if (!hits.length) return box.replaceChildren(head, el('p', {}, 'None fits. Take away a word, or press All.'))
    if (how === 'list') return box.replaceChildren(head, el('ul', {}, hits.map(i => el('li', {}, row(i)))))
    // The map: each hit under what it is part of. Those above it are shown too, so that the way is seen
    const want = new Set(); for (const h of hits) for (let i = h; i && !want.has(i.number); i = ALL.get(i.parent)) want.add(i.number)
    const seen = new Set(), branch = i => { if (seen.has(i.number)) return null; seen.add(i.number); const kids = i.kids.filter(n => want.has(n)).map(n => branch(ALL.get(n))).filter(Boolean); return el('li', {}, row(i), kids.length ? el('ul', {}, kids) : null) }
    const tops = [...want].map(n => ALL.get(n)).filter(i => !ALL.has(i.parent)).sort((a, b) => b.kids.length - a.kids.length)
    box.replaceChildren(head, el('ul', {}, tops.map(branch)))
}
async function one(n, move) {
    const i = ALL.get(n), box = $('#one'); shown = i ? n : 0; box.hidden = !i; $('.two').classList.toggle('open', !!i); list()
    if (!i) return
    const about = el('p', {}, 'Reading what it is about.'), part = (title, ns) => ns.length ? [el('h3', {}, title), el('ul', {}, ns.map(m => el('li', {}, link(m))))] : []
    const joins = [...Object.entries(FORWARD).flatMap(([v, t]) => part(t, i.out.filter(e => e.verb === v).map(e => e.n))), ...Object.entries(BACK).flatMap(([v, t]) => part(t, i.in.filter(e => e.verb === v).map(e => e.n)))]
    const open = i.kids.filter(k => ALL.get(k)?.open), shut = i.kids.filter(k => !ALL.get(k)?.open)
    box.replaceChildren(el('button', { id: 'shut', type: 'button', onclick: () => { location.hash = ''; } }, 'Back to the list'),
        el('p', { className: 'soft' }, `Issue ${n}`), el('h2', {}, i.title), el('p', {}, tags(i)), about,
        el('p', { className: 'links' }, el('a', { href: `${AT}issues/send-${n}/` }, 'Read all of it'), el('a', { href: HUB + n }, 'Comment on GitHub')),
        ...part('Part of', ALL.has(i.parent) ? [i.parent] : []), ...part(`Its parts, open: ${open.length}`, open), ...joins,
        ...(shut.length ? [el('details', {}, el('summary', {}, `Its closed parts: ${shut.length}`), el('ul', {}, shut.map(m => el('li', {}, link(m)))))] : []))
    if (move) { box.focus({ preventScroll: true }); if (matchMedia('(max-width:959px)').matches) scrollTo(0, 0) }
    if (!i.folder) return about.replaceChildren('It has no folder yet, so its text is on GitHub only.')
    try { const d = (await get(`issues/send-${n}/issue.json`)).data; about.replaceChildren(typeof d.description === 'string' && d.description ? d.description : 'Its folder has no short text.') } catch { about.replaceChildren('Its short text could not be read. "Read all of it" has the page.') }
}
function choices(box, of, now, press) { box.replaceChildren(...of.map(([k, t, f]) => el('button', { type: 'button', 'aria-pressed': `${k === now()}`, onclick: e => { press(k); for (const b of box.children) b.setAttribute('aria-pressed', `${b === e.currentTarget}`); list() } }, f ? `${t} ${[...ALL.values()].filter(f).length}` : t))) }
const clock = d => d.toLocaleString('en-GB', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'UTC' }) + ' UTC'

try {
    const [a, g] = await Promise.all([get('issues.json'), get('graph.json')])
    for (const i of a.data.issues) { const labels = i.labels.filter(l => typeof l === 'string'); ALL.set(i.number, { number: i.number, title: String(i.title), labels, open: i.status !== 'closed', waiting: i.waiting_for ? String(i.waiting_for) : '', you: !!i.waiting_for || labels.some(l => l.startsWith('dinis:')), free: labels.includes('ready'), folder: i.source === 'folder', text: `${i.number} ${i.title} ${labels.join(' ')}`.toLowerCase(), parent: 0, kids: [], out: [], in: [] }) }
    for (const e of g.data.edges) { const f = ALL.get(num(e.from)), t = ALL.get(num(e.to)); if (!f || !t) continue; if (e.verb === 'part-of') { if (!f.parent) f.parent = t.number; t.kids.push(f.number) } else { f.out.push({ verb: e.verb, n: t.number }); t.in.push({ verb: e.verb, n: f.number }) } }
    $('#from').replaceChildren(`The folders of Issues__Send, published ${a.at ? clock(new Date(a.at)) : 'at an unknown time'}. Comments and changes on GitHub after that are not here.`)
    choices($('#which'), WHICH, () => which, k => { which = k }); choices($('#how'), HOW, () => how, k => { how = k })
    $('#q').addEventListener('input', list); addEventListener('hashchange', () => one(Number(location.hash.slice(1)), true)); one(Number(location.hash.slice(1)))
} catch (e) { $('#from').replaceChildren(`The issues could not be read (${e.message}). `, el('a', { href: AT }, 'The same issues as plain pages')) }
