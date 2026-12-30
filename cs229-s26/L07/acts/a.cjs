'use strict'
// Spring 2026, fRM41w9jzQo, lecture opening up to the regression board.
const {
  c,
  T,
  W,
  C,
  B,
  G,
  Y,
  P,
  L,
  O,
  M,
  R,
  K,
  book,
  E,
  mix,
  win,
  scope,
  stroke,
  line,
  arrow,
  brace,
  label,
  ring,
  disk,
  curve,
  tip,
  init: load,
  put,
  row,
  item,
  render,
  eq,
  move,
  bounds,
  under,
  mark,
  enclose,
  per,
  note,
  frame,
  sumLoss
} = require('./opt.cjs')
const { PI, min, max, cos, sin } = Math
const { Path2D } = require('@napi-rs/canvas')
const strokes = {
  ' ': [28, ''],
  I: [46, 'M8 6Q25 6 47 3 M29 7Q24 50 18 75 M2 77Q21 74 40 73'],
  "'": [17, 'M9 2Q10 9 5 18'],
  a: [50, 'M41 40C21 15 -7 67 11 73 Q30 79 42 34 Q28 87 50 67'],
  s: [46, 'M38 40 C49 21 9 28 9 43 C9 54 35 51 34 65 C32 79 4 81 4 64'],
  l: [28, 'M15 4 C26 -13 -16 106 26 66'],
  r: [41, 'M11 33 L5 76 C15 45 32 18 38 41'],
  m: [73, 'M9 34 L4 75 C22 24 39 19 31 56 L28 75 C44 25 66 16 60 53 Q54 85 69 68'],
  t: [38, 'M23 8C9 51 2 94 32 68 M2 36Q19 33 37 34'],
  h: [50, 'M19 1Q10 32 4 75 C20 31 44 21 38 53 Q32 81 48 68'],
  i: [24, 'M10 36 Q3 74 10 74 Q15 76 21 68 M13 14 L14 11'],
  n: [50, 'M10 34 L4 75 C16 33 46 15 39 50 Q32 87 48 67'],
  k: [51, 'M18 1Q10 32 4 75 M40 33C33 46 18 49 9 56 C28 54 28 81 48 71'],
  g: [49, 'M39 41C20 8 -6 72 11 74Q31 80 41 34 C39 72 24 123 3 106 Q-6 100 13 91L50 70'],
  o: [46, 'M30 35C17 16 -10 75 16 75C41 75 46 21 25 37Q25 50 46 45'],
  d: [52, 'M39 44 C22 13 -7 69 12 75 Q34 79 50 1 Q24 98 50 67'],
  e: [48, 'M5 55 C20 55 41 45 35 36 C27 25 5 39 5 59 C5 80 27 79 44 63'],
  x: [46, 'M9 35Q17 42 39 75 M39 36Q31 43 5 75'],
  '?': [42, 'M5 18 C18 -15 61 7 30 33 Q13 49 14 56 M11 74L12 72']
}
for (const l of Object.values(strokes)) if (l[1]) l[2] = new Path2D(l[1])
function hand(text, x, y, s, t, a, b, col) {
  if (t <= a) return
  const total = [...text].reduce((acc, l) => acc + strokes[l][0] + 4, 0)
  c.save()
  c.translate(x - (total * s) / 2, y - 38 * s)
  c.scale(s, s)
  c.transform(1, 0, -0.08, 1, 0, 0)
  c.strokeStyle = col
  c.lineWidth = 6
  let clock = ((t - a) / (b - a)) * total
  for (const l of text) {
    if (clock <= 0) break
    const [step, d, p] = strokes[l]
    if (p) c.stroke(clock > step ? p : new Path2D(d).trim(0, clock / step, false))
    c.translate(step + 4, 0)
    clock -= step + 4
  }
  c.restore()
}
const extra = {
  rd: [T`\mathbb R^d`, C, -0.1],
  tspace: [T`\mathbb R^d`, Y, -0.1],
  real: [T`\mathbb R`, G, -0.07],
  colon: [':', W],
  a1: ['a_1', B, 0.085],
  a2: ['a_2', B, 0.085],
  gradJ: [T`\nabla_\theta J`, O],
  v1: ['x_1^{(i)}', C, -0.025],
  dplus: [T`\theta_{d+1}`, Y, 0.04],
  tsq: [T`\theta_1^2`, Y, -0.03],
  q: ['?', W],
  lb: [T`\big\{`, W],
  rb: [T`\big\}_{i=1}^{n}`, W],
  set: [T`\{(x^{(i)},y^{(i)})\}_{i=1}^n`, W],
  tt: ['t', L],
  zi: ['z_i', L],
  xxi: ['x_i^2', C],
  subi: ['1', Y],
  noni: ['(i)', Y],
  sqr: ['2', C],
  iseq: ['=', W]
}
for (let i of [1, 2, 3, 4, 'd']) {
  extra['x' + i] = ['x_' + i, C, 0.08]
  extra['s' + i] = ['x_' + i + '^2', C, -0.015]
  extra['z' + i] = ['z_' + i, L, 0.08]
  extra['t' + i] = [T`\theta_` + i, Y, 0.01]
}
const init = () => load(extra)
const head = 'ht left x right eq ',
  lin = 't1 x1 plus t2 x2 plus dots plus td xd'
