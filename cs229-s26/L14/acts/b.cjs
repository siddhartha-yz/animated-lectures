'use strict'
const {
  c,
  K,
  C,
  G,
  O,
  Y,
  W,
  L,
  P,
  M,
  R,
  B,
  scope,
  at,
  view,
  put,
  eq,
  row,
  item,
  move,
  render,
  trace,
  line,
  dot,
  ray,
  dash,
  lerp,
  E,
  mix,
  circ,
  stroke,
  loop,
  bezier,
  book,
  network,
  frame,
  bounds,
  note,
  textFont,
  box
} = require('./seq.cjs')
const I = require('./interface.cjs'),
  A = require('./a.cjs')
const { PI, sin, cos, min, max, abs, exp } = Math
async function init() {
  await A.init()
  await I.init({
    card: ['250{,}000', Y],
    idx: ['105', Y],
    prevT: ['x_1,\\ldots,x_{T-1}', C, 0.065],
    x2x1: ['x_2,x_1', C, 0.07],
    powT: ['T', Y],
    xx: ['x_1,x_2', C, 0.07],
    single: ['p(x_3\\mid x_1,x_2)', P],
    token1: ['1', C],
    token2: ['2', C],
    question: ['?', C],
    question2: ['?', Y],
    question3: ['?', G],
    input5: ['\\big[\\,0\\quad0\\quad0\\quad0\\quad', M],
    last5: ['\\quad0\\quad\\cdots\\quad0\\,\\big]', M]
  })
}
function opener(t) {
  const { u } = view(t)
  const k = E(t, 618.19, 620.12)
  const a = E(t, 622.15, 624.31)
  scope(1 - k, () => A.bpe(617.893))
  put('tokenizer', 960, 408 + 172 * a, 83, t, 618.74, 621.98, 1 - E(t, 628.88, 630.55))
  if (k > 0)
    for (let i = 0; i < 9; i++) {
      const x = 960 + (i - 4) * 110
      const z = E(t, 622.44 + 0.29 * i, 623.32 + 0.29 * i)
      trace([x - 50, 366], [x + 50, 366], z, [C, Y, G, L][i % 4], 12, 1 - E(t, 625.22, 627.97))
    }
}
function combinations(t) {
  const { u, draw, txt, add, hl, box } = view(t)
  const shift = E(t, 630.89, 634.24),
    up = E(t, 652.29, 655.16),
    show = E(t, 644, 646)
  let x = 960 - 294 * shift,
    y = 365 - 199 * up
  const seq = row('left xs comma dots comma xT right', x, y, 89)
  render(seq, t, 626.93, 630.75)
  const v = eq('index in vocabulary', 1389, y, 84, t, 631.5, 636.3)
  const m = E(t, 646.31, 648.49)
  const idX = [seq[1].x, seq[3].x + 68]
  const hide = 1 - E(t, 651.44, 653.51)
  for (let [j, r] of idX.entries()) {
    const t0 = 646.26 + 1.82 * j
    ray([r, 436], [r, 543], E(t, t0, t0 + 0.79), M, 4.1, 13, hide)
    put(j ? 'idx' : 'ind5', r, 613, 64, t, t0 + 0.41, t0 + 1.68, hide)
  }
  eq('size eq card', 1385, 604, 64, t, 638.02, 642.43, hide)
  trace([309, 267], [1591, 267], E(t, 654.07, 658.93), W, 3.8, 1 - E(t, 668.42, 671.16))
  const ask = E(t, 663.19, 665.64)
  const d = E(t, 664.19, 669.55)
  const n = E(t, 684.76, 687.77)
  const w = E(t, 692.02, 696.4)
  const xs = [334, 714, 1086, 1576]
  const yy = 497 + 73 * w
  const low = 1 - E(t, 712.88, 717.71)
  scope(low, () => {
    for (let j = 0; j < 4; j++) {
      const x = xs[j],
        in1 = E(d, j * 0.185, 0.419 + j * 0.185)
      if (j === 2) {
        put('dots', x, yy, 65, t, 667.16, 668.29)
        continue
      }
      scope(in1, () => {
        const k = E(t, 677.41 + 1.7 * j, 678.54 + 1.7 * j)
        const off = 0.56 + 0.44 * k
        const col = k ? Y : C
        const pair = [1, 2, 3, 4, 5].map((v, i) => [x, yy + 59 * (i - 2)])
        for (let i = 0; i < 5; i++) {
          if (i === 3) put('vdots', x, pair[i][1], 33, t, 664.51 + 1.03 * j, 665.29 + 1.03 * j)
          else trace([x - 77, pair[i][1]], [x + 77, pair[i][1]], 1, col, 5.7)
        }
        I.square(t, x, yy, 227, 298, 664.44 + j * 1.06, 666.68 + j * 1.06, 1, M)
        if (j !== 3) put('times', x + (j === 1 ? 205 : 190), yy, 55, t, 678.57 + j * 2.33, 679.77 + j * 2.33)
        if (j === 3) put('times', x - 224, yy, 55, t, 683.36, 684.19)
        put('size', x, yy + 206, 54, t, 677.39 + j * 1.81, 678.51 + j * 1.81)
      })
    }
  })
  const p = E(t, 673.72, 677.22)
  if (p) {
    const place = mix(218, 955, E(w, 0.45, 1)),
      center = mix(167, 332, E(w, 0, 0.51))
    put('size', place, center, 92, t, 673.92, 676.88)
    put('powT', place + 84, center - 56, 58, t, 685.62, 687.01)
  }
}
function distribution(t) {
  const { u, draw, add, box, hl } = view(t)
  const lift = E(t, 743.73, 748.31)
  const narrow = E(t, 783.79, 788.12)
  const y = mix(516, 210, lift)
  const parts = row(
    'p xseq eq p left xs right p left x2 part xs right p left x3 part x2x1 right dots p left xT part prevT right',
    959,
    y,
    63,
    1731
  )
  const stages = [
    [0, 2, 719.17, 725.27],
    [2, 3, 726.99, 728.11],
    [3, 7, 728.76, 731.06],
    [7, 13, 731.16, 734.5],
    [13, 19, 734.52, 737.95],
    [19, 20, 738.01, 738.56],
    [20, 26, 738.88, 743.89]
  ]
  for (let [i, j, a, b] of stages) render(parts.slice(i, j), t, a, b)
  const seq = [bounds(parts, 3, 6), bounds(parts, 7, 12), bounds(parts, 13, 18), bounds(parts, 20, 25)]
  hl(bounds(parts, 0, 1), 264, 265.29, Y)
  for (let [j, p] of seq.entries()) hl(p, 265 + j * 0.26, 266.82 + j * 0.167, G)
  const q = seq[1]
  const f = E(t, 760.21, 763.5),
    fade = 1 - E(t, 786.57, 788.84)
  scope(fade, () => {
    trace([q.x - q.w / 2, 270], [q.x + q.w / 2, 270], f, Y, 5)
    put('size', q.x, 398, 69, t, 765.3, 767.99)
    ray([q.x, 306], [q.x, 335], E(t, 763.99, 765.3), Y, 3.4, 13)
    const g = E(t, 769.96, 773.44)
    const h = E(t, 780.55, 783.69)
    const logits = [-1, 0.64, 0.5, 1.61, -0.91, 0.21, -0.52, 0.85, 0.71, -0.61, 0.32, 0.12, 1.39, -0.47, 0.72]
    const denom = logits.reduce((x, v) => x + exp(v), 0)
    const X = mix(942, 599, E(t, 774.74, 778.68))
    const base = 657
    trace([X - 221, base], [X + 221, base], g, L, 3.5)
    for (let [i, v] of logits.entries()) {
      const x = X + 28 * (i - 7)
      trace([x, base], [x, base - 85 * v], E(g, i * 0.045, 0.369 + i * 0.045), L, 13)
      const k = E(h, i * 0.039, 0.452 + i * 0.039)
      trace([x + 1510 - X, base], [x + 1510 - X, base - (906 * exp(v)) / denom], k, P, 14)
    }
    put('logits', X, 796, 50, t, 771.36, 773.49)
    put('prob', 1510, 796, 50, t, 782.66, 785.25)
    trace([1289, base], [1731, base], h, P, 3.5)
    put('soft', 1057, 553, 49, t, 779.66, 781.95)
    ray([870, 601], [1245, 601], E(t, 780.19, 782.25), M, 4, 16)
  })
  scope(narrow * (1 - E(t, 818.32, 821.49)), () => {
    const p = seq[2]
    const key = E(t, 790.31, 793.87)
    trace([p.x - p.w / 2, 270], [p.x + p.w / 2, 270], key, Y, 5)
    network(641, 543, 629, 67, key, 1, true)
    put('xx', 311, 518, 68, t, 795.15, 798.53)
    ray([443, 526], [583, 526], E(t, 796.11, 798.25), C, 4.5, 15)
    ray([1331, 526], [1436, 526], E(t, 798.53, 799.33), P, 4.5, 15)
    put('single', 1636, 521, 54, t, 798.73, 800.86)
    put('transformer', 960, 797, 62, t, 806.26, 808.17)
  })
}
function model(t) {
  const { u, draw, add, box, hl } = view(t)
  const k = E(t, 828.52, 832.67)
  const left = E(t, 869.57, 873.77)
  const center = mix(958, 672, left)
  const y = mix(361, 177, k)
  I.group(t, center, y, 83 - 15 * k)
  const s = 1 - E(t, 852.56, 854.54)
  scope(s, () => {
    const rows = E(t, 841.65, 845.48),
      v = E(t, 834.1, 836.94)
    for (let j = 0; j < 4; j++) {
      const dy = 528 - 46 * j * rows
      const p = E(t, 841.37 + j * 0.56, 842.96 + j * 0.56)
      if (j !== 0 && p === 0) continue
      const a = j ? rows : 1
      const x = 536 + j * 17 * rows
      c.beginPath()
      c.roundRect(x, dy, 849, 158, 16)
      c.fillStyle = K
      c.fill()
      scope(a, () => {
        c.setLineDash([2015 * (j ? p : v), 2050])
        stroke(j ? B : M, 4)
      })
    }
    put('transformer', 1011, 469, 73, t, 849.82, 851.75)
  })
  if (t >= 852.92) {
    const off = E(t, 865.5, 870.73)
    I.tokenRows(t, 1, 158 * (1 - off), 0, false)
    for (let [j, x] of [I.tokenX[1], I.tokenX[2], I.tokenX[4]].entries()) {
      const r = E(t, 858.81 + j * 0.67, 859.89 + j * 0.67)
      trace(
        [x - 47 + 158 * (1 - off), 783],
        [x + 47 + 158 * (1 - off), 783],
        r,
        Y,
        4.6,
        1 - E(t, 865.35, 867.23)
      )
    }
  }
}
function embeddings(t) {
  const { u, box: mark, hl, txt } = view(t)
  I.input(t)
  const p = E(t, 889.38, 893.66)
  const q = E(t, 894.59, 900.6)
  const r = E(t, 903.31, 908.01)
  const fade = 1 - E(t, 907.31, 911.76)
  scope(fade, () => {
    I.square(t, 1392, 541, 498, 157, 889.4, 891.4)
    for (let j = 0; j < 7; j++) {
      const x = 1206 + j * 62
      const quiz = E(p, j * 0.096, 0.423 + j * 0.096)
      put(
        'question2',
        x,
        541,
        54,
        t,
        889.6 + j * 0.24,
        890.43 + j * 0.34,
        1 - E(q, j * 0.087, 0.18 + 0.087 * j)
      )
      const m = E(q, 0.165 + j * 0.087, 0.46 + j * 0.09)
      const y = 541 + mix(32 * sin(j + 8 * q), 29 * cos(j * 4.12 + 1), r)
      const dy = 541 + 29 * cos(j * 4.12 + 1)
      trace([x, 541], [x, y], m, G, 13)
    }
  })
  // Row components turn as a single object. The row heads remain in place.
  const rotate = E(t, 932.72, 935.14) - E(t, 940.41, 943.7) + E(t, 949.52, 951.94) - E(t, 952.62, 955.33)
  scope(E(t, 924.23, 926.49) * (1 - E(t, 955.31, 957.47)), () => {
    const x = 702,
      y = 400
    const angle = PI * 0.5 * rotate,
      ux = cos(angle),
      uy = sin(angle)
    for (let j = -3; j <= 3; j++) {
      const X = x + j * 36 * ux,
        Y = y + j * 36 * uy
      dot(X, Y, G, 10.5)
    }
    for (let i of [-1, 1]) {
      const X = x + i * 137 * ux,
        Y = y + i * 137 * uy
      line(X + 32 * uy, Y - 32 * ux, X - 32 * uy, Y + 32 * ux, M, 4)
      for (let side of [1, -1])
        line(
          X + 32 * uy * side,
          Y - 32 * ux * side,
          X + 32 * uy * side - i * 13 * ux,
          Y - 32 * ux * side - i * 13 * uy,
          M,
          4
        )
    }
    txt('row', 997, 397, 53, G, 322, 322.87, 1 - E(rotate, 0.04, 0.48))
    txt('column', 997, 397, 53, Y, 325, 325.38, E(rotate, 0.52, 0.96))
  })
  const f = E(t, 973.42, 975.09) - E(t, 985.2, 986.57)
  scope(f, () => {
    const input = row('ind5 to ev5', 901, 368, 73)
    render(input, t, 973.61, 976.47, 1 - E(t, 978.45, 979.37))
    const k = E(t, 978.47, 980.89)
    const xs = row('input5 ind1 last5', 709, 365, 52)
    xs[0].x -= 46
    xs[2].x += 46
    render(xs, t, 978.52, 981.27)
    ray([1286, 573], [1120, 573], E(t, 976.4, 977.96), Y, 4.7, 16)
    put('ev5', 1048, 572, 67, t, 976.79, 978.24)
    bezier(1093, 362, 1283, 457, k, M, 44)
  })
}
function draw(t) {
  if (t < 631) opener(t)
  if (t >= 626.8 && t < 724.98) scope(1 - E(t, 722.02, 724.97), () => combinations(t))
  if (t >= 719.12 && t < 824.66) scope(1 - E(t, 822.51, 824.54), () => distribution(t))
  if (t >= 821.47 && t < 877.36) model(t)
  if (t >= 877.36) embeddings(t)
}
module.exports = { init, draw }
