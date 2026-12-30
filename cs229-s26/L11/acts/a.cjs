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
} = require('./process.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math
const { tile, chain, signals, pos, names } = require('./samples.cjs')
const { hand } = require('./board.cjs')
// Whiteboard at 7.6–11.2 and 13.6–15.3 seconds, first word then second.
async function init() {
  await load({
    anear: ['p_\\theta(x_{T-2}\\mid x_{T-1})', Y],
    aEM: ['\\mathrm{EM}', C],
    ad: ['\\mathbb R^d', W, -0.08],
    aTH: ['\\theta', Y, -0.06],
    aLL: ['\\mathrm{LLM}', W],
    aVLA: ['\\mathrm{VLA}', Y],
    aMLP: ['\\mathrm{MLP}', Y]
  })
}
function opening(t) {
  const { u, fade, txt, hl, add, draw } = view(t)
  const v = u(4, 5.2),
    k = u(8, 9),
    d = u(13, 14),
    q = u(17, 17.4)
  // The first noise field is visible even if the source begins before cue 1.
  const a = E(t, 5.91, 7.83) - v
  const y = 428,
    z = 611 - 201 * v + 50 * k + 116 * q - 102 * a
  const x = 960 + 476 * v - 885 * k - 15 * q + 432 * a
  scope(1 - E(t, 17.4, 18.98), () => {
    hand('Diffusion', 468, 416, 127, C, t, 7.66, 11.22)
    hand('model', 697, 570, 102, G, t, 13.5, 15.24)
  })
  tile(x, y, z, 0.23 * E(t, 0, at(1)) + 0.77 * u(1.04, 1.95), 0)
  const now = fade(4, 8.12)
  if (now > 0)
    scope(now, () => {
      const a = draw('aEM', 480, 428, 110, 4.53, 5.72)
      bezier(629, 428, 1076, 428, u(5.34, 6.3), C)
      hl(a, 6, 7.85, C)
    })
  if (t >= at(8))
    scope(fade(8, 17.4), () => {
      const m = 1 - u(12.96, 13.63)
      txt('Images', 1180, 152 + 46 * E(k, 0.62, 1), 69, G, 8.2, 9, m)
      txt('Video', 1160, 326, 64, W, 10, 10.43, m)
      txt('Robotics', 1198, 451, 64, W, 10.42, 10.98, m)
      draw('aVLA', 1102, 625, 64, 11, 11.4, m)
      bezier(1211, 625, 1372, 625, u(11.46, 12.22), Y, 0, m)
      txt('Actions', 1543, 625, 64, Y, 12, 12.79, m)
      txt('Diffusion', 1214, 240, 72, G, 13.23, 13.72)
      draw('aLL', 1496, 446, 76, 13.8, 14.89, 1 - u(14.93, 15.54))
      txt('Variational inference', 1319, 441, 60, C, 15.7, 16.62)
      draw('aEM', 1319, 603, 77, 16.48, 16.95)
    })
}
const atlas = [
  [437, 244],
  [754, 244],
  [1071, 244],
  [437, 596],
  [754, 596],
  [1071, 596]
]
function gallery(t) {
  const { u, fade, txt, draw, hl } = view(t)
  const a = u(17.4, 19.76),
    m = u(29, 30.72),
    r = u(39, 41.24)
  const x = mix(536, atlas[0][0], a) - m * 23,
    y = mix(428, atlas[0][1], a)
  const keep = 1 - E(r, 0.38, 0.75)
  tile(x, y, mix(576, 286, a), 1, 0, keep)
  for (let i = 1; i < 6; i++) {
    const [u0, v0] = atlas[i],
      j = E(a, 0.6 + i * 0.025, 0.81 + i * 0.036)
    tile(u0 - m * 23, v0, 286 * j, 1, i, j * keep)
  }
  const p = 1 - u(28.93, 30.2)
  const b = u(20.35, 21.8)
  if (p > 0) {
    bezier(1248, 425, 1385, 425, b, G, 0, p)
    tile(1588, 426, 350, b, 6, b * p)
  }
  hl({ x: 762, y: 757, h: 22, w: 871 }, 24.12, 28.8, G)
  if (m > 0)
    scope(m * (1 - E(r, 0, 0.42)), () => {
      txt('GANs', 1498, 264, 62, C, 31.1, 31.72)
      txt('Variational', 1498, 406, 51, L, 32, 32.45)
      txt('autoencoders', 1498, 466, 51, L, 32.33, 32.95)
      txt('Diffusion', 1498, 635, 72, G, 33, 33.88)
      hl({ x: 1498, y: 635, w: 296, h: 66 }, 33.85, 36.81, G)
      hl({ x: 1498, y: 466, w: 288, h: 51 }, 37.72, 39.39, L)
    })
  if (t >= at(39)) {
    const v = u(42.49, 44.94),
      a = E(t, at(40), at(41.24))
    tile(mix(1588, 960, a), mix(432, 395, a), mix(350, 464, a), 1, 6, E(r, 0.39, 0.62) * (1 - v))
    txt('Video', 439, 418, 71, W, 41, 41.4, 1 - v)
    txt('Robotics', 1492, 418, 71, Y, 41.35, 41.9, 1 - v)
  }
}
function parallel(t) {
  const { u, txt, fade } = view(t)
  const k = u(49, 50.34)
  txt('Language', 960, 742 - 334 * u(44.61, 45.03), 81, Y, 42.1, 43.69, 1 - E(k, 0.02, 0.34))
  if (t > at(45)) {
    txt('Diffusion', 960, 571 - 323 * E(k, 0.38, 1), 60, C, 45, 46.78)
    txt('Autoregressive', 960, 588, 60, G, 51.29, 52.92)
    // One raster row fills simultaneously; the other fills position by
    // position. No made-up sentence or quantitative speed comparison.
    for (let i = 0; i < 14; i++) {
      const x = 305 + i * 101
      const a = E(u(49.78, 51.38), 0, 1),
        b = E(u(52.1, 54.38), i / 15, (i + 2) / 15)
      line(x, 351, x + 79, 351, C, 4, fade(50.06, 56))
      line(x, 351, x + 79, 351, C, 20, a)
      line(x, 680, x + 79, 680, G, 4, fade(52, 56))
      line(x, 680, x + 79, 680, G, 20, b)
    }
  }
}
function samples(t) {
  const { u, fade, txt, add, draw, hl } = view(t)
  const z = E(t, 184.94, 186.24),
    a = u(70, 73),
    b = u(74, 75.8),
    d = u(78, 81)
  const w = E(t, 172.77, 174.33) - E(t, 182.47, 183.58)
  tile(
    960 + 454 * E(t, 180.87, 182.28),
    465 - 32 * E(t, 176.41, 178.14),
    168 + 280 * E(t, 176.41, 178.14),
    1,
    6,
    w
  )
  const bx = 960 - 417 * z,
    by = 415 - 232 * z
  const q = put('data', bx - 60 * a, by + 212 * b, 100 - 15 * a, t, 182.53, 184.8, 1 - d)
  if (t > at(59)) {
    const B = 1 - E(b, 0, 0.53)
    const l = u(60.64, 61.91),
      m = E(t, at(61.76), at(64.85))
    for (let i = 0; i < 6; i++) {
      const x = bx + ((i % 3) - 1) * 232,
        y = 410 + floor(i / 3) * 234
      const p = E(l, i * 0.072, 0.52 + i * 0.078)
      tile(x, y, 202 * p, 1, i, p * B)
    }
    bezier(980, 522, 1244, 522, u(62.03, 63.31), Y, 0, B)
    tile(1518 - 116 * b - 440 * d, 524 - 98 * b, 408 + 112 * b + 47 * d, m, 6, m * (1 - d))
    if (b > 0) tile(1402 - 440 * d, 426, 520 + 47 * d, 1, 6, d * (1 - u(80.94, 82.6)))
    txt('Model', 1107, 436, 60, Y, 61.7, 62.68, B)
    if (m > 0) {
      under({ x: 1518, y: 727, w: 398, h: 2 }, t, at(66), at(67.93), G)
      hl(q, 68, 70, G)
    }
    const p = put('x0', bx - 364, by + 212 * b, 85, t, 221.49, 222.55, 1 - d)
    put('sim', bx - 212, by + 212 * b, 82, t, 223.84, 224.45, 1 - d)
    const k = eq('x0 in ad', bx - 173, by + 387, 71, t, 235.41, 238.69, 1 - d)
    hl(k[2], 77, 78.19, W)
  }
}
function inference(t) {
  const { u, fade, add, draw, hl, txt } = view(t)
  const start = u(80.94, 82.6),
    p = u(85.45, 86.11)
  const v = u(97, 98.28) - u(99, 100.43)
  if (p < 1) {
    tile(962 + 758 * p, 426 - 69 * v, 567 - 371 * p, 0, 0, start, 5)
    put('xT', 962 + 758 * p, 796 - 201 * p, 74 - 7 * p, t, 254.87, 256.92)
  }
  const s = [
    E(t, 275.22, 276.28),
    E(t, 273.41, 274.32),
    E(t, 271.94, 273.46),
    E(t, 270.3, 271.81),
    E(t, 266.79, 268.79),
    p === 1 ? 1 : 0
  ]
  const b = [
    E(t, 274.43, 275.4),
    E(t, 272.61, 273.32),
    E(t, 271.82, 272.6),
    E(t, 268.86, 270.03),
    E(t, 263.53, 265.08)
  ]
  const q = [[293.41, 297.64], 0, 0, [285.65, 290.65], [277.53, 284.49]]
  if (t >= at(86)) {
    chain(t, { show: s, backward: b, y: 426 - 72 * v })
    for (let [i, k] of [
      [0, 'pc'],
      [3, 'anear'],
      [4, 'pfin']
    ]) {
      const mid = (pos[i] + pos[i + 1]) / 2
      const z = put(k, mid, 767 - 72 * v, 46, t, q[i][0], q[i][1])
      if (i === 4) hl(z, 91, 92.63, Y)
    }
    const r = draw('theta', 958, 168, 91, 96, 96.83, 1 - u(101, 102))
    hl(r, 100, 101.92, Y)
    if (v > 0)
      scope(v, () => {
        for (let j = 0; j < 2; j++)
          for (let a = 0; a < (j ? 5 : 3); a++)
            for (let b = 0; b < (j ? 3 : 5); b++) {
              line(
                674 + j * 143,
                774 + 31 * (a - (j ? 2 : 1)),
                817 + j * 143,
                774 + 31 * (b - (j ? 1 : 2)),
                C,
                2.2,
                0.61
              )
            }
        for (let j = 0; j <= 2; j++)
          for (let i = 0; i < (j === 1 ? 5 : 3); i++) {
            disk(674 + 143 * j, 774 + 31 * (i - (j === 1 ? 2 : 1)), 10, j === 1 ? Y : W)
          }
        draw('aMLP', 1115, 774, 51, 98, 98.62, E(v, 0.8, 1))
      })
  }
}
function reveal(t) {
  const { u, hl, fade } = view(t)
  const grow = u(103, 104.21),
    run = u(108, 113.92),
    out = u(115.24, 117.61)
  const y = 426 - 247 * grow + 247 * out,
    s = 1 - 0.16 * grow + 0.16 * out
  const focus = 5 - 5 * run - 2 * out
  chain(t, {
    y,
    s,
    selection: t < at(107) ? -2 + 7 * u(103, 104) : focus,
    backward: [1, 1, 1, 1, 1],
    bottom: ['pc', null, null, 'anear', 'pfin']
  })
  const A = fade(104.12, 115.15, 1.06)
  if (A > 0) {
    tile(960, 679, 350, sqrt(run), 0, A, 5)
    frame({ x: 960, y: 679, w: 350, h: 350 }, t, 323.23, 326.29, C, 9)
    frame({ x: 319, y: 179, w: 164, h: 164 }, t, 326.58, 329.62, G, 9)
  }
}
function draw(t) {
  if (t < at(17.4)) opening(t)
  else if (t < at(44.84)) gallery(t)
  if (t >= at(42) && t < at(58.55)) scope(1 - E(t, 174.42, 176.42), () => parallel(t))
  if (t >= at(56.2) && t < at(82.6)) samples(t)
  if (t >= at(80.94) && t < at(103)) inference(t)
  if (t >= at(103)) reveal(t)
}
module.exports = { draw, init }
