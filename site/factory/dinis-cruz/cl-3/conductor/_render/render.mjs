// Render an agent's area (Markdown and JSON) as static HTML pages, from the area's site.json manifest.
//   node site/factory/dinis-cruz/cl-3/promptugal/_render/render.mjs [area path]
// With no argument it renders the area this _render/ folder sits in. Nothing about any one area is written here:
// pages, navigation, status fields and visual blocks all come from <area>/site.json and the files it names.
// No dependencies and no network. The pages carry no JavaScript (CSS only; details/summary for toggles).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname, resolve, relative, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const area = resolve(process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), '..'));
const M = JSON.parse(readFileSync(join(area, 'site.json'), 'utf8'));
const S = M.site;
const root = resolve(area, S.root);
const BASE = '/' + relative(root, area).split('\\').join('/') + '/';
const read = (f) => readFileSync(join(area, f), 'utf8');
const json = (f) => JSON.parse(read(f));

// ---------- helpers ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const get = (o, path) => path.split('.').reduce((v, k) => (v == null ? v : v[k]), o);
const slug = (s) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').slice(0, 60).replace(/^-|-$/g, '') || 'section';
const plain = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*|`/g, '').replace(/\s+/g, ' ').trim();
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const time = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/.exec(iso || ''); if (!m) return esc(iso ?? '');
  return `<time datetime="${esc(iso)}">${+m[3]} ${MONTHS[+m[2] - 1]} ${m[1]}${m[4] ? `, ${m[4]}:${m[5]} UTC` : ''}</time>`; };
const clip = (s, n = 200) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n)) + '…');

// Where each source file is shown: file (area-relative) -> absolute URL (with a fragment for a section or JSON block).
const linkMap = {};
for (const p of M.pages) {
  p.sources.forEach((s, i) => { linkMap[s.file] = BASE + p.out + (s.id && (i > 0 || p.kind === 'json' || p.kind === 'overview') ? '#' + s.id : ''); });
  for (const d of p.data || []) linkMap[d] ??= BASE + p.out;
  if (p.out) linkMap[p.out] = BASE + p.out;
}
const pageOf = (file) => linkMap[file];

// ---------- inline Markdown ----------
// Code spans, links, bare URLs and area paths become placeholders first, so emphasis and escaping never touch them.
const TOKEN = /(`+)([^`]+?)\1|\[([^\]]+)\]\(([^)\s]+)\)|(https?:\/\/[^\s<>"]+)|(?<![\w/.:@-])((?:\.\.?\/)*(?:[\w-][\w.-]*\/)*[\w-][\w.-]*\.(?:md|json))(?![\w/-])/g;
function resolveArea(docDir, p) {
  if (/^[a-z]+:/i.test(p) || p.startsWith('/')) return null;
  const r = posix.normalize(posix.join(docDir, p.split('#')[0]));
  if (r.startsWith('..')) return null;
  const hash = p.includes('#') ? '#' + p.split('#')[1] : '';
  const hit = linkMap[r] || linkMap[r.endsWith('/') ? r : r + '/'];
  return hit ? (hash && !hit.includes('#') ? hit + hash : hit) : null;
}
const isPlainUrl = (u) => (M.plain_url_prefixes || []).some((p) => u.startsWith(p));
function trimUrl(u) {
  let tail = '';
  while (/[.,;:!?)]$/.test(u)) {
    if (u.endsWith(')') && (u.match(/\(/g) || []).length >= (u.match(/\)/g) || []).length) break;
    tail = u.slice(-1) + tail; u = u.slice(0, -1);
  }
  return [u, tail];
}
function inline(text, ctx) {
  const held = [];
  const hold = (h) => `\u0001${held.push(h) - 1}\u0002`;
  let s = text.replace(TOKEN, (m, ticks, code, ltext, lurl, url, path) => {
    if (code !== undefined) {
      const c = code.trim(); const to = resolveArea(ctx.dir, c);
      return hold(to ? `<a href="${esc(to)}"><code>${esc(c)}</code></a>` : `<code>${esc(c)}</code>`);
    }
    if (ltext !== undefined) {
      const to = resolveArea(ctx.dir, lurl) || lurl;
      return hold(`<a href="${esc(to)}">${inline(ltext, ctx)}</a>`);
    }
    if (url !== undefined) {
      const [u, tail] = trimUrl(url);
      return hold(isPlainUrl(u) ? `<span class="url">${esc(u)}</span>` : `<a href="${esc(u)}">${esc(u)}</a>`) + tail;
    }
    // In JSON values a bare file name (no folder) may name another repository's file, so only paths with a folder link there.
    const to = ctx.json && !path.includes('/') ? null : resolveArea(ctx.dir, path);
    return to ? hold(`<a href="${esc(to)}">${esc(path)}</a>`) : m;
  });
  s = esc(s)
    .replace(/\*\*(?=\S)([\s\S]+?)(?<=\S)\*\*/g, '<strong>$1</strong>')
    .replace(/(?<![\w*])\*(?=[^\s*])([^*]+?)(?<=\S)\*(?![\w*])/g, '<em>$1</em>');
  return s.replace(/\u0001(\d+)\u0002/g, (m, i) => held[+i]);
}

// ---------- block Markdown ----------
const RE = {
  fence: /^\s*```(.*)$/, heading: /^(#{1,6})\s+(.+?)\s*#*\s*$/, hr: /^\s*([-*_])(\s*\1){2,}\s*$/, quote: /^\s*>/,
  item: /^(\s*)([-*+]|\d{1,9}[.)])\s+(.*)$/, sep: /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/,
};
const isTable = (lines, i) => /^\s*\|/.test(lines[i]) && i + 1 < lines.length && RE.sep.test(lines[i + 1]);
const startsBlock = (lines, i) => { const l = lines[i];
  return RE.fence.test(l) || RE.heading.test(l) || RE.quote.test(l) || RE.hr.test(l) || isTable(lines, i) || /^\s*([-*+]|1[.)])\s+/.test(l); };
