'use strict'
// Spring 2026 L09. Hand-drawn positions estimated on a 1152-pixel-wide still
// (2331 and 2834 s). The lecturer's third, labelled axis is a separate sketch.
const {
  c,
  W,
  C,
  Y,
  K,
  E,
  mix,
  prep,
  book,
  write,
  disk,
  line,
  stroke,
  label,
  scope
} = require('../../core/stage.cjs')
const red = '#FF6652',
  grey = '#ABBDCA'
const pts = [244, 274, 311, 337, 392, 418, 445, 489, 527, 550].map(x => 551 + 2.3 * (x - 392))
const see = [718, 742, 763, 782, 856, 870, 891, 900, 917, 924].map(x => 1245 + (x - 694) * 2.42)
const labeled = [278, 311, 342, 362, 391, 472, 497, 528, 564, 588].map(x => 551 + 2.3 * (x - 391))
async function initGMM() {
  for (let [i, k] of [C, red].entries())
    if (!book.has('gmmu' + i)) await prep('gmmu' + i, '\\mu^{(' + (i + 1) + ')}', k)
  if (!book.has('gmmq')) await prep('gmmq', '?', W)
}
function bell(x, y, width, height, color, p = 1, w = 6.2, fill = 0.14) {
  if (p < 0.00001) return
  c.beginPath()
  let a = x - 3.02 * width,
    b = a + 6.04 * width * p
  for (let j = 0; j <= 160; j++) {
    let u = mix(a, b, j / 160)
    c.lineTo(u, y - height * Math.exp(-0.5 * ((u - x) / width) ** 2))
  }
  stroke(color, w)
  if (fill)
    scope(fill, () => {
      c.lineTo(b, y)
      c.lineTo(a, y)
      c.closePath()
      c.fillStyle = color
      c.fill()
    })
}
function scatter(x, y, r, k) {
  if (r <= 0) return
  disk(x, y, r + 2.3, K)
  disk(x, y, r, k)
}
function model1d(t, phase = true) {
  let at = (a, d = 1) => (phase ? E(t, a, a + d) : 1)
  let y = 410
  line(120, y, mix(120, 1100, at(2182.55, 1.3)), y, grey, 4)
  label('Model', 136, 129, 53, W, at(2184.01, 1.72), { align: 'left' })
  for (let i of [0, 1]) {
    const x = i ? 761 : 381,
      h = i ? 170 : 271,
      k = i ? red : C
    bell(x, y, i ? 107 : 67, h, k, at(i ? 2193.9 : 2191.22, 2.01))
    const s = i ? 2198.43 : 2202.92
    line(x, y - h - 15, x, y - h + 19, k, 5, at(s, 0.5))
    write('gmmu' + i, x + 44, y - h - 49, 58, t, phase ? s + 0.24 : 0, phase ? s + 2.99 : 1)
  }
  pts.forEach((v, j) =>
    scatter(
      v,
      y,
      11.3 *
        at([2211.32, 2212.87, 2214, 2215.04, 2254.12, 2232.18, 2233.72, 2235.21, 2236.5, 2238.13][j], 0.35),
      W
    )
  )
  write('gmmq', 551, 474, 54, t, phase ? 2255.14 : 0, phase ? 2256.61 : 1)
  label('Observed', 1525, 232, 53, W, at(2267.12, 1.18))
  line(1245, y, mix(1245, 1823, at(2269.28)), y, grey, 4)
  see.forEach((v, i) => {
    const p = at(2270.25 + i * 0.31, 0.9)
    scatter(v, y - 29 * (1 - p), 9 * p, W)
  })
  line(121, 710, mix(121, 1120, at(2285.6, 2.19)), 710, grey, 4)
  labeled.forEach((v, j) =>
    scatter(
      v,
      710,
      12 *
        at([2290, 2291.36, 2292.73, 2293.75, 2296.87, 2298.74, 2299.26, 2299.76, 2300.19, 2300.78][j], 0.35),
      j < 5 ? C : red
    )
  )
}
module.exports = { initGMM, model1d, red, pts, see, labeled, bell, scatter }
