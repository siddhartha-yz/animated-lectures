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
  cross,
  loop,
  plot,
  curve,
  tip,
  scheduled,
  arc,
  pair,
  steps,
  ratio,
  bell,
  scatter,
  pts
} = require('./posterior.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log } = Math
// This sketch deliberately switches from the previous diagram's colours.
// The question about the *blue* population at 2298 points to source 2.
async function init() {
  await load({
    ej: ['P(x^{(i)},z^{(i)})', W],
    ec: ['P(x^{(i)}\\mid z^{(i)})', G],
    ep: ['P(z^{(i)})', P],
    egap: [',\\,', W, 0.22],
    sim: ['\\sim', W],
    eM: ['\\operatorname{Multinomial}', W],
    eN: ['\\mathcal N', W],
    e1: ['\\mu_1', R, 0.08],
    e2: ['\\mu_2', C, 0.08],
    e6: ['0.6', R],
    e4: ['0.4', C],
    eF1: ['\\phi_1', R, 0.07],
    eF2: ['\\phi_2', C, 0.07],
    eFM: ['1000', C],
    ea: ['P(z^{(i)}\\!=\\!1\\mid\\cdot)', R],
    eb: ['P(z^{(i)}\\!=\\!2\\mid\\cdot)', C],
    eSum: ['\\sum', M],
    ed1: ['\\mathcal N(x^{(i)};\\mu_1,\\sigma_1^2)', R],
    ed2: ['\\mathcal N(x^{(i)};\\mu_2,\\sigma_2^2)', C],
    edj: ['\\mathcal N(x^{(i)};\\mu_j,\\sigma_j^2)', Y],
    eJ: ['j=1,\\ldots,5', W],
    e5: ['\\sum_{h=1}^5', W, 0.13],
    eH: ['\\phi_h', P, 0.08],
    eh: ['\\mathcal N(x^{(i)};\\mu_h,\\sigma_h^2)', Y],
    eZ1: ['Q^{(i)}(1)', R],
    eZ2: ['Q^{(i)}(2)', C],
    esp: [',\\quad', W, 0.21],
    e1k: ['1000\\times 0.4', C],
    emu1: ['\\mu_1', Y, 0.08],
    emuK: ['\\mu_k', Y, 0.08],
    eS1: ['\\Sigma_1', L, 0.08],
    eSK: ['\\Sigma_k', L, 0.08],
    eV: ['\\sigma_1^2', L],
    eD: ['d', W],
    eR: ['\\mathbb R^d', W, -0.07],
    eRR: ['\\mathbb R^{d\\times d}', W, -0.07],
    ePos: ['\\succeq', W],
    eTr: ['\\Sigma_j^T', L],
    eOrd: ['\\theta', Y],
    eS: ['\\Sigma', L]
  })
}
function intro(t) {
  const u = E(t, 1992.15, 1995.16),
    v = E(t, 2005.8, 2008.37),
    w = E(t, 2020.94, 2023.32),
    h = E(t, 2042.33, 2046.62)
  const y = 297 - 135 * u - 46 * v
  const a = pair(t, 1086 - 126 * h, y - 10 * h, 80 - 11 * u + 7 * h, 1981.94, 2.8)
  put('ees', 289, y, 72, t, 1981.52, 1982.57, 1 - E(t, 2042.33, 2043.35))
  scope(1 - E(t, 2020.71, 2022.09), () => {
    put('mms', 289, y + 224 - 47 * v, 72, t, 1984.3, 1985.34)
    eq('tn eq arg low', 1086, y + 224 - 47 * v, 78 - 8 * u, t, 1984.86, 1988.06)
  })
  const j = scheduled(
    'idx esp jd',
    614,
    595 - 104 * v - 198 * w,
    65,
    t,
    [1995.01, 1996.04, 1996.15],
    1.37,
    1 - h
  )
  under(j[2], t, 1997.74, 2000.66, Y)
  const b = put('pzj', 1409, j[0].y, 72, t, 1999.59, 2003.42, 1 - h)
  frame(b, t, 2001.11, 2005.85, R)
  const q = row('ej eq ec ep', 960, 704 - 217 * w, 73)
  q.forEach((p, i) => {
    p.x += (i === 3 ? 39 : -9) - (i === 0 ? 30 * win(t, 2039.26, 2044.76, 1.18) : 0)
    const a = [2008.24, 2009.89, 2010.37, 2011.4][i]
    item(p, t, a, a + [1.81, 0.42, 1.97, 1.48][i], 1 - h)
  })
  mark(q[3], t, 2016.55, 2022.14, R)
  under(q[2], t, 2019.18, 2022.14, R)
  if (t > 2022.1) {
    scope(1 - h, () => {
      const a = eq('zi sim eM left freq right', 1388, 710, 61, t, 2022.25, 2025.73)
      const b = eq('xi bar zj sim eN left mean comma var right', 553, 710, 61, t, 2026.27, 2030.38)
      arc(t, q[3].x, 548, bounds(a).x, 630, 2022.41, 0.88, P, 0)
      arc(t, q[2].x, 555, bounds(b).x + 115, 634, 2026.27, 0.97, G, 27)
      under(bounds(b, 4), t, 2030.98, 2037.4, Y)
      under(bounds(a, 2), t, 2035.64, 2038.59, P)
      mark({ ...q[0], h: q[0].h + 57 }, t, 2040.53, 2043.54, R, 17)
    })
  }
}
// A single observed point stays on this axis through the question and answer.
// When "maybe sixty-forty" is posed, interpolate to the exact location for
// those odds with equal variances. Only the prior odds change after this.
function sketch(t) {
  const cut = E(t, 2188.6, 2192.3) - E(t, 2371.85, 2374.4)
  const x = 960 - 435 * cut,
    w = 1520 - 639 * cut,
    b = 627 - 41 * cut,
    h = 314 - 45 * cut
  const s = 0.142 * w,
    D = 0.39 * w,
    l = x - D / 2,
    r = x + D / 2,
    m = x - mix(0.109 * w, (log(1.5) * s * s) / D, E(t, 2135.28, 2137.37))
  const y = b - h,
    top = y - 68,
    a = E(t, 2053.05, 2055.09) * (1 - E(t, 2056.42, 2056.85)) + E(t, 2059.25, 2060.5)
  line(x - w / 2, b, x + w * (a - 0.5), b, M, 4.6, a)
  scope(1, () => {
    c.beginPath()
    c.rect(x - w / 2, top - 71, w, b - top + 91)
    c.clip()
    bell(l, b, s, h, R, E(t, 2064.32, 2065.96), 6.8, 0.18)
    bell(r, b, s, h, C, E(t, 2067.18, 2069), 6.8, 0.18)
  })
  const k = E(t, 2078.07, 2078.93)
  scatter(m, b, k * 15, W)
  arc(t, m, b + 85, m, b + 26, 2079.2, 1.47, W)
  const q = put('xi', m, b + 129, 65, t, 2081.26, 2083.85)
  const P1 = put('e1', l, top, 68, t, 2084.4, 2086.41)
  const P2 = put('e2', r, top, 68, t, 2086.7, 2088.49)
  line(l, y - 15, l, y + 21, R, 5, E(t, 2084.29, 2084.73))
  line(r, y - 15, r, y + 21, C, 5, E(t, 2086.56, 2087.21))
  under(P1, t, 2104.36, 2116.23, R)
  under(P2, t, 2105.7, 2116.23, R)
  mark(P1, t, 2130.22, 2146.67, R, 19)
  mark(P1, t, 2153.7, 2167.73, R, 17)
  for (const [a, d] of [
    [2103.77, 2115.92],
    [2125.54, 2145.53],
    [2155.89, 2167.4],
    [2390, 2397.22]
  ])
    loop(t, m, b, 46, 33, a, a + 0.76, R, 1 - E(t, d - 0.6, d))
  loop(t, r + 13, y + 11, 198, 137, 2151.29, 2153.17, R, 1 - E(t, 2167, 2167.73), -0.04)
  arc(t, m - 25, b - 16, l - 12, b - h * 0.51, 2133.14, 1.48, R, 74, 1 - E(t, 2145, 2146))
  arc(t, m + 35, b + 17, r, b - h * 0.25, 2161.69, 1.84, R, -89, 1 - E(t, 2166.83, 2167.68))
  loop(t, l, y + h / 2 + 8, 166, 173, 2310.73, 2313.45, R, 1 - E(t, 2315.68, 2316.61), 0.03)
  const sample =
    win(t, 2122.04, 2132.68) +
    win(t, 2138.95, 2148.45) +
    win(t, 2167.16, 2188.08) +
    win(t, 2230.97, 2254.45) +
    win(t, 2264.74, 2286.19) +
    win(t, 2316.9, 2359.41) +
    win(t, 2392.67, 2407.16)
  const L = b - h * exp(-0.5 * ((m - l) / s) ** 2),
    V = b - h * exp(-0.5 * ((m - r) / s) ** 2)
  scope(sample, () => {
    for (let i = 0; i < 2; i++) {
      const a = i ? C : R,
        u = i ? V : L,
        k = m + (i ? 6 : -6)
      line(k, b - 17, k, u, a, 5.1)
      scatter(m, u, 8.5, a)
    }
  })
  // Relative prior odds. They multiply the density, they do not displace the
  // sample or reshape a conditional density.
  const p = E(t, 2152.91, 2154.11) - E(t, 2186.9, 2188.24) + E(t, 2333.04, 2335.69) - E(t, 2371.4, 2372.91)
  const f = exp(p * log(1000)),
    visible = win(t, 2136.69, 2188.56) + win(t, 2323.02, 2372.79) + win(t, 2392.13, 2409.83)
  if (visible > 0)
    scope(visible, () => {
      const size = 303 - 73 * cut,
        n = 1.5 / (1.5 + f)
      const by = b + 147 - 42 * cut
      for (let i = 0; i < 2; i++) {
        const ux = i ? r : l,
          d = i ? 1 - n : n,
          k = i ? C : R
        const barX = i ? ux - size * 0.28 : ux - size * 0.72
        const x2 = barX + size * d
        line(barX, by, barX + size, by, '#364051', 12)
        line(barX, by, x2, by, k, 12)
        disk(x2, by, 9.2, k)
        const w = win(t, 2136.69, 2152.36) + win(t, 2176.53, 2188.49) + win(t, 2392.09, 2409.93)
        if (w > 0 && f < 1.005)
          put(i ? 'e4' : 'e6', barX + size / 2, by + 58, 48, t, 2136.76 + 0.48 * i, 2137.54 + 0.48 * i, w)
        if (t > 2323 && t < 2374)
          put(i ? 'eZ2' : 'eZ1', barX + size / 2, by + 58, 44, t, 2323 + i, 2324 + i, win(t, 2323, 2373))
      }
      if (t < 2200 || t > 2373) {
        eq('eF2 eq eFM eF1', x, b + 212, 48, t, 2152.06, 2155.45, p)
      }
    })
  return { x, b, m, l, r, L, V, P1, P2 }
}
function scores(t, s) {
  const x = 1417,
    u = 333,
    up = 270,
    dn = 413,
    db = 535
  const w = 786
  const erase = E(t, 2265.36, 2267.92),
    toFive = win(t, 2287.06, 2294.45, 1.19)
  function fracCore() {
    scope(1 - E(t, 2265.36, 2266.08), () => {
      const A = put('ea', x, up - 12, 67, t, 2201.1, 2206.59)
      put('eSum', x - 158, dn, 71, t, 2207.54, 2209.21, 1 - E(t, 2209.66, 2210.97))
      const B = put('ea', x - 17, dn, 65, t, 2212.94, 2217.03)
      const C1 = eq('plus eb', x + 26, db, 65, t, 2217.19, 2224.61)
      under(A, t, 2229.68, 2237.26, R)
      frame(A, t, 2252.69, 2265.97, R, 17)
      under(B, t, 2225.36, 2229.22, R)
      under(C1[1], t, 2226.19, 2229.22, C)
    })
    const width = mix(550, w, erase)
    const k = E(t, 2206.61, 2207.38)
    if (!toFive) line(x - width / 2, u, x + (k - 0.5) * width, u, W, 3.8, k)
    if (t < 2265.26) return
    scope(E(t, 2266.08, 2266.88), () => {
      const a = eq('eF1 ed1', x, up - 12, 60, t, 2265.7, 2270.68)
      const b = eq('eF1 ed1', x - 24, dn, 60, t, 2269.4, 2272.06)
      const c = eq('plus eF2 ed2', x, db, 60, t, 2271.24, 2274.14)
      under(a[0], t, 2325.35, 2331.44, P)
      frame(bounds(a), t, 2305.43, 2309.59, R, 20)
      under(bounds(a), t, 2315.38, 2321.66, R)
      under(a[1], t, 2322.58, 2327.91, Y)
      under(a[1], t, 2270.59, 2276.94, R)
      under(bounds(b), t, 2279.93, 2285.8, R)
      under(bounds(c, 1), t, 2282.57, 2286.23, C)
      frame(bounds(c, 1), t, 2333.18, 2338.45, R, 9)
      const shift = E(t, 2349.39, 2350.14)
      eq('eF2 eq eFM eF1', x, 699, 64, t, 2333.01, 2336.05, 1 - shift)
      if (t >= 2349.39) {
        const a = eq('left e6 egap e1k right', x, 696, 61, t, 2349.97, 2353.66)
        const b = eq('e6 plus e1k', x, 792, 61, t, 2356.81, 2359.36)
        line(x - 299, 750, x - 299 + 598 * E(t, 2355.47, 2356.92), 750, W, 3.7, E(t, 2355.47, 2356.92))
        under(a[3], t, 2353.47, 2355.98, C)
        under(b[1], t, 2358.84, 2361.32, Y)
      }
    })
  }
  if (toFive) {
    const half = mix(w / 2, 386, toFive),
      bar = mix(u, 383, toFive)
    line(x - half, bar, x + half, bar, W, 3.8)
  }
  scope(1 - E(toFive, 0, 0.52), fracCore)
  if (toFive > 0)
    scope(E(toFive, 0.54, 1), () => {
      eq('fj edj', x, 311, 57, t, 2287.04, 2288.91)
      eq('e5 eH eh', x, 476, 55, t, 2288.58, 2291.27)
      eq('eJ', x, 653, 61, t, 2288.92, 2291.71)
    })
}
function close(t) {
  const v = E(t, 2425.46, 2428.79)
  const parts = eq('pzj esp idx', 960, 233 - 110 * v, 72, t, 2411.79, 2415.21)
  under(parts[0], t, 2413.48, 2418.39, R)
  const th = eq(
    'eOrd eq left freq comma emu1 comma eS1 comma dots comma emuK comma eSK right',
    960,
    495 - 216 * v,
    80,
    t,
    2415.72,
    2419.33
  )
  frame(bounds(th), t, 2416.53, 2421.88, R)
  under(th[3], t, 2419.28, 2422, P)
  under(th[5], t, 2419.73, 2422, Y)
  under(th[7], t, 2420.21, 2427.82, L)
  under(th[13], t, 2420.32, 2427.82, L)
  if (t < 2421.21) return
  eq('sig to eS', 960, 705, 76, t, 2421.86, 2424.41, 1 - v)
  const d = eq('eD ge one', 295, 472, 73, t, 2427.22, 2428.98)
  const mu = eq('mean in eR', 816, 472, 73, t, 2429.87, 2431.52)
  const S = eq('cov in eRR', 1456, 472, 73, t, 2431.77, 2434.72)
  under(bounds(d), t, 2428.5, 2433.74, R)
  under(bounds(mu), t, 2430.9, 2439.92, R)
  frame(bounds(S), t, 2432.55, 2441.04, R)
  const q = eq('eD eq one egap eS1 eq eV', 960, 635, 72, t, 2435.09, 2438.71)
  under(bounds(q, 0, 2), t, 2435.72, 2442.59, R)
  under(q[4], t, 2439.9, 2445.76, L)
  const psd = eq('cov ePos zero', 622, 790, 74, t, 2446.08, 2448.86)
  const sym = eq('eTr eq cov', 1271, 790, 74, t, 2449.28, 2451.58)
  under(bounds(psd), t, 2447.24, 2455.76, R)
  under(bounds(sym), t, 2450.57, 2455.76, R)
}
function draw(t) {
  if (t < 2046.62) {
    intro(t)
    return
  }
  const a = pair(t, 960, 106, 76, -12, 3, 1 - E(t, 2410.89, 2412.75))
  under(a[4], t, 2100.24, 2116.42, R)
  under(bounds(a, 2), t, 2122.18, 2146, R)
  frame(a[0], t, 2378.23, 2383.31, R, 11)
  under(a[4], t, 2384.13, 2390.8, P)
  under(a[6], t, 2389.86, 2396.83, W)
  mark({ ...a[8], h: a[8].h + 16 }, t, 2405.46, 2410.69, Y)
  if (t < 2413.71)
    scope(1 - E(t, 2410.79, 2411.98), () => {
      let s = sketch(t)
      if (t > 2201 && t < 2372.57) scope(1 - E(t, 2371.06, 2372.57), () => scores(t, s))
    })
  if (t >= 2410.81) close(t)
}
module.exports = { init, draw }
