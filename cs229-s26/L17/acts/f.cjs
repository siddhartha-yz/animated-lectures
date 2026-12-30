'use strict'
// Importance sampling. Lecture 20, cues 567–685. This is the blackboard's
// single-time contribution to the return, not a full trajectory ratio.
// Both omissions on the blackboard get corrected where the teacher does.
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
const { terms: fromE, objective, expectE, sampleGrid, update } = require('./e.cjs')
const { terms: fromIS, drawEnd, endIS, endPolicy, pieces, policyLine, isLine } = require('./isend.cjs')
const { max, min, cos, sin, PI } = Math
const terms = {
  ...fromE,
  ...fromIS,
  oldEta: [T`\eta(\theta_{\rm old})`, L],
  oldE: [T`\mathbb E_{\tau\sim \pi_{\rm old}}`, L, 0.14],
  oldF: [T`\pi_{\rm old}`, L, 0.1],
  oldAt: [T`\pi_{\rm old}(a_t\!\mid\!s_t)`, L],
  isF: [T`\text{importance sampling}`, C, 0.05],
  hole: [T`?`, C],
  pieceF: [T`\mathbb E_{\tau\sim\pi_\theta}`, Y, 0.14],
  sshort: [T`\mathbb E_{s_t\sim\pi_\theta}`, W, 0.14],
  distF: [T`d_{\pi_\theta}`, C, 0.15],
  eqMark: [T`\stackrel{?}{=}`, W, -0.16],
  intF: [T`\int`, W],
  dxf: [T`\,\mathrm{d}x`, W]
}
async function init() {
  await load(terms)
}
const id = () => row('pieceF bigl gain reward bigr', 960, 136, 79, 1430)
const fixedOld = () => row('oldEta eq oldE bigl sumt gain reward bigr', 960, 551, 77, 1640)
function shortRoute(t, start, y, hi = 0, fade = 1) {
  // A single sample path from the opening blackboard. All geometry is schematic.
  const pairs = ['rl0', 'a0', 'rl1', 'a1', 'dots', 'st', 'at', 'pivot']
  const xs = [231, 377, 535, 677, 850, 1060, 1300, 1575]
  const state = hi > 0 ? hi : 0
  scope(fade, () => {
    pairs.forEach((k, i) => {
      const action = i === 1 || i === 3 || i === 6
      const u = E(t, start + i * 0.38, start + i * 0.38 + 0.79)
      const dy = action ? -69 * state : 0
      const size = action ? 61 + 13 * (1 - hi) : 68 + 12 * state
      if (action && u > 0.002) {
        const p = xs[i - 1] + 57,
          q = xs[i + 1] - (i === 6 ? 94 : 62)
        if (!state) line(p, y, p + (q - p) * u, y, Y, 3.1, 0.86)
        else
          spline(
            [
              [p, y],
              [p + 21, y - 66 * state],
              [q - 21, y - 66 * state],
              [q, y]
            ],
            u,
            Y,
            3.65,
            1
          )
      }
      const pos = put(
        k,
        xs[i],
        y + (action ? -53 : 0) + dy,
        size,
        t,
        start + i * 0.38,
        start + i * 0.38 + 0.88
      )
      if (i === 6 && start < 1900) mark(pos, t, 1848.19, 1854.44, Y)
    })
  })
}
function sampling(t) {
  const k = E(t, 1766.12, 1770.52)
  const leave = E(t, 1781.22, 1785.75)
  const target = objective(136, 71)
  if (t < 1858.87) {
    if (t < 1854.53) target.forEach((p, i) => (i === 2 ? expectE(t, p) : item(p)))
    else {
      // The lecturer now fixes a single time. Leave only the t-th term.
      const u = E(t, 1854.53, 1858.59)
      const next = id()
      scope(1 - E(t, 1854.54, 1855.88), () => expectE(t, target[2]))
      replaceTerms(
        target.filter((p, j) => j !== 2),
        next,
        u,
        [
          [2, 1],
          [4, 2],
          [5, 3],
          [6, 4]
        ],
        {},
        1
      )
    }
  }
  if (t < 1786) {
    const still = 1 - leave
    scope(still, () => {
      sampleGrid(t, 1, 194, 451, 521, 85)
      update(t, 1 - k)
      const col = put('oldF', 454, 381, 71, t, 1770.38, 1772.17, k)
      const goal = eq('grawE rets', 1428, 495, 89, t, 1778.82, 1781.81)
      const d = E(t, 1771.92, 1777.3)
      if (d > 0.01)
        spline(
          [
            [741, 494],
            [876, 497],
            [1038, 490],
            [1183, 490]
          ],
          d,
          C,
          5,
          1
        )
      under(goal[1], t, 1782.3, 1785.19, Y)
    })
  }
  put('isF', 960, 721, 73, t, 1769.67, 1771.98, win(t, 1769.59, 1785.78, 1.12))
  if (t < 1788.5) return
  const a = fixedOld(),
    h = 1 - E(t, 1813.18, 1816.73)
  const fade = 1 - E(t, 1834.98, 1838.41)
  scope(fade, () => {
    if (t < 1816.7) {
      under(target[2], t, 1787.66, 1792.95, Y)
      scope(h, () => {
        item(a[2], t, 1792.14, 1794.49)
        const u = E(t, 1794.86, 1798.33)
        for (let i = 3; i < a.length; i++) if (u > 0.001) move(target[i], a[i], u, 0, E(u, 0.57, 0.78))
        item(a[0], t, 1806.85, 1808.68)
        item(a[1], t, 1806.39, 1807.28)
        under(target[0], t, 1804.63, 1806.65, Y)
        under(a[0], t, 1807.68, 1812.08, L)
      })
    }
    if (t > 1811.13) {
      const old = row('oldE bigl hole dot sumt gain reward bigr', 960, 508, 82)
      item(old[0], t, 1820.43, 1823.78)
      item(old[1], t, 1823.6, 1824.62)
      item(old[2], t, 1825.19, 1826.77)
      item(old[3], t, 1826.56, 1826.84)
      render(old.slice(4), t, 1825.72, 1829.17)
      under(old[2], t, 1829.58, 1834.52, C)
      under(target[2], t, 1812.91, 1817.14, Y)
      put('isF', 960, 735, 62, t, 1818.54, 1820.5)
    }
  })
  scope(win(t, 1836.12, 1856.48, 1.28), () => {
    eq(
      'traj eq left rl0 comma a0 comma dots comma st comma at comma dots comma sf right',
      960,
      395,
      66,
      t,
      1837.3,
      1841.72
    )
    shortRoute(t, 1839.26, 707)
  })
}
// For the state, keep s ` pi on screen until the student asks about it.
const nested = (s, y, size) => row(s + ' bigl Epa bigl gain reward bigr bigr', 960, y, size, 1610)
function part(t) {
  const up = E(t, 1942.02, 1944.46)
  const solo = id()
  const mid = nested('sshort', 401, 74)
  if (t < 1944.51) {
    scope(1 - E(t, 1940.66, 1942.45), () => {
      if (t >= 1858.87) render(solo)
      item(mid[0], t, 1860.44, 1866.79)
      item(mid[1], t, 1866.84, 1867.24)
      item(mid[2], t, 1867.32, 1871.71)
      item(mid[3], t, 1871.7, 1872.15)
      for (let j = 2; j <= 4; j++) {
        const u = E(t, 1872.81, 1876.05)
        const a = solo[j],
          b = mid[j + 2],
          v = E(t, 1872.81, 1874.65)
        if (u > 0.001)
          put(a.k, mix(a.x, b.x, v), mix(a.y, b.y, u), mix(a.s, b.s, v), 1, -1, 0, E(u, 0.62, 0.82))
      }
      item(mid[7], t, 1876.71, 1877.63)
      under(mid[2], t, 1878.18, 1881.76, Y)
      under(mid[0], t, 1882.06, 1885.44, C)
      put('eq', mid[0].x - mid[0].w / 2 - 77, 401, 66, t, 1876.18, 1877.52)
    })
  }
  // The lower line on the board has no gamma yet. Distinguish it from a
  // completed equality. It reappears at 2055 when the student points it out.
  if (t >= 1884.11) {
    const u = E(t, 2041.18, 2046.77)
    const ps = row(
      'Snew bigl Aold bigl ratR wtx reward bigr bigr',
      960,
      mix(696, 190, up),
      mix(72, 83, up),
      1686
    )
    const end = policyLine()
    const lineP = ps.map((p, i) => ({
      ...p,
      x: mix(p.x, end[i].x, u),
      y: mix(p.y, end[i].y, u),
      s: mix(p.s, end[i].s, u)
    }))
    if (t < 1980.6)
      put('sshort', lineP[0].x, lineP[0].y, lineP[0].s, t, 1884.69, 1893.87, 1 - E(t, 1979.58, 1980.57))
    if (t >= 1980.57) {
      item(lineP[0], t, 1980.57, 1984.52)
    }
    item(lineP[1], t, 1893.75, 1894.78)
    item(lineP[2], t, 1895.46, 1902.85)
    item(lineP[3], t, 1902.48, 1903.41)
    const d = lineP[4],
      { a, b, w } = pieces(d, 'numR', 'denR')
    item(a, t, 1908.18, 1913.53)
    const v = E(t, 1913.55, 1914.55)
    line(d.x - w * 0.5, d.y, d.x + w * (v - 0.5), d.y, C, 4, v)
    item(b, t, 1914.48, 1919.92)
    item(lineP[6], t, 1920.41, 1923.62)
    item(lineP[7], t, 1923.66, 1924.34)
    item(lineP[8], t, 1924.53, 1925.72)
    under(lineP[2], t, 1935.22, 1938.72, L)
    under(lineP[0], t, 1938.61, 1945.42, C)
    under(lineP[0], t, 1974.71, 1979.12, C)
    under(lineP[0], t, 1986.5, 1990.95, C)
    under(d, t, 1998.13, 2001.54, C)
    under(lineP[2], t, 2003.31, 2007.81, L)
    under(lineP[0], t, 2018.92, 2026.76, C)
    // The slot in front of R is left open until the student asks about gamma.
    item(lineP[5], t, 2055.51, 2057.1)
    mark({ ...d, w: Math.max(d.w, 1.12 * w), h: Math.max(d.h, 2.81 * b.s) }, t, 2045.92, 2050.38, C, 17)
    under(lineP[5], t, 2056.61, 2062.62, L)
  }
}
function student(t) {
  // Why does the state have a policy subscript? First follow the trajectory,
  // then leave just its state coordinates, as he explains in response.
  if (t < 2019) {
    const hide = E(t, 1994.49, 1998.3)
    const active = E(t, 1998.37, 2001.09)
    scope(win(t, 1944.31, 2018.8, 2.39), () => {
      const states = ['rl0', 'rl1', 'rl2', 'st', 'pivot'],
        xs = [197, 512, 848, 1325, 1702]
      put('dots', 1067, 605, 79, t, 1946.6, 1948.31)
      for (let i = 0; i < states.length; i++) {
        const x = xs[i],
          start = 1944.32 + i * 0.86
        const p = put(states[i], x, 605, 84, t, start, start + 0.96)
        if (i === 3) under(p, t, 1994.79, 1998.71, C)
        if (i === 2 || i === 4) continue
        const action = i === 0 ? 'a0' : i === 1 ? 'a1' : 'at',
          end = xs[i + 1],
          mx = 0.5 * (x + end)
        const now = 1958.91 + i * 1.27
        const u = E(t, now + 0.55, now + 2.53)
        const f = 1 - hide + (i === 3 ? active : 0)
        spline(
          [
            [x + 60, 572],
            [x + 113, 482],
            [end - 117, 482],
            [end - (i === 3 ? 90 : 59), 569]
          ],
          u,
          Y,
          4.9,
          f
        )
        const a = put(action, mx - (i === 3 ? 7 : 0), 446, 76, t, now, now + 1.16, f)
        if (i === 3) under(a, t, 2002.06, 2007.94, Y)
      }
      eq('traj sample pol', 960, 762, 62, t, 1989.56, 1992.74, 1 - hide)
      put('distF', 1325, 747, 78, t, 1995.51, 1997.83, hide)
    })
  }
  if (t > 2017.01 && t < 2045.62) {
    const ps = row('apprR Sold bigl Aold bigl ratR wtx reward bigr bigr', 960, 604, 78, 1704)
    const old = row('Snew bigl Aold bigl ratR wtx reward bigr bigr', 960, 190, 83, 1686)
    scope(1 - E(t, 2041.88, 2045.61), () => {
      item(ps[0], t, 2022.46, 2025.29)
      item(ps[1], t, 2026.43, 2031.16)
      for (let i = 2; i < ps.length; i++) {
        if (i === 6) continue
        const u = E(t, 2028.09 + i * 0.18, 2031.03 + i * 0.22)
        if (u < 0.001) continue
        const p = old[i - 1],
          q = ps[i],
          z = { ...p, s: mix(p.s, q.s, u), x: mix(p.x, q.x, u), y: mix(p.y, q.y, u) }
        if (i === 5) {
          const { a, b, w } = pieces(z, 'numR', 'denR')
          const m = E(u, 0.61, 0.78)
          item(a, 1, -2, -1, m)
          item(b, 1, -2, -1, m)
          line(z.x - w / 2, z.y, z.x + w / 2, z.y, C, 4, m)
        } else move(p, q, u, 0, E(u, 0.61, 0.78))
      }
      under(ps[1], t, 2032.18, 2038.62, L)
      under(ps[5], t, 2038.14, 2040.63, C)
    })
  }
}
function cancel(t) {
  const m = win(t, 2062.27, 2087.32, 1.91)
  scope(m, () => {
    const parts = row('denR dot ratR', 960, 574, 98)
    const p = parts[0],
      q = parts[2],
      { a, b, w } = pieces(q, 'numR', 'denR')
    item(p, t, 2065.08, 2068.67)
    item(parts[1], t, 2065.65, 2066.38)
    item(a, t, 2062.84, 2064.52)
    item(b, t, 2064.06, 2065.31)
    const f = E(t, 2063.74, 2064.46)
    line(q.x - w / 2, q.y, q.x + w * (f - 0.5), q.y, C, 4, f)
    const cross = (p, t0) => {
      const u = E(t, t0, t0 + 0.77)
      line(
        p.x - p.w * 0.54,
        p.y + p.h * 0.49,
        p.x - p.w * 0.54 + p.w * 1.08 * u,
        p.y + p.h * 0.49 - p.h * u,
        R,
        5,
        u
      )
    }
    cross(p, 2068.44)
    cross(b, 2069.46)
    under(parts[0], t, 2073.51, 2075.77, L)
    line(
      a.x - a.w / 2,
      a.y - a.h / 2 - 14,
      a.x + a.w * (E(t, 2078.74, 2079.69) - 0.5),
      a.y - a.h / 2 - 14,
      Y,
      4,
      win(t, 2078.74, 2082.67)
    )
  })
}
function writeFraction(t, p, k, l, an, bn, ad, bd) {
  const { a, b, w } = pieces(p, k, l)
  const f = E(t, bn - 0.31, bn + 0.29)
  item(a, t, an, bn)
  item(b, t, ad, bd)
  line(p.x - w / 2, p.y, p.x + w * (f - 0.5), p.y, C, 4, f)
}
const first = () => row('epf lsq ff rsq', 960, 116, 81)
const integral = () => row('eq intF pf ff dxf', 960, 310, 75)
const qinsert = () => row('eq intF qf fracf ff dxf', 960, 495, 76)
const ret = () => row('eq eqf bigl fracf ff bigr', 960, 722, 73)
function integrals(t) {
  if (t >= 2134.83) {
    drawEnd(t)
    return
  }
  const inside = 1 - E(t, 2132.09, 2132.81)
  const f = first(),
    i = integral(),
    q = qinsert(),
    r = ret(),
    end = isLine()
  // While he is still looking for a clean board, retain the previous line.
  const k = E(t, 2083.11, 2087.55)
  if (t < 2087.55) endPolicy(t, 1 - k, -76 * k)
  if (t < 2132.18) {
    render(f, t, 2087.15, 2092.01)
    item(r[0], t, 2112.31, 2112.75)
    item(r[1], t, 2112.76, 2117.31)
    item(r[2], t, 2117.93, 2118.53)
    writeFraction(t, r[3], 'pf', 'qf', 2118.47, 2120.11, 2120.57, 2122.56)
    item(r[4], t, 2130.62, 2131.67)
    item(r[5], t, 2131.56, 2132.11)
  } else {
    // The two ends of the equality move together as the integral disappears.
    const map = [...f, ...r]
    const u = E(t, 2132.58, 2134.71)
    map.forEach((p, i) => {
      const q = end[i],
        v = i < 4 ? E(t, 2132.74, 2134.76) : E(t, 2132.4, 2134.36)
      if (i === 7) {
        const a = { ...q, s: mix(p.s, q.s, v), x: mix(p.x, q.x, v), y: mix(p.y, q.y, v) }
        writeFraction(t, a, 'pf', 'qf', 2118.47, 2120.11, 2120.57, 2122.56)
      } else if (i < 4)
        put(
          p.k,
          mix(p.x, q.x, E(t, 2132.66, 2134.11)),
          mix(p.y, q.y, E(t, 2133.1, 2134.77)),
          mix(p.s, q.s, v)
        )
      else move(p, q, v)
    })
    endPolicy(t, E(t, 2133.93, 2134.79), -48 + 48 * u)
  }
  // He notices f(x) is missing while the two integral lines are still visible.
  scope(inside, () => {
    item(i[0], t, 2094.38, 2094.91)
    item(i[1], t, 2094.68, 2095.59)
    item(i[2], t, 2095.41, 2096.76)
    item(i[3], t, 2096.73, 2097.91)
    item(i[4], t, 2097.91, 2098.79)
    item(q[0], t, 2101.31, 2102.11)
    item(q[1], t, 2102.76, 2104.45)
    item(q[2], t, 2103.75, 2105.66)
    writeFraction(t, q[3], 'pf', 'qf', 2105.76, 2107.61, 2107.92, 2109.79)
    item(q[4], t, 2128.44, 2129.53)
    const moved = E(t, 2127.78, 2128.69)
    put('dxf', mix(q[4].x, q[5].x, moved), q[5].y, q[5].s, t, 2109.74, 2110.67)
    under(bounds(q, 1, 2), t, 2110.66, 2113.26, L)
    under(q[3], t, 2118.68, 2122.47, C)
    under(i[3], t, 2125.47, 2128.53, G)
  })
}
function draw(t) {
  if (t <= 1858.88) sampling(t)
  if (t > 1858.87 && t < 2083.11) part(t)
  if (t >= 1944.31 && t < 2046) student(t)
  if (t >= 2062.24 && t < 2087.34) cancel(t)
  if (t >= 2083.11) integrals(t)
}
module.exports = { init, draw, terms, drawEnd, endPolicy, endIS }
