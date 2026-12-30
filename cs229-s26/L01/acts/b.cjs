'use strict'
// L01 • 09:42–19:55. Geometry in this act is in source time.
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
  mix,
  E,
  win,
  pulse,
  arc,
  bez,
  prep,
  scope,
  stroke,
  disk,
  line,
  grad,
  ring,
  node,
  curve,
  brace,
  write,
  label,
  box,
  arrow,
  tex
} = require('../../core/stage.cjs')
const O = '#F25C3B',
  R = '#E84C5C',
  A = '#B0B8C4',
  M = '#DF5296'
async function init() {
  const specs = [
    ['x', 'x', C],
    ['y', 'y', Y],
    ['1', 'x_1', C],
    ['2', 'x_2', G],
    ['x2', 'x\\in\\mathbb{R}^2', C],
    ['in', 'x\\in\\mathbb{R}^d', C],
    ['out', 'y\\in\\mathbb{R}', Y],
    ['test', 'x=800', G],
    ['pred', 'y=?', Y],
    ['n', 'n', W],
    ['pairs', '(x^{(1)},y^{(1)}),\\ldots,(x^{(n)},y^{(n)})', W],
    ['sample', '(x^{(15)},y^{(15)})', G],
    ['times', '20\\times', Y],
    ['unit', '10^3\\;\\mathrm{sq.\\ ft.}', W],
    ['lo', '(x,y)', P],
    ['hi', '(x,y)', Y],
    ['dots', '\\vdots', W],
    ['acc', '\\approx 50\\%', W],
    ['acc2', '\\approx 95\\%', Y],
    ['acc3', '97\\%\\,?', Y],
    ['fifty', '50\\,000', C],
    ['large', '250\\,000', G],
    ['million', '1\\,000\\,000', Y]
  ]
  for (let [id, s, col] of specs) {
    await prep('b' + id, s, col)
  }
  for (let i = 0; i < 9; i++) await prep('btick' + i, String(i), W)
  for (let i = 1; i <= 6; i++) {
    await prep('bfeet' + i, String(i * 500), W)
    await prep('bsize' + i, (i / 2).toFixed(1), W)
  }
}
const note = (s, x, y, z, col, a = 1, opt = {}) => label(s, x, y, z, col, a, { ...opt })
function poly(col, ...xy) {
  c.fillStyle = col
  c.beginPath()
  c.moveTo(xy[0], xy[1])
  for (let i = 2; i < xy.length; i += 2) c.lineTo(xy[i], xy[i + 1])
  c.closePath()
  c.fill()
}
function shape(col, x, y, ...points) {
  c.fillStyle = col
  c.beginPath()
  c.moveTo(x, y)
  for (let p of points)
    p.length === 6 ? c.bezierCurveTo(...p) : p.length === 4 ? c.quadraticCurveTo(...p) : c.lineTo(...p)
  c.fill()
}
function at(x, y, s, body, a = 1, r = 0) {
  if (s <= 0.001) return
  scope(a, () => {
    c.translate(x, y)
    c.scale(s, s)
    c.rotate(r)
    body()
  })
}
function cross(x, y, r, col) {
  line(x - r, y - r, x + r, y + r, col, r * 0.44)
  line(x - r, y + r, x + r, y - r, col, r * 0.44)
}
function dash(x, y, u, v, col, a = 1) {
  scope(a, () => {
    c.setLineDash([12, 11])
    line(x, y, u, v, col, 3)
  })
}
function triangle(x, y, r) {
  poly(B, x - r, y + r * 0.77, x + r, y + r * 0.77, x, y - r)
}
function home(x, y, s, a = 1, lot = 0, town = false) {
  at(
    x,
    y,
    s,
    () => {
      if (lot > 0)
        scope(lot, () => {
          const q = 118 + 54 * lot
          poly(G, -q, 57, 78, 57, q, 104, -78, 104)
          line(-q, 57, -78, 104, W, 2)
          line(-78, 104, q, 104, W, 2)
          line(q, 104, 78, 57, W, 2)
          poly(W, -35, 67, -18, 67, 51, 104, 33, 104)
        })
      const facade = (cx, w, col, roof) => {
        at(cx, 0, w, () => {
          box(-91, -15, 184, 88, C)
          box(38, -77, 19, 49, R)
          box(34, -81, 27, 7, W)
          poly(roof, -107, -10, -53, -64, 56, -64, 108, -10)
          for (let i = 0; i < 4; i++) line(-12, -54 + i * 11, 63 + i * 10, -54 + i * 11, W, 1.4, 0.62)
          line(-100, -9, 104, -9, W, 6)
          poly(col, -81, 72, -81, -23, -29, -76, 23, -22, 23, 72)
          line(-91, -21, -29, -82, W, 7)
          line(-29, -82, 33, -21, W, 7)
          disk(-29, -34, 13, W)
          disk(-29, -34, 9, B)
          box(-48, 7, 38, 63, W)
          box(-43, 12, 28, 58, roof)
          box(-38, 17, 18, 17, Y)
          disk(-21, 47, 2.4, W)
          for (let i of [36, 64]) {
            box(i, 9, 21, 34, W)
            box(i + 3, 12, 15, 28, Y)
            line(i + 3, 26, i + 18, 26, W, 2)
          }
          line(-91, 72, 92, 72, W, 4)
          for (let [x, r] of [
            [-92, 13],
            [-78, 20],
            [-61, 11],
            [65, 11],
            [83, 18],
            [99, 13]
          ])
            disk(x, 72 - r * 0.52, r, G)
        })
      }
      if (town) {
        facade(-89, 0.5, L, B)
        facade(89, 0.5, Y, O)
        facade(0, 0.5, W, R)
      } else facade(0, 1, Y, R)
    },
    a
  )
}
// Coordinates are digitized image positions, *not* rounded observations.
const sales = [
  [156, 324],
  [156, 353],
  [252, 350],
  [260, 298],
  [301, 277],
  [306, 331],
  [317, 298],
  [332, 295],
  [399, 260],
  [399, 269],
  [411, 282],
  [411, 219],
  [477, 160],
  [515, 176],
  [520, 212],
  [525, 210],
  [541, 143],
  [572, 146],
  [601, 96]
]
const spatial = [
  [190, 216],
  [198, 233],
  [208, 229],
  [214, 253],
  [202, 277],
  [237, 303],
  [245, 289],
  [250, 288],
  [263, 307],
  [280, 286],
  [320, 278],
  [329, 294],
  [331, 330],
  [353, 315],
  [398, 300],
  [406, 337],
  [415, 308],
  [435, 344],
  [492, 254]
]
const sx = x => 820 + (920 * (x - 56)) / 578,
  sy = y => 740 - (600 * (418 - y)) / 376
