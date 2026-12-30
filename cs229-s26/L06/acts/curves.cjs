// L06. Projection coordinates x ∈ [0,237], y ∈ [0,176] positive down.
// Read the 9th-degree traces off the three red paths at 656 s. Weighted
// least squares for y(x): 6 iterations with weights 1/(1+(dy/dx)^2).
const P = require('./a-points.json')
const coeff = [
  [
    45.137069, 32.363176, 173.985864, -1681.856678, -4244.158024, 7071.075052, 30061.913993, 5220.901589,
    -52696.651691, -39073.293904
  ],
  [
    76.828416, -434.321875, -3552.864804, 7714.750301, 43058.586832, -60452.748643, -152766.831325,
    196502.911164, 132115.540616, -167704.766514
  ],
  [
    60.902702, -87.783659, -207.658711, 1362.646259, 3817.134503, -7551.907176, -12289.166599, 17035.134885,
    10358.844501, -12458.547278
  ]
]
function evalAt(a, x) {
  return a.reduceRight((v, k) => v * (x / 120 - 1) + k, 0)
}
function fit(data, d) {
  const basis = [],
    a = []
  const dot = (p, q) => data.reduce((v, [x]) => v + evalAt(p, x) * evalAt(q, x), 0)
  for (let i = 0; i <= d; i++) {
    let p = Array.from({ length: i + 1 }, (_, j) => +(i === j))
    for (let l = 0; l < 2; l++)
      for (let k of basis) {
        let v = dot(p, k)
        k.forEach((q, j) => (p[j] -= v * q))
      }
    const norm = Math.sqrt(dot(p, p))
    p = p.map(x => x / norm)
    basis.push(p)
    let v = data.reduce((a, [x, y]) => a + y * evalAt(p, x), 0)
    p.forEach((q, j) => (a[j] = (a[j] || 0) + q * v))
  }
  return x => evalAt(a, x)
}
const q = P.map(p => fit(p, 2)),
  l = P.map(p => fit(p, 1))
const linear = (i, x) => l[i](x),
  quad = (i, x) => q[i](x)
const truth = x => 41 + 0.00745 * (x - 142) ** 2
const high = (i, x) => evalAt(coeff[i], x)
// U plot at 799 s. x fraction of plot, vertical distance measured upwards
// from the axis (in 1/388 plot height units). No data ticks on the source.
function spline(a, u) {
  const z = Math.max(0, Math.min(1, u)) * (a.length - 1),
    i = Math.min(Math.floor(z), a.length - 2)
  const t = z - i,
    v = 1 - t,
    p = a[i],
    q = a[i + 1],
    m = i ? (q - a[i - 1]) / 2 : q - p,
    n = i + 2 < a.length ? (a[i + 2] - p) / 2 : q - p
  return p * v * v * (1 + 2 * t) + q * t * t * (1 + 2 * v) + m * t * v * v - n * t * t * v
}
const test = [
  80, 128, 171, 205, 230, 250, 266, 278, 287, 293, 297, 298, 297, 293, 287, 278, 265, 249, 228, 203, 174
]
const base = [
  80, 130, 175, 210, 237, 258, 275, 289, 300, 310, 320, 327, 332, 336, 339, 342, 344, 345, 347, 348, 348
]
const train = [
  91, 147, 195, 234, 264, 286, 304, 320, 332, 342, 350, 357, 363, 367, 370, 373, 375, 377, 378, 379, 380
]
function uShape(u) {
  const f = a => (388 - spline(a, u)) / 388
  const noise = 34 / 388,
    bias2 = f(base) - noise,
    variance = f(test) - f(base)
  return { noise, bias2, variance, test: f(test), train: f(train) }
}
module.exports = { linear, quad, truth, high, uShape, fit }