const first = head + lin,
  second = first.replace('x1', 's1').replace('x2', 's2').replace('xd', 'sd'),
  third = first.replace('x1', 'z1').replace('x2', 'z2').replace('xd', 'zd')
const loss = 'Ji theta eq left yi sub ht left xi right sq'
function pen(x, y, u, v, t, a, b, col, w = 4, fade = 1) {
  const r = E(t, a, b)
  if (r > 0) line(x, y, mix(x, u, r), mix(y, v, r), col, w, fade)
}
function neuron(x, y, k, col, t, a, lambda = 1) {
  const r = 65 * lambda
  disk(x, y, r + 2, K)
  ring(x, y, r, col, 5 * lambda, 1, E(t, a, a + 0.95))
  put(k, x, y + (k === 'y' ? 5 : 4) * lambda, 77 * lambda, t, a + 0.19, a + 1.23)
}
// Same four inputs and two hidden activations the lecturer draws at 44:29.
// A moving edge represents the reverse dependency, never a decorative particle.
function net(t, time = 0) {
  const single = win(t, 21.7, 46.1, 3.7),
    compact = 1 - 0.32 * single
  const ux = [350, 755, 1165, 1570].map(x => mix(x, 960, single * 0.23))
  const ax = [638, 1282].map(x => mix(x, 960, single * 0.4))
  const top = 129 + 38 * single,
    bottom = 720 - 48 * single,
    mid = 425
  const width = 64 * compact
  function edge(x, y, u, v, a, back, colour) {
    const length = Math.hypot(u - x, v - y),
      r = width / length
    const p = [mix(x, u, r), mix(y, v, r)],
      q = [mix(u, x, r), mix(v, y, r)]
    pen(...p, ...q, t, a, a + 1.41, colour, 4.6)
    const reverse = E(t, back, back + 2.18)
    if (reverse > 0)
      scope(win(t, back, 68.84, 0.68), () =>
        arrow(...q, mix(q[0], p[0], reverse), mix(q[1], p[1], reverse), O, 5.6, 1, 17)
      )
  }
  const hide = 1 - win(t, 21.94, 45.87, 1.33)
  scope(hide, () => {
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 2; j++)
        edge(ux[i], bottom, ax[j], mid, 7.37 + 0.37 * i + 0.65 * j, 61.12 + 0.62 * j + 0.31 * i, C)
    for (let j = 0; j < 2; j++) edge(ax[j], mid, 960, top, 12.11 + 0.79 * j, 57.71 + 0.84 * j, Y)
    for (let j = 0; j < 2; j++) neuron(ax[j], mid, 'a' + (j + 1), B, t, 10.04 + 1.15 * j, compact)
  })
  for (let i = 0; i < 4; i++) neuron(ux[i], bottom, 'x' + (i + 1), C, t, 1.49 + 0.98 * i, compact)
  neuron(960, top, 'y', G, t, 14.14, compact)
  scope(win(t, 23.04, 44.01, 1.21), () => {
    for (let i = 0; i < 4; i++)
      pen(ux[i], bottom - 50, 960 + (ux[i] - 960) * 0.5, 517, t, 24.07 + i * 0.34, 25.8 + i * 0.31, C)
    pen(960, 341, 960, top + 60, t, 30.23, 32.09, G)
    const r = win(t, 32.8, 42.6, 1.94),
      a = row('ht left x right', 960 - 404 * r, mid, 124 - 25 * r)
    render(a, t, 26.72, 30.4)
    scope(E(r, 0.93, 1), () => {
      const q = row('eq ' + lin, 1173, mid, 98, 926)
      render(q, t, 33.82, 38.21)
    })
  })
  put('gradJ', 1396, top, 88, t, 59.76, 62.21, 1 - E(t, 67.72, 69.35))
}
function slate(x, y, s, w, h, alpha = 1) {
  scope(alpha, () => {
    c.beginPath()
    c.rect(x - (w * s) / 2, y - (h * s) / 2, w * s, h * s)
    stroke(M, 3.6)
  })
}
function place(x, y, s, fn) {
  c.save()
  c.translate(x, y)
  c.scale(s, s)
  c.translate(-960, -436)
  fn()
  c.restore()
}
function boards(t) {
  const back = E(t, 70.55, 75.2),
    swap = E(t, 81.59, 84.25),
    shelf = E(t, 94.73, 100.65),
    zoom = E(t, 131.91, 135.1)
  const pan = 960 - 413 * shelf,
    cy = 436 + 268 * shelf
  const size = mix(mix(1, 0.76, back), 0.326, shelf)
  const width = 1720,
    height = 765
  // The first network is literally carried off with the previous slide.
  scope(1 - zoom, () => {
    const off = pan - width * size * 1.09 * swap
    if (swap < 1) {
      scope(1 - swap, () => {
        slate(off, cy, size, width, height, back)
        place(off, cy, size, () => net(t))
      })
    }
    if (shelf > 0.62)
      for (let col = 0; col < 2; col++)
        for (let r = 0; r < 3; r++) {
          if (!col && r === 2) continue
          const u = pan + col * 826,
            v = cy - (2 - r) * 268
          slate(u, v, 0.326, width, height, E(shelf, 0.62 + 0.036 * (r + col), 0.791 + 0.05 * (r + col)))
          if (col === 1 && r === 1) scope(E(t, 100.77, 105), () => place(u, v, 0.326, () => net(69.68)))
        }
  })
  const newX = pan + width * size * 1.09 * (1 - swap)
  if (t > 81.59) {
    scope(swap * (1 - zoom), () => {
      slate(newX, cy, size, width, height)
      place(newX, cy, size, () => {
        eq('gradJ', 960, 370, 182)
        label('Backpropagation', 960, 601, 87, W)
        under({ x: 960, y: 621, h: 71, w: 650 }, t, 106, 114.23, Y)
      })
    })
  }
  // The spoken aside refers to the six physical whiteboards at 109 s.
  // Keep the three ideas actually on them, and let unwritten panels stay empty.
  scope(E(shelf, 0.64, 0.91) * (1 - zoom), () => {
    const p = E(t, 111.18, 115.69),
      q = E(t, 122.48, 127.73)
    place(pan, cy - 268, 0.326, () => {
      if (t < 132.2) eq('ht left x right', 960, 338, 167)
      label('Supervised learning', 960, 566, 96, W)
    })
    if (p > 0)
      place(pan + 826, cy - 536, 0.326, () =>
        put('q', 960, 436, 258, t, 111.42, 113.28, 1 - E(t, 119.5, 121.56))
      )
    if (q > 0)
      place(pan + 826, cy, 0.326, () => eq('t upd t sub eta grad J theta', 960, 436, 120, t, 122.66, 127.52))
  })
  const d = E(t, 132.2, 138.2)
  if (t >= 132.2)
    place(mix(547, 960, d), mix(436, 417, d), mix(0.326, 0.71, d), () =>
      eq('ht left x right', 960, 338 + 98 * d, 167)
    )
}
// Model terms keep their x positions as the instructor substitutes the z's.
// Rotate the two expressions back into view when the student points up.
function expression(t) {
  const shrink = E(t, 183.57, 190.16),
    intro = E(t, 155.03, 161.61)
  const root = E(t, 242.57, 248.01)

  const back = E(t, 418.84, 424.6),
    insist = E(t, 451.65, 456.75)
  const lscale = 105 - 17 * shrink - 10 * root,
    ly = 417 - 136 * intro - 144 * shrink
  const src = row('ht left x right', 960, 417, 167 * 0.71)
  const target = row(first, 960, ly, lscale, 1598)
  const square = row(second, 960, 419 - 61 * root - 116 * back, 86 + 9 * back, 1572)
  const zrow = row(third, 960, square[0].y + 0.006 * square[0].s, 86 + 9 * back, 1572)
  const headMotion = E(t, 155.85, 163.57)
  const uv = 1 - E(t, 240.8, 245.92),
    hideLinear = 1 - E(t, 261.84, 265.79)
  scope(hideLinear, () => {
    for (let i = 0; i < 4; i++) move(src[i], target[i], headMotion, i === 0 ? -15 : -11)
    under(src[0], t, 144.1, 147.06, Y)
    under(src[2], t, 146.5, 149.24, C)
    render(target.slice(4, 7), t, 164.91, 168.56)
    render(target.slice(7, 10), t, 168.39, 171.15)
    render(target.slice(10), t, 170.75, 175.45)
    scope(1 - E(t, 155.32, 158.35), () => hand('linear', 960, 573, 1.08, t, 151.42, 153.57, W))
    const d = E(t, 179.23, 181.91)
    const vert = 520 + 21 * d - 256 * shrink
    eq('x in rd', 960 - 294 * d, vert, 75 - 17 * shrink, t, 174.14, 177.86, uv)
    eq('t in tspace', 960 + 294, vert, 75 - 17 * shrink, t, 178.45, 182.16, uv)
    for (const j of [5, 8, 13]) enclose(target[j], t, 191.04 + 0.07 * j, 198.48, Y, 4, 17, 19)
    for (const j of [6, 9, 14]) under(target[j], t, 194 + 0.065 * j, 200.3, C)
    scope(1 - E(t, 196.44, 198.24), () => hand('nonlinear', 960, 567, 1.08, t, 183.11, 187.31, W))
  })

  const toz = win(t, 227.47, 245.83, 2.03) + win(t, 379.93, 392.84, 2.64) + E(t, 463.84, 467.37)
  const reveal = 1
  scope(reveal, () => {
    const go = E(t, 197.54, 199.58)
    for (let j = 0; j < square.length; j++) {
      const a = square[j],
        b = zrow[j],
        change = [6, 9, 14].indexOf(j)
      const s = [198.37, 200.04, 201.72, 202.37, 203.61, 204.57, 205.08, 205.63, 206.15, 206.86]
      if (j < 5) {
        if (t > 196) move(target[j], a, go, -2, E(go, 0.65, 1))
      } else if (change < 0) {
        const jts = s[j - 5],
          duration = j === 5 ? 1.31 : 1.12
        if (toz > 0) move(a, b, toz)
        else item(a, t, jts, jts + duration)
      } else {
        const ta = s[j - 5],
          sinks = win(t, 222.12, 246.8, 1.49) + win(t, 375.83, 392.82, 1.71) + E(t, 461.93, 463.74)
        const y0 = a.y + 172
        const next = { ...b, x: a.x, y: y0, s: a.s * 0.88 }
        const start = [222.51, 224.54, 226.12][change]
        if (toz === 0) item(a, t, ta, ta + 1.48)
        else
          put(
            a.k,
            mix(a.x, next.x, toz) - 49 * sin(PI * toz) * E(toz, 0.27, 0.48),
            mix(a.y, y0 + 1, toz),
            a.s * (1 - 0.21 * toz)
          )
        const middle = a.y + 83
        const sp = E(t, start - 0.36, start + 0.33)
        if (sp > 0 && sinks > 0)
          scope(sinks * sp, () => {
            const dir = toz > 0.5 ? -1 : 1
            const visible = E(Math.abs(toz - 0.5), 0.34, 0.5)
            if (visible) arrow(a.x, middle - 22 * dir, a.x, middle + 17 * dir, L, 3.8, visible, 12)
            if (toz > 0)
              put(
                b.k,
                mix(next.x, b.x, toz) +
                  (70 + 25 * (1 - E(toz, 0.38, 0.49))) * sin(PI * toz) * (1 - E(toz, 0.63, 0.89)),
                mix(next.y, b.y, toz),
                mix(next.s, b.s, toz)
              )
            else item(next, t, start, start + 0.93)
          })
        if (j === 6) {
          enclose(a, t, 221.72, 227.72, R, 4, 14, 19)
          enclose(a, t, 353.74, 361.3, R, 4, 14, 19)
          enclose(a, t, 375.43, 379.99, R, 4, 14, 19)
          enclose(a, t, 424.41, 430.22, Y, 4, 14, 19)
          enclose(a, t, 448.01, 452.93, R, 4, 14, 19)
          enclose(a, t, 461.04, 464.02, R, 4, 14, 19)
        }
      }
    }
    for (let j of [5, 8, 13]) {
      enclose(zrow[j], t, 231.01 + (j - 5) * 0.21, 237.44, Y, 4, 17, 19)
      under(zrow[j], t, 383.54, 388.92, Y)
      under(zrow[j], t, 469.26, 474.56, Y)
    }
    for (let j of [6, 9, 14]) {
      under(zrow[j], t, 237.35, 242.88, L)
      under(zrow[j], t, 381.53, 386.96, L)
    }
    scope(1 - E(t, 241.77, 243.57), () => hand('linear', 960, 731, 1.04, t, 228.06, 229.78, W))
    if (t > 349) scope(1 - E(t, 390.12, 391.37), () => hand('linear', 960, 178, 1.02, t, 384.27, 386.22, W))
  })
  radical(t, back)
  if (t > 415) {
    scope(win(t, 422.21, 457.75, 1.47), () => {
      const a = eq('dplus x1', 960, 605, 111, t, 439.36, 442.68)
      put('q', 1228, 602, 94, t, 442.41, 443.28)
      const b = bounds(square, 5, 6)
      const end = [a[0].x - 39, 515]
      const q = [[b.x, b.y + 85], [b.x, 458], [end[0] - 35, 407], end],
        f = E(t, 444.8, 447.3)
      curve(q, M, 4, 1, f)
      if (f > 0) tip(q, M, 15, 1, f)
      const mid = bounds(a)
      if (t > 453.57) {
        pen(mid.x - mid.w * 0.66, mid.y + 76, mid.x + mid.w * 0.66, mid.y - 76, t, 453.68, 454.83, R, 6)
      }
    })
    for (let i of [5, 6, 8, 9, 13, 14]) under(square[i], t, 457 + 0.15 * (i - 5), 461.04, i % 3 === 0 ? C : Y)
    if (t > 465.15) hand('linear', 960, 671, 1.06, t, 469.44, 471.91, W)
  }
}
function general(t) {
  const shrink = E(t, 295.44, 299.75)
  place(960, 490 - 326 * shrink, 0.78 - 0.418 * shrink, () => net(69.9))
  scope(1 - E(t, 294.26, 297.2), () => eq('ht left x right', 960, 118, 91, t, 284.21, 288.34))
}
function radical(t, back) {
  if (t < 246.04 || back === 1) return
  const z = E(t, 355.84, 361.18),
    u = E(t, 242.57, 250.85)
  const x = 960,
    y = 717 - 28 * z,
    sz = 84
  const q = row('ht left x right eq tsq x1 plus t2 x3 plus dots', x + 53, y, sz, 1471)
  const v = q[5]
  let l = v.x - v.w / 2 - 18
  const tail = q.at(-1)
  for (let j = 0; j <= 4; j++) q[j].x -= 97
  const r = tail.x + tail.w / 2 + 20
  scope(1 - back, () => {
    render(q.slice(0, 5), t, 246.21, 250.19)
    render(q.slice(5, 7), t, 250.15, 253.56)
    render(q.slice(7, 10), t, 253.5, 256.82)
    render(q.slice(10), t, 256.7, 258.92)
    const pts = [
      [l - 76, y],
      [l - 56, y - 14],
      [l - 31, y + 59],
      [l, y - 78],
      [r, y - 78]
    ]
    for (let k = 0; k < 4; k++)
      pen(...pts[k], ...pts[k + 1], t, 249.56 + 0.29 * k, k === 3 ? 254.87 : 249.86 + 0.29 * k, W, 4)
    enclose(q[5], t, 259.11, 264.32, Y, 4, 14, 19)
    enclose(q[5], t, 359.64, 366.72, Y, 4, 14, 19)
    enclose(q[5], t, 368.04, 373.42, Y, 4, 14, 19)
    under(bounds(q, 5, 11), t, 390.6, 398.26, O)
    enclose({ ...bounds(q, 5, 11), y }, t, 405.39, 412.85, R, 13, 15, 24, -0.008)
    under(q[5], t, 415.13, 419.38, Y)
  })
}
function dataset(t) {
  const slide = E(t, 321.87, 326.67),
    shift = E(t, 485.1, 490.56),
    reg = E(t, 493.36, 502.13)
  const pick = E(t, 329.48, 334.07),
    f = 1 - E(t, 600.94, 608.87)
  const edge = E(t, 478.19, 485.09),
    top = 385 - 159 * slide - 75 * reg
  const x = 1190 - 553 * slide,
    X = 960 + 368 * slide
  const tokens = row('lb left xi comma yi right rb', x, top, 116 - 19 * slide - 16 * reg)
  const a = row('xi in rd', X, top, 96 - 15 * reg)
  const hot = win(t, 334.1, 338.99, 0.78)
  const first = win(t, 340.66, 347.49, 1.12)
  scope(f, () => {
    render(tokens.slice(0, 1), t, 306.24, 307.66, 1 - E(t, 600.94, 602.57))
    if (t < 400) render(tokens.slice(1, 6), t, 308.16, 315.76)
    render(tokens.slice(6), t, 318.33, 323.89, 1 - E(t, 600.94, 602.57))
    render(a, t, 325.41, 329.24)
    under(tokens[2], t, 317.28, 320.22, C)
    under(tokens[4], t, 319.21, 321.57, G)
    const hi = tokens[6]
    enclose({ ...hi, x: hi.x + 0.154 * hi.w, w: hi.w * 0.695 }, t, 321.98, 325.13, W, 5, 15, 22)
    scope(1 - E(t, 320.49, 322.02), () =>
      hand('dataset', 960 - 471 * E(t, 302.83, 306.54), 385, 1.13, t, 299.68, 304.14, W)
    )
    note('Supervised learning', 960, 614, 61, W, t, 311.05, 315.32, 1 - E(t, 326.61, 329.94))
    if (t < 400) {
      const center = { x: 960, y: 565, s: 172 }
      const tr = E(t, 332.4, 335.46)
      if (t > 332.4)
        scope(tr, () => {
          const actual = { ...a[0], x: 960, y: 554, s: 182 }
          if (t < 338.01) move(a[0], actual, tr, 65, 1 - E(t, 337.7, 338.01))
          if (t > 337.82) put('v1', 960, 554, 182, t, 337.82, 338.46)
          const tag = win(t, 333.94, 337.95, 0.4) + E(t, 346.25, 347.39)
          scope(tag, () => {
            const m = E(t, 338.58, 339.46)
            const scale = mix(a[0].s, 182, tr) / 182
            const u = mix(a[0].x, 960, tr) + 57 * scale
            const v = mix(a[0].y, 554, tr) + 260 * tr * (1 - tr) - (23 + 36 * m) * scale
            enclose({ x: u, y: v, w: 122 * scale, h: 130 * scale }, t, 334.07, 352.95, Y, 11, 14, 45)
            pen(u + 83, v, 1242, 449, t, 334.83, 335.44, Y)
            note('example', 1403, 448, 59, Y, t, 335.02, 336.54)
          })
          scope(win(t, 338.64, 347.14, 0.5), () => {
            mark({ x: 979, y: 634, w: 66, h: 93 }, t, 338.76, 347.14, O, 11)
            pen(922, 642, 767, 719, t, 339.08, 340.16, O)
            note('coordinate', 566, 714, 59, O, t, 339.67, 341.67)
          })
        })
    }
  })
  if (t > 400) {
    const final = E(t, 609.07, 620.96),
      q = row('left xi comma yi right', 960, 225, 93)
    q.forEach((p, i) => move(tokens[i + 1], p, 1 - f, 0))
  }
}
function regression(t) {
  const fit = E(t, 507.82, 512.33),
    y = 413 - 90 * fit - 34 * E(t, 539.79, 544.88)
  const s = E(t, 520.36, 524.43),
    r = E(t, 538.45, 543.91),
    j = E(t, 553.32, 558.26)
  const moveDown = E(t, 585.63, 591.03),
    q = E(t, 603.14, 609.91)
  const final = E(t, 611, 620.39)
  scope(1 - E(t, 602.63, 605.01), () => {
    const data = eq('yi in real', 960 - 424 * fit, y, 88 - 16 * j, t, 504.51, 509.56)
    const m = eq('ht colon rd to real', 1321, y, 86 - 15 * j, t, 510.21, 519.66)
    under(data[0], t, 505.67, 510.99, G)
    under(m[2], t, 514.27, 517.45, C)
    under(m[4], t, 517.22, 520.47, G)
    const v = E(t, 536.66, 542.54)
    const a = 960 - 391 * v,
      wordY = 573 - 129 * j
    note('Cost', a - 178, wordY, 66, W, t, 521.16, 524.11, 1 - E(t, 550.4, 552.26))
    note('/', a - 85, wordY, 58, M, t, 523.54, 524.3, 1 - E(t, 550.4, 552.26))
    note('loss', a + 3, wordY, 66, P, t, 524.04, 525.37)
    note('function', a + 198, wordY, 66, W, t, 525.08, 528.75)
    note('Mean-squared loss', 1348, wordY, 64, P, t, 537.03, 550.67)
    under({ x: a - 175, y: wordY, w: 136, h: 64 }, t, 529.98, 532.86, W)
    under({ x: a + 3, y: wordY, w: 103, h: 64 }, t, 526.05, 529.56, P)
  })
  const base = row(loss, 960, 654 - 72 * moveDown, 86 - 10 * moveDown)
  const last = row(loss, 960, 451, 77)
  const loc = base.map((p, i) => ({
    ...p,
    x: mix(p.x, last[i].x, q),
    y: mix(p.y, last[i].y, q),
    s: mix(p.s, last[i].s, q)
  }))
  render(loc.slice(0, 2), t, 555.49, 559.82)
  under(loc[1], t, 559.46, 564.43, Y)
  render(loc.slice(2, 5), t, 566.93, 571.64)
  render(loc.slice(5, 10), t, 571.73, 575.92)
  render(loc.slice(10), t, 581.28, 582.99)
  under(bounds(loc, 6, 9), t, 576.04, 579.88, B)
  under(loc[4], t, 579.22, 581.86, G)
  const power = loc[10]
  enclose(
    {
      ...power,
      x: power.x + 0.236 * power.w,
      y: power.y - 0.298 * power.h,
      w: power.w * 0.48,
      h: power.h * 0.42
    },
    t,
    582.36,
    585,
    Y,
    5,
    11,
    13
  )
  if (t > 585.61) {
    scope(1 - q, () => {
      const h = row(sumLoss, 960, 770, 76)
      render(h.slice(0, 3), t, 585.94, 589.37)
      render(h.slice(3, 5), t, 590.44, 594.41)
      for (let i = 0; i < 2; i++) {
        // Repeat the two tokens on the sum line, without crossing its limits.
        item(h[5 + i], t, 593.51 + i * 1.24, 595.1 + i * 1.48)
      }
      under(h[1], t, 598.15, 603.46, Y)
    })
  }
  const name = E(t, 497.97, 503.99),
    k = E(t, 606.47, 609.93)
  label('Regression', 960, 635 + 49 * k, 57, W, E(t, 488.84, 491.14) * (1 - name + k))
  under(bounds(loc, 6, 9), t, 611.42, 615.83, B)
  scope(win(t, 615.36, 621.64, 0.59), () => {
    eq('t1 x1 plus t2 x2 plus dots', 960, 576, 67, t, 615.81, 620.67)
  })
}
function draw(t) {
  if (t < 139.07) {
    scope(1, () => {
      if (t > 78 && t < 105) {
        c.beginPath()
        c.rect(67, 20, 1786, 850)
        c.clip()
      }
      if (t < 70.56) net(t)
      else boards(t)
    })
  }
  if (t < 139.07) return
  const exchange = (u, top, bottom) => {
    if (u === 0) {
      top()
      return
    }
    if (u === 1) {
      bottom()
      return
    }
    // The whiteboards run on a vertical track. Each retains its own ink.
    for (const [p, fn] of [
      [-u, top],
      [1 - u, bottom]
    ])
      scope(1, () => {
        c.beginPath()
        c.rect(51, 12, 1818, 860)
        c.clip()
        c.translate(0, p * 861)
        fn()
      })
  }
  if (t < 270.2) {
    exchange(
      E(t, 267.84, 270.2),
      () => expression(min(t, 266.11)),
      () => general(t)
    )
  } else if (t < 310.25) {
    scope(1 - E(t, 302.16, 305.51), () => general(t))
    if (t >= 299.67) dataset(t)
  } else if (t < 353.82) {
    exchange(
      1 - E(t, 351.41, 353.82),
      () => expression(max(t, 355.03)),
      () => dataset(t)
    )
  } else if (t < 479.91) {
    exchange(
      E(t, 476.12, 479.91),
      () => expression(t),
      () => dataset(t)
    )
  } else {
    dataset(t)
    regression(t)
  }
}
module.exports = { init, draw }
