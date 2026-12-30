'use strict'
const {
  T,
  c,
  W,
  Y,
  C,
  G,
  P,
  B,
  L,
  R,
  M,
  O,
  K,
  mix,
  E,
  win,
  scope,
  curve,
  tip,
  arrow,
  line,
  disk,
  brace,
  label,
  init: load,
  put,
  eq,
  item,
  row,
  move,
  bounds,
  render,
  under,
  mark,
  note,
  frame,
  at,
  use,
  pass,
  spline
} = require('./policy.cjs')
const { max, min, sin, cos, PI, abs, hypot } = Math
const { hand } = require('../../L16/acts/ink.cjs')
const terms = {
  mul: ['\\cdot', W],
  numR: ['\\pi_\\theta(a_t\\!\\mid\\!s_t)', Y],
  denR: ['\\pi_{\\rm old}(a_t\\!\\mid\\!s_t)', L],
  ratR: ['\\frac{\\pi_\\theta(a_t\\!\\mid\\!s_t)}{\\pi_{\\rm old}(a_t\\!\\mid\\!s_t)}', C],
  rat: ['r_t', C, 0.12],
  adv: ['\\hat A', Y, -0.069],
  advat: ['\\hat A(a_t,s_t)', Y],
  baseR: ['B(s_t)', C, 0.05],
  returnR: ['R_{\\ge t}', G, 0.064],
  Aold: ['\\mathbb E_{a_t\\sim\\pi_{\\rm old}(\\cdot\\mid s_t)}', W, 0.12],
  Snew: ['\\mathbb E_{s_t\\sim d_{\\pi_\\theta}}', W, 0.13],
  Sold: ['\\mathbb E_{s_t\\sim d_{\\pi_{\\rm old}}}', W, 0.13],
  apprR: ['\\approx', W],
  jr: ['J_{\\rm PPO}', W, 0.08],
  gtR: ['>', W],
  ltR: ['<', W],
  ggR: ['\\gg', W],
  epRH: ['\\epsilon_{\\rm high}', L, 0.12],
  epRL: ['\\epsilon_{\\rm low}', L, 0.12],
  p28: ['0.28', L],
  p20: ['0.2', L],
  p50: ['0.5', L],
  p128: ['1.28', L],
  p80: ['0.8', L],
  n10: ['10', C],
  d0: ['0', P],
  df: ['\\nabla_\\theta', P, 0.07],
  mtR: ['\\mapsto', W],
  ct: ['C_t(\\theta)', G],
  Rlo: ['\\big(', W],
  Rhi: ['\\big)', W],
  normClip: ['\\operatorname{clip}_{[1-\\epsilon_{\\rm low},1+\\epsilon_{\\rm high}]}', L, 0.19],
  minR: ['\\min', W],
  intervalR: ['[1-\\epsilon_{\\rm low},\\,1+\\epsilon_{\\rm high}]', L, 0.023],
  lbR: ['\\bigl\\{', W],
  rbR: ['\\bigr\\}', W],
  csep: [',', W, 0.225]
}
async function init() {
  await load(terms)
}
function numerator(t, x, y, s, a, b, d, e) {
  const n = row('numR', x, y - 0.8 * s, s),
    m = row('denR', x, y + 0.8 * s, s)
  const w = max(n[0].w, m[0].w) + s * 0.26
  const f = E(t, b - 0.75, b + 0.14)
  item(n[0], t, a, b)
  item(m[0], t, d, e)
  line(x - 0.5 * w, y, x + w * (f - 0.5), y, C, 4, f)
  return { x, y, w, h: 2.74 * s, n: n[0], m: m[0] }
}
function arc(x, y, r, t, a, b, col) {
  const u = E(t, a, b)
  if (!u) return
  scope(1, () => {
    c.beginPath()
    c.arc(x, y, r, -PI / 2, -PI / 2 + 2 * PI * u)
    c.strokeStyle = col
    c.lineWidth = 4.3
    c.stroke()
  })
}
function face(t, x, y, s) {
  arc(x, y, s, t, 2397.6, 2399.24, Y)
  disk(x - s * 0.31, y - s * 0.28, s * 0.074, Y, E(t, 2399.33, 2399.53))
  disk(x + s * 0.31, y - s * 0.28, s * 0.074, Y, E(t, 2399.54, 2399.74))
  curve(
    [
      [x - s * 0.51, y + s * 0.04],
      [x - s * 0.35, y + s * 0.84],
      [x + s * 0.27, y + s * 0.84],
      [x + s * 0.51, y + s * 0.04]
    ],
    Y,
    4.7,
    1,
    E(t, 2399.78, 2400.92)
  )
}
function quadrant(t) {
  const a = E(t, 2472.18, 2476.76),
    d = E(t, 2573.67, 2576.93),
    u = E(t, 2441.57, 2444.76)
  const y = 543 - 119 * a - 180 * d
  const s = 78 - 12 * d,
    x = 403 - 30 * d
  const x2 = 883 - 86 * d
  const pos = eq('adv gtR zero', x, y, s, t, 2362.62, 2364.38)
  const q = row('rat gtR epsh', x2, y, s)
  const r = row('rat ggR one', x2, y, s)
  const p = move(r[0], q[0], E(t, 2441.57, 2443.12), 0, E(t, 2364.66, 2366.07))
  render(r.slice(1), t, 2366.08, 2368.47, 1 - E(t, 2441.57, 2442.76))
  render(q.slice(1), t, 2442.91, 2445.02)
  under(pos[0], t, 2370.09, 2374.86, Y)
  under(bounds(r), t, 2380.48, 2385.97, C)
  under(bounds(r), t, 2393.75, 2398.43, C)
  under(bounds(r), t, 2404.7, 2411.73, C)
  under(bounds(r), t, 2439.15, 2441.31, C)
  under(bounds(q), t, 2450.97, 2455.72, C)
  under(bounds(q), t, 2570.72, 2573.23, C)
  face(t, 1177 - 93 * d, y, 47 - 5 * d)
  const h = E(t, 2445.71, 2447.35)
  scope(h * (1 - E(t, 2466.68, 2471.3)), () => {
    const v = eq('epRH eq p20 csep p28', 913, y + 152, 61, t, 2445.46, 2449.46)
    under(v[4], t, 2450.45, 2453.32, L)
    const k = eq('rat gtR p128', 1446, y + 152, 62, t, 2451.04, 2454.47)
    under(k[2], t, 2454.42, 2457.4, L)
  })
  scope(1 - E(t, 2470, 2473.58), () => {
    put('alg', 1523, y - 88, 68, t, 2417.94, 2419.12)
    hand('no need to reinforce', 1523, y + 25, 47, W, t, 2419.36, 2425.11)
  })
  if (t > 2470)
    scope(E(t, 2470, 2473.58), () => {
      hand('no need to reinforce', 1519 - 67 * d, y + 16, 43, W, 2427, 2419, 2425)
    })
  if (a > 0) {
    const yy = 665 - 245 * d
    const m = eq('adv gtR zero', x, yy, s, t, 2473.01, 2475.73)
    const g = E(t, 2489.1, 2492.31),
      f = E(t, 2560.92, 2567.47)
    const l = row('rat le epsh', x2, yy, s),
      v = row('rat le p50', x2, yy, s)
    for (let i = 0; i < 2; i++) {
      const n = E(t, 2490.09, 2492.31) * (1 - E(t, 2562.11, 2564.43)),
        xs = mix(l[i].x, v[i].x, n)
      item({ ...l[i], x: xs }, t, 2476.04 + 2.26 * i, 2478.46 + 2.18 * i)
    }
    item(l[2], t, 2480.21, 2487.87, 1 - E(t, 2489.1, 2490.12))
    item(l[2], t, 2564.31, 2567.35, f)
    item(v[2], t, 2490.74, 2493.83, g * (1 - E(t, 2560.92, 2562.43)))
    under(m[0], t, 2498.11, 2501.05, Y)
    under(v[2], t, 2501.26, 2504.68, L)
    under(bounds(l), t, 2565.68, 2569.13, L)
    const unit = eq('df ratR', 1448, yy, 69 - 10 * d, t, 2540.28, 2551.66)
    under(unit[0], t, 2552.34, 2556.68, P)
    under(unit[1], t, 2557.17, 2561.86, C)
  }
  if (d > 0) {
    const z = eq('adv ltR zero', x, 592, s, t, 2576.12, 2579.28)
    const z2 = eq('adv ltR zero', x, 757, s, t, 2578.88, 2581.49)
    const b = eq('rat ltR epsl', x2, 592, s, t, 2582.46, 2587.32)
    const g = eq('rat ge epsl', x2, 757, s, t, 2619.61, 2623.6)
    under(b[0], t, 2590.67, 2593.61, C)
    under(z[0], t, 2593.58, 2596.11, Y)
    under(bounds(b), t, 2597.04, 2601.7, L)
    scope(1 - E(t, 2606.41, 2608.98), () => eq('epRL eq p20', 1438, 592, 59, t, 2587.48, 2590.58))
    hand('no need to update', 1438, 603, 44, W, t, 2609.02, 2614.14)
    hand('as usual', 1447, 774, 52, W, t, 2624.01, 2628.82)
    under(z2[0], t, 2628.52, 2631.68, Y)
    under(bounds(g), t, 2636.64, 2645.74, C)
  }
}
module.exports = { init, terms, numerator, quadrant }
