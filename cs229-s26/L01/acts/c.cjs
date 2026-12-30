// CS229-S26-E01, cues 418–612. Time in original player seconds.
// Coordinates and table encodings traced from the displayed slides, see c.md.
const {
  c,
  W,
  Y,
  C,
  B,
  P,
  G,
  L,
  K,
  mix,
  E,
  win,
  pulse,
  arc,
  prep,
  scope,
  stroke,
  disk,
  line,
  ring,
  brace,
  write,
  label,
  box,
  arrow
} = require('../../core/stage.cjs')
const { createCanvas, Path2D } = require('@napi-rs/canvas')
const { lsa, gene } = require('./c-data.json')
const previous = require('./b.cjs')
const { book, tex } = require('../../core/stage.cjs')
const { drawWrite } = require('../../core/write.cjs')
const orange = '#F25C3B',
  red = '#E84C5C',
  gray = '#B0B8C4',
  tau = Math.PI * 2
const it = { italic: true, weight: 500 },
  left = { align: 'left' },
  right = { align: 'right' }
const sat = a => Math.min(1, Math.max(0, a))
const wave = (t, a, b, d = 1) => win(t, a, b, d)
const frame = (x, y, w, h, color, thick = 3, a = 1) => {
  scope(a, () => {
    c.beginPath()
    c.rect(x, y, w, h)
    stroke(color, thick)
  })
}
function seg(x, y, u, v, col, width, p, a = 1) {
  if (p > 0) line(x, y, mix(x, u, p), mix(y, v, p), col, width, a)
}
function ray(x, y, u, v, col, width, p, a = 1, h = 18) {
  if (p <= 0) return
  arrow(x, y, mix(x, u, p), mix(y, v, p), col, width, a, Math.min(h, Math.hypot(u - x, y - v) * p * 0.45))
}
function side(text, x, y, s, color, a = 1) {
  scope(a, () => {
    c.translate(x, y)
    c.rotate(-Math.PI / 2)
    label(text, 0, 0, s, color)
  })
}
function wordMath(key, x, y, s, t, start, d = 1.3, a = 1) {
  write('c' + key, x, y, s, t, start, start + d, a)
}
function pathEllipse(cx, cy, rx, ry, degrees, col, p, alpha, weight = 5) {
  if (p <= 0 || alpha <= 0) return
  scope(alpha, () => {
    c.beginPath()
    c.ellipse(cx, cy, rx, ry, (degrees * Math.PI) / 180, -Math.PI / 2, tau * p - Math.PI / 2)
    if (p > 0.999) {
      c.closePath()
      scope(0.08, () => {
        c.fillStyle = col
        c.fill()
      })
    }
    stroke(col, weight)
  })
}
async function init() {
  await previous.init()
  const items = [
    ['x', 'x^{(1)}, \\ldots, x^{(n)}', C],
    ['area', '10^3\\,\\mathrm{sq.ft}', W],
    ['word', '\\text{word}', C],
    ['vec', '\\text{vector}', G],
    ['relation', '\\text{relation}', C],
    ['direction', '\\text{direction}', G],
    ['one', '1\\%', Y],
    ['tenth', '0.1\\%', Y],
    ['thousand', '1000', Y],
    ['ls', '\\mathrm{LSA}', Y],
    ['encode', '\\text{encode}', W],
    ['pre', '\\text{Pretraining}', Y],
    ['question', '?', Y],
    ['docs', '\\text{Documents}', G]
  ]
  for (const [id, expr, col] of items) await prep('c' + id, expr, col)
  for (let i = 0; i < 20; i++) await prep('cd' + i, 'd_{' + i + '}', C)
  initHeat()
  initArt()
}
// Supervised housing points in slide-pixel coordinates (origin at crop x=490,y=360).
// Two nearly coincident houses at (384,341) and (390,338) are both present.
const pts = [
  [224, 391],
  [337, 354],
  [384, 341],
  [390, 338],
  [494, 289],
  [494, 236],
  [507, 225],
  [632, 177],
  [683, 201],
  [731, 105],
  [223, 434],
  [332, 427],
  [401, 420],
  [419, 420],
  [508, 406],
  [579, 417],
  [622, 400],
  [626, 412],
  [649, 406],
  [717, 397]
]
function mark(x, y, r, type, col, alpha) {
  scope(alpha, () => {
    if (type === 0) {
      c.beginPath()
      c.moveTo(x, y - 1.14 * r)
      c.lineTo(x + r, y + 0.78 * r)
      c.lineTo(x - r, y + 0.78 * r)
      c.closePath()
      c.fillStyle = col
      c.fill()
      stroke(K, 1.5)
    } else if (type === 1) {
      disk(x, y, r * 0.92, col)
      ring(x, y, r * 0.92, K, 1.6)
    } else {
      line(x - r * 0.72, y - r * 0.72, x + r * 0.72, y + r * 0.72, col, r * 0.39)
      line(x + r * 0.72, y - r * 0.72, x - r * 0.72, y + r * 0.72, col, r * 0.39)
    }
  })
}
// At 19:55 the instructor changes tasks. Keep the input in sight, let
// the supervised output go, and use that very x as the start of the data.
function inputs(t) {
  const last = 1195.4 - 1 / 60
  if (t < 1196.28) scope(1 - E(t, 1195.4, 1196.28), () => previous.network(last, true))
  const m = book.get('cx'),
    p = book.get('bx'),
    g = m.shapes[0],
    first = p.shapes[0]
  if (g.code !== first.code) throw Error('expected x at the start of both expressions')
  const u = E(t, 1195.63, 1197.12)
  const x = 960 + 123 * (g.X * m.scale - m.ox - first.X * p.scale + p.ox)
  const y = 415 + 123 * (g.Y * m.scale - m.oy - first.Y * p.scale + p.oy)
  tex('bx', ...arc([211, 204], [x, y], u, -80, 16), mix(78, 123, u))
  if (t > 1196.98) {
    const s = (t - 1196.98) / (1199.78 - 1196.98)
    drawWrite(c, { ...m, shapes: m.shapes.slice(1) }, 960, 415, 123, 0.05 + 0.95 * s, 1)
  }
}
function house(t) {
  const e = (a, b) => E(t, a, b),
    open = e(1209.5, 1213.7),
    split = e(1221.5, 1225.9),
    zoom = e(1247.7, 1254.5)
  const f = 1 - e(1267.5, 1270),
    h = e(1294.35, 1297.24)
  const graphX = mix(960, 546, split),
    graphY = mix(503, 477, split)
  const secondX = mix(1375, 960, zoom),
    secondY = mix(477, 455, zoom) - h * 38
  const sx = 1.16,
    sy = 1.17,
    rx = mix(sx, 1.77, zoom),
    ry = mix(sy, 1.5, zoom)
  const at = (x, y, dx, dy, a, b) => [x + (a - 474) * dx, y + (b - 273) * dy]
  const coord = (a, b) => at(secondX, secondY, rx, ry, a, b)
  const source = (a, b) => at(graphX, graphY, sx, sy, a, b)
  const title = mix(270, 90, open)
  const details = 1 - e(1211.2, 1212.98) + e(1248.7, 1252.7)
  scope(f * details, () => {
    if (t < 1199.78) inputs(t)
    else wordMath('x', 960, mix(415, 173, open), mix(123, 60, open), t, 1195.63, 4.15, 1 - e(1209.9, 1211.7))
    label('no labels', 960, 613, 58, P, e(1204.32, 1206.3) * (1 - e(1209.6, 1212.1)), it)
    const u = e(1206.25, 1208.77) * (1 - e(1209.6, 1212.1))
    scope(u, () => brace(960, 529, 605, 29, C))
  })
  function axes(cx, cy, dx, dy, opacity) {
    const pos = (x, y) => at(cx, cy, dx, dy, x, y),
      space = E(t, 1273.78, 1276.78)
    const [x, y] = pos(188, 458),
      [u, v] = pos(759, 88)
    scope(opacity, () => {
      line(x, v, x, y, W, 3)
      line(x, y, u, y, W, 3)
      for (let i = 0; i < 5; i++) {
        const [, b] = pos(188, 445 - 80.8 * i)
        line(x - 9, b, x, b, W, 2.5)
        label(String(i * 2), x - 22 - space * 53, b, 28, W, 1, right)
        line(x + 3, b, u, b, W, 1, 0.17)
      }
      for (let i = 1; i <= 6; i++) {
        const [a] = pos(115 + 106 * i, 458)
        line(a, y, a, y + 8, W, 2.5)
        label((i * 0.5).toFixed(1), a, y + 30 + space * 43, 27, W)
      }
      side('lot size', x - 75 - space * 53, cy - 15, 33, C)
      wordMath('area', x + 90, v - 30, 27, t, 1211.5, 1.1)
    })
  }
  axes(graphX, graphY, sx, sy, open * (1 - e(1246, 1249.35)))
  axes(secondX, secondY, rx, ry, e(1224.13, 1227.32))
  const aLbl = e(1211.8, 1214.6) * (1 - e(1245.9, 1248.3))
  scope(aLbl, () => {
    label('supervised', graphX, 104, 52, W, 1, it)
    for (let k = 0; k < 2; k++) {
      const q = pulse(t, 1217.63 + k * 1.2, 2)
      const x = graphX - 213 + k * 221,
        color = k ? orange : B
      mark(x, 195, 16 + q * 5, k, color, 1)
      label(k ? 'townhouse' : 'house', x + 29, 195, 34, color, 1, left)
    }
  })
  label('unsupervised', secondX, 104, 52, W, e(1221.32, 1223.41) * (1 - e(1246.99, 1249.18)), it)
  label('no labels', secondX, 194, 34, C, e(1223.69, 1226.83) * (1 - e(1247, 1248.6)))
  // Copy the actual coordinates across. Only their marking changes.
  for (let i = 0; i < pts.length; i++) {
    const [x, y] = source(...pts[i]),
      [u, v] = coord(...pts[i]),
      k = +(i >= 10),
      color = k ? orange : B
    const p = e(1212 + 0.08 * i, 1214.18 + 0.08 * i),
      beat = pulse(t, 1217.63 + k * 1.2, 2)
    mark(x, y, 12.4 + 4.3 * beat, k, color, p * (1 - e(1246, 1249.35)))
    const z = e(1221.95 + 0.156 * i, 1225.18 + 0.156 * i)
    const [a, b] = arc([x, y], [u, v], z, -24)
    if (z > 0) {
      const q = E(z, 0.28, 0.79)
      mark(a, b, 12.4, k, color, 1 - q)
      const scan = pulse(t, 1238.9 + 0.2 * i, 2.14)
      mark(a, b, 12.3 + 3 * zoom + 4.6 * scan, 2, scan > 0.15 ? Y : C, q)
    }
  }
  const clustering = e(1270.1, 1272.3)
  // Two different groupings, in the order they appear on the projection.
  const redStart = [1276.1, 1276.43, 1276.76],
    blueStart = 1287.3
  const groupFade = 1 - e(1287.32, 1288.52)
  for (let [i, g] of [
    [320, 383, 167, 104],
    [614, 194, 191, 141],
    [666, 398, 178, 61]
  ].entries()) {
    const [x, y] = coord(g[0], g[1])
    pathEllipse(x, y, g[2] * rx, g[3] * ry, 0, red, e(redStart[i], redStart[i] + 1.78), groupFade, 5.6)
  }
  // Preserve tilt and aspect from the two ellipses encircling the same points.
  const ub = e(blueStart, 1289.31),
    vb = e(1287.83, 1289.8)
  const [cx, cy] = coord(488, 258)
  pathEllipse(cx, cy, 569, 123, -24.65, G, ub, 1, 5.7)
  const [px, py] = coord(487, 414)
  pathEllipse(px, py, 540, 71, 0, G, vb, 1, 5.7)
  const last = 1 - e(1304.87, 1307.72)
  scope(h * last, () => {
    label('k-means', 643, 837, 44, C, 1, it)
    label('mixture of Gaussians', 1214, 837, 44, G, 1, it)
  })
}
// Same red-to-green signs as the lecture heatmap. Nine levels of relative colour,
// not measured expression values. Draw once and reveal column intervals.
let heat
function initHeat() {
  heat = createCanvas(1160, 560)
  const g = heat.getContext('2d')
  const ramp = [
    '#FF3651',
    '#DB314B',
    '#AA3348',
    '#754252',
    '#263944',
    '#336957',
    '#299761',
    '#26C778',
    '#38EA84'
  ]
  gene.forEach((row, i) =>
    [...row].forEach((v, j) => {
      g.fillStyle = ramp[+v]
      g.fillRect(j * 10, i * 10, 10, 10)
    })
  )
  g.strokeStyle = 'rgba(0,0,0,0.36)'
  g.lineWidth = 1
  g.beginPath()
  for (let i = 1; i < 56; i++) {
    g.moveTo(0, i * 10)
    g.lineTo(1160, i * 10)
  }
  for (let i = 1; i < 116; i++) {
    g.moveTo(i * 10, 0)
    g.lineTo(i * 10, 560)
  }
  g.stroke()
}
function genes(t) {
  let e = (a, b) => E(t, a, b)
  c.translate(0, -35)
  const x = 336,
    y = 126,
    w = 1276,
    h = 616
  const col = 11
  const b = 0.21 * e(1310.22, 1317.74) + 0.79 * e(1317.91, 1326.14),
    a = e(1308.44, 1309.55)
  side('Genes', mix(801, 233, e(1310.71, 1316.74)), 427, 46, G, a)
  label('Individuals', 974, 812, 48, C, e(1319.1, 1322.4))
  const now = Math.round(1160 * Math.max(0.01, b))
  if (now > 0 && a > 0) {
    const reveal = wave(t, 1311.59, 1317.95, 1.81) + wave(t, 1323, 1327.5, 1.34)
    if (t < 1316.74) {
      const k = e(1310.71, 1316.74),
        u = e(1311.28, 1316.74),
        i = 13
      const x0 = mix(905, x + i * col, k),
        ww = mix(110, col, k)
      const before = i * 10 * u,
        after = Math.max(0, now - 140) * u
      scope(a, () => {
        c.drawImage(heat, 130, 0, 10, 560, x0, y, ww, h)
        if (before > 0) c.drawImage(heat, 130 - before, 0, before, 560, x0 - 1.1 * before, y, 1.1 * before, h)
        if (after > 0) c.drawImage(heat, 140, 0, after, 560, x0 + ww, y, after * 1.1, h)
        frame(x0 - 2, y - 5, ww + 4, h + 10, Y, 4, reveal)
      })
    } else {
      scope(a, () => {
        c.drawImage(heat, 0, 0, now, 560, x, y, now * 1.1, h)
      })
      const j = t < 1318.1 ? 13 : Math.max(0, Math.floor(now / 10) - 1)
      frame(x + 11 * j - 2, y - 5, 15, h + 10, Y, 4, reveal)
    }
    frame(x - 2, y - 2, w + 4, h + 4, W, 2, e(1323.82, 1326.8) * 0.92)
  }
  // Focus on a real column; spreading it sideways preserves each gene's colour.
  let stretch = wave(t, 1316.83, 1323.4, 1.51)
  if (stretch > 0) {
    const source = 13,
      ww = 11 + stretch * 81,
      offset = x + source * col
    c.drawImage(heat, source * 10, 0, 10, 560, offset, y, ww, h)
    frame(offset, y, ww, h, Y, 4, stretch)
    if (now > (source + 1) * 10)
      c.drawImage(
        heat,
        (source + 1) * 10,
        0,
        now - (source + 1) * 10,
        560,
        offset + ww,
        y,
        (now - (source + 1) * 10) * 1.1,
        h
      )
  }
  const spans = [
    [0, 8],
    [8, 22],
    [22, 58],
    [58, 80],
    [80, 99],
    [99, 116]
  ]
  for (let i = 0; i < spans.length; i++) {
    const [a, b] = spans[i]
    const group = wave(t, 1328.4 + 0.43 * i, 1334.49 + 0.43 * i, 1.12)
    const q = i === 2 ? wave(t, 1334.44, 1338.39, 0.91) : i === 5 ? wave(t, 1337.64, 1341.76, 0.98) : 0
    const f = e(1347.76 + 0.32 * i, 1349.15 + 0.32 * i)
    frame(x + a * col, y, (b - a) * col, h, Y, 4.8, Math.max(group * 0.9, q, f * 0.78))
    scope(Math.max(q, f), () => brace(x + ((b + a) / 2) * col, y + h + 5, (b - a) * col - 4, 28, Y))
  }
  for (let j of [0, 9, 23, 57, 62, 71, 79, 98, 115]) {
    const k = e(1327.4 + j * 0.015, 1328.5 + j * 0.015)
    scope(k, () => {
      c.beginPath()
      c.moveTo(x + j * 11 + 5, y)
      c.lineTo(x + j * 11 + 5, y + h)
      c.setLineDash([7, 9])
      stroke(Y, 4, 0.84)
    })
  }
}
// Display the measured row/column arrangements without inventing an LSA algorithm.
const terms =
  'air aliens amnesty arms blood booster defense drug environmental health illegal immigration launch nuclear pollution power shuttle space study treaty'.split(
    ' '
  )
