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
  plot
} = require('./bound.cjs')
const { PI, sin, cos, hypot, min, max, atan2, log } = Math
const { book } = require('../../core/stage.cjs')
const extra = {
  idxSup: [T`{}^{(i)}`, W],
  quotient: [T`\dfrac{P(x,z;\theta)}{Q(z)}`, W],
  indexed: [T`P(x^{(i)},z;\theta)`, W, -0.1],
  lsub: [T`L_t`, C],
  lbr: [T`(\theta)`, C],
  mark: ['?', M],
  mu: [T`\mu`, Y],
  sigma: [T`\Sigma`, L],
  mixw: [T`\phi`, P],
  sup: [T`{}^{(i)}`, P],
  sum: [T`\sum_{i=1}^n`, W],
  sumz: [T`\sum_z`, P, 0.11],
  joint: [T`P(x,z;\theta)`, W],
  km: [T`k\text{-means}`, W],
  kchoice: [T`C^{(i)}`, C, -0.1],
  centroid: [T`\mu^{(j)}`, Y],
  hard: [T`\underset{j}{\arg\min}`, W, 0.13],
  dist: [T`\lVert x^{(i)}-\mu^{(j)}\rVert^2`, W, -0.1],
  qz: [T`Q(z)`, G],
  ez: [T`\mathbb E_{z\sim Q(z)}`, G, 0.08]
}
async function init() {
  await load(extra)
}
const X = 175,
  Y0 = 557,
  S = 1554,
  H = 421
const p = plot(X, Y0, S, H)
const [u, v] = p.contact(),
  [U, V] = p.peak(),
  [A, D] = p.contact(1)
