/* scenes.mjs: what is behind the letters. The reader looks at none of it. To add a scene: a mood with four colours from dark to light, and paint(b). b is the brush of send.sgit.ai.
 * Leave alone: the four corner marks, the band above, and what is under y 1690. The letters are painted over the scene. */
const TAU = 2 * Math.PI;
const box = (b, x, y, w, h, c) => { b.ctx.fillStyle = c; b.ctx.fillRect(x, y, w, h); };
const stars = (b, n, most = 1100) => { const { rand, clear, dot, mix, ground, colours } = b; for (let i = 0; i < n; i++) { const x = 30 + rand() * 1540, y = 450 + rand() * (most - 450); if (clear(x, y, 6)) dot(x, y, 1.4 + rand() ** 3 * 3.2, mix(ground, colours[3], .35 + .5 * rand())); } };
const glow = (b, from, c, most) => { for (let i = 1; i < 7; i++) box(b, 0, from + i * (1690 - from) / 7, 1600, (1690 - from) * (7 - i) / 7, b.mix(b.ground, c, most * i / 6)); };

const london = {
  name: 'London at night', high: 800, mood: { name: 'London', night: true, colours: ['#10182F', '#C6344D', '#F3B24B', '#FFF5DF'], strong: '#FFB65C', alarm: '#FFC45C' },
  paint(b) {
    const { mix, colours: [dark, red, gold, pale], ground, path, line, dot, clear, ctx } = b; stars(b, 90); glow(b, 1150, red, .32);
    const far = mix(dark, red, .3), near = mix(dark, pale, .1), lit = gold;
    // Agents: points that talk to each other.
    const net = [[60, 560], [46, 760], [70, 980], [1548, 560], [1530, 790], [1552, 1010], [800, 470], [460, 470], [1130, 470]];
    for (const [i, j] of [[0, 1], [1, 2], [3, 4], [4, 5], [6, 7], [6, 8]]) line([net[i], net[j]], mix(ground, gold, .35), 3); for (const p of net) if (clear(...p, 4)) { dot(...p, 11, mix(ground, gold, .45)); dot(...p, 6, gold); }
    // Far away: blocks, a glass tower, and a round tower.
    for (const [x, w, h] of [[0, 90, 190], [84, 70, 130], [420, 80, 210], [640, 90, 160], [1010, 70, 230], [1090, 80, 180], [1420, 90, 160], [1520, 90, 230]]) box(b, x, 1690 - h, w, h, far);
    path([[884, 1690], [930, 1270], [944, 1270], [990, 1690]], mix(far, pale, .16)); path([[1180, 1690], [1172, 1520], [1196, 1400], [1216, 1370], [1236, 1400], [1260, 1520], [1252, 1690]], mix(far, pale, .1));
    // The great wheel.
    const X = 300, Y = 1530, R = 142; for (let i = 0; i < 16; i++) { const a = i * TAU / 16; line([[X, Y], [X + R * Math.cos(a), Y + R * Math.sin(a)]], mix(ground, pale, .32), 2); }
    ctx.strokeStyle = mix(ground, pale, .7); ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(X, Y, R, 0, TAU); ctx.stroke(); for (let i = 0; i < 16; i++) { const a = i * TAU / 16; dot(X + (R + 7) * Math.cos(a), Y + (R + 7) * Math.sin(a), 8, i % 2 ? red : gold); } line([[X, Y], [X - 58, 1690]], mix(ground, pale, .6), 8); line([[X, Y], [X + 58, 1690]], mix(ground, pale, .6), 8);
    // The clock tower.
    const C = 566, stone = mix(gold, dark, .42), shade = mix(stone, dark, .3); box(b, C - 34, 1372, 68, 318, stone); box(b, C + 12, 1372, 22, 318, shade); box(b, C - 42, 1360, 84, 90, stone); dot(C, 1405, 32, pale); line([[C, 1405], [C, 1381]], dark, 5); line([[C, 1405], [C - 3, 1388]], dark, 6);
    path([[C - 44, 1360], [C - 26, 1318], [C + 26, 1318], [C + 44, 1360]], shade); path([[C - 24, 1318], [C, 1236], [C + 24, 1318]], stone); for (let i = 0; i < 6; i++) box(b, C - 20, 1470 + i * 34, 10, 20, mix(lit, dark, .1));
    // The bridge with two towers.
    const deck = 1624, tower = (x) => { box(b, x - 36, 1470, 72, 220, stone); box(b, x + 14, 1470, 22, 220, shade); for (const s of [-1, 1]) path([[x + s * 36 - 11, 1472], [x + s * 36, 1424], [x + s * 36 + 11, 1472]], stone); path([[x - 28, 1470], [x, 1396], [x + 28, 1470]], shade); path([[x - 17, 1690], [x - 17, 1590], [x, 1566], [x + 17, 1590], [x + 17, 1690]], dark); for (const y of [1494, 1530]) { box(b, x - 20, y, 10, 20, lit); box(b, x + 2, y, 10, 20, lit); } };
    for (const [p, q] of [[[760, 1622], [884, 1484]], [[1328, 1622], [1204, 1484]]]) line(Array.from({ length: 13 }, (_, i) => { const t = i / 12; return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t * t]; }), mix(red, pale, .15), 8);
    box(b, 900, 1492, 300, 12, stone); box(b, 900, 1514, 300, 9, stone); tower(884); tower(1204); box(b, 740, deck, 610, 16, mix(red, pale, .12));
    // The river, and a bus on the way.
    box(b, 0, 1652, 1600, 40, mix(dark, red, .2)); for (let i = 0; i < 34; i++) box(b, b.rand() * 1600, 1660 + b.rand() * 22, 24 + b.rand() * 70, 3, mix(dark, gold, .55));
    box(b, 1010, deck - 46, 86, 46, red); for (let i = 0; i < 4; i++) { box(b, 1016 + i * 19, deck - 41, 14, 12, pale); box(b, 1016 + i * 19, deck - 22, 14, 11, pale); } dot(1028, deck, 7, dark); dot(1078, deck, 7, dark); box(b, 0, 1690, 1600, 4, near);
  },
};
/** The Algarve, from the card of 12J: a white village with its chimneys, almond blossom, and fireworks. */
const algarve = {
  name: 'The Algarve, New Year\'s Eve', high: 1000, mood: { name: 'Algarve', night: true, colours: ['#0C2344', '#1E7FC0', '#F9A03F', '#FFF3DA'], strong: '#FFB765', alarm: '#FFC45C' },
  paint(b) {
    const { colours: [dark, hue, glow, pale], night, ground, mix, dot, path, line, rand, clear, small, ctx } = b
    const box = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h) }
    // The sky gets lighter towards the sea.
    for (const [y, t] of [[1050, .1], [1190, .2], [1310, .32], [1410, .44]]) box(0, y, 1600, 1680 - y, mix(ground, night ? hue : glow, t * (night ? .8 : .5)))
    if (night) for (let i = 0; i < (small ? 30 : 110); i++) { const x = 30 + rand() * 1540, y = 335 + rand() * 800; if (clear(x, y, 6)) dot(x, y, 1.4 + rand() ** 3 * 3.4, mix(ground, pale, .35 + .5 * rand())) }
    // Fireworks for the new year.
    for (const [x, y, r, c] of [[470, 440, 92, glow], [1010, 700, 150, glow], [1010, 1010, 96, pale], [440, 980, 78, hue], [1530, 860, 108, glow], [50, 1010, 96, pale]]) for (let i = 0; i < 18; i++) {
        const a = i * TAU / 18 + r, s = i % 2 ? .66 : 1, p = k => [x + r * s * k * Math.cos(a), y + r * s * k * Math.sin(a) + 16 * k * k]
        if (!clear(...p(1), 6)) continue
        line([p(.3), p(.6), p(.9)], mix(ground, c, night ? .62 : .8), 5); dot(...p(1), 6, mix(ground, c, .92))
    }
    // The sea, with the light on it.
    const sea = night ? mix(dark, hue, .5) : mix(hue, pale, .35); box(0, 1492, 1600, 190, sea)
    for (let i = 0; i < 40; i++) { const x = rand() * 1600, y = 1502 + rand() * 60, w = 30 + rand() * 90; box(x, y, w, 4, mix(sea, night ? glow : pale, .45)) }
    // White houses with flat roofs, a band of colour, and the chimneys of the Algarve.
    const wall = night ? mix(pale, dark, .16) : pale, shade = mix(wall, dark, .22), roof = mix(glow, dark, .12), lit = night ? glow : hue
    const house = (x, y, w, band, windows) => { box(x, y, w, 1690 - y, wall); box(x + w * .78, y, w * .22, 1690 - y, shade); box(x, y, w, 10, band); for (const k of windows) { box(x + w * k, y + 20, 22, 24, night ? lit : mix(hue, dark, .3)) } }
    const chimney = (x, y, k) => { const w = 34 * k, h = 78 * k; box(x - w / 2, y - h, w, h, wall); box(x + w * .2, y - h, w * .3, h, shade); box(x - w * .66, y - h * .36, w * 1.32, 6 * k, shade)
        for (let i = 0; i < 4; i++) for (const r of [.5, .72]) box(x - w * .36 + i * w * .2, y - h * r, w * .09, h * .15, dark)
        box(x - w * .66, y - h - 5 * k, w * 1.32, 8 * k, wall); path([[x - w * .5, y - h - 4 * k], [x, y - h - 40 * k], [x + w * .5, y - h - 4 * k]], roof); dot(x, y - h - 42 * k, 5 * k, wall) }
    chimney(300, 1622, .95); chimney(1010, 1606, 1.1); chimney(560, 1634, .9); chimney(1330, 1628, .95)
    house(205, 1616, 210, hue, [.16, .5]); house(415, 1632, 190, roof, [.2, .52]); house(605, 1636, 200, hue, [.3]); house(805, 1622, 140, roof, [.24]); house(945, 1604, 200, hue, [.14, .48]); house(1145, 1640, 130, roof, [.3]); house(1275, 1624, 150, hue, [.2, .5])
    // Almond blossom, from the hills of the Algarve.
    const flower = (x, y, r, a) => { for (let i = 0; i < 5; i++) { const t = a + i * TAU / 5; dot(x + r * .62 * Math.cos(t), y + r * .62 * Math.sin(t), r * .46, mix(pale, night ? glow : hue, night ? .1 : .16)) } dot(x, y, r * .3, mix(glow, hue, .15)); for (let i = 0; i < 5; i++) { const t = a + .6 + i * TAU / 5; dot(x + r * .42 * Math.cos(t), y + r * .42 * Math.sin(t), r * .07, dark) } }
    const wood = night ? mix(dark, glow, .3) : mix(dark, glow, .25), twig = (pts, w) => pts.slice(1).forEach((p, i) => line([pts[i], p], wood, w * (1 - i / pts.length)))
    twig([[-10, 1390], [48, 1310], [70, 1210], [128, 1120], [140, 1030]], 20); twig([[70, 1210], [40, 1130], [52, 1080]], 11); twig([[48, 1310], [120, 1270], [170, 1210]], 12)
    for (const [x, y, r, a] of [[140, 1020, 34, 0], [52, 1072, 30, .5], [176, 1200, 32, .9], [112, 1132, 26, .2], [66, 1216, 30, 1.1], [120, 1276, 24, .4], [36, 1330, 30, .8]]) flower(x, y, r, a)
    twig([[1610, 1330], [1545, 1240], [1540, 1150], [1490, 1070]], 18); twig([[1545, 1240], [1490, 1200]], 10)
    for (const [x, y, r, a] of [[1488, 1062, 32, .3], [1542, 1142, 30, .9], [1492, 1196, 26, .1], [1556, 1236, 30, .6]]) flower(x, y, r, a)
  },
};
const plain = (name, colours, strong) => ({ name, mood: { name, night: true, colours, strong, alarm: '#FFC45C' }, paint(b) { stars(b, 120, 1680); glow(b, 1100, b.colours[1], .4); } });
/** A light one: hills in the morning, with a low sun. */
const morning = {
  name: 'Hills in the morning', high: 860, rim: '#FFFFFF', mood: { name: 'Morning', night: false, colours: ['#1D3557', '#D1495B', '#EDAE49', '#FFF8E7'], strong: '#A8323F', alarm: '#9A3412' },
  paint(b) { const { mix, colours: [dark, red, gold, pale], dot, path, ground } = b; for (let i = 1; i < 6; i++) box(b, 0, 900 + i * 90, 1600, 790 - i * 90, mix(ground, gold, .09 * i)); dot(1180, 1330, 190, mix(ground, gold, .55)); dot(1180, 1330, 140, gold);
    for (const [y, a, f, c] of [[1440, 46, .0042, mix(pale, red, .38)], [1520, 40, .0056, mix(pale, red, .62)], [1600, 32, .0071, mix(red, dark, .45)], [1650, 20, .011, mix(red, dark, .78)]]) path([...Array.from({ length: 81 }, (_, i) => [i * 20, y + a * Math.sin(i * 20 * f + y)]), [1600, 1690], [0, 1690]], c); },
};
export const SCENES = { london, algarve, sky: plain('Night sky, blue', ['#0C2344', '#1E7FC0', '#F9A03F', '#FFF3DA'], '#FFB765'), green: plain('Night sky, green', ['#0E2A22', '#1F8A66', '#F0B64A', '#FFF7E0'], '#7FE0BB'), violet: plain('Night sky, violet', ['#1E1238', '#8E44C9', '#FF9E6D', '#FFF1E0'], '#FFB88F'), morning };
