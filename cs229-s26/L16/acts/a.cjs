'use strict'
const {
  c,
  T,
  W,
  Y,
  B,
  C,
  G,
  L,
  O,
  M,
  R,
  K,
  P,
  mix,
  E,
  win,
  pulse,
  scope,
  line,
  arrow,
  brace,
  disk,
  stroke,
  label,
  box: rect,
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
  per,
  note,
  frame,
  axes,
  cross,
  loop,
  plot,
  curve,
  tip,
  at,
  view,
  bezier,
  frac,
  transit,
  seeded,
  gauss
} = require('./mdp.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math
const { bot } = require('./tape.cjs')
const { hand } = require('./ink.cjs')
async function init() {
  await load({ llm: ['\\mathrm{LLM}', L], labels: ['y', L], good: ['+', G], bad: ['-', R] })
}
const blink = (t, ...s) => max(0, ...s.map(i => pulse(t, i, 0.236)))
function route(x, y, u, v, r, col = C, w = 5) {
  if (r > 0) arrow(x, y, mix(x, u, r), mix(y, v, r), col, w, min(1, r * 5), 18)
}
function intro(t) {
  const a = E(t, 7, 13.51),
    b = E(t, 29.1, 37.72),
    f = E(t, 49.5, 54.73),
    m = E(t, 66.13, 70.73)
  const x = 901 - 461 * a + 171 * b - 145 * f + 53 * m
  const s = 1.61 - 0.25 * a - 0.22 * f
  const z = 739 - 16 * a - 138 * b + 20 * f + 58 * m
  const look = E(t, 3.62, 5.44) - 1.5 * E(t, 31.75, 33.7) + E(t, 46.6, 49.16)
  bot(x, z, s, {
    travel: (x - 901) / s,
    look,
    lift: 0.33 + 0.42 * E(t, 0.16, 5.82) - 0.69 * a + 0.6 * b - 0.5 * f,
    blink: blink(t, 1.2, 6.48, 12.3, 24.51, 37.92, 48.32, 60.5, 67.75),
    open: 0.89 - 0.81 * E(t, 3.72, 5.44)
  })
  if (a > 0)
    scope(1 - m, () => {
      const r = E(t, 17.65, 20.3),
        j = E(t, 40.14, 43.58) - E(t, 48.2, 50.03)
      put('llm', 1422, 420 - 165 * r, 112, t, 17.21, 19.31)
      for (let i = 0; i < 7; i++) {
        const p = E(t, 20.19 + i * 0.45, 21.18 + i * 0.45)
        const u = 1176 + 80 * i,
          v = 440 + 126 * sin(i * 0.84 - 0.5)
        if (i > 0) {
          const w = v - 126 * sin(i * 0.84 - 0.5) + 126 * sin((i - 1) * 0.84 - 0.5)
          line(u - 80, w, mix(u - 80, u, p), mix(w, v, p), L, 4, p)
        }
        rect(u - 26, v - 24, 52, 48, i % 3 === 1 ? W : L, p, 9)
      }
      note('Robotics', x, z + 92, 69, C, t, 30.34, 32.73)
      note('Reinforcement learning', 1360, 741, 64, G, t, 8.57, 11.38, 1 - E(t, 29.42, 32.65) + j)
      const h = E(t, 57.64, 61.31)
      hand('Policy gradient', 960, 131, 77, Y, t, 57.45, 61.23)
      bezier(692, 170, 487, 248, h, C, 34)
      bezier(1203, 157, 1324, 200, E(t, 62.91, 66.33), L, -9)
    })
}
function heading(t) {
  const a = E(t, 80.38, 86.51),
    b = E(t, 98.72, 101.89)
  const x = 1253 - 293 * a,
    y = 439 - 191 * a
  const h = 1 - E(t, 77.92, 82.7)
  if (h > 0)
    bot(519, 663, 1.14, { alpha: h, look: 0.5, lift: 0.16, blink: blink(t, 71.5, 77.65), open: 0.08 })
  scope(1 - b, () => {
    hand('Reinforcement', x, y - 47, 85, C, t, 70.67, 74.48)
    hand('learning', x, y + 71, 85, C, t, 74.5, 77.53)
    line(x - 214, y + 117, x - 214 + 428 * E(t, 78.26, 79.76), y + 117, C, 4, E(t, 78.26, 79.76))
  })
}
function sequence(t) {
  const a = E(t, 99.34, 105.26),
    b = E(t, 155.55, 159.56),
    d = E(t, 171.08, 175.81) - E(t, 270.24, 273.36) + E(t, 281.66, 286.64)
  const x = 960,
    y = 590 - 412 * a
  hand('Sequential', x - 364, y, 85, C, t, 90.53, 93.29)
  hand('decision making', x + 252, y, 85, Y, t, 93.32, 98.97)
  const m = E(t, 101.86, 103.83),
    s = E(t, 129.73, 131.09)
  line(854, y + 37, 854 + 731 * m, y + 37, Y, 4, m)
  line(347, y + 37, 347 + 471 * s, y + 37, C, 4, s)
  if (t > 104.1)
    scope(1 - d, () => {
      const r = E(t, 105.38, 112.39),
        k = E(t, 116.2, 121.53),
        h = E(t, 122.93, 126.47)
      const j = E(t, 130.51, 138.36),
        z = E(t, 144.48, 145.54),
        p = E(t, 145.48, 146.53),
        q = E(t, 146.85, 148.94)
      const u = 671 - 350 * j + 130 * b,
        v = 612 + 27 * j + 55 * b
      const A = u - 127 * z + 230 * p
      bot(A, v, 0.96 + 0.19 * h - 0.19 * j, {
        look: -z + 2 * p,
        lift: 0.15 + 0.77 * q,
        travel: A - 671,
        blink: blink(t, 113.85, 124.9, 134.19, 148.21, 160.1, 166.2),
        alpha: E(t, 105.57, 108.5) * (1 - E(b, 0.62, 0.99))
      })
      if (j < 1)
        scope(1 - j, () => {
          for (let i of [-1, 1]) {
            const g = i === 1 ? k : 0
            route(870, 548, 1247, 548 + 136 * i, r, i === 1 ? Y : C)
            disk(1302, 548 + 136 * i, 26 * r, i === 1 ? Y : C)
            if (g > 0) bezier(1344, 548 + 136 * i, 1526, 548 + 136 * i - 79, g, G, 20)
          }
        })
      if (j > 0)
        scope(1 - E(b, 0.16, 0.54), () => {
          ;[0, 1, 2].forEach(i => {
            const x = 583 + i * 386,
              r = E(t, 130.61 + i * 2.53, 132.81 + i * 2.53)
            route(x, 546, x + 204, 546, r, Y)
            bot(x + 293, 612, 0.67, { alpha: r, lift: i === 2 ? 0.97 : 0.16, look: i === 0 ? -1 : 1 })
          })
          route(352, 721, 199, 721, z, C)
          route(365, 721, 518, 721, p, Y)
        })
      if (b > 0)
        scope(E(b, 0.45, 0.79), () => {
          // A fork between the immediate and downstream choices. No assigned returns.
          let X = 668
          disk(X, 548, 23, C)
          for (let i of [-1, 1]) {
            const r = E(t, 157.8, 160.44),
              z = E(t, 161.36, 164.74)
            route(X + 21, 548, 828, 548 + 135 * i, r, i < 0 ? Y : C)
            disk(862, 548 + 135 * i, 19, i < 0 ? Y : C, r)
            route(896, 548 + 135 * i, 1265, 548 + 135 * i, z, i < 0 ? C : Y)
            disk(1302, 548 + 135 * i, 21, i < 0 ? C : Y, z)
          }
          note('now', 864, 789, 51, W, t, 160.26, 161.63)
          note('future', 1305, 789, 51, W, t, 161.74, 163.79)
        })
    })
}
function diner(x, y, s, col, index, A = 1) {
  scope(A, () => {
    c.translate(x, y)
    c.scale(s, s)
    rect(-124, -160, 248, 160, col, 1, 6)
    rect(-113, -150, 226, 143, '#102134')
    if (index === 1) {
      c.beginPath()
      c.arc(0, -158, 71, PI, 0)
      stroke(col, 8)
      for (let j of [-1, 0, 1]) line(j * 23, -196, j * 23, -167, W, 5)
    } else {
      rect(-105, -210, 210, 58, col, 1, 8)
      for (let i of [-1, 0, 1]) disk(48 * i, -186, 10, K)
    }
    for (let j = -3; j <= 3; j++) {
      c.beginPath()
      c.moveTo(33 * j - 17, -164)
      c.lineTo(33 * j + 17, -164)
      c.lineTo(39 * j + 20, -113)
      c.lineTo(39 * j - 20, -113)
      c.closePath()
      c.fillStyle = j % 2 ? W : col
      c.fill()
      disk(39 * j, -113, 19, j % 2 ? W : col)
    }
    rect(-97, -82, 114, 59, C, 1, 3)
    line(-39, -82, -39, -23, K, 4)
    line(-88, -32, -66, -73, W, 3)
    line(-75, -32, -54, -73, W, 3)
    rect(39, -82, 55, 78, W)
    rect(45, -76, 43, 66, '#144260')
    disk(77, -38, 4, Y)
    line(-145, 0, 145, 0, W, 5)
  })
}
function choices(t) {
  const a = E(t, 173.34, 177.02),
    b = E(t, 189.26, 195.59),
    v = E(t, 210.24, 217.73),
    m = E(t, 267.7, 270.95)
  const h = 1 - E(t, 188.93, 191.78)
  const x = 960
  if (h > 0)
    scope(h, () => {
      c.translate(0, -E(t, 188.84, 191.66) * 243)
      const off = 52 * sin(2 * PI * E(t, 178.2, 188.54)),
        gap = 462
      hand('return', x - gap, 408 + off, 93, G, t, 178.02, 179.86)
      hand('risk', x + gap, 408 - off, 93, P, t, 179.69, 180.57)
      line(x - a * gap, 479 + off, x + a * gap, 479 - off, W, 7, a)
      for (let i of [-1, 1]) {
        line(x + i * gap - 133, 461 - i * off, x + i * gap + 133, 461 - i * off, i < 0 ? G : P, 6, a)
        disk(x + i * gap, 479 - i * off, 13 * a, i < 0 ? G : P)
      }
      line(960, 493, 866, 656, Y, 7, a)
      line(960, 493, 1054, 656, Y, 7, a)
      line(866, 656, 1054, 656, Y, 7, a)
    })
  if (b > 0)
    scope(1 - m, () => {
      const k = E(t, 195.48, 199.23)
      const r = E(t, 219.71, 223.69),
        q = E(t, 225.48, 232.86)
      const y = 498 - 108 * v + 187 * E(t, 264.92, 267.72) + 138 * (1 - E(t, 192.18, 194.68))
      for (let i = 0; i < 3; i++) {
        const u = 485 + 475 * i,
          g = E(t, 190.35 + i * 0.95, 191.74 + i * 0.95)
        diner(u, y, 1.08 + 0.128 * ((i === 2 ? k - r : 0) + (i === 0 ? q : 0)), [C, O, L][i], i, g)
        const p = i === 2 ? k : i === 0 ? q : r
        if (p > 0) {
          const w = 5 + (i === 2 ? 4 * win(t, 249.26, 253.2) : i === 0 ? 4 * win(t, 251.5, 257.44) : 0)
          route(
            960 + (u - 960) * 0.064,
            720 - 91 * v + 66 * E(t, 264.92, 267.72),
            u,
            y + 47,
            p,
            i === 2 ? L : i === 0 ? C : O,
            w
          )
        }
      }
      const F = E(t, 193.32, 195.24)
      disk(960, 733 - 91 * v + 66 * E(t, 264.92, 267.72), 21, W, F)
      hand('exploitation', 524, 805, 64, C, t, 214.36, 216.68)
      hand('exploration', 1391, 805, 64, L, t, 216.72, 218.46)
      const ch = E(t, 208.67, 210.47)
      if (ch > 0 && v < 1) scope(1 - v, () => cross(t, 1201, 621, 40, R, 209.01, 210.13))
      line(1204, 842, 1204 + 364 * E(t, 218.65, 220.45), 842, L, 4, win(t, 218.65, 224.94))
      line(327, 842, 327 + 397 * E(t, 224.95, 226.97), 842, C, 4, win(t, 224.89, 234.95))
      line(1204, 842, 1204 + 364 * E(t, 249.24, 251.14), 842, L, 4, win(t, 249.24, 253.77))
      line(327, 842, 327 + 397 * E(t, 251.52, 253.17), 842, C, 4, win(t, 251.52, 254.91))
    })
}
function lower(t) {
  const q = E(t, 325.18, 332.57),
    m = E(t, 358.55, 361.66),
    j = E(t, 366.85, 368.75)
  const x = 954,
    y = 422 - 119 * q

  scope(1 - j, () => {
    hand('no', x - 294 - 121 * m, y, 77, W, t, 287.84, 289.57)
    hand('supervision', x + 32 + 97 * m, y, 77, C, t, 289.61, 294.22)
    hand('human', x - 182, y - 117, 60, Y, t, 360.69, 363.82)
    if (m > 0) {
      line(x - 230, y - 72, x - 200, y - 50, Y, 3, m)
      line(x - 200, y - 50, x - 170, y - 72, Y, 3, m)
    }
  })
  if (t < 329.46)
    scope(win(t, 297.43, 329.46, 1.1), () => {
      const r = E(t, 298.77, 304.58)
      bot(410, 734, 1.1, { alpha: r, lift: 0.18, look: 1, blink: blink(t, 313.6, 321.8) })
      for (let i of [-1, 1]) {
        route(737, 628, 1122, 628 + i * 99, r, Y)
        put('qm', 1195, 628 + 99 * i, 80, t, 316.71 + i * 0.55, 318.06 + i * 0.55)
      }
      note('optimal action', 1470, 633, 54, Y, t, 317.89, 320.11)
    })
  if (j < 1)
    scope(1 - j, () => {
      hand('learn from', 669, 565, 74, W, t, 327.29, 330.13)
      if (t < 366.85) hand('reward', 1101, 565, 81, G, t, 330.2, 332.52)
      hand('labels', 941, 724, 65, L, t, 334.85, 339.27)
      line(845, 681, 864 + 159 * E(t, 339.29, 340.7), 735, L, 4, E(t, 339.29, 340.7))

      put('good', 1451, 539, 83, t, 343.66, 344.92)
      put('bad', 1548, 539, 83, t, 344.97, 346.44)
      under({ x: 1101, w: 239, y: 523, h: 95 }, t, 350.91, 355.76, G)
    })
  // Keep the original pen strokes. Clear the crossed-out labels before
  // moving reward into place, then roll the robot into the vacated space.
  if (t < 366.85) return
  if (t < 371.6) {
    const r = E(t, 368.17, 371.6)
    hand('reward', 1101 - 141 * r, 565 + 179 * r, 81 - 2 * r, G, t, 330.2, 332.52)
    if (j === 1) {
      const ride = 167 * (1 - E(t, 368.75, 371.6))
      bot(806 - ride, 598, 1.23, { alpha: E(t, 368.75, 370.28), travel: -ride / 1.23, lift: 0.1 })
    }
  } else training(t)
}
function training(t, A = 1, withBot = true) {
  scope(A, () => {
    const m = E(t, 401.81, 413.88)
    const x = 806 + 156 * m,
      y = 598 - 73 * m
    const d = E(t, 382.74, 386.3),
      b = E(t, 386.42, 389.73),
      g = E(t, 392.8, 396.01)
    const z = 1 - E(t, 403.24, 407.81)
    if (withBot)
      bot(x - 188 * d + 337 * g - 149 * m, y, 1.23 - 0.17 * m, {
        travel: -188 * d + 337 * g - 149 * m,
        look: -d + 1.8 * g,
        mood: -b + g * 2,
        lift: 0.1 + 0.13 * d + 0.55 * g - 0.59 * m,
        blink: blink(t, 373.6, 381.48, 389.35, 400.1, 411.69, 430.81)
      })
    if (!m) {
      route(448, 543, 238, 543, d, Y, 5 - 2 * b)
      route(1203, 543, 1451, 543, g, Y, 6 + 4 * g)
      put('bad', 313, 420, 103, t, 387.23, 389.01)
      put('good', 1331, 410, 103, t, 395.55, 397.57)
    } else if (z > 0)
      scope(z, () => {
        route(448, 543, 238, 543, d, Y, 5 - 2 * b)
        route(1203, 543, 1451, 543, g, Y, 6 + 4 * g)
        put('bad', 313, 420, 103)
        put('good', 1331, 410, 103)
      })
    hand('reward', 960, 744 - 41 * m, 79, G, t, 330.2, 332.52)
    if (m > 0) {
      bezier(749, 363, 388, 611, E(t, 407.77, 414.61), C, 153)
      bezier(572, 717, 788, 717, E(t, 414.8, 416.9), G, 42)
      bezier(1133, 717, 1390, 711, E(t, 417.14, 419.29), Y, -36)
      bezier(1551, 613, 1125, 351, E(t, 419.91, 425.3), Y, 166)
      note('Data collection', 358, 712, 56, C, t, 414.38, 419.54)
      note('Training', 1547, 711, 58, Y, t, 420.21, 426.97)
    }
  })
}
function draw(t) {
  if (t < 70.73) intro(t)
  if (t >= 70.73 && t < 101.9) heading(t)
  if (t > 90 && t < 293.54)
    scope((1 - E(t, 172.6, 178.05) + E(t, 267.64, 270.92)) * (1 - E(t, 289.06, 293.54)), () => sequence(t))
  if (t >= 173.34 && t < 273.15) choices(t)
  if (t >= 281.26) lower(t)
}
module.exports = { init, draw, training }
