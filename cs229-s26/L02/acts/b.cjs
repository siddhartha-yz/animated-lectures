// Spring 2026 L02, cue 302–593. Screen measurements live in the coordinate
// systems of the two crops specified below. They are not inferred prices.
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
  tex,
  book,
  slot,
  scope,
  stroke,
  disk,
  line,
  ring,
  path,
  curve,
  beam,
  tip,
  brace,
  write,
  label,
  box,
  arrow
} = require('../../core/stage.cjs')
const A = '#B0B8C4',
  O = '#F25C3B',
  R = '#E84C5C'
const id = k => 'b2' + k
const legible = (k, x, y, z, t, a, b, alpha = 1) => write(id(k), x, y, z, t, a, b, alpha)
const pos = (k, x, y, z) => slot(id(k), x, y, z)
const title = (s, x, y, z, col = W, a = 1) => label(s, x, y, z, col, a, {})
const hand = (s, x, y, z, col = W, a = 1) => label(s, x, y, z, col, a, { italic: true })
const rows = [
  [4, 189900, 13830],
  [5, 195500, 9978],
  [9, 189000, 7500],
  [10, 175900, 10000],
  [12, 180400, 8402],
  [22, 216000, 7500],
  [36, 376162, 12858],
  [47, 320000, 13650]
]
// 880 s crop (1090,425) 580×575. First eight in table order, then the
// other four plotted marks. Row numbers are DataFrame indices.
const lots = [
  [435, 433],
  [209, 424],
  [64, 434],
  [211, 455],
  [127, 440],
  [64, 391],
  [378, 136],
  [425, 226],
  [85, 390],
  [117, 448],
  [181, 381],
  [490, 205]
]
const fitLot = x => 443 - ((x - 63) * 203) / 428
// 945 s crop (268,80) 1282×965. Occluded centres corrected by eye after
// connected-component extraction from the blue channel contrast.
const living = [
  [160, 711],
  [174, 640],
  [186, 749],
  [197, 732],
  [205, 705],
  [238, 700],
  [262, 681],
  [280, 670],
  [296, 688],
  [296, 729],
  [310, 556],
  [322, 578],
  [324, 582],
  [325, 605],
  [340, 628],
  [352, 583],
  [399, 632],
  [432, 516],
  [433, 629],
  [444, 556],
  [445, 607],
  [452, 507],
  [507, 589],
  [516, 480],
  [573, 467],
  [582, 589],
  [597, 427],
  [636, 429],
  [656, 382],
  [662, 415],
  [666, 447],
  [688, 447],
  [734, 371],
  [740, 404],
  [749, 362],
  [753, 405],
  [804, 377],
  [827, 331],
  [850, 418],
  [874, 315],
  [927, 203],
  [951, 219],
  [975, 286],
  [1009, 172],
  [1053, 231],
  [1092, 96],
  [1093, 169],
  [1109, 312],
  [1114, 188]
]
const fitLiving = x => 762 - ((x - 102) * 634) / 1077
const fields = [
  ['size', '2104', '2500', C],
  ['Bedrooms', '4', '3', G],
  ['Lot size', '45k', '30k', L],
  ['Price', '400', '900', Y]
]
const groups = {},
  matrices = {}
const { layout } = require('../../core/base.cjs'),
  { drawWrite, schedule } = require('../../core/write.cjs')
