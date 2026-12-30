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
  book,
  slot,
  scope,
  stroke,
  disk,
  line,
  write,
  label,
  box,
  arrow,
  tex
} = require('../../core/stage.cjs')
const { sin, cos, PI } = Math,
  red = '#ff6252'
async function init() {
  for (let [k, s, col] of [
    ['K2', 'k=2', Y],
    ['K3', 'k=3', P],
    ['sum', T`\sum_{j=1}^k\hat p_j=1`, W],
    ['last', T`\hat p_k=1-\sum_{j=1}^{k-1}\hat p_j`, G],
    ['b', T`P(y=1\mid x;\theta)=`, W],
    ['f', T`\frac{e^{\theta_1^T x}}{e^{\theta_1^T x}+e^{\theta_2^T x}}`, C],
    ['divide', T`\div\,e^{\theta_2^T x}`, Y],
    ['d', T`\frac{e^{\theta_1^T x}/e^{\theta_2^T x}}{e^{\theta_1^T x}/e^{\theta_2^T x}+1}`, C],
    ['new', T`\frac{e^{(\theta_1-\theta_2)^T x}}{1+e^{(\theta_1-\theta_2)^T x}}`, G],
    ['set', T`\theta=\theta_1-\theta_2`, Y],
    ['logistic', T`\frac1{1+e^{-\theta^T x}}`, G],
    ['eq', '=', W],
    ['p', T`\hat p_j`, G],
    ['P', T`P(y=j\mid x;\theta)`, W],
    ['soft', T`\frac{\exp(\theta_j^T x)}{\sum_{i=1}^{k}\exp(\theta_i^T x)}`, C],
    ['H', T`\mathrm{CrossEntropy}(p,\hat p)=`, W],
    ['sigma', T`-\sum_j`, W],
    ['label', T`p(x=j)`, Y],
    ['est', T`\log\hat p(x=j)`, G],
    ['li', T`-\log\hat p(x=i)`, G],
    ['Ylabel', T`p(y=j)`, Y],
    ['Yest', T`\log\hat p(y=j)`, G],
    ['cat', T`\theta_1`, Y],
    ['A', 'A', G],
    ['B', 'B', C],
    ['C', 'C', P],
    ['one', '1', Y],
    ['e', T`\epsilon`, Y],
    ['e1', T`1-2\epsilon`, Y],
    ['ptrue', 'p', Y],
    ['phat', T`\hat p`, G],
    ['onehot', '(1,0,0)', Y],
    ['smooth', T`(1-2\epsilon,\epsilon,\epsilon)`, Y],
    ['mix', T`-(1-2\epsilon)\log\hat p_A-\epsilon\log\hat p_B-\epsilon\log\hat p_C`, G]
  ])
    await prep('g' + k, s, col)
}
function put(k, x, y, s, t, a = 0, d = 1.25, z = 1) {
  write('g' + k, x, y, s, t, a, a + d, z)
}
function row(ids, x, y, s, space) {
  let widths = ids.map(k => book.get('g' + k).w * s),
    u = x - (widths.reduce((a, b) => a + b, 0) + (ids.length - 1) * space) / 2
  return widths.map((w, i) => {
    let xx = u + w / 2
    u += w + space
    return [ids[i], xx, y, s]
  })
}
function mark(x, y, rx, ry, t, a, b, col = red) {
  scope(win(t, a, b, 0.42), () => {
    c.beginPath()
    for (let i = 0; i <= 100; i++) {
      let q = ((2 * PI * i) / 100) * E(t, a, a + 0.83)
      c.lineTo(x + (rx + 2 * sin(3 * q)) * cos(q), y + ry * sin(q) - 6 * cos(q))
    }
    stroke(col, 4.6)
  })
}
function initial(t) {
  let a = E(t, 3493, 3495),
    b = E(t, 3506, 3512),
    z = E(t, 3515, 3521),
    v = E(t, 3548, 3558)
  let f = row(['b', 'f'], 960, 427 - 211 * z + 7 * v, 79 - 14 * z, 27)
  scope(z, () => {
    put(...f[0], t, 3515)
    put(...f[1], t, 3516, 2.9)
  })
  scope(1 - z, () => {
    put('K2', 960 - 301 * a * (1 - b), 388 + 255 * E(t, 3515, 3517.29), 119, t, 3486.85, 2.3)
    put('K3', 1261, 388, 119, t, 3495.1, 1.6, 1 - b)
    label('Logistic regression', 659, 564, 54, G, win(t, 3500, 3509, 1.3))
    label('Softmax', 1261, 564, 54, C, win(t, 3496, 3509, 1.3))
  })
  scope(z * (1 - v), () => {
    let A = [270, 732],
      B = [878, 732],
      D = [574, 377]
    const progress = E(t, 3520.1, 3525.5)
    let [u, w] = [0.33 + 0.235 * E(t, 3525, 3531), 0.39 - 0.24 * E(t, 3529, 3535)]
    let xx = A[0] * u + B[0] * w + D[0] * (1 - u - w),
      yy = A[1] * (u + w) + D[1] * (1 - u - w)
    line(...A, ...B, G, 5, progress)
    line(...B, ...D, C, 5, progress)
    line(...D, ...A, P, 5, progress)
    for (let i = 0; i < 3; i++) {
      let col = [G, C, P][i],
        p = [A, B, D][i]
      disk(...p, 10, col, progress)
      line(xx, yy, ...p, col, 3.5, progress)
      box(1043 + [0, u, u + w][i] * 633, 570, 633 * [u, w, 1 - u - w][i], 45, col, progress)
    }
    disk(xx, yy, 13, Y, progress)
    put('sum', 1362, 452, 70, t, 3524.13, 2.74)
    put('last', 1362, 744, 64, t, 3530.25, 4.1)
  })
}
function reduce(t) {
  let rise = E(t, 3558, 3562),
    f = row(['b', 'f'], 960, 223 - 82 * rise, 65, 27)
  let end = E(t, 3606.9, 3618.5)
  for (let item of f) put(...item, t)
  let y = 392,
    r = row(['d', 'eq', 'new'], 960, y, 68, 57)
  scope(1 - E(t, 3606.9, 3612.8), () => {
    for (let i of [-1, 1])
      put('divide', 1516, 141 + i * 48, 50, t, 3562.76 + (i + 1) * 0.28, 1.45, 1 - E(t, 3575, 3579))
    let [, x1, y1] = f[1],
      [, dx, dy] = r[0]
    scope(win(t, 3564.36, 3566.1, 0.38), () =>
      put('f', mix(x1, dx, E(t, 3564.3, 3566.1)), mix(y1, dy, E(t, 3563.2, 3565.1)), 65, t)
    )
    put(...r[0], t, 3565.84, 1.92)
    put(...r[1], t, 3567.4, 0.72)
    put(...r[2], t, 3567.96, 2.65)
    mark(r[2][1], y - 57, 204, 47, t, 3569.93, 3576.2)
    mark(dx + 75, y - 58, 64, 46, t, 3571.02, 3578.1)
    mark(dx + 17, y + 55, 64, 45, t, 3572.2, 3578.1)
    put('set', 960, 598, 71, t, 3580.15, 2.65)
    mark(807, 597, 32, 43, t, 3581.29, 3588.44)
    mark(1041, 597, 139, 65, t, 3582.1, 3588.44)
  })
  let fin = row(['b', 'logistic'], 960, 769 - 163 * end, 67, 37)
  put(...fin[0], t, 3588.29, 2.74)
  put(...fin[1], t, 3591.07, 3.11)
  label('Softmax', 960, 274, 54, C, end)
  label('Logistic regression', 960, 756, 54, G, E(t, 3613.2, 3618.5))
}
function animal(x, y, isCat, a, s = 1) {
  scope(a, () => {
    c.translate(x, y)
    c.scale(s, s)
    let col = isCat ? Y : C
    for (let side of [-1, 1]) {
      c.save()
      c.scale(side, 1)
      if (isCat) {
        c.beginPath()
        c.moveTo(18, -55)
        c.lineTo(80, -107)
        c.lineTo(75, -17)
        c.fillStyle = col
        c.fill()
        c.beginPath()
        c.moveTo(42, -59)
        c.lineTo(70, -87)
        c.lineTo(66, -35)
        c.fillStyle = P
        c.fill()
      } else {
        c.beginPath()
        c.ellipse(72, -4, 32, 75, -0.37, 0, 2 * PI)
        c.fillStyle = '#427db4'
        c.fill()
      }
      c.restore()
    }
    c.beginPath()
    c.ellipse(0, 0, 80, 73, 0, 0, 2 * PI)
    c.fillStyle = col
    c.fill()
    for (let i of [-1, 1]) {
      if (!isCat && i > 0) disk(31, -14, 29, W)
      disk(i * 31, -13, 9, K)
      disk(i * 32 - 2, -15, 3, W)
      if (isCat) for (let j = -1; j < 2; j++) line(41 * i, 24 + j * 8, 104 * i, 26 + j * 20, W, 3)
      c.beginPath()
      c.arc(i * 11, 28, 11, 0, PI)
      stroke(K, 4)
    }
    disk(0, 17, isCat ? 8 : 13, K)
  })
}
function output(t) {
  let a = E(t, 3621, 3629),
    z = E(t, 3718, 3724)
  let eq = row(['p', 'eq', 'P', 'eq', 'soft'], 960, 423 - 256 * a, 69, 28)
  for (let [i, tok] of eq.entries()) put(...tok, t, 3618.16 + i * 0.78, 1.9)
  mark(eq[0][1], eq[0][2], 53, 60, t, 3635.9, 3642.3)
}
function entropy(t, y, s, start, fix = 0) {
  let items = row(['H', 'sigma', 'label', 'est'], 960, y, s, 24)
  for (let [i, tok] of items.entries()) {
    if (i < 2 || !fix) {
      put(...tok, t, start + i * 1.24, 2.26)
      continue
    }
    const [key, x, v, z] = tok,
      changed = i === 2 ? 'Ylabel' : 'Yest'
    if (t >= 4074.88) {
      tex('g' + changed, x, v, z)
      continue
    }
    // The speaker corrects only x to y. Reuse the ink on both sides of
    // the variable, with the half-width adjustment of the new TeX layout.
    const shift = (book.get('g' + key).w - book.get('g' + changed).w) * z * 0.5 * fix
    const left = x + (i === 2 ? -0.875 : -0.163) * z,
      right = x + (i === 2 ? -0.16 : 0.54) * z
    function band(a, b, fn) {
      c.save()
      c.beginPath()
      c.rect(a, 0, b - a, 900)
      c.clip()
      fn()
      c.restore()
    }
    band(0, left + shift, () => tex('g' + key, x + shift, v, z))
    band(right - shift, 1920, () => tex('g' + key, x - shift, v, z))
    band(left, right, () => tex('g' + key, x, v, z, 1 - E(fix, 0, 0.45)))
    band(left + shift, right - shift, () => put(changed, x, v, z, t, 4073.76, 1.12, E(fix, 0.46, 1)))
  }
  return items
}
function likelihood(t) {
  output(t)
  scope(win(t, 3638.45, 3668.3, 2.8), () => {
    let k = E(t, 3652.1, 3655.8) - E(t, 3657.7, 3663.5)
    for (let i of [0, 1]) {
      let x = 699 + i * 522,
        y = 560
      animal(x, y, !i, E(t, 3638.5 + i * 4, 3640.6 + i * 4))
      let a = E(t, 3644 + i * 2, 3646 + i * 2),
        v = i ? 0.25 + 0.42 * k : 0.75 - 0.42 * k
      box(x - 163, 730, 326, 9, W, a)
      box(x - 163, 712, 326 * v, 28, i ? C : Y, a)
    }
    put('cat', 699, 374, 72, t, 3643)
  })
  scope(1 - E(t, 3720.4, 3722.9), () => {
    let r = entropy(t, 473, 57, 3670.4)
    mark(r[2][1], 473, 116, 73, t, 3680.2, 3688.75, G)
    put('onehot', r[2][1], 643, 61, t, 3682.4, 1.8, 1 - E(t, 3699.65, 3703))
    put('li', 960, 740, 76, t, 3703.1, 2.56)
    mark(960, 740, 262, 77, t, 3708.6, 3714.5, Y)
  })
}
function graph(t, x, when, right) {
  const y = 686,
    w = 97
  let dest = right ? E(t, 3842.47, 3845.3) : E(t, 3833.75, 3836.6)
  let u = E(t, when, when + 1.32)
  line(x - 312, y, x - 312 + 624 * u, y, W, 4, u)
  for (let i = 0; i < 3; i++) {
    let a = x - 211 + i * 211,
      p = E(t, when + 4.4 + i * 1.11, when + 5.7 + i * 1.11)
    let h = [163, 93, 43][i] * p
    put('ABC'[i], a, y + 70, 65, t, when + 1.18 + i * 0.64, 0.78)
    scope(p, () => {
      c.beginPath()
      c.moveTo(a - w * 0.5, y)
      c.lineTo(a - w * 0.5, y - h)
      c.lineTo(a + w * 0.5, y - h)
      c.lineTo(a + w * 0.5, y)
      stroke([G, C, P][i], 5)
    })
    if (!right && i === 0) {
      for (let j = 0; j < 16; j++) {
        let z = E(t, 3753.46 + j * 0.23, 3753.9 + j * 0.23)
        let yy = y - 7 - 9.72 * j
        line(a - 60, yy, a - 60 + z * 120, yy - 9, G, 6, z * 0.88)
      }
    }
    let k = i === 0 ? dest : right ? E(t, 3845.81 + (i - 1) * 2.4, 3847.63 + (i - 1) * 2.4) : 0
    if (k) {
      let val = i === 0 ? (right ? 0.76 : 1) : 0.12,
        h = 303 * val * k
      box(a + 57, y - h, 43, h, Y)
      put(
        i ? 'e' : right ? 'e1' : 'one',
        a + 77,
        y - 303 * val - 48,
        57,
        t,
        (right ? 3843 : 3835) + i * 2.58,
        1.43
      )
    }
  }
}
function smooth(t) {
  let shift = E(t, 3834.54, 3839.1),
    k = E(t, 3774.3, 3778.2),
    r = E(t, 3817.1, 3823.3)
  scope(1 - E(k, 0, 0.51) + E(r, 0.5, 1), () => output(t))
  scope(E(k, 0.51, 1) * (1 - E(r, 0, 0.5)), () => {
    animal(616, 178, true, 1, 0.9)
    animal(1094, 178, false, 1, 0.9)
    label('car', 1505, 178, 73, red, win(t, 3809.9, 3817.95, 1.2))
    mark(1505, 178, 97, 68, t, 3812.25, 3817.7)
  })
  graph(t, 960 - 476 * shift, 3734.63, false)
  if (t > 3838) graph(t, 1401, 3838.04, true)
}
function teach(t) {
  const tr = E(t, 3864.32, 3870.32)
  scope(1 - tr, () => smooth(t))
  scope(tr, () => {
    let q = E(t, 3882.2, 3887.05),
      focus = E(t, 3891.73, 3898.57),
      k = E(t, 3903.3, 3908.27)
    let y = 549
    let fade = 1 - E(t, 3948.7, 3951.4)
    scope(fade, () => animal(960, 292, true, 1))
    put('onehot', 562, y, 76, t, 3865, 1.5, fade)
    arrow(786, y, 1044, y, W, 4, q * fade)
    let slide = E(t, 3949, 3953.8)
    put('smooth', mix(1355, 960, slide), mix(y, 409, slide), 72 + 11 * slide, t, 3884.7, 3.1)
    label('regularization', 960, 767, 66, G, win(t, 3867.1, 3885, 1.15) + win(t, 3912, 3922, 1.15))
    scope(win(t, 3890.72, 3911.1, 1.8), () => {
      let radius = 175 - 82 * focus + 63 * k
      c.beginPath()
      c.arc(960, 279, radius, 0, PI * 2)
      stroke(C, 4)
    })
    label('Label smoothing', 960, 767, 66, C, E(t, 3927, 3932) * fade)
  })
}
function questions(t) {
  let a = E(t, 3964, 3971.33),
    b = E(t, 3998.33, 4005.72),
    v = E(t, 4011.15, 4017)
  put('smooth', 960, 409 - 210 * a, 83 - 19 * a, t, 3948.76, 2.75, 1 - E(b, 0, 0.5))
  let r = entropy(t, 444, 59, 3967.2, E(t, 4073.67, 4074.56))
  let [_, x, y] = r[2]
  mark(x, y, 120, 76, t, 3980.1, 4001.4, G)
  put('mix', 960, 720, 67, t, 3984.39, 5.3, 1 - b)
  scope(E(b, 0.5, 1) * (1 - E(v, 0, 0.57)), () => {
    animal(609, 189, true, 1, 0.75)
    animal(970, 189, false, 1, 0.75)
    label('truck', 1271, 189, 56, P, E(t, 4007.5, 4009.22))
    label('car', 1487, 189, 56, P, E(t, 4008.5, 4010.22))
    line(1181, 208, 1569, 164, red, 5, E(t, 4009.1, 4010.92))
  })
  scope(E(v, 0.46, 1), () => output(t))
  put('li', 960, 723, 71, t, 4030.6, 2.7, 1 - E(t, 4059, 4063))
  mark(x, y, 120, 76, t, 4061.14, 4075.78, G)
}
function draw(t) {
  if (t < 3558) initial(t)
  if (t >= 3558 && t < 3621) scope(1 - E(t, 3616.5, 3619.5), () => reduce(t))
  if (t > 3618 && t < 3723) likelihood(t)
  if (t >= 3723 && t < 3864.3) smooth(t)
  if (t >= 3864.3 && t < 3953.8) teach(t)
  if (t >= 3953.8) questions(t)
}
module.exports = { init, draw }