const cells = (row) => row.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());

function heading(level, raw, ctx, forcedId) {
  const lvl = Math.min(6, level + ctx.shift);
  let id = forcedId || slug(plain(raw)); const n = ctx.ids.get(id) || 0; ctx.ids.set(id, n + 1); if (n && !forcedId) id += '-' + (n + 1);
  if (lvl >= 2 && lvl <= ctx.tocDepth) ctx.toc.push({ level: lvl, id, text: plain(raw) });
  if (lvl === 1) ctx.h1 ??= plain(raw);
  return `<h${lvl} id="${id}">${inline(raw, ctx)}</h${lvl}>`;
}

function table(rows, ctx) {
  const head = cells(rows[0]); const align = cells(rows[1]).map((c) => (/^:-+:$/.test(c) ? 'center' : /-:$/.test(c) ? 'right' : ''));
  const td = (c, j, tag) => `<${tag}${tag === 'th' ? ' scope="col"' : ''}${align[j] ? ` class="a-${align[j]}"` : ''}>${inline(c, ctx)}</${tag}>`;
  const body = rows.slice(2).map((r) => `<tr>${cells(r).map((c, j) => td(c, j, 'td')).join('')}</tr>`).join('\n');
  return `<div class="table-wrap" role="region" tabindex="0" aria-label="${esc('Table: ' + head.map(plain).join(', '))}"><table>\n<thead><tr>${head.map((c, j) => td(c, j, 'th')).join('')}</tr></thead>\n<tbody>\n${body}\n</tbody></table></div>`;
}

function list(lines, i, ctx) {
  const first = RE.item.exec(lines[i]); const indent = first[1].length; const ordered = /\d/.test(first[2]);
  const items = []; let cur = null; let j = i;
  for (; j < lines.length; j++) {
    const l = lines[j]; const m = RE.item.exec(l);
    if (!l.trim()) {
      let k = j + 1; while (k < lines.length && !lines[k].trim()) k++;
      if (k >= lines.length) break;
      const n = RE.item.exec(lines[k]); const ind = lines[k].match(/^\s*/)[0].length;
      if ((n && n[1].length === indent && /\d/.test(n[2]) === ordered) || ind > indent) { cur.body.push(''); continue; }
      break;
    }
    if (m && m[1].length === indent) {
      if (/\d/.test(m[2]) !== ordered) break;
      cur = { num: parseInt(m[2], 10), body: [m[3]], pad: indent + m[2].length + 1 }; items.push(cur); continue;
    }
    const ind = l.match(/^\s*/)[0].length;
    if (ind > indent) { cur.body.push(l.slice(Math.min(ind, cur.pad))); continue; }
    if (!startsBlock(lines, j) && cur.body[cur.body.length - 1].trim()) { cur.body.push(l.trim()); continue; }
    break;
  }
  const lis = items.map((it) => {
    let h = blocks(it.body, { ...ctx, tight: true });
    if ((h.match(/<p>/g) || []).length === 1 && h.startsWith('<p>')) h = h.replace(/^<p>([\s\S]*?)<\/p>/, '$1');
    return `<li>${h}</li>`;
  }).join('\n');
  const start = ordered && items[0].num !== 1 ? ` start="${items[0].num}"` : '';
  return [ordered ? `<ol${start}>\n${lis}\n</ol>` : `<ul>\n${lis}\n</ul>`, j];
}

