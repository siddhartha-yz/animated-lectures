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
  plot
} = require('./bound.cjs')
const { PI, sin, cos, hypot, min, max, atan2, log } = Math
const { book } = require('../../core/stage.cjs')
const extra = {
  indexed: [T`P(x^{(i)},z;\theta)`, W, -0.1],
  sumz: [T`\sum_z`, P, 0.16],
  joint: [T`P(x,z;\theta)`, W],
  qz: [T`Q(z)`, G],
  qq: [T`\frac{Q(z)}{Q(z)}`, G],
  ez: [T`\mathbb E_{z\sim Q(z)}`, G, 0.1],
  op: [T`\bigg[`, W],
  cl: [T`\bigg]`, W],
  logC: [T`\log`, C],
  lg: [T`\log`, C],
  lsub: [T`L_t`, C],
  nonzero: [T`\ne`, W],
  q: [T`Q`, G],
  xs: [T`x^{(i)}`, W, -0.1],
  zs: [T`z^{(i)}`, P, -0.1],
  qs: [T`Q^{(i)}`, G, -0.1],
  ii: [T`{}^{(i)}`, R],
  sum: [T`\sum_{i=1}^n`, W, 0.08],
  el: [T`\mathrm{ELBO}`, C],
  sargs: [T`(x^{(i)},Q^{(i)},\theta)`, W, -0.07]
}
async function init() {
  await load(extra)
}
// In each line the fraction is a physical object. Its two Qs part ways:
// the numerator becomes the measure, the denominator stays with the joint.
function formula(keys, x, y, s) {
  const bits = keys.split(' ').map(k => {
    if (k === 'ratio' || k === 'weighted') {
      const k0 = k === 'ratio' ? 'joint' : 'qz joint'
      const top = row(k0, 0, 0, s * 0.91),
        bot = row('qz', 0, 0, s * 0.91)
      return { k, w: bounds(top).w + s * 0.31, h: s * 2.44, s, y, top, bot }
    }
    return row(k, 0, y, s)[0]
  })
  const gap = j =>
    !j ? 0 : ['eq', 'ge'].includes(bits[j].k) || ['eq', 'ge'].includes(bits[j - 1].k) ? s * 0.26 : s * 0.14
  let u = x - bits.reduce((w, p, j) => w + p.w + gap(j), 0) / 2
  for (let j = 0; j < bits.length; j++) {
    const p = bits[j]
    p.x = u + p.w / 2 + gap(j)
    u = p.x + p.w / 2
    if (p.top) {
      for (const q of p.top) {
        q.x += p.x
        q.y += p.y - 0.67 * s
      }
      for (const q of p.bot) {
        q.x += p.x
        q.y += p.y + 0.67 * s
      }
    }
  }
  return bits
}
function frac(p, t = 1, a = -1, b = 0, alpha = 1) {
  const r = E(t, a, b)
  if (!r) return
  scope(alpha, () => {
    render(p.top, t, a, mix(a, b, 0.6))
    line(
      p.x - p.w / 2,
      p.y,
      p.x - p.w / 2 + p.w * E(t, mix(a, b, 0.22), mix(a, b, 0.72)),
      p.y,
      W,
      3.2,
      E(t, a, b)
    )
    render(p.bot, t, mix(a, b, 0.38), b)
  })
}
function transform(a, b, r, join = false) {
  const w = mix(a.w, b.w, r),
    x = mix(a.x, b.x, r),
    y = mix(a.y, b.y, r)
  move(a.top.at(-1), b.top.at(-1), r)
  move(a.bot[0], b.bot[0], r)
  line(x - w / 2, y, x + w / 2, y, W, 3)
}
// Same indexed log likelihood as b, without redrawing the inner sum.
// In the 416 px/em glyph atlas P(x ends before column 713. In the
// indexed form the attached superscript ends before column 1060.
// The two surviving fragments align on the same baseline.
function takeOne(t, to) {
  const old = row('log sumz joint', 1042, 402, 84)
  old[1].y = 402 + 0.11 * 84
  const r = E(t, 818.57, 820.06),
    v = E(t, 818.42, 819.17)
  put('sum', old[0].x - 146 - 48 * v, 402, 73, 1, -1, 0, 1 - v)
  scope(1 - v, () => eq('xi', 960, 660 + 35 * v, 109))
  move(old[0], to[0], r)
  move({ ...old[0], k: 'lg' }, to[0], r, 0, r)
  move(old[1], to[1], r)
  const src = book.get('bound10_indexed'),
    dst = book.get('bound10_joint')
  const size = mix(79, to[2].s, r),
    k = size / 416
  const left = mix(old[2].x + 33 - (79 * src.w) / 2, to[2].x - to[2].w / 2, r)
  const top = mix(old[2].y - 6 - (79 * src.h) / 2, to[2].y - to[2].h / 2 - 81 * k, r)
  const dx = (src.plane.width - dst.plane.width) * r
  function part(a, b, x, y, alpha = 1) {
    scope(alpha, () => c.drawImage(src.plane, a, 0, b - a, src.plane.height, x, y, (b - a) * k, src.h * size))
  }
  part(0, 713, left, top)
  part(713, 1060, left + 713 * k, top - 31 * v, 1 - v)
  part(1060, src.plane.width, left + (1060 - dx) * k, top)
}
function equal(t) {
  const spread = E(t, 848.36, 852.37),
    raise = E(t, 889.56, 894.78),
    up = E(t, 904.88, 910.91),
    stack = E(t, 939.86, 949.74)
  const y = 420 - spread * 139 - raise * 76 - up * 72
  const s = 99 - spread * 18 - raise * 9 - up * 6
  const top = formula('lg sumz joint eq lg sumz weighted', 960, y, s)
  const first = formula('lg sumz joint', 960, y, s)
  const start = top.slice(0, 3).map((p, j) => ({ ...p, x: mix(first[j].x, p.x, spread) }))
  // Make space beside the summation sign while the lecturer circles it.
  const space = win(t, 823.52, 830.34, 1.12)
  start[0].x -= 29 * space
  start[2].x += 29 * space
  if (t < 820.06) takeOne(t, start)
  else if (t <= 851.21 || t >= 855.85) render(start)
  else {
    // Restore the whole left expression once the copy is clear of it.
    render(start, 1, -1, 0, E(t, 854.62, 855.85))
  }
  under(start[0], t, 820.13, 824.32, R)
  under(start[2], t, 820.66, 824.33, R)
  mark({ ...start[1], y: start[1].y - 4, h: start[1].h + 28 }, t, 824.71, 829.14, R, 29)
  under({ x: start[2].x + 44, y: start[2].y + 1, w: 38, h: 35 }, t, 842, 844.62, P)
  const w = top[6]
  const rw = win(t, 882.96, 890.8, 1.06)
  w.top[1].x += 21 * rw
  for (const p of w.top) p.y -= 12 * rw
  w.w += 20 * rw
  w.x += 10 * rw
  const v = E(t, 851.21, 855.85)
  const q = E(t, 910.92, 914.72)
  const back = q > 0 ? E(q, 0.35, 0.62) : 1
  scope(back, () => {
    item(top[3], t, 855.36, 856.87)
    if (v > 0)
      scope(1, () => {
        move(start[0], top[4], v, -46)
        move(start[1], top[5], v, -39)
        move(start[2], w.top[1], v, -34)
      })
    const d = E(t, 855.04, 857.15)
    line(w.x - w.w / 2, w.y, w.x + w.w * (d - 0.5), w.y, W, 3, d)
    item(w.top[0], t, 855.64, 858.27)
    item(w.bot[0], t, 856.36, 859.22)
    under(w.top[0], t, 859.7, 864.5, R)
    under(w.bot[0], t, 864.32, 867.26, R)
  })
  const left = E(t, 872.22, 875.04)
  per(t, 859.13, 883.12, () => {
    // Relax the condition, then return to the quotient. Only the relation changes.
    const cond = row('qz nonzero zero', 960 - 375 * left, 626, 76)
    if (t < 869.69 || t >= 874.52) render(cond, t, 859.6, 864.87)
    else {
      item(cond[0])
      item(cond[2])
      if (t < 869.84) item(cond[1], 1, -1, 0, 1 - E(t, 869.69, 869.84))
      else if (t < 873.9) item({ ...cond[1], k: 'ge' }, t, 869.84, 870.54, 1 - E(t, 873.75, 873.9))
      else item(cond[1], t, 873.9, 874.52)
    }
    const q = row('qq eq one', 1327, 626, 78)
    const g = E(t, 873.4, 876.23)
    if (g)
      scope(g, () => {
        move(w.top[0], { ...q[0], y: 571, s: 61 }, g, -39, E(g, 0.55, 0.81))
        move(w.bot[0], { ...q[0], y: 681, s: 61 }, g, 38, E(g, 0.17, 0.41))
        line(q[0].x - 85, 626, q[0].x + 85, 626, W, 3, E(g, 0.88, 0.99))
      })
    render(q.slice(1), t, 876.01, 877.54)
  })
  per(t, 883.36, 890.71, () => {
    note('Reweighting', 960, 630, 64, G, t, 883.5, 885.83)
    mark({ ...w.top[0], y: w.top[0].y - 2, h: w.top[0].h + 16 }, t, 884.17, 889.73, G, 14)
  })
  const xx = 960 + 589 * up + 56 * win(t, 911.1, 914.1, 0.72),
    yy = 578 - up * 261,
    sz = 77 - up * 19
  const c1 = row('sumz qz eq one', xx - 296 * (1 - up), yy, sz)
  c1[0].x -= 14
  c1[2].x += 5
  c1[3].x += 5
  render(c1, t, 891.73, 894.38)
  const c2 = eq('qz ge zero', xx + 300 * (1 - up), yy + 115 * up, sz, t, 894.23, 896.17)
  if (t < 904.89) frame(bounds([...c1, ...c2]), t, 895.63, 899.33, R, 28)
  mark(c1[1], t, 900.52, 902.75, R, 12)
  under(bounds(c1), t, 902.18, 905.54, R)
  under(bounds(c2), t, 903.7, 906.3, R)
  const h = 66 - 2 * stack
  const ex = formula('eq lg ez op ratio cl', 773, 575 - 219 * stack, h)
  const lower = formula('ge ez op lg ratio cl', 773, 556, h)
  const sum = formula('eq sumz qz lg ratio', 773, 765, h)
  // The expectation and its subscript travel together. The brackets frame
  // the ratio, never the subscript.
  const uEx = win(t, 931.11, 938.2, 1.14)
  ex[0].x -= 66 * uEx
  ex[1].x -= 66 * uEx
  ex[2].x -= 33 * uEx
  const uLow = win(t, 978.92, 984.05, 1.12)
  lower[0].x -= 63 * uLow
  lower[1].x -= 32 * uLow
  if (q > 0 && q < 1)
    scope(1, () => {
      item(ex[0], t, 912.49, 914.21)
      move(top[4], ex[1], E(q, 0, 0.8), 28)
      move(w.top[0], ex[2], q, -40, 1 - E(q, 0.04, 0.17))
      move(top[5], ex[2], q, -20, 1 - E(q, 0, 0.09))
      item(ex[2], t, 913.92, 914.71)
      item(ex[3], t, 913.73, 914.65)
      item(ex[5], t, 914.12, 914.69)
      transform(w, ex[4], q)
    })
  const swap = E(t, 956.26, 960.46)
  if (q === 1)
    scope(swap > 0 ? E(t, 960.07, 961.62) : 1, () => {
      render(ex.slice(0, 4))
      frac(ex[4])
      item(ex[5])
    })
  const exb = bounds(ex, 1, 5)
  frame(exb, t, 914.63, 917.79, R, 15)
  mark(c1[1], t, 918.27, 922.96, R, 11)
  under(ex[2], t, 919.71, 925.93, R)
  under(ex[4].bot[0], t, 925.72, 930.4, R)
  mark({ ...ex[2], h: ex[2].h + 25 }, t, 932.38, 936.87, G, 24)
  if (swap > 0 && swap < 1)
    scope(1, () => {
      // The logarithm passes the expectation and its tall left bracket in the
      // clear space below, then settles on the same baseline as the fraction.
      const dip = 145 * E(swap, 0, 0.17) * (1 - E(swap, 0.83, 1))
      const s = E(swap, 0.04, 0.94)
      put('lg', mix(ex[1].x, lower[3].x, s), mix(ex[1].y, lower[3].y, swap) + dip, h)
      move(ex[2], lower[1], swap, -25)
      move(ex[3], lower[2], swap, -25)
      transform(ex[4], lower[4], swap)
      move(ex[5], lower[5], swap)
    })
  // Keep Jensen's inequality in view when expanding its right-hand side.
  if (swap === 1) {
    render(lower.slice(1, 4))
    frac(lower[4])
    item(lower[5])
  }
  item(lower[0], t, 964.47, 966.94)
  const name = E(t, 952.44, 953.52)
  if (name) {
    note('Jensen', 1506, 560, 62, Y, t, 952.44, 953.71)
    under({ x: 1506, y: 560, w: 172, h: 55 }, t, 964.65, 968.14, R)
  }
  under(bounds(ex, 1, 2), t, 972.76, 980.23, R)
  under(bounds(lower, 0, 5), t, 975.19, 980.28, R)
  const widen = E(t, 982.33, 986.8)
  mark({ ...lower[1], h: lower[1].h + 25 }, t, 980.17, 982.79, R, 24)
  if (widen > 0 && widen < 1)
    scope(E(t, 982.33, 983.5), () => {
      item(sum[0], t, 982.62, 984.5)
      // Bring the copy into view after it clears the fraction above.
      item(sum[1], t, 984.3, 986.04)
      item(sum[2], t, 984.48, 986.56)
      scope(E(widen, 0.71, 0.92), () => {
        move(lower[3], sum[3], widen)
        transform(lower[4], sum[4], widen)
      })
    })
  if (widen === 1) {
    render(sum.slice(0, 4))
    frac(sum[4])
  }
  under(sum[2], t, 987.27, 991.61, G)
  under(lower[0], t, 997.37, 1000.93, Y)
  frame(bounds(sum, 1, 4), t, 1004.43, 1010.29, C, 11)
  put('lsub', 1506, 762, 77, t, 1007.46, 1008.91, 1 - E(t, 1019.58, 1020.61))
  under(bounds(c1), t, 1014.56, 1024.86, R)
  under(bounds(c2), t, 1015.55, 1019.9, R)
  const hold = 1 - E(t, 1035.92, 1037.46)
  put('ii', start[2].x - 26, y - 51, 51, t, 1021.93, 1023.25, hold)
  put('ii', start[2].x + 37, y - 51, 51, t, 1022.6, 1024.1, hold)
  put('ii', c1[1].x - 2, c1[1].y - 56, 46, t, 1024.15, 1026.12, hold)
  const qx = eq('xs to qs', 1506, 763, 68, t, 1021.47, 1026.66, 1 - E(t, 1050.51, 1053.85))
  under(qx[2], t, 1027.4, 1035.96, G)
  frame({ x: 1506, y: 560, w: 176, h: 64 }, t, 1126.71, 1131.18, R, 18)
  under(bounds(c1), t, 1131.78, 1135.76, R)
  under(bounds(c2), t, 1132.27, 1135.76, R)
  under(ex[2], t, 1135.38, 1138.63, G)
  under(lower[0], t, 1138.69, 1141.43, Y)
  under(ex[2], t, 1144.33, 1148.6, R)
  under(lower[1], t, 1145.32, 1149.63, R)
  const fo = E(t, 1183.49, 1184.22)
  put('el', 1506, 762, 66, t, 1159.58, 1162.43, 1 - fo)
  under(sum[2], t, 1172.89, 1175.29, G)
  under(ex[2], t, 1174, 1177.43, G)
  under(lower[0], t, 1175.69, 1178.6, Y)
  frame(bounds(sum, 1, 4), t, 1179.36, 1186.71, C, 14)
  put('lsub', 1506, 762, 77, t, 1184.13, 1186.55, fo)
  under(bounds(sum, 1, 4), t, 1198.91, 1202.86, C)
}
// The question about the argmax refers back to the sketch on the previous
// slide. Reuse the exact same analytic curves instead of drawing a new one.
function question(t, last = false) {
  const X = 175,
    y = 557,
    S = 1554
  const p = plot(X, y, S, 421)
  const [x0, h0] = p.contact(),
    [x1, h1] = p.contact(1),
    [, v] = p.peak()
  const a = last ? 1222.44 : 1070.93,
    b = last ? 1229 : 1077.22,
    d = last ? 1233.12 : 1080.49
  p.axes()
  p.likelihood()
  p.lower()
  put('ll', 1584, 124, 70)
  put('lt', x0 - 149, h0 - 62, 65)
  put('low', 865, 379, 68)
  put('th', 1713, 613, 67)
  put('tt', x0 - 12, y + 58, 68)
  put('tn', x1 + 24, y + 58, 66)
  for (const [x, h, col] of [
    [x0, h0, Y],
    [x1, v, R]
  ]) {
    scope(1, () => {
      c.setLineDash([10, 11])
      line(x, y, x, h, col, 3, 0.89)
    })
    line(x, y - 13, x, y + 13, col, 4)
  }
  const m = E(t, b, b + 1.81),
    u = E(t, d, d + 1.83)
  const eqg = last ? 1 : E(t, 1071.26, 1072.53)
  const lg = last ? 1 : u

  const A = E(t, b, b + 2.3)
  const pt = p.onLower(mix(p.u0(0), p.u0(1), m))
  scope(win(t, b - 0.42, d + 0.71, 0.53), () => {
    c.beginPath()
    for (let i = 0; i <= 95; i++) c.lineTo(...p.onLower(0.044 + ((i * 0.302) / 95) * A))
    stroke(R, 5)
  })
  disk(x0, h0, 14, K)
  disk(x0, h0, 10, Y)
  mark({ x: x0, y: h0, w: 32, h: 32 }, t, a, a + 4.15, R, 15)
  line(x1 - 12, v, x1 + 12, v, R, 4.8)
  line(x1, v - 12, x1, v + 12, R, 4.8)
  if (t > b && t < d + 0.8) {
    disk(...pt, 14, K)
    disk(...pt, 10, Y)
  }
  line(x1, v, x1, mix(v, h1, lg), R, 4.8, lg)
  disk(x1, h1, 13, K, lg)
  disk(x1, h1, 9, R, lg)
  put('ln', 439, 108, 59, last ? d + 2 : t, d, d + 1.86, lg)
  const arg = eq('tn eq arg low', 557, 751, 60)
  const eqT = eq('lt eq lot', 1390, 686, 60, 1, -1, 0, eqg)
  const lb = eq('low le ll', 1390, 806, 60)
  const tight = last ? 1 : E(t, 1071.66, 1072.92)
  label('Tight', 1390, 610, 48, Y, tight)
  if (last) {
    frame({ x: 1390, y: 651, w: 455, h: 149 }, t, 1220.85, 1227.64, R, 13)
    under(arg[2], t, 1229.02, 1235.29, Y)
    under(lb[0], t, 1231.33, 1235.06, R)
  } else {
    under(arg[2], t, 1043.45, 1050.27, Y)
    mark({ x: x1 + 24, y: y + 58, w: 148, h: 82 }, t, 1045.84, 1051.47, R, 14)
    under(arg[3], t, 1059.33, 1064.52, C)
    under(bounds(eqT), t, 1072.48, 1077.42, Y)
    under(arg[2], t, 1077.11, 1081.58, Y)
    under(arg[2], t, 1094.46, 1098.29, Y)
    under(arg[3], t, 1104.88, 1108.77, C)
    const top = win(t, 1082.33, 1089.65, 0.83)
    if (top)
      scope(top, () => {
        const [x, y] = p.at(0.38)
        c.beginPath()
        c.arc(x, y, 14, 0, Math.PI * 2)
        stroke(Y, 4)
      })
    const up = win(t, 1098.84, 1106.03, 0.93)
    if (up)
      scope(up, () => {
        for (let j = 1; j <= 3; j++) {
          const a = 1099.43 + (j - 1) * 1.48,
            r = E(t, a, a + 1.19)
          const [x, y] = p.contact(j + 1),
            [w, h] = p.peak(j)
          if (r) {
            scope(1 - 0.59 * E(t, a + 1.31, a + 2.33), () => p.lower(j, r))
            line(x, h, x, y, R, 3, r)
            disk(x, y, 6.9 * r, Y)
          }
        }
      })
  }
}
function draw(t) {
  // Short fade through black when the lecturer brings back the earlier sketch.
  // No two boards share pixels during the change.
  if (t < 1043.9) scope(1 - E(t, 1043.58, 1043.91), () => equal(t))
  else if (t < 1114.51) scope(win(t, 1043.89, 1114.51, 0.32), () => question(t))
  else if (t < 1218.48) scope(win(t, 1114.5, 1218.48, 0.32), () => equal(t))
  else scope(E(t, 1218.47, 1218.84), () => question(t, true))
}
module.exports = { init, draw }