function houseData(t) {
  const enter = E(t, 591.7, 594),
    shrink = E(t, 611.9, 614.4),
    again = E(t, 681, 683.3),
    lot = E(t, 686.7, 689.5),
    lift = E(t, 692.6, 696.6)
  const x = 960 - enter * 562,
    y = 432 + enter * 9 - shrink * 186
  home(x, y, mix(3, 2.26, enter) - shrink * 0.63, 1 - win(t, 639.1, 683.85, 1.5), lot)
  note('House price prediction', x, 748, 54, Y, win(t, 589.45, 593.1, 0.75))
  if (t < 592.2) return
  const xh = win(t, 604, 606.4) + win(t, 626, 628) + win(t, 684.5, 687),
    yh = win(t, 606, 608.5) + win(t, 627.8, 630)
  scope(1 - E(t, 692.55, 694.27), () => {
    let k = E(t, 592.3, 594.3),
      v = E(t, 592.65, 594.8)
    if (k > 0) arrow(820, 740, 820 + 980 * k, 740, xh > 0.5 ? C : W, 3 + 3 * xh, k)
    if (v > 0) arrow(820, 740, 820, 740 - 646 * v, yh > 0.5 ? Y : W, 3 + 3 * yh, v)
    for (let i = 0; i <= 6; i++) {
      let u = 820 + (920 * i) / 6,
        a = 593.6 + i * 0.12
      line(u, 740, u, 749, W, 3, E(t, a, a + 0.4))
      write(i ? 'bfeet' + i : 'btick0', u, 775, 29, t, a, a + 0.52)
    }
    for (let i = 1; i <= 4; i++) {
      let u = 740 - 150 * i,
        a = 593.65 + i * 0.17
      line(810, u, 820, u, W, 3, E(t, a, a + 0.4))
      write('btick' + i, 786, u, 29, t, a, a + 0.52)
    }
    label('Square feet', 1280, 837, 38 + 5 * xh, C, k)
    label('Price', 823, 53, 40 + 5 * yh, Y, v)
    const mark = win(t, 631.2, 637.9, 0.9),
      [fx, fy] = [sx(515), sy(176)]
    dash(fx, fy, fx, 740, C, mark)
    dash(fx, fy, 820, fy, Y, mark)
    ring(fx, fy, 27, G, 4, mark, E(t, 631.1, 632.5))
    write('bsample', 1282, 180, 54, t, 632, 633.9, mark)
    arrow(1434, 193, fx - 26, fy - 17, G, 4, win(t, 633.6, 637.9))
    const pred = win(t, 641.6, 682.2, 1.4),
      u = 820 + (920 * 8) / 30,
      d = (u - 820) / 920
    const y1 = 740 - (((600 * 316) / 376) * (d - 30 / 578)) / (1 - 30 / 578),
      y2 = sy(350 + 36 * d - 341 * d * d)
    const q = E(t, 653.8, 655.3),
      s = E(t, 663.5, 665.2)
    scope(pred, () => {
      line(u, 729, u, 750, G, 6)
      scope(1 - again, () => {
        let k = E(t, 648.3, 651.75)
        if (k) line(sx(86), 740, mix(sx(86), 1740, k), 740 - (k * 316 * 600) / 376, Y, 6)
        let f = E(t, 660.3, 663.65)
        curve(
          [
            [820, sy(350)],
            [820 + 920 / 3, sy(362)],
            [820 + 1840 / 3, sy(350 + 24 - 341 / 3)],
            [1740, sy(45)]
          ],
          P,
          6,
          1,
          f
        )
        dash(u, 740, u, mix(681, y1, E(t, 652, 654.8)), G)
        dash(u, y1, mix(u, 820, q), y1, Y, q)
        dash(u, y1, u, y2, P, s)
        dash(u, y2, mix(u, 820, s), y2, P, s)
        for (let [y, col, r] of [
          [y1, Y, q],
          [y2, P, s]
        ]) {
          disk(u, y, 14 * r, K)
          disk(u, y, 10 * r, col)
          disk(820, y, 7 * r, col)
        }
      })
    })
  })
  for (let i = 0; i < sales.length; i++) {
    const [u, v] = sales[i],
      p = E(t, 594.2 + i * 0.34, 595.08 + i * 0.34)
    if (p > 0 && lift === 0)
      cross(
        sx(u),
        sy(v),
        p * (10 + 6 * pulse(t, 600.6 + 0.125 * i, 1.37)),
        i === 13 && win(t, 631.2, 637.9) > 0.5 ? G : C
      )
  }
  write('bpairs', 397, 480, 49, t, 613.9, 618.35, 1 - E(t, 636.7, 638.3))
  for (let i = 0; i < 2; i++) {
    let a = i ? 623.8 : 621.35,
      h = 1 - E(t, 636.7, 638.5),
      v = 614 + i * 113
    write(i ? 'by' : 'bx', 161, v, 77, t, a, a + 0.7, h)
    label(i ? 'Output' : 'Input', 245, v, 44, i ? Y : C, E(t, a + 0.4, a + 1.14) * h, { align: 'left' })
    note(i ? 'price' : 'square feet', 470, v, 40, W, E(t, 626.1 + i * 1.3, 627 + i * 1.3) * h, {
      align: 'left',
      italic: true
    })
  }
  let test = 1 - E(t, 665.4, 667.4),
    move = E(t, 640, 642.1)
  write('btest', 398, 510 - 191 * move, 85, t, 638.2, 640.4, test)
  arrow(398, 392, 398, 478, W, 4, win(t, 642, 667))
  write('bpred', 398, 550, 88, t, 643.4, 645.3, test)
  label('Linear', 398, 695, 42, Y, win(t, 649.8, 682.8))
  label('Quadratic', 398, 761, 42, P, win(t, 661, 682.8))
  for (let [i, w, start] of [
    [0, 'Training algorithms', 672.45],
    [1, 'Optimizers', 674.3],
    [2, 'Loss functions', 675.65]
  ])
    label(w, 398, 349 + i * 86, 46, [C, G, W][i], win(t, start, 682.2, 0.92))
  if (t > 683) {
    const rename = E(t, 702.35, 703.95),
      provide = E(t, 740.6, 743)
    const q = 1 - rename
    for (let [i, word] of ['Living size', 'Lot size', 'Price'].entries()) {
      const a = [684.6, 686.9, 692.8][i],
        y = 504 + i * 107,
        col = [C, G, Y][i]
      label(word, 382 + 49 * E(t, 691.2, 693.8), y, 46, col, E(t, a, a + 0.85) * q)
      write('b' + ['1', '2', 'y'][i], 175, y, 70, t, 691.3 + i * 0.83, 692.1 + i * 0.83, q)
    }
    const m = win(t, 710, 737, 1.3)
    for (let i = 0; i < 2; i++) {
      let z = i ? 664 : 473,
        col = i ? Y : C
      write(i ? 'bout' : 'bx2', 386, z, 59, t, 703.8 + i * 1.8, 705.5 + i * 1.8)
      label(i ? 'Outputs' : 'Inputs', mix(386, 250, m), z + 77, 40, col, E(t, 707 + i * 1.4, 708.1 + i * 1.4))
      label(i ? 'Labels' : 'Features', 531, z + 77, 40, W, m)
      line(
        440,
        z + 115,
        440 + 189 * E(t, i ? 732 : 722.55, i ? 733.1 : 724.1),
        z + 115,
        col,
        3,
        win(t, i ? 732 : 722.55, i ? 734.7 : 729)
      )
      if (m) line(383, z + 64, 383, z + 93, A, 2, m)
    }
    label('Human', 246, 835, 40, G, E(t, 753, 753.8))
    label('Machine', 517, 835, 40, L, E(t, 754.1, 755.05))
    if (lift) plot3(t, lift)
  }
}
function plot3(t, k) {
  const tx = x => 1220 + 1.64 * (x - 275),
    ty = y => 508 + 1.64 * (y - 324)
  const project = (i, j, l) => [tx(275 - 139 * i + 228 * j), ty(324 + 117 * i + 67 * j - 224 * l)]
  scope(k, () => {
    for (let i = 0; i <= 6; i++) {
      const f = i / 6
      for (let [a, b] of [
        [
          [f, 0, 0],
          [f, 1, 0]
        ],
        [
          [0, f, 0],
          [1, f, 0]
        ],
        [
          [f, 0, 0],
          [f, 0, 1]
        ],
        [
          [0, f, 0],
          [0, f, 1]
        ]
      ])
        line(...project(...a), ...project(...b), A, 1.7, 0.53)
    }
    for (let i = 0; i <= 7; i++) {
      const f = i / 7
      for (let end of [
        [1, 0, f],
        [0, 1, f]
      ])
        line(...project(0, 0, f), ...project(...end), A, 1.7, 0.53)
    }
    for (let [id, end, col, sx, sy] of [
      ['1', [1.36, 0, 0], C, 868, 799],
      ['2', [0, 1.38, 0], G, 1782, 668],
      ['y', [0, 0, 1.16], Y, 1265, 82]
    ]) {
      let hi =
        id === 'y' ? win(t, 728.7, 734.8) + win(t, 743, 746) : win(t, 722.2, 728.9) + win(t, 749.9, 753)
      if (id === 'y' && t >= 756.88) continue
      arrow(...project(0, 0, 0), ...project(...end), col, 6 + 4 * hi, 1, 19)
      write('b' + id, sx, sy, 61, t, 694, 695.7)
    }
    at(1170, 796, 1, () => label('Lot size', 0, 0, 34, G), 1, 0.29)
    at(1530, 746, 1, () => label('Living size', 0, 0, 34, C), 1, -0.69)
    at(936, 451, 1, () => label('Price ($1M)', 0, 0, 36, Y), 1, -Math.PI / 2)
  })
  spatial.forEach(([x, y], i) => {
    let p = E(t, 692.6 + 0.012 * i, 696.3 + 0.012 * i)
    let [u, v] = arc([sx(sales[i][0]), sy(sales[i][1])], [tx(x), ty(y)], p, -40)
    cross(u, v, 10 + 4 * pulse(t, 750.45 + i * 0.08, 1.1), C)
  })
}
// The price axis becomes the continuous response in the comparison.
function compare(t) {
  const split = E(t, 762.9, 765.5),
    fade = 1 - E(t, 791.7, 794),
    x = 960 - 474 * split
  scope(fade, () => {
    if (t >= 758.65) tex('by', x, 360, 115)
    label('Output', x, 478, 53, W, E(t, 759.4, 760.7))
    note('Regression', x, 156, 64, C, E(t, 763.8, 765.1))
    label('Continuous', x, 780, 49, C, E(t, 767.2, 768.65))
    const e = E(t, 767, 768.85)
    if (e) line(x - 291, 666, x - 291 + 582 * e, 666, C, 8)
    for (let i = 0; i <= 8; i++)
      line(
        x - 291 + i * 72.75,
        654,
        x - 291 + i * 72.75,
        678,
        C,
        4,
        E(t, 767.2 + i * 0.135, 767.65 + i * 0.135)
      )
    const val = x - 197 + 334 * E(t, 769.42, 771.92)
    disk(val, 666, 17, Y, E(t, 769.5, 770.1))
    label('Price', val, 597, 47, Y, E(t, 769.45, 770.4))
  })
  const example = E(t, 792.4, 794.4),
    plot = E(t, 804, 808.7)
  const mid = mix(1437, 960, example) - plot * 604
  note(
    'Classification',
    mid,
    156 - 46 * E(t, 804, 805.87),
    mix(64, 58, plot),
    G,
    E(t, 765.2, 766.67) * (1 - E(t, 795.2, 796.55))
  )
  if (t < 793.9) {
    label('Discrete', 1437, 780, 49, G, win(t, 772.2, 794))
    const a = E(t, 775.85, 777.45),
      b = E(t, 781.8, 784.6),
      r = win(t, 787.4, 791.4, 1.1)
    write('by', 1437, 358, 100, t, 765.85, 766.65, 1 - E(t, 775.32, 776.26))
    label('Labels', 1437, 478, 54, W, win(t, 774, 776.31))
    // Separate sideways before lifting the name above the water.
    const side = r * (2 - r)
    at(1437 - 149 * side, 409, 1.09 - 0.21 * r, () => bird(t), a * fade)
    label('Flamingo', 1437 + 158 * side, 654 - 238 * r * r, 52, P, E(t, 777.1, 778.3) * fade)
    arrow(1390, 420, 1456, 420, W, 4, E(r, 0.37, 0.96))
    let e = win(t, 772.65, 777.5)
    for (let i = 0; i < 7; i++) disk(1188 + i * 83, 666, 12, [C, G, Y, P, G, L, B][i], e)
  }
  if (t > 792.4) {
    const a = E(t, 793.8, 795),
      b = E(t, 795.2, 796.55)
    let u = mix(576, 352, plot),
      v = mix(1344, 352, plot),
      z = mix(413, 282, E(t, 804, 805.87)),
      h = mix(413, 589, E(t, 804.44, 806.38))
    home(u, z, mix(1.99, 1.29, E(t, 804, 805.87)), a)
    home(v, h, mix(1.78, 1.39, E(t, 804.44, 806.38)), b, 0, true)
    const test = win(t, 823.2, 831.9)
    scope(a, () => triangle(u - 108, z + mix(253, 162, E(t, 804, 805.87)), 20))
    label('House', u + 26, z + mix(254, 162, E(t, 804, 805.87)), 44, B, a)
    disk(v - 152, h + mix(253, 135, E(t, 804.44, 806.38)), 18, O, b)
    label('Townhouse', v + 24, h + mix(254, 135, E(t, 804.44, 806.38)), 44, O, b)
    brace(960, 715, 888, 40, W, win(t, 800, 804.65))
    write('by', 960, 820, 81, t, 800.4, 801.18, 1 - E(t, 804, 804.95))
    write('bpred', 350, 830, 66, t, 823.35, 824.78, test)
    if (plot) scope(1 - E(t, 840.99, 841.467), () => classPlot(t, plot))
  }
}
// Copies leave their legend markers through the space below each label,
// then enter through the gap between the bottom two vertical-axis ticks.
function toPlot(town, u, v, r) {
  if (r >= 1) return [u, v]
  if (r < 0.25)
    return bez(
      town
        ? [
            [200, 724],
            [227, 815],
            [428, 774],
            [532, 768]
          ]
        : [
            [244, 444],
            [277, 527],
            [451, 470],
            [532, 496]
          ],
      r / 0.25
    )
  if (r < 0.5)
    return bez(
      town
        ? [
            [532, 768],
            [636, 762],
            [606, 660],
            [749, 660]
          ]
        : [
            [532, 496],
            [613, 522],
            [581, 632],
            [749, 632]
          ],
      (r - 0.25) * 4
    )
  let y = town ? 660 : 632
  return bez(
    [
      [749, y],
      [818 + 0.17 * (u - 818), y],
      [u - 19, v + Math.min(70, Math.max(0, (y - v) * 0.16))],
      [u, v]
    ],
    (r - 0.5) * 2
  )
}
function classPlot(t, plot) {
  const tx = x => 791 + 1.8 * (x - 104),
    ty = y => 736 - 1.8 * (403 - y)
  const house = [
    [140, 338],
    [250, 302],
    [296, 288],
    [302, 286],
    [403, 238],
    [403, 188],
    [417, 174],
    [538, 129],
    [588, 152],
    [635, 58]
  ]
  const town = [
    [138, 380],
    [245, 374],
    [313, 367],
    [330, 367],
    [417, 354],
    [487, 363],
    [528, 346],
    [534, 358],
    [555, 354],
    [622, 343]
  ]
  const sep = x => 369 - ((x - 91) * 145) / 571
  scope(E(t, 807.7, 809.8), () => {
    const hi = E(t, 831.3, 832.9),
      lo = E(t, 833.8, 835.36)
    scope(hi * 0.24, () => poly(B, 791, ty(sep(104)), tx(662), ty(sep(662)), tx(662), ty(41), 791, ty(41)))
    scope(lo * 0.24, () => poly(O, 791, ty(sep(104)), tx(662), ty(sep(662)), tx(662), 736, 791, 736))
    const h1 = win(t, 813.8, 815.55),
      h2 = win(t, 815.4, 817.3)
    arrow(791, 736, 1835, 736, C, 3.5 + 2 * h2)
    arrow(791, 736, 791, 61, G, 3.5 + 2 * h1)
    for (let i = 1; i <= 6; i++) {
      let x = tx(135 + 104 * (i - 1))
      line(x, 736, x, 746, C, 3)
      write('bsize' + i, x, 772, 29, t, 808.6 + 0.13 * i, 809.2 + 0.13 * i)
    }
    for (let i = 0; i <= 8; i += 2) {
      let y = ty(390 - 39.4 * i)
      line(781, y, 791, y, G, 3)
      write('btick' + i, 753, y, 29, t, 808.4 + 0.16 * i, 809.1 + 0.16 * i)
    }
    label('Living size', 1207, 838, 38 + 4 * h2, C)
    write('bunit', 1428, 837, 33, t, 809, 810.3)
    at(
      581,
      610,
      1,
      () => {
        label('Lot size', 117, 100, 38 + 4 * h1, G)
        write('bunit', 306, 100, 33, t, 809.5, 810.55)
      },
      1,
      -Math.PI / 2
    )
    for (let i = 0; i < 10; i++) {
      for (let j = 0; j <= 1; j++) {
        let a = 817.2 + j * 2.82 + i * 0.211,
          e = E(t, a, a + 0.83),
          [x, y] = (j ? town : house)[i]
        if (!e) continue
        let [u, v] = toPlot(j, tx(x), ty(y), e)
        if (j) disk(u, v, 14 + 2 * lo, O)
        else triangle(u, v, 15 + 2 * hi)
      }
    }
    const [x, y] = [tx(490), ty(182)]
    scope(E(t, 823.1, 823.97), () => cross(x, y, 17, Y))
    let e = E(t, 827.25, 831.3)
    if (e) line(tx(100), ty(sep(100)), tx(100 + 562 * e), ty(sep(100 + 562 * e)), Y, 5)
    label('House', 1012, 201, 47, B, hi)
    label('Townhouse', 1579, 559, 44, O, lo)
  })
}
function language(t) {
  const p = E(t, 842.6, 844),
    q = E(t, 846.15, 848.9)
  note('Large language models', 960, 442 - 170 * q, 61, W, E(t, 841.25, 842.7) * (1 - E(t, 850, 852)))
  const many = E(t, 851, 853.68),
    x = 960 - 542 * many
  label('Next token', x, 535, 52, Y, q)
  label('Discrete label', x, 643, 42, C, E(t, 849.6, 850.8))
  const u = E(t, 854.58, 855.5),
    v = E(t, 864.34, 865.39),
    s = u * (1 - v)
  write('bfifty', 1271, 396, 61, t, 852.94, 854.23, (1 - s) * (1 - E(t, 870.67, 871.45)))
  write('blarge', 1271, 396, 61, t, 855.47, 856.79, s * (1 - E(t, 863.3, 864.55)))
  const pick = E(t, 865.7, 869.58)
  for (let i = 0; i < 17; i++)
    for (let j = 0; j < 8; j++) {
      let special = i === 6 && j === 4,
        a = E(t, 851.4 + i * 0.068 + j * 0.078, 852.27 + i * 0.068 + j * 0.078),
        h = win(t, 859.8 + i * 0.228, 860.8 + i * 0.228, 0.38)
      if (!a) continue
      let x = 871 + 50 * i + 260 * (1 - E(t, 851.55, 852.85)),
        y = 476 + 43 * j
      box(x - 17, y - 12, 34, 24, special ? Y : [C, G, B, L][(i + j) % 4], 0.8 * a, 4)
      if (h) box(x - 17, y - 12, 34, 24, W, h, 4)
      if (special) {
        let [u, v] = arc([x, y], [418, 420], pick, -135)
        box(u - 17 - 31 * pick, v - 12 - 16 * pick, 34 + 62 * pick, 24 + 32 * pick, Y, a, 6)
      }
    }
  let f = win(t, 859.8, 869.2, 1)
  arrow(798, 606, 645, 606, W, 4, f)
}
function features(t) {
  home(361, 438, 1.72, E(t, 874.4, 877.4), E(t, 884.3, 885.15))
  if (t < 899.22) write('bin', 901, 139, 83, t, 871.12, 873.95)
  let e = E(t, 882, 883.55)
  arrow(1215, 442, 1215 + 208 * e, 442, W, 5, e, 22)
  write('by', 1593, 404, 100, t, 882.45, 883.57)
  label('Price', 1593, 515, 52, Y, E(t, 883, 883.78))
  for (let [i, s] of ['Living size', 'Lot size', 'Floors', 'Condition', 'Zip code'].entries()) {
    let a = [883.63, 884.35, 884.95, 885.64, 886.36][i]
    label(s, 901, 292 + i * 95, 48, [C, G, W, W, W][i], E(t, a, a + 0.87))
  }
  write('bdots', 901, 766, 58, t, 887.54, 888.4)
  let y = 244,
    h = 576 * E(t, 888.22, 890.8)
  if (h > 0)
    for (let d of [-1, 1]) {
      let x = 901 + d * 193
      line(x, y, x, y + h, C, 4)
      line(x, y, x - 24 * d, y, C, 4)
      line(x, y + h, x - 24 * d, y + h, C, 4)
    }
  let a = E(t, 891.6, 893.9)
  line(1511, 577, 1675, 577, Y, 4, pulse(t, 894, 2))
}
// Four original drawings of the species named, in the order the lecturer points.
function bird(t) {
  const f = 2.1 * Math.sin((t - 2) * 1.3)
  line(-13, 29, -14, 147, R, 7)
  disk(-14, 92, 5, R)
  line(-14, 147, 8, 148, O, 6)
  line(8, 28, 45 + f, 94, P, 6)
  disk(45 + f, 94, 5, P)
  line(45 + f, 94, -35, 105, P, 5)
  line(-35, 105, -52, 96, P, 5)
  for (let [x, y, w] of [
    [-11, 150, 92],
    [29, 159, 50],
    [-67, 164, 39]
  ])
    line(x - w * 0.5, y, x + w * 0.5, y, C, 3)
  const neck = [
    [36, 3],
    [133, -22],
    [4 + f, -98],
    [51 + f, -123]
  ]
  curve(neck, P, 22)
  curve(
    [
      [43, 3],
      [140, -22],
      [8 + f, -97],
      [56 + f, -121]
    ],
    W,
    3,
    0.8
  )
  shape(
    P,
    64,
    -20,
    [72, 40, -13, 63, -66, 20],
    [-85, 6, -94, 11, -113, 14],
    [-74, -32, -58, -51, -7, -39],
    [25, -31, 41, -18, 64, -20]
  )
  shape(M, -100, 15, [-56, -34, 4, -35, 30, -9], [-6, 38, -54, 23, -100, 15])
  shape(R, -79, 8, [-49, -30, 3, -29, 28, -18], [-6, 5, -45, -12, -79, 8])
  shape(W, -61, -11, [-42, -37, -3, -36, 14, -26], [-18, -32, -50, -13, -61, -11])
  at(
    55 + f,
    -122,
    1,
    () => {
      disk(0, 0, 19, P)
      shape(W, 7, -11, [34, -12, 49, 4, 45, 39], [33, 24, 24, 15, 8, 10])
      shape(R, 14, -5, [35, -5, 43, 11, 45, 39], [25, 21, 23, 11, 14, 9])
      poly(W, 32, 21, 45, 37, 39, 18)
      disk(4, -2, 6.6, Y)
      disk(5, -2, 3.5, K)
      disk(6, -3, 1, W)
    },
    1,
    f * 0.022
  )
}
function cock(t) {
  for (let x of [-22, 19]) {
    line(x, 61, x + 2, 134, Y, 8)
    line(x + 2, 134, x + 27, 135, Y, 6)
    line(x + 2, 134, x - 8, 142, Y, 4)
  }
  for (let i = 0; i < 3; i++) {
    at(
      -34,
      -3,
      1,
      () => shape([G, B, L][i], 16, 19, [-15, -100, -120, -161, -123, -5], [-83, -80, -81, -10, 16, 19]),
      1,
      -0.42 * i + 0.04 * Math.sin(t * 1.9)
    )
  }
  shape(
    O,
    -98,
    -27,
    [-72, -5, -7, 15, 34, -67],
    [44, -71, 72, -67, 82, -23],
    [102, 44, 39, 126, -30, 86],
    [-71, 63, -76, 6, -98, -27]
  )
  shape(
    R,
    55,
    -59,
    [35, -91, 57, -155, 70, -110],
    [84, -150, 94, -126, 91, -110],
    [118, -138, 117, -93, 84, -79]
  )
  shape(
    Y,
    6,
    -25,
    [47, -42, 11, -93, 65, -97],
    [112, -103, 82, -61, 95, -17],
    [80, -25, 63, -10, 62, 12],
    [57, -1, 37, -18, 6, -25]
  )
  poly(Y, 92, -80, 127, -62, 87, -58)
  disk(92, -48, 13, R)
  disk(72, -75, 10, W)
  disk(75, -75, 5, K)
  shape(R, -83, 4, [-60, 8, 0, -19, 34, 16], [38, 66, -57, 76, -83, 4])
  for (let j = 0; j < 3; j++)
    curve(
      [
        [-51 + 17 * j, 21],
        [-44 + 17 * j, 31],
        [-40 + 17 * j, 33],
        [-32 + 17 * j, 30]
      ],
      Y,
      4
    )
}
function quail(t) {
  for (let x of [-29, 23]) {
    line(x, 76, x - 5, 135, O, 7)
    line(x - 5, 135, x + 18, 136, O, 5)
  }
  poly(A, -145, 7, -119, 46, -51, 47)
  shape(
    Y,
    -133,
    36,
    [-85, -45, -24, -25, 30, -57],
    [72, -92, 113, -52, 100, -4],
    [87, 125, -15, 147, -91, 70]
  )
  shape(O, -129, 40, [-87, -33, 2, -20, 29, 26], [-3, 81, -78, 80, -129, 40])
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 4 - i; j++)
      line(-79 + i * 12 + 25 * j, 18 + 15 * i, -69 + i * 12 + 25 * j, 10 + 15 * i, Y, 4)
  at(
    64,
    -58,
    1,
    () => {
      curve(
        [
          [5, -35],
          [-3, -86],
          [34, -96],
          [41, -73]
        ],
        C,
        8
      )
      shape(B, 39, -84, [65, -85, 61, -52, 48, -52], [34, -51, 29, -70, 39, -84])
      disk(0, 0, 49, A)
      shape(K, 6, -37, [-31, 21, -15, 54, 16, 77], [54, 48, 57, 8, 40, -18])
      curve(
        [
          [-10, -28],
          [-48, 26],
          [-9, 63],
          [11, 77]
        ],
        W,
        8
      )
      poly(O, 38, -1, 73, 16, 37, 20)
      disk(23, -5, 7, W)
      disk(24, -5, 4, K)
    },
    1,
    0.08 * Math.sin(t * 2)
  )
}
function cat(t) {
  curve(
    [
      [29, 109],
      [162, 123],
      [163, -13],
      [124, -21]
    ],
    A,
    22
  )
  shape(A, -104, 118, [-99, 0, -126, -43, -34, -29], [53, -14, 106, 27, 69, 141], [-83, 141])
  shape(W, -76, 119, [-79, 73, -102, -36, -47, -17], [-11, -10, -45, 85, -31, 119], [-70, 140])
  for (let j = 0; j < 2; j++) box(-105 + j * 48, 118, 44, 23, W, 11)
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) disk(-17 + i * 34 + (j % 2) * 12, j * 30 + 28, 6, K)
  at(
    -60,
    -42,
    1,
    () => {
      poly(A, -72, -4, -77, -103, -12, -55, 11, -55, 76, -103, 66, 4)
      for (let d of [-1, 1]) poly(P, 69 * d, -83, 39 * d, -55, 61 * d, -32)
      shape(A, -73, -21, [-42, -83, 37, -79, 68, -26], [72, 21, 25, 56, -1, 55], [-35, 52, -69, 27, -73, -21])
      for (let i = -1; i <= 1; i++) poly(K, 18 * i - 6, -58, 18 * i + 6, -58, 14 * i, -27)
      for (let d of [-1, 1]) {
        at(
          d * 28,
          -5,
          1,
          () => {
            shape(Y, -20, 0, [-4, -24, 11, -12, 20, 0], [4, 17, -11, 13, -20, 0])
            disk(0, 0, 7, K)
            disk(2, -2, 2, W)
          },
          1,
          -0.22 * d
        )
        disk(d * 11, 25, 15, W)
        for (let j = 0; j < 3; j++) line(d * 21, 23 + j * 5, d * 83, 12 + j * 14, W, 2)
      }
      poly(R, -9, 14, 9, 14, 0, 24)
    },
    1,
    0.037 * Math.sin(t)
  )
}
const fauna = [bird, cock, quail, cat],
  species = ['Flamingo', 'Cock', 'Quail', 'Egyptian cat']