// blocks(): Markdown lines to HTML. ctx.visual(kind, html) may swap a table or list for a visual block.
function blocks(lines, ctx) {
  const out = []; let i = 0;
  const swap = (kind, html) => (ctx.visual ? ctx.visual(kind, html) : html);
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    let m;
    if ((m = RE.fence.exec(l))) {
      const body = []; i++;
      while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) body.push(lines[i++]);
      i++;
      const lang = m[1].trim();
      out.push(`<pre tabindex="0"${lang ? ` data-lang="${esc(lang)}"` : ''}><code>${esc(body.join('\n'))}</code></pre>`);
      continue;
    }
    if ((m = RE.heading.exec(l))) {
      if (m[1].length === 2) ctx.section = plain(m[2]);
      const forced = m[1].length === 1 && ctx.h1Id ? ctx.h1Id : null;
      out.push(heading(m[1].length, m[2], ctx, forced)); i++; continue;
    }
    if (RE.hr.test(l)) { out.push('<hr>'); i++; continue; }
    if (isTable(lines, i)) {
      const rows = []; while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(lines[i++]);
      out.push(swap('table', table(rows, ctx))); continue;
    }
    if (RE.quote.test(l)) {
      const q = []; while (i < lines.length && RE.quote.test(lines[i])) q.push(lines[i++].replace(/^\s*> ?/, ''));
      out.push(`<blockquote>\n${blocks(q, { ...ctx, visual: null })}\n</blockquote>`); continue;
    }
    if (RE.item.test(l)) {
      const [h, j] = list(lines, i, { ...ctx, visual: null }); i = j;
      out.push(swap(h.startsWith('<ol') ? 'ol' : 'ul', h)); continue;
    }
    const para = [l.trim()]; i++;
    while (i < lines.length && lines[i].trim() && !startsBlock(lines, i)) para.push(lines[i++].trim());
    out.push(`<p>${inline(para.join('\n'), ctx)}</p>`);
  }
  return out.join('\n');
}

// ---------- visual blocks (from a companion JSON) ----------
const fields = (fs, ctx) => `<dl class="fields">${fs.map((f) => `<div><dt>${esc(f.label)}</dt><dd>${f.html ?? inline(String(f.text), ctx)}</dd></div>`).join('')}</dl>`;
const VISUALS = {
  cards: (v, ctx) => `<ul class="cards lanes">${v.items.map((it) => `<li class="card">${it.badge ? `<span class="badge">${esc(it.badge)}</span>` : ''}<p class="card-title">${inline(it.title, ctx)}</p>${fields(it.fields || [], ctx)}</li>`).join('')}</ul>`,
  steps: (v, ctx) => `<ol class="steps">${v.items.map((it) => `<li><span class="step-title">${inline(it.title, ctx)}</span> ${inline(it.text || '', ctx)}</li>`).join('')}</ol>`,
  decisions: (v, ctx) => `<div class="decisions"><p class="decisions-title">${esc(v.title || 'Decisions')}</p><ul>${v.items.map((it) => `<li><strong>${inline(it.title, ctx)}:</strong> ${inline(it.text, ctx)}</li>`).join('')}</ul></div>`,
  options: (v, ctx) => `<ul class="options">${v.items.map((it) => `<li class="option${(it.recommended || it.badge) ? ' recommended' : ''}"><p class="option-head"><span class="option-key">${esc(it.key)}</span> ${inline(it.title, ctx)}</p>${(it.badge || it.recommended) ? `<p class="rec-badge">${esc(it.badge || 'Recommended')}</p>` : ''}${fields(it.fields || [], ctx)}${it.note ? `<p class="option-note">${inline(it.note, ctx)}</p>` : ''}</li>`).join('')}</ul>`,
};
function visualHook(spec, ctx) {
  const used = new Set();
  return (kind, html) => {
    const v = spec.sections.find((s) => ctx.section && ctx.section.startsWith(s.heading) && s.replaces === kind);
    if (!v || used.has(v)) return html;
    used.add(v);
    const what = kind === 'table' ? 'the table' : 'the list';
    return `${VISUALS[v.type](v, ctx)}\n<details class="as-source"><summary>Show ${what} from the Markdown</summary>\n${html}\n</details>`;
  };
}

