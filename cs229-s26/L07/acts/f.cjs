'use strict'
const {
  T,
  c,
  W,
  Y,
  C,
  B,
  G,
  L,
  P,
  K,
  mix,
  E,
  win,
  pulse,
  scope,
  stroke,
  disk,
  line,
  curve,
  tip,
  ring,
  brace,
  write,
  label,
  box,
  arrow,
  PI,
  cos,
  sin,
  exp,
  min,
  max,
  abs,
  V,
  light,
  amber,
  token,
  glyph,
  Eq,
  span,
  scribble,
  under,
  track,
  dashed,
  trace,
  at,
  poly,
  outline,
  init: load,
  get,
  ink,
  layout,
  row,
  move,
  pen,
  unitIcon,
  single
} = require('./neurons.cjs')
const layer = {
  allm: ['\\in\\mathbb R^m', W],
  hole: ['\\_', W],
  ew: ['w^{[2]}', Y],
  ewt: ['w^{[2]\\top}', Y],
  eb: ['b^{[2]}', L],
  x1: ['x_1', C],
  x2: ['x_2', C],
  x3: ['x_3', C],
  x4: ['x_4', C],
  a1: ['a_1', B],
  a2: ['a_2', B],
  ad: ['a_d', B],
  am: ['a_m', B],
  leftRe: ['\\operatorname{ReLU}(', B],
  rightRe: [')', B],
  wt1: ['w_1', Y],
  wt2: ['w_2', Y],
  pRe: ['\\operatorname{ReLU}', B]
}
for (let i of [1, 2, 'm']) {
  layer['v' + i] = ['w_' + i + '^\\top', Y]
  layer['bv' + i] = ['b_' + i, L]
  layer['W' + i] = ['w_' + i + '^{[1]\\top}', Y]
  layer['B' + i] = ['b_' + i + '^{[1]}', L]
}
const setup = () => load(layer)
const init = () =>
  load(
    {
      ...layer,
      th1: ['\\theta_1', Y],
      th4: ['\\theta_4', Y],
      th5: ['\\theta_5', Y],
      th8: ['\\theta_8', Y],
      th9: ['\\theta_9', Y],
      th10: ['\\theta_{10}', Y]
    },
    {
      final: [
        ['y', 'y', G],
        ['e', '=', W],
        ['t', '\\theta_9', Y],
        ['a', 'a_1', B],
        ['p', '+', W],
        ['u', '\\theta_{10}', Y],
        ['b', 'a_2', B]
      ]
    }
  )