function dash(x, y, v, r, col) {
  if (!r) return
  scope(r, () => {
    c.setLineDash([10, 11])
    line(x, y, x, mix(y, v, r), col, 3.5, 0.84)
  })
}
function dot(x, y, col, o, r = 9.5) {
  if (!o) return
  disk(x, y, r * o + 4, K, o)
  disk(x, y, r * o, col, o)
}
function steps(t) {
  const f = 1 - E(t, 775.26, 776.92),
    start = 1 - E(t, 378.04, 381.19)
  const x = 514 + 457 * start,
    y = 698 - 348 * start,
    s = 56 + 11 * start
  scope(f, () => {
    note('E-step', x - 316 - 93 * start, y, s, G, t, 371.69, 372.98)
    note('M-step', x - 316 - 93 * start, y + 105, s, Y, t, 373.21, 374.48)
    const list = eq('tt to lsub', x + 72, y, s + 5, t, 371.74, 373.83)
    const ops = eq('tn eq arg low', x + 87, y + 105, s, t, 373.56, 376.92)
    frame({ ...bounds(ops), h: bounds(ops).h + 15 }, t, 574.66, 580.38, R, 15)
    under(list[0], t, 601.07, 606.99, Y)
    mark({ ...list[2], x: list[2].x + 2 }, t, 603.56, 608.49, C, 10)
    under({ ...ops[2], y: ops[2].y - 8 }, t, 610.58, 616.37, Y)
    under(ops[0], t, 615.41, 618.33, R)
    under(list[2], t, 773.13, 776.87, R)
    const loop = win(t, 730.6, 739.73, 0.52)
    if (loop) {
      const m = 0.5 - 0.5 * cos(((t - 730.6) * PI) / 1.12)
      disk(x - 417, y + m * 105, 10.4, Y, loop)
    }
  })
}
function axis(t) {
  const r = E(t, 379.91, 381.83)
  p.axes(r)
  const show = win(t, 395.94, 410.76, 1.36)
  const x = 1713 - 904 * show,
    y = 613 - 313 * show
  disk(x, y, 33, K, E(show, 0, 0.055) * (1 - E(show, 0.3, 0.38)))
  put('th', x, y, 67 + 26 * show, t, 382.21, 384.23, 1 - E(t, 775, 776.68))
  scope(show * (1 - E(t, 409.36, 409.63)), () => {
    const a = row('eq left mu comma sigma comma mixw right', 1026, y, 82)
    render(a, t, 400.17, 404.64)
  })
}
function curve(t) {
  p.likelihood(E(t, 417.93, 420.49))
  const local = win(t, 425.66, 430.23, 0.91)
  if (local)
    scope(local, () => {
      const l = E(t, 425.66, 428.24)
      c.beginPath()
      for (let j = 0; j <= 80; j++) c.lineTo(...p.at(0.105 + (0.239 * l * j) / 80))
      stroke(Y, 7.2)
    })
  const thick = win(t, 698.61, 703.52, 0.68) + win(t, 720.36, 725.18, 0.83)
  if (thick)
    scope(thick, () => {
      c.beginPath()
      const l = max(E(t, 698.61, 701.09), E(t, 720.36, 723.24))
      for (let j = 0; j <= 150; j++) c.lineTo(...p.at(0.025 + (0.958 * l * j) / 150))
      stroke(G, 9.5)
    })
  put('ll', 1584, 124, 70, t, 445.12, 447.79)
  const tick = E(t, 435.08, 435.79)
  line(u, Y0 - 12, u, Y0 + 14, Y, 5, tick)
  put('tt', u - 12, Y0 + 58, 68, t, 435.61, 438.61)
  dash(u, Y0, v, E(t, 438.72, 440.27), Y)
  dot(u, v, Y, E(t, 439.92, 440.43))
  put('lt', u - 149, v - 62, 65, t, 440.88, 444.21)
}
function surrogate(t) {
  const full = win(t, 488.55, 499.97, 1.88)
  if (full)
    scope(full, () => {
      c.beginPath()
      for (let i = 0; i <= 150; i++) c.lineTo(...p.onLower(0.006 + (i / 150) * 0.463 * E(t, 488.47, 491.13)))
      stroke(R, 3.3)
    })
  const a = E(t, 467.45, 469.25)
  p.lower(0, a)
  const bright = win(t, 528.54, 532.05, 0.73) + win(t, 703.14, 708.84, 0.79) + win(t, 725.37, 730.8, 0.67)
  if (bright)
    scope(bright, () => {
      c.beginPath()
      const r = max(E(t, 528.54, 530.06), E(t, 703.14, 705.48), E(t, 725.37, 728.93))
      for (let i = 0; i <= 90; i++) c.lineTo(...p.onLower(0.044 + ((0.302 * i) / 90) * r))
      stroke(C, 10)
    })
  const l = row('lsub lbr', 865 + 140 * full, 379, 68)
  item(l[0], t, 469.35, 471.31)
  item(l[1], t, 483, 485.53)
  // A short pen stroke under each t matches the two indices without
  // enclosing either parenthesis or crossing the L.
  under({ x: l[0].x + 23, y: l[0].y + 20, w: 24, h: 24 }, t, 473.63, 478.89, P)
  under({ x: u + 6, y: Y0 + 44, w: 19, h: 20 }, t, 472.77, 478.89, P)
  dot(u, v, Y, E(t, 439.92, 440.43))
  mark({ x: u, y: v, w: 30, h: 30 }, t, 509.76, 518.78, O, 8)
  const tight = eq('lt eq lot', 1420, 695, 58, t, 508.84, 515.94, 1, 754)
  note('Tight', 1420, 611, 52, Y, t, 521.62, 524.64)
  const lower = eq('low le ll', 1420, 812, 59, t, 533.14, 539.43)
  under(bounds(tight), t, 541.05, 544.63, Y)
  under(bounds(lower), t, 542.06, 544.74, C)
  const g = win(t, 525.99, 535.47, 1.18)
  if (g)
    scope(g, () => {
      for (let j = 0; j < 13; j++) {
        const u = 0.042 + j * 0.025
        line(...p.onLower(u), ...p.at(u), C, 2.7, 0.75 * E(t, 526 + 0.17 * j, 527 + 0.17 * j))
      }
    })
}
function optimum(t) {
  if (t < 555.8) return
  const z = E(t, 558.12, 561.87)
  if (z > 0) {
    const [x, y] = p.onLower(p.u0(0) + z * 0.1)
    dot(x, y, Y, 1 - E(t, 562.96, 563.82))
  }
  const tic = win(t, 561.14, 564.24, 0.51)
  const k = E(t, 566.73, 567.93),
    g = E(t, 568.42, 569.55)
  line(U - 12, V, U + 12, V, R, 5.4, tic + k)
  line(U, V - 13, U, V + 13, R, 5.4, tic + k)
  dash(U, V, Y0, g, R)
  line(U, Y0 - 12, U, Y0 + 13, R, 4.8, g)
  put('tn', U + 24, Y0 + 58, 66, t, 569.41, 572.95)
  // At 587 s the lecturer interrupts his stroke, undoes and redraws it.
  const slip = win(t, 586.34, 589.37, 0.69)
  line(U, V, U + 2, V - 23, R, 4.8, slip)
  const up = E(t, 592.64, 593.97)
  line(U, V, U, mix(V, D, up), R, 5, up)
  dot(U, D, R, E(t, 593.73, 594.39))
  put('ln', 439, 108, 59, t, 594.06, 597.58)
}
function climb(t) {
  const again = win(t, 623.18, 633.55, 0.87) + win(t, 731.16, 741.2, 0.76)
  if (!again) return
  const s = t > 710 ? t - 731.16 : t - 623.18
  scope(again, () => {
    for (let j = 1; j <= 3; j++) {
      const a = 0.42 + (j - 1) * 2.12,
        r = E(s, a, a + 1)
      if (r <= 0) continue
      const [x, y] = p.peak(j),
        [b, w] = p.contact(j + 1)
      scope((j === 1 ? 1 : 0.85) * (1 - 0.65 * E(s, a + 2.18, a + 3.51)), () => p.lower(j, r))
      line(x, y, b, mix(y, w, E(s, a + 1.22, a + 1.84)), R, 4, E(s, a + 1.22, a + 1.84))
      dot(x, w, Y, E(s, a + 1.69, a + 2.08), 7.5)
    }
  })
}
function one(t) {
  const f = E(t, 799.06, 801.45)
  const z = E(t, 792.64, 795.11)
  const g = win(t, 803.08, 810.15, 1.43) + E(t, 813.77, 816.79)
  put('lsub', 960, 161, 104, t, 775.72, 777.74, 1 - E(t, 796.76, 798.72))
  under({ x: 960, y: 161, w: 105, h: 90 }, t, 792.04, 794.06, R)

  const q = row('log sumz joint', 960 + 82 * g, 402, 84)
  item(q[0], t, 780.14, 781.05)
  item(q[1], t, 780.31, 782.18)
  const p = q[2]
  if (!g) item(p, t, 781.08, 783.31)
  else if (g === 1) put('indexed', p.x + 33, p.y - 6, 79)
  else {
    // Open a gap between x and the comma. Keep the original strokes on
    // one baseline and write just the index, leaving the other terms intact.
    const m = book.get('bound10_joint'),
      s = mix(p.s, 79, g),
      k = s / 416
    const x = p.x + 33 * g - ((1595 + 365 * g) * k) / 2,
      y = p.y - 6 * g - ((424 - 81 * g) * k) / 2
    for (const [a, b, dx] of [
      [0, 713, 0],
      [713, 1595, 365 * g]
    ])
      c.drawImage(m.plane, a, 0, b - a, 424, x + (a + dx) * k, y, (b - a) * k, 424 * k)
    put('idxSup', x + 885 * k, y + 71.5 * k, s, g, 0.62, 1)
  }
  put('sum', q[0].x - 146, q[0].y, 73, t, 803.18, 804.86, g)
  const rhs = eq('eq log ez lsq quotient rsq', 960, 675, 71, t, 782.54, 786.94, 1 - z, 1388)
  if (!g) put('x', 960, 660, 109, t, 795.43, 796.57)
  else if (g === 1) eq('xi', 960, 660, 109)
  else {
    const k = 109 / 416
    put('x', 960 - 168 * k * g, mix(660, 660 - 0.09 * 109 + 102.5 * k, g), 109)
    put('idxSup', 960 + 133 * k, 660 - 0.09 * 109 - 50 * k, 109, g, 0.32, 1)
  }
  put('sup', 1024, 624 - 46 * f, 96, t, 795.7, 797.33, 1 - f)
}
function draw(t) {
  per(t, 371.2, 777.3, steps)
  per(t, 377.7, 776.69, axis)
  scope(1 - E(t, 775.28, 776.79), () => {
    curve(t)
    surrogate(t)
    optimum(t)
    climb(t)
    const tail = win(t, 636.8, 644.36, 1.12)
    if (tail) {
      const [x, y] = p.at(1),
        r = E(t, 636.83, 639.31)
      arrow(x, y, x + 107 * r, y - 91.7 * r, G, 5, tail, 15)
    }
    per(t, 739.47, 754.5, () => {
      const k = put('km', 1040, 466, 66, t, 739.87, 742.32)
      under(k, t, 747.58, 750.93, R)
    })
    per(t, 681.25, 689.72, () => eq('sumz joint', 1105, 462, 56, t, 681.87, 684.97))
  })
  if (t > 775.66) one(t)
}
module.exports = { init, draw }
