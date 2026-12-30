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
  red = '#FF6159',
  H = '#93EBF8',
  ivory = '#FFF2CC'
const serif = { italic: true },
  strong = { weight: 400 }
async function init() {
  for (let [id, s, col] of [
    ['aTitle', '\\textit{Machine Learning}', W],
    ['aE', 'E', C],
    ['aT', 'T', Y],
    ['aP', 'P', G],
    ['aQ', '?', Y],
    ['aAI', '\\mathrm{AI}', Y]
  ])
    await prep(id, s, col)
}
function around(x, y, s, fn, r = 0) {
  c.save()
  c.translate(x, y)
  c.rotate(r)
  c.scale(s, s)
  fn()
  c.restore()
}
function spline(pts, col, w = 5, a = 1) {
  c.beginPath()
  c.moveTo(...pts[0])
  for (const p of pts.slice(1))
    if (p.length === 2) c.lineTo(...p)
    else c.bezierCurveTo(...p)
  stroke(col, w, a)
}
function neural(x, y, s, t, age = 1) {
  const points = [4, 6, 5, 3].map((n, i) =>
    Array.from({ length: n }, (_, j) => [(i - 1.5) * 146, 62 * (j - (n - 1) / 2)])
  )
  around(x, y, s, () => {
    const cols = [H, C, G, Y]
    for (let i = 0; i < 3; i++)
      for (const [j, [a, b]] of points[i].entries())
        for (const [k, [u, v]] of points[i + 1].entries()) {
          let p = E(age, i * 0.19, i * 0.19 + 0.43)
          const q = 0.5 + 0.5 * cos(j * 14 + k * 8 + i + 0.65 * t)
          line(
            a,
            b,
            mix(a, u, p),
            mix(b, v, p),
            grad(a, b, u, v, cols[i], cols[i + 1]),
            1.7 + q * 2,
            0.29 + 0.53 * q
          )
        }
    points.forEach((layer, i) =>
      layer.forEach(([a, b], j) => {
        const r = E(age, i * 0.19, i * 0.19 + 0.33) * 18
        disk(a, b, r + 3, K)
        disk(a, b, r, cols[i])
        ring(a, b, r, W, 1.9)
      })
    )
  })
}
function records(x, y, s, t, p) {
  around(x, y, s, () => {
    for (let j = 0; j < 7; j++) {
      let f = E(p, j * 0.075, j * 0.075 + 0.52)
      if (!f) continue
      const intro = E(p, j * 0.075, j * 0.075 + 0.1)
      scope(intro, () =>
        around(0, 125 - j * 41 * f, 0.82 + 0.18 * intro, () => {
          const col = [L, P, red, Y, G, C, B][j]
          c.transform(1, 0.26, -0.82, 0.32, 0, 0)
          box(-153, -114, 306, 228, K, 1, 25)
          box(-153, -114, 306, 228, col, 0.96, 25)
          for (let i = 0; i < 6; i++)
            for (let k = 0; k < 4; k++)
              disk(i * 48 - 120, k * 50 - 75, 10, W, 0.65 + 0.34 * cos(i + t * 0.4 + k))
        })
      )
    }
  })
}
function tri(x, y, s, p, q, t) {
  around(
    x,
    y,
    s,
    () => {
      for (let i = 0; i < 3; i++) {
        const a = -PI / 6 + (i * 2 * PI) / 3,
          dx = cos(a) * mix(222, 144, q),
          dy = sin(a) * mix(222, 144, q)
        ring(dx, dy, 185, [Y, G, C][i], 10, 1, E(p, 0.13 * i, 0.72 + 0.13 * i), a + PI / 2)
      }
    },
    t
  )
}
function opening(t) {
  let shift = E(t, 25.4, 28),
    f = E(t, 5, 9)
  scope(1 - shift, () => {
    tri(960, 225, 0.38, E(t, 0.05, 2.75), E(t, 7, 22), sin(t * 0.2) * 0.1)
    write('aTitle', 960, 505, 143, t, 0.55, 4.3)
    const v = E(t, 3.25, 5.18)
    line(960 - 553 * v, 615, 960 + 553 * v, 615, grad(405, 0, 1515, 0, C, G), 4)
    label('CS229  /  STATS229', 960 - 265 * f, 708, 49, C, v, strong)
    label('Spring 2026', 1240, 708, 49, Y, E(f, 0.32, 1), serif)
  })
  scope(shift, () => {
    const k = E(t, 47, 50),
      u = E(t, 56, 59)
    label('Tengyu Ma', 502, 138, 74, C, 1, strong)
    label('Chris Ré', 1418, 138, 74, Y, 1, strong)
    neural(502, 434 - u * 48, 1.13 - 0.18 * u, t, E(t, 26.4, 30))
    records(1418, 435 - k * 48, 1.14 - 0.19 * k, t, E(t, 28, 31))
    for (const [x, words] of [
      [
        502,
        [
          [57, 'Deep learning theory'],
          [63.5, 'Empirical work'],
          [67, 'AI for science and math'],
          [71, 'Self-improving algorithms']
        ]
      ],
      [
        1418,
        [
          [49, 'AI'],
          [53, 'Large language models'],
          [54.3, 'Efficiency'],
          [55.3, 'Databases']
        ]
      ]
    ]) {
      words.forEach(([a, w], i) => {
        let p = E(t, a, a + 0.75)
        label(w, x, 613 + 64 * i + 14 * (1 - p), 45, W, p)
      })
    }
  })
}
function prereq(t) {
  let s = E(t, 108, 110),
    q = E(t, 133, 136),
    z = E(t, 161, 164)
  const row = [
    ['Probability', 'CS109  or  STAT116', C],
    ['Linear algebra', 'Math 104, Math 113, or CS205', Y]
  ]
  row.forEach(([w, name, col], i) => {
    let x = 490 + i * 940,
      show = E(t, 77.8 + 2 * i, 79.8 + 2 * i)
    label(w, x, 115, 63, col, show, strong)
    label(name, x, 207, 43, W, show * (1 - q + z), serif)
  })
  const r = E(t, 79, 84)
  around(485, 528 - 47 * s, 1, () => {
    line(-349, 73, 349, 73, W, 3)
    const fn = x => 73 - 260 * exp(-0.5 * (x / 107) ** 2)
    let end = mix(-344, 344, r),
      hi = mix(-267, 116, E(t, 83, 97)) + 68 * sin(t * 0.193)
    c.beginPath()
    c.moveTo(-344, 73)
    for (let x = -344; x <= Math.min(end, hi); x += 2) c.lineTo(x, fn(x))
    c.lineTo(Math.min(end, hi), 73)
    c.closePath()
    c.fillStyle = grad(0, -175, 0, 73, H, B)
    c.fill()
    const ds = [[-344, fn(-344)]]
    for (let x = -344; x <= end; x += 2) ds.push([x, fn(x)])
    spline(ds, C, 6)
    if (r === 1) line(hi, fn(hi), hi, 73, Y, 4)
  })
  scope(E(t, 80, 82), () =>
    around(1430, 468 - 8 * s, 1, () => {
      let shear = 0.6 * (E(t, 85, 92) - E(t, 97, 106) + E(t, 132, 141) - E(t, 149, 161) + E(t, 163, 169))
      for (let i = -4; i <= 4; i++) {
        let k = i * 47
        line(k - 188 * shear, -188, k + 188 * shear, 188, C, 2.8, 0.8)
        line(-188 + k * shear, k, 188 + k * shear, k, C, 2.8, 0.8)
      }
      arrow(-270, 0, 285, 0, W, 3)
      arrow(0, 208, 0, -209, W, 3)
      arrow(0, 0, -156 * shear, -156, P, 7, 1, 22)
      arrow(0, 0, 188, 0, Y, 8, 1, 22)
    })
  )
  scope((1 - E(t, 108, 109.03) + E(t, 162.35, 164)) * E(t, 86, 88), () => {
    label('Distribution, random variable, expectation', 487, 713, 36, H)
    label('Conditional probability, variance, density', 487, 774, 36, H)
    label('Matrix multiplication', 1427, 713, 43, Y)
    label('Eigenvector', 1427, 774, 43, Y)
  })
  scope(E(t, 108.93, 110) * (1 - E(q, 0, 0.53)), () => {
    label('Friday TA lectures', 960, 764, 60, G, 1, serif)
  })
  scope(q * (1 - E(t, 161, 162.48)), () => {
    let k = E(t, 150.8, 153)
    label('Derivations', 960 - 481 * k, 738, 64, W, E(t, 134, 137) * (1 - E(t, 146.62, 147.26)), serif)
    label('Mathematical modeling', 960 - 481 * k, 738, 59, C, E(t, 147.26, 149), serif)
    label('Programming', 1440, 738, 59, Y, k, serif)
  })
}
function eyes(t, dx, dy, sleep) {
  let closed = Math.max(pulse(t % 5, 3, 0.19), sleep)
  for (const x of [-44, 44]) {
    around(x, 0, 1, () => {
      if (closed > 0.93) {
        spline(
          [
            [-21, 0],
            [-7, 12, 7, 12, 21, 0]
          ],
          K,
          7
        )
        return
      }
      c.scale(1, 1 - closed)
      disk(0, 0, 31, W)
      disk(dx, dy, 16, K)
      disk(dx - 5, dy - 6, 5, W)
    })
  }
}
function agent(t, x, y, s, bow) {
  around(
    x,
    y + 6 * cos(1.6 * t),
    s,
    () => {
      let cape = win(t, 192.3, 198, 0.65)
      scope(cape, () => {
        c.beginPath()
        c.moveTo(-118, 10)
        c.bezierCurveTo(-270, 36, -280, 170, -393, 171)
        c.bezierCurveTo(-249, 262, -73, 167, 24, 85)
        c.fillStyle = red
        c.fill()
      })
      for (let side of [-1, 1]) {
        spline(
          [
            [side * 100, 41],
            [side * 164, 45, side * 202, 65, side * 223, 80 - 147 * bow]
          ],
          C,
          17
        )
        disk(side * 222, 80 - 147 * bow, 23, Y)
      }
      spline(
        [
          [0, -79],
          [30, -136, 69, -128, 96, -170]
        ],
        G,
        12
      )
      disk(96, -170, 21, Y)
      box(-143, -104, 286, 227, G, 1, 72)
      box(-122, -83, 244, 172, '#053451', 1, 52)
      eyes(t, 11, 3, 0)
      spline(
        [
          [-22, 53],
          [-10, 66, 10, 66, 22, 53]
        ],
        Y,
        7
      )
    },
    -0.07 - 0.07 * sin(0.7 * t) + 0.24 * bow
  )
}
function synapse(t, x, y, s, sleep) {
  around(
    x,
    y + 17 * sleep,
    s,
    () => {
      const p = E(t, 235.36, 237.9)
      for (let j = 0; j < 9; j++) {
        around(
          0,
          0,
          1,
          () => {
            let h = 196 + 23 * sin(78 * j) + 28 * p,
              bend = 27 * cos(j * 24 + t * 0.47)
            let col = j % 2 ? P : L
            spline(
              [
                [63, 0],
                [117, 23, 141, bend, h, bend]
              ],
              col,
              16
            )
            for (let z of [-1, 1]) {
              spline(
                [
                  [h - 12, bend],
                  [h + 31, bend + 18 * z, h + 28, bend + z * 51, h + 66, bend + z * 56]
                ],
                col,
                9
              )
              disk(h + 66, bend + z * 56, 11 + 4 * p, p > 0.6 ? Y : col)
            }
          },
          (j * 2 * PI) / 9 + 0.14
        )
      }
      disk(0, 0, 119, grad(-115, -97, 80, 124, P, L))
      eyes(t + 1, -11, -2, sleep)
      spline(
        [
          [-24, 48],
          [-9, 48 + 27 * (1 - sleep), 10, 48 + 27 * (1 - sleep), 24, 48]
        ],
        K,
        7
      )
    },
    sleep * 0.4 + sin(0.7 * t) * 0.025
  )
}
function policy(t) {
  let q = E(t, 179, 182),
    r = E(t, 220.6, 222.7),
    j = E(t, 225, 227),
    learn = E(t, 234.6, 236.8)
  const x = 960 - 418 * q,
    y = 430 + 30 * r
  agent(t, x, y, 1.13 - 0.14 * learn, win(t, 192, 198, 1) + win(t, 226, 232, 1))

  label('Claude  ·  ChatGPT', x, 708, 57, H, (1 - r) * E(t, 170.42, 170.93), serif)
  scope(q * (1 - r), () => {
    let coll = E(t, 186.8, 189)
    label('Copy solutions', 1400, 435 - 90 * coll, 62, W)
    const k = E(t, 182.6, 183.4)
    line(1150, 426 - 90 * coll, 1150 + 500 * k, 426 - 90 * coll, red, 9)
    label('Collaborator', 1400, 522, 64, Y, coll, serif)
    label('Superhuman', 1400, 605, 48, P, win(t, 192.7, 197.1, 0.6), serif)
    write('aQ', 1400, 702, 103, t, 217.6, 218.7, 1 - E(t, 219.3, 220.1))
  })
  scope(r, () => {
    let sleep = win(t, 224.4, 235.7, 1.2)
    synapse(t, 1422, 410, 0.81 + learn * 0.18, sleep)
    label('Your agent', x, 767, 58, G, j, strong)
    label('Your synapses', 1422, 813, 60, P, learn, strong)
    if (j > 0) {
      let v = E(t, 232.6, 234.9)
      line(356, 769, 356 + 370 * v, 769, red, 7, v)
    }
  })
}
function data(x, y, s, t) {
  around(x, y, s, () => {
    for (let j = 0; j < 7; j++)
      for (let i = 0; i < 7; i++) {
        const k = (j * 57 + i * 23) % 17
        disk((i - 3) * 37, (j - 3) * 37, 9 + k * 0.24, [C, G, Y, L][k % 4])
      }
  })
}
function train(t) {
  let u = E(t, 254, 258),
    p = E(t, 261, 265),
    q = E(t, 270.6, 273),
    r = E(t, 275.8, 277.4),
    s = E(t, 294, 297)
  let y = 443 - 95 * p * (1 - s),
    x = 960 + 348 * q
  label('Training', 960, 740, 62, C, u * (1 - p), serif)
  neural(x, y, 1.24 - 0.19 * q, t, E(t, 241.5, 244.8))
  if (q) {
    const enter = E(q, 0.06, 0.62)
    scope(enter, () => data(548, y, 0.9 + 0.16 * enter, t))
    arrow(737, y, 944, y, W, 5, q, 22)
    label('Data', 548, y + 235, 48, H, q)
    label('Model', x, y + 235, 48, G, q)
  }
  scope(r * (1 - E(s, 0, 0.55)), () => {
    label('Prompt', 518, 745, 58, Y, 1, serif)
    arrow(698, 743, 896, 743, Y, 4)
    label('Claude Code', 1272, 697, 54, W, E(t, 278, 280))
    label('Claude Cowork', 1272, 781, 54, W, E(t, 289, 290.5))
  })
}
function board(x, y, s, t) {
  around(x, y, s, () => {
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 8; j++) {
        const dx = (i - 3.5) * 54,
          dy = (j - 3.5) * 54,
          dark = (i + j) % 2
        box(dx - 27, dy - 27, 54.5, 54.5, dark ? '#236E61' : '#FFDFA3')
        if (dark && (j < 3 || j >= 5)) {
          disk(dx, dy + 2, 23, '#12202B')
          disk(dx, dy, 20, j < 3 ? red : W)
          ring(dx, dy, 14, j < 3 ? '#9A2025' : '#CCD6DF', 3)
        }
      }
  })
}
function samuel(t) {
  let p = E(t, 337.7, 340.2),
    q = E(t, 346, 348),
    x = 960 - 380 * p
  label('Arthur Samuel', x, 162, 73, C, 1, strong)
  label('1959', x, 265, 61, Y, E(t, 317.1, 318.9), serif)
  for (const [i, w] of [
    'Machine Learning is the field of study',
    'that gives the computer the ability',
    'to learn without being',
    'explicitly programmed.'
  ].entries()) {
    const a = [313, 315, 318, 320][i]
    label(w, x, 394 + 91 * i, 57, [W, W, G, Y][i], E(t, a, a + 1.6), { ...serif, maxWidth: 1000 })
    let u = [330, 331.7, 333, 334.72][i]
    scope(win(t, u, u + 2.8, 0.45), () => line(x - 57, 438 + 91 * i, x + 57, 438 + 91 * i, C, 5))
  }
  scope(p, () => {
    board(1495, 440 - 102 * q, 0.94, t)
    label('Checkers', 1495, 711, 46, C, 1 - q, serif)
    scope(q, () => {
      data(1294, 689, 0.49, t)
      arrow(1385, 689, 1492, 689, W)
      neural(1652, 689, 0.48, t, E(t, 348, 350))
      label('Data', 1294, 816, 37, C)
      label('Model', 1652, 816, 37, Y)
    })
  })
}
function mitchell(t) {
  const r = E(t, 384, 388),
    z = E(t, 465.9, 468),
    q = E(t, 446, 449)
  label('Tom Mitchell', 960, 106, 64, W, 1 - r, strong)
  label('1998', 960, 205, 54, Y, 1 - E(t, 384, 385.98), serif)
  const cols = [C, Y, G],
    names = ['Experience', 'Tasks', 'Performance measure']
  for (let i = 0; i < 3; i++) {
    let k = [367.7, 370.6, 374.1][i],
      x = 385 + i * 575,
      y = 371 - r * 193
    let hot = [win(t, 392, 419, 1), win(t, 418, 437, 1), win(t, 436, 448, 1)][i]
    write('a' + 'ETP'[i], x, y, 132 + 18 * hot, t, k, k + 0.83)
    label(names[i], x, y + 123, 48, cols[i], E(t, k, k + 0.87), { maxWidth: 500 })
    if (t >= 392 && t < 448) {
      let dataT = [
        [
          [394, 'Data'],
          [401, 'Thinking tokens'],
          [410.4, 'Web'],
          [412, 'Real world'],
          [413.3, 'Human labels']
        ],
        [
          [419, 'Image classification'],
          [423, 'Price prediction']
        ],
        [[438.6, 'Accuracy']]
      ][i]
      for (let [j, [a, w]] of dataT.entries())
        label(w, x, 428 + j * 73, 43, j ? W : cols[i], E(t, a, a + 1) * (1 - E(q, 0, 0.6)), {
          ...serif,
          maxWidth: 501
        })
    }
  }
  const into = E(t, 381, 383) * (1 - r) + E(q, 0.55, 1) * (1 - E(z, 0, 0.5))
  scope(into, () => {
    label('Performance improves with experience', 960, 685 - 94 * q, 59, W, 1, serif)
    let p = E(t, 455, 460)
    if (p)
      for (let i = 0; i < 9; i++)
        line(
          614 + i * 86,
          814,
          614 + i * 86,
          814 - (i + 1) * 17 * E(p, i * 0.07, i * 0.07 + 0.41),
          grad(0, 814, 0, 660, C, G),
          44
        )
  })
  scope(E(z, 0.46, 1), () => {
    board(960, 603, 0.88, t)
    label('Games played by the', 385, 542, 47, C)
    label('program with itself', 385, 609, 47, C)
    label('Winning rate', 1535, 583, 54, G, E(t, 472, 474), serif)
  })
}
const { hand } = require('./ink.cjs')
function taxonomy(t) {
  let q = E(t, 527.5, 532),
    k = E(t, 537, 540),
    r = E(t, 556, 560),
    h = E(t, 563.2, 566)
  const s = 1 - 0.09 * k,
    xx = 960 - 310 * r
  const names = ['Supervised', 'Unsupervised', 'Reinforcement']
  const cols = [C, Y, G]
  // The boundaries come together on "the moment you reach a consensus".
  // Only the lecturer's actual word, in the space between the three sets.
  const reach = E(t, 499.52, 501.23)
  const split = E(t, 487.66, 490.3) * (1 - reach)
  if (t > 492.01 && t < 506.7) {
    const written = Math.min(1, (t - 492.01) / (496.93 - 492.01))
    scope(1 - E(t, 504.15, 506.7), () => hand('consensus', 958, 421, 55, W, written, 0, 1))
  }
  for (let i = 0; i < 3; i++) {
    let sign = [-1, 1, 0][i]
    let x = xx + sign * s * mix(321, 176, q),
      y = 452 + s * (i === 2 ? mix(211, 145, q) : mix(-195, -119, q))
    let f = E(t, 481 + i * 1.4, 484 + i * 1.4)
    let d = 201 * s
    const mention = 3 * pulse(t, [524.02, 524.98, 526.27][i], 1.38)
    const inside = [0.54, PI - 0.54, -PI / 2][i]
    const opening = split * (0.49 + 0.18 * E(t, 493, 497))
    if (opening > 0) ring(x, y, d, cols[i], 6, 1, 1 - opening / PI, inside + opening)
    else ring(x, y, d, cols[i], 6 + mention + 4 * h * (i === 0), 1, f)
    const nx = x + sign * q * 9 * s,
      ny = y + (i === 2 ? 32 : -14) * q * s
    label(names[i], nx, ny - 18, 43 * s, cols[i], f, { ...strong, maxWidth: d * 1.5 })
    label('learning', nx, ny + 36 * s, 43 * s, W, f, serif)
  }

  scope(r, () => {
    agent(t, 1450, 354, 0.77, 0)
    label('Agents', 1450, 557, 53, G)
    label('SFT', 1450, 686, 57, C, E(t, 566.1, 567.4), strong)
    label('Supervised fine-tuning', 1450, 761, 43, W, E(t, 568.8, 570), serif)
  })
}
function draw(t) {
  scope(1 - E(t, 77.4, 78.45), () => opening(t))
  for (let [a, b, fn] of [
    [77.55, 170.8, prereq],
    [169.65, 242.75, policy],
    [241.55, 308.1, train],
    [307, 357.9, samuel],
    [356.85, 481, mitchell],
    [479.95, 584, taxonomy]
  ])
    if (t >= a && t < b) scope(win(t, a, b, 1), () => fn(t))
}
module.exports = { init, draw }