function join(x, y, u, v, t, a, d, color, alpha = 1, w = 4) {
  pen(x, y, u, v, t, a, d, color, w, 0, alpha)
}
function cell(x, y, r, g, col, t, a, s, h = 0, erase = 0) {
  if (t < a) return
  const p = E(t, a, a + 0.58)
  disk(x, y, r + 3, K, p)
  ring(x, y, r, col, 4.3 + 2 * h, 1, p)
  if (g) glyph(g, x, y, s, t, a + 0.13, 0.68, 1 - erase)
}
function early(t) {
  if (t <= 2611) {
    single(t)
    label('one neuron', 927, 752, 54, B, E(t, 2606, 2606.76))
    return
  }
  const split = E(t, 2611, 2613.31)
  const p = E(t, 2618, 2620.5)
  const X = mix(408, 388, split),
    H = mix(928, 960, split),
    R = mix(1510, 1532, split)
  const f = mix(558, 446, split) - 120 * E(t, 2629.2, 2632.14)
  const z = layout(960, 223, 91, 'hx eq unit inR', 0.21)
  z.forEach(o => ink(o, t, 0, 1, 1 - E(t, 2611, 2611.84)))
  label('one neuron', 927, 752, 54, B, 1 - E(t, 2611, 2611.98))
  for (let i of [-1, 1]) {
    let y = f + i * 144 * split
    line(X + 98, f, H, y, C, 5)
    line(H, y, R - 80, f, Y, 5, split)
    line(H, y, R - 77, f, B, 5, 1 - split)
  }
  for (let i of [-1, 1]) unitIcon(H, f + i * 144 * split, mix(115, 91, split), t, 0, B)
  glyph('rd', X, f, 93, t, 0, 1, 1 - E(t, 2611, 2611.97))
  glyph('rr', R, f, 94, t, 0, 1, 1 - E(t, 2611, 2611.97))
  scope(E(t, 2611.97, 2613.31), () => {
    cell(X, f, 81, 'x', C, t, 0, 91)
    cell(R, f, 81, 'y', G, t, 0, 91)
    label('house price', R, f + 147, 58, G, p)
    label('intermediate features', H, f + 304, 53, B, E(t, 2621.24, 2622.74))
  })
}
// a1 and a2 have disjoint groups of four weights. This example uses
// the lecturer's original ten theta symbols, before the switch to w,b.
function example(t) {
  const phase = E(t, 2666.94, 2672.51),
    p = E(t, 2709.71, 2713.46)
  const wipe = E(t, 2811.89, 2812.2)
  const inX = [0, 1, 2, 3].map(i => mix(351 + i * 406, 174 + i * 209, p))
  const iy = mix(457, 697, phase) + 213 * win(t, 2628, 2635.55, 1.91)
  const hidX = [0, 1].map(i => mix(580 + i * 751, 264 + i * 394, p))
  const hy = mix(mix(324, 410, E(t, 2699.44, 2703.51)), 416, p)
  const via = win(t, 2766.36, 2769.27, 0.55)
  function rawData() {
    for (let [i, X] of inX.entries()) {
      const j = [2632.23, 2635.78, 2641.48, 2646.1][i]
      const names = ['size', 'bedrooms', 'ZIP code', '']
      cell(X, iy, mix(71, 52, p), 'x' + (i + 1), C, t, j, mix(73, 59, p), 0, t >= 2810 ? 1 : 0)
      const r = E(t, j + 1, j + (i == 1 ? 4.61 : 2.94))
      if (i < 3) label(names[i], X, iy + mix(136, 109, p), mix(53, 39, p), C, r)
    }
  }
  for (let [i, X] of hidX.entries()) {
    for (let [k, x] of inX.entries()) {
      const h = win(t, i ? 2724.7 : 2710, i ? 2735 : 2724) + via
      join(x, iy, X, hy, t, 2704.19 + i * 1.17 + k * 0.38, 0.9, h > 0.52 ? Y : C, 0.82, 3.7 + 1.6 * h)
      if (p === 0 && t < 2704.3) break
    }
    join(X, hy, 461, 148, t, 2742.24 + i * 0.76, 0.97, Y, 1, 4.7)
  }
  scope(1 - wipe, rawData)
  const blank = 1 - E(t, 2811, 2813.72)
  scope(blank, () => {
    for (let [i, X] of hidX.entries()) {
      const start = 2680.32 + i * 7.94
      const k = E(t, 2699.44, 2702.05)
      label(
        i ? 'school quality' : 'walkability',
        X + (2 * i - 1) * 94 * E(t, 2740.35, 2742),
        hy - 111 * k,
        mix(64, 44, p),
        B,
        E(t, start, start + 1.98)
      )
      cell(X, hy, mix(69, 52, p), 'a' + (i + 1), B, t, 2701.61 + i * 1.28, mix(76, 62, p))
    }
  })
  const braceTag = win(t, 2667.6, 2699.96, 1.46)
  label('intermediate quantities', 960, iy - 194, 54, W, braceTag)
  pen(669, 555, 1251, 555, t, 2671.51, 2.43, B, 3.4, 0, braceTag)
  cell(461, 148, 54, 'y', G, t, 2740.31, 73, win(t, 2771.88, 2774.39))
  label('house price', 461, 51, 40, G, E(t, 2742, 2743.63))
  for (let [i, a] of [2711.9, 2725.54].entries()) {
    const z = layout(
      1339,
      266 + i * 181,
      63,
      'a' + (i + 1) + ' eq leftRe th' + (1 + 4 * i) + ' x1 plus dots plus th' + (4 + 4 * i) + ' x4 rightRe',
      0.12
    )
    let times = i
      ? [0, 1, 1.89, 4.83, 5.95, 6.65, 7.4, 8.25, 9.19, 10.1, 10.73]
      : [0, 1.15, 2.32, 6.23, 7.1, 7.94, 8.45, 9.35, 10.16, 10.84, 11.44]
    for (let [k, o] of z.entries()) ink(o, t, a + times[k], k === 2 ? 1.85 : 0.83)
    under(span(...z.slice(3, 10)), t, 2767.46, 2769.24, Y)
    under(z[2], t, 2769.22, 2770.88, B)
    under(z[0], t, 2770.69, 2772.13, C)
    under(span(...z), t, 2753.96 + i * 0.34, 2756.98, B)
  }
  let y = Eq('final', t, 1339, 648, 80, 1, 0, 0, 1, (k, o) => {
    const a = { y: 2740.72, e: 2741.59, t: 2744.95, a: 2746.31, p: 2747.35, u: 2747.97, b: 2749.11 }[k]
    write(o.key, o.x, o.y, o.size, t, a, a + 0.93)
    return false
  })
  under(span(...Object.values(y)), t, 2755.4, 2758.77, G)
  under(span(y.t, y.a, y.p, y.u, y.b), t, 2771.91, 2774.07, Y)
  track(
    [
      [1332, 715],
      [1331, 771],
      [1386, 778],
      [1421, 778]
    ],
    t,
    2774,
    2779,
    0.89,
    B
  )
  glyph('pRe', 1552, 778, 69, t, 2774.87, 1.01, 1 - E(t, 2778, 2779))
}
function network(t) {
  const p = E(t, 2861.3, 2867.95)
  const X = mix(960, 443, p),
    d = mix(299, 178, p),
    h = mix(266, 224, p)
  const ys = [mix(734, 688, p), mix(734, 688, p) - h, mix(734, 688, p) - 2 * h]
  const r = mix(66, 52, p),
    s = mix(72, 56, p)
  const pos = i => X + (i - 1.5) * d
  const activations = [
    win(t, 2868, 2874.45) + win(t, 2897, 2901.34),
    win(t, 2911.47, 2919),
    0,
    win(t, 2936.17, 2944)
  ]
  const combine = win(t, 2945.21, 2949.65)
  for (let i = 0; i < 4; i++) {
    const color = activations[i] + combine > 0.36 ? Y : light
    for (let j = 0; j < 4; j++) {
      if (i === 2) continue
      let a = [2831.62, 2834.4, 0, 2836.14][i]
      pen(pos(j), ys[0], pos(i), ys[1], t, a + j * 0.39, 0.72, color, 3.35 + 2.3 * (activations[i] + combine))
    }
    if (i !== 2) pen(pos(i), ys[1], X, ys[2], t, 3000.17 + i * 0.44, 0.74, Y, 4.45)
  }
  scope(1 - E(t, 2860.67, 2864.23), () => {
    for (let j = 0; j < 4; j++) {
      if (j === 2) continue
      for (let i = 0; i < 4; i++)
        if (i !== 2) pen(pos(i), ys[1], pos(j), ys[2], t, 2844.14 + (i + j) * 0.39, 0.59, light, 3.6)
      cell(pos(j), ys[2], r * 0.77, null, G, t, 2841.07 + j * 0.69, s)
    }
    glyph('dots', pos(2), ys[2], s, t, 2842.3)
  })
  for (let i = 0; i < 4; i++) {
    if (i === 2) {
      disk(pos(i), ys[0], 40, K, E(t, 2822.8, 2823.2))
      glyph('dots', pos(i), ys[0], s, t, 2822.8)
      glyph('dots', pos(i), ys[1], s, t, 2827.4)
      continue
    }
    if (i < 2 && t < 2823.26) {
      const start = 2821.44 + i * 0.71
      if (t >= start) cell(pos(i), ys[0], r, 'x' + (i + 1), C, t, 0, mix(60, s, E(t, start, start + 0.81)))
    } else cell(pos(i), ys[0], r, ['x1', 'x2', null, 'xd'][i], C, t, 2821.44 + i * 0.71, s)
    const a = 2825.29 + i * 0.77
    const correction = E(t, 2829.63, 2830.36)
    cell(
      pos(i),
      ys[1],
      r,
      ['a1', 'a2', null, 'ad'][i],
      B,
      t,
      a,
      s,
      activations[i] + combine,
      i === 3 ? correction : 0
    )
    if (i === 3) glyph('am', pos(i), ys[1], s, t, 2830.23, 0.68)
  }
  Eq('hx', t, X, ys[2] - 42, s * 1.24, 1, 2998.44, 0.34, 0.93)
  glyph('ew', pos(2) + 109, ys[2] + 34, 48, t, 3004.32, 1.39)
}
function morph(t, o, dst, start, d = 0.9) {
  if (t <= start) return ink(o, t)
  if (t >= start + d) return ink(dst, t)
  // The old token is a subsequence of the new one. Slide its original
  // glyphs into place and Write only the additional layer or transpose.
  const { book } = require('../../core/stage.cjs')
  const { drawWrite } = require('../../core/write.cjs')
  const a = book.get(token(o.key)),
    b = book.get(token(dst.key)),
    sz = dst.size
  const dt = (t - start) / d,
    r = E(dt, 0, 0.51),
    rate = sz * b.scale
  const shapes = Array(b.shapes.length)
  let j = a.shapes.length - 1
  for (let i = shapes.length - 1; i >= 0; i--) {
    const to = b.shapes[i],
      from = a.shapes[j]
    if (from && from.code === to.code) {
      const X = (o.x - dst.x + (b.ox - a.ox) * sz + from.X * a.scale * sz) / rate
      const Y = (o.y - dst.y + (b.oy - a.oy) * sz + from.Y * a.scale * sz) / rate
      shapes[i] = { ...to, X: mix(X, to.X, r), Y: mix(Y, to.Y, r), start: -1, span: 1 }
      j--
    } else {
      const p = 0.245 + (0.32 * i) / shapes.length
      shapes[i] = { ...to, start: p, span: 1 - p }
    }
  }
  if (j !== -1) throw Error('Unmatched glyph in ' + o.key)
  drawWrite(c, { ...b, shapes }, dst.x, dst.y, sz, dt, 1)
}
function board(t) {
  network(t)
  const closing = E(t, 2952, 2956)
  const start = [
    [2867.24, 2870.02, 2873.39, 2876.26, 2878.86, 2879.52, 2880.12, 2881.07],
    [2911.32, 2912.78, 2913.62, 2915.26, 2916.78, 2917.44, 2917.96, 2918.98],
    [2927.17, 2936.34, 2937.11, 2938.26, 2940.72, 2941.06, 2941.47, 2942.19]
  ]
  const center = 1284,
    size = 66
  for (let [i, k] of [1, 2, 'm'].entries()) {
    let a = start[i],
      y = [mix(222, 146, closing), mix(414, 331, closing), mix(687, 557, closing)][i]
    const late = E(t, 3010.44 + i * 1.94, 3011.3 + i * 1.94)
    const before = layout(
      center,
      y,
      size,
      'a' + k + ' eq leftRe v' + k + ' x plus bv' + k + ' rightRe',
      0.125
    )
    const after = layout(center, y, size, 'a' + k + ' eq leftRe W' + k + ' x plus B' + k + ' rightRe', 0.125)
    const z = before.map((o, j) => move(o, after[j], late))
    for (let [j, o] of z.entries()) {
      if (i === 0 && j === 3 && t < 2889.4) {
        const short = { ...o, key: 'wt1', x: o.x - 12 }
        if (t <= 2888.44) ink(short, t, a[j], 1)
        else morph(t, short, o, 2888.44, 0.96)
      } else if (i === 0 && j === 4 && t < 2891.3) {
        ink({ ...o, key: 'x1' }, t, a[j], 0.82, 1 - E(t, 2890.39, 2890.94))
        ink(o, t, 2890.73, 0.51)
      } else if ((j === 3 || j === 6) && t > 3009) {
        morph(t, o, after[j], j === 3 ? 3010.44 + i * 1.94 : 3016 + i * 1.76)
      } else ink(o, t, a[j], j === 2 ? 1.36 : j === 3 ? 1.2 : 0.82)
    }
    if (i === 0) {
      under(z[4], t, 2891.16, 2893.5, C)
      under(z[3], t, 2893.5, 2894.24, Y, 0.28)
      under(span(z[3], z[4]), t, 2894.25, 2896.06, Y)
      under(z[6], t, 2896.1, 2897.71, L)
      under(z[3], t, 2905.8, 2910.21, Y)
      under(z[6], t, 2907.21, 2911.08, L)
    }
    under(z[0], t, 2943.27 + i * 0.39, 2946.34, B)
    under(z[3], t, 2984, 2987.46, Y)
    under(z[3], t, 3007.09, 3010.16, Y)
    if (i !== 2) {
      const u = i === 0 ? [2882.72, 2897.26] : [2919.67, 2922.03]
      row(t, 1736, y - 34, 45, 'wt' + k + ' inD', u[0], 0.71, 1.29)
      row(t, 1736, y + 36, 45, 'bv' + k + ' inR', u[1], 0.73, 1.31)
    }
  }
  glyph('vd', 1018, mix(543, 438, closing), 65, t, 2924.36, 1.37)
  const p = E(t, 2990.23, 2992.4)
  const r = layout(1275, 733, 75, 'hx eq wt a plus b', 0.21),
    z = layout(1275, 733, 75, 'hx eq ewt a plus eb', 0.21)
  r.forEach((o, j) => {
    const a = move(o, z[j], p)
    const start = [2957.29, 2959.32, 2977.67, 2961.57, 2962.77, 2963.74][j]
    if (t > 2990 && (j === 2 || j === 5)) morph(t, a, z[j], j === 2 ? 2991.13 : 3021.16, 1.06)
    else ink(a, t, start, j === 0 ? 2.04 : 1.21)
  })
  glyph('hole', r[2].x, 765, 139, t, 2960.57, 0.68, 1 - E(t, 2976, 2977.57))
  row(t, 1260, 842, 57, 'th1 a1 plus dots', 2969.63, 0.62, 0.79, 1 - E(t, 2974.81, 2976.13))
  under(r[2], t, 2982.93, 2987.53, Y)
  under(z[2], t, 2993.8, 2996.7, Y)
  under(z[3], t, 3027.55, 3034.78, B)
  row(t, 1135, 838, 52, 'ew allm', 3024.39, 9.81, 1.92)
  row(t, 1495, 838, 52, 'eb inR', 3042.32, 1.06, 1.59)
}
function draw(t) {
  scope(1 - E(t, 2632.1, 2633.66), () => early(t))
  if (t >= 2631 && t < 2816) scope(1 - E(t, 2809.64, 2813.74), () => example(t))
  if (t >= 2810) {
    if (t < 2826) {
      let a = E(t, 2812.4, 2816)
      for (let i = 0; i < 4; i++) {
        let x = mix(174 + i * 209, 960 + (i - 1.5) * 299, a)
        const last = 2821.44 + i * 0.71
        if (i < 2 && t >= last) continue
        const enter = E(t, 2810, 2812)
        scope(enter * (1 - E(t, last, last + 0.58)), () =>
          cell(x, mix(697, 734, a), mix(52, 66, a), null, C, t, 0, 60)
        )
        const alpha = i < 2 ? 1 : 1 - E(t, last - 0.29, last + 0.1)
        if (alpha > 0) glyph('x' + (i + 1), x, mix(697, 734, a), mix(59, 60, enter), t, 0, 1, alpha)
      }
    }
    board(t)
  }
}
module.exports = { init, draw, setup, board, morph }
