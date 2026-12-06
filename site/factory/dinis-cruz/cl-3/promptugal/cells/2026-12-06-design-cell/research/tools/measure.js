// Usage: node measure.js <url> <outdir> [label]
// Measures a public front page at 390 and 1280 px and writes <outdir>/measures.json, 390.png, 1280.png.
// No logins, no clicks, no consent acceptance: records what a first-time reader sees.
const { chromium } = require('playwright');
const fs = require('fs');
const [,, url, outdir, label] = process.argv;
const VIEWS = [{ w: 390, h: 844 }, { w: 1280, h: 800 }];

function inPage() {
  const vh = window.innerHeight, vw = window.innerWidth;
  const abs = el => { const r = el.getBoundingClientRect(); return { top: Math.round(r.top + scrollY), bottom: Math.round(r.bottom + scrollY), h: Math.round(r.height), w: Math.round(r.width) }; };
  const vis = el => { const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return s.display !== 'none' && s.visibility !== 'hidden' && r.height > 0 && r.width > 0; };
  const txt = el => (el.innerText || '').replace(/\s+/g, ' ').trim();
  const inChrome = el => !!el.closest('header, nav, footer, aside, [role=banner], [role=navigation], [role=contentinfo], [class*=consent], [id*=consent], [class*=cookie], [id*=cookie]');
  // headings
  const heads = [...document.querySelectorAll('h1,h2,h3')].filter(vis).map(h => ({ tag: h.tagName, text: txt(h).slice(0, 110), chrome: inChrome(h), fs: Math.round(parseFloat(getComputedStyle(h).fontSize)), ...abs(h) })).filter(h => h.text.length > 0);
  const story = heads.find(h => !h.chrome && h.text.length > 24 && h.top > 0 && h.fs >= 22) || heads.find(h => !h.chrome && h.text.length > 24 && h.top > 0) || null;
  const firstLabel = heads.find(h => !h.chrome && h.top > 0) || null;
  // top chrome: fixed/sticky or static bars in first 400px that look like header/nav
  const bars = [...document.querySelectorAll('header, nav, [role=banner], [role=navigation]')].filter(vis).map(el => ({ tag: el.tagName.toLowerCase(), id: el.id || '', cls: (el.className && el.className.toString().slice(0, 40)) || '', pos: getComputedStyle(el).position, ...abs(el) })).filter(b => b.top < 350 && b.h < 400 && b.w > vw * 0.5);
  // dedupe nested bars: keep outermost
  const outer = bars.filter(a => !bars.some(b => b !== a && b.top <= a.top && b.bottom >= a.bottom && (b.h > a.h)));
  const chromeBottom = outer.length ? Math.max(...outer.map(b => b.bottom)) : 0;
  // blocks: children of main (or body), skipping tiny ones
  const root = document.querySelector('main') || document.body;
  let kids = [...root.children].filter(vis);
  if (kids.length < 3 && kids[0]) kids = [...kids[0].children].filter(vis);
  const blocks = kids.map(k => { const h = k.querySelector('h1,h2,h3'); return { tag: k.tagName.toLowerCase(), id: k.id || '', cls: (k.className && k.className.toString().slice(0, 50)) || '', heading: h ? txt(h).slice(0, 70) : '', ...abs(k) }; }).filter(b => b.h > 40).slice(0, 40);
  // images
  const imgs = [...document.images];
  const visImgs = imgs.filter(vis);
  const firstScreenImgs = visImgs.filter(i => i.getBoundingClientRect().top < vh);
  // freshness
  const times = [...document.querySelectorAll('time')].map(t => t.getAttribute('datetime') || txt(t)).filter(Boolean);
  const bodyText = document.body.innerText || '';
  const fresh = [];
  const rx = /(updated|atualizad|mis[e]? à jour|last updated|nothing new|published|hoje|today|ago|há \d+|il y a|\d+\s?(min|minutes|hours?|horas?|h)\b)/ig;
  let m; let n = 0; while ((m = rx.exec(bodyText)) && n < 12) { fresh.push(bodyText.slice(Math.max(0, m.index - 30), m.index + 50).replace(/\s+/g, ' ')); n++; }
  // consent / paywall / overlay
  const overlays = [...document.querySelectorAll('body *')].filter(el => { const s = getComputedStyle(el); if (s.position !== 'fixed' && s.position !== 'sticky') return false; const r = el.getBoundingClientRect(); return r.width > vw * 0.6 && r.height > vh * 0.25 && r.top < vh && vis(el); }).map(el => ({ tag: el.tagName.toLowerCase(), id: el.id, cls: (el.className && el.className.toString().slice(0, 40)) || '', text: txt(el).slice(0, 140), ...abs(el) }));
  const lower = bodyText.toLowerCase();
  const consentHints = ['accept all', 'reject all', 'aceitar', 'rejeitar', 'tout accepter', 'accepter', 'we value your privacy', 'cookies', 'consent', 'privacy settings', 'agree'].filter(k => lower.includes(k));
  const paywallHints = ['subscribe', 'subscri', 'assine', 'abonne', 'sign in to read', 'premium', 'paywall'].filter(k => lower.includes(k));
  const navLinks = [...document.querySelectorAll('nav a, header a')].filter(vis).length;
  const videos = [...document.querySelectorAll('video, iframe[src*=youtube], iframe[src*=vimeo]')].filter(vis).map(v => ({ tag: v.tagName.toLowerCase(), src: (v.currentSrc || v.src || '').slice(0, 80), ...abs(v) }));
  const links = document.querySelectorAll('a[href]').length;
  return {
    title: document.title, lang: document.documentElement.lang || '', viewport: { w: vw, h: vh },
    page_height_px: Math.round(document.documentElement.scrollHeight),
    page_height_screens: +(document.documentElement.scrollHeight / vh).toFixed(1),
    chrome_bottom_px: chromeBottom, chrome_bars: outer,
    chrome_share_of_first_screen_pct: Math.round(Math.min(chromeBottom, vh) / vh * 100),
    lead_story: story, first_section_heading: firstLabel, headings_first10: heads.slice(0, 10),
    blocks, images_total: imgs.length, images_visible: visImgs.length, images_first_screen: firstScreenImgs.length,
    images_lazy: imgs.filter(i => i.loading === 'lazy').length,
    time_elements: times.length, time_newest_samples: times.slice(0, 5),
    freshness_phrases: fresh, nav_links: navLinks, links_total: links, videos,
    overlays, consent_hints: consentHints, paywall_hints: paywallHints,
    text_chars: bodyText.length
  };
}

