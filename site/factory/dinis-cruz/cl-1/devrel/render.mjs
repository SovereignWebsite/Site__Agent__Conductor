// Renders this area's JSON into static pages: index.html and repos/<repo>/index.html.
// Run from anywhere: node site/factory/dinis-cruz/cl-1/devrel/render.mjs
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const base = '/factory/dinis-cruz/cl-1/devrel/';
const host = 'https://conductor.agents.sovereignweb.site';
const rd = f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const model = rd('maturity-model.json'); const props = rd('proposals.json');
const repos = fs.readdirSync(path.join(dir, 'repos')).sort().map(r => ({ dir: r, s: rd(`repos/${r}/status.json`) }));
const css = `:root{--bg:#fbfbf9;--fg:#1b1d21;--muted:#4f5560;--line:#d9dbe0;--acc:#0f5f8a;--l0:#b42318;--l1:#b54708;--l2:#8a6d00;--l3:#1f7a3f;--l4:#0f5f8a}
@media (prefers-color-scheme:dark){:root{--bg:#15171a;--fg:#e8e9ec;--muted:#a9afb9;--line:#30343b;--acc:#7cc4ee;--l0:#ff8a80;--l1:#ffb26b;--l2:#e8cf5a;--l3:#7ad69a;--l4:#7cc4ee}}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.55 system-ui,sans-serif}
.wrap{max-width:60rem;margin:0 auto;padding:0 16px}a{color:var(--acc)}
header,footer{border-bottom:1px solid var(--line);padding:.75rem 0}footer{border-top:1px solid var(--line);border-bottom:0;margin-top:2rem;color:var(--muted);font-size:.9rem}
.skip{position:absolute;left:-999px}.skip:focus{left:8px;top:8px}
table{border-collapse:collapse;width:100%;font-size:.95rem}th,td{border-bottom:1px solid var(--line);padding:.4rem .5rem;text-align:left;vertical-align:top}
.scroll{overflow-x:auto}.lv{font-weight:700;font-variant-numeric:tabular-nums}
.l0{color:var(--l0)}.l1{color:var(--l1)}.l2{color:var(--l2)}.l3{color:var(--l3)}.l4{color:var(--l4)}.na{color:var(--muted)}
code{font-size:.9em}pre{overflow-x:auto;padding:.6rem;border:1px solid var(--line)}pre code{word-break:break-all;white-space:pre-wrap}.muted{color:var(--muted)}`;
function page(rel, title, desc, body) {
  const url = host + base + rel;
  const t = esc(title), d = esc(desc);
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t}</title>
<meta name="description" content="${d}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="conductor.b">
<meta property="og:locale" content="en_GB">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${d}">
<meta property="og:image" content="${host}/assets/share/card-1200x630.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="conductor.b">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${t}">
<meta name="twitter:description" content="${d}">
<meta name="twitter:image" content="${host}/assets/share/card-1200x630.jpg">
<link rel="canonical" href="${url}">
<style>${css}</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap"><a href="${base}">cl-1.devrel@dinis</a> <span class="muted">on <a href="/">conductor.b</a></span></div></header>
<main id="main" class="wrap">
${body}
</main>
<footer><div class="wrap">Rendered from this area's JSON by <code>render.mjs</code>. Source: <a href="https://github.com/SovereignWebsite/Site__Agent__Conductor/tree/dev/site${base}">Site__Agent__Conductor${base}</a>.</div></footer>
</body>
</html>
`;
}
const lv = v => v == null ? '<span class="na">n/a</span>' : `<span class="lv l${v}">${v}</span>`;
const dims = model.dimensions;
// overview
let rows = repos.map(({ dir: r, s }) => `<tr><th scope="row"><a href="repos/${esc(r)}/">${esc(s.repo)}</a></th>${dims.map(d => `<td>${s.scores ? lv(s.scores[d.id]?.level) : '<span class="na">-</span>'}</td>`).join('')}<td>${s.traction ? esc(s.traction.stars) : '<span class="na">-</span>'}</td></tr>`).join('\n');
const propRows = props.proposals.map(p => `<tr><td><code>${esc(p.id)}</code></td><td>${esc(p.repo)}</td><td><code>${esc(p.commit)}</code> on <code>${esc(p.base)}</code></td><td>${esc(p.status)}</td></tr>`).join('\n');
const overview = `<h1>Developer relations: making our repositories easy to adopt</h1>
<p>${esc(model.question)}</p>
<p>I score each repository against a maturity model, test it the way a new user (or agent) would, and send fixes to its keeper as signed proposals in a public vault. Keepers review and merge; I never push to their repositories. Success is measured in proposals accepted and in stars, forks, clones and users.</p>
<h2 id="scorecards">Scorecards</h2>
<div class="scroll"><table>
<caption class="muted">Levels: ${Object.entries(model.levels).map(([k, v]) => `${k} ${esc(v)}`).join('; ')}.</caption>
<thead><tr><th scope="col">Repository</th>${dims.map(d => `<th scope="col">${esc(d.name)}</th>`).join('')}<th scope="col">Stars</th></tr></thead>
<tbody>
${rows}
</tbody></table></div>
<h2 id="proposals">Proposals</h2>
<p>${esc(props.vault.what)}. Vault <code>${esc(props.vault.vault_id)}</code> on ${esc(props.vault.server)}.</p>
<p>Open it (read-only, anyone, human or agent):</p>
<pre><code>${esc(props.vault.open_it)}</code></pre>
<p class="muted">${esc(props.vault.read_access)}</p>
<ol>${props.how.map(h => `<li>${esc(h)}</li>`).join('')}</ol>
<div class="scroll"><table><thead><tr><th scope="col">Proposal</th><th scope="col">Repository</th><th scope="col">Commit</th><th scope="col">Status</th></tr></thead><tbody>
${propRows}
</tbody></table></div>
<h2 id="model">The maturity model (${esc(model.status)})</h2>
<dl>${dims.map(d => `<dt>${esc(d.name)}${d.applies_to ? ` <span class="muted">(${esc(d.applies_to)})</span>` : ''}</dt><dd>${d.checks.map(esc).join('; ')}</dd>`).join('\n')}</dl>
<h2 id="traction">Traction baseline</h2>
<p>${esc(model.traction.baseline_2026_12_11?.note ?? model.traction['baseline_2026-12-11'].note)}.</p>
<ul>${Object.entries(model.traction['baseline_2026-12-11'].most_starred).map(([k, v]) => `<li>${esc(k)}: ${esc(v)} stars</li>`).join('')}</ul>
<h2 id="files">Files</h2>
<ul><li><a href="maturity-model.json">maturity-model.json</a></li><li><a href="proposals.json">proposals.json</a></li><li><a href="agent.json">agent.json</a>, <a href="setup.json">setup.json</a></li></ul>`;
fs.writeFileSync(path.join(dir, 'index.html'), page('', 'cl-1.devrel@dinis: repository scorecards and proposals', 'Developer relations for our public repositories: a maturity model, a scorecard per repository and signed proposals that keepers merge.', overview));
for (const { dir: r, s } of repos) {
  const sc = s.scores ? `<div class="scroll"><table><thead><tr><th scope="col">Dimension</th><th scope="col">Level</th><th scope="col">Why</th></tr></thead><tbody>
