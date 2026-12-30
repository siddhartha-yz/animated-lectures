'use strict'
// Unit vectors for the geometric demonstration, not a recorded embedding data set.
// Angular order, dot-product order, and nearest-neighbour order all coincide.
const {
  c,
  C,
  G,
  O,
  Y,
  P,
  L,
  B,
  W,
  M,
  K,
  scope,
  init: load,
  at,
  view,
  put,
  eq,
  row,
  note,
  item,
  move,
  render,
  trace,
  line,
  dot,
  ray,
  dash,
  lerp,
  E,
  mix,
  circ,
  stroke,
  loop,
  bezier
} = require('./rep.cjs')
const { PI, cos, sin, sqrt, hypot, min, max, acos } = Math
const count = 38
const unit = v => v.map(x => x / hypot(...v))
const inner = (a, b) => a.reduce((s, n, i) => s + n * b[i], 0)
const query = unit([0.67, -0.62, 0.43])
const pts = Array.from({ length: count }, (_, i) => {
  const z = ((i + 0.5) * 2) / count - 1
  const r = sqrt(1 - z * z),
    a = (i + 0.72) * PI * (3 - sqrt(5))
  const p = [r * cos(a), r * sin(a), z]
  return { p, s: inner(query, p), i }
})
const ranked = [...pts].sort((a, b) => b.s - a.s)
ranked.forEach((p, j) => (p.rank = j))
async function init() {
  await load({
    dseq: ['\\{d_1,\\ldots,d_n\\}', G],
    amin: ['\\min', Y],
    amax: ['\\max', Y],
    si: ['i', Y],
    mn: ['\\mathrm m', Y],
    in0: ['\\mathrm{in}', Y],
    ax0: ['\\mathrm{ax}', Y],
    dp1: ['\\phi_\\theta(d_1)', G],
    dpi: ['\\phi_\\theta(d_i)', G],
    dpN: ['\\phi_\\theta(d_n)', G],
    tpq: ['\\phi_\\theta(q)^\\top', C],
    d2: ['d_2', G],
    dN: ['d_n', G],
    dj: ['d_j', O],
    q1: ['q', C],
    id: ['i^*', Y, -0.11],
    nearest: ['\\underset{i}{\\arg\\max}', Y, 0.31],
    knn: ['k', Y],
    n10: ['10', Y],
    retr: ['\\{d_{i_1},\\ldots,d_{i_k}\\}', G],
    rank1: ['d_{i_1}', G],
    rankk: ['d_{i_k}', G]
  })
}
function proj(x, y, r, yaw, elev) {
  const view = p => {
    const [a, b, z] = p
    const u = a * cos(yaw) - b * sin(yaw),
      v = a * sin(yaw) + b * cos(yaw)
    return [x + r * u, y + r * (v * sin(elev) - z * cos(elev))]
  }
  const depth = ([a, b, z]) => (a * sin(yaw) + b * cos(yaw)) * cos(elev) + z * sin(elev)
  return { view, depth }
}
function sphere(x, y, r, yaw, elev, opt = {}) {
  const { view, depth } = proj(x, y, r, yaw, elev)
  const { fade = 1, load = 1, q = 1, active = -1, k = 0, showVectors = 0, ranks = 0 } = opt
  const Q = view(query)
  scope(fade, () => {
    circ(x, y, r, load, '#6893AD', 2, 0.81)
    const arcs = []
    for (let j = -1; j < 5; j++) {
      let n = 106
      for (let a = 0; a < n; a++) {
        if (a / n > load) break
        const vec = v =>
          j < 0 ? [cos(v), sin(v), 0] : [cos(v) * cos((j * PI) / 5), cos(v) * sin((j * PI) / 5), sin(v)]
        const start = vec((2 * PI * a) / n),
          end = vec((2 * PI * (a + 1)) / n)
        const visible = depth(start) > 0
        if (visible || a % 2 === 0) arcs.push([start, end, visible])
      }
    }
    for (let front of [false, true]) {
      c.beginPath()
      for (let [a, b, v] of arcs)
        if (v === front) {
          c.moveTo(...view(a))
          c.lineTo(...view(b))
        }
      stroke(front ? '#426F87' : '#264156', 1.9)
    }
    const sorted = [...pts].sort((a, b) => depth(a.p) - depth(b.p))
    for (let pt of sorted) {
      const pos = view(pt.p)
      const h = E(load, pt.i / (count + 6), (pt.i + 6) / (count + 6))
      if (h <= 0) continue
      const sel = pt.rank < k || pt.i === active
      const col = sel ? Y : depth(pt.p) > 0 ? G : '#6C94BA'
      if (sel) dash(...pos, ...Q, col, 2.75, ranks * h)
      if (showVectors > 0 || pt.i === active)
        trace([x, y], pos, h, col, pt.i === active ? 4.4 : 1.7, pt.i === active ? 1 : 0.61 * showVectors)
    }
    if (q > 0) ray([x, y], Q, q, C, 5, 17)
    for (let pt of sorted) {
      const h = E(load, pt.i / (count + 6), (pt.i + 6) / (count + 6))
      const sel = pt.rank < k || pt.i === active
      dot(...view(pt.p), sel ? Y : depth(pt.p) > 0 ? G : '#6C94BA', h * (sel ? 11 : 8 + 2 * depth(pt.p)))
    }
    if (q > 0) dot(...Q, C, 14, q)
  })
  return { Q, view, depth }
}
function scores(x, y, w, h, p = 1, k = 0, order = 0, active = -1) {
  const baseline = y + h / 2
  line(x - 19, baseline, x + w + 19, baseline, M, 3, p)
  for (const pt of pts) {
    const u = E(p, pt.i / (count + 6), (pt.i + 6) / (count + 6))
    const pos = x + (w * mix(pt.i, pt.rank, order)) / (count - 1)
    const col = pt.i === active || pt.rank < k ? Y : pt.s > 0 ? G : L
    trace([pos, baseline], [pos, baseline - pt.s * h * 0.5], u, col, 8, u)
  }
}
// The lecturer first starts min_i. Only the suffix is rubbed out,
// and the index stays exactly where he wrote it.
function objective(t) {
  const { hl } = view(t)
  const before = 1 - E(t, 3058.74, 3059.48)
  const choice = row('mn ax0 tpq dpi', 1362, 242, 75)
  const a = choice[0],
    b = choice[1]
  a.x -= 18
  b.x -= 22
  const X = (a.x - a.w / 2 + b.x + b.w / 2) / 2
  item(a, t, 3053.15, 3053.81)
  put('in0', b.x - 6, b.y - 8, b.s, t, 3053.8, 3054.59, before)
  put('si', X, 318, 53, t, 3054.86, 3055.62)
  item(b, t, 3059.78, 3060.71)
  item(choice[2], t, 3061.34, 3064.69)
  item(choice[3], t, 3065.13, 3068.59)
  hl(choice[2], 1043, 1045, C)
  hl(choice[3], 1039, 1042, G)
}
function table(t) {
  const { u, draw, add, box, hl, txt, span } = view(t)
  const step = u(1043, 1045.93),
    top = u(1045.91, 1046.89),
    ten = u(1047, 1047.95)
  const k2 = u(1056, 1058.93) - u(1066, 1068)
  const k = 10 * k2 + (top + 9 * ten) * (1 - u(1052, 1054.72)) + u(1067, 1068.8)
  const sorted = u(1046, 1047.9)
  const active = step > 0 && step < 1 ? Math.floor(step * count) : -1
  const ang = -0.19 + 0.47 * u(1037, 1044) - 0.87 * u(1054.04, 1058) + 0.78 * u(1062, 1067.62)
  const start = E(t, 3028.42, 3036.73)
  const q = E(t, 3041.99, 3044.81)
  const slide = E(t, 3051.43, 3053.46)
  const x = mix(1409, 491, slide)
  const y = 452
  const left = 1 - E(t, 3050.48, 3051.83)
  const sphereModel = sphere(x, y, 325, ang, 0.48 + 0.23 * u(1055, 1058), {
    load: start,
    q,
    fade: E(start, 0, 0.33),
    active,
    k: k > 0 ? Math.ceil(k) : u(1031, 1031.82) - u(1032, 1032.88),
    ranks: u(1031, 1031.53),
    showVectors: u(1038, 1042.93) - u(1044, 1045.82)
  })
  const Q = sphereModel.Q
  const label = draw('pq', Q[0] + 83, Q[1] - 79, 55, 1028.37, 1028.96)
  if (left > 0)
    scope(left, () => {
      const shift = 409 * (1 - E(t, 3021.85, 3025.08))
      const intro = put('dseq', 557 + shift, 318, 70)
      trace(
        [intro.x - intro.w / 2, 378],
        [intro.x + intro.w / 2, 378],
        E(t, 3003.27, 3006.97),
        G,
        3,
        1 - E(t, 3019.42, 3021.73)
      )
      hl(put('query', 547 + shift, 692, 83), 1019, 1021, C)
      note('query', 712 + shift, 692, 57, W, t, 3008.87, 3011.35, 1 - E(t, 3037.91, 3041.12))
      const X = [259, 547, 837]
      for (let [j, x] of X.entries()) {
        const [a, b] = [
          [3028.46, 3031.13],
          [3031.12, 3031.92],
          [3032, 3034.36]
        ][j]
        put(['dp1', 'dots', 'dpN'][j], x, 516, 58, t, a, b)
      }
      note('Compute', 418, 412, 47, W, t, 3025.62, 3027.33)
      note('in advance', 633, 412, 47, W, t, 3034.84, 3037.19)
      put('phi', 550 + shift, 412, 64, t, 3022.13, 3024.85, 1 - E(t, 3025.06, 3025.98))
      bezier(952, 506, 1064, 460, start, G, 19)
      bezier(636, 693, 1093, 668, q, C, -32)
    })
  objective(t)
  const content = u(1051, 1051.93)
  scores(1052, 378, 633, 326, step, k, sorted, active)
  txt('top 10', 1356, 776, 55, Y, 1047, 1047.91, 1 - u(1050, 1051.03))
  txt('vector database', 1356, 776, 57, W, 1051, 1051.88, 1 - u(1052, 1052.64) + u(1065.53, 1066))
  if (t >= at(1052) && t < at(1065.65))
    scope(u(1052.66, 1053.38) - u(1064.73, 1065.52), () => {
      draw('knn', 1105, 776, 61, 1052.21, 1052.95)
      txt('nearest neighbors', 1389, 776, 58, W, 1052.59, 1053.57)
    })
}
module.exports = { init, query, pts, ranked, sphere, scores, table, objective }