const order = [0, 14, 15, 8, 10, 11, 2, 1, 16, 17, 12, 5, 9, 7, 4, 18, 6, 13, 3, 19]
const indices = terms.map((_, i) => i)
const shades = lsa.map(row =>
  row.map(v => {
    const t = sat((v - 12) / 208)
    return 'rgb(' + [12 + 212 * t, 27 + 206 * t, 43 + 195 * t].map(Math.round).join(',') + ')'
  })
)
// The classroom GIF reorders columns in one glide, waits, then reorders rows.
// Keep the labels attached to the strips. Shorten the visible label run only
// when two labels would collide. The original values travel with their strips.
function layout(p) {
  const pos = indices.map(i => {
    const dest = order.indexOf(i)
    const lag = (0.08 * dest) / 19
    return mix(i, dest, E(p, lag, 0.89 + lag))
  })
  return pos.map((v, i) => {
    const sep = Math.min(...pos.map((u, j) => (j <= i ? 2 : Math.abs(v - u))))
    return [v, E(sep, 0.7, 0.98)]
  })
}
function matrix(t) {
  const e = (a, b) => E(t, a, b)
  const x = 399,
    y = 139,
    dx = 43,
    dy = 35.6
  c.translate(283 * (1 - e(1368.46, 1372.49)), 0)
  const cc = layout(sat((t - 1389.42) / 2.35)),
    rr = layout(sat((t - 1395.19) / 2.94))
  // Show the vacant slots while strips pass one another, never a second copy of their values.
  const relocate = wave(t, 1389.42, 1391.77, 0.43) + wave(t, 1395.19, 1398.13, 0.51)
  if (relocate > 0)
    scope(relocate, () => {
      for (let i = 0; i < 20; i++)
        for (let j = 0; j < 20; j++) frame(x + j * dx + 1.5, y + i * dy + 1.5, dx - 3, dy - 3, '#337898', 1.3)
    })
  const selected = wave(t, 1371.6, 1385.23, 1.18),
    sp = wave(t, 1399.61, 1416.48, 1.5),
    env = wave(t, 1415.56, 1423.29, 1.45)
  const pair = wave(t, 1421.77, 1432.6, 1.32)
  const batch = wave(t, 1361.21, 1369.7, 2.2)
  wordMath('docs', x + dx * 10, 46, 45, t, 1354.3, 2.31)
  const edge = -346 * (1 - e(1353.01, 1354.47))
  side('Words', 98 + Math.max(-242, edge), y + dy * 10, 44, C, e(1353.01, 1354.74))
  for (let j of indices) {
    const [v, visible] = cc[j],
      u = x + dx * (v + 0.5)
    wordMath('d' + j, u, 102, 26, t, 1354.06 + j * 0.08, 1.15, visible)
  }
  for (let i of indices) {
    const [v, visible] = rr[i],
      b = y + dy * (v + 0.5),
      alpha = e(1353.06 + i * 0.08, 1354.83 + i * 0.08)
    const focus = i === 14 ? selected : 0
    const wordColor =
      focus > 0.3
        ? Y
        : order.indexOf(i) < 4 && env + pair > 0.4
          ? G
          : order.indexOf(i) >> 2 === 2 && sp + pair > 0.4
            ? Y
            : W
    label(terms[i], x + edge - 18, b, 27, wordColor, alpha * visible, right)
    for (let j of indices) {
      let [u] = cc[j],
        a = x + dx * (u + 0.5)
      const w = dx - 2,
        h = dy - 2,
        q = e(1353.46 + i * 0.079 + j * 0.093, 1354.9 + i * 0.079 + j * 0.093) * e(1354.04, 1354.54)
      if (q > 0) {
        c.fillStyle = shades[i][j]
        c.fillRect(a - (w * q) / 2, b - (h * q) / 2, w * q, h * q)
      }
    }
  }
  const p = e(1362.17, 1367.58)
  seg(x, 76, x + 20 * dx, 76, G, 3.7, p, batch)
  const colx = x + Math.round(19 * p) * dx
  frame(colx, y, dx, dy * 20, G, 5, batch)
  const unit = wave(t, 1367.4, 1373.28, 1.44)
  frame(x, y, dx, dy * 20, Y, 4, unit)
  // Match the teacher pointing to the dark pollution / d0 intersection.
  scope(selected, () => {
    const sx = x + dx * 0.5,
      sy = y + dy * 14.5
    frame(x, y + 14 * dy, dx, dy, Y, 5)
    const v = e(1372.65, 1375.31)
    const [u, b] = arc([sx, sy], [1560, 490], v, -108),
      s = 18 + 89 * v
    box(u - s, b - s, 2 * s, 2 * s, shades[14][0])
    frame(u - s, b - s, 2 * s, 2 * s, Y, 4)
    label('pollution', 1560, 251, 55, Y, v, it)
    wordMath('d0', 1560, 320, 49, t, 1374.21, 1.16, v)
    const z = e(1376.92, 1378.89)
    for (let i = 0; i < 20; i++) box(1360 + 20 * i, 678, 19, 24, shades[14][i], z)
    frame(1358, 676, 22, 28, Y, 3, z)
  })
  const detail = (r, n, color, alpha, start) => {
    if (alpha < 0.001) return
    const h = 60,
      u = 1595 + (4 - n) * 30,
      b = 335
    scope(alpha, () => {
      for (let j = 0; j < n; j++)
        wordMath('d' + order[r + j], u + (j + 0.5) * h, b - 42, 38, t, start + 0.09 * j, 1)
      for (let i = 0; i < 4; i++) {
        const id = order[r + i],
          v = b + (i + 0.5) * h
        const a = pulse(t, start + 2.09 + i * 0.73, 1.67)
        label(terms[id], u - 17, v, 34, color, 1, { ...right, maxWidth: 260 })
        for (let j = 0; j < n; j++) box(u + j * h + 1, b + i * h + 1, h - 2, h - 2, shades[id][order[r + j]])
        frame(u, b + i * h, h * n, h, Y, 4, a)
      }
      frame(u, b, n * h, 4 * h, color, 4)
    })
  }
  // Two fixed outlines follow the marked block on the actual projection.
  const search = wave(t, 1389.34, 1400.92, 0.95)
  // Open the two horizontal edges while the names move across them.
  const entry = wave(t, 1395.19, 1398.13, 0.45)
  scope(search, () => {
    const left = x - 245,
      right = x - 4,
      top = y + 8 * dy - 3,
      bottom = top + 4 * dy + 6
    line(left, top, left, bottom, Y, 4.6)
    line(right, top, right, bottom, Y, 4.6)
    for (const base of [top, bottom]) {
      line(left, base, mix(right, left + 18, entry), base, Y, 4.6)
      if (entry) line(right, base, right - 7 * entry, base, Y, 4.6)
    }
  })
  for (let [k, n, color, a] of [
    [8, 3, Y, Math.max(sp, pair, search)],
    [0, 4, G, Math.max(env, pair)]
  ]) {
    const u = x + k * dx,
      b = y + k * dy
    frame(u - 2, b - 2, n * dx + 4, 4 * dy + 4, K, 10, a)
    frame(u - 2, b - 2, n * dx + 4, 4 * dy + 4, color, 5.5, a)
  }
  detail(8, 3, Y, sp, 1404.97)
  detail(0, 4, G, env, 1415.89)
  const finale = e(1430.72, 1432.01)
  const caption = e(1422.82, 1423.7) * (1 - e(1429.85, 1430.86))
  scope(pair, () => {
    label('similar words', 1560, 351, 52, W, caption, it)
    label('similar documents', 1560, 522, 51, C, caption, it)
    for (let [r, n, col] of [
      [8, 3, Y],
      [0, 4, G]
    ]) {
      const yy = y + r * dy + dy * 2
      seg(166, yy + dy * 2, 164, yy - dy * 2, col, 5, e(1422.16, 1423.81))
      seg(x + r * dx, 129, x + (r + n) * dx, 129, col, 5, e(1424.11, 1425.8))
    }
  })
  scope(finale, () => {
    wordMath('ls', 1560, 329, 92, t, 1430.95, 2.6)
    label('Latent Semantic', 1560, 467, 54, W, 1, it)
    label('Analysis', 1560, 536, 54, W, 1, it)
  })
}
const countries = ['Italy', 'France', 'Germany'],
  capitals = ['Rome', 'Paris', 'Berlin']
