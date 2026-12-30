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
const { bot, tape } = require('./tape.cjs')
const { hand } = require('./ink.cjs')
const { F } = require('./b.cjs')
const J = {
  ...F,
  trans: ['P_{sa}(\\cdot)', L],
  Z: ['z', C],
  prob: ['\\Pr', W],
  sgiv: ['\\mid', W],
  dimen: ['\\mathbb R^{|S|}', W, -0.08],
  p7: ['P_{7,L}', L, 0.131],
  five: ['5', C],
  six: ['6', C],
  eight: ['8', C],
  p9: ['0.9', G],
  p1: ['0.1', G],
  sumS: ["\\sum_{s'\\in S}", W, 0.139],
  arrow: ['\\longrightarrow', W],
  impl: ['\\Longrightarrow', W],
  nxt: ['s_{t+1}', C, 0.125],
  step: ['s_t', C, 0.13],
  act: ['a_t', Y, 0.13],
  fzero: ['0', W],
  fone: ['1', G]
}
const trans = 'PSA left Z right'
const dist = 'trans in dimen'
const normal = 'sumS PR eq one'
async function init() {
  await load(J)
}
function track(t, a = 1) {
  scope(a, () => {
    tape(960, 226, 1580, 10, 1, 1)
    const x = 1197
    bot(x, 285, 0.41, { lift: 0.123, look: 1 })
    if (t < 739.42) {
      bezier(x - 42, 174, x - 177, 130, 1, Y, -10, 1 - E(t, 736.26, 739.42))
      bezier(x + 52, 174, x + 179, 130, 1, Y, 10, 1 - E(t, 736.26, 739.42))
    }
  })
}
function input(t) {
  const a = E(t, 719.31, 723.49),
    b = E(t, 732.11, 739.97),
    d = E(t, 758.81, 763.68)
  const x = 960 - 409 * a,
    y = 704 - 210 * a
  track(t)
  const pos = row('S eq states', x, y - 206 + 206 * a, 76)
  const act = row('A eq acts', 960 + 421 * a, y, 76)
  const next = row('s in S sep a in A', 758, 486, 81)
  const m = E(b, 0.29, 1)
  ;[
    [pos, 2],
    [act, 6]
  ].forEach(([p, j]) => {
    render(p.slice(1), 1, -1, 0, 1 - E(b, 0.02, 0.36))
    move(p[0], next[j], m)
  })
  render(next.slice(0, 2), t, 740.35, 743.49)
  render(next.slice(3, 6), t, 744.13, 747.2)
  put('impl', 1190, 486, 75, t, 748.61, 749.94)
  note('what happens next', 1517, 484, 55, W, t, 750.15, 754.62)
  const p = put('PSA', 639 - 154 * d, 700, 86, t, 722.68, 724.05)
  note('transition dynamics', 1090, 714, 61, L, t, 724.13, 729.74, 1 - E(t, 755.45, 759.67))
  put('left', 795 - 154 * d, 700, 82, t, 759.15, 760.26)
  put('right', 920 - 154 * d, 700, 82, t, 759.91, 760.78)
  if (t > 762) {
    const s = { ...p, x: p.x + 0.144 * p.w, w: 0.249 * p.w }
    const f = { ...s, x: p.x + 0.401 * p.w }
    under(s, t, 763.95, 766.63, C)
    under(f, t, 766.51, 768.21, Y)
  }
  put('mul', 860 - 154 * d, 700, 86, t, 770.4, 772.16)
  note('next state', 1090, 709, 61, C, t, 770.61, 773.49)
}
function notation(t) {
  const a = E(t, 777.89, 782.39),
    r = E(t, 809.54, 813.49),
    h = E(t, 821.87, 825.17),
    j = E(t, 833.94, 837.75)
  if (!a) {
    input(t)
    return
  }
  track(t)
  scope(1 - E(a, 0, 0.67), () => {
    eq('s in S sep a in A', 758, 486, 81)
    put('impl', 1190, 486, 75)
    note('what happens next', 1517, 484, 55, W, t, 750.15, 754.62)
    note('next state', 1090, 709, 61, C, t, 770.61, 773.49)
  })
  const p = row(trans, 456, 554, 76)
  const n = row('eq prob left nxt eq Z sgiv step eq s sep act eq a right', 1154, 554, 64, 1066)
  move({ x: 485, y: 700, k: 'PSA', s: 86 }, p[0], a)
  move({ x: 641, y: 700, k: 'left', s: 82 }, p[1], a)
  move({ x: 766, y: 700, k: 'right', s: 82 }, p[3], a)
  item(p[2], t, 783.23, 785.18)
  render(n.slice(0, 3), t, 785.19, 787.34)
  render(n.slice(3, 6), t, 787.35, 792.89)
  item(n[6], t, 793.37, 795.44)
  render(n.slice(10, 14), t, 795.45, 800.49)
  render(n.slice(7, 10), t, 800.68, 802.25)
  item(n[14], t, 802.32, 802.94)
  const v = eq(dist, 960, 748, 74, t, 811.74, 819.67)
  under(v[2], t, 819.64, 822.42, C)
  if (h > 0) {
    const u = win(t, 823.33, 839.62, 0.76)
    const x = 1197,
      z = 114
    bezier(x - 38, z, 1039, z, h, L, 65, u)
    if (j > 0) {
      bezier(x + 38, z, 1355, z, j, L, -65, u)
    }
  }
}
function alternatives(t) {
  const a = E(t, 839.63, 844.94)
  if (a < 1)
    scope(1 - E(a, 0, 0.51), () => {
      render(row(trans, 456, 554, 76))
      render(row('eq prob left nxt eq Z sgiv step eq s sep act eq a right', 1154, 554, 64, 1066))
    })
  const r = E(t, 860.62, 867.84)
  track(t)
  const u = 1 - E(t, 857.65, 861.95)
  const p = eq(dist, 960 - 457 * r, 748 - 200 * a - 39 * r, 74, t, -1, 0, 1 - E(t, 893.24, 896.43))
  put('ltAct', 1197, 83, 67, t, 850.53, 851.96, 1 - E(t, 858.35, 863.22))
  bezier(1138, 125, 1039, 108, E(t, 851.87, 854.08), L, 15, u)
  bezier(1257, 125, 1357, 109, E(t, 855.16, 857.44), L, 15, u)
}
function mass(t) {
  if (t < 900.83) alternatives(t)
  else track(t, 1 - E(t, 976.65, 980.97))
  const k = E(t, 896.06, 900.27)
  const v = E(t, 939.64, 942.42)
  const sh = E(t, 974.05, 981.96)
  const x = 1197
  const X = 1331 - 101 * k,
    Y0 = 505 - 77 * k
  const P = E(t, 884.86, 888.04),
    Q = E(t, 895.49, 898.67)
  const pre = E(t, 872.41, 875.49)
  bezier(x - 35, 129, 1039, 110, pre, Y, 41, 1 - sh)
  if (t >= 890.18) {
    const p = E(t, 890.18, 892.85),
      A = 1 - sh
    curve(
      [
        [1231, 130],
        [1324, 61],
        [1164, 23],
        [1198, 114]
      ],
      L,
      4,
      A,
      p
    )
    tip(
      [
        [1231, 130],
        [1324, 61],
        [1164, 23],
        [1198, 114]
      ],
      L,
      14,
      A,
      p
    )
  }
  const arr = ['six', 'seven', 'eight', 'five']
  const values = ['p9', 'p1', 'zero', 'zero']
  const starts = [864.28, 894.65, 914.18, 921.66],
    closes = [888.06, 898.71, 917.92, 926.9]
  scope(1 - v, () => {
    arr.forEach((digit, i) => {
      const y = Y0 + i * 124
      const p = row('p7 left ' + digit + ' right eq ' + values[i], X, y, 69)
      item(p[0], t, starts[i], i ? starts[i] + 1.95 : 869.13)
      render(p.slice(1, 4), t, i ? starts[i] + 1.63 : 878.09, i ? closes[i] - 0.75 : 879.77)
      render(p.slice(4), t, i ? closes[i] - 0.92 : 884.73, closes[i])
      if (i === 0) under(p[0], t, 870.22, 875.08, Y)
      if (i === 2) under(p[2], t, 917.52, 921.53, C)
      if (i === 3) under(p[2], t, 925.82, 931.28, C)
    })
    scope(k, () => {
      for (let i = 1; i <= 10; i++) {
        const m = i === 6 ? P * 0.9 : i === 7 ? Q * 0.1 : 0
        const x = 253 + 49 * i,
          base = 697
        const H = 250 * m
        line(x - 21, base, x + 21, base, M, 3)
        if (H > 0) rect(x - 17, base - H, 34, H, i === 6 ? G : L)
        label(i, x, base + 38, 36, W)
        if (!H) put('fzero', x, base - 26, 36, t, 901.4 + 0.22 * i, 902.59 + 0.22 * i)
      }
      eq('p9 plus p1 eq one', 514, 816, 51, t, 898.63, 900.42)
    })
    if (t > 919) {
      mark({ x: 253 + 49 * 8, y: 671, w: 25, h: 30 }, t, 919.18, 921.89, Y, 6)
      mark({ x: 253 + 49 * 5, y: 671, w: 25, h: 30 }, t, 926.17, 930.99, Y, 6)
    }
  })
  const a = E(t, 943.84, 947.52)
  const moveUp = E(t, 979.94, 983.54)
  if (t > 942.4)
    scope(E(t, 942.4, 943.57), () => {
      const y = 509 - 297 * moveUp
      const p = row(trans, 960, y, 82),
        b = row('PSA left sp right', 960, y, 82)
      // The distribution remains the same. Only the argument is renamed.
      for (const j of [0, 1, 3]) move(p[j], b[j], E(a, 0.2, 0.78))
      item(p[2], 1, -1, 0, 1 - E(a, 0, 0.5))
      item(b[2], a, 0.52, 1)

      eq('p9 plus p1 eq one', 960, 744, 77, t, 954.97, 958.31, 1 - E(t, 961.27, 964.77))
      const h = row(normal, 960, 729 - 376 * moveUp, 75)
      item(h[0], t, 964.42, 968.81)
      render(h.slice(1), t, 968.91, 974.09)
      under(b[0], t, 957.35, 961.11, Y)
    })
}
function follow(t) {
  if (t > 980.14)
    scope(1 - E(t, 999.1, 1001.76), () => {
      const y = 805 - 609 * E(t, 987.56, 989.84)
      put('S', 614, y, 86, t, 980.64, 981.26)
      put('A', 960, y, 86, t, 981.34, 982.12)
      put('PSA', 1306, y, 86, t, 982.12, 982.9)
    })
  const x = 735 - 328 * E(t, 1046.66, 1051.11),
    y = 452 - 41 * E(t, 1044.73, 1050.21)

  const s = put('s0', x, y, 94, t, 990.54, 992.16)
  note('initial state', x, 574, 62, C, t, 992.4, 998.57, 1 - E(t, 1000.32, 1004.66))
  under({ ...s, x: s.x + s.w * 0.315, w: s.w * 0.47 }, t, 994.71, 997.8, Y)
  function step(i, a, b, d, e) {
    const u = x + 545 * i
    const g = E(t, a, b),
      h = E(t, d, e)
    if (g > 0) {
      const p = eq('a' + i + ' in A', u + 272, y - 132, 77, t, a, b)
      bezier(u + 98, y, u + 450, y, g, Y)
      if (i === 1) under(p[0], t, 1062.08, 1066.75, Y)
    }
    if (h > 0) {
      const p = eq('s' + (i + 1) + ' sim P' + i, u + 272, y + 162, 76, t, d, e)
      if (i === 0) {
        under(p[2], t, 1036.18, 1041.67, L)
        mark({ ...p[2], x: p[2].x + 5, h: p[2].h + 23 }, t, 1041.76, 1045.55, G, 11)
      }
    }
    put('s' + (i + 1), u + 545, y, 94, t, i === 0 ? 1045.95 : 1071.28, i === 0 ? 1048.11 : 1073.59)
  }
  step(0, 1011.25, 1015.33, 1026.75, 1032.72)
  step(1, 1051.09, 1056.08, 1070.37, 1073.74)
  note('agent', x + 272, 174, 65, Y, t, 1000.35, 1006.51, 1 - E(t, 1049.21, 1051.7))
  note('environment', x + 272, 780, 59, L, t, 1016.96, 1022.13, 1 - E(t, 1050.41, 1053.69))
  if (t > 1073.33) {
    bezier(1613, y, 1742, y, E(t, 1073.63, 1075.73), Y)
    put('dots', 1794, y, 56, t, 1075.69, 1077.28)
  }
}
function draw(t) {
  if (t < 777.89) input(t)
  else if (t < 839.63) notation(t)
  else if (t < 860.62) alternatives(t)
  else if (t < 987.63) scope(1 - E(t, 985.42, 987.56), () => mass(t))
  if (t >= 979.83) follow(t)
}
module.exports = { init, draw, J, follow, normal, track }
