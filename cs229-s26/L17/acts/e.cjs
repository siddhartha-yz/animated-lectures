'use strict'
// Lecture 20, 1422.133–1765.383. §21.1–2. Sampling from the current policy.
// Keep the actual question that interrupts the introduction to PPO.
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
  at,
  use,
  pass,
  replaceTerms,
  spline
} = require('./policy.cjs')
const { terms: fromD, tree, baseline } = require('./d.cjs')
const { clock } = require('./c.cjs')
const { min, max, abs, sin, cos, PI } = Math
const terms = {
  ...fromD,
  ppE: [T`\mathrm{P}`, Y],
  ooE: [T`\mathrm{O}`, Y],
  pe1: [T`\mathrm{roximal}`, W],
  pe2: [T`\mathrm{olicy}`, W],
  pe3: [T`\mathrm{ptimization}`, W],
  poste: [T`\text{post-training}\,?`, C],
  stable: [T`\text{post-training stability}\,?`, C],
  whyE: [T`?`, C],
  sourceE: [T`\tau\sim\pi_\theta`, Y],
  thetaE: [T`\theta`, Y, -0.05],
  alpE: [T`\alpha`, G],
  upd: [T`\leftarrow`, W],
  pi1E: [T`\pi_{\theta_1}`, L, 0.08],
  pi0E: [T`\pi_{\theta_0}`, Y, 0.08],
  theta0E: [T`\theta_0`, Y, 0.065],
  theta1E: [T`\theta_1`, L, 0.065],
  theta2E: [T`\theta_2`, C, 0.065],
  s0E: [T`\tau\sim\pi_{\theta_0}`, Y, 0.06],
  s1E: [T`\tau\sim\pi_{\theta_1}`, L, 0.06],
  grad0E: [T`\nabla\eta(\theta_0)`, P],
  grad1E: [T`\nabla\eta(\theta_1)`, P],
  sampledE: [T`\text{sample}`, W],
  manyE: [T`\text{many trajectories}`, C, 0.035],
  fromE: [T`\text{from}`, W, -0.08],
  estimateE: [T`\text{estimate}`, W],
  upE: [T`\text{parameter update}`, W, 0.025],
  grawE: [T`\nabla`, P, -0.03],
  onE: [T`\text{on-policy}`, C],
  nsE: [T`128`, Y, -0.05],
  muE: [T`\frac{1}{128}\sum_{i=1}^{128}`, Y, 0.055],
  idxE: [T`\bigg|_{\tau^{(i)}}`, C, 0.2],
  apE: [T`\approx`, W]
}
async function init() {
  await load(terms)
}
const objective = (y = 155, s = 83) => row('rets eq Epol bigl sumt gain reward bigr', 960, y, s)
const upLine = (x = 1309, y = 716, s = 74) => row('thetaE upd thetaE plus alpE grawE rets', x, y, s, 1027)
const topGrad = (y = 218, s = 70) => baseline(y, s)
function name(t) {
  const scale = E(t, 1424.56, 1428.33),
    drop = E(t, 1434.6, 1439.17)
  const b = E(t, 1503.67, 1508.51),
    open = E(t, 1525.17, 1526.34),
    close = E(t, 1541.78, 1543.69)
  const read = E(t, 1565.33, 1568.96)
  if (t < 1441)
    scope(1 - E(t, 1433.75, 1436.34), () => {
      c.translate(-322 * scale, 154 * scale)
      c.translate(960, 420)
      c.scale(1 - 0.324 * scale, 1 - 0.324 * scale)
      c.translate(-960, -420)
      tree(t)
    })
  // The teacher says "a variant" before writing the acronym on the right.
  if (t > 1426.35 && t < 1510) {
    const u = E(t, 1426.35, 1428.77)
    const x = mix(1194, 775, drop),
      y = mix(518, 545, drop)
    if (u > 0.02) arrow(x, y, x + u * 202, y, W, 4.5, u * (1 - E(t, 1433.77, 1435.0)), 18)
    if (drop > 0.001) {
      const d = E(t, 1436.7, 1440.34)
      const v = 1 - b
      if (d > 0.02) arrow(960, 287, 960, 287 + d * 113, W, 4.5, v * d, 18)
      put('whyE', 1017, 342, 68, t, 1438.2, 1440.85, v)
    }
  }
  const y0 = mix(523, 505, drop)
  const x = mix(1584, 960, drop),
    y = mix(y0, 491, b)
  const s = mix(119, 100, b),
    full = open - close
  const orig = row('ppE ppE ooE', x, y, s)
  // The initials separate only after the student's second attempt.
  const parts = ['ppE pe1', 'ppE pe2', 'ooE pe3'].map(keys => row(keys, 0, 0, 89))
  const lengths = parts.map(ps => ps.reduce((a, p) => a + p.w, 0))
  let edge = 960 - (lengths.reduce((a, x) => a + x, 0) + 2 * 38) / 2
  parts.forEach(([p, q], i) => {
    p.x = edge + p.w / 2
    p.y = y - 5
    q.x = edge + p.w + q.w / 2 + 1
    q.y = y + (i === 0 ? -5 : 4)
    edge += lengths[i] + 38
    const a = orig[i]
    put(
      p.k,
      mix(a.x, p.x, full),
      mix(a.y, p.y, full),
      mix(a.s, p.s, full),
      t,
      1428.8 + i * 0.64,
      1429.56 + i * 0.64,
      1 - read
    )
    item(q, t, [1526.47, 1528.06, 1528.76][i], [1527.34, 1528.74, 1529.99][i], 1 - E(t, 1540.17, 1541.84))
    if (!i) under(p, t, 1534.53, 1539.63, Y)
  })
  put('stable', 960, 707, 68, t, 1476.1, 1479.14, 1 - E(t, 1499.2, 1501.9))
  put('poste', 960, 671, 76, t, 1518.05, 1520.1, 1 - E(t, 1523.03, 1524.93))
  const pos = topGrad(mix(161, 165, b), 72)
  render(pos, t, 1435.71, 1442.28, 1 - E(t, 1599.8, 1603.61))
  if (t > 1507.36) under(bounds(pos), t, 1508.2, 1515.83, C)
}
function expectE(t, e) {
  const scale = e.s
  const ep = row('EE', e.x, e.y - 0.13 * scale, scale)[0]
  const sub = row('sourceE', e.x, e.y + 0.23 * scale, 0.55 * scale)[0]
  const q = E(t, 1582.79, 1585.61)
  ep.x = mix(e.x, e.x - 0.5 * sub.w, q)
  sub.x = mix(e.x, e.x + 0.5 * ep.w, q)
  sub.y += 0.28 * scale * (1 - E(q, 0.85, 1))
  item(ep, t, 1576.93, 1578.28)
  item(sub, t, 1579.34, 1581.43)
}
function rewrite(t) {
  const u = E(t, 1599.73, 1605.2)
  const o = objective(mix(544, 136, u), mix(96, 71, u))
  const [a, b, e, l, k, g, h, r] = o
  // The teacher writes E, then its sampling subscript, over separate pen sounds.
  item(a, t, 1570.39, 1572.3)
  item(b, t, 1572.33, 1573.61)
  expectE(t, e)
  item(l, t, 1584.29, 1586.42)
  item(k, t, 1586.96, 1588.28)
  item(g, t, 1587.4, 1588.86)
  item(h, t, 1589.02, 1591.93)
  item(r, t, 1591.78, 1592.5)
  under(a, t, 1593.22, 1596.25, P)
}
// A shape is a sample path, not a graph of the return. No artificial returns.
function path(t, x, y, w, h, j, u, col = Y, alpha = 1, d = 0) {
  if (u < 0.002 || alpha < 0.001) return
  const points = Array.from({ length: 7 }, (_, i) => [
    x + (w * i) / 6,
    y + h * (0.45 * sin(1.214 * i + j * 1.96 + d) + 0.45 * cos(0.727 * i + 2.811 * j + d))
  ])
  const thick = w > 150 ? 4.4 : w > 55 ? 3.25 : 2.7
  scope(alpha, () => {
    for (let i = 0; i < 6; i++) {
      const f = min(1, max(0, u * 6 - i))
      if (f <= 0) break
      const [a, b] = points[i],
        [v, z] = points[i + 1]
      line(a, b, mix(a, v, f), mix(b, z, f), col, thick)
    }
    if (w > 165)
      for (let i = 0; i < 7; i++)
        disk(...points[i], i === 0 || i === 6 ? 7.5 : 6, C, E(u * 6, i - 0.14, i + 0.17))
  })
}
function steps(t) {
  const now = E(t, 1661.73, 1664.15)
  const fan = E(t, 1616.66, 1618.94)
  const f = 1 - E(t, 1661, 1663.63)
  if (t < 1665.4) {
    // Keep sample, estimate, and update on a single canvas.
    const take = row('sampledE manyE fromE pol', 960, 337, 69, 1451)
    take.forEach((p, j) => (p.x += (j - 1.5) * 19))
    const label0 = row('sampledE', 960, 337, 69)[0]
    const m = E(t, 1621.97, 1624.03)
    put('sampledE', mix(label0.x, take[0].x, m), 337, take[0].s, t, 1609.57, 1612.1, f)
    item(take[1], t, 1623.98, 1629.48, f)
    item(take[2], t, 1629.82, 1630.84, f)
    item(take[3], t, 1630.98, 1632.52, f)
    for (let i = 0; i < 7; i++) {
      const v = E(t, ...(i === 3 ? [1612.25, 1616.52] : [1616.64 + 0.09 * i, 1618.19 + 0.12 * i]))
      path(
        t,
        mix(604, 159, fan),
        mix(569, 612, fan) + (i - 3) * 57 * fan,
        mix(712, 480, fan),
        mix(95, 20, fan),
        i,
        v,
        Y,
        f
      )
    }
    const h = row('estimateE grawE rets', 1296, 487, 73)
    h[0].x -= 19
    item(h[0], t, 1633.59, 1635.27, 1 - E(t, 1661, 1662.03))
    put('upE', 1302, 602, 59, t, 1641.68, 1647.86, f)
    clockScaled(
      t,
      upLine(),
      [
        [1648.41, 1649.57],
        [1649.91, 1652.18],
        [1652.87, 1654.04],
        [1654.5, 1655.52],
        [1655.68, 1656.92],
        [1656.97, 1657.84],
        [1657.85, 1659.75]
      ],
      f
    )
    under(h[0], t, 1660.42, 1661.88, C)
  }
  const head = row('estimateE grawE rets', 1296, 487, 73),
    d = est()
  for (let i = 1; i <= 2; i++) {
    const a = head[i],
      b = d[i - 1]
    put(
      a.k,
      mix(a.x, b.x, now),
      mix(a.y, b.y, now),
      mix(a.s, b.s, now),
      t,
      i === 1 ? 1635.28 : 1636.57,
      i === 1 ? 1636.52 : 1638.57
    )
  }
}
function clockScaled(t, ps, ts, f) {
  if (f > 0.001) scope(f, () => clock(t, ps, ts))
}
const est = () =>
  row('grawE rets eq ep bigl sumt nar log act dot ltA retT sub baseD rtA bigr', 960, 416, 74, 1657)