function images(t) {
  let group = E(t, 921.85, 924.68),
    restore = E(t, 985.9, 989.84)
  let compact = group * (1 - restore),
    solo = E(t, 999.47, 1001.87),
    final = E(t, 1017.23, 1018.56)
  const row = E(t, 921.94, 923.59) * (1 - E(t, 987.78, 989.86)),
    collapse = E(t, 923.37, 925.42) * (1 - E(t, 985.9, 988.1))
  const dismissal = E(t, 998.21, 999.68)
  const head = E(t, 933, 936.4)
  note('ImageNet', 434, mix(104, 94, restore), 70, Y, head * (1 - restore))
  for (let i = 0; i < 4; i++) {
    let a = [915.4, 917.46, 918.64, 920.55][i],
      enter = E(t, 899.2 + 1.04 * i, 900.74 + 1.04 * i)
    let x = 307 + 436 * i,
      y = 366
    let u = mix(x, 245 + 374 * (i % 2), collapse),
      v = mix(y, 303 + 360 * Math.floor(i / 2), row)
    let e = pulse(t, a - 0.44, 2.15),
      s = mix(1.19, 0.8, row) + e * 0.086
    if (i === 0) {
      u = mix(u, 575, solo)
      v = mix(v, 398, solo)
      s = mix(s, 1.61, solo)
    }
    scope(enter * (i ? 1 - dismissal : 1), () => {
      at(u, v + 60 * (1 - enter), s, () => fauna[i](t))
      const tagx = i ? u : mix(u, 1402, solo),
        tagy = i ? v + 211 * s : mix(v + 211 * s, 411, solo)
      label(species[i], tagx, tagy, 43 + 5 * e - 8 * compact + solo * 24, [P, Y, C, G][i], E(t, a, a + 0.72))
    })
  }
  const pair = E(t, 937.17, 940.26),
    move = E(t, 946.4, 948.85)
  scope(1 - move, () => {
    note('Fei-Fei Li', 1324, 240, 62, W, E(t, 926.8, 928.5))
    label('Stanford', 1324, 325, 44, C, E(t, 929.4, 930.6))
    write('bmillion', 1192, 461, 55, t, 931.9, 935.7)
    label('image–label pairs', 1524, 461, 41, Y, pair)
    for (let i = 0; i < 20; i++) {
      let q = E(t, 939.59 + i * 0.107, 940.02 + i * 0.107)
      box(919 + i * 42, 526, 36, 56 * q, Y, q, 3)
    }
    const e = E(t, 942.91, 944.4)
    box(919, 637, 36, 56, C, e, 3)
    write('bfifty', 1080, 666, 52, t, 943.28, 944.91)
    write('btimes', 1616, 688, 83, t, 945.16, 946.54)
  })
  scope(1 - E(t, 967.9, 970.7), () => {
    let k = E(t, 957.6, 960.95)
    for (let [i, name] of ['Geoff Hinton', 'Alex Krizhevsky', 'Ilya Sutskever'].entries()) {
      const start = [948.3, 951.4, 955.6][i]
      label(name, 1316, 286 + i * 113 - 98 * k, 50, W, E(t, start, start + 1.13))
    }
    note('AlexNet', 1316, 583, 77, C, k)
    label('Neural networks', 1316, 688, 45, G, E(t, 961.63, 963.9))
  })
  scope(1 - E(t, 984.2, 985.86), () => {
    for (let [i, a] of [971.1, 973.83, 978.85].entries()) {
      let v = 252 + 192 * i,
        e = E(t, a, a + 1.34)
      if (i) arrow(1316, v - 125, 1316, v - 60, W, 4, e)
      note(['Vision', 'Language', 'Large language models'][i], 1316, v, 55, [Y, C, G][i], e)
    }
  })
  write('bmillion', 826, 782, 57, t, 988.6, 990.65, win(t, 988.5, 999))
  label('image–label pairs', 1188, 782, 46, Y, win(t, 989.9, 999))
  const before = win(t, 1006.48, 1009.3)
  write('bmillion', 960, 789, 57, t, 1006.45, 1007.34, before)
  scope(E(t, 1001.26, 1002.13), () => {
    arrow(904, 406, 1043, 406, W, 6, 1, 21)
    let show = win(t, 1008.55, 1017.18)
    label('Accuracy', 442, 782, 45, W, show)
    write('bacc', 750, 782, 61, t, 1011, 1012.78, show)
    arrow(926, 782, 1028, 782, W, 4, win(t, 1013.19, 1017.18))
    write('bacc2', 1212, 782, 61, t, 1013.44, 1014.95, show)
    write('bacc3', 1549, 782, 56, t, 1015.05, 1016.17, show)
  })
  if (t < 1023.16) {
    write('bx', 575, 101, 96, t, 1016.91, 1017.84)
    label('Raw pixels', 575, 782, 54, C, final)
  }
  const hi = E(t, 1020.2, 1021.31)
  write('by', 1402, 101, 96, t, 1020.21, 1020.99)
  label('Main object', 1402, 782, 54, Y, hi)
  // Magnify the raster actually drawn in the input, including the pink wing.
  if (t > 1017 && t < 1024)
    scope(win(t, 1017.3, 1023.3, 0.87), () => {
      const clip = c.getImageData(493, 372, 13, 13).data
      box(112, 271, 245, 245, W)
      for (let i = 0; i < 169; i++) {
        let j = i * 4
        box(
          115 + (i % 13) * 18.4,
          274 + Math.floor(i / 13) * 18.4,
          17.75,
          17.75,
          'rgb(' + [clip[j], clip[j + 1], clip[j + 2]].join(',') + ')'
        )
      }
      dash(357, 271, 493, 372, W)
      dash(357, 516, 493, 385, W)
      c.beginPath()
      c.rect(493, 372, 13, 13)
      stroke(W, 2.5)
    })
}
function plane(x, y, s, col) {
  at(
    x,
    y,
    s,
    () => {
      poly(A, -4, -11, -66, -64, -44, -64, 27, -8)
      poly(col, -118, -46, -92, -46, -58, -5, -102, -1)
      shape(
        W,
        -114,
        -8,
        [-73, -13, 66, -18, 95, -10],
        [156, 6, 116, 18, 60, 17],
        [-78, 17, -114, 11, -114, -8]
      )
      poly(A, -108, 1, 118, 2, 103, 11, -76, 11)
      poly(K, 71, -11, 92, -10, 109, -4, 79, -4)
      for (let i = 0; i < 9; i++) disk(-65 + i * 14, -4, 3, K)
      poly(W, 38, 7, -39, 61, -65, 61, -9, 7)
      poly(col, -30, 31, -5, 31, -39, 61, -65, 61)
    },
    1,
    -0.12
  )
}
function localization(t) {
  c.translate(0, -48)
  let a = E(t, 1029.67, 1032.47)
  const x1 = 452,
    y1 = 491,
    x2 = 984,
    y2 = 375
  scope(1, () => {
    // The lower edge follows x, keeping the glyph in black space.
    const height = Math.max(0, Math.min(573, pixelY(t) - 141 - 68))
    if (!height) return
    c.beginPath()
    c.rect(147, 189, 1018, height)
    c.clip()
    box(147, 189, 1018, 573, grad(0, 189, 0, 762, B, C))
    shape(
      W,
      200,
      349,
      [285, 345, 282, 298, 350, 326],
      [390, 246, 464, 245, 509, 314],
      [585, 281, 580, 341, 696, 348]
    )
    shape(W, 795, 230, [890, 187, 967, 182, 1003, 156], [1020, 167, 1142, 224, 1257, 204], [1236, 229])
    shape(
      W,
      566,
      641,
      [682, 646, 729, 579, 793, 605],
      [841, 523, 934, 566, 938, 591],
      [1042, 566, 1075, 635, 1190, 631]
    )
    shape(
      G,
      146,
      691,
      [386, 602, 493, 761, 717, 701],
      [860, 663, 1067, 679, 1165, 712],
      [1165, 780],
      [146, 780]
    )
    box(147, 732, 1018, 38, A)
    for (let i = 0; i < 15; i++) box(148 + i * 80, 746, 46, 6, W)
    const f = 1 - E(t, 1024, 1033.5)
    plane(x1 - 110 * f, y1 + 18 * f, 1.15, O)
    plane(x2 - 153 * f, y2 + 28 * f, 0.86, R)
  })
  if (t >= 1026.15) {
    if (t < 1068.07) tex('bx', 508, 831, 70)
    label('Raw pixels', 695, 831, 44, C)
  }
  let focus = E(t, 1045, 1047.14),
    reveal = E(t, 1059.35, 1062.94)
  for (let i = 0; i < 2; i++) {
    let [x, y, r, h] = i ? [x2, y2, 112, 65] : [x1, y1, 151, 85]
    let e = E(t, 1035.91 + 2 * i, 1038.12 + 2 * i)
    if (e)
      scope(1, () => {
        c.setLineDash([e * 4 * (r + h), 1e4])
        c.beginPath()
        c.rect(x - r, y - h, 2 * r, 2 * h)
        stroke(Y, 6)
        c.setLineDash([])
        if (!i) {
          let p = E(t, 1048.53, 1050.9),
            q = E(t, 1057.24, 1058.55)
          disk(x - r, y + h, 14 * p, K)
          disk(x - r, y + h, 10 * p, P)
          disk(x + r, y - h, 14 * q, K)
          disk(x + r, y - h, 10 * q, Y)
          for (let [u, v] of [
            [x - r, y + h],
            [x + r, y - h]
          ]) {
            let m = u === x - r ? p : q
            if (m) {
              let d = u === x - r ? 1 : -1
              line(u, v, u + 2 * r * d * reveal, v, d === 1 ? P : Y, 6, m)
              line(u, v, u, v - 2 * h * d * reveal, d === 1 ? P : Y, 6, m)
            }
          }
        }
      })
  }
  let output = E(t, 1040.37, 1042.11)
  if (t < 1068.07) write('by', 1493, 299 - 80 * focus, 99, t, 1040.47, 1041.52)
  label('Bounding boxes', 1493, 413 - 102 * focus, 48, Y, output)
  label('Four numbers', 1493, 430, 45, W, E(t, 1046.91, 1048.4))
  for (let [i, v] of ['Bottom left', 'Top right'].entries()) {
    let u = i ? 1057.41 : 1048.6,
      y = 558 + 126 * i
    label(v, 1371, y, 39, i ? Y : P, E(t, u, u + 0.99))
    write('b' + (i ? 'hi' : 'lo'), 1670, y, 61, t, i ? 1057.79 : 1054.44, i ? 1059.45 : 1056.99)
  }
}
function translation(t) {
  c.translate(0, -32)
  let flip = E(t, 1077.25, 1078.69),
    ex = E(t, 1084.6, 1088.91),
    toys = E(t, 1092.77, 1095.97)
  let x = 482,
    y = 1438
  scope(1 - ex, () => {
    label('English', ...arc([x, 590], [y, 590], flip, -99), 61, W, E(t, 1072.47, 1073.83))
    label('Chinese', ...arc([y, 590], [x, 590], flip, 99), 61, W, E(t, 1074.81, 1075.69))
  })
  let e = E(t, 1071.87, 1075.2)
  if (t >= 1075.16 && t < 1102.83) {
    tex('bx', x, 361 - 115 * ex, 107)
    tex('by', y, 361 - 115 * ex, 107)
  }
  if (e && t < 1102.83) arrow(693, 366 + 104 * ex, 693 + 523 * e, 366 + 104 * ex, W, 6, e, 21)
  home(x, 465, 1.68, toys, toys)
  label('Living size, lot size', x, 725, 45, C, toys)
  label('Price', y, 477, 64, Y, toys)
}
const layers = [4, 4, 5, 6, 4, 3, 3],
  tints = [Y, C, B, L, B, C, O]
