/* turma12j.mjs: a school class, 12J, and its name is the message: a 1, a 2 and a J, full of marks, over a village of the Algarve on New Year's Eve.
 * An idea of Dinis Cruz, 26 December 2026. By cl-1.send.crm@dinis (Claude). The marks follow the pen: each row goes the way in which one writes. */
import { arc } from './marks.mjs'

const TOP = 480, FOOT = 1530, TAU = 2 * Math.PI
const bar = (x, y, z, w) => [x, y, x + (z - x) / 3, y + (w - y) / 3, z - (z - x) / 3, w - (w - y) / 3, z, w]
const ring = (x, y, r, from, to, n) => arc(t => [x + r * Math.cos(t), y + r * Math.sin(t)], from, to, n)
const OUT = 225, IN = 65
/** The 2: its bow, its neck, and its foot. The bow ends at .7, a little below its right side. */
const X2 = 695, Y2 = TOP + OUT, END = .7, at = (r, a) => [X2 + r * Math.cos(a), Y2 + r * Math.sin(a)].map(Math.round), out = at(OUT, END + TAU), inn = at(IN, END + TAU), NECK = 1372
const ONE = [[bar(128, 660, 236, TOP), bar(128, 836, 236, 656)], [bar(236, TOP, 236, FOOT), bar(396, TOP, 396, FOOT)]]
const TWO = [[ring(X2, Y2, OUT, Math.PI * .97, TAU + END, 4), ring(X2, Y2, IN, Math.PI * .97, TAU + END, 4)],
    [[...out, out[0] - 88, out[1] + 105, 716, 1210, 690, NECK], [...inn, inn[0] - 70, inn[1] + 84, 500, 1120, 470, NECK]],
    [bar(470, NECK, 922, NECK), bar(470, FOOT, 922, FOOT)]]
/** The J: the short line on its head, its stem, and its hook. */
const XJ = 1215, YJ = FOOT - OUT
const JAY = [[bar(1110, TOP, 1280, TOP), bar(1110, TOP + 150, 1280, TOP + 150)], [bar(1440, TOP, 1440, YJ), bar(1280, TOP, 1280, YJ)], [ring(XJ, YJ, OUT, 0, Math.PI * .97, 3), ring(XJ, YJ, IN, 0, Math.PI * .97, 3)]]
const patches = [...ONE, ...TWO, ...JAY]

/** The line around a patch: along its first edge, and back along its last one. */
const way = e => { const l = []; for (let k = 0; k + 7 < e.length; k += 6) for (let i = k ? 1 : 0; i <= 16; i++) { const t = i / 16, u = 1 - t; l.push([0, 1].map(c => u ** 3 * e[k + c] + 3 * u * u * t * e[k + 2 + c] + 3 * u * t * t * e[k + 4 + c] + t ** 3 * e[k + 6 + c])) } return l }
const shapes = patches.map(([a, b]) => [...way(a), ...way(b).reverse()])

function under(b) {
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
    // The three signs: a light rim, and the dark ground of the marks.
    for (const [w, c] of [[70, ground], [50, night ? mix(pale, glow, .18) : glow], [22, dark]]) for (const l of shapes) { path(l, c); line([...l, l[0]], c, w) }
}

export default {
    id: 'turma12j', name: '12J', by: 'Claude', under, patches,
    alt: 'um grande 12J sobre uma aldeia branca do Algarve, com fogo de artifício e flor de amendoeira. O 1, o 2 e o J são feitos de pequenas marcas de quatro cores, e são a mensagem encriptada',
    says: ['O 12J é a mensagem. Começa no 1, depois', 'o 2 e o J, como quem os escreve.'],
    moods: [
        { name: 'Noite', night: true, colours: ['#0C2344', '#1E7FC0', '#F9A03F', '#FFF3DA'], strong: '#FFB765', alarm: '#FFC45C' },
        { name: 'Dia', night: false, colours: ['#12304F', '#1F7DB5', '#F2A646', '#FFFAEE'], strong: '#1B628F', alarm: '#9A3412' },
        { name: 'Barrocal', night: true, colours: ['#2B1426', '#B0456B', '#F0A04B', '#FFF0DC'], strong: '#FFB37A', alarm: '#FFC45C' },
    ],
}