const emp = () =>
  row('grawE rets apE muE bigl sumt nar log act dot ltA retT sub baseD rtA bigr idxE', 960, 416, 74, 1712)
function sampleGrid(t, alpha, x = 264, y = 560, w = 1390, h = 255, off = 0, col = Y) {
  if (alpha < 0.001) return
  scope(alpha, () => {
    for (let j = 0; j < 128; j++) {
      const i = j % 16,
        b = j >> 4,
        dt = off ? 1725.61 : 1672.93
      const frac = E(t, dt + 0.019 * j, dt + 0.019 * j + 0.96)
      if (frac > 0.001) path(t, x + (w * i) / 16, y + (h * b) / 7, w * 0.049, h * 0.049, j, frac, col, 1, off)
    }
  })
}
function estimate(t) {
  const f = 1 - E(t, 1682.86, 1684.59)
  const d = est(),
    s = emp()
  if (t < 1677.72) {
    render(d.slice(2), t, 1664.11, 1667.77)
    under(d[3], t, 1668.18, 1671.65, Y)
  } else {
    const u = E(t, 1677.72, 1680.39)
    replaceTerms(
      d,
      s,
      u,
      [0, 1, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map(i => [i, i]),
      {},
      f
    )
  }
  const z = E(t, 1684.34, 1686.78)
  sampleGrid(t, 1, 264 - 70 * z, 561 - 110 * z, 1390 - 869 * z, 255 - 170 * z)
  put('nsE', 106, 688, 52, t, 1675.71, 1676.79, f)
}
function update(t, alpha = 1) {
  scope(alpha, () => {
    put('onE', 960, 289, 64, t, 1685.62, 1687.81)
    const u = put('s0E', 451, 388, 66, t, 1687.79, 1691.07)
    const v = put('grad0E', 1023, 410, 76, t, 1693.86, 1697.94)
    put('theta0E', 1408, 410, 78, t, 1697.93, 1699.66)
    const z = E(t, 1692.9, 1694.28)
    if (z > 0.05) arrow(746, 423, 746 + z * 114, 423, W, 4, z, 16)
    const w = E(t, 1705.8, 1707.56)
    if (w > 0.01) arrow(1478, 410, 1478 + 194 * w, 410, Y, 6, w, 22)
    put('theta1E', 1748, 410, 78, t, 1707.07, 1708.43)
    under(u, t, 1699.7, 1705.61, Y)
    under(v, t, 1705.1, 1708.6, P)
    const old = 1 - E(t, 1724.13, 1726.22)

    put('grad1E', 1023, 677, 76, t, 1710.92, 1714.27)
    put('theta1E', 1408, 677, 78, t, 1714.29, 1715.76)
    const next = E(t, 1717.54, 1718.8)
    if (next > 0.01) arrow(1478, 677, 1478 + 194 * next, 677, L, 6, next, 22)
    put('theta2E', 1748, 677, 78, t, 1718.18, 1719.31)
    if (t > 1713.42)
      spline(
        [
          [737, 479],
          [825, 484],
          [769, 681],
          [857, 681]
        ],
        E(t, 1713.42, 1717.48),
        Y,
        4.3,
        old
      )
    const red = E(t, 1719.34, 1720.13)
    const red2 = E(t, 1720.03, 1720.62)
    line(762, 553, 762 + 71 * red, 553 + 68 * red, R, 6.2, red * old)
    line(833, 553, 833 - 71 * red2, 553 + 68 * red2, R, 6.2, red2 * old)
    const ua = put('s1E', 451, 659, 66, t, 1724.94, 1727)
    const z2 = E(t, 1728.2, 1729.79)
    if (z2 > 0.007) arrow(746, 690, 746 + z2 * 114, 690, W, 4, z2, 16)
    sampleGrid(t, 1, 194, 718, 521, 85, 5.52, L)
    under(ua, t, 1732.88, 1739.8, L)
    under({ x: 1023, y: 677, w: v.w, h: v.h }, t, 1738.69, 1741.84, P)
    // The first batch cannot be used without correcting its distribution.
    if (t > 1741.22) {
      const fade = win(t, 1741.22, 1746.41, 0.69)
      spline(
        [
          [737, 479],
          [825, 484],
          [769, 681],
          [857, 681]
        ],
        E(t, 1741.26, 1742.83),
        R,
        4.3,
        fade
      )
      const t0 = E(t, 1742.78, 1743.42),
        t1 = E(t, 1743.36, 1743.98)
      line(762, 553, 762 + 71 * t0, 553 + 68 * t0, R, 6, fade * t0)
      line(833, 553, 833 - 71 * t1, 553 + 68 * t1, R, 6, fade * t1)
    }
    under(u, t, 1748.2, 1753.67, Y)
    under(ua, t, 1750.56, 1754.88, L)
    if (t > 1757.45) {
      const hit = E(t, 1758.36, 1759.61)
      const dx = 194 + hit * 512
      line(194, 450, dx, 450 + 87 * hit, R, 5, hit)
      const k = E(t, 1759.73, 1761.37)
      line(194, 537, 194 + k * 512, 537 - 87 * k, R, 5, k)
    }
  })
}
function drawEndE(t, alpha = 1) {
  scope(alpha, () => {
    objective(136, 71).forEach((p, i) => (i === 2 ? expectE(t, p) : item(p)))
    sampleGrid(t, 1, 194, 451, 521, 85)
    update(t)
  })
}
function draw(t) {
  if (t < 1604.2) name(t)
  if (t >= 1686.84) {
    drawEndE(t)
    return
  }
  if (t >= 1570.3) rewrite(t)
  if (t >= 1609.5 && t < 1677.72) steps(t)
  if (t >= 1664.11) estimate(t)
  if (t > 1684) update(t)
}
module.exports = { init, draw, drawEndE, terms, objective, expectE, update, sampleGrid }