const analogy = [
  [
    [673, 534],
    [1153, 354]
  ],
  [
    [603, 742],
    [1138, 548]
  ],
  [
    [947, 780],
    [1422, 602]
  ]
]
function embeddings(t) {
  const e = (a, b) => E(t, a, b)
  const lift = e(1444.2, 1448.59),
    rel = e(1469.58, 1474),
    wiki = e(1515.64, 1519.43)
  const titleAlpha = e(1440, 1442.75) * (1 - e(1464.62, 1468.6))
  function encode(a, b, y, time, alpha) {
    wordMath(a, 581, y, 69, t, time, 1.51, alpha)
    ray(767, y + 6, 1154, y + 6, W, 4.3, e(time + 0.68, time + 2.5), alpha, 24)
    wordMath('encode', 960, y - 41, 41, t, time + 1.18, 1.59, alpha)
    wordMath(b, 1341, y, 69, t, time + 1.96, 1.94, alpha)
  }
  encode('word', 'vec', 441 - lift * 143 - rel * 207, 1440.22, 1 - wiki)
  encode('relation', 'direction', 219, 1473.34, 1 - wiki)
  // A brace and a row of placeholders convey length without inventing coordinates.
  scope(wave(t, 1449.5, 1465.3, 2.1), () => {
    const u = e(1450.05, 1454.52),
      v = e(1456.77, 1459.8)
    const d = 58 + 14 * v,
      x = 960 - 9.5 * d,
      y = 500
    for (let j = 0; j < 20; j++) {
      const a = E(u, j / 25, (j + 6) / 25)
      if (j === 9 || j === 10) {
        if (j === 9) for (let k = 0; k < 3; k++) disk(960 + 24 * (k - 1), y, 4.7, W, a)
      } else frame(x + j * d - 22, y - 34, 44, 68, G, 3, a)
    }
    const w = 20 * d
    scope(e(1453.23, 1454.95), () => brace(960, 565, w, 42, Y))
    wordMath('thousand', 960, 683, 76, t, 1454.08, 1.68, 1 - e(1456.77, 1457.79))
    label('or longer', 960, 682, 51, Y, e(1457.65, 1459.21), it)
  })
  scope(1 - wiki, () => {
    for (let [i, [[x, y], [u, v]]] of analogy.entries()) {
      const z = e(1466.15 + i * 0.59, 1468.53 + i * 0.59),
        p = e(1478.3 + i * 0.33, 1481.08 + i * 0.33)
      const dest = mix(u - 300, u, rel),
        target = v + 98 * (1 - rel)
      const start = [1488.43, 1498.89, 1499.92][i]
      const motion = e(start, start + [4.98, 2.01, 2.01][i])
      const selected = wave(t, 1484.5, 1499.9, 1.95)
      const a = i === 0 ? 1 : 1 - 0.56 * selected
      const arrival = e(start + 2, start + 5.35)
      const pointOpacity = i === 0 ? 1 - 0.79 * selected * (1 - arrival) : a
      const zoom = pulse(t, 1467.72 + i * 0.67, 2.33)
      disk(dest, target, (14 + zoom * 5) * z, G, z * pointOpacity)
      label(capitals[i], dest + 34, target, 46, G, z * pointOpacity, left)
      disk(x, y, 14, C, p * a)
      label(countries[i], x - 33, y + (i === 2 ? 22 : 0), 46, C, p * a, right)
      ray(x + 20, y - 9, u - 21, v + 9, Y, 6, motion, 1, 24)
      const h = pulse(t, i === 0 ? 1493.95 : start + 1.48, i === 0 ? 5.25 : 2.15)
      ring(u, v, 19 + 10 * h, Y, 3.8, h)
    }
    const direction = wave(t, 1477.38, 1486.68, 2.36) + wave(t, 1502.04, 1515.9, 2.61)
    scope(direction, () => {
      c.setLineDash([7, 13])
      ray(418, 697, 1454, 316, W, 4, e(1477.38, 1480.83), 1, 24)
    })
    const seek = wave(t, 1483.95, 1493.7, 1.96)
    wordMath('question', 1108, 295, 59, t, 1485.71, 1.1, seek)
    ring(673, 534, 29, C, 3.5, seek)
    label('Word2vec', 208, 335, 41, B, e(1509.6, 1512.44), it)
    label('GloVe', 208, 410, 41, L, e(1511.98, 1514.76), it)
  })
}
// Trace the lecturer's visual joke by hand, one letter at a time.
const corpusWord = [
  'M28 -16 C35 -35 18 -32 9 -18 C-6 8 16 9 33 -7',
  'M53 -23 C38 -34 22 -1 37 2 C47 5 58 -16 51 -23 C42 -31 47 -11 65 -19',
  'M62 -12 Q 70 -42 67 -22 L60 1 Q71 -29 88 -25',
  'M97 -26 L79 33 Q85 -15 108 -24 C126 -32 114 10 96 1 L122 -8',
  'M133 -24 C114 10 136 8 151 -23 Q136 14 158 -7',
  'M180 -23 C165 -30 155 -17 170 -9 C190 7 140 7 163 0 Q178 -3 191 -13'
]
function corpus(t) {
  const e = (a, b) => E(t, a, b)
  const joke = e(1531.43, 1532.77),
    shift = e(1538.4, 1541.76)
  label('2014, 2015', 960, 387 - 156 * e(1521.35, 1525.32), 54, C, wave(t, 1517.61, 1531.3, 2.3), it)
  label('unlabeled data', 960, 620 + 146 * e(1523.15, 1526.23), 50, G, wave(t, 1521.62, 1540.03, 2.38), it)
  const alpha = e(1524.54, 1527.55)
  const mid = 407 - 144 * shift
  label('Wikipedia', 960, mid, 105, W, alpha, {})
  label('the free', 802, mid + 103, 48, W, alpha, { ...it, ...right })
  label('encyclopedia', 828, mid + 103, 48, W, alpha, { ...it, ...left })
  seg(823, mid + 115, 1165, mid + 89, red, 6, joke)
  const written = sat((t - 1531.99) / 2.74)
  scope(written > 0 ? 1 : 0, () => {
    c.translate(1197, mid + 103)
    c.rotate(-0.112)
    c.scale(1.3, 1.3)
    c.strokeStyle = Y
    c.lineWidth = 4.5
    for (let i = 0; i < corpusWord.length; i++) {
      const p = sat(written * 6 - i)
      if (p > 0) c.stroke(new Path2D(corpusWord[i]).trim(0, p, false))
    }
  })
  const q = e(1544.09, 1545.38)
  wordMath('one', 753, 602, 93, t, 1542.21, 1.71)
  label('or', 952, 604, 50, W, q, it)
  wordMath('tenth', 1164, 602, 93, t, 1544.66, 1.8)
}
// The two examples use different observations and different row variables.
// Keep the table outline, withdrawing the gene measurements before the
// first word count appears. There is no correspondence between cells.
function tableChange(t) {
  const a = E(t, 1352.32, 1353.01),
    r = E(t, 1353.01, 1354.47)
  const x = mix(336, 682, r),
    y = mix(91, 139, r),
    w = mix(1276, 860, r),
    h = mix(616, 712, r)
  const fraction = 1 - E(t, 1353.01, 1354.04)
  if (fraction > 0) {
    c.drawImage(heat, 0, 0, 1160 * fraction, 560, x, y, w * fraction, h)
  }
  scope(1 - a, () => genes(t))
  // Withdraw the temporary frame once the shape of the second table is visible.
  frame(x - 2, y - 2, w + 4, h + 4, W, 2, 0.92 * a * (1 - E(t, 1355.71, 1357.88)))
  if (t > 1353.01) scope(1, () => matrix(t))
}
function draw(t) {
  const e = (a, b) => E(t, a, b)
  if (t < 1309.47) scope(1 - e(1308.26, 1309.45), () => house(t))
  if (t > 1307.8 && t <= 1352.32) scope(1, () => genes(t))
  if (t > 1352.32 && t < 1357.88) tableChange(t)
  if (t >= 1357.88 && t < 1441.9) scope(1 - e(1439.81, 1440.93), () => matrix(t))
  if (t > 1439.92 && t < 1520) embeddings(t)
  if (t > 1517.8 && t < 1551) scope(1 - e(1548.68, 1550.89), () => corpus(t))
  if (t > 1548.86 && t < 1665.8) scope(1 - e(1662.84, 1665.66), () => language(t))
  if (t > 1663) diffusion(t)
}
module.exports = { init, draw }
// Return to the very same two examples when the lecturer steps back one slide.
function recall(t) {
  const e = (a, b) => E(t, a, b),
    split = e(1579.1, 1581.83)
  for (let i = 0; i < 3; i++) {
    const x = 960 - 445 * split,
      y = 292 + 174 * i
    const fade = e(1572.15 + i * 0.39, 1574.21 + i * 0.39)
    label(countries[i], x - 173, y + 40, 45, C, fade, right)
    label(capitals[i], x + 175, y - 40, 45, G, fade, left)
    ray(x - 137, y + 39, x + 129, y - 41, Y, 5, e(1573.04 + i * 0.56, 1575.52 + i * 0.56), 1, 22)
  }
  let u = 1342,
    v = 325
  const a = e(1580.55, 1582.36)
  for (let i = 0; i < 4; i++) {
    label(terms[order[i + 8]], u - 25, v + 94 * i + 47, 38, Y, a, right)
    for (let j = 0; j < 3; j++) {
      box(u + 94 * j + 1, v + 94 * i + 1, 92, 92, shades[order[i + 8]][order[j + 8]], a)
    }
  }
  for (let i = 0; i < 3; i++)
    wordMath('d' + order[i + 8], u + 47 + 94 * i, v - 39, 40, t, 1581.91 + 0.23 * i, 1.02)
  frame(u, v, 282, 376, Y, 4, e(1583.06, 1584.56))
  scope(wave(t, 1585.5, 1589.41, 0.93), () => {
    brace(525, 751, 765, 35, C)
    brace(1371, 751, 624, 35, C)
  })
}
function chat(t) {
  const e = (a, b) => E(t, a, b),
    move = e(1605.06, 1608.82)
  const field = wave(t, 1594.93, 1609.42, 1.53)
  const txt = phrase.join(' ')
  const j = Math.floor(e(1592.68, 1595.73) * txt.length)
  label('ChatGPT', 960, 235, 56, C, wave(t, 1591.39, 1607.83, 0.81))
  scope(1, () => {
    c.font = '400 67px "Film Latin"'
    label(txt.slice(0, j), 960 - c.measureText(txt).width / 2, 410 - move * 85, 67, W, 1, { ...it, ...left })
  })
  scope(field, () => {
    c.beginPath()
    c.roundRect(436, 536, 1048, 117, 56)
    stroke(W, 2.6)
    label('Ask', 536, 594, 44, W, 1, left)
    label('anything', 625, 594, 44, Y, 1, left)
    const p = pulse(t, 1600.37, 3.74)
    seg(629, 632, 810, 626, Y, 4 + 3.5 * p, e(1596.33, 1597.6))
    line(1388, 577, 1388, 614, C, 4)
    line(1376, 591, 1388, 577, C, 4)
    line(1400, 591, 1388, 577, C, 4)
  })
}
const phrase = ["What's", 'on', 'the', 'agenda', 'today?']
const ink = [C, G, Y, L, P]
function prompt(t) {
  const e = (a, b) => E(t, a, b),
    expand = e(1611.56, 1614.67),
    shrink = e(1622.61, 1625.3)
  const example = e(1624.35, 1627.62)
  const source = []
  scope(1, () => {
    c.font = '400 67px "Film Latin"'
    let at = 960 - c.measureText(phrase.join(' ')).width / 2
    for (let word of phrase) {
      source.push(at + c.measureText(word).width * 0.5)
      at += c.measureText(word + ' ').width
    }
  })
  const span = expand * (1 - shrink)
  const at = i => mix(source[i], 431 + i * 267, span)
  const y = 325 + 301 * span
  scope(1 - example, () => {
    for (let j = 0; j < 5; j++) {
      let x = at(j)
      const hide = j === 4 ? e(1617.64, 1618.46) * (1 - e(1621.14, 1621.98)) : 0
      label(phrase[j], x, y, mix(67, 45, span), span > 0.45 ? ink[j] : W, 1 - hide, it)
      seg(x - 95, y + 44, x + 95, y + 44, ink[j], 4, e(1612.32 + j * 0.32, 1613.82 + j * 0.32), span)
      if (j === 4) wordMath('question', x, y, 59, t, 1618.42, 0.85, 1 - e(1620.57, 1621.15))
    }
    // Causal context arcs connect each target to preceding words of the actual prompt.
    for (let j = 1; j <= 4; j++)
      for (let i = 0; i < j; i++) {
        const a = wave(t, 1613.71 + j * 0.52 + i * 0.116, 1623.18 + 0.155 * j, 1.5)
        const focus = wave(t, 1618.22, 1623.06, 0.94)
        const x = at(i),
          u = at(j),
          b = y - 63
        const h = (j - i) * 117 + 40
        scope(a * (j !== 4 ? 1 - 0.76 * focus : 1), () => {
          c.beginPath()
          c.moveTo(x, b)
          c.bezierCurveTo(x, b - h * 0.69, u, b - h * 0.69, u, b)
          stroke(ink[i], 3.5)
          disk(x, b, 7, ink[i])
          disk(u, b, 7, ink[j])
        })
      }
    label('next-word prediction loss', 960, 781, 47, Y, wave(t, 1618.69, 1623.83, 1.25), it)
  })
  scope(example, () => {
    const leftX = 641,
      rightX = 1291
    const q = e(1627.17, 1630.82),
      labs = e(1650.96, 1654.76)
    label('Prompting', leftX, 228, 58, C, 1, it)
    label('instruction tuning', rightX, 228, 58, G, q, it)
    const p = wave(t, 1635.55, 1639.99, 0.7) + wave(t, 1644.48, 1649.91, 1.09)
    const s = 1 - 0.6 * p
    const words = ['Think', 'step', 'by', 'step'],
      fig = [677, 911, 1074, 1231]
    const underline = e(1633.71, 1635.7)
    for (let i = 0; i < 4; i++) {
      const v = e(1626.27 + i * 0.61, 1628.09 + i * 0.61)
      label(words[i], fig[i], 448, 73, i === 0 ? Y : W, v, it)
      if (i === 0) seg(fig[i] - 93, 500, fig[i] + 95, 500, Y, 5, underline)
    }
    const tier = 561
    for (let i = 0; i < 3; i++) {
      const v = e(1631.19 + i * 0.54, 1632.77 + i * 0.54)
      seg(fig[i], tier + 24, fig[i + 1] - 7, tier + 24, C, 4, v, i ? s : 1)
      if (i > 0) disk(fig[i], tier + 24, 13, i === 1 ? G : C, s * v)
    }
    disk(fig[0], tier + 24, 13, Y, e(1631.19, 1632.37))
    disk(fig[3], tier + 24, 13, G, s * e(1632.27, 1634.07))
    wordMath('question', fig[3], 658, 57, t, 1636.26, 1.04, p)
    label('OpenAI', 756, 746, 46, C, labs)
    label('Anthropic', 1164, 746, 46, G, e(1654.78, 1656.75))
    const z = e(1656.78, 1659.97)
    scope(z, () => brace(959, 625, 640, 38, G))
  })
}
function language(t) {
  const e = (a, b) => E(t, a, b)
  scope(wave(t, 1549.43, 1573.82, 1.76), () => {
    wordMath('pre', 960, 425, 75, t, 1549.61, 4.76, 1 - e(1571.65, 1572.71))
    const data = ['space', 'shuttle', 'booster', 'launch'],
      data2 = ['air', 'pollution', 'power', 'environmental']
    for (let i = 0; i < 4; i++) {
      const q = e(1557.67 + i * 0.59, 1560.3 + i * 0.59)
      const a = e(1561.57 + i * 0.25, 1564.81 + i * 0.25)
      const x = 439,
        y = 219 + i * 137
      label(data[i], x, y, 40, C, q, right)
      label(data2[i], x, y + 55, 37, G, q, right)
      scope(a, () => {
        c.beginPath()
        c.moveTo(x + 25, y + 24)
        c.bezierCurveTo(593, y + 24, 571, 388 + i * 25, 710, 388 + i * 25)
        stroke(i % 2 ? G : C, 3.7)
      })
    }
    ray(1217, 426, 1385, 426, Y, 5, e(1564.14, 1566.22))
    const a = e(1565.02, 1568.34)
    label('general-purpose', 1612, 393, 46, W, a, it)
    label('model', 1612, 467, 46, W, a, it)
    label('unlabeled data', 343, 803, 41, Y, e(1567.45, 1570.04), it)
  })
  scope(wave(t, 1571.95, 1591.98, 1.31), () => recall(t))
  if (t < 1610.85) scope(e(1589.78, 1591.36), () => chat(t))
  if (t >= 1610.85) scope(1 - e(1663.18, 1665), () => prompt(t))
  label('general-purpose models', 960, 759, 47, Y, wave(t, 1606.59, 1611.29, 1.43), it)
}
// Original cut-paper profiles, assembled from planar facets. These are wholly
// abstract stand-ins for the photographic outputs in the lecture. No likenesses.
let noise
const art = []
function initArt() {
  let seed = 7438155
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  noise = createCanvas(294, 294)
  let g = noise.getContext('2d')
  for (let i = 0; i < 294; i += 3)
    for (let j = 0; j < 294; j += 3) {
      let v = 18 + Math.floor(210 * rand())
      g.fillStyle = 'rgb(' + [v, v + 13, v + 24].join(',') + ')'
      g.fillRect(i, j, 3, 3)
    }
  const palettes = [
    ['#0D3753', '#127F9E', '#5ED9CC', '#FF9169', '#FFCC93', '#CE3A64', '#331F46'],
    ['#30204C', '#7945AA', '#E669CC', '#72DCEB', '#D5F5F3', '#3983B0', '#152C54'],
    ['#431341', '#D43D61', '#FF9B4D', '#F5BC79', '#FFE29D', '#B65D61', '#1F2554'],
    ['#0C5266', '#1C9597', '#8DD9B9', '#E278B2', '#FFBFCE', '#944988', '#2A2246'],
    ['#B24268', '#F47B57', '#FAC863', '#197C91', '#74E1D9', '#33418E', '#262346'],
    ['#142A56', '#4469C2', '#7FDFEB', '#FBC56E', '#FFE1BB', '#D3655F', '#641342'],
    ['#0E3148', '#189777', '#8BE686', '#DE5B68', '#FFA480', '#A23B7E', '#4F1D5D'],
    ['#563083', '#CC5C9E', '#FFA8BF', '#7CD4F5', '#CCFFF9', '#5170AF', '#192760']
  ]
  palettes.forEach((p, i) => {
    let cv = createCanvas(420, 420),
      ctx = cv.getContext('2d')
    ctx.scale(2, 2)
    if ([1, 2, 4, 7].includes(i)) {
      ctx.translate(210, 0)
      ctx.scale(-1, 1)
    }
    const fill = (n, ...pts) => {
      ctx.fillStyle = p[n]
      ctx.beginPath()
      ctx.moveTo(pts[0], pts[1])
      for (let j = 2; j < pts.length; j += 2) ctx.lineTo(pts[j], pts[j + 1])
      ctx.closePath()
      ctx.fill()
    }
    fill(0, 0, 0, 210, 0, 210, 210, 0, 210)
    fill(1, 0, 0, 165, 0, 0, 164)
    fill(1, 210, 101, 210, 210, 44, 210)
    fill(2, 210, 156, 210, 210, 126, 210)
    ctx.translate(0, [3, -4, 4, -5, -7, 1, 3, -3][i])
    // The long side facets are shared between hair, jaw and the neckline.
    fill(6, 19, 221, 48, 112, 57, 45, 105, 17, 153, 40, 166, 77, 141, 108, 145, 162, 194, 221)
    fill(
      3,
      47,
      218,
      89,
      149,
      74,
      71,
      140,
      41,
      162,
      78,
      160,
      93,
      176,
      115,
      162,
      121,
      158,
      143,
      150,
      156,
      129,
      155,
      129,
      173,
      169,
      221
    )
    fill(4, 139, 53, 162, 78, 160, 93, 176, 115, 163, 121, 154, 110)
    fill(4, 115, 104, 154, 110, 157, 131, 144, 149, 129, 143)
    fill(5, 129, 155, 103, 143, 129, 173)
    fill(5, 112, 105, 155, 109, 90, 143, 81, 85)
    fill(4, 86, 94, 104, 103, 107, 123, 91, 119)
    fill(5, 86, 94, 96, 114, 91, 119)
    fill(6, 119, 87, 156, 85, 141, 91)
    fill(6, 127, 96, 151, 96, 142, 101)
    fill(5, 141, 132, 153, 127, 162, 131, 153, 137)
    fill(6, 141, 132, 162, 131, 153, 133)
    fill(2, 48, 220, 85, 153, 110, 182, 130, 167, 199, 220)
    fill(1, 66, 220, 110, 182, 149, 220)
    fill(6, 9, 222, 56, 153, 85, 153, 65, 220)
    const cut = [0, 4, 2, 3, 1, 2, 3, 0][i]
    if (cut === 0) {
      fill(6, 15, 194, 33, 72, 64, 24, 122, 18, 157, 53, 118, 70, 80, 101, 78, 153)
      fill(1, 40, 86, 85, 29, 110, 34, 70, 63)
      fill(5, 46, 112, 68, 89, 24, 173)
    } else if (cut === 1) {
      fill(6, 37, 123, 21, 53, 62, 22, 117, 9, 155, 24, 169, 51, 92, 72, 85, 142)
      fill(1, 29, 68, 75, 30, 156, 26, 99, 46)
    } else if (cut === 2) {
      fill(6, 73, 194, 34, 88, 50, 36, 103, 14, 160, 27, 122, 58, 89, 80)
      fill(5, 34, 88, 50, 36, 111, 18, 50, 57)
    } else if (cut === 3) {
      fill(6, 32, 194, 50, 35, 91, 9, 146, 32, 166, 71, 139, 63, 105, 44, 97, 86, 71, 127, 82, 178)
      fill(1, 54, 103, 70, 49, 105, 21)
    } else {
      fill(6, 34, 137, 44, 71, 66, 15, 126, 18, 157, 36, 163, 64, 108, 57, 82, 94, 70, 151)
      fill(1, 68, 36, 124, 22, 156, 40)
    }
    art.push(cv)
  })
}
function diffusion(t) {
  c.translate(0, -46)
  const e = (a, b) => E(t, a, b),
    focus = e(1675.22, 1678.62) * (1 - e(1681, 1683.38))
  const title = e(1664.01, 1666.53)
  const x0 = 459 - 38 * focus,
    dx = 124 - 16 * focus,
    mid = 488
  const counts = [4, 4, 5, 6, 4, 3, 3],
    pos = (i, j) => [x0 + i * dx, mid + (j - (counts[i] - 1) / 2) * (92 - 17 * focus)]
  const p = e(1666.22, 1668.93),
    r = e(1670, 1671.6)
  const col = 235 - 12 * focus
  label('random noise', col, 381, 40, Y, p, it)
  label('or instructions', col, 604, 40, G, r, it)
  const big = e(1663.89, 1666.16)
  scope(big, () => {
    const side = 129 - 37 * r
    c.drawImage(noise, col - side / 2, mid - side / 2, side, side)
  })
  const beat = wave(t, 1681.17, 1685.6, 1.15) + wave(t, 1693.11, 1699.82, 2.05)
  const u = beat > 0 ? (t < 1690 ? e(1681.3, 1684.32) : e(1693.2, 1696.79)) : 0
  for (let i = 0; i < 6; i++) {
    for (let j = 0; j < counts[i]; j++)
      for (let k = 0; k < counts[i + 1]; k++) {
        const [x, y] = pos(i, j),
          [xx, yy] = pos(i + 1, k)
        const a = e(1666.15 + 0.52 * i, 1667.71 + 0.52 * i)
        const b = beat * sat(1 - Math.abs(u * 6 - i) * 0.64)
        seg(x, y, xx, yy, b > 0.35 ? C : gray, 2 + 1.2 * b, a, (0.64 + 0.26 * b) * (1 - 0.47 * focus))
      }
  }
  for (let i = 0; i < 7; i++)
    for (let j = 0; j < counts[i]; j++) {
      const [x, y] = pos(i, j),
        a = e(1665.49 + i * 0.52 + j * 0.048, 1667.02 + i * 0.52 + j * 0.048)
      const b = beat * sat(1 - Math.abs(u * 6 - i) * 0.64)
      const size = (20 + 3.6 * b - 3 * focus) * a
      if (a > 0.01) {
        disk(x, y, size + 2.4, K)
        disk(x, y, size, i === 0 ? Y : i === 6 ? orange : b > 0.55 ? C : B)
      }
    }
  const h = 244 + 52 * focus,
    xBase = 1323 - 99 * focus
  for (let i = 0; i < 4; i++) {
    const x = xBase + (i % 2) * (h + 8),
      y = mid - h - 4 + Math.floor(i / 2) * (h + 8)
    scope(e(1667.34 + 0.25 * i, 1669.03 + 0.25 * i), () => {
      const first = e(1668.26 + i * 0.42, 1672.02 + i * 0.42)
      const second = e(1682.54 + 0.57 * i, 1685.7 + 0.57 * i)
      const third = i === 1 || i === 2 ? e(1693.5 + i * 0.69, 1697.17 + i * 0.69) : 0
      c.drawImage(art[i], x, y, h, h)
      scope(second * (1 - third), () => c.drawImage(art[i + 4], x, y, h, h))
      const grain = 1 - first + 0.75 * Math.sin(second * Math.PI) + 0.66 * Math.sin(third * Math.PI)
      scope(grain, () => c.drawImage(noise, x, y, h, h))
    })
  }
  label('Diffusion model', x0 + 3 * dx, 806, 52, Y, e(1671.68, 1673.45), it)
  label('no labels', xBase + h, 846, 40, C, focus, it)
}
