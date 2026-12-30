'use strict'
const {
  c,
  T,
  W,
  Y,
  B,
  C,
  G,
  L,
  O,
  M,
  R,
  K,
  P,
  mix,
  E,
  win,
  pulse,
  scope,
  line,
  arrow,
  brace,
  disk,
  stroke,
  label,
  init: load,
  put,
  row,
  item,
  render,
  eq,
  move,
  bounds,
  under,
  mark,
  per,
  note,
  frame,
  axes,
  bezier,
  transit,
  tile,
  sy,
  sequence,
  follow,
  surface,
  gaussianPair,
  strip,
  box,
  loop
} = require('./chain.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math
async function init() {
  await load({
    from: [T`\sim`, M],
    ell: [T`L_t(\theta)`, P],
    xtinput: [T`(x_t,t)`, W],
    root: [T`\sqrt{\tilde\beta_t}`, P, -0.12],
    xi0: [T`\xi`, L],
    step: [T`t=T,T-1,\ldots,1`, W],
    zeroT: [T`\xi=0`, M],
    nrm0: [T`\mathcal N(0,I)`, C],
    thousand: [T`1{,}000`, W, -0.07],
    upd: [T`\leftarrow`, W],
    eta: [T`\eta`, G],
    grad: [T`\nabla_\theta`, L],
    na: [T`\nabla_\theta L_t(\theta)`, L],
    sgd: [T`\mathrm{SGD}`, Y]
  })
}
const loss = 'ell eq norm e0 sub eno sq'
const delta = 'theta upd theta sub eta grad ell'
function preserve(t) {
  const v = 1 - E(t, 1939.53, 1941.23)
  scope(v, () => {
    eq('xT from nrm0', 464, 124, 65)
    eq('step', 1333, 124, 58)
    eq('xtinput to eno', 960, 280, 64)
    eq(sy.predict, 960, 445, 68)
    eq('xp eq mu plus root xi0', 960, 657, 73)
    eq('xi0 from std', 526, 809, 57)
    eq('T1 sep zeroT', 1310, 809, 53)
  })
}
function denoise(t) {
  const enter = E(t, 1940.15, 1942.14),
    z = E(t, 1970.57, 1975.16),
    u = E(t, 1985.59, 1989.51),
    b = E(t, 2013.39, 2018.67)
  const r = 1 - E(t, 2067.92, 2070.11)
  const y = 417 - 84 * z + 75 * b
  if (t < 1990)
    scope(1 - E(u, 0.02, 0.13), () => {
      strip(t, {
        y,
        s: 1 - 0.19 * z,
        A: enter,
        forward: 5 * E(t, 1951.49, 1958.57),
        backward: 5 * E(t, 1958.25, 1961.94)
      })
      under({ x: 327, y: y - 246, w: 220, h: 62 }, t, 1955.39, 1958.86, C)
      under({ x: 1486, y: y + 345, w: 277, h: 59 }, t, 1960.07, 1964.3, Y)
      eq('bigT eq thousand', 960, 738, 79, t, 1974.22, 1977.78)
      const p = E(t, 1978.29, 1982.95)
      const l = 676 - 431 * p,
        h = 782
      line(l, h, 825, h, M, 3, p)
      line(1095, h, 1920 - l, h, M, 3, p)
      for (let i = 0; i <= 32; i++) {
        const n = i / 32
        const x = mix(l, 825, n)
        for (const xx of [x, 1920 - x]) line(xx, h - 12, xx, h + 12, M, 2.4, p)
      }
    })
  if (!u) return
  const signal = 0.18 * E(t, 1992.53, 1998.01) + 0.47 * E(t, 1999.48, 2006.94) + 0.35 * E(t, 2006.92, 2013.91)
  const k = E(t, 2032.53, 2037.41),
    right = E(t, 2045.42, 2053.04)
  scope(r, () => {
    const travel = E(u, 0.13, 1)
    const left = mix(1552.92, 960, travel) - 688 * b,
      size = mix(168.48, 586, travel) - 337 * b,
      yc = 333 + 81 * travel + 13 * b
    tile(left, yc, size, signal, 0, E(u, 0, 0.09), 5)
    const start = E(t, 2013.22, 2015.94)
    put('x0', left, yc + size / 2 + 68, 62, t, 2013.03, 2015.01)
    const xs = [272, 617, 960, 1303, 1648]
    for (let i = 4; i > 0; i--) {
      const f = E(t, 2014.38 + (4 - i) * 0.9, 2016.68 + (4 - i) * 0.9)
      if (!f) continue
      const x = xs[i],
        p = E(t, 2033.05 + (4 - i) * 0.68, 2034.49 + (4 - i) * 0.68)
      if (i === 2) put('dots', x, yc, 84, t, -1, 0, f)
      else {
        tile(x, yc, 249, [1, 0.97, 0.5, 0.18, 0][i], 0, f, i)
        put(['x0', 'x1', 'dots', 'xP', 'xT'][i], x, yc + 193, 62, t, -1, 0, f)
      }
      if (p > 0) bezier(x - 43, 282, xs[i - 1] + 43, 282, p, Y, -87)
    }
    const m = eq('pstep', 960, 113, 69, t, 2023.87, 2029.31)
    under(m[0], t, 2031.26, 2037.02, Y)
  })
}
function optimizer(t) {
  const y = 440 - 219 * E(t, 2089.77, 2093.24)
  const a = eq(loss, 960, y, 89, t, 2069.14, 2075.04)
  under(a[3], t, 2095.42, 2096.68, L)
  under({ ...a[5], x: a[5].x - 0.01 * a[5].w, w: a[5].w * 0.23 }, t, 2096.29, 2097.96, Y)
  const q = row(delta, 960, 570, 88)
  const v = E(t, 2099.61, 2102.29)
  move(a[0], q[6], v, 112, v)
  item(q[5], t, 2102.05, 2102.95)
  render(q.slice(0, 5), t, 2102.24, 2105.41)
  under(q[0], t, 2105.08, 2108.61, Y)
  under(a[0], t, 2115.17, 2121.36, P)
  const d = E(t, 2137.88, 2139.89)
  under(bounds(q, 5, 6), t, 2123.52, 2138.26, L)
  note('Backpropagation', 960, 764, 52, L, t, 2130.74, 2134.01, 1 - d)
  under(bounds(q), t, 2139.25, 2145.61, Y)
  put('sgd', 960, 764, 55, t, 2140.13, 2142.76)
}
function stack(t) {
  const v = E(t, 2148.23, 2151.79),
    k = E(t, 2160.14, 2162.99),
    h = E(t, 2193.87, 2197.86)
  const x = 960 - 397 * v + 397 * h,
    m = 89 - 23 * v + 15 * h
  const a = eq(loss, x, 221 + 15 * v, m)
  const b = eq(delta, x, 570 - 143 * v, m)
  const p = put('sgd', x, 764 - 152 * v, 55, t, -2, -1, 1 - k)
  under(bounds(a), t, 2154.03, 2159.47, P)
  frame(bounds(b), t, 2160.02, 2166.77, Y)
  const f = E(t, 2163.46, 2166.09)
  note('Optimizer', x, 612, 55, Y, t, 2163.08, 2166.75, 1 - h)
  scope(1 - E(h, 0, 0.37), () => {
    for (let [i, w] of ['Diffusion', 'Language models', 'Linear regression'].entries()) {
      const y = 231 + 211 * i
      const start = 2171.99 + 1.9 * i
      follow(t, [788, 611], [1222, y], start - 1.85, start, Y, (i - 1) * 56)
      note(w, 1492, y, 55, W, t, start - 0.88, start + 1.16)
    }
  })
  under(bounds(a), t, 2196.53, 2199.61, P)
  under(bounds(b, 5, 6), t, 2201.23, 2205.61, L)
  under(b[0], t, 2205.34, 2208.4, Y)
}
function draw(t) {
  if (t <= 1941.23) preserve(t)
  if (t > 1940.15 && t <= 2070.11) denoise(t)
  if (t > 2069.14 && t < 2148.23) optimizer(t)
  if (t >= 2148.23) stack(t)
}
module.exports = { init, draw }
