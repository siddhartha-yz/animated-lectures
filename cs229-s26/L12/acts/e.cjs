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
    dataset: [T`p_\mathrm{data}`, G],
    uniform: [T`\mathrm{Unif}\{1,\ldots,T\}`, W],
    ell: [T`L_t(\theta)`, P],
    hat: [T`\hat\epsilon_t`, L],
    xtinput: [T`(x_t,t)`, W],
    sigma: [T`\sigma_t`, L],
    root: [T`\sqrt{\tilde\beta_t}`, P, -0.12],
    xi0: [T`\xi`, L],
    step: [T`t=T,T-1,\ldots,1`, W],
    update: [T`\theta\leftarrow\theta-\eta\nabla_\theta L_t(\theta)`, Y],
    zeroT: [T`\xi=0`, M],
    nrm0: [T`\mathcal N(0,I)`, C],
    gt1: [T`t>1`, M],
    termT: [T`L_{T-1}`, P, 0.06]
  })
}
const noisy = 'xt eq sbr x0 plus sremain e0'
const learned = 'ell eq norm e0 sub eno sq'
const next = 'xp eq mu plus sigma xi0'
const sample = 'xp eq mu plus root xi0'
function train(t) {
  const intro = E(t, 1616.08, 1621.28),
    shrink = E(t, 1660.89, 1665.92),
    v = E(t, 1687.54, 1692.13)
  const gallery = E(t, 1623.66, 1628.73),
    sel = E(t, 1631.6, 1637.4)
  const k = eq(sy.target, 960, 398 - 230 * intro, 87 - 19 * intro, t, -1, 0, 1 - E(t, 1642.34, 1646.65))
  if (t <= 1645.88)
    scope(gallery * (1 - E(t, 1637.47, 1638.64)), () => {
      for (let j of [0, 1, 3, 4, 2]) {
        const d = j === 2 ? sel : 0
        const u = E(t, 1623.53 + j * 0.67, 1625.07 + j * 0.67)
        tile(
          344 + j * 308,
          495 + 41 * d,
          235 * u + 103 * d,
          1,
          [1, 3, 0, 2, 5][j],
          1 - (j === 2 ? 0 : 0.38 * sel)
        )
      }
      put('x0', 960, 787, 68, t, 1634.12, 1637.15)
    })
  const select = E(t, 1635.47, 1641.47)
  const s = E(t, 1642.57, 1648.51)
  const x = 960 - 532 * s
  eq('x0 from dataset', x - 33 * v, 383 - 203 * shrink - 57 * v, 75 - 10 * shrink - v, t, 1638.68, 1641.61)
  const st = eq(
    'ttime from uniform',
    1317 - 375 * shrink + 19 * v,
    383 - 203 * shrink - 57 * v,
    71 - 15 * shrink + v,
    t,
    1643.77,
    1649.58
  )
  per(t, 1650.72, 1665.25, () => {
    const q = eq('L0 plus dots plus LL plus dots plus termT', 960, 647, 68, t, 1650.32, 1655.23)
    frame(q[4], t, 1655.26, 1665.13, P, 10)
  })
  const r = row('nht from std', 1500 + 18 * v, 180 - 57 * v, 64 + v)
  render(r, t, 1665.34, 1670.98)
  const weighted = row(sy.noisy, 960, 691 - 340 * v, 76)
  const a = E(t, 1676.16, 1685.3)
  const left = E(t, 1669.97, 1673.08),
    y = 427 - 10 * a
  scope(1 - E(v, 0, 0.32), () => {
    tile(420, y, 227, 1, 0, left)
    tile(1494, y, 227, 0, 0, left, 4)
    tile(960, y, 227, 0.65, 0, a, 4)
    const s = E(t, 1679.71, 1683.96)
    follow(t, [561, y], [816, y], 1679.44, 1684.61, G)
    follow(t, [1352, y], [1104, y], 1682.31, 1686.24, L)
  })
  render(weighted, t, 1672.86, 1687.87)
}
function learning(t) {
  const u = E(t, 1738.94, 1745.21),
    k = E(t, 1764.39, 1769.42)
  const a = eq('x0 from dataset', 395, 123, 64, t, 1688.56, 1691.11, 1 - k)
  eq('ttime from uniform', 961, 123, 57, t, 1688.56, 1691.11, 1 - k)
  const fresh = row('nht from std', 1518, 123, 65),
    simple = row('e0 from std', 1518, 123, 65)
  const x = row(sy.noisy, 960, 351, 76),
    y = row(noisy, 960, 351, 76)
  const p = row('ell eq norm nht sub eno sq', 960, 587, 77),
    q = row(learned, 960, 587 - 195 * k, 77)
  scope(1 - E(k, 0, 0.62), () => {
    transit(fresh, simple, u, [
      [1, 1],
      [2, 2]
    ])
    transit(x, y, u, [
      [0, 0],
      [1, 1],
      [2, 2],
      [3, 3],
      [4, 4],
      [5, 5]
    ])
  })
  if (t < 1738.94) {
    item(p[5], t, 1692.49, 1698.6)
    under(p[5], t, 1698.91, 1701.64, Y)
    render(p.slice(0, 3), t, 1701.29, 1706.02)
    item(p[3], t, 1706.16, 1709.52)
    item(p[4], t, 1710.07, 1710.78)
    item(p[6], t, 1715.48, 1718.46)
    under(p[3], t, 1725.64, 1731.51, L)
    under(fresh[0], t, 1731.9, 1736.83, L)
  } else
    transit(p, q, u, [
      [0, 0],
      [1, 1],
      [2, 2],
      [4, 4],
      [5, 5],
      [6, 6]
    ])
  under(p[0], t, 1719.63, 1724.99, Y)
  under(simple[0], t, 1745.67, 1748.79, L)
  under(y[6], t, 1748.04, 1750.21, L)
  under(q[3], t, 1749.57, 1751.76, L)
  under(q[5], t, 1769.68, 1774.7, Y)
}
function generate(t) {
  const p = E(t, 1772.9, 1777.55),
    r = E(t, 1788.09, 1793.81),
    z = E(t, 1801.28, 1803.39)
  const t0 = 1 - E(t, 1784.63, 1788.01)
  eq(learned, 960, 392 - 274 * p, 77 - 18 * p, t, -1, 0, t0)
  strip(t, {
    y: 439 - 117 * r,
    s: 0.88 - 0.22 * r,
    sel: 5 - 5 * E(t, 1780.54, 1787.51) + 5 * r,
    present: 6,
    A: p * (1 - E(z, 0, 0.32)),
    backward: 5 * E(t, 1780.53, 1787.25),
    labels: false
  })
  put('pth', 960, 813, 62, t, 1780.71, 1782.46, t0)
  eq('xT from nrm0', 960, 710 - 586 * z, 75 - 10 * z, t, 1797.16, 1801.09)
}
function backwards(t) {
  const v = E(t, 1810.14, 1814.21),
    r = E(t, 1837.21, 1841.62),
    q = E(t, 1871.95, 1875.21)
  const intro = E(t, 1803.39, 1805.25)
  if (t >= 1803.39) eq('xT from nrm0', 960 - 496 * intro, 124, 65)
  eq('step', 1333, 124, 58, t, 1804.76, 1809.19)
  const model = eq('xtinput to eno', 960, 351 - 71 * r, 81 - 17 * r, t, 1810.78, 1815.78)
  const pos = row(next, 960, 617, 73)
  const mean = row(sy.predict, 960, 571 - 126 * q, 74 - 6 * q)
  const swap = E(t, 1840.24, 1843.03)
  render(pos.slice(0, 2), t, 1818.13, 1822.74, 1 - swap)
  item(pos[2], t, 1822.74, 1826.17, 1 - swap)
  render(pos.slice(3), t, 1826.18, 1829.53, 1 - swap)
  under(pos[2], t, 1836.71, 1839.92, Y)
  item(mean[0], t, 1844.57, 1849.6)
  ;[
    [1852.64, 1853.31],
    [1853.86, 1858.61],
    [1858.49, 1859.71],
    [1859.71, 1860.78],
    [1860.78, 1861.68],
    [1861.68, 1866.95],
    [1866.95, 1870.94],
    [1870.73, 1871.69]
  ].forEach(([a, b], i) => item(mean[i + 1], t, a, b))
  under(mean[0], t, 1870.11, 1876.83, Y)
  const y = 657,
    k = E(t, 1909.09, 1914.25)
  const m = row(next, 960, y, 73),
    n = row(sample, 960, y, 73)
  if (!k) {
    render(m.slice(0, 2), t, 1878.27, 1881.89)
    const f = E(t, 1881.37, 1884.02)
    const x = mix(mean[0].x, m[2].x, E(f, 0, 0.68))
    move({ ...mean[0], x }, { ...m[2], x }, f, 4, E(f, 0.43, 0.77))
    render(m.slice(3), t, 1884.09, 1887.58)
  } else
    transit(m, n, k, [
      [0, 0],
      [1, 1],
      [2, 2],
      [3, 3],
      [5, 5]
    ])
  const v1 = E(t, 1917.11, 1921.41)
  eq('xi0 from std', 526, 809, 57, t, 1887.34, 1894.33)
  eq('sigma eq root', 1310, 809, 56, t, 1895.51, 1902.66, 1 - E(v1, 0, 0.66))
  eq('T1 sep zeroT', 1310, 809, 53, t, 1919.85, 1922.71)
  under(n[4], t, 1913.79, 1916.87, P)
}
function draw(t) {
  if (t < 1692.13) train(t)
  else if (t < 1773.11) learning(t)
  if (t >= 1773.11 && t < 1803.39) generate(t)
  if (t >= 1803.39) backwards(t)
}
module.exports = { init, draw }