(async () => {
  fs.mkdirSync(outdir, { recursive: true });
  const browser = await chromium.launch();
  const out = { url, label: label || url, captured_utc: new Date().toISOString(), views: {}, notes: [] };
  for (const v of VIEWS) {
    const ctx = await browser.newContext({ viewport: { width: v.w, height: v.h }, deviceScaleFactor: 1, userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36 PrompTugal-design-research' });
    const page = await ctx.newPage();
    let reqs = 0, bytes = 0, byType = {}, failed = 0;
    page.on('response', async r => { try { reqs++; const b = await r.body(); bytes += b.length; const t = r.request().resourceType(); byType[t] = (byType[t] || 0) + b.length; } catch (e) { failed++; } });
    const t0 = Date.now(); let status = null, err = null;
    try { const resp = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 }); status = resp && resp.status(); } catch (e) { err = String(e.message).split('\n')[0]; }
    const tDom = Date.now() - t0;
    try { await page.waitForLoadState('load', { timeout: 20000 }); } catch (e) {}
    const tLoad = Date.now() - t0;
    await page.waitForTimeout(3500);
    let m = null;
    try { m = await page.evaluate(inPage); } catch (e) { err = err || String(e.message).split('\n')[0]; }
    try { await page.screenshot({ path: `${outdir}/${v.w}.png`, clip: { x: 0, y: 0, width: v.w, height: v.h * 2 }, fullPage: true }); } catch (e) { err = err || 'screenshot: ' + String(e.message).split('\n')[0]; }
    out.views[v.w] = { http_status: status, error: err, dom_content_loaded_ms: tDom, load_event_ms: tLoad, requests: reqs, bytes_transferred_approx: bytes, kb: Math.round(bytes / 1024), kb_by_type: Object.fromEntries(Object.entries(byType).map(([k, x]) => [k, Math.round(x / 1024)])), measures: m };
    await ctx.close();
  }
  await browser.close();
  fs.writeFileSync(`${outdir}/measures.json`, JSON.stringify(out, null, 2));
  const s = out.views[390].measures, d = out.views[1280].measures;
  console.log(JSON.stringify({ url, st: [out.views[390].http_status, out.views[1280].http_status], err: [out.views[390].error, out.views[1280].error], m390: s && { chrome: s.chrome_bottom_px, lead: s.lead_story && s.lead_story.top, imgs: s.images_total, kb: out.views[390].kb, ov: s.overlays.length }, m1280: d && { chrome: d.chrome_bottom_px, lead: d.lead_story && d.lead_story.top, imgs: d.images_total, kb: out.views[1280].kb, ov: d.overlays.length } }));
})();
