'use strict'
const {
  c,
  W,
  Y,
  C,
  B,
  P,
  G,
  L,
  K,
  T,
  mix,
  E,
  win,
  pulse,
  prep,
  tex,
  book,
  slot,
  scope,
  stroke,
  disk,
  line,
  grad,
  ring,
  write,
  label,
  box,
  arrow
} = require('../../core/stage.cjs')
const { sin, cos, PI, exp } = Math,
  red = '#FF6055'
const rule = [
  ['next', T`\theta^{(t+1)}`, Y],
  ['eq', '=', W],
  ['prev', T`\theta^{(t)}`, Y],
  ['plus', '+', W],
  ['sum', T`\sum_{j\in B}`, W],
  ['lp', T`\big(`, W],
  ['obs', 'y^{(j)}', G],
  ['minus', '-', W],
  ['hyp', T`h_\theta(x^{(j)})`, C],
  ['rp', T`\big)`, W],
  ['point', 'x^{(j)}', P]
]
const items = [
  ['loss', T`-\ell`, Y],
  ['p', T`h_\theta(x)=\frac{1}{1+e^{-\theta^Tx}}`, C],
  ['score', T`y\log h_\theta(x)+(1-y)\log(1-h_\theta(x))`, W],
  ['second', T`=-y\log(1+e^{-\theta^T x})+(1-y)(-\theta^Tx)-(1-y)\log(1+e^{-\theta^T x})`, W],
  ['third', T`=-\log(1+e^{-\theta^Tx})-(1-y)(\theta^Tx)`, W],
  ['one', T`1-h_\theta(x)=\frac{e^{-\theta^Tx}}{1+e^{-\theta^Tx}}`, C],
  ['deriv', T`\frac{e^{-\theta^Tx}}{1+e^{-\theta^Tx}}x-(1-y)x=`, W],
  ['result', T`(y-h_\theta(x))x`, Y],
  ['x', 'x', P],
  ['hyp', T`h_\theta(x)`, C],
  ['theta', T`\theta`, Y],
  ['sigma', T`\sigma^2`, G],
  ['log', T`\log`, Y],
  ['ml', T`L(\theta)`, C],
  ['ll', T`\ell(\theta)`, Y]
]
async function init() {
  await prep(
    'fu',
    rule.map(([id, s]) => '\\class{' + id + '}{' + s + '}').join(''),
    Object.fromEntries(rule.map(([id, _, col]) => [id, col]))
  )
  for (let [k, s, col] of items) await prep('f' + k, s, col)
}
function put(id, x, y, s, t, a, d = 1.6, alpha = 1) {
  write('f' + id, x, y, s, t, a, a + d, alpha)
}
function inkLoop(x, y, rx, ry, a, b, n = 3.4, skew = 0) {
  // Let a rounded stroke clear superscripts without changing its pen clock.
  for (let i = 0; i <= 96; i++) {
    const r = a + ((b - a) * i) / 96,
      u = Math.cos(r),
      v = Math.sin(r)
    const k = (Math.abs(u) ** n + Math.abs(v) ** n) ** (-1 / n)
    c.lineTo(x + rx * u * k, y + ry * v * k + skew * u)
  }
}
function loop(x, y, w, h, t, a, b, n = 0) {
  const f = E(t, a, a + 1.1)
  if (f < 0.001 || t > b) return
  c.beginPath()
  if (n) inkLoop(x, y, w, h, -1.59, -1.59 + 2 * PI * f, n, -2)
  else c.ellipse(x, y, w, h, -0.022, -1.59, -1.59 + 2 * PI * f)
  stroke(red, 4, 1 - E(t, b - 0.63, b))
}
function update(t, y, s, a = 1, start = 2711.5) {
  for (let [i, [k]] of rule.entries()) {
    let id = 'fu:' + k
    write(id, ...slot(id, 960, y, s), s, t, start + i * 0.42, start + i * 0.42 + 1.04, a)
  }
}
function recipe(t, start, descent) {
  const q = E(t, start + 1.8, start + 4.3),
    r = E(t, descent - 1.45, descent + 1.05)
  const x = 960 - 298 * q - 371 * r
  put('ml', x, 447, 115, t, start, 1.7)
  arrow(x + 158, 447, x + 421, 447, W, 5, q)
  put('log', x + 281, 361, 60, t, start + 1.8, 1.2)
  put('ll', x + 576, 447, 115, t, start + 2.2, 1.7)
  // Keep log and the positive log likelihood intact. Make room for the loss
  // when the lecturer names the solver in each pass (notes, eq. 2.4).
  if (r > 0.64) arrow(x + 726, 447, 1185, 447, W, 5, E(r, 0.64, 1))
  label('Gradient descent on', 1456, 452, 52, G, E(t, descent, descent + 0.92))
  put('loss', 1736, 447, 72, t, descent + 0.21, 0.88)
}
function intro(t) {
  const p = E(t, 2694.53, 2696.9)
  put('p', 960, 414 - 191 * E(t, 2694.53, 2695.87), 115 - 24 * p, t, 2682.72, 3, 1 - p)
  label('Logistic regression', 960, 690, 64, Y, win(t, 2685.42, 2696.04, 1.71))
  scope(p, () => recipe(t, 2695.5, 2700.75))
}
function proof(t) {
  let down = E(t, 2715.73, 2719),
    y = 413 - 285 * down,
    s = 93 - 18 * down
  update(t, y, s)
  const spot = k => slot('fu:' + k, 960, y, s)
  const [px, py] = spot('plus'),
    [sx, sy] = spot('sum'),
    [a, b] = spot('obs'),
    [h, v] = spot('hyp'),
    [r, q] = spot('point')
  loop(px, py, 52, 50, t, 2727.2, 2732)
  loop(sx, sy + 58, 66, 31, t, 2733.06, 2746.65, 3.9)
  loop((a + h) * 0.5 + 35, b, 220, 79, t, 2741.2, 2754.3, 6.3)
  loop(r + 3, q, 62, 61, t, 2750.49, 2754.3, 3.37)
  loop(h, v, 126, 66, t, 2771.11, 2777.75, 3.92)
  put('score', 960, 321, 65, t, 2717.02, 4.45)
  loop(960, 321, 515, 65, t, 2739.12, 2755, 4.25)
  put('second', 960, 457, 54, t, 2721.48, 7.22, 1 - E(t, 2788.57, 2789.21))
  put('third', 960, 592, 58, t, 2729.03, 4.56)
  const z = E(t, 2761.57, 2764.35)
  put('one', 960 - 77 * z, 751, 65, t, 2734.61, 4.41, 1 - z)
  put('deriv', 770, 750, 63, t, 2763.8, 3.62)
  put('result', 1345, 750, 68, t, 2767.41, 2.93)
  for (let [i, k] of [321, 457, 592, 750].entries()) {
    const a = 2779.77 + i * 1.55
    line(119, k - 32, 119, k + 37, Y, 7, win(t, a, a + 2.57, 0.53))
  }
}
function recall(t) {
  const q = E(t, 2794.3, 2798.17),
    r = E(t, 2806, 2808.61),
    z = E(t, 2819, 2823)
  scope(1 - z, () => {
    label('Maximum likelihood', 960 - 441 * q, 433, 68, Y)
    arrow(866, 433, 1102, 433, W, 4, E(q, 0.91, 1))
    label('Classification', 1445, 433 - 125 * r, 58, W, q * (1 - E(t, 2798, 2799.3)))
    label('Logistic regression', 1445, 433 - 125 * r, 64, C, E(t, 2798.67, 2800.51))
    label('Softmax', 1445, 560, 60, G, r)
  })
  scope(z, () => {
    // Let the incoming update occupy its own line while the recipe recedes.
    c.translate(0, 182 * E(t, 2833.67, 2835.41))
    recipe(t, 2821.4, 2828.02)
  })
}
function residual(t) {
  let k = E(t, 2847, 2853),
    y = 417 - 209 * k
  update(t, y, 78)
  let [x1] = slot('fu:obs', 960, y, 78),
    [x2] = slot('fu:hyp', 960, y, 78)
  line(x1 - 70, y + 85, x2 + 144, y + 85, Y, 5, win(t, 2840.56, 2851.21, 0.93))
  const p = E(t, 2855.7, 2856.9),
    q = E(t, 2856.92, 2858.22),
    s = E(t, 2858.23, 2859.48),
    z = E(t, 2861.41, 2864)
  scope(k, () => {
    put('x', 353, 555, 106, t, 2854.16, 1.1)
    arrow(447, 555, 686, 555, W, 5, p)
    put('hyp', 877, 555, 88, t, 2856.33, 1.6)
    arrow(1081, 555, 1273, 555, W, 5, q)
    put('result', 1517, 555, 72, t, 2858.06, 1.96, s)
    arrow(961, 795, 961 + 331 * z, 795 - 114 * z, Y, 6, z)
  })
}
function features(t) {
  const enter = E(t, 2876, 2879),
    q = E(t, 2885.19, 2889.8),
    r = E(t, 2898.62, 2903.62),
    k = E(t, 2911, 2915),
    j = E(t, 2928.96, 2932.31)
  label('Newton’s method', 960, 450 - 198 * enter, 75, Y, 1 - q)
  label('Logistic regression', 960, 591 - 161 * q + 251 * r, 61, C, enter * (1 - j))
  label('PyTorch    TensorFlow    JAX', 960, 660, 53, W, win(t, 2893.2, 2899.6, 1.47))
  scope(r * (1 - j), () => {
    put('x', 290, 378, 134, t, 2899.9, 1.75)
    for (let i = 0; i < 4; i++) {
      let col = [P, C, G, Y][i],
        v = 231 + 94 * i
      disk(526, v, 15, col)
      for (let n = 0; n < 24; n++) {
        let count = 4 * n + i,
          g = E(t, 2900.91 + 0.075 * n, 2902.66 + 0.075 * n)
        let x = 746 + 37 * n,
          u = v
        x = mix(x, 665 + ((count * 41) % 32) * 34, k)
        u = mix(v, 285 + 92 * Math.floor(((count * 41) % 96) / 32), k)
        line(526, v, x, u, col, 1.24, 0.32 * g)
        disk(x, u, 8.9, col, g)
      }
    }
    label('Random features', 1177, 552, 52, W, E(t, 2916.1, 2919))
  })
  scope(j, () => {
    c.beginPath()
    for (let i = -50; i <= 50; i++) c.lineTo(960 + 8 * i, 528 - 0.12 * i * i)
    stroke(C, 6)
    disk(960, 528, 14, Y)
    put('theta', 960, 640, 85, t, 2935.03, 1.23)
  })
}
function stability(t) {
  let p = E(t, 2940, 2943),
    q = E(t, 2949.8, 2953.1),
    r = E(t, 2956, 2958),
    z = E(t, 2963.86, 2966.9)
  put('sigma', 960, 434, 117, t, 2939, 1.33, 1 - q)
  scope(q, () => {
    for (let i of [-1, 1]) {
      let a = i < 0 ? 1 : r,
        u = 960 + 428 * i
      scope(a, () => {
        put('theta', u, 432 - 183 * z, 107, t, 2951.31 + (i + 1) * 2.4, 1.39)
        line(
          u - 49,
          504 - 183 * z,
          u + 49,
          504 - 183 * z,
          i === 1 ? G : C,
          5,
          E(t, 2952.71 + (i + 1) * 2.4, 2953.17 + (i + 1) * 2.4)
        )
        arrow(u, 398, u, 519, W, 5, z)
        put('hyp', u, 624, 90, t, 2964.3, 1.84)
      })
    }
    label('Prediction space', 960, 624, 59, G, E(t, 2973.1, 2975.3))
    label('Parameter space', 960, 250, 54, Y, E(t, 2976.14, 2978.1))
  })
}
function draw(t) {
  for (let [a, b, fn] of [
    [2681, 2711.58, intro],
    [2710.56, 2789.71, proof],
    [2788.86, 2835.74, recall],
    [2834.84, 2872.74, residual],
    [2871.74, 2939.58, features],
    [2938.55, 2982.5, stability]
  ]) {
    if (t >= a && t < b) scope(win(t, a, b, 0.96), () => fn(t))
  }
}
module.exports = { init, draw }
