'use strict'
const {
  Y,
  C,
  G,
  L,
  O,
  W,
  note,
  disk,
  K,
  P,
  M,
  R,
  mix,
  E,
  win,
  c,
  scope,
  at,
  view,
  put,
  eq,
  item,
  render,
  row,
  move,
  line,
  trace,
  ray,
  dot,
  bounds,
  transit,
  frame,
  loop,
  lerp,
  bezier,
  dash,
  circ,
  stroke,
  frac,
  init: load,
  network
} = require('./rep.cjs')
const { object, oval, shape, sample } = require('./art.cjs')
const pairs = require('./pairs.cjs'),
  prev = require('./g.cjs')
const { matrix, prod, formula, tile } = pairs
const { PI, cos, sin } = Math
async function init() {
  await prev.init()
  await load({
    pos: ['\\text{positive pair}', G],
    neg: ['\\text{negative pair}', O],
    rnd: ['\\text{random pair}', O],
    diag: ['B', G],
    othercount: ['B(B-1)', O],
    equals: ['i=j', G],
    neq: ['i\\ne j', O]
  })
}
const group = ['dog', 'cat', null, 'plane']
function question(t) {
  const { u, draw, add, hl, box, circle, span, txt } = view(t)
  const v = u(784.19, 785.51),
    k = E(t, 2343.71, 2346.79)
  const wrong = u(797, 799.54) - u(801, 802.61)
  const move = 1 - E(t, 2403.54, 2404.38)
  const d = matrix(mix(991, 474, k), 485, 0.964)
  if (t < at(784.8)) scope(1 - u(784.03, 784.68), () => prev.ratio(t))
  scope(v * move, () => {
    d.grid()
    d.heads(1, 1)
    d.content(1, { selector: (i, j) => E(v, 0.045 * (4 * i + j), 0.285 + 0.045 * (4 * i + j)) })
    box(d.slot(1, 1), 790, 803, G, 2)
    box(d.slot(3, 1), 792, 803, O, 2)
  })
  if (k)
    scope(move, () => {
      for (let j = 0; j < 2; j++) {
        const y = 204 + 381 * j,
          x = 1114
        const h = E(t, j ? 2358.38 : 2346.79, j ? 2360.17 : 2348.27)
        const f = E(t, j ? 2361.27 : 2348.37, j ? 2363.26 : 2349.98)
        tile('t', 1, x - 115, y, 1.28, h, group)
        if (!j) tile('h', 1, x + 115, y, 1.28, f, group)
        else {
          if (wrong < 0.5) tile('h', 3, x + 115, y, 1.28, f * (1 - 2 * wrong), group)
          else sample('persian', x + 115, y, 166, f * (2 * wrong - 1), { crop: 0.77, cx: 1, cy: 1 })
        }
        const pair = row(j ? 'left ti comma hj right' : 'left ti comma hi right', x, y + 153, 59)
        pair[0].x -= 72
        pair[1].x -= 57
        pair[3].x += 57
        pair[4].x += 72
        render(pair, t, j ? 2359.84 : 2346.99, j ? 2363.28 : 2350.02)
        ray([1332, y + 64], [1444, y + 64], E(t, j ? 2363.32 : 2350.07, j ? 2364.27 : 2351.23), M, 4.4, 16)
        if (!j) put('pos', 1640, y + 64, 52, t, 2351.89, 2355.1)
        else {
          const temp = 1 - E(t, 2367.17, 2368.12)
          put('rnd', 1640, y + 64, 52, t, 2364.32, 2366.13, temp)
          note('negative pairs', 1640, y + 64, 50, O, t, 2368.64, 2372.71)
        }
      }
    })
}
function multi(t) {
  const { u, draw, add, hl, box, circle, span, txt } = view(t)
  const q = u(807, 808.58)
  const flat = E(t, 2426.02, 2429.13)
  const r = u(818, 820.73)
  const left = 1 - u(823, 823.17)
  const x = mix(499, 356, r)
  const y = mix(441, 225, flat)
  const right = mix(1404, 1527, r)
  const morph = E(t, 2428.11, 2429.04)
  const w = 310 - 138 * flat
  if (morph < 1) {
    const shrink = E(t, 2403.58, 2405.1)
    frame(
      {
        x: mix(474, x, shrink),
        y: mix(485, y, shrink),
        w: mix(553, w, shrink),
        h: mix(553, 0.72 * w, shrink)
      },
      t,
      2402.93,
      2429.51,
      C,
      0
    )
    note('image', x, y, 66 - 24 * flat, C, t, 2404.88, 2406.72, 1 - E(morph, 0, 0.43))
    note('text description', right, y, 66 - 19 * flat, L, t, 2410.1, 2415.49, 1 - E(morph, 0, 0.45))
  }
  sample('cat', x, y, 299 - 129 * flat, morph * left)
  draw('hi', x, y + 218 - 79 * flat, 72 - 19 * flat, 810, 810.92, left)
  txt('cat', right, y, 97 - 31 * flat, L, 814.41, 814.97, E(morph, 0.48, 1))
  draw('ti', right, y + 218 - 79 * flat, 72 - 19 * flat, 811, 811.91)
  ray([x + 191, y - 15], [right - 271, y - 15], E(t, 2408.2, 2409.61), C, 5, 17, 1 - u(812, 812.51))
  const base = 1 - u(818, 819.83)
  const wd = u(816, 816.82)
  const ph = u(817, 817.86)
  trace([x + 170, y], [right - 271 + 127 * morph, y], u(812, 812.82), G, 5, base)
  draw('pos', 953, y - 80, 61, 812.11, 813, 1 - u(814, 814.87))
  if (flat) {
    const a = u(814, 814.86),
      b = u(815, 815.84)
    note('airplane', right, 617, 65, L, t, 2428.96, 2430.29)
    put('tj', right, 755, 55, t, 2429.08, 2430.36)
    sample('plane', x, 617, 171, b * left)
    draw('hj', x, 755, 55, 815.14, 815.97, left)
    trace([x + 154, 617], [right - 174, 617], wd, G, 5, base)
    trace([x + 154, y + 14], [right - 174, 607], ph, O, 4.5, base)
    trace([x + 154, 607], [right - 174, y + 14], ph, O, 4.5, base)
  }
  if (r > 0) {
    const a = u(818, 819.51),
      b = u(819.31, 820.72)
    const nodes = [
      [906, 255],
      [1010, 225],
      [956, 650],
      [1059, 610]
    ]
    for (let j of [0, 1]) {
      const Y0 = j ? 617 : y
      const [l, h] = nodes.slice(2 * j, 2 * j + 2)
      ray([x + 151, Y0], [l[0] - 41, l[1]], a, C, 4.3, 15, left)
      ray([right - 163, Y0], [h[0] + 38, h[1]], b, L, 4.3, 15)
      dot(...l, C, 15, a)
      dot(...h, L, 15, b)
      trace(l, h, b, G, 4, b)
      loop(
        t,
        (l[0] + h[0]) / 2,
        (l[1] + h[1]) / 2,
        119,
        73,
        at(821 + j * 0.35),
        at(821.55 + j * 0.36),
        G,
        1,
        -0.23
      )
    }
  }
}
function imbalance(t) {
  const { u, draw, add, hl, box, circle, span, txt } = view(t)
  const d = matrix(539, 501)
  d.grid()
  d.heads(1, 1)
  const diag = u(824, 825.66),
    off = u(826, 827.91)
  const reveal = u(833, 833.8)
  const mine = E(t, 2504.46, 2507.22)
  d.content(1, {
    selector: (i, j) =>
      i === 2 || j === 2
        ? 1
        : i === j
          ? E(diag, i * 0.15, 0.53 + i * 0.15)
          : E(off, (i + j) * 0.12, 0.38 + (i + j) * 0.12)
  })
  if (diag) trace([d.px(0) - 38, d.py(0) - 38], [d.px(3) + 38, d.py(3) + 38], diag, G, 4, 0.51 * (1 - off))
  const x = 1353
  const p = draw('diag', x, 287, 95, 824.1, 825.59, 1 - reveal)
  const n = draw('othercount', x, 622, 85, 826.53, 828, 1 - reveal)
  draw('pos', x, 174, 56, 824.04, 825, 1 - reveal)
  draw('neg', x, 519, 56, 826.04, 827.3, 1 - reveal)
  hl(n, 829, 833, O)
  if (reveal > 0 && mine < 1) {
    const k = u(833.81, 834.57) - E(t, 2504.66, 2507.21)
    sample('cat', 1109, 419, 248, k)
    sample('plane', 1570, 419, 248, k)
    dash(1259, 419, 1413, 419, O, 4.6, k)
    draw('neg', 1350, 654, 68, 833, 834.88, k)
  }
  if (mine) box(d.slot(1, 3), 840.16, 849, O, 4)
}
function ballScene(t, x, y, s, alpha = 1) {
  const { u } = view(t)
  const wind = E(t, 2533.04, 2533.59),
    contact = E(t, 2533.58, 2533.97),
    follow = E(t, 2533.97, 2534.21)
  const r = wind - contact,
    sw = contact - 0.56 * follow
  const h = Math.min(1, Math.max(0, (t - 2533.88) / 0.786))
  const bounce = 4 * Math.min(1, Math.max(0, (t - 2534.666) / 0.37))
  const skin = '#F8B275',
    tan = '#DD8254',
    hair = '#703326',
    blue = '#345DC0'
  // A moving hip, two articulated legs and the same ball through contact.
  scope(alpha, () => {
    c.translate(x, y)
    c.scale(s, s)
    line(-233, 156, 238, 156, G, 4)
    const hip = [-117 - 16 * r - 6 * sw, 40 + 8 * r],
      shoulder = [hip[0] - 6 + 28 * r - 17 * sw, hip[1] - 105]
    const shoe = (pt, tilt, col) => {
      c.save()
      c.translate(...pt)
      c.rotate(tilt)
      shape(col, [-14, 1], [-7, -12], [16, -5], [35, -3, 35, 8], [33, 13], [-14, 13])
      line(-11, 11, 30, 11, W, 3)
      line(9, 1, 15, -4, W, 3)
      c.restore()
    }
    function limb(a, b, col, w) {
      line(...a, ...b, col, w)
      disk(...a, w / 2, col)
      disk(...b, w / 2, col)
    }
    let knee = [-107 + 8 * r, 91],
      ankle = [-135, 142]
    limb(hip, knee, tan, 28)
    limb(knee, ankle, W, 23)
    limb(hip, lerp(hip, knee, 0.58), blue, 39)
    shoe(ankle, 0, blue)
    let arm = [shoulder[0] + 41 + 17 * sw, shoulder[1] + 37 - 22 * r],
      hand = [arm[0] + 39, arm[1] - 23 - 16 * r]
    limb(arm, hand, tan, 15)
    limb(shoulder, arm, blue, 24)
    disk(...hand, 10, skin)
    c.save()
    c.translate(...hip)
    c.rotate(Math.atan2(shoulder[0] - hip[0], hip[1] - shoulder[1]))
    shape(C, [-36, 2], [-33, -96, -32, -121, -2, -120], [34, -121, 34, -108, 38, 2])
    shape(blue, [-37, -24], [37, -24], [38, -12], [-37, -12])
    oval(1, -110, 16, 13, skin)
    c.restore()
    const leg = [hip[0] + 22 - 24 * r + 30 * sw, hip[1] + 45 - 11 * r - 27 * sw]
    const toe = [leg[0] - 6 - 50 * r + 36 * sw + 24 * follow, leg[1] + 51 - 29 * r - 12 * sw - 25 * follow]
    limb(hip, leg, skin, 28)
    limb(leg, toe, W, 21)
    limb(hip, lerp(hip, leg, 0.57), '#244492', 37)
    shoe(toe, -0.29 * contact + 0.73 * r, R)
    arm = [shoulder[0] - 47 + 26 * r - 13 * sw, shoulder[1] + 43 - 13 * sw]
    hand = [arm[0] - 28 + 60 * r - 23 * sw, arm[1] + 23 - 47 * sw]
    limb(arm, hand, skin, 17)
    limb([shoulder[0] - 17, shoulder[1] + 7], arm, blue, 25)
    disk(...hand, 11, skin)
    c.save()
    c.translate(shoulder[0] + 7, shoulder[1] - 51)
    c.rotate(0.21 + 0.17 * r - 0.18 * h)
    oval(1, 0, 52, 50, skin)
    for (let a = 2.55; a < 5.9; a += 0.39) disk(41 * cos(a), 44 * sin(a) - 5, 22, hair)
    oval(-33, 11, 12, 13, skin)
    oval(17, 1, 5.3, 8, K)
    oval(44, 0, 4.7, 7.5, K)
    disk(18, -2, 1.7, W)
    disk(45, -3, 1.5, W)
    oval(5, 14, 8, 4, '#F28264')
    c.beginPath()
    c.arc(33, 17, 10, 0.25, 2.62)
    stroke(hair, 3.2)
    c.restore()
    const b = 18 + 145 * h + 9 * bounce,
      py = 117 - 384 * h * (1 - h) - 5.4 * bounce * (4 - bounce)
    scope(E(t, 2533.02, 2533.47), () => {
      c.translate(b, py)
      c.rotate(4.18 * h + 0.29 * bounce)
      object('ball', 0, 0, 0.73, 1)
    })
  })
}
function hard(t) {
  const { u, draw, add, hl, box, circle, span, txt } = view(t)
  const intro = u(842.85, 843.14)
  const full = u(849, 850.21)
  const m = u(852.78, 853.02)
  const away = u(863.03, 863.42) - u(865, 865.63)
  const eval1 = u(868.34, 870.07)
  const title = u(846.78, 848.31)
  const wordY = mix(536, 698, full),
    wordX = mix(1360, 960, full)
  note('negative pair mining', 1360, 349, 68, O, t, 2507.64, 2514.21, 1 - title)
  note('hard negatives', wordX, wordY, 77, O, t, 2515.03, 2518.96, 1 - u(867.85, 869.3))
  const x = 515,
    y = 348
  if (full > 0) {
    const show = E(full, 0.48, 1) * (1 - E(away, 0, 0.42))
    ballScene(t, x, y, 1.27, full * show)
    txt('soccer', 1386, y + 81, 75, L, 851, 851.77, (1 - m) * show)
    txt('FIFA World Cup', 1386, y + 81, 74, L, 853, 853.83, show)
    draw('QA', 961, y + 76, 84, 854, 855.21, (1 - u(858, 859)) * show)
    const k = u(858.25, 859.28)
    if (k) dash(843, y + 65, 1088, y + 65, O, 5, k * show)
    if (away > 0.54) {
      const v = E(away, 0.54, 1)
      sample('cat', x, 390, 277, v)
      sample('plane', 1386, 390, 277, v)
      dash(708, 390, 1198, 390, M, 4.3, v)
    }
    if (eval1) {
      const a = u(872, 874.9) - 0.38 * u(875, 878.88)
      const center = mix(900, 1121, a)
      const v = u(879.78, 880.93)
      const first = [574, 715],
        mid = [center, 715],
        last = [1267, 715]
      const spanY = 715
      const q = u(876, 878)
      const paired = Math.min(1, u(871, 874.63))
      draw('neg', 574, 804, 47, 869.13, 869.76)
      draw('pos', 1267, 804, 47, 869.56, 870.24)
      line(574, 715, 1267, 715, M, 3.3, eval1)
      dot(...first, O, 13, eval1)
      dot(...last, G, 13, eval1)
      dot(...mid, Y, 14, eval1)
      draw('QA', center, 650, 49, 869.21, 870.09)
    }
  }
}
function draw(t) {
  const { u, span } = view(t)
  if (t < at(807.59)) question(t)
  if (t > 2399 && t < at(823.39)) scope(1 - u(823, 823.39), () => multi(t))
  if (t > at(823) && t < at(849.66)) scope(u(823.13, 823.33) - u(849, 849.43), () => imbalance(t))
  if (t > at(840)) hard(t)
}
module.exports = { init, draw, hard, ballScene }