// ---------- page frame ----------
function toc(ctx, label) {
  const items = [];
  for (const t of ctx.toc) {
    if (t.level === 2 || !items.length) items.push({ t, kids: [] });
    else items[items.length - 1].kids.push(t);
  }
  const a = (t) => `<a href="#${t.id}">${esc(t.text)}</a>`;
  const h = items.map(({ t, kids }) => `<li>${a(t)}${kids.length ? `<ul>${kids.map((k) => `<li>${a(k)}</li>`).join('')}</ul>` : ''}</li>`).join('');
  return `<nav class="toc" aria-label="${label}"><ul>${h}</ul></nav>`;
}

function frame(p, { title, description, body, ctx, sources }) {
  const url = S.origin + BASE + p.out;
  const pageTitle = p.id === 'overview' ? `${M.agent}: ${S.name}` : `${title}: ${M.agent}`;
  const d = esc(description);
  const nav = M.pages.map((q) => `<li><a href="${BASE + q.out}"${q === p ? ' aria-current="page"' : ''}>${esc(q.nav)}</a></li>`).join('');
  const crumbs = [...M.breadcrumb.map((c) => (c.href ? `<li><a href="${esc(c.href)}">${esc(c.title)}</a></li>` : `<li>${esc(c.title)}</li>`)),
    p.id === 'overview' ? `<li aria-current="page">${esc(M.area_title)}</li>` : `<li><a href="${BASE}">${esc(M.area_title)}</a></li><li aria-current="page">${esc(p.nav)}</li>`].join('');
  const hasToc = ctx.toc.length > 1 && p.toc;
  if (hasToc) body = body.replace(/(<\/h1>)/, `$1\n<details class="toc-m"><summary>On this page</summary>${toc(ctx, 'On this page')}</details>`);
  const src = sources.map((f) => `<a href="${BASE + f}">${esc(f)}</a>`).join(', ');
  const from = p.kind === 'json' ? 'JSON' : p.kind === 'overview' ? 'Markdown and JSON' : 'Markdown';
  return `<!doctype html>
<html lang="${S.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(pageTitle)}</title>
<meta name="description" content="${d}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(S.name)}">
<meta property="og:locale" content="${S.locale}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:title" content="${esc(pageTitle)}">
<meta property="og:description" content="${d}">
<meta property="og:image" content="${S.origin + S.image}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(S.image_alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(pageTitle)}">
<meta name="twitter:description" content="${d}">
<meta name="twitter:image" content="${S.origin + S.image}">
<link rel="canonical" href="${esc(url)}">
<link rel="stylesheet" href="${BASE + M.css}">
</head>
<body class="${hasToc ? 'has-toc' : ''} page-${p.id}">
<a class="skip" href="#main">Skip to content</a>
<header class="site-head">
<div class="wrap head-row"><a class="agent" href="${BASE}">${esc(M.agent)}</a><span class="host">on <a href="/">${esc(S.name)}</a></span></div>
<nav class="wrap area-nav" aria-label="Area pages"><ul>${nav}</ul></nav>
</header>
<nav class="wrap crumbs" aria-label="Breadcrumb"><ol>${crumbs}</ol></nav>
<div class="wrap layout">
<main id="main">
${body}
</main>
${hasToc ? `<aside class="toc-side">${toc(ctx, 'Contents')}</aside>` : ''}
</div>
<footer class="wrap site-foot">
<p>Source: ${src}</p>
<p>Generated from ${from} by <a href="${BASE + M.renderer}">${esc(M.renderer)}</a>, with <a href="${BASE}site.json">site.json</a>.</p>
</footer>
</body>
</html>
`;
}

