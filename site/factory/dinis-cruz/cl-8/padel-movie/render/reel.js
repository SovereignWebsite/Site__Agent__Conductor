/* Padel reel renderer: vertical 1080x1920 explainer reels drawn in code, frame by frame.
   Builds on account B's b.padel.studio (Site__Sport__Padel site/studio/assets/padel.js and figures.js), loaded
   unchanged beside this file; this file only adds a theme, per-player colours, glow rings, chips, cones and cards.
   Made by cl-8.padel-movie.conductor@dinis, 4 Dec 2026. A script file sets window.REEL = { beats: [...] } and
   render.mjs calls window.reelFrame(t) for each frame. Safe zones per format.md. */
(function () {
  'use strict';
  const P = window.Padel, W = 1080, H = 1920, FONT = 'Anton, Impact, sans-serif';
  const COL = { yellow: '#FFC93C', cyan: '#3CD7FF', grey: '#8a94a6', white: '#ffffff', ink: '#0B1A33', card: '#121417' };
  const BG = { night: ['#0B1A33', '#123a7a'], warm: ['#7a1630', '#c2334f'], dark: ['#0d0f12', '#1a1d22'], violet: ['#1d1250', '#3a1f8a'] };

  // our theme: the studio's own, re-coloured; transparent background so our scene shows through
  P.THEMES.reel = Object.assign({}, P.THEMES.studio, {
    bg: ['rgba(0,0,0,0)', 'rgba(0,0,0,0)'], surround: 'rgba(8,18,40,.55)', court: '#1D5FD1', inner: '#2468dd',
    glass: 'rgba(170,220,255,.9)', glassFill: 'rgba(160,210,240,.10)', lines: '#ffffff', ball: '#e4f53a', glow: 18,
    team: { A: { fill: COL.yellow, ink: '#000', trail: 'rgba(255,201,60,.35)' }, B: { fill: COL.grey, ink: '#000', trail: 'rgba(138,148,166,.3)' } },
    racket: '#f4f4f4', racketFill: 'rgba(15,15,25,.75)', ballPath: 'rgba(230,255,80,.35)', ballDone: 'rgba(230,255,80,.9)'
  });

  // per-player colour: the studio colours by team; we swap the team colour for the player being drawn
  const proto = P.Renderer.prototype, drawPlayer = proto.drawPlayer;
  proto.drawPlayer = function (v, p) {
    const pl = this.play && this.play.players.find((x) => x.id === p.id), T = this.th;
    if (!pl || !pl.color) return drawPlayer.call(this, v, p);
    const keep = T.team[pl.team]; T.team[pl.team] = { fill: pl.color, ink: '#000', trail: keep.trail };
    if (v.name === 'behind') ring(this.ctx, v, p, pl.color);
    try { return drawPlayer.call(this, v, p); } finally { T.team[pl.team] = keep; }
  };
  function ring(c, v, p, col) {
    const f = v.p(p.x, p.y, 0), r = v.r(p.x, p.y, 0) * 0.55;
    c.save(); c.shadowColor = col; c.shadowBlur = 24; c.strokeStyle = col; c.lineWidth = Math.max(3, r * 0.1);
    c.beginPath(); c.ellipse(f[0], f[1], r, r * 0.34, 0, 0, Math.PI * 2); c.stroke();
    c.globalAlpha = 0.18; c.fillStyle = col; c.fill(); c.restore();
  }

  const cv = document.getElementById('reel'), ctx = cv.getContext('2d');
  const off = document.createElement('canvas'), R = new P.Renderer(off, { theme: 'reel', overlay: false, trails: false });
  const ease = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const back = (x) => { x = Math.max(0, Math.min(1, x)); const s = 1.7; return 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); };

  // ---------- shots ----------
  // behind: the studio's behind view into the court box (y 520..1300); top: its top view, turned upright
  const BOX = { y: 500, h: 820 };
  function shotBehind(play, pt) {
    // drawn 1.3 times larger than the box and cropped, so the figures read on a phone
    const Z = 1.3, ow = Math.round(W * Z), oh = Math.round(BOX.h * Z), dx = (W - ow) / 2, dy = -0.18 * oh;
    off.width = ow; off.height = oh; R.view = 'behind'; if (R.play !== play) R.setPlay(play); R.draw(pt);
    ctx.save(); ctx.beginPath(); ctx.rect(0, BOX.y - 40, W, BOX.h + 80); ctx.clip(); ctx.drawImage(off, dx, BOX.y + dy); ctx.restore(); const v = R.v;
    return (x, y, z = 0) => { const q = v.p(x, y, z); return [q[0] + dx, q[1] + BOX.y + dy]; };
  }
  function shotTop(play, pt, zoom = 1, focusY = 10) {
    const w = Math.round(900 * zoom), h = Math.round(560 * zoom); off.width = w; off.height = h; R.view = 'top'; if (R.play !== play) R.setPlay(play); R.draw(pt);
    const v = R.v, turn = (q) => [q[1] - h / 2, -(q[0] - w / 2)]; // landscape (X, Y) about its centre, turned upright
    const f = turn(v.p(5, focusY)), cx = W / 2 - f[0], cy = BOX.y + BOX.h / 2 + 10 - f[1];
    ctx.save(); ctx.beginPath(); ctx.rect(0, BOX.y + 40, W, BOX.h - 60); ctx.clip();
    ctx.translate(cx, cy); ctx.rotate(-Math.PI / 2); ctx.drawImage(off, -w / 2, -h / 2); ctx.restore();
    return (x, y, z = 0) => { const q = turn(v.p(x, y, z)); return [cx + q[0], cy + q[1]]; };
  }

  // ---------- type ----------
  function outlined(text, x, y, size, fill, align = 'center') {
    ctx.font = `${size}px ${FONT}`; ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
    let s = size; while (ctx.measureText(text).width > 900 && s > 40) { s -= 4; ctx.font = `${s}px ${FONT}`; }
    ctx.save(); ctx.transform(1, 0, -0.12, 1, 0.12 * y, 0); // italic lean
    ctx.lineJoin = 'round'; ctx.lineWidth = s * 0.14; ctx.strokeStyle = 'rgba(0,0,0,.85)'; ctx.strokeText(text, x, y);
    ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 18; ctx.fillStyle = fill; ctx.fillText(text, x, y); ctx.restore();
  }
  function headline(lines, lt, accent) {
    const k = back(lt / 0.35), a = Math.min(1, lt / 0.2);
    ctx.save(); ctx.globalAlpha = a; ctx.translate(W / 2, 400); ctx.scale(0.7 + 0.3 * k, 0.7 + 0.3 * k); ctx.translate(-W / 2, -400);
    outlined(lines[0], W / 2, 360, 96, COL.white);
    if (lines[1]) outlined(lines[1], W / 2, 500, 140, accent);
    ctx.restore();
  }
  function caption(text, key, lt, accent) {
    const a = Math.min(1, Math.max(0, (lt - 0.25) / 0.2)); if (!a) return;
    ctx.save(); ctx.globalAlpha = a;
    const words = text.split(' '), y = 1420; let size = 76, sp, widths, total;
    do { ctx.font = `${size}px ${FONT}`; sp = ctx.measureText(' ').width; widths = words.map((w) => ctx.measureText(w).width); total = widths.reduce((s, w) => s + w, 0) + sp * (words.length - 1); } while (total > 880 && (size -= 2) > 40);
    let x = W / 2 - total / 2;
    words.forEach((w, i) => { outlined(w, x, y, size, key && key.split(' ').includes(w) ? accent : COL.white, 'left'); x += widths[i] + sp; });
    ctx.restore();
  }
  function chip(text, x, y, col, lt, delay) {
    const k = back((lt - delay) / 0.3); if (lt < delay) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(-0.04);
    ctx.font = `40px ${FONT}`; const w = ctx.measureText(text).width + 36, h = 58;
    ctx.fillStyle = col; ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 12; ctx.fillRect(-w / 2, -h, w, h);
    ctx.shadowBlur = 0; ctx.fillStyle = '#0b0b0b'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, -h / 2 + 2);
    ctx.restore();
  }
  function cone(at, angle, col, label, lt) {
    const k = ease(lt / 0.5), r = 170 * k; ctx.save(); ctx.globalAlpha = 0.85;
    const g = ctx.createRadialGradient(at[0], at[1], 10, at[0], at[1], r); g.addColorStop(0, col + 'cc'); g.addColorStop(1, col + '22');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(at[0], at[1]); ctx.arc(at[0], at[1], r, angle - 0.45, angle + 0.45); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.stroke();
    if (label && k > 0.9) { ctx.font = `34px ${FONT}`; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillStyle = col; ctx.fillText(label, at[0], at[1] + 70); }
    ctx.restore();
  }
  function background(name, lt) {
    const b = BG[name] || BG.night, g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, b[0]); g.addColorStop(1, b[1]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalAlpha = 0.07; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; // slow diagonal stripes
    for (let i = -20; i < 40; i++) { const x = i * 90 + (lt * 20) % 90; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x - 700, H); ctx.stroke(); }
    ctx.restore();
  }
  function card(c, lt) {
    const k = back(lt / 0.4), x = 120, y = 600, w = 840, h = 640;
    ctx.save(); ctx.translate(W / 2, y + h / 2); ctx.scale(k, k); ctx.translate(-W / 2, -(y + h / 2));
    ctx.fillStyle = 'rgba(18,20,23,.92)'; ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.fill(); ctx.stroke();
    if (c.kind === 'score') {
      outlined(`SET ${c.set}`, 330, 740, 90, COL.white); outlined(`GAME ${c.game}`, 750, 740, 90, COL.white);
      outlined('LEFT', 330, 880, 70, COL.yellow); outlined('RIGHT', 750, 880, 70, COL.cyan);
      dot(330, 980, COL.yellow); dot(750, 980, COL.cyan);
      if (c.locks != null) { lock(330, 1120, c.locks); lock(750, 1120, c.locks); }
    } else if (c.kind === 'rule') {
      c.rows.forEach((r, i) => {
        const on = lt > 0.3 + i * (c.gap || 0.6), yy = y + 150 + i * 220; if (!on) return;
        const col = r.color === 'cyan' ? COL.cyan : COL.yellow, kk = back((lt - 0.3 - i * (c.gap || 0.6)) / 0.3);
        ctx.save(); ctx.translate(W / 2, yy); ctx.scale(kk, kk); ctx.translate(-W / 2, -yy);
        outlined(r.l, x + 220, yy + 30, 70, COL.white); outlined('→', W / 2 + 20, yy + 30, 70, COL.white); outlined(r.r, x + w - 200, yy + 30, 76, col);
        ctx.restore();
      });
    } else if (c.kind === 'quiz') {
      list(x + 30, y + 40, 370, 'LEFT', COL.yellow, c.left, lt, c.tickLeft);
      list(x + 440, y + 40, 370, 'RIGHT', COL.cyan, c.right, lt, c.tickRight);
    }
    ctx.restore();
  }
  function dot(x, y, col) { ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 30; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 44, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  function lock(x, y, shut) {
    ctx.save(); ctx.strokeStyle = COL.yellow; ctx.fillStyle = COL.yellow; ctx.lineWidth = 12;
    ctx.beginPath(); ctx.arc(x, y - 30 - (shut ? 0 : 26), 34, Math.PI, 0); ctx.stroke(); ctx.fillRect(x - 50, y - 30, 100, 80); ctx.restore();
  }
  function list(x, y, w, title, col, items, lt, tick) {
    ctx.fillStyle = col; ctx.fillRect(x, y, w, 110); ctx.font = `72px ${FONT}`; ctx.fillStyle = '#0b0b0b'; ctx.textAlign = 'center'; ctx.fillText(title, x + w / 2, y + 85);
    items.forEach((it, i) => {
      const on = tick && lt > 0.6 + i * 0.35; ctx.globalAlpha = on ? 1 : 0.35;
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x + 34, y + 175 + i * 90, 18, 0, Math.PI * 2); ctx.fill();
      ctx.font = `44px ${FONT}`; ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.fillText(it, x + 66, y + 192 + i * 90); ctx.globalAlpha = 1;
    });
  }
  function stamp(text) { // the draft and AI-content line, inside the safe zone
    ctx.save(); ctx.font = `30px ${FONT}`; ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.textAlign = 'left'; ctx.fillText(text, 70, 1490); ctx.restore();
  }

  // ---------- the frame ----------
  window.reelFrame = function (t) {
    const beats = window.REEL.beats; let t0 = 0, b = beats[beats.length - 1], lt = 0;
    for (const x of beats) { if (t < t0 + x.d) { b = x; break; } t0 += x.d; } lt = t - t0;
    const accent = b.accent === 'cyan' ? COL.cyan : COL.yellow;
    background(b.bg, t);
    let map = null, ballDraw = null;
    if (b.shot === 'behind' || b.shot === 'top') {
      const pt = (b.from || 0) + lt * (b.speed || 1), play = window.REEL.plays[b.play];
      map = b.shot === 'behind' ? shotBehind(play, pt) : shotTop(play, pt, b.zoom, b.focusY);
      const st = P.sample(play, pt);
      if (b.shot === 'behind' && st.ball) ballDraw = () => { // drawn after the type: a lob rises behind the headline; a bigger, glowing ball with a short trail, readable on a phone
        const sp = b.speed == null ? 1 : b.speed;
        ctx.save(); ctx.shadowColor = '#e4f53a'; ctx.shadowBlur = 20;
        for (let i = 6; i >= 0; i--) { const s2 = P.sample(play, pt - i * 0.05 * Math.max(sp, 0.2)).ball; if (!s2) continue; const q = map(s2.x, s2.y, s2.z);
          ctx.globalAlpha = i ? 0.12 * (7 - i) / 7 : 1; ctx.fillStyle = '#e4f53a'; ctx.beginPath(); ctx.arc(q[0], q[1], i ? 9 : 13, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
      };
      (b.chips || []).forEach((c, i) => { const p = st.players[c.on]; if (!p) return; const q = map(p.x, p.y, 2.3); chip(c.text, q[0] + (c.dx || 0), q[1] - 20 - (c.dy || 0) - i * 0, c.color === 'cyan' ? COL.cyan : COL.yellow, lt, 0.3 + i * 0.35); });
      (b.cones || []).forEach((c) => { const p = st.players[c.on]; if (!p) return; cone(map(p.x, p.y), c.angle, c.color === 'cyan' ? COL.cyan : COL.yellow, c.label, lt); });
      if (b.middle) { const a = map(4.2, 0.5), z = map(5.8, 19.5); ctx.save(); ctx.globalAlpha = 0.25 + 0.15 * Math.sin(lt * 6); ctx.fillStyle = '#fff'; ctx.fillRect(Math.min(a[0], z[0]), Math.min(a[1], z[1]), Math.abs(z[0] - a[0]), Math.abs(z[1] - a[1])); ctx.restore(); }
    } else if (b.shot === 'card') card(b.card, lt);
    headline(b.head, lt, accent);
    caption(b.cap, b.key, lt, accent);
    if (ballDraw) ballDraw();
    stamp(window.REEL.stamp || '');
    if (lt > b.d - 0.12) { ctx.fillStyle = `rgba(255,255,255,${(lt - (b.d - 0.12)) / 0.12 * 0.5})`; ctx.fillRect(0, 0, W, H); } // flash cut
  };
  window.reelDuration = () => window.REEL.beats.reduce((s, b) => s + b.d, 0);
  window.reelReady = (async () => { const f = new FontFace('Anton', 'url(Anton-Regular.ttf)'); await f.load(); document.fonts.add(f); return true; })();
})();
