// CS229 S26 / supervised learning setup. Source time 3138.683 to 3851.150 s.
// Individual examples and batches remain the same objects throughout the Q&A.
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
  arc,
  prep,
  book,
  slot,
  scope,
  stroke,
  disk,
  line,
  ring,
  brace,
  write,
  label,
  box,
  arrow
} = require('../../core/stage.cjs')
const { createCanvas, Path2D } = require('@napi-rs/canvas')
const { PI, sin, cos } = Math
const it = { weight: 500 },
  right = { align: 'right' }
const red = '#FF5364',
  tan = '#FFAD42',
  cream = '#FFF1CF',
  mint = '#44E7AB'
const sat = x => Math.max(0, Math.min(1, x))
const cls = (k, s) => '\\class{' + k + '}{' + s + '}'
const sets = {}
async function register(id, defs) {
  let latex = '',
    colors = {}
  for (let [k, s, col] of defs) {
    latex += cls(k, s)
    colors[k] = col
  }
  sets[id] = Object.keys(colors)
  await prep('f' + id, latex, colors)
}
async function init() {
  for (let [k, s, col] of [
    ['n', 'n', C],
    ['B', 'B', Y],
    ['size', '|B|', Y],
    ['90', '90', Y],
    ['xt', 'x^{(j)}', C],
    ['yt', 'y^{(j)}', mint],
    ['little', '|B|<n', Y],
    ['subset', T`B\subseteq\{1,\ldots,n\}`, Y],
    ['whole', T`B=\{1,\ldots,n\}`, Y],
    ['time', T`\theta^{(t)}`, C],
    ['next', T`\theta^{(t+1)}`, G],
    ['a', T`\alpha`, Y],
    ['aB', T`\alpha_B`, Y],
    ['aa', T`\frac{1}{|B|}`, Y],
    ['nn', T`\frac{1}{n}`, C],
    ['eq', '=', W],
    ['q', '?', Y],
    ['one', '1', W],
    ['same', '|B|=n', G],
    ['repeat', T`90\times`, Y],
    ['1000', T`1{,}000`, Y],
    ['At', 'A', Y],
    ['Bt', 'B', C],
    ['A1', T`\theta`, C],
    ['p', '+', G],
    ['m', '-', P]
  ])
    await prep('f' + k, s, col)
  const subset = ['sum', T`\sum_{j\in B}`, Y],
    full = ['sum', T`\sum_{j=1}^n`, C]
  const part = (fix = false) => [
    ['l', T`\big(`, W],
    ['model', fix ? T`h_{\theta^{(t)}}` : T`h_\theta`, C],
    ['input', '(x^{(j)})', C],
    ['minus', '-', W],
    ['obs', 'y^{(j)}', mint],
    ['r', T`\big)`, W],
    ['x', 'x^{(j)}', C]
  ]
  await register('mini', [['weight', T`\frac1{|B|}`, Y], subset, ...part()])
  await register('all', [['weight', T`\frac1n`, C], full, ...part()])
  for (let fixed of [false, true])
    await register(fixed ? 'update' : 'draft', [
      ['next', T`\theta^{(t+1)}`, G],
      ['eq', '=', W],
      ['cur', T`\theta^{(t)}`, C],
      ['sign', '-', W],
      ['step', T`\alpha_B`, Y],
      subset,
      ...part(fixed)
    ])
  await register('limit', [
    ['den', T`\frac1{|B|}`, Y],
    ['eq', '=', W],
    ['co', T`\frac1n`, C]
  ])
  for (let [i, name] of ['1', '2', 'i', 'j', 'n', T`\ldots`].entries()) await prep('fcoupon' + i, name, W)
  buildFaces()
}
function put(id, x, y, s, t, a, d = 1.4, opacity = 1) {
  write('f' + id, x, y, s, t, a, a + d, opacity)
}
function metric(id, x, y, s) {
  const m = book.get('f' + id),
    [a, b] = slot('f' + id, x, y, s)
  return { x: a, y: b, w: m.w * s, h: m.h * s }
}
function paint(id, x, y, s, t, start, lag = 0.23, d = 1.32, alpha = 1) {
  for (let [i, key] of sets[id].entries()) {
    const m = metric(id + ':' + key, x, y, s)
    put(id + ':' + key, m.x, m.y, s, t, start + lag * i, d, alpha)
  }
}
function seg(x, y, u, v, col, w, p, opacity = 1) {
  if (p > 0.0001) line(x, y, mix(x, u, p), mix(y, v, p), col, w, opacity)
}
function ray(x, y, u, v, col, w, p, opacity = 1) {
  if (p > 0.0001)
    arrow(
      x,
      y,
      mix(x, u, p),
      mix(y, v, p),
      col,
      w,
      opacity,
      Math.min(22, 0.35 * Math.hypot(u - x, v - y) * p)
    )
}
function path(d, col, width = 0) {
  const p = new Path2D(d)
  if (width) {
    c.lineWidth = width
    c.strokeStyle = col
    c.stroke(p)
  } else {
    c.fillStyle = col
    c.fill(p)
  }
}
function at(x, y, s, fn, r = 0, alpha = 1) {
  if (s < 0.0005) return
  scope(alpha, () => {
    c.translate(x, y)
    c.rotate(r)
    c.scale(s, s)
    fn()
  })
}
function ellipse(x, y, u, v, col, r = 0) {
  c.beginPath()
  c.ellipse(x, y, u, v, r, 0, 2 * PI)
  c.fillStyle = col
  c.fill()
}
function poly(col, ...a) {
  c.beginPath()
  for (let i = 0; i < a.length; i += 2) c.lineTo(a[i], a[i + 1])
  c.closePath()
  c.fillStyle = col
  c.fill()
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
function mark(m, p, alpha = 1, pad = 12) {
  if (p < 0.001) return
  scope(alpha, () => {
    c.beginPath()
    if (m.index) {
      // Keep the chalk circle clear of both stems while the superscript opens.
      const bend = x => Math.sign(x) * Math.pow(Math.abs(x), 0.67)
      for (let i = 0; i <= 96; i++) {
        const a = -1.64 + (6.45 * p * i) / 96,
          dy = (m.h / 2 + pad) * bend(sin(a))
        const x = m.x + (m.w / 2 + pad) * bend(cos(a)) - 0.06 * dy
        i ? c.lineTo(x, m.y + dy) : c.moveTo(x, m.y + dy)
      }
    } else if (m.loop)
      inkLoop(m.x, m.y, m.w / 2 + pad, m.h / 2 + pad + (m.dy || 0), -1.64, -1.64 + 6.45 * p, m.loop, -2)
    else c.ellipse(m.x, m.y, m.w / 2 + pad, m.h / 2 + pad, -0.125, -1.64, -1.64 + 6.45 * p)
    stroke(red, 4.6)
  })
}
// Follow the first act's ginger tabby, blue tabby and dog. Small instances are
// cached, so the ninety copies do not need ninety complete vector renders.
const faces = [],
  chips = []
function animal(x, y, s, t, type = 0, a = 1) {
  const dog = type === 1 || type === 3,
    near = type === 3
  const fur = type === 2 ? '#96BDD9' : type === 1 ? '#DB8640' : tan
  const deep = type === 2 ? '#354D73' : type === 1 ? '#7C4126' : '#CA581C'
  const q = 5 * sin(0.77 * t) * (dog ? -1 : 1),
    blink = 1 - 0.96 * pulse((t + (dog ? 1 : 0)) % 4.74, 1.4, 0.23)
  at(
    x,
    y,
    s,
    () => {
      for (let k of [-1, 1]) {
        if (dog && !near) ellipse(96 * k, -12, 52, 112, deep, -0.32 * k + 0.06 * sin(t * 4))
        else {
          const tip = near ? 120 : 108 + 7 * pulse(t % 4, 0, 0.61)
          poly(near ? deep : fur, k * 101, -12, k * tip, -133, k * 15, -68)
          poly(near ? fur : P, k * 86, -48, k * (tip - 14), -108, k * 45, -66)
        }
      }
      ellipse(0, 0, 111, 96, fur)
      if (!dog)
        for (let j of [-1, 0, 1]) poly(deep, j * 26 - 10, -87, j * 26 + 10, -87, j * 25, -45 + 7 * (j === 0))
      if (dog && !near) ellipse(-43, -19, 47, 55, cream)
      if (near) path('M-91 -25 Q-46 -40 0 4 Q46 -40 91 -25 Q93 45 0 84 Q-93 45 -91 -25', cream)
      for (let j of [-1, 1]) {
        ellipse(j * 44, -12, 24, 31 * blink, W)
        ellipse(j * 42 + q, -12, 15, 23 * blink, K)
        if (blink > 0.5) disk(j * 42 + q + 5, -20, 5, W)
      }
      if (dog) ellipse(0, 64, 18, 24 + 5 * sin(t * 6), P)
      for (let j of [-1, 1]) ellipse(j * 21, 41, 33, 27, cream)
      if (!dog)
        for (let j of [-1, 1])
          for (let k of [-1, 0, 1]) line(j * 62, 42 + 9 * k, j * 157, 42 + k * 27, cream, 4)
      ellipse(0, 27, 17, 11, dog ? K : '#AC3F54')
    },
    0.064 * sin(t * 0.91 + (dog ? 3 : 0)),
    a
  )
}
function buildFaces() {
  // Capture only this act's own vector drawings on the clean setup canvas.
  for (let k = 0; k < 4; k++) {
    c.clearRect(0, 0, 368, 342)
    animal(184, 171, 1, 0, k)
    const img = createCanvas(368, 342)
    img.getContext('2d').putImageData(c.getImageData(0, 0, 368, 342), 0, 0)
    faces[k] = img
  }
  for (let j = 0; j <= 8; j++) {
    c.clearRect(0, 0, 368, 342)
    gpu(112, 76, 0.198, j / 8, 0)
    const img = createCanvas(224, 152)
    img.getContext('2d').putImageData(c.getImageData(0, 0, 224, 152), 0, 0)
    chips[j] = img
  }
  c.clearRect(0, 0, 368, 342)
}
function face(x, y, s, k = 0, angle = 0, a = 1) {
  at(x, y, s, () => c.drawImage(faces[k], -184, -171), angle, a)
}
function draw(t) {
  if (t < 3269.09) pets(t)
  if (t > 3266.07 && t < 3330.81) sampling(t)
  if (t > 3323 && t < 3554.91) formulas(t)
  if (t > 3551.14 && t < 3624.5) schedule(t)
  if (t > 3620.57 && t < 3704.14) coupons(t)
  if (t > 3701.87 && t < 3789.28) modalities(t)
  if (t > 3785.62) hardware(t)
}
module.exports = { init, draw }
// A Great Dane and a kitten in side view share a baseline. The lecturer then
// asks for the dog that looks most like a cat. Return to their faces at that point.
function dane(t) {
  const d = '#6984AC',
    edge = '#385573',
    bg = '#AEC4DB'
  at(755, 657, 1.03, () => {
    // Long hind and fore legs on the far side.
    path(
      'M-175 -233 Q-130 -150 -179 -113 L-212 -93 L-218 -23 Q-192 -21 -188 -4 L-242 -4 L-250 -105 Q-202 -143 -219 -229 Z',
      edge
    )
    path('M94 -211 L137 -197 L144 -117 L135 -24 Q158 -27 167 -4 L111 -4 L112 -122 Z', edge)
    at(
      -247,
      -259,
      1,
      () => {
        path('M16 -22 Q-31 -3 -67 81 Q-96 135 -143 106 C-77 119 -90 58 -56 18 Q-31 -20 16 -22', d)
      },
      0.12 * sin(3.46 * t)
    )
    path(
      'M-259 -273 Q-218 -330 -131 -302 Q-16 -285 68 -319 Q104 -339 124 -414 L202 -413 Q205 -340 190 -259 Q175 -173 132 -172 Q60 -128 -47 -178 Q-141 -215 -170 -178 L-195 -144 L-235 -172 Q-278 -220 -259 -273',
      d
    )
    path('M171 -383 Q204 -372 202 -335 Q198 -198 154 -180 Q130 -213 117 -266 Q151 -289 171 -383', bg)
    path(
      'M-173 -231 Q-162 -199 -193 -166 L-180 -106 L-170 -24 Q-142 -23 -141 -2 L-199 -2 L-210 -89 L-235 -144 L-254 -216 Z',
      d
    )
    path('M50 -230 L103 -223 Q89 -140 85 -101 L84 -23 Q115 -19 114 -2 L55 -2 L51 -107 L33 -158 Z', d)
    path('M49 -104 L62 -21 M-206 -104 L-190 -20', bg, 6)
    at(
      157,
      -402,
      1,
      () => {
        path('M-43 -15 Q-28 -103 57 -72 L81 -44 L155 -32 L150 9 Q143 36 90 35 L58 22 Q15 55 -27 25 Z', d)
        path('M60 -39 Q85 -27 152 -32 L148 19 Q127 46 76 31 Z', edge)
        path('M127 -35 Q159 -45 158 -22 Q159 -2 142 3 Q122 -19 127 -35', K)
        path('M-4 -74 Q-75 -69 -48 21 Q-21 63 4 5 L15 -69 Z', edge)
        ellipse(53, -43, 10, 12, W)
        disk(58, -43, 6, K)
        path('M84 22 Q120 13 127 24', K, 4)
        path('M87 21 Q90 53 106 48 Q117 46 113 19 Z', P)
      },
      0.056 * sin(t * 2)
    )
    line(121, -378, 200, -358, Y, 13)
    disk(185, -335, 12, Y)
  })
  at(1390, 655, 1, () => {
    c.save()
    c.translate(39, -39)
    c.rotate(0.17 * sin(t * 2.8))
    path('M-12 25 C80 38 54 -48 113 -44 Q144 -41 135 -19', tan, 18)
    c.restore()
    path('M-43 0 Q-53 -92 9 -109 Q69 -82 55 0 Z', tan)
    ellipse(-9, -35, 23, 36, cream)
    ellipse(-27, -6, 18, 9, cream)
    ellipse(14, -6, 17, 9, cream)
    animal(-10, -126, 0.45, t, 0)
  })
  label('Great Dane', 755, 762, 44, C, 1, it)
}
function pets(t) {
  const e = (a, b) => E(t, a, b)
  const run = 1 - e(3167.84, 3171.28)
  scope(run, () => {
    const p = e(3144.2, 3148.1),
      small = e(3147.74, 3152.18),
      again = e(3162.64, 3166.58)
    const k = small * (1 - again)
    put('B', 960, 383 - 223 * p, 123 - 43 * p, t, 3138.85, 1.65)
    const w = 864 - 464 * k
    scope(p, () => brace(960, 646, w, 47, W))
    for (let i = 0; i < 4; i++) {
      const cat = i % 2 === 0,
        focus = cat ? 1 : 1 - k
      let u = mix(960, 576 + [0, 2, 1, 3][i] * 256, p) + k * (cat ? 256 : 303)
      let y = 427 - k * (cat ? 0 : 80)
      face(u, y, 0.64 * p, i, 0.045 * sin(t + i), focus)
    }
    put('q', 1092, 389, 107, t, 3140.22, 1.52, 1 - E(p, 0, 0.32))
    put('q', 960, 767, 76, t, 3151.18, 1.59, 1 - again)
  })
  if (t < 3167.3) return
  const copy = win(t, 3168.02, 3209.3, 2.26)
  scope(copy, () => {
    const grow = e(3172, 3178.45),
      split = e(3185.1, 3188.68)
    const x = 960 - 352 * split,
      y = 411 - 47 * split
    const dx = 95 - 27 * split,
      dy = 98 - 22 * split
    const mass = e(3176.04, 3184.17)
    // 15 columns by 6 rows. All copies share one and the same raster.
    for (let k = 89; k >= 0; k--) {
      const i = (k + 37) % 90
      const born = k === 0 ? 1 : E(mass, k / 111, (k + 22) / 111)
      if (!born) continue
      const [u, v] = arc(
        [x, y],
        [x + dx * ((i % 15) - 7), y + dy * (Math.floor(i / 15) - 2.5)],
        grow * born,
        -45
      )
      const scale = mix(1.78, 0.284 - 0.08 * split, grow)
      face(u, v, scale, 0, 0, born)
    }
    const tag = e(3180.47, 3183.74)
    scope(tag, () => brace(x, y + dy * 2.5 + 65, dx * 14 + 72, 36, Y))
    put('90', x, y + dy * 2.5 + 158, 75, t, 3180.91, 1.34)
    const appear = e(3186.33, 3189.56)
    scope(appear, () => {
      put('time', 1271, 390, 67, t, 3186.17, 1.36)
      ray(1372, 386, 1526, 386, W, 4, e(3186.98, 3188.37))
      put('next', 1683, 390, 67, t, 3187.48, 1.38)
      const a = win(t, 3188.1, 3192.6, 1.15) + win(t, 3203.29, 3208.5, 1.41)
      put('repeat', 1489, 547, 67, t, 3188.35, 1.36, a)
      const l = win(t, 3191, 3203.89, 1.79)
      put('a', 1454, 575, 79, t, 3195.73, 1.52, l)
      ray(1534, 575, 1581 + 145 * e(3196.12, 3199.34), 575, Y, 5, e(3195.96, 3198.44), l)
      const k = pulse(t, 3202, 5)
      seg(1554, 474, 1804, 474, G, 5, e(3202, 3204.47), k)
    })
  })
  // Separated classes -> shuffled batches -> select the most confusable pair.
  const near = e(3248.41, 3251.58)
  const separate = e(3210.18, 3215.34)
  const grouping = e(3226.36, 3232.25)
  const toss = e(3236.17, 3241.77)
  scope(win(t, 3207.57, 3253.41, 2.15), () => {
    for (let i = 0; i < 8; i++) {
      const k = i % 4,
        leftClass = i < 4
      const sourceX = leftClass ? 692 : 1228,
        sourceY = 290 + (k >> 1) * 256
      const a = sourceX + ((k % 2) - 0.5) * 273 + (leftClass ? -131 : 131) * separate
      const x = 663 + 198 * (i % 4),
        y = 306 + (i >> 2) * 216
      const j = [0, 4, 3, 7, 1, 5, 2, 6][i],
        u = 608 + 234 * (j % 4),
        v = 306 + (j >> 2) * 216
      const pt = arc([mix(a, x, grouping), mix(sourceY, y, grouping)], [u, v], toss, i % 2 ? 71 : -65)
      const dx = j % 4 < 2 ? -41 : 41
      const move = e(3241.29, 3245.17)
      const kind = leftClass ? (k % 2) * 2 : (k % 2) * 2 + 1
      const key = j === 0 || j === 1
      const cx = mix(pt[0] + dx * move, key ? (j ? 1327 : 592) : pt[0], near)
      const cy = mix(pt[1], 448, near)
      const s = mix(0.71 - 0.17 * grouping, key ? 1.27 : 0.52, near)
      face(cx, cy, s, kind, 0, key ? 1 : 1 - near)
    }
    const r = win(t, 3209.22, 3227.83, 1.82)
    label('cats', 562, 766, 48, Y, r, it)
    label('dogs', 1358, 766, 48, C, r, it)
    scope(grouping * (1 - near), () => brace(960, 666, 1034, 38, Y))
    put('B', 960, 782, 64, t, 3228.77, 1.43, 1 - near)
    put('p', 562, 159, 62, t, 3241.48, 0.98, 1 - near)
    put('m', 774, 159, 62, t, 3243.81, 0.98, 1 - near)
  })
  scope(win(t, 3251.65, 3257.19, 1.37), () => dane(t))
  scope(win(t, 3255.54, 3268.79, 1.82), () => {
    const p = e(3256.33, 3259.64)
    animal(592, 453, 1.24, t, 0)
    animal(1325, 453, 1.24, t, 3)
    label('cat', 592, 732, 48, Y, p, it)
    label('dog', 1325, 732, 48, C, p, it)
    scope(e(3261.71, 3264.91), () => brace(960, 204, 1033, -42, W))
  })
}
// A small axonometric sketch of a GPU package. Tile counts are illustrative,
// with no speed, capacity or hardware model claimed.
function slab(origin, a, b, n, top, left, right) {
  const [x, y] = origin
  const X = x + a,
    Y0 = y + 0.35 * a,
    U = x - b,
    V = y + 0.35 * b,
    H = Y0 + 0.35 * b,
    M = X - b
  poly(left, U, V, M, H, M, H + n, U, V + n)
  poly(right, X, Y0, M, H, M, H + n, X, Y0 + n)
  poly(top, x, y, X, Y0, M, H, U, V)
}
function gpu(x, y, scale, level, lift, opacity = 1) {
  at(
    x,
    y,
    scale,
    () => {
      const coord = (a, b, z = 0) => [a - b, 0.35 * (a + b) - z]
      slab(coord(-270, -230), 540, 460, 36, '#1F455F', '#174062', '#12314D')
      slab(coord(-121, -200, 7), 242, 400, 16, '#162635', '#10212B', '#12354C')
      for (let i = 0; i < 7; i++)
        for (let j = 0; j < 4; j++) {
          const row = i * 4 + j,
            fill = sat(level * 28 - row)
          const color = fill > 0.52 ? Y : fill > 0.02 ? '#BCA035' : '#337598'
          slab(coord(-110 + 56 * j, -192 + 56 * i, 13), 49, 49, 12, color, '#174660', '#1D6182')
        }
      for (let i of [-251, 141])
        for (let j of [-200, 14]) {
          for (let k = 0; k < 4; k++) {
            const a = k * 20 * (1 + lift)
            slab(coord(i, j, a + 6), 110, 185, 15, k === 3 ? mint : C, '#187F7A', '#238994')
          }
        }
    },
    0,
    opacity
  )
}
function sampling(t) {
  const e = (a, b) => E(t, a, b)
  const show = win(t, 3267, 3309.46, 2.13)
  scope(show, () => {
    const toss = e(3289.03, 3293.4),
      expand = e(3296.33, 3301.85)
    const order = [3, 7, 5, 2, 0, 4, 6, 1]
    const kinds = [1, 2, 0, 1, 0, 2, 1, 3]
    const query = win(t, 3267.71, 3278.24, 1.87)
    const replacement = win(t, 3278.21, 3289.06, 1.93)
    for (let i = 0; i < 8; i++) {
      const row = order[i],
        x = 247 + i * 204,
        swapped = 247 + row * 204
      const [a, b] = arc([x, 235], [swapped, 235], toss, (row > i ? 1 : -1) * 128)
      const pick = i === 4 || i === 7
      const [u, v] = arc([a, b], [i === 4 ? 663 : 1257, 574], pick ? expand : 0, -89)
      face(u, v, 0.561 + 0.21 * (pick ? expand : 0), kinds[i], 0, pick ? 1 : 1 - 0.63 * expand)
    }
    scope(query, () => {
      label('random', 635, 668, 51, C, 1, it)
      label('selected', 1284, 668, 51, mint, 1, it)
      put('q', 958, 668, 67, t, 3269.94, 1.24)
      ray(927, 391, 719, 564, C, 4, e(3268.85, 3270.26))
      ray(992, 391, 1200, 564, mint, 4, e(3270.08, 3272.14))
    })
    scope(replacement, () => {
      // The original example stays available when its copy is picked.
      const phase = [3278.22, 3279.39, 3281.91, 3283.27]
      for (let i = 0; i < 4; i++) {
        const j = [2, 5, 2, 1][i],
          p = e(phase[i], phase[i] + 1.43)
        const [x, y] = arc([247 + j * 204, 235], [585 + i * 248, 557], p, 61)
        if (p > 0.002) face(x, y, 0.602, kinds[j], 0, p)
      }
      scope(e(3281.87, 3284.4), () => brace(961, 674, 973, 32, Y))
      label('with replacement', 961, 770, 47, Y, e(3281.49, 3283.69), it)
    })
    label('random order', 960, 636, 49, C, win(t, 3288.83, 3296.58, 1.76), it)
    label('near misses', 960, 783, 46, Y, e(3298.62, 3301.72), it)
  })
  scope(win(t, 3306.7, 3325.04, 2.04), () => {
    gpu(952, 454, 1.12, 0.17 + 0.83 * e(3312.57, 3318.48), 0.81 * win(t, 3311.29, 3322.83, 2.48))
    const p = e(3309.56, 3312.27)
    seg(557, 302, 410, 188, mint, 4, p)
    label('HBM', 324, 166, 53, mint, p, it)
    const q = e(3312.64, 3315.71)
    seg(1013, 519, 1351, 688, Y, 4, q)
    label('GPU', 1442, 728, 49, Y, q, it)
  })
}
function formulas(t) {
  const e = (a, b) => E(t, a, b)
  // The examples selected for the batch form an actual subset of the column.
  scope(1 - e(3352.36, 3356.91), () => {
    const p = e(3324.72, 3329.22)
    const x = 960 - 336 * p
    put('n', x, 316, 115, t, 3324.19, 1.41)
    ray(Math.max(775, x + 84), 321, 1139, 321, W, 5, e(3326.54, 3328.54))
    put('B', 1279, 318, 110, t, 3327.63, 1.77)
    const arrive = e(3326.41, 3330.22)
    const group = win(t, 3335.45, 3343.18, 2.51) + win(t, 3343.62, 3351.84, 2.87)
    for (let i = 0; i < 8; i++) {
      const selected = [1, 3, 6].includes(i)
      const y = 583 - (selected ? 67 : -47) * group + 48 * e(3352.76, 3354.71)
      face(281 + i * 194, y, 0.51, [2, 0, 3, 1, 2, 1, 0, 3][i], 0, arrive * (selected ? 1 : 1 - 0.63 * group))
    }
  })
  // The two means refer to the same prediction residuals. Use the same
  // typographic layout when their terms transfer to the update.
  const intro = e(3353.32, 3356.49),
    slide = e(3381.16, 3384.04)
  const duel = 1 - e(3416.98, 3421.66)
  scope(intro * duel, () => {
    const y = 469 - 267 * slide
    const s = mix(68, 65, slide)
    const x = 506,
      u = 1414
    paint('mini', x, y, s, t, 3353.77, 0.34, 2.1)
    paint('all', u, y, s, t, 3358.52, 0.31, 2.18)
    const focus = win(t, 3357.13, 3361.14, 1.58)
    const weight = metric('mini:weight', x, y, s)
    mark({ ...weight, loop: 3.5, dy: 10 }, e(3356.37, 3358.45), focus)
    const hue = 1 - e(3379.58, 3381.89)
    put('subset', 959, 172, 63, t, 3359.92, 2.51, hue)
    put('little', 959, 759, 70, t, 3362.21, 1.97, hue)
    label('batch', x, y + 167, 42, Y, hue * e(3356.51, 3359.16), it)
    label('full dataset', u, y + 167, 42, C, hue * e(3360.31, 3362.56), it)
  })
  if (t < 3381.3) return
  const shift = e(3418.27, 3425.83)
  const x = 960,
    y = 649 - 385 * shift,
    s = 84 - 6 * shift
  const fixed = e(3399.98, 3402.31)
  const A = 1 - e(3515.48, 3521.44)
  scope(A, () => {
    for (let [i, k] of sets.draft.entries()) {
      const src = metric('draft:' + k, x, y, s),
        dst = metric('update:' + k, x, y, s)
      const a = mix(src.x, dst.x, fixed),
        b = mix(src.y, dst.y, fixed)
      const pos = 3381.79 + i * 0.246
      if (i >= 5) {
        const first = metric('mini:' + k, 506, 202, 65)
        const move = e(3383.67, 3387.73)
        if (k === 'model' && fixed > 0) {
          if (fixed > 0.99999) put('update:model', dst.x, dst.y, s, t, 3399.95, 2.31)
          else {
            // The input bracket moves aside while just the new superscript is inscribed.
            const edge = a - mix(src.w, dst.w, fixed) / 2
            put('draft:model', edge + src.w / 2, src.y, s, t, 3355, 1)
            scope(1, () => {
              c.beginPath()
              c.rect(edge + src.w - 1, src.y - 110, Math.max(0, (dst.w - src.w) * fixed + 3), 220)
              c.clip()
              put('update:model', edge + dst.w / 2, dst.y, s, t, 3399.95, 2.31)
            })
          }
        } else
          put(
            'draft:' + k,
            mix(first.x, a, e(3383.67, 3386.35)),
            mix(first.y, b, move),
            mix(65, s, move),
            t,
            3355,
            1.21,
            E(move, 0.26, 0.64)
          )
      } else put('draft:' + k, a, b, s, t, pos, 1.63)
    }
    const m = k => metric('draft:' + k, x, y, s)
    const f = k => metric('update:' + k, x, y, s)
    const sum = m('sum'),
      l = m('l'),
      r = m('r'),
      pred = m('model')
    mark({ ...sum, loop: 4.6, dy: 7 }, e(3393.35, 3395.01), win(t, 3393.41, 3399.06, 1.22))
    seg(l.x + 8, y + 23, r.x - 9, y + 21, red, 4, e(3397.89, 3399.81), 1 - e(3405.42, 3407.52))
    mark(
      { index: true, x: pred.x + 27 - 4.2 * fixed, y: pred.y + 14, w: 24 + 45 * fixed, h: 48 },
      e(3399.87, 3400.52),
      win(t, 3399.83, 3403.51, 0.68),
      7
    )
    mark(
      { ...f('x'), x: f('x').x + 5, loop: 3.08, dy: 7 },
      e(3404.44, 3406.16),
      win(t, 3404.31, 3409.06, 0.92)
    )
    mark(f('step'), e(3410.63, 3412.41), win(t, 3410.57, 3417.05, 1.11))
  })
  // Reuse alpha_B under the corrected update. All spoken names stay attached
  // to the quantity the optimizers select.
  const adapt = win(t, 3422.43, 3462.15, 2.77)
  scope(adapt, () => {
    const q = e(3433.11, 3439.55),
      undo = e(3450.45, 3456.7)
    const left = 795 - 366 * q * (1 - undo)
    put('aB', left, 573, 95, t, 3422.82, 1.79)
    const v = 1 - q + E(undo, 0.76, 1)
    ray(left + 146, 576, left + 412 + 115 * sin((t - 3424) * 0.67), 576, Y, 5, e(3424.3, 3426.2), v)
    const entry = q * (1 - E(undo, 0.09, 0.78))
    scope(entry, () => {
      const names = ['Adam', 'AdamW', 'AdaGrad']
      for (let j = 0; j < 3; j++) {
        const h = 434 + 140 * j,
          change = e([3440.64, 3442.63, 3444.83][j], [3442.07, 3444.22, 3446.53][j])
        scope(change, () => {
          c.beginPath()
          c.moveTo(left + 113, 572)
          c.bezierCurveTo(759 + undo * 137, 572, 772 + undo * 172, h, 986, h)
          stroke([C, G, L][j], 4.4)
          label(names[j], 1034, h, 55, [C, G, L][j], 1, { ...it, align: 'left' })
        })
      }
      label('John Duchi', 1539, 714, 41, W, e(3446.09, 3448.48), it)
    })
  })
  if (t >= 3461 && t < 3494.36) scope(win(t, 3461.09, 3494.24, 1.88), () => batches(t))
  if (t >= 3491.1) scaleRule(t)
}
function batches(t) {
  const e = (a, b) => E(t, a, b)
  const group = (start, end, kind) => {
    const arrive = e(start, start + 1.63),
      leave = e(end - 1.63, end)
    const q = arrive * (1 - leave)
    scope(q, () => {
      for (let i = 0; i < kind.length; i++) {
        const x = 562 + i * 263 + 195 * (1 - arrive) - 195 * leave
        face(x, 579, 0.711, kind[i])
      }
    })
  }
  group(3461.6, 3474.17, [0, 2, 1, 3])
  group(3472.68, 3478.87, [3, 0, 0, 1])
  group(3477.49, 3483.11, [2, 1, 3, 0])
  group(3481.74, 3493.1, [0, 1, 2, 1])
  brace(960, 708, 1038, 34, Y)
  put('B', 960, 812, 66, t, 3463.09, 1.21)
}
function scaleRule(t) {
  const e = (a, b) => E(t, a, b)
  scope(win(t, 3491.4, 3520.94, 2.43), () => {
    const p = e(3502.27, 3508.6)
    put('aa', 556, 556, 87, t, 3492.15, 2.05, 1 - p)
    ray(716, 555, 1185, 555, W, 4, e(3493.47, 3496.79), 1 - p)
    put('aB', 1357, 555, 112, t, 3494.66, 1.96, 1 - p)
    put('q', 1572, 549, 76, t, 3497.49, 1.78, 1 - p)
    put('whole', 964, 506, 56, t, 3504.08, 2.13, p)
    paint('limit', 966, 712, 83, t, 3506.83, 0.49, 1.49, p)
  })
  scope(win(t, 3518.12, 3554.57, 2.51), () => {
    const p = e(3528.12, 3536.68),
      q = e(3537.43, 3540.95)
    const x = 960 - 335 * q,
      y = 442
    const radius = 264 - 101 * q
    const names = win(t, 3526.41, 3538.87, 1.61)
    label('LayerNorm', 374, 445, 44, C, names, it)
    label('Sandwich Norm', 1541, 445, 44, G, names, it)
    for (let i = 0; i < 8; i++) {
      const a = (i * PI) / 4
      const r = radius * (1 + 0.29 * sin(i * 2.78) * (1 - p))
      ray(x, y, x + r * cos(a), y + r * sin(a), i % 2 ? G : C, 4.5, e(3519.27 + i * 0.29, 3521.67 + i * 0.29))
    }
    disk(x, y, 11, W)
    ring(x, y, radius, W, 2.2, p * 0.7)
    label('isotropic', x, 779, 49, W, win(t, 3534.03, 3544.33, 1.67), it)
    const low = e(3545.43, 3549.13)
    put('a', 1090, 443, 101, t, 3539.08, 1.19)
    ray(1193, 446, 1653 - 305 * low, 446, Y, 5, e(3541.73, 3544.86))
  })
}
// Timing follows the student's question about changing the batch size. A
// cosine-shaped sketch shows the verbal up-and-down description. There are no
// measurements, fitted learning rates or asserted numerical hyperparameters.
function schedule(t) {
  const e = (a, b) => E(t, a, b)
  const ask = win(t, 3552.32, 3575.84, 2.12)
  const enter = e(3571.61, 3574.37),
    depart = e(3619.52, 3622.65)
  const split = win(t, 3578.91, 3594.45, 3.26)
  const startX = 339 - 145 * split,
    span = 1244 - 603 * split,
    base = 651
  const xx = u => startX + span * u
  scope(ask, () => {
    const r = e(3556.27, 3561.41) - 0.75 * e(3563.21, 3569.17)
    put('size', 960, 328, 114, t, 3553.41, 2.04)
    for (let i = 0; i < 10; i++) {
      const amount = sat((4 + 4 * r - i) * 0.99)
      const x = 960 + (i - (3 + 4 * r) / 2) * 119
      if (amount > 0.0001) face(x, 570, 0.348 * amount, [0, 2, 1, 3][i % 4])
    }
    put('q', 1172, 325, 96, t, 3555.12, 1.21)
  })
  scope(enter * (1 - depart), () => {
    ray(startX, base, startX, 151, W, 3.4, 1)
    ray(startX, base, xx(1) + 31, base, W, 3.4, 1)
    const adj = 1 - e(3589.12, 3595.74)
    put('size', startX - 69, 243, 55, t, 3566.23, 1.28, adj)
    label('training', xx(0.5), 742, 41, W, 1, it)
    const x = xx(0.5)
    const osc = u => base - 234 - 130 * cos(PI * 4 * u)
    const p = e(3575.68, 3584.07)
    scope(adj, () => {
      if (p > 0) {
        c.beginPath()
        for (let i = 0; i <= 126; i++) {
          const u = (i * p) / 126
          c.lineTo(xx(u), osc(u))
        }
        stroke(Y, 5.5)
        const a = xx(p),
          b = osc(p)
        scope(1 - e(3585.24, 3587.16), () => {
          c.setLineDash([6, 10])
          line(a, b, a, 558, Y, 3)
          disk(a, b, 10, Y)
        })
      }
      label('cosine scaling', x, 601, 40, Y, e(3576.08, 3578.4), it)
    })
    const first = e(3593.45, 3599.45),
      second = e(3597.91, 3602.17)
    if (first > 0) {
      const fall = u => base - 382 * (1 - 0.89 * u)
      seg(startX, fall(0), xx(1), fall(1), C, 5, first)
      label('linear', xx(0.713), fall(0.713) - 77, 46, C, e(3597.1, 3598.69), it)
      if (second > 0) {
        const exp = u => base - 382 * Math.exp(-3.41 * u)
        c.beginPath()
        for (let i = 0; i <= 120; i++) {
          const u = (i / 120) * second
          c.lineTo(xx(u), exp(u))
        }
        stroke(mint, 5.1)
        label('exponential', xx(0.27), exp(0.27) + 79, 43, mint, e(3598.64, 3600.51), it)
      }
    }
    scope(split, () => {
      // A basin and an exit reproduce the professor's argument only qualitatively.
      const x = 1448,
        a = 523
      const height = u => 461 + 133 * cos(PI * (u + 0.884)) + 58 * u
      const X = u => x + u * 232
      c.beginPath()
      for (let i = 0; i <= 102; i++) {
        const u = -1.62 + i / 34
        c.lineTo(X(u), height(u))
      }
      stroke(C, 5.8)
      const approach = e(3579.86, 3582.47),
        jump = e(3582.79, 3584.7)
      const u = mix(-1.54, -0.84, approach) + 2 * jump
      const yy = height(u) - 21 - 95 * 4 * jump * (1 - jump)
      disk(X(u), yy, 16, Y)
      label('local minimum', X(-0.84), 218, 41, C, e(3580.83, 3582.13), it)
      seg(X(-0.84), 257, X(-0.84), height(-0.84) - 67, C, 3, e(3581.41, 3582.9))
    })
  })
}
const couponsPattern = [0, 1, 2, 5, 3, 4]
function ticket(i, x, y, s, alpha = 1, edge = false, t = 3650) {
  const col = [C, L, mint, P, Y, W][i]
  scope(alpha, () => {
    if (i === 5) put('coupon5', x, y, s * 54, t, 3622.8, 0.94)
    else {
      at(x, y, s, () => {
        c.beginPath()
        c.roundRect(-75, -62, 150, 124, 12)
        stroke(col, 4)
        scope(0.165, () => {
          c.fillStyle = col
          c.fill()
        })
        for (let k of [-1, 1]) {
          disk(74 * k, 0, 11, K)
          c.beginPath()
          c.arc(74 * k, 0, 11, k === 1 ? 0.5 * PI : -0.5 * PI, k === 1 ? 1.5 * PI : 0.5 * PI)
          stroke(col, 3)
        }
        if (edge) line(-53, 48, 53, 48, Y, 3.3)
      })
      put('coupon' + i, x, y, 52 * s, t, 3622.23 + 0.13 * i, 0.95)
    }
  })
}
function coupons(t) {
  const e = (a, b) => E(t, a, b)
  const overall = e(3621.42, 3623.66) * (1 - e(3672.66, 3678.11))
  const one = e(3648.57, 3654.13)
  const y = 294 - 101 * e(3628.46, 3633.08)
  const order = [1, 0, 3, 2, 5, 4]
  scope(overall, () => {
    for (let i = 0; i < 6; i++) {
      const idx = couponsPattern[i]
      const x = 318 + i * 255,
        b = 318 + order[i] * 255
      const [u, v] = arc([x, y], [b, y], one, i % 2 ? -86 : 103)
      ticket(idx, u, v, 1.11, 1 - 0.6 * E(t, 3650.8 + order[i] * 0.96, 3653.5 + order[i] * 0.96), false, t)
    }
    const same = [2, 2, 4, 1, 2, 0]
    const q = win(t, 3624.81, 3649.87, 1.78)
    scope(q, () => {
      for (let i = 0; i < 6; i++) {
        const k = same[i],
          j = couponsPattern.indexOf(k)
        let a = e(3625.03 + i * 1.41, 3627.53 + i * 1.41)
        const [x, y0] = arc([318 + 255 * j, y], [318 + 255 * i, 562], a, i % 2 ? -34 : 47)
        const h = win(t, 3640.51, 3648.83, 1.62)
        if (a > 0.001) ticket(k, x, y0, 1.11, a * (k === 2 ? 1 : 1 - 0.67 * h), k === 2 && h > 0.42)
      }
      label('with replacement', 960, 759, 53, C, e(3643.82, 3646.47), it)
    })
    const draw = e(3650.89, 3658.43)
    if (draw > 0) {
      const hard = e(3668.84, 3672.68)
      for (let i = 0; i < 6; i++) {
        const u = order[i],
          id = couponsPattern[i]
        const a = E(draw, u * 0.105, u * 0.105 + 0.45)
        const x = 318 + 255 * u
        if (a > 0.001) ticket(id, x, mix(y, 562, a), 1.11, a * (id === 2 ? 1 : 1 - 0.7 * hard))
      }
      label('without replacement', 960, 759, 53, mint, win(t, 3651.31, 3667.52, 1.72), it)
    }
  })
  // Swap the repeated token for the exact category named in the lecture.
  const mixData = win(t, 3675.34, 3703.75, 2.54)
  scope(mixData, () => {
    const code = e(3683.49, 3686.48)
    const lanes = e(3687.89, 3693.14)
    scope(lanes, () => brace(960, 718, 1013, 32, Y))
    label('data mixing', 960, 812, 44, Y, lanes, it)
    let palette = [C, mint, L, C, mint, L, C]
    for (let j = 0; j < 7; j++) {
      const startY = 148 + j * 84,
        startX = 470 + 18 * sin(j * 3)
      const col = palette[j]
      const targetY = 148 + 84 * [1, 4, 6, 0, 2, 5, 3][j]
      const y = mix(startY, targetY, lanes)
      if (col === C && code > 0.15) label('code', startX - 60, startY, 39, C, code, { ...it, ...right })
      seg(startX, startY, 707, startY, col, 7, e(3676.04 + j * 0.16, 3678.66 + j * 0.16))
      const a = e(3677.95 + j * 0.18, 3681.35 + j * 0.18)
      scope(a, () => {
        c.beginPath()
        c.moveTo(708, startY)
        c.bezierCurveTo(996, startY, 857, y, 1227, y)
        stroke(col, 5.7)
        line(1227, y, 1491, y, col, 7)
      })
    }
  })
}
// A non-identifiable, paper-cut dancing silhouette. Joints are recomputed for
// each exposure. The adjacent poses in the burst are very close, as described.
function dancer(x, y, s, phase, alpha = 1) {
  const bend = 0.17 + 0.09 * sin(phase),
    arm = 0.51 + 0.29 * cos(phase * 0.87),
    skirt = 1 + 0.14 * cos(phase)
  at(
    x,
    y,
    s,
    () => {
      const cloth = '#EF659F',
        light = '#FF98B9',
        shade = '#9D4989',
        skin = '#F4BD88',
        dark = '#BE784F'
      // Supporting foot, then trailing leg rotated about the hip.
      path('M-14 -15 Q-27 46 -39 88 L-49 165 Q-63 183 -75 199 L-32 199 Q-37 179 -29 172 L-5 94 L16 -6', dark)
      at(
        0,
        0,
        1,
        () => {
          path('M1 -5 Q37 43 73 52 L150 33 L176 21 L180 40 L151 48 L72 75 Q43 74 -18 23 Z', skin)
          path('M142 34 L176 21 L188 30 Q187 41 147 50 Z', shade)
        },
        -0.31 + 0.27 * sin(phase)
      )
      path('M-50 164 Q-77 192 -81 197 Q-75 205 -31 201 L-31 190 L-47 188 Z', light)
      at(
        0,
        -5,
        1,
        () => {
          // The shoulders and both outstretched arms swing with the torso.
          at(
            -14,
            -83,
            1,
            () => {
              path('M9 -3 Q-21 19 -53 12 Q-83 9 -104 -3 L-132 -10 L-115 9 L-101 12 Q-38 46 14 14', dark)
            },
            arm
          )
          at(
            18,
            -77,
            1,
            () => {
              path('M-8 1 Q26 21 56 -12 L93 -56 L92 -92 L104 -70 L109 -53 L76 -2 Q42 47 -10 19', skin)
            },
            -0.5 * arm
          )
          path('M-12 -122 L-19 -80 L14 -77 L9 -122 Z', dark)
          path('M-16 -82 Q-4 -64 16 -84 C43 -56 22 -54 20 -9 L-17 0 Q-21 -53 -30 -70 Z', cloth)
          path('M-11 -71 Q11 -65 25 -53 L18 -9 L1 -6 Z', light)
          ellipse(-8, -126, 33, 38, skin)
          ellipse(-43, -155, 19, 19, '#4E367B')
          path('M20 -144 Q22 -178 -21 -164 Q-67 -154 -31 -100 Q-21 -137 20 -144 Z', '#624197')
          path('M-34 -152 Q-16 -174 4 -158', cloth, 6)
        },
        bend
      )
      at(
        0,
        -1,
        skirt,
        () => {
          path('M-20 -19 Q-42 23 -109 44 Q-50 81 1 60 Q54 77 125 24 Q47 11 18 -25 Z', shade)
          path('M-20 -19 Q-56 13 -112 42 Q-40 61 19 37 Q49 39 125 24 Q50 -4 18 -25 Z', cloth)
          path('M-2 -20 Q-14 2 -43 47 Q8 43 38 21 L14 -22 Z', light)
        },
        0.14 * sin(phase)
      )
    },
    0,
    alpha
  )
}
function modalities(t) {
  const e = (a, b) => E(t, a, b)
  const first = win(t, 3702.08, 3740.04, 2.23),
    second = win(t, 3736.52, 3770.41, 2.21)
  const lift = e(3720.16, 3724.63),
    stack = e(3725.81, 3731.7)
  scope(first, () => {
    const titles = 1 - e(3735.07, 3738.6)
    label('image models', 534, 675, 53, C, titles, it)
    label('language models', 1386, 675, 53, mint, titles, it)
    const q = e(3708.41, 3711.72)
    const r = 1 - lift
    scope(r, () => {
      const p = e(3702.59, 3707.88)
      c.beginPath()
      for (let i = 0; i <= 144; i++) {
        const u = (i * p) / 144
        c.lineTo(254 + u * 560, 409 - 122 * cos(3 * PI * u))
      }
      stroke(C, 5.5)
      put('q', 1386, 409, 105, t, 3709.44, 1.34, 1 - E(lift, 0, 0.37))
      ray(881, 409, 1107, 409, W, 4.5, q)
    })
    // Cross sections deliberately have no layer counts, dimensions or model names.
    const common = [
      [-205, -35],
      [-50, -101],
      [190, -36],
      [43, 33]
    ]
    for (let j = 0; j <= 1; j++) {
      const cc = j ? mint : C
      const x = j ? 1386 : 534
      scope(lift, () => {
        for (let i = 0; i < 4; i++) {
          const ex = (1 - stack) * (j ? (i % 2 === 0 ? 0.36 : 0.15) : -0.15 * i)
          const k = 1 + ex,
            y = 510 - i * 91
          let vertices = common.map(([u, v]) => [x + u * k, y + v].map(Math.round))
          if (i)
            for (let m of [0, 2]) {
              const [u, v] = vertices[m]
              line(u, v, u, v + 47, cc, 3, 0.62)
            }
          const points = vertices.flat()
          poly(j ? '#125B4A' : '#14405F', ...points)
          stroke(cc, 3.8)
          for (let k = 1; k < 4; k++) {
            const [u, v] = vertices[0],
              [a, b] = vertices[1],
              [xx, yy] = vertices[3],
              [p, q] = vertices[2]
            line(mix(u, xx, k / 4), mix(v, yy, k / 4), mix(a, p, k / 4), mix(b, q, k / 4), cc, 2.1, 0.71)
          }
        }
      })
    }
    scope(stack, () => {
      seg(534, 742, 1386, 742, W, 3.5, stack)
      label('Transformer stacks', 960, 809, 43, W, 1, it)
    })
  })
  scope(second, () => {
    const zoom = e(3741.08, 3746.37)
    const text = e(3752.69, 3755.4)
    const pose = 0.82 * t
    const center = 960 - 429 * text
    const live = e(3738.55, 3743.83)
    // A single moving figure becomes a burst strip with adjacent exposure times.
    const sx = mix(1.18, 0.675, zoom) - 0.38 * text
    for (let i = 0; i < 5; i++) {
      const p = i === 2 ? 1 : E(zoom, 0.06 * Math.abs(i - 2), 0.66 + 0.14 * Math.abs(i - 2))
      const x = center + (i - 2) * (334 - 145 * text) * p
      const y = 425 + 13 * cos(pose + i * 0.21)
      const q = -0.29 + i * 0.15
      dancer(x, y, sx, pose + q, E(p, 0.58, 0.96) * live)
    }
    const w = 1319 - 616 * text
    scope(zoom, () => brace(center, 653 - 79 * text, w, 37, C))
    put('1000', center, 789 - 90 * text, 71, t, 3745.47, 1.73)
    label('“the same sentence”', 1397, 420, 54, W, E(text, 0.73, 1), it)
    const transfer = e(3761.85, 3766.41)
    const note = 1 - e(3765.16, 3768.1)
    if (transfer > 0) {
      put('a', 1396, 645, 72, t, 3763.53, 1.49, note)
      seg(1177, 647, 1295, 647, mint, 3, transfer, note)
    }
  })
  scope(win(t, 3767.29, 3788.37, 2.19), () => {
    put('At', 511, 382, 113, t, 3769.4, 1.58)
    put('Bt', 1415, 382, 113, t, 3770.2, 1.58)
    ray(678, 381, 1226, 381, W, 5, e(3768.1, 3771.53))
    put('q', 951, 268, 82, t, 3771.6, 1.38)
    label('images', 511, 633, 51, Y, e(3774.38, 3777.46), it)
    label('text', 1415, 633, 51, C, e(3779.5, 3782.84), it)
  })
}
function hardware(t) {
  const e = (a, b) => E(t, a, b)
  const q = e(3786.32, 3789.9),
    shift = e(3802.26, 3807.58)
  scope(q, () => {
    const x = 960 - 396 * shift,
      y = 433
    const v = 0.26 + 0.52 * e(3790.56, 3796.8) + 0.22 * e(3824.17, 3832.54)
    gpu(x, y, 1.14 - 0.32 * shift, v, 0.21 * (1 - shift))
    put('size', 960, 763, 89, t, 3789.33, 1.63, 1 - shift)
    put('q', 1124, 763, 67, t, 3790.57, 1.51, 1 - shift)
    const capex = win(t, 3811.76, 3829.84, 2.01)
    label('GPU', x, 712, 50, Y, shift, it)
    label('CapEx', 1424, 263, 71, W, capex, it)
    label('gigawatt facilities', 1431, 730, 45, C, win(t, 3818.1, 3828.38, 1.66), it)
    // A bank of processors fills in progressively. It is a diagram, not a count
    // or a measurement of a particular training run.
    const reduce = e(3837.29, 3842.75)
    const units = e(3819.65, 3825.82) * (1 - reduce)
    scope(units, () => {
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 4; j++) {
          const a = e(3819.56 + i * 0.93 + j * 0.34, 3821.62 + i * 0.93 + j * 0.34)
          const level = 0.2 + 0.8 * e(3824 + 0.45 * i + 0.43 * j, 3828.72 + 0.45 * i + 0.43 * j)
          scope(a, () => c.drawImage(chips[Math.round(level * 8)], 1217 + (j - i) * 111, 319 + (i + j) * 44))
        }
    })
    const b = win(t, 3804.17, 3814.3, 2.61)
    scope(b, () => {
      put('B', 1428, 345, 83, t, 3804.47, 1.64)
      const u = e(3806.62, 3810.69)
      for (let i = 0; i < 6; i++) face(1192 + i * 92, 534, 0.255, i % 4, 0, E(u, i * 0.11, i * 0.11 + 0.35))
    })
    label('utilization', 1450, 738, 54, mint, win(t, 3827.78, 3839.79, 2.39), it)
    const use = e(3838.86, 3843.76)
    label('MFU', 1401, 339, 82, Y, use, it)
    label('model FLOPs utilization', 1401, 498, 43, W, e(3842.34, 3845.62), it)
  })
}