const newCtx = (p, dir) => ({ json: p.kind === 'json', dir, shift: 0, ids: new Map(), toc: [], tocDepth: p.toc || 0, h1: null });
const firstPara = (md) => { const ls = md.split('\n').map((l) => l.replace(RE.item, '$3')); let i = ls.findIndex((l) => l.trim() && !RE.heading.test(l) && !RE.quote.test(l) && !/^\s*[|`]/.test(l));
  const out = []; while (i >= 0 && i < ls.length && ls[i].trim() && !RE.item.test(ls[i])) out.push(ls[i++]); return clip(plain(out.join(' '))); };

// ---------- renderers per kind ----------
function renderMarkdown(p) {
  const ctx = newCtx(p, '');
  const visuals = p.visuals ? json(p.visuals) : null;
  const parts = p.sources.map((s, i) => {
    const md = read(s.file); ctx.dir = posix.dirname(s.file) === '.' ? '' : posix.dirname(s.file);
    ctx.shift = i === 0 ? 0 : 1; ctx.h1Id = i === 0 ? null : s.id; ctx.section = null;
    ctx.visual = visuals && posix.join(posix.dirname(p.visuals), visuals.source) === s.file ? visualHook(visuals, ctx) : null;
    const h = blocks(md.split('\n'), ctx);
    return i === 0 ? h : `<section class="doc-part" aria-labelledby="${s.id}">\n${h}\n<p class="part-source">Source: <a href="${BASE + s.file}">${esc(s.file)}</a></p>\n</section>`;
  });
  const md0 = read(p.sources[0].file);
  return frame(p, { title: p.title || ctx.h1 || p.nav, description: p.description || firstPara(md0), body: parts.join('\n'), ctx,
    sources: [...p.sources.map((s) => s.file), ...(p.visuals ? [p.visuals] : [])] });
}

function jsonValue(v, ctx) {
  if (v === null || v === undefined) return '<span class="muted">none</span>';
  if (Array.isArray(v)) return v.length ? `<ul class="json-list">${v.map((x) => `<li>${jsonValue(x, ctx)}</li>`).join('')}</ul>` : '<span class="muted">none</span>';
  if (typeof v === 'object') return `<dl class="json">${Object.entries(v).map(([k, x]) => `<div><dt>${esc(k.replace(/_/g, ' '))}</dt><dd>${jsonValue(x, ctx)}</dd></div>`).join('')}</dl>`;
  if (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(v)) return time(v);
  return typeof v === 'string' ? inline(v, ctx) : `<code>${esc(String(v))}</code>`;
}
function renderJson(p) {
  const ctx = newCtx(p, '');
  const title = p.title || p.nav;
  let body = `<h1 id="top">${esc(title)}</h1>\n`;
  for (const s of p.sources) {
    ctx.dir = posix.dirname(s.file) === '.' ? '' : posix.dirname(s.file);
    ctx.toc.push({ level: 2, id: s.id, text: s.file });
    body += `<section class="json-part" aria-labelledby="${s.id}"><h2 id="${s.id}">${esc(s.file)}</h2>\n${jsonValue(json(s.file), ctx)}\n<p class="part-source">Source: <a href="${BASE + s.file}">${esc(s.file)}</a></p></section>\n`;
  }
  const desc = p.description?.from ? String(get(json(p.description.from), p.description.path)) : p.description || title;
  return frame(p, { title, description: clip(desc), body, ctx, sources: p.sources.map((s) => s.file) });
}

function statusValue(f, ctx) {
  let v;
  if (f.line) { const l = read(f.from).split('\n').find((x) => x.startsWith(f.line)); if (!l) return null; v = l.slice(f.line.length).trim(); }
  else v = get(json(f.from), f.path);
  if (v === undefined || v === null || v === '') return null;
  if (f.as === 'badge') return `<span class="state state-${slug(String(v))}">${esc(v)}</span>`;
  if (f.as === 'time') return time(v);
  if (f.as === 'code') return `<code>${esc(v)}</code>`;
  return inline(String(v), ctx);
}
const access = (a = '') => { const k = /^push/i.test(a) ? 'push' : /^read/i.test(a) ? 'read' : 'other'; return `<span class="access access-${k}">${esc(k === 'other' ? 'access' : k)}</span>`; };
function repoNode(r, ctx, cls) {
  const extra = [r.role, r.why, r.status].filter(Boolean).map((t) => `<span class="repo-note">${inline(t, ctx)}</span>`).join('');
  return `<li class="repo ${cls}"><p class="repo-name"><code>${esc(r.repo)}</code>${r.branch ? ` <span class="branch">${esc(r.branch)}</span>` : ''} ${cls === 'planned' ? '<span class="access access-planned">planned</span>' : access(r.access)}</p>${r.access ? `<span class="repo-access">${inline(r.access, ctx)}</span>` : ''}${extra}</li>`;
}
function renderOverview(p) {
  const ctx = newCtx(p, ''); ctx.json = true; // status, cards and map come from JSON
  const h = [];
  const lead = p.lead ? get(json(p.lead.from), p.lead.path) : '';
  h.push(`<h1 id="top">${esc(p.title || M.agent).replace(/([.@])/g, '$1<wbr>')}</h1>`); // break agent names at . and @, not at hyphens
  if (lead) h.push(`<p class="lead">${inline(lead, ctx)}</p>`);
  // Status panel
  const tiles = (p.status || []).map((f) => { const v = statusValue(f, ctx); return v ? `<div class="tile${f.wide ? ' wide' : ''}"><dt>${esc(f.label)}</dt><dd>${v}</dd></div>` : ''; }).join('');
  if (tiles) h.push(`<section aria-labelledby="status"><h2 id="status">Status</h2><dl class="status">${tiles}</dl></section>`);
  // Waiting-on cards
  if (p.waiting) {
    const w = p.waiting; const items = get(json(w.from), w.path) || [];
    if (items.length) h.push(`<section aria-labelledby="waiting"><h2 id="waiting">${esc(w.title)}</h2><ul class="cards waits">${items.map((it) => `<li class="card wait"><p class="card-title">${inline(String(get(it, w.card_title)), ctx)}</p>${fields(w.fields.map((f) => ({ label: f.label, html: f.as === 'time' ? time(get(it, f.path)) : inline(String(get(it, f.path) ?? ''), ctx) })), ctx)}</li>`).join('')}</ul></section>`);
  }
  // Repository map
  if (p.repos) {
    const r = p.repos; const d = json(r.from); const home = get(d, r.home);
    const work = (get(d, r.work) || []).map((x) => repoNode(x, ctx, 'work')).join('');
    const planned = (get(d, r.planned) || []).map((x) => repoNode(x, ctx, 'planned')).join('');
    h.push(`<section aria-labelledby="repos"><h2 id="repos">${esc(r.title)}</h2><div class="repo-map">
<div class="repo home"><p class="repo-name"><span class="badge">home</span> <code>${esc(home.repo)}</code> <span class="branch">${esc(home.branch || '')}</span> ${access(home.access)}</p>${home.area ? `<span class="repo-note">area <code>${esc(home.area)}</code></span>` : ''}</div>
<ul class="repo-branches">${work}${planned}</ul></div></section>`);
  }
  // Page cards
  const cards = M.pages.filter((q) => q !== p).map((q) => {
    const src = q.sources[0].file; const desc = q.kind === 'json' ? (q.description?.from ? get(json(q.description.from), q.description.path) : '') : firstPara(read(src));
    return `<li><a class="page-card" href="${BASE + q.out}"><span class="card-title">${esc(q.nav)}</span><span class="card-desc">${esc(clip(String(desc), 160))}</span></a></li>`;
  }).join('');
  h.push(`<section aria-labelledby="pages"><h2 id="pages">Pages</h2><ul class="page-cards">${cards}</ul></section>`);
  // now.md
  for (const s of p.sources) {
    ctx.dir = posix.dirname(s.file) === '.' ? '' : posix.dirname(s.file); ctx.shift = 1; ctx.h1Id = s.id; ctx.json = false;
    h.push(`<section class="doc-part" aria-labelledby="${s.id}">\n${blocks(read(s.file).split('\n'), ctx)}\n<p class="part-source">Source: <a href="${BASE + s.file}">${esc(s.file)}</a></p>\n</section>`);
  }
  const description = clip(plain(String(lead || firstPara(read(p.sources[0].file)))));
  return frame(p, { title: p.title, description, body: h.join('\n'), ctx, sources: [...p.sources.map((s) => s.file), ...(p.data || [])] });
}

const KINDS = { markdown: renderMarkdown, json: renderJson, overview: renderOverview };
for (const p of M.pages) {
  const html = KINDS[p.kind](p);
  const file = join(area, p.out, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  console.log(`wrote ${relative(process.cwd(), file)}`);
}
if (!existsSync(join(area, M.css))) console.log(`note: ${M.css} is missing`);