const neuron = (j, i) => [490 + j * 163, 438 + 99 * (i - (layers[j] - 1) / 2)]
function network(t, keepInput = false) {
  const side = E(t, 1107.85, 1110.93)
  const reading = E(t, 1177.81, 1179.16)
  const heading = E(t, 1110.77, 1112.31)
  if (t < 1102.9) return
  for (let j = 0; j < 6; j++)
    for (let i = 0; i < layers[j]; i++)
      for (let k = 0; k < layers[j + 1]; k++) {
        const [x, y] = neuron(j, i),
          [u, v] = neuron(j + 1, k)
        const strength = E(t, 1104.75 + j * 0.72 + i * 0.09, 1106.24 + j * 0.72 + i * 0.09)
        if (!strength) continue
        const selected = j === 2 && i === 0 && k === 0
        let h = selected ? Math.max(win(t, 1123.46, 1129.66, 1.1), win(t, 1138.1, 1141.38)) : 0
        line(x, y, mix(x, u, strength), mix(y, v, strength), h > 0.1 ? Y : C, 2.35 + h * 4.4, 0.68 + h * 0.32)
        const fwd = E(t, 1141.65 + j * 0.44, 1142.79 + j * 0.44)
        const rev = E(t, 1164.25 + (5 - j) * 1.08, 1166.89 + (5 - j) * 1.08)
        if (fwd > 0 && fwd < 1) line(x, y, mix(x, u, fwd), mix(y, v, fwd), Y, 4, Math.sin(fwd * Math.PI))
        if (rev > 0 && rev < 1) line(u, v, mix(u, x, rev), mix(v, y, rev), P, 5, Math.sin(rev * Math.PI))
      }
  for (let j = 0; j < 7; j++)
    for (let i = 0; i < layers[j]; i++) {
      let [x, y] = neuron(j, i),
        r = E(t, 1103.04 + j * 0.72 + i * 0.07, 1104.4 + j * 0.72 + i * 0.07)
      let h =
        pulse(t, 1116.16 + j * 0.43, 1.8) +
        pulse(t, 1141.21 + j * 0.46, 1.38) +
        pulse(t, 1150.9 + j * 0.65, 1.67)
      let back = pulse(t, 1163.87 + (6 - j) * 1.13, 2.5)
      if (r) node(x, y, 27 + h * 4 + back * 4, back > 0.36 ? P : tints[j], r, h + back, r)
    }
  at(211, 431, 0.98, () => bird(Math.min(t, 1178)), side)
  arrow(356, 438, 431, 438, Y, 4, side)
  arrow(1523, 438, 1588, 438, O, 4, side)
  label('Flamingo', 1736, 433, 43 + 5 * pulse(t, 1144.5, 1.6), P, side)
  if (t >= 1110.99) {
    if (!keepInput) tex('bx', 211, 204, 78)
    tex('by', 1736, 204, 78)
  }
  const n = win(t, 1116.57, 1122.46, 1.2)
  label('Neurons', 960, 786, 46, Y, n)
  const h = win(t, 1122.46, 1129.82, 1)
  label('Parameters', 960, 785, 46, Y, h)
  let d = win(t, 1135.93, 1142, 1.08)
  label('Neurons', 628, 788, 48, C, d)
  label('Synapses', 1280, 788, 48, Y, win(t, 1138.28, 1142, 1.12))
  scope(d, () => {
    node(483, 788, 24, C)
    line(1069, 791, 1130, 791, Y, 5, E(t, 1138.35, 1139))
  })
  label('Training', 960, 805, 51, W, win(t, 1157.16, 1161.12))
  let y = 792,
    k = win(t, 1160.41, 1173.86, 1.47)
  label('Gradient', 563, y, 46, P, k)
  label('Loss function', 1373, y, 46, Y, win(t, 1161.73, 1173.86, 1.3))
  let p = E(t, 1164.1, 1171.78)
  if (p) arrow(1182, y, 1182 - 462 * p, y, P, 5, win(t, 1164.1, 1173.86, 1.3), 17)
}
const pixelStep = t => E(t, 1023.28, 1025.1)
const pixelY = t => mix(101, 783, pixelStep(t))
// Shared glyphs stay outside both scene opacities. All positions below
// include the slide-specific translations (-48 and -32) in canvas pixels.
function follow(t) {
  if (t >= 756.88 && t < 758.65) {
    const p = E(t, 757.04, 758.65)
    const [x, y] = arc([1265, 82], [960, 360], p, -30)
    const q = E(t, 757.04, 758.16),
      tip = 508 - 1.64 * 224 * 1.16
    // The shaft retracts under the moving price-axis label.
    if (q < 1) arrow(x - 45, y - 82 + mix(508, tip, q), x - 45, y - 82 + tip, Y, 6, 1 - E(q, 0.37, 0.94), 19)
    tex('by', x, y, mix(61, 115, p))
  }
  if (t >= 899.22 && t < 901.05) tex('bin', 901, 139, 83, 1 - E(t, 900.05, 901.05))
  if (t >= 1023.16 && t < 1026.15) {
    const p = pixelStep(t),
      q = E(t, 1023.16, 1024.77)
    tex('bx', mix(575, 508, p), pixelY(t), mix(96, 70, p))
    label('Raw pixels', mix(575, 695, q), 782 + q, mix(54, 44, q), C)
  }
  if (t >= 1068.07 && t < 1075.16) {
    const p = E(t, 1068.25, 1069.86)
    tex('bx', mix(508, 482, p), mix(783, 329, p), mix(70, 107, p))
    tex('by', mix(1493, 1438, p), mix(171, 329, p), mix(99, 107, p))
  }
  if (t >= 1102.83 && t < 1110.99) {
    const p = E(t, 1102.89, 1104.84),
      y = 214 - 10 * p,
      s = 107 - 29 * p
    tex('bx', mix(482, 211, p), y, s)
    tex('by', mix(1438, 1736, p), y, s)
    const lift = E(t, 1102.85, 1104.06)
    arrow(693, 438 - 224 * lift, 1216, 438 - 224 * lift, W, 6, 1 - E(t, 1103.78, 1104.79), 21)
  }
}
function draw(t) {
  const segments = [
    [582.033, houseData],
    [757.33, compare],
    [841.44, language],
    [871.12, features],
    [899.67, images],
    [1023.81, localization],
    [1068.52, translation],
    [1103.28, network]
  ]
  for (let i = 0; i < segments.length; i++) {
    let [a, fn] = segments[i],
      end = segments[i + 1]?.[0] || 1200
    // The examples of discrete labels remain at left until the LLM example
    // is legible. The token grid can linger below the next input formula.
    const out =
      fn === compare ? [842.14, 843.45] : fn === language ? [871.64, 872.94] : [end - 0.45, end + 0.027]
    if (t < a - 0.31 || t > out[1]) continue
    scope((i ? E(t, a - 0.02, a + 0.43) : 1) * (1 - E(t, ...out)), () => fn(t))
  }
  follow(t)
}
module.exports = { init, draw, network }
