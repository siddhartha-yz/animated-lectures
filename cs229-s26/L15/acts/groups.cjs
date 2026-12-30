'use strict'
const base = require('./attention.cjs')
const {
  c,
  T,
  W,
  Y,
  B,
  C,
  G,
  P,
  O,
  M,
  K,
  R,
  L,
  mix,
  E,
  win,
  scope,
  init: load,
  row,
  render,
  eq,
  put,
  under,
  bounds,
  frame,
  loop,
  line,
  bezier,
  note,
  label,
  quad,
  grid,
  disk,
  keys,
  cols,
  sequence
} = base
const { min, max, floor, PI, cos, sin } = Math
async function init(extra = {}) {
  const z = {
    gt: ['>', W],
    div: [T`\mid`, W],
    two: ['2', W],
    four: ['4', C],
    hundred: ['100', C],
    fifty: ['50', W],
    tau2: [T`\frac{n_h}{2}`, C]
  }
  for (const [j, k] of keys.entries()) {
    const n = j ? 'n_g' : 'n_h'
    for (let a of ['1', 'T']) z[k + a + 'last'] = [k + '_{' + a + ',' + n + '}', cols[j], 0.083]
  }
  await load({ ...z, ...extra })
}
// As drawn in class: a whole sequence sits in each rectangle.
function band(j, id, x, y, t, a = -1, b = 0, s = 1, strokeTime = null) {
  const k = keys[j],
    arr = k + '1' + id + ' dots ' + k + 'T' + id
  quad(x, y, 397 * s, 108 * s, strokeTime ? E(t, ...strokeTime) : E(t, a, b), cols[j])
  return eq(arr, x, y, 56 * s, t, a, b, 1, 359 * s)
}
function linksG(t, f = 1) {
  const Y1 = 226,
    Y2 = 378
  const arc = (x, z, a, b, h = 0) => bezier(x, Y1, z, Y2, E(t, a, b), P, h, f)
  arc(193, 369, 666.29, 667.49)
  arc(429, 588, 667.66, 668.69)
  arc(429, 472, 668.51, 669.42)
  arc(429, 369, 669.25, 670.41)
  arc(660, 369, 670.68, 672.56)
  arc(888, 588, 673.17, 674.24)
  arc(888, 472, 674.64, 676.11)
  arc(888, 369, 676.31, 678.93)
}
function groups(t) {
  band(0, '1', 311, 158, t, 507.22, 512.94)
  band(0, '2', 779, 158, t, 512.99, 517.77)
  put('dots', 1172, 158, 68, t, 519.08, 521.84)
  band(0, 'last', 1571, 158, t, 578.81, 585.07, 1, [520.21, 522.26])
  const n = put('nh', 1571, 51, 50, t, 530.27, 532.46)
  put('one', 311, 42, 46, t, 528.3, 529.58)
  put('two', 779, 42, 46, t, 529.5, 530.49)
  const hints = 1 - E(t, 548.84, 554.59)
  scope(hints, () => {
    for (let i = 0; i < 3; i++) {
      const u = E(t, 537.7 + i * 1.5, 540.6 + i * 1.58)
      scope(i ? 1 : 1 - E(t, 542.21, 544.58), () => quad(480 + i * 475, 435, 396, 95, u, M))
    }
  })
  band(1, '1', 480, 435, t, 544.47, 550.32, 1, [542.76, 544.45])
  put('dots', 920, 435, 69, t, 553.89, 555.66)
  band(1, 'last', 1394, 435, t, 563.25, 571.32, 1, [556.43, 562.59])
  const v = win(t, 649.12, 664.77, 1.73)
  if (v)
    scope(E(v, 0.72, 1), () => {
      band(2, '1', 480, 594, t, 649.21, 653.25)
      put('dots', 920, 594, 69, t, 650.78, 652.82)
      band(2, 'last', 1394, 594, t, 651.44, 655.43)
    })
  const yy = 639 - 52 * E(t, 589.9, 593.21) + 147 * v
  const rel = eq('nh gt ng', 436, yy, 68, t, 585.19, 590.42)
  eq('ng div nh', 436, 729, 68, t, 591.31, 596.88, 1 - E(v, 0, 0.22))
  const f = row('nh eq tau ng', 1198, yy + 68, 87)
  const space = win(t, 626.61, 639.62, 0.82)
  f.forEach((p, i) => {
    p.x += space * [-8, -8, 0, 20][i]
    put(
      p.k,
      p.x,
      p.y,
      p.s,
      t,
      ...[
        [618.83, 620.61],
        [620.6, 621.57],
        [624.18, 625.34],
        [625.61, 626.81]
      ][i]
    )
  })
  loop(t, f[2].x, f[2].y, 41, 58, 627.43, 628.91, P, win(t, 627.43, 638.64, 0.8))
  loop(t, 546, 159, 465, 89, 606.92, 610.49, P, win(t, 606.92, 616, 1.25))
  const n1 = win(t, 610.24, 616.89, 1.22) + win(t, 628.59, 634.05, 1.16) + win(t, 642.32, 649.79, 1.3)
  if (n1) {
    bezier(311, 225, 417, 368, n1, P, 0)
    bezier(779, 225, 540, 368, n1, P, 0)
  }
  const m = win(t, 598.97, 605.28, 1.42)
  if (m) {
    bezier(311, 225, 480, 368, m, P, 0)
    bezier(779, 225, 1394, 368, m, P, -32)
  }
  linksG(t)
}
// Keep one path per query. A positive emphasis weight need not turn an
// entire fan white in the very first frame.
function linkColor(weight) {
  if (weight <= 0) return P
  if (weight >= 1) return W
  const rgb = [1, 3, 5].map(i =>
    Math.round(mix(parseInt(P.slice(i, i + 2), 16), parseInt(W.slice(i, i + 2), 16), weight))
  )
  return 'rgb(' + rgb.join(',') + ')'
}
function example(t, x = 960, y = 168, step = 15.2) {
  const n = 2 + 48 * E(t, 702.57, 705.83)
  const r = E(t, 684.24, 686.19),
    z = E(t, 702.56, 705.51)
  for (let j = 0; j < 2; j++) {
    const u = x + (j - 0.5) * 861
    const ink = win(t, 706.57 + 2.57 * j, 710.03 + 2.57 * j, 0.69)
    const color = linkColor(ink)
    put('KY', u, y + 290, 73, t, 684.24, 686.41)
    put(j ? 'two' : 'one', u + 49, y + 313, 49, t, 684.77, 686.88)
    for (let k = 0; k < 50; k++) {
      const p = E(n, k, k + 1) * r
      if (!p) continue
      const xx = u + (k - (n - 1) / 2) * mix(128, step, E(n, 2, 6))
      const d = mix(17, 5.2, z)
      disk(xx, y, d * p, C)
      const v = p * E(t, 687.41, 689.33)
      line(
        xx,
        y + d + 6,
        mix(xx, u, v),
        y + d + 6 + v * (225 - d),
        color,
        1.8 + 1.5 * (1 - z),
        v * (0.7 + 0.3 * ink)
      )
    }
  }
  const y1 = y + 480
  // Keep both equal signs on the final layout shared with the next scene.
  const heads = row('nh eq hundred', 450, y1, 70)
  const ratio = row('tau eq fifty', 1460, y1, 70)
  const value = (field, key) => {
    const last = field[2],
      p = row(key, last.x, y1, 70)[0]
    p.x += (p.w - last.w) / 2
    return p
  }
  const keep = 1 - E(t, 702.49, 703.02)
  render(heads.slice(0, 2), t, 684.16, 685.29)
  base.item(value(heads, 'four'), t, 684.86, 685.64, keep)
  base.item(heads[2], t, 703.02, 704.51)
  eq('ng eq two', 960, y1, 70, t, 685.49, 687.46)
  render(ratio.slice(0, 2), t, 688, 689.27)
  const two = value(ratio, 'two')
  base.item(two, t, 688.78, 689.66, 1 - E(t, 689.92, 690.39))
  base.item(value(ratio, 'tau2'), t, 690.39, 692.96, 1 - E(t, 698.18, 698.8))
  base.item(two, t, 698.8, 699.57, keep)
  base.item(ratio[2], t, 704.34, 705.86)
}
module.exports = { ...base, init, band, linksG, groups, example, linkColor }
