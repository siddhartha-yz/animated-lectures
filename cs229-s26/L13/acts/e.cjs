'use strict'
const {
  c,
  Y,
  C,
  G,
  L,
  O,
  W,
  P,
  M,
  R,
  mix,
  E,
  win,
  scope,
  at,
  view,
  put,
  eq,
  item,
  render,
  row,
  move,
  line,
  trace,
  ray,
  dot,
  bounds,
  transit,
  frame,
  loop,
  lerp,
  bezier,
  dash,
  circ,
  stroke
} = require('./rep.cjs')
const { sample } = require('./art.cjs')
const pairs = require('./pairs.cjs'),
  prev = require('./d.cjs')
const { labs, tile, matrix, prod } = pairs
const names = ['plane', 'cat', null, 'dog']
const { sin, cos, PI } = Math
async function init() {
  await prev.init()
  await pairs.init()
}
function batch(t) {
  const { u, draw, add, txt, hl } = view(t)
  const p = E(t, 1595.13, 1597.93),
    fold = E(t, 1627.87, 1631.85)
  put('simclr', 960 - 12 * p, 420 - 224 * p, 80 - 13 * p, t, 1591.53, 1594.66, 1 - fold)
  const grid = matrix(1261, 494)
  const base = row('raw1 dots rawB', mix(1030, 769, E(t, 1617.05, 1620.42)), 430, 81)
  const group = 1 - E(fold, 0.02, 0.33)
  item(base[0], t, 1596.28, 1598.33, group)
  item(base[1], t, 1598.52, 1600.26, group)
  item(base[2], t, 1617.85, 1619.51, group)
  txt('random images', 1293, 430, 58, G, 575.41, 575.83, group)
  put('sim', 1016, 430, 59, t, 1620.02, 1620.84, group)
  const unroll = E(t, 1618.77, 1620.66)
  if (unroll > 0) put('ba', 962, 668, 83, t, 1618.43, 1620.39, 1 - E(t, 1623.91, 1624.89))
  const drawn = E(t, 1632.76, 1638.94)
  if (drawn) {
    const x = grid.x - grid.d * 2,
      y = grid.y - grid.d * 2,
      w = grid.d * 4
    c.save()
    c.beginPath()
    c.rect(x, y, w, w)
    c.setLineDash([4 * w * drawn, 4 * w])
    stroke('#8199AF', 3.2)
    c.restore()
  }
  for (let j of [0, 1, 3]) {
    const f = E(
      t,
      j === 1 ? 1624.42 : j === 3 ? 1625.65 : 1626.44,
      j === 1 ? 1625.61 : j === 3 ? 1626.79 : 1627.57
    )
    const unit = 1 - E(t, 1651.48, 1654)
    const x = mix(554 + j * 284, 247, j === 0 ? fold + 0.41 * fold * (1 - fold) : fold)
    const y = mix(651, 212 + j * 159, j === 0 ? fold * (2 - fold) : fold)
    tile('raw', j, x, y, 1.37 - 0.37 * fold, f * unit, names)
    put('raw' + labs[j], 124, y, 48, t, 1631.21 + j * 0.31, 1632.68 + j * 0.29, unit)
    const h = E(t, 1633.36 + j * 0.47, 1635.9 + j * 0.54),
      k = E(t, 1636.74 + j * 0.24, 1638.19 + j * 0.35)
    for (let side of ['h', 't']) {
      const first = side === 'h',
        a = first ? h : k,
        col = first ? C : L
      const yy = y + (first ? -42 : 63),
        xx = first ? 513 : 718
      if (a > 0) {
        if (first) bezier(330, y - 17, xx - 79, yy, a, col, 0, unit)
        else bezier(324, y + 44, xx - 69, yy, a, col, -19, unit)
        tile(side, j, xx, yy, 0.74, a * unit, names)
      }
    }
  }
  for (let side of ['h', 't'])
    for (let j of [0, 2, 3]) {
      const q = grid.caption(side, j),
        h = side === 'h'
      const start = (h ? 1639.44 : 1645.96) + [0, 0, 2.31, 3.61][j] + (!h && j === 3 ? 1.65 : 0)
      item(q, t, start, start + (j === 2 ? 1.09 : 2.03))
    }
}
function link(t, grid, i, j, a, b, col) {
  const { u, fade } = view(t)
  const target = grid.cell(i, j)
  const from = [grid.H(i), grid.T(j)]
  scope(fade(a, b), () => {
    for (let k = 0; k < 2; k++) {
      const start = lerp(from[k], target, 52 / Math.hypot(target[0] - from[k][0], target[1] - from[k][1]))
      const end = lerp(target, from[k], 49 / Math.hypot(target[0] - from[k][0], target[1] - from[k][1]))
      // The column leading to (i,j) crosses an ellipsis. Leave it
      // intact, and withdraw the guides as the other cells are populated.
      const long = j === 3 && i === 1
      const skipArrow = i === 1 && j === 0 && k === 1
      if (skipArrow) {
        const x = grid.cell(0, 0)[0]
        c.save()
        c.beginPath()
        c.rect(0, 0, x - 21, 1080)
        c.rect(x + 21, 0, 1920, 1080)
        c.clip()
      }
      if (long && k === 0) {
        const y = grid.cell(i, 2)[1]
        c.save()
        c.beginPath()
        c.rect(0, 0, 1920, y - 40)
        c.rect(0, y + 40, 1920, 1080)
        c.clip()
      }
      trace(start, end, u(a, a + 0.81), k ? L : C, 3.8, long ? 1 - u(625.65, 626) : 1)
      if ((long && k === 0) || skipArrow) c.restore()
    }
    const p = grid.slot(i, j)
    frame(p, t, at(a), at(b), col, 9)
  })
}
function fill(t) {
  const { u, draw, add, txt, box, span, hl } = view(t)
  const grid = matrix(1261, 494),
    p = u(583.09, 583.74) - u(584.1, 584.85)
  const l = grid.d * 4,
    x = grid.x - l / 2,
    y = grid.y - l / 2
  c.save()
  c.beginPath()
  c.rect(x, y, l, l)
  stroke('#8199AF', 3.2)
  c.restore()
  for (let j = 1; j <= 3; j++) {
    trace(
      [x + grid.d * j, y],
      [x + grid.d * j, y + l],
      E(t, 1671.21 + j * 0.74, 1672.31 + j * 0.84),
      '#8199AF',
      2.7
    )
    trace(
      [x, y + grid.d * j],
      [x + l, y + grid.d * j],
      E(t, 1673.91 + j * 0.61, 1674.5 + j * 0.73),
      '#8199AF',
      2.7
    )
  }
  for (let side of ['h', 't'])
    for (let j = 0; j < 4; j++) {
      const q = grid.caption(side, j)
      if (j === 1) item(q, t, side === 'h' ? 1698.77 : 1701.33, side === 'h' ? 1700.89 : 1703.78)
      else item(q)
    }
  draw('twob', 520, 430, 91, 583, 583.72, p)
  const call = (idx, a, b, name = names, off = false) => {
    span(a, b, () => {
      const y = 454
      const j = off ? 0 : idx
      if (!off) {
        tile('raw', idx, 226, y, 1.62, 1, name)
        put('raw' + labs[idx], 226, y + 164, 59)
      }
      for (let k of ['h', 't']) {
        const top = k === 'h'
        const X = off ? 447 : 608,
          Y0 = top ? 238 : 665
        const v = top ? idx : j
        tile(k, v, X, Y0, 1.37, 1, name)
        put(k + labs[v], X + 172, Y0, 60)
        if (!off) bezier(351, y + (top ? -52 : 52), X - 112, Y0, u(a, a + 0.54), top ? C : L, top ? 26 : -26)
      }
      if (off) ray([447, 353], [447, 542], u(606.46, 607.67), O, 6, 18)
    })
    link(t, grid, idx, off ? 0 : idx, a, b, off ? O : G)
  }
  call(0, 584, 586)
  call(1, 586, 588.6)
  call(0, 591, 596)
  // Same input, views, arrows and cell on both sides of the spoken pause.
  call(1, 596, 602)
  call(0, 602, 604)
  call(1, 604, 610.82, names, true)
  grid.content(1, {
    diag: 1,
    off: 1,
    selector: (i, j) =>
      i === 2 || j === 2
        ? u(591, 591.88)
        : i === j
          ? i === 0
            ? E(t, 1678.26, 1680.12)
            : i === 1
              ? E(t, 1693.06, 1694.84)
              : E(t, 1711.35, 1712.9)
          : u(604, 605.86)
  })
}
function inner(t) {
  const { u, draw, add, txt, hl, span } = view(t)
  const r = u(614, 615.01),
    ang = 1.14 - 0.53 * u(615, 616.92) + 0.48 * u(617, 617.88)
  const x = 455,
    y = 463,
    R0 = 287
  const v = [x + R0 * (1 + 0.26 * (1 - r)), y],
    z = [x + R0 * cos(ang) * (1 - 0.32 * (1 - r)), y - R0 * sin(ang) * (1 - 0.32 * (1 - r))]
  const s = E(t, 1732.45, 1738.16)
  if (r) circ(x, y, R0, r, '#7994A8', 2.8, r)
  ray([x, y], v, s, C, 6, Math.min(18, 340 * s), E(s, 0, 0.018))
  ray([x, y], z, s, O, 6, Math.min(18, 180 * s), E(s, 0, 0.018))
  draw('px', v[0] + 79, v[1] + 111, 53, 611.28, 612)
  const offset = r * (2 - r)
  draw('pz', z[0] - 16 + 32 * offset, z[1] - 80 - 26 * offset, 53, 611.36, 612)
  if (r > 0) {
    dash(...z, z[0], y, G, 3, r)
    trace([x, y], [z[0], y], r, G, 8, r)
    c.beginPath()
    c.arc(x, y, 122, -ang, 0)
    stroke(Y, 4, r)
    draw('ang', x + 83 * cos(ang * 0.5), y - 83 * sin(ang * 0.5), 45, 614.65, 615.51)
  }
  const product = row('simxz eq aX pz', 1368, 361, 65, 822)
  item(product[0], t, 1737.3, 1742.58)
  const settle = E(t, 1733.26, 1735.98)
  txt('Similarity', mix(666, 1365, settle), 479, 65, W, 609.87, 610.68, 1 - E(t, 1742, 1744.77))
  item(product[1], t, 1742.84, 1744.92)
  item(product[2], t, 1745.71, 1748.5)
  item(product[3], t, 1748.71, 1750.55)
  add('unit', 1368, 180, 51, 614, 614.98)
  add('eq cos ang', 1368, 548, 72, 615, 616.89)
  hl(bounds(product, 2, 3), 617, 618, G)
}
function finish(t) {
  const { u, draw, add, hl, span, box } = view(t)
  const grid = matrix(516, 494)
  grid.grid()
  // On the two relabelled columns and rows the superscripts share a location.
  const rename = u(623, 623.83)
  // Let the grid lead the labels. The top ellipsis occupies the former
  // position of the angle diagram's z label until the last arc fades.
  const captions = u(618.26, 618.45)
  // Keep the selected view attached to its axis. Lift it out from the
  // matrix on the spoken cue, then write its factor on the right.
  const selected = (k, j, alt) => {
    const h = k === 'h'
    const v =
      j === 0
        ? h
          ? E(t, 1765.4, 1767.31)
          : E(t, 1770.3, 1771.6)
        : j === 1 && !alt
          ? h
            ? u(620.21, 620.92)
            : u(620.79, 621.78)
          : j === 1 && alt && h
            ? u(623.21, 623.92)
            : j === 3 && alt && !h
              ? u(623.79, 624.78)
              : 0
    const p = grid.caption(k, j, alt ? (j === 1 ? 'i' : 'j') : undefined)
    const lift = 4 * v * (1 - v)
    p.s += 9 * lift
    if (h) p.y -= 18 * lift
    else p.x -= 21 * lift
    return p
  }
  for (const k of ['h', 't'])
    for (let j = 0; j < 4; j++) {
      const change = j === 1 || j === 3
      item(selected(k, j, false), 1, -1, 0, captions * (change ? 1 - E(rename, 0, 0.52) : 1))
      if (change) item(selected(k, j, true), 1, -1, 0, E(rename, 0.48, 1))
    }
  grid.content(1, {
    diag: 1,
    off: 1,
    selector: (i, j) => (i === 2 || j === 2 ? 1 : u(626 + (j + i) * 0.055, 627.43 + (i + j) * 0.075))
  })
  const example = (i, j, a, b) => {
    const key = i === 0 ? '1' : i === 1 && j === 1 ? '2' : 'i'
    const other = i !== j ? 'j' : key
    const end = prod(key, other, 1368, 438, 76, 846)
    link(t, grid, i, j, a, b, i === j ? G : O)
    span(a, b, () => {
      const finish = [a + 0.92, a + 1.78]
      for (let k = 0; k < 2; k++) {
        const sa = a + (k ? 0.79 : 0.21)
        const sb = finish[k]
        const sb2 = at(sb) + (i === 0 ? 2.31 : 0.97)
        const [begin, stop] =
          i === 0
            ? k
              ? [1771.28, 1775.66]
              : [1766.91, 1771.13]
            : other === 'j'
              ? k
                ? [1792.74, 1795.77]
                : [1789.8, 1792.6]
              : [at(sa) + 0.38, sb2 - 0.26]
        item(end[k], t, begin, stop)
      }
      // Preserve the underline's original timing on the second example.
      const q = i === 1 && j === 1 ? E(t, 1779.94, 1780.67) : u(a + 0.25, a + 0.84)
      trace([end[0].x - end[0].w / 2, 533], [end[1].x + end[1].w / 2, 533], q, i === j ? G : O, 4, q)
    })
  }
  example(0, 0, 618, 620)
  example(1, 1, 620, 623)
  example(1, 3, 623, 628.45)
  put('ipa', 1352, 258, 65, t, 1786.06, 1788.29, 1 - E(t, 1799.11, 1801.64))
  span(628.16, 634.24, () => {
    const p = prod('i', 'i', 1345, 285, 63, 775)
    const q = prod('i', 'j', 1345, 578, 63, 775)
    render(p)
    render(q)
    ray([1350, 224], [1350, 136], u(628.19, 628.56), G, 5.7, 16)
    ray([1350, 646], [1350, 734], u(628.59, 629.04), O, 5.7, 16)
  })
}
function draw(t) {
  const { u, span } = view(t)
  if (t < 1593.81) scope(1 - E(t, 1590.77, 1592.08), () => prev.forces(t))
  if (t >= at(567) && t < at(583.02)) batch(t)
  if (t >= at(583.02) && t < at(611.45)) scope(1 - E(t, 1731.49, 1733.56), () => fill(t))
  span(609.92, 618.26, () => inner(t))
  if (t > at(618)) scope(u(618, 618.37), () => finish(t))
}
module.exports = { init, draw, finish, link }