const part = (k, s) => '\\class{' + k + '}{' + s + '}'
async function build(k, items) {
  let latex = items.map(([key, text]) => part(key, text)).join('')
  let colors = Object.fromEntries(items.map(([key, _, col]) => [key, col]))
  await prep(id(k), latex, colors)
  groups[k] = Object.keys(colors)
}
async function init() {
  let numbers = new Set([
    0,
    1,
    45,
    100,
    200,
    300,
    400,
    500,
    600,
    1000,
    1500,
    2000,
    2500,
    3000,
    3500,
    8000,
    10000,
    12000,
    14000,
    200000,
    250000,
    300000,
    350000,
    ...rows.flat()
  ])
  for (let n of numbers) await prep(id('n' + n), '' + n, W)
  for (let [j, [_, v, u, col]] of fields.entries()) {
    for (let [i, a] of [v, u].entries()) await prep(id('entry' + j + i), a.replace('k', '\\mathrm{k}'), col)
  }
  for (let i of [1, 2])
    for (let sym of ['x', 'y']) await prep(id(sym + i), sym + '^{(' + i + ')}', sym === 'x' ? C : Y)
  for (let [key, s, col] of [
    ['h', 'h', W],
    ['x', 'x', C],
    ['y', 'y', Y],
    ['theta', '\\theta', Y],
    ['map', 'h:\\mathbb R\\longrightarrow\\mathbb R', W],
    ['offset', '\\theta_0', Y],
    ['slope', '\\theta_1', Y],
    ['sumval', '\\theta_0+\\theta_1', Y],
    ['param', '\\theta_0,\\ \\theta_1', Y],
    ['zero', '\\theta_2=\\theta_3=0', Y],
    ['unit', 'x_0=1', P],
    ['real4', '\\in\\mathbb R^4', Y],
    ['sum', 'h(x)=\\sum_{j=0}^{3}\\theta_j x_j', W],
    ['fit', 'h_{\\theta}(x)=\\theta_0+\\theta_1 x', Y],
    ['value', '45', L],
    ['eq', '=', W],
    ['num1', '1', P]
  ])
    await prep(id(key), s, col)
  const terms = [
    ['h', 'h(', W],
    ['arg', 'x', C],
    ['end', ')=', W],
    ['t0', '\\theta_0', Y]
  ]
  const added = j => [
    ['p' + j, '+', W],
    ['t' + j, '\\theta_' + j, Y],
    ['v' + j, 'x_' + j, fields[j - 1][3]]
  ]
  await build('one', [...terms, ...added(1)])
  await build('three', [...terms, ...added(1), ...added(2), ...added(3)])
  await build('four', [...terms, ['v0', 'x_0', P], ...added(1), ...added(2), ...added(3)])
  const vector = v =>
    '\\begin{pmatrix}' + v.map(([key, val]) => part(key, val)).join('\\\\') + '\\end{pmatrix}'
  // Parentheses are separate paths so that entries can travel from the table.
  const matrix = async (key, prefix, arr, cols) => {
    const plan = layout(prefix + vector(arr.map((v, j) => ['e' + j, v])))
    matrices[key] = ['', 'e0', 'e1', 'e2', 'e3'].map((part, j) => {
      const shapes = schedule(plan.glyphs.filter(g => g.part === part))
      // MathJax uses a nested SVG viewport to crop the stem of long
      // parentheses. Apply that clip in glyph space so Write and the still
      // both join the two measured shoulders without extending above them.
      for (let i = 2; i < shapes.length; i++) {
        const g = shapes[i]
        if (g.T >= -1.5) continue
        const a = shapes[i - 2],
          b = shapes[i - 1]
        const upper = a.Y + a.path.computeTightBounds()[1] * a.T - 19
        const lower = b.Y + b.path.computeTightBounds()[3] * b.T + 19
        const [, lo, , hi] = g.path.computeTightBounds()
        g.T = -(lower - upper) / (hi - lo)
        g.Y = lower - lo * g.T
      }
      let x1 = 1e4,
        x2 = -1e4,
        y1 = 1e4,
        y2 = -1e4
      for (let g of shapes) {
        const [a, b, d, e] = g.path.computeTightBounds()
        x1 = Math.min(x1, g.X + a * g.S)
        x2 = Math.max(x2, g.X + d * g.S)
        y1 = Math.min(y1, g.Y + e * g.T)
        y2 = Math.max(y2, g.Y + b * g.T)
      }
      return {
        shapes,
        col: j === 0 ? W : cols[j - 1],
        scale: plan.scale,
        ox: (x1 + x2) * 0.5 * plan.scale,
        oy: (y1 + y2) * 0.5 * plan.scale
      }
    })
  }
  await matrix(
    'vecT',
    '\\theta=',
    [0, 1, 2, 3].map(j => '\\theta_' + j),
    [Y, Y, Y, Y]
  )
  await matrix(
    'vecX',
    'x^{(1)}=',
    [0, 1, 2, 3].map(j => 'x_{' + j + '}^{(1)}'),
    [P, C, G, L]
  )
  await matrix('vecN', '=', [1, 2104, 4, 45], [P, C, G, L])
  // c uses the same two rows and parameter vector. Prepare only the
  // incoming tints and the three assembled vector forms for the handoff.
  for (let [i, v] of ['2104', '2500', '4', '3', '45\\mathrm{k}', '30\\mathrm{k}', '400', '900'].entries())
    await prep(id('next' + i), v, i < 6 ? W : G)
  for (let i = 1; i <= 2; i++) await prep(id('nextY' + i), 'y^{(' + i + ')}', G)
  for (let [k, v, col] of [
    ['T', String.raw`\theta=\begin{pmatrix}\theta_0\\\theta_1\\\theta_2\\\theta_3\end{pmatrix}`, Y],
    [
      'X',
      String.raw`x^{(1)}=\begin{pmatrix}x_0^{(1)}\\x_1^{(1)}\\x_2^{(1)}\\x_3^{(1)}\end{pmatrix}=\begin{pmatrix}1\\2104\\4\\45\end{pmatrix}`,
      C
    ],
    ['Y', 'y^{(1)}=400', G]
  ])
    await prep(id('compact' + k), v, col)
  await build('vecY', [
    ['y', 'y^{(1)}', Y],
    ['op', '=', W],
    ['n', '400', Y]
  ])
}
// No drawing outside formula paths. Cached completed terms stay in their
// TeX slots when the rest of a formula is written, moved or regrouped.
function drawTerm(k, x, y, z, t, a, b, alpha = 1) {
  const [u, v] = pos(k, x, y, z)
  legible(k, u, v, z, t, a, b, alpha)
}
function expression(k, x, y, z, t, a, d, alpha = 1) {
  let list = groups[k]
  list.forEach((key, j) =>
    drawTerm(k + ':' + key, x, y, z, t, a + (d * j) / list.length, a + (d * (j + 1.33)) / list.length, alpha)
  )
}
function trace(points, col, w, p = 1, a = 1) {
  if (p <= 0 || a < 0.001) return
  c.beginPath()
  c.moveTo(...points[0])
  let f = (points.length - 1) * p,
    n = Math.floor(f)
  for (let i = 1; i <= n; i++) c.lineTo(...points[i])
  if (f > n) c.lineTo(...arc(points[n], points[n + 1], f - n))
  stroke(col, w, a)
}
function dash(x, y, u, v, col, a = 1, w = 3) {
  scope(a, () => {
    c.setLineDash([10, 11])
    line(x, y, u, v, col, w)
  })
}
function circle(x, y, w, h, col, p, a = 1, tilt = -0.055) {
  if (!p || !a) return
  c.beginPath()
  c.ellipse(x, y, w, h, tilt, -0.8, -0.8 + 6.4 * p)
  stroke(col, 4, a)
}
function underline(x, y, w, col, p = 1, a = 1) {
  curve(
    [
      [x - w / 2, y],
      [x - w * 0.15, y - 6],
      [x + w * 0.27, y - 3],
      [x + w / 2, y + 1]
    ],
    col,
    5,
    a,
    p
  )
}
function edge(from, to, color, t, start, dur, alpha = 1, dx = 0, dy = 0) {
  let p = E(t, start, start + dur)
  if (!p) return
  let u = [
    from,
    [mix(from[0], to[0], 0.29) + dx, from[1] + dy],
    [mix(from[0], to[0], 0.71) + dx, to[1] + dy],
    to
  ]
  curve(u, color, 4, alpha, p)
  if (p > 0.12) tip(u, color, 14, alpha, p)
}
function shape(col, ...pts) {
  c.beginPath()
  for (let [i, v] of pts.entries()) i ? c.lineTo(...v) : c.moveTo(...v)
  c.closePath()
  c.fillStyle = col
  c.fill()
}
function cottage(x, y, s, a) {
  scope(a, () => {
    c.translate(x, y)
    c.scale(s, s)
    shape(G, [-190, 73], [-63, 31], [186, 68], [58, 114])
    shape(W, [-43, 64], [-13, 67], [56, 112], [34, 109])
    shape(Y, [-114, -19], [-61, -80], [3, -19], [3, 82], [-114, 62])
    shape(W, [3, -19], [119, -47], [119, 52], [3, 82])
    shape(R, [-61, -80], [49, -105], [127, -46], [3, -14])
    trace(
      [
        [-129, -5],
        [-61, -82],
        [4, -15],
        [128, -44]
      ],
      W,
      7
    )
    shape(B, [-85, 0], [-47, 7], [-47, 73], [-85, 67])
    disk(-53, 43, 3, W)
    for (let i = 0; i < 3; i++) {
      let x = 21 + 32 * i,
        y = -4 - i * 8
      shape(C, [x, y], [x + 22, y - 5], [x + 22, y + 34], [x, y + 39])
      line(x + 10, y - 1, x + 10, y + 37, W, 2)
      line(x, y + 19, x + 22, y + 14, W, 2)
    }
  })
}
function ames(t, fit) {
  const tx = x => 935 + (x - 42) * 1.87,
    ty = y => 752 - (470 - y) * 1.67
  let alpha = fit ? 1 : E(t, 663.24, 664.36),
    k = fit ? 1 : E(t, 680.75, 684.78)
  let table = fit ? 1 : E(t, 663.24, 666)
  if (!fit) {
    const enter = E(t, 653.27, 656.72)
    cottage(
      mix(960, 1385, E(t, 659.81, 661.9)),
      393,
      1.64 - 0.28 * E(t, 659.81, 661.9),
      1 - E(t, 679.15, 681.36)
    )
    title(
      'Ames Housing Dataset',
      mix(960, 455, E(t, 659.81, 661.9)),
      mix(723, 96, E(t, 661.81, 663.8)),
      mix(69, 52, E(t, 659.81, 661.9)),
      W,
      enter * (1 - E(t, 668, 671))
    )
  }
  scope(alpha * (1 - E(t, 925, 928)), () => {
    const gap = 77
    label('SalePrice', 337, 204, 43, Y, table)
    label('Lot.Area', 633, 204, 43, C, table)
    line(98, 252, 98 + 676 * table, 252, A, 2.7)
    for (let i = 0; i < 8; i++) {
      let y = 303 + gap * i,
        a = fit ? 868.33 : 664.01 + i * 0.47
      let tap = fit
        ? i === 0
          ? win(t, 910.24, 916)
          : i === 7
            ? win(t, 916, 919)
            : 0
        : pulse(t, 682.47 + i * 0.31, 2.86)
      if (tap) line(102, y + 24, 758, y + 24, G, 3, tap)
      for (let j = 0; j < 3; j++) {
        let q = rows[i][j],
          emphasis = fit
            ? 0
            : j === 1
              ? win(t, 679.72, 680.98, 0.28) + win(t, 702.7, 704.36, 0.57)
              : j === 2
                ? win(t, 680.92, 682.77) + win(t, 704, 706.3)
                : 0
        legible(
          'n' + q,
          [125, 337, 633][j],
          y,
          (j ? 43 : 35) + emphasis * 4,
          t,
          a + 0.17 * j,
          a + 0.17 * j + 0.91,
          j ? 1 : 0.7
        )
      }
    }
  })
  scope(k, () => {
    arrow(935, 752, 1846, 752, C, 3.5)
    arrow(935, 752, 935, 143, Y, 3.5)
    for (let i = 0; i < 4; i++) {
      const x = tx(93 + 117.4 * i),
        y = ty(416 - i * 79.45),
        a = fit ? 869 : 681.33 + i * 0.42
      line(x, 752, x, 762, C, 3)
      line(921, y, 935, y, Y, 3)
      legible('n' + (8000 + 2000 * i), x, 791, 32, t, a, a + 0.93)
      legible('n' + (200000 + 50000 * i), 850, y, 32, t, a, a + 0.93)
    }
    label('Lot area', 1388, 851, 38, C)
    label('Sale price', 937, 92, 41, Y)
    for (let [i, [a, b]] of lots.entries()) {
      let e = fit ? 1 : E(t, 682.37 + i * 0.244, 683.75 + i * 0.244)
      if (!e) continue
      let [x, y] = [tx(a), ty(b)]
      let tap = fit ? 0 : pulse(t, 683.91 + i * 0.295, 2.62) + pulse(t, 692.49 + i * 0.23, 3.81)
      disk(x, y, 14 * e + 5 * tap, K)
      disk(x, y, 11 * e + 5 * tap, C)
    }
  })
  if (!fit) return
  const fx = x => ty(fitLot(x))
  const e = E(t, 872.8, 875.3)
  if (e) line(tx(63), fx(63), tx(63 + 428 * e), fx(63 + 428 * e), Y, 6)
  legible('fit', 1475, 88, 52, t, 873.69, 876)
  const q = win(t, 885.26, 905.27, 0.81)
  circle(tx(181), ty(381), 31, 28, P, E(t, 885.86, 886.92), q)
  if (q > 0) {
    const x = tx(328),
      v = fx(328),
      w = fx(317)
    trace(
      [
        [x, 752],
        [x - 4, 725],
        [x - 23, 647],
        [x - 27, 607],
        [x - 43, 574],
        [x - 38, 543],
        [x - 23, w + 6],
        [x - 21, w]
      ],
      P,
      4,
      E(t, 891.78, 892.86),
      q
    )
    circle(tx(317), w, 12, 12, P, E(t, 892.86, 893.47), q)
    trace(
      [
        [x, 752],
        [x - 3, 638],
        [x - 7, 530],
        [x - 4, v]
      ],
      P,
      4,
      E(t, 895.89, 896.78),
      q
    )
    disk(x, v, 9, P, q * E(t, 896.7, 897.26))
  }
  const err = win(t, 910.12, 938.43, 0.78)
  circle(tx(435), ty(433), 26, 23, P, E(t, 910.49, 911.19), err)
  line(tx(435), ty(433), tx(435), mix(ty(433), 752, E(t, 911.3, 912.1)), P, 3, err)
  for (const [i, a, col] of [
    [0, 912.44, P],
    [7, 916.15, G]
  ]) {
    let [x, y] = lots[i]
    if (t > a) {
      let v = ty(y),
        u = fx(x)
      line(tx(x), v, tx(x), mix(v, u, E(t, a, a + 1.01)), col, 7, err)
      disk(tx(x), u, 8, col, E(t, a + 0.65, a + 1) * err)
      if (i === 0) line(tx(x) - 10, u, tx(x) - 10, mix(u, v, E(t, 913.44, 914.91)), col, 3, err * 0.86)
    }
  }
  for (let [i, [x, y]] of lots.entries()) {
    if (![0, 7].includes(i)) {
      let a = 919.16 + 0.31 * i,
        k = E(t, a, a + 1.3)
      line(tx(x), ty(y), tx(x), mix(ty(y), fx(x), k), L, 4, k)
    }
  }
  // Preserve the chart when the instructor names the objective.
  if (t > 925)
    scope(E(t, 925, 928), () => {
      label('Empirical risk', 412, 340, 64, W, E(t, 928.12, 929.25))
      label('minimization', 412, 425, 64, W, E(t, 929.1, 929.97))
      hand('ERM', 412, 595, 98, G, E(t, 932.65, 934.03))
    })
}
// A single table layout spans the scalar example and the feature expansion.
function example(t, extra = false) {
  const two = extra ? E(t, 1070.45, 1072.98) : 0,
    three = extra ? E(t, 1081.32, 1084.36) : 0
  let rise = extra ? E(t, 1068.5, 1070.63) : 0,
    shift = extra ? 0 : E(t, 845.9, 849.92)
  const X = mix(960, 493, shift),
    Y0 = extra ? mix(293, 87, rise) : 431
  const u = 1 - 0.28 * shift - 0.07 * rise
  let rowY = i => Y0 + u * (126 + i * 111)
  const xx = []
  // Parameterized spacing keeps adjacent columns ordered during expansion.
  xx[0] = X - (486 + 165 * two + 145 * three) * u
  xx[1] = X - (213 + 172 * two + 152 * three) * u
  xx[2] = X + (-55 - 164 * three) * u
  xx[3] = X + 117 * u
  xx[4] = X + (205 + 162 * two + 81 * three) * u
  xx[5] = X + (444 + 174 * two + 150 * three) * u
  const headX = [xx[1], xx[2], xx[3], xx[5]]
  const enter = extra ? E(t, 1068.11, 1069.38) : E(t, 767.11, 769.37)
  scope(enter, () => {
    const a = extra ? 1068.17 : 767.65,
      bar = E(t, a, a + 1.64)
    line(xx[0] - 113 * u, Y0 + 59 * u, mix(xx[0] - 113 * u, xx[5] + 119 * u, bar), Y0 + 59 * u, A, 3)
    for (let j of [0, 4]) {
      let x = (xx[j] + xx[j + 1]) / 2
      line(x, Y0 - 36 * u, x, Y0 + 309 * u, A, 2.7, bar)
    }
    for (let i = 0; i < 2; i++) {
      let y = rowY(i),
        p = extra ? a + 0.21 * i : a + 0.59 + i * 0.72
      legible('x' + (i + 1), xx[0], y, 60 * u, t, p, p + 0.83)
      legible('y' + (i + 1), xx[4], y, 60 * u, t, p + 0.69, p + 1.59)
    }
    fields.forEach(([name, v, d, col], j) => {
      const appear = j === 1 ? E(t, 1071.84, 1073.09) : j === 2 ? E(t, 1083, 1084.63) : 1
      if (!appear) return
      label(j === 0 ? 'Size' : name, headX[j], Y0, 43 * u, col, appear)
      for (let i = 0; i < 2; i++) {
        let q = j === 1 ? 1071.97 : j === 2 ? 1083.03 : a + 0.37 + j * 0.24 + i * 0.43
        legible('entry' + j + i, headX[j], rowY(i), 57 * u, t, q, q + 0.91, appear)
      }
    })
  })
  if (!extra) {
    const mark = win(t, 772.5, 788.87, 1.18)
    circle((xx[0] + xx[1]) / 2, Y0 + 138, 275, 202, P, E(t, 772.8, 774.61), mark)
    edge([xx[1] + 77, rowY(0) - 9], [xx[5] - 83, rowY(0) - 7], P, t, 776.74, 1.95, mark, 0, -183)
    const ring = win(t, 795.31, 805.03)
    circle(xx[1], rowY(0), 100, 51, P, E(t, 796.57, 797.95), ring)
    if (ring) {
      const from = pos('one:arg', 960, 197, 105)
      edge([from[0], from[1] + 45], [xx[1], rowY(0) - 56], P, t, 797.52, 1.33, ring, -114, 0)
      edge([xx[1] + 103, rowY(0) - 20], [xx[5] - 85, rowY(0) - 11], P, t, 798.59, 1.46, ring, 30, -191)
    }
  }
  return { X, Y0, u, xx, headX, rowY }
}
function scalar(t) {
  const collapse = E(t, 765.45, 769.54),
    move = E(t, 845.86, 849.92)
  const x = 960 - 467 * move,
    y = 412 - 215 * collapse + move * 31,
    z = 137 - 32 * collapse - 16 * move

  // h is the arriving character. Its glyph is reused as the formula opens.
  let from = pos('one:h', x, y, z)
  // Match the glyph centre inside the original h( group, then expose only
  // the parenthesis as it is written. The incoming h is never double drawn.
  if (t < 715.73) {
    const p = E(t, 713.51, 715.07)
    legible(
      'h',
      mix(960, from[0] - (73.5 / 416) * z, p),
      mix(y, from[1] - (38 / 416) * z, p),
      mix(176, z, p),
      t,
      709.35,
      711.82
    )
  }
  for (let [i, g] of groups.one.entries()) {
    const start = [714.8, 715.36, 715.8, 716.41, 717.31, 717.85, 718.44][i]
    if (i === 0 && t < 715.73) {
      c.save()
      c.beginPath()
      c.rect(from[0] + 0.13 * z, 0, 1300, 900)
      c.clip()
      drawTerm('one:' + g, x, y, z, t, start, start + 0.93)
      c.restore()
    } else drawTerm('one:' + g, x, y, z, t, start, start + 0.93)
  }
  const aff = win(t, 746, 761, 1.05)
  let [tx, ty] = pos('one:t0', x, y, z),
    [ax, ay] = pos('one:arg', x, y, z),
    [u, v] = pos('one:v1', x, y, z),
    [q, r] = pos('one:t1', x, y, z)
  circle(tx, ty, 87, 88, P, E(t, 746.05, 747.55), aff)
  hand('Offset', tx, 233, 64, P, win(t, 746.46, 751.96))
  circle(ax, ay, 54, 66, C, E(t, 749.46, 750.42), win(t, 749.4, 760.04))
  circle((u + q) * 0.5 + 12, y, 162, 105, G, E(t, 752.3, 753.78), win(t, 752.21, 760.85))
  const route = [
    [ax, ay + 67],
    [ax + 12, 771],
    [u - 32, 780],
    [u, v + 81]
  ]
  let step = E(t, 751.23, 753.91)
  curve(route, C, 5, aff, step)
  if (step > 0.1) tip(route, C, 15, aff, step)
  underline(tx, ty + 98, 139, P, E(t, 755.95, 756.84), win(t, 755.9, 760))
  // Show how the geometric line and scalar hypothesis occupy the same space.
  if (t < 739) {
    const a = win(t, 718.7, 738.03, 1.45)
    scope(a, () => {
      const p = E(t, 718.74, 721.7)
      if (p) line(518, 790, 518 + 888 * p, 790 - 224 * p, C, 5)
      const last = win(t, 728.42, 736.98, 1.1)
      line(518, 790, 1406, 566, Y, 5, last)
    })
  }
  if (t < 766) return
  example(t, false)
  let arrows = win(t, 802.3, 805.78, 0.41)
  // The stray stylus marks are visible when he says "that's got to stop".
  trace(
    [
      [1656, 642],
      [1662, 612],
      [1697, 543],
      [1724, 482]
    ],
    R,
    5,
    E(t, 802.26, 802.85),
    arrows
  )
  trace(
    [
      [1785, 707],
      [1784, 659],
      [1808, 513],
      [1829, 440]
    ],
    R,
    5,
    E(t, 802.88, 803.38),
    arrows
  )
  let select = E(t, 817.64, 819.2)
  legible('map', 960, 826, 61, t, 812.51, 815.38, 1 - select)
  legible('param', 960, 825, 63, t, 820.4, 822.75, 1 - move)
  circle(960, 825, 186, 56, P, E(t, 823.37, 825.25), win(t, 823, 834.08))
  for (let [j, key] of ['t0', 't1'].entries()) {
    let [u, v] = pos('one:' + key, x, y, z)
    underline(u, v + 76, 106, Y, E(t, 823.23 + j * 0.89, 824 + j * 0.89), win(t, 823, 834.71))
  }

  if (t > 850) {
    const [o, b] = [1290, 660]
    const end = E(t, 851.23, 851.99),
      rise = E(t, 852.02, 852.92)
    if (end) arrow(967, b, 967 + 821 * end, b, W, 4)
    if (rise) arrow(o, 795, o, 795 - 665 * rise, W, 4)
    legible('n0', o + 39, b + 48, 46, t, 853.38, 854.12)
    disk(o, 418, 11, Y, E(t, 855.23, 855.83))
    legible('offset', 1179, 374, 64, t, 856.03, 856.94)
    const p = E(t, 857.04, 858.36)
    if (p) arrow(1050, 586, 1050 + 510 * p, 586 - 357 * p, C, 6)
    line(1560, b - 10, 1560, b + 10, W, 4, E(t, 859.21, 859.78))
    dash(1560, b - 12, 1560, 229, C, E(t, 859.75, 860.32))
    disk(1560, 229, 11, Y, E(t, 860.04, 860.73))
    legible('sumval', 1655, 155, 65, t, 861, 863.22)
    legible('n1', 1560, b + 49, 48, t, 863.31, 864.18)
  }
}
function trend(t) {
  // Original slide moves up when the take-away is revealed. Preserve a
  // readable upper margin by scaling about the lower-left corner instead.
  const open = E(t, 938.72, 941.73),
    raise = E(t, 994.6, 997.87),
    panel = E(t, 1019.96, 1025.24)
  const U = mix(1.205, 1.014, panel),
    V = 0.894 - 0.094 * raise
  const left = mix(297, 232, panel),
    bottom = mix(753, 689, raise)
  const X = x => left + (x - 50) * U,
    Yp = y => bottom - (794 - y) * V
  const pt = (x, y) => [X(x), Yp(y)]
  arrow(left, bottom, X(1255), bottom, C, 4)
  arrow(left, bottom, left, Yp(24), Y, 4)
  for (let i = 1; i < 8; i++) {
    let v = X(104 + (i - 1) * 173.08),
      a = 939 + i * 0.18
    line(v, bottom, v, bottom + 9, C, 3)
    legible('n' + i * 500, v, bottom + 37, 31, t, a, a + 0.76)
  }
  for (let i = 2; i <= 6; i++) {
    let v = Yp(658 - (i - 2) * 135.63),
      a = 939 + i * 0.2
    line(left - 9, v, left, v, Y, 3)
    legible('n' + i * 100, left - 62, v, 32, t, a, a + 0.78)
  }
  label('Living area (sq ft)', X(644), bottom + 99, 38, C)
  scope(1, () => {
    c.translate(left - 139, Yp(409))
    c.rotate(-Math.PI / 2)
    label('Price ($1000s)', 0, 0, 40, Y)
  })
  let errors = win(t, 1021.7, 1068.45, 0.92)
  const near = win(t, 961.61, 969.58, 0.92),
    flow = win(t, 969.07, 975.34, 0.96)
  const exampleX = 850
  const projection = Yp(fitLiving(exampleX))
  const selected = win(t, 943.5, 953.87, 0.83)
  // Neighboring observations stay at their actual abscissas. No new
  // numerical average or fixed choice of k is supplied by the lecture.
  if (near)
    scope(near, () => {
      const a = E(t, 962.86, 965.23)
      box(X(exampleX - 62 * a), Yp(171), 124 * a * U, bottom - Yp(171), G, 0.17)
      // Keep the vertical projection, opening only the space for its x.
      const x = X(exampleX),
        gap = 24 * E(t, 963.05, 963.56)
      c.save()
      c.beginPath()
      c.rect(x - 8, bottom - 41 + gap, 16, 46)
      c.rect(x - 8, bottom - 41 - gap - 1000, 16, 1000)
      c.clip()
      dash(x, bottom, x, Yp(171), G)
      c.restore()
      legible('x', X(exampleX), bottom - 41, 60, t, 963.3, 964.16)
    })
  if (errors) {
    for (let [i, [x, y]] of living.entries()) {
      let p = E(t, 1022 + 0.066 * i, 1023.41 + 0.066 * i)
      line(...pt(x, y), ...pt(x, mix(y, fitLiving(x), p)), P, 3.3, errors * p)
    }
  }
  let fit = E(t, 940.28, 942.71)
  if (fit) line(...pt(102, fitLiving(102)), ...pt(102 + 1077 * fit, fitLiving(102 + 1077 * fit)), Y, 5.3)
  for (let [i, [x, y]] of living.entries()) {
    let a = E(t, 938.83 + i * 0.025, 939.86 + i * 0.025)
    if (!a) continue
    let h = pulse(t, 943.32 + 0.055 * i, 1.83)
    let hi =
      near *
      E(t, 963 + Math.abs(x - exampleX) * 0.026, 964 + Math.abs(x - exampleX) * 0.026) *
      (Math.abs(x - exampleX) <= 62)
    disk(...pt(x, y), a * (12 + 2 * h + 2 * hi), K)
    disk(...pt(x, y), a * (9.5 + 2 * h + 2 * hi), hi > 0.5 ? G : C)
  }
  const focus = E(t, 946.45, 948)
  circle(...pt(exampleX, 418), 27, 24, P, focus, selected)
  line(...pt(exampleX, 418), X(exampleX), mix(Yp(418), projection, E(t, 947.62, 949.22)), P, 6, selected)
  if (flow) {
    let p = E(t, 969.1, 974.7),
      x = mix(104, 1177, p)
    dash(X(x), bottom, X(x), Yp(fitLiving(x)), W, flow)
    line(...pt(104, fitLiving(104)), ...pt(x, fitLiving(x)), G, 6, flow)
  }
  let smooth = win(t, 977.02, 986, 1.15)
  if (smooth) {
    let p = E(t, 977.3, 982.32)
    line(...pt(102, fitLiving(102)), ...pt(102 + 1077 * p, fitLiving(102 + 1077 * p)), G, 7, smooth)
  }
  // Retain the two hand-drawn counterexamples, with timing taken from the
  // lecture rather than interpolated as if they were independent fits.
  let wrong = 1 - E(t, 1019.61, 1020.78)
  trace(
    [
      [96, 793],
      [162, 714],
      [220, 690],
      [368, 601],
      [540, 474],
      [712, 381],
      [893, 274],
      [1040, 201],
      [1113, 118]
    ].map(([x, y]) => pt(x, y)),
    P,
    4,
    E(t, 1010.6, 1013.13),
    wrong
  )
  trace(
    [
      [87, 411],
      [182, 423],
      [423, 421],
      [686, 421],
      [974, 438],
      [1229, 457],
      [1222, 442],
      [875, 425],
      [523, 411],
      [260, 413],
      [53, 424]
    ].map(([x, y]) => pt(x, y)),
    O,
    5,
    E(t, 1014.84, 1015.61),
    wrong
  )
  curve(
    [
      [325, 376],
      [664, 339],
      [1031, 353],
      [1209, 412]
    ].map(([x, y]) => pt(x, y)),
    O,
    6,
    wrong,
    E(t, 1015.53, 1016.03)
  )
  let legendX = X(319)
  label('Training data', legendX, Yp(133), 39, C, open)
  legible('fit', legendX, Yp(217), 54, t, 941.4, 943.26)
  hand('Nearest neighbors', X(316), Yp(334), 51, G, near)
  if (panel) {
    let x = 1645
    hand('ERM', x, 172, 72, Y, win(t, 1022.53, 1032.48))
    label('Error', x, 307, 51, P, panel)
    label('Lot size', x, 481, 43, C, win(t, 1035.62, 1051.53))
    label('Training set', x, 485, 43, C, E(t, 1059.65, 1061.18))
    let a = E(t, 1061.61, 1063.86)
    if (a) arrow(x, 543, x, 543 + 53 * a, W, 4, a)
    label('Test set', x, 651, 43, G, E(t, 1062.32, 1064.23))
  }
}
// Moving individual terms from one *complete* TeX expression to the next
// retains baseline, operator spacing, and the identity of each parameter.
function terms(t, tab) {
  let transition = E(t, 1139.97, 1141.68),
    lift = E(t, 1131.29, 1135.44),
    sum = E(t, 1152.56, 1154.65)
  let x = 960,
    y = 550 - lift * 85,
    z = 85 - 4 * lift
  function where(k) {
    const pre = pos('three:' + k, x, y, z),
      post = pos('four:' + k, x, y, z)
    return arc(pre, post, transition)
  }
  let short = win(t, 1112.42, 1118.53, 1.13),
    suppress = win(t, 1111.63, 1119.44, 0.87)
  const formulaStart = 1085.54
  if (t < 1088) hand('Features', 960, 615, 76, W, win(t, 1072.4, 1085.55, 1))
  for (let [i, g] of groups.three.entries()) {
    let a = formulaStart + 0.183 * i
    const end = ['p2', 't2', 'v2', 'p3', 't3', 'v3'].includes(g)
    const first = where(g),
      scalar = end ? first : pos('one:' + g, x, y, z)
    const alpha = end ? 1 - suppress : 1
    legible('three:' + g, ...arc(first, scalar, short), z, t, a, a + 0.87, alpha)
  }
  if (t > 1140) drawTerm('four:v0', x, y, z, t, 1141.52, 1143.12)
  const arr = win(t, 1090, 1100.26, 0.51) + win(t, 1100.48, 1106.01, 0.48)
  const vanish = win(t, 1088.19, 1100.26, 0.48) + win(t, 1100.48, 1106.04, 0.39)
  circle(960, 547, 700, 161, P, E(t, 1088.21, 1089.82), vanish)
  circle(tab.xx[0], tab.rowY(0), 86, 52, P, E(t, 1090.64, 1091.96), arr)
  for (let j = 0; j < 3; j++) {
    const a = [1092.4, 1094.03, 1095.12][j],
      col = fields[j][3]
    const v = tab.headX[j],
      w = tab.rowY(0)
    let [u, d] = where('v' + (j + 1))
    let alpha = arr
    circle(v, w, 80, 42, col, E(t, a - 0.36, a + 0.19), alpha)
    // Elbow away from the second row before descending to x_j.
    const start = [v + 74, w + 20],
      bend = [v + 128, w + 84]
    const route = [start, bend, [v + 107, d - 202], [u, d - 51]]
    const progress = E(t, a, a + 0.89)
    curve(route, col, 4, alpha, progress)
    if (progress > 0.12) tip(route, col, 14, alpha, progress)
  }
  for (let i = 0; i < 4; i++) {
    let [a, b] = where('t' + i)
    underline(a, b + 55, 75, Y, E(t, 1098.25 + i * 0.28, 1098.89 + i * 0.28), win(t, 1098.2, 1109))
  }
  legible('zero', 960, 763, 65, t, 1111.21, 1113.2, win(t, 1111.22, 1119.36))
  for (let j = 1; j <= 2; j++) {
    let x = tab.headX[j],
      a = j === 1 ? 1121.32 : 1120.06
    underline(x, tab.Y0 + 38, 205, fields[j][3], E(t, a, a + 0.98), win(t, a, 1127.18))
    let [u, v] = where('v' + (j + 1))
    underline(u, v + 61, 84, fields[j][3], E(t, a + 0.9, a + 1.66), win(t, a + 0.9, 1127.5))
  }
  legible('unit', 960 - 542 * sum, 745, 76, t, 1139.27, 1141.65)
  if (transition) {
    let [v, w] = pos('four:v0', x, y, z)
    circle(v + 5, w, 46, 61, P, E(t, 1143.52, 1145.42), win(t, 1143.5, 1153.7))
  }
  let center = 1155
  legible('sum', center, 731, 83, t, 1153.21, 1157.78)
  for (let j = 0; j <= 3; j++) {
    let a = j === 0 ? 1159.01 : 1162.51 + j
    let [u, v] = pos('four:t' + j, x, y, z),
      [s, q] = pos('four:v' + j, x, y, z)
    underline(
      (u + s) / 2,
      v + 72,
      s - u + 76,
      fields[j - 1]?.[3] || P,
      E(t, a, a + 0.74),
      win(t, a, a + 2.38)
    )
  }
}
function vectors(t, tab) {
  const { rowY, xx, headX } = tab,
    y = 583,
    z = 55
  const specs = [
    ['vecT', 293, 1174.1],
    ['vecX', 836, 1177.2],
    ['vecN', 1202, 1182.1]
  ]
  let point = {}
  for (let [k, x, a] of specs) {
    point[k] = []
    for (let [j, m] of matrices[k].entries()) {
      let start = a + (j ? 1.03 + (j - 1) * 0.52 : 0),
        end = start + (j ? 0.83 : 1.62)
      let target = [x + z * m.ox, y + z * m.oy]
      point[k].push(target)
      if (t > start) drawWrite(c, m, ...target, z, Math.min(1, (t - start) / (end - start)), 1)
    }
  }
  expression('vecY', 1618, y, 58, t, 1185.5, 2.8)
  let th = point.vecT[1][0],
    xc = point.vecX[1][0],
    nc = point.vecN[1][0]
  let which = win(t, 1190.21, 1217.52, 1.25)
  circle(182, y, 34, 40, Y, E(t, 1190.5, 1191.96), which)
  circle(th, y, 78, 176, Y, E(t, 1192.57, 1194.51), which)
  legible('real4', th + 172, 454, 56, t, 1194, 1196.32, which)
  for (let j = 1; j < 5; j++) {
    const [x, h] = point.vecT[j]
    underline(x, h + 30, 59, Y, E(t, 1196.75 + 0.37 * j, 1197.38 + 0.37 * j), win(t, 1196.61, 1199.83))
  }
  let pick = win(t, 1200.48, 1217.83, 0.95),
    x0 = headX[0],
    v = rowY(0)
  circle(xc, y, 107, 208, C, E(t, 1200.44, 1202.1), pick)
  circle((x0 + headX[2]) / 2, v, 417, 55, C, E(t, 1203.52, 1205.45), pick, -0.004)
  const p = E(t, 1202.25, 1204.45)
  const q = [
    [xc - 25, y - 212],
    [xc - 84, 323],
    [headX[1] + 152, 297],
    [headX[1] + 66, v + 49]
  ]
  curve(q, C, 4, pick, p)
  if (p > 0.15) tip(q, C, 13, pick, p)
  for (let j = 0; j < 4; j++) {
    const a = [1205.88, 1208.52, 1210.52, 1212.11][j],
      col = [P, C, G, L][j]
    let [x, q] = point.vecN[j + 1]
    const selected = win(t, a, 1217.51, 0.76)
    underline(x, q + 31, j === 1 ? 135 : 69, col, E(t, a + 0.25, a + 0.7), selected)
    if (j) underline(headX[j - 1], v + 32, 117, col, E(t, a, a + 0.52), selected)
  }
  const tags = E(t, 1220.56, 1222.79)
  label('Parameters', 293, 828, 43, Y, tags)
  label('Inputs', 837, 828, 43, C, E(t, 1223.45, 1224.82))
  label('Features', 1202, 828, 43, G, E(t, 1224.47, 1225.78))
  label('Target', 1618, 828, 43, Y, E(t, 1225.38, 1227.25))
  for (let i = 0; i < 3; i++) {
    let a = 1227.32 + i * 0.78,
      h = win(t, a, 1232.6, 1.05) + win(t, 1246.84 + i * 0.82, 1252.62, 1.18)
    underline(headX[i], tab.Y0 + 36, i === 0 ? 120 : 207, fields[i][3], E(t, a, a + 0.7), h)
    underline(point.vecX[i + 2][0], point.vecX[i + 2][1] + 41, 75, fields[i][3], 1, h)
  }
  let learning = win(t, 1233.56, 1244.96, 1.27)
  // Join the feature columns with a single shared brace while the lecturer
  // describes learning representations.
  brace((headX[0] + headX[2]) / 2, tab.rowY(1) + 38, 840, 36, G, learning)
  const norm = win(t, 1253.13, 1261.36, 1.26)
  if (norm) {
    let [x, h] = point.vecN[4]
    circle(headX[2], v, 75, 48, L, E(t, 1253.33, 1254.8), norm)
    circle(x, h, 63, 38, L, E(t, 1255.13, 1256.48), norm)
    // The leader skirts the price column rather than crossing its numbers.
    let pts = [
      [headX[2] + 65, v + 32],
      [1374, 304],
      [1456, 633],
      [x + 92, h]
    ]
    let k = E(t, 1254.61, 1256.4)
    curve(pts, L, 4, norm, k)
    if (k > 0.15) tip(pts, L, 14, norm, k)
  }
}
// The slide scrolls to the training example; the housing rows stay in view.
// Its lower plate comes to rest just below the training set brace in c.
function settle(t) {
  const p = E(t, 1267.68, 1269.05),
    tint = E(t, 1268.64, 1269.05)
  const f = (a, b) => mix(a, b, p),
    row = i => f(87 + 0.93 * (126 + i * 111), 347 + 78 * i)
  const xx = [-796, -537, -219, 117, 448, 768].map((v, i) =>
    f(960 + v * 0.93, [300, 578, 871, 1174, 1374, 1531][i])
  )
  const header = f(87, 252),
    bar = f(87 + 0.93 * 59, 294)
  const rule = E(t, 1268.11, 1269.05)
  const lineInk =
    rule === 0 ? A : 'rgb(' + [176, 184, 196].map(v => Math.round(mix(v, 255, rule))).join(',') + ')'
  line(f(960 - 909 * 0.93, 252), bar, f(960 + 887 * 0.93, 1647), bar, lineInk, f(3, 2.5))
  for (let [start, end] of [
    [-666.5, 399],
    [608, 1454]
  ]) {
    const x = f(960 + start * 0.93, end)
    line(x, f(87 - 36 * 0.93, 266), x, f(87 + 309 * 0.93, 467), lineInk, f(2.7, 2.5))
  }
  line(1293, 266, 1293, 266 + 201 * rule, W, 2.5, rule)
  const recolor = (prev, after, x, y, size) => {
    tex(id(prev), x, y, size, 1 - tint)
    c.save()
    c.globalCompositeOperation = 'lighter'
    tex(id(after), x, y, size, tint)
    c.restore()
  }
  for (let j = 0; j < 2; j++) {
    tex(id('x' + (j + 1)), xx[0], row(j), f(55.8, 47))
    recolor('y' + (j + 1), 'nextY' + (j + 1), xx[4], row(j), f(55.8, 47))
  }
  for (let i = 0; i < 4; i++) {
    const x = xx[[1, 2, 3, 5][i]],
      s = f(43 * 0.93, 43)
    const [name, , , col] = fields[i]
    // One label per column. Switch capitalization mid-slide, never
    // overprint two different word shapes.
    const channel = (hex, j) => parseInt(hex.slice(j, j + 2), 16)
    const color =
      'rgb(' +
      [1, 3, 5].map(j => Math.round(mix(channel(col, j), channel(i === 3 ? G : C, j), p))).join(',') +
      ')'
    label(p < 0.5 ? (i ? name : 'Size') : name.toLowerCase(), x, header, s, color)
    for (let j = 0; j < 2; j++) recolor('entry' + i + j, 'next' + (2 * i + j), x, row(j), f(57 * 0.93, 50))
  }
  const q = E(t, 1267.68, 1268.87),
    y = mix(583, 724, q)
  const r = 0.77
  // In b, each vector is centered on its TeX box. In c, its ink is
  // centered. Offset each piece to align the two renderings precisely.
  scope(1 - tint, () => {
    for (const [k, x, ink, dest, S] of [
      ['vecT', 293, 285.5, 378, 50],
      ['vecX', 836, 828, 968 - 119.5 * r, 47],
      ['vecN', 1202, 1195, 968 + 152 * r, 47]
    ]) {
      const scale = mix(55, r * S, q),
        X = mix(x, dest + ((x - ink) * r * S) / 55, q)
      for (const m of matrices[k]) drawWrite(c, m, X + scale * m.ox, y + scale * m.oy, scale, 1, 1)
    }
    expression('vecY', mix(1618, 1558, q), y, mix(58, 54 * r, q), t, 1185.5, 2.8)
  })
  c.save()
  c.globalCompositeOperation = 'lighter'
  for (const [k, x, s] of [
    ['T', 378, 50],
    ['X', 968, 47],
    ['Y', 1558, 54]
  ])
    tex(id('compact' + k), x, y, s * r, tint)
  c.restore()
  const a = 1 - E(t, 1267.68, 1268.24)
  for (let [txt, x, col] of [
    ['Parameters', 293, Y],
    ['Inputs', 837, C],
    ['Features', 1202, G],
    ['Target', 1618, Y]
  ])
    label(txt, x, 828, 43, col, a)
}
function draw(t) {
  if (t > 1267.68) return settle(t)
  if (t < 709.38) scope(1 - E(t, 708.66, 709.38), () => ames(t, false))
  else if (t < 871.12) scope(1 - E(t, 870.18, 871.12), () => scalar(t))
  else if (t < 938.82) scope(E(t, 871.12, 872.01) * (1 - E(t, 938.14, 938.82)), () => ames(t, true))
  else if (t < 1068.41) scope(E(t, 938.82, 939.48) * (1 - E(t, 1067.5, 1068.41)), () => trend(t))
  else {
    const tab = example(t, true)
    if (t < 1173.74) scope(1 - E(t, 1172.74, 1173.74), () => terms(t, tab))
    else vectors(t, tab)
  }
}
module.exports = { init, draw }
