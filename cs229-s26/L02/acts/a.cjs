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
const { PI, sin, cos } = Math
const it = { italic: true },
  bold = { weight: 640 },
  coral = '#FF6F58',
  tan = '#FFAC40',
  sky = '#A5EFFF'
async function init() {
  for (const [id, s, k] of [
    ['title', T`\textit{Supervised Learning}`, W],
    ['i', 'i', C],
    ['j', 'j', Y],
    ['q', '?', Y],
    ['fifty', T`50\%`, Y],
    ['r', 'h', C],
    ['h', 'h:', C],
    ['X', T`\mathcal{X}`, Y],
    ['y', T`\mathcal{Y}`, G],
    ['arr', T`\longrightarrow`, W],
    ['x0', 'x', Y],
    ['y0', 'y', G],
    ['train', T`\{ (x^{(1)},y^{(1)}),\ldots,(x^{(n)},y^{(n)})\}`, W],
    ['elemX', T`x^{(i)}\in\mathcal X`, Y],
    ['elemY', T`y^{(i)}\in\mathcal Y`, G],
    ['index', T`i=1,\ldots,n`, C],
    ['ex1', T`(x^{(1)},y^{(1)})`, C],
    ['exn', T`(x^{(n)},y^{(n)})`, G],
    ['exi', T`(x^{(i)},y^{(i)})`, C],
    ['exj', T`(x^{(j)},y^{(j)})`, G]
  ])
    await prep('a' + id, s, k)
}
function at(x, y, s, fn, r = 0) {
  c.save()
  c.translate(x, y)
  c.scale(s, s)
  c.rotate(r)
  fn()
  c.restore()
}
function poly(k, ...verts) {
  c.beginPath()
  for (let i = 0; i < verts.length; i += 2) c.lineTo(verts[i], verts[i + 1])
  c.closePath()
  c.fillStyle = k
  c.fill()
}
function oval(x, y, u, v, k, r = 0) {
  c.beginPath()
  c.ellipse(x, y, u, v, r, 0, 2 * PI)
  c.fillStyle = k
  c.fill()
}
function pet(x, y, s, t, dog, newCat = false) {
  at(
    x,
    y,
    s,
    () => {
      const fur = dog ? '#D48245' : newCat ? '#92B5CE' : tan,
        cream = '#FFF0CA',
        deep = '#693B28'
      const gaze = 5 * Math.sin(0.79 * t) * (dog ? -1 : 1),
        blink = 1 - 0.95 * pulse((t + (dog ? 1 : 0)) % 3.7, 1.1, 0.18)
      if (dog) {
        for (let j of [-1, 1]) oval(95 * j, -7, 53, 114, deep, -0.32 * j + 0.05 * sin(t * 4))
      } else
        for (let j of [-1, 1]) {
          poly(fur, j * 101, -12, j * (106 + 8 * pulse(t % 4, 0, 0.6)), -135, j * 18, -69)
          poly(P, j * 89, -52, j * 93, -113, j * 45, -69)
        }
      oval(0, 0, 111, 96, fur)
      if (!dog)
        for (let j of [-1, 0, 1])
          poly(
            newCat ? '#344C6F' : '#D57314',
            j * 26 - 10,
            -87,
            j * 26 + 10,
            -87,
            j * 25,
            -48 + 8 * (j === 0)
          )
      if (dog) oval(-43, -19, 47, 55, cream)
      for (let j of [-1, 1]) {
        oval(j * 44, -12, 24, 31 * blink, W)
        oval(j * 42 + gaze, -12, 15, 23 * blink, K)
        if (blink > 0.5) disk(j * 42 + gaze + 5, -20, 5, W)
      }
      if (dog) oval(0, 64, 18, 24 + 6 * sin(t * 6), P)
      for (let j of [-1, 1]) oval(j * 21, 41, 33, 27, cream)
      if (!dog)
        for (let j of [1, -1])
          for (let k of [-1, 0, 1]) line(j * 62, 42 + k * 9, j * 157, 42 + k * 27, cream, 4)
      oval(0, 27, 17, 11, dog ? K : '#AE4456')
    },
    0.09 * sin(t * 0.91 + (dog ? 3 : 0))
  )
}
function opening(t) {
  const q = E(t, 16, 21),
    p = E(t, 34, 37),
    r = E(t, 46, 50)
  write('atitle', 960, 405 - 253 * q, 129 - 56 * q, t, 0.25, 4, 1 - q)
  label('Chris Ré', 960, 602 + 68 * q, 59, C, E(t, 4, 6) * (1 - q), it)
  const j = win(t, 13, 19, 0.9)
  scope(j, () => {
    label('Tengyu Ma', 495, 716, 55, G)
    arrow(699, 724, 833, 657, W, 4)
  })
  scope(q * (1 - p), () => {
    for (let i of [0, 1]) {
      const x = 565 + 790 * i
      scope(E(t, 17.94, 20.72), () => pet(x, 468, 1.18, t, i))
      label(i ? 'dog' : 'cat', x, 718, 55, i ? C : Y, E(t, 29.75 + i * 0.9, 31.1 + i * 0.9), it)
    }
  })
  scope(p, () => {
    const s = E(t, 47, 51),
      p = E(t, 58, 68)
    // Let the three clusters clear the middle before the slide label enters.
    scope(1 - E(t, 82.56, 83.14), () =>
      at(960, 465, 1, () => {
        let a = E(t, 36, 42)
        line(-463, 161, 463, -161, C, 6, 1 - s)
        scope(1 - E(t, 47, 48.98), () => label('Regression', 0, 300, 58, C, 1, it))
        for (let j = 0; j < 3; j++) {
          let x = mix(-310 + j * 310, (j - 1) * 392, s),
            y = (1 - s) * ((-x * 161) / 463)
          disk(x, y, 13 + 9 * s, [Y, G, P][j])
          if (s) {
            let l = [5, 7, 4][j]
            for (let k = 0; k < l; k++) {
              let angle = (2 * PI * k) / l + sin(t * 0.22) * 0.1
              let dx = (93 + 62 * p) * cos(angle),
                dy = (93 + 62 * p) * sin(angle)
              line(x, y, x + dx, y + dy, [Y, G, P][j], 3, s)
              disk(x + dx, y + dy, 11 + 7 * p, [Y, G, P][j], s)
            }
          }
        }
      })
    )
    label('Machine learning  ·  AI', 960, 750, 56, W, E(t, 48.75, 51), it)
  })
}
function intro(t) {
  const a = E(t, 98, 101),
    b = E(t, 111, 115),
    d = E(t, 134, 140),
    h = E(t, 171, 179)
  scope(1 - d, () => {
    const slideY = mix(442, 177, E(t, 89.73, 92.38))
    label('Lecture slides', 960 - 455 * b, slideY, 73, C, 1, bold)
    label('TeX', 960 - 455 * b, 360, 73, Y, E(t, 92, 96), it)
    write('ai', 855 - 455 * b, 542, 124, t, 99, 100.12)
    write('aj', 1065 - 455 * b, 542, 124, t, 100.15, 101.2)
    label('Indices', 960 - 455 * b, 742, 57, W, a, it)
    scope(b, () => {
      label('Course notes', 1415, 177, 73, G, 1, bold)
      label('Tengyu Ma', 1415, 363, 59, W, 1, it)
      let f = E(t, 116, 122)
      ring(1415, 593, 137, G, 5, 1, f)
      ring(1379, 629, 69, C, 6, 1, E(t, 118, 122))
    })
  })
  scope(d, () => {
    let p = E(t, 145, 149),
      x = 960 - 382 * p + 382 * h
    scope(1 - h, () => {
      label('Whiteboard', x, 213, 64, Hue, 1, it)
      label('Questions', 1355, 213, 64, Y, p, it)
      write('aq', 1355, 498, 184, t, 145.5, 147)
    })

    const e = E(t, 186, 189)
    at(x, 497, 1, () => {
      ring(0, 0, 165, sky, 6)
      for (let i = 0; i < 12; i++) {
        let u = (PI * i) / 6
        line(135 * cos(u), 135 * sin(u), 153 * cos(u), 153 * sin(u), sky, 4)
      }
      let theta = (t - 137) * 0.57 + 2.15 * Math.max(0, Math.min(t, 188) - 178) - 0.32 * Math.max(0, t - 188)
      line(0, 0, sin(theta) * 130, -cos(theta) * 130, Y, 8)
      line(0, 0, sin(theta / 12) * 92, -cos(theta / 12) * 92, W, 11)
      disk(0, 0, 11, Y)
    })
    write('afifty', 960, 192, 113, t, 187.1, 188.7)
    label('Playback speed', 960, 754, 49, C, e, it)
  })
}
function topic(t) {
  let q = win(t, 234, 256, 2),
    a = E(t, 254, 258),
    b = E(t, 284, 288),
    p = E(t, 301, 305)
  const x = 960 - 401 * a
  scope((1 - b) * E(t, 195, 196.02), () => {
    let f = E(t, 217, 222)
    scope(1 - q, () => {
      line(x - 348, 580, x - 348 + 696 * f, 580 - 228 * f, grad(x - 348, 580, x + 348, 350, C, G), 7)
      const u = E(t, 195.42, 197.82),
        v = E(t, 196.87, 199.57)
      line(x - 348, 648, x - 348 + 696 * u, 648, W, 4.2, Math.min(1, u * 4))
      line(x - 347, 648, x - 347, 648 - 382 * v, W, 4.2, Math.min(1, v * 4))
      for (let i = 0; i < 3; i++) {
        const p = E(t, 201.45 + 2.1 * i, 203.15 + 2.1 * i)
        disk(x + ((i - 1) * 696 * 310) / 926, 466 + ((1 - i) * 228 * 310) / 926, 13, [Y, G, P][i], p)
      }
      write('ax0', x + 380, 652, 60, t, 205.15, 206.25, 1 - E(t, 231, 234))
      write('ay0', x - 346, 218, 60, t, 206.25, 207.35, 1 - E(t, 231, 234))
    })
    scope(q, () => {
      for (let i = 0; i < 5; i++) {
        let layers = E(t, 233.9 + i * 0.65, 236.8 + i * 0.65)
        for (let j = -2; j <= 2; j++) {
          let u = x + 101 * i - 205,
            v = 467 + j * 49
          if (i > 0) for (let k = -2; k <= 2; k++) line(u - 101, 467 + k * 49, u, v, C, 1.7, layers * 0.8)
          disk(u, v, 13, [Y, G, C, L, P][i], layers)
        }
      }
    })
    label('GPUs', x, 754, 55, G, win(t, 244, 255, 1.6), it)
  })
  scope(a * (1 - b), () => {
    label('Gradient descent', 1396, 211, 54, Y, 1)
    for (let j of [0, 1]) {
      let y = 368 + 227 * j
      label(j ? 'Stochastic' : 'Batch', 1396, y, 55, j ? G : Y, 1, it)
      for (let i = 0; i < 11; i++)
        disk(1160 + i * 47, y + 78, 12, j && i !== Math.floor((t - 252) * 1.2) % 11 ? C : j ? G : Y)
    }
  })
  scope(b, () => {
    label('Matrices', 575, 277, 55, Y, 1, it)
    label('Vectors', 1345, 277, 55, G, 1, it)
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 4; j++) {
        let q = E(t, 290 + i * 0.25 + j * 0.16, 291.4 + i * 0.25 + j * 0.16)
        box(419 + i * 65, 372 + j * 63, 50, 48, grad(418, 425, 730, 660, Y, coral), q, 3)
        if (i === 4) box(1319, 372 + j * 63, 50, 48, grad(1319, 428, 1320, 665, G, C), q, 3)
      }
    label('Friday TA lectures', 960, 787, 60, P, p, it)
  })
}
const Hue = C
function mapping(t, y, scale = 1) {
  for (let [w, x, k] of [
    ['h', -279, 358.51],
    ['X', -128, 361.64],
    ['arr', 52, 363],
    ['y', 247, 364.32]
  ])
    write('a' + w, 960 + x * scale, y, 120 * scale, t, k, k + 0.92)
}
function example(t) {
  const f = E(t, 371, 376),
    g = E(t, 401, 405),
    r = E(t, 413, 415)
  label('Hypothesis', 960, 436 + 202 * E(t, 356.8, 359.1), 59, W, win(t, 354.25, 372.3, 1.7), it)
  mapping(t, 465 - 191 * f, 1.13 - 0.29 * f)
  scope(f, () => {
    let p = E(t, 391, 396)
    scope(1 - E(t, 401, 402.12), () => {
      pet(406, 581, 1.12, t, 0)
      pet(797, 581, 1.12, t, 1)
      label('Images', 595, 797, 58, Y, 1, it)
      arrow(996, 572, 1199, 572, C, 6)
      label('cat     dog', 1478, 472, 59, G, E(t, 379, 382))
      label('horse     person', 1478, 573, 50, W, E(t, 382, 384))
      label('building', 1478, 674, 50, W, E(t, 384, 386))
      label('Labels', 1478, 797, 58, G, 1, it)
    })
    scope(E(t, 401.97, 404.05), () => {
      label('Text', 473, 475, 57, Y, 1 - r)
      arrow(731, 475, 1186, 475, C, 5, 1 - r)
      label('positive  /  negative', 1458, 475, 51, G, 1 - r)
      const h = 682 - 125 * r
      label('House data', 473, h, 57, Y)
      arrow(731, h, 1186, h, C, 5)
      label('Price', 1458, h, 59, G, E(t, 414, 415.9))
      label('Real number', 1458, 725, 49, W, E(t, 421, 423), it)
    })
  })
}
function train(t) {
  label('Training set', 960, 442 - 209 * E(t, 431, 434), 58, W, win(t, 429.7, 435.7, 1.2), it)
  const k = E(t, 452.6, 455),
    q = E(t, 461.95, 463.65),
    r = E(t, 466, 467.54)
  scope(1 - k, () => {
    for (let i of [0, 1]) {
      let x = 567 + i * 781,
        show = E(t, 433 + i * 0.7, 436 + i * 0.7)
      scope(show, () => {
        pet(x - 124, 457, 1.03, t, i)
        arrow(x + 66, 456, x + 167, 456, C, 5, E(t, 438, 441))
        label(i ? 'dog' : 'cat', x + 263, 456, 57, G, E(t, 442.2 + i * 5.1, 444.7 + i * 5.1), it)
        write('ax0', x - 124, 707, 91, t, 439.5, 440.3)
        write('ay0', x + 263, 707, 91, t, 441, 441.7)
      })
    }
  })
  write('atrain', 960, 299, 103, t, 453.7, 458)
  scope(1 - r, () => {
    for (let [i, id] of ['ex1', 'exn'].entries()) {
      let x = 562 + 796 * i,
        a = i ? 460.28 : 458.5
      write('a' + id, x, 546, 82, t, a, a + 1.48, i ? 1 - q : 1 - E(t, 461.95, 462.88))
      write(i ? 'aexj' : 'aexi', x, 546, 82, t, 462.8 + i * 0.78, 464 + i * 0.78)
    }
  })
  write('aelemX', 580, 536, 91, t, 467, 469.7)
  write('aelemY', 1340, 536, 91, t, 469.4, 471.7)
  write('aindex', 960, 759, 75, t, 471.5, 474)
}
function general(t) {
  const k = E(t, 518.3, 521.3),
    newX = E(t, 529, 534),
    s = E(t, 551, 558),
    w = E(t, 566, 578),
    z = E(t, 589, 593)
  if (t < 611.08) mapping(t, 131, 0.92)
  const ys = [-120, 0, 120],
    xx = 960
  scope((1 - E(k, 0.08, 0.71)) * E(t, 487.57, 488.08), () => {
    for (const x of [477, 1443]) {
      c.beginPath()
      c.ellipse(x, 487, 172, 237, 0, 0, 2 * PI)
      stroke(x === 477 ? Y : G, 5)
      for (let dy of ys) disk(x, 487 + dy, 19, x === 477 ? Y : G)
    }
    for (let i = 0; i < 3; i++) {
      const a = 487 + ys[i],
        b = 487 + ys[(i + 1) % 3]
      let h = E(t, 488 + i * 0.85, 489.9 + i * 0.85)
      if (!h) continue
      // Keep each arrow fixed at its input while its endpoint moves to the next candidate.
      let v = b,
        reach = 1416
      for (let j = 0; j < 3; j++) {
        const clock = 497 + 3 * j + 0.09 * (i - 1)
        const r = E(t, clock - 0.55, clock + 0.55)
        const target = 487 + ys[(i + j + 2) % 3]
        reach -= (51 + 31 * i) * 4 * r * (1 - r)
        v = mix(v, target, r)
      }
      c.beginPath()
      c.moveTo(504, a)
      c.bezierCurveTo(855, a, 1072, v, reach - 47, v)
      stroke([C, L, P][i], 5, h)
      arrow(reach - 48, v, reach, v, [C, L, P][i], 5, h)
    }
    label('Good prediction?', 960, 805, 61, W, E(t, 502, 504), it)
  })
  scope(k, () => {
    const f = E(t, 541.3, 545)
    scope(1 - s, () => {
      for (let i of [0, 1]) {
        let x = 457 + 315 * i
        pet(x, 393, 0.73, t, i)
        label(i ? 'dog' : 'cat', x, 562, 47, G, E(k, 0.53, 0.97) * (1 - E(s, 0.06, 0.47)))
      }
      label('Training set', 612, 749, 50, C, 1, it)
      line(960, 300, 960, 752, W, 3)
      scope(newX, () => {
        pet(1350, 443, 1.13, t, 0, true)
        label('cat', 1350, 663, 60, G, E(t, 537.4, 538.6))
        label('New image', 1350, 761, 50, Y, 1, it)
      })
    })
    scope(s, () => {
      for (let j = 0; j < 6; j++)
        for (let i = -3; i <= 3; i++) {
          let x = 575 + j * 154,
            y = 490 + i * 63,
            active = Math.abs(i) > 1 || j >= 3 ? w : 1
          if (j > 0)
            for (let h = -3; h <= 3; h++) {
              let a = j >= 3 || Math.max(Math.abs(i), Math.abs(h)) > 1 ? w : active
              line(x - 154, 490 + h * 63, x, y, C, 2, 0.46 * a)
            }
        }
      for (let j = 0; j < 6; j++)
        for (let i = -3; i <= 3; i++) {
          let x = 575 + j * 154,
            y = 490 + i * 63,
            active = Math.abs(i) > 1 || j >= 3 ? w : 1
          disk(x, y, 16, [C, B, P, L, Y, G][j], active)
        }
      label('Weights', 960, 815, 51, Y, E(t, 572, 574) * (1 - E(t, 589, 590.63)), it)
      label('Labels', 960, 815, 53, G, E(t, 590.48, 592.68), it)
      line(872, 815, 872 + 176 * E(t, 591, 593), 815, coral, 5, win(t, 591, 597, 0.8))
    })
  })
}
function terms(t) {
  const r = E(t, 625, 630),
    a = E(t, 638, 642)
  if (t >= 612.77) mapping(t, 144, 1.04)
  for (let i of [0, 1]) {
    let x = i ? 1396 : 524,
      q = i ? r : 1
    scope(q, () => {
      label(i ? 'Discrete' : 'Continuous', x, 326, 60, i ? G : Y, 1, it)
      if (i) {
        for (let j = 0; j < 5; j++) disk(x + 109 * (j - 2), 490, 26, [G, C, Y, P, L][j])
      } else {
        arrow(x - 264, 490, x + 269, 490, Y, 5)
        disk(x + 167 * sin(0.94 * t), 490, 19, W)
      }
      label(i ? 'Classification' : 'Regression', x, 648, 62, W, 1, bold)
      label(i ? 'Next word' : 'Price', x, 773, 48, i ? G : Y, i ? a : 1, it)
    })
  }
}
function draw(t) {
  // The same map survives the classifier example and the change of scale.
  if (t >= 611.08 && t < 612.77) {
    const p = E(t, 611.08, 612.77)
    mapping(t, 131 + 13 * p, 0.92 + 0.12 * p)
  }
  for (const [a, b, f] of [
    [-2, 84.1, opening],
    [83, 196.68, intro],
    [195, 355, topic],
    [354, 430.6, example],
    [429.66, 487.9, train],
    [486.9, 612.03, general],
    [611.82, 655, terms]
  ])
    if (t >= a && t < b) scope(win(t, a, b, 0.95), () => f(t))
}
module.exports = { init, draw }