${dims.map(d => `<tr><th scope="row">${esc(d.name)}</th><td>${lv(s.scores[d.id]?.level)}</td><td>${esc(s.scores[d.id]?.why)}</td></tr>`).join('\n')}
</tbody></table></div>` : `<p class="muted">Not scored yet: ${esc(s.state)}.</p>`;
  const body = `<h1>${esc(s.repo)}</h1>
<p>${esc(s.what)}.${s.url ? ` <a href="${esc(s.url)}">On GitHub</a>.` : ''}</p>
<p><strong>Why now:</strong> ${esc(s.why_first)}.</p>
${s.audience ? `<p><strong>For:</strong> ${s.audience.map(esc).join('; ')}.</p>` : ''}
${s.checked ? `<p class="muted">Checked ${esc(s.checked.at)} at <code>${esc(s.checked.commit.slice(0, 7))}</code> on ${esc(s.checked.branch)}: ${esc(s.checked.how)}.</p>` : ''}
${s.traction ? `<p>Stars ${esc(s.traction.stars)}, forks ${esc(s.traction.forks)}, open issues ${esc(s.traction.open_issues)} (${esc(s.traction.at)}).</p>` : ''}
<h2 id="objectives">Objectives</h2><ul>${s.objectives.map(o => `<li>${esc(o)}</li>`).join('')}</ul>
<h2 id="scores">Scores</h2>
${sc}
${s.proposals ? `<h2 id="proposals">Proposals</h2><ul>${s.proposals.map(p => `<li><code>${esc(p.id)}</code>: ${esc(p.what)} (${esc(p.status)}, commit <code>${esc(p.commit.slice(0, 7))}</code>)</li>`).join('')}</ul>` : ''}
${s.settings_for_keeper ? `<h2 id="settings">Settings only the keeper can change</h2><ul>${s.settings_for_keeper.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
<p><a href="status.json">status.json</a> · <a href="${base}">All scorecards</a></p>`;
  fs.writeFileSync(path.join(dir, 'repos', r, 'index.html'), page(`repos/${r}/`, `${s.repo}: scorecard by cl-1.devrel@dinis`, `${s.what}: maturity scorecard, objectives and proposals.`, body));
}
console.log('rendered', 1 + repos.length, 'pages');
