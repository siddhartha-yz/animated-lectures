'use strict'
// Spring 2026 Lecture 20, 493.60–957.48 s. Notes §21.1, eq. (21.10).
const {
  T,
  c,
  W,
  Y,
  C,
  G,
  P,
  B,
  L,
  R,
  M,
  O,
  K,
  mix,
  E,
  win,
  scope,
  curve,
  tip,
  arrow,
  line,
  disk,
  brace,
  label,
  init: load,
  put,
  eq,
  item,
  row,
  move,
  bounds,
  render,
  under,
  mark,
  at,
  use,
  room,
  replaceTerms: pass,
  spline
} = require('./policy.cjs')
const { result } = require('./a.cjs'),
  { withC, terms: fromB } = require('./b.cjs')
const { max, min, sin, cos, PI } = Math
const terms = {
  ...fromB,
  retT: [T`R_{\ge t}`, G, 0.08],
  sumP: [T`\sum_{t'=0}^{T-1}`, W],
  past: [T`\sum_{t'<t}`, O, 0.24],
  fut: [T`\sum_{t'\ge t}`, G, 0.24],
  gp: [T`\gamma^{t'}`, L, -0.09],
  rp: [T`R(s_{t'},a_{t'})`, G],
  oldr: [T`R(s_{t'},a_{t'})`, O],
  hist: [T`s_0,a_0,\ldots,s_{t-1},a_{t-1},s_t`, C, 0.055],
  shist: [T`s_0,a_0,\ldots,s_t`, C, 0.055],
  eh: [T`\mathbb E_{s_0,a_0,\ldots,s_t}`, W, 0.19],
  ea: [T`\mathbb E_{a_t}`, W, 0.105],
  mid: [T`\Bigm|`, W],
  ll: [T`\Bigl[`, W],
  rrr: [T`\Bigr]`, W],
  stm: ['s_{t-1}', C, 0.08],
  tm: ['t-1', W],
  tm1: [T`t+1`, W],
  tm2: [T`a_{t-1}`, Y, 0.08],
  t0: ['0', W],
  tl: ['t', Y],
  tl0: [T`t'<t`, O],
  tl1: [T`t'\ge t`, G],
  pivot: [T`s_{t+1}`, C, 0.08]
}
async function init() {
  await load(terms)
}
const early = 'nar rets eq sumt ep bigl nar log act dot sumP gp rp bigr'
const sum = 'nar rets eq ep bigl sumt nar log act dot retT bigr'
const sumLine = (y = 253, s = 82) => row(sum, 960, y, s)
const formula = (y = 604, s = 85) => row('retT eq fut gp rp', 960, y, s)
const claim = (y = 137, s = 73) => row('ep bigl nar log act dot past gp oldr bigr eq zero', 960, y, s)
const common = 'eh bigl ea ll nar log act dot past gp oldr mid shist rrr bigr'
function clock(t, ps, ts) {
  if (ts.length !== ps.length) throw Error('bad times')
  ps.forEach((p, i) => {
    if (ts[i]) item(p, t, ...ts[i])
  })
}
function history(t, A, two = false) {
  if (A < 0.001) return
  scope(A, () => {
    const dx = [206, 470, 808, 1150, 1520, 1755],
      y = 487 + (two ? 95 * E(t, 885.7, 890.87) : 0)
    const wr = (k, i, col, a, b, d = 0) => {
      let v = two ? 1 : E(t, a, b)
      put(k, dx[i] + d, y - 68, 78, t, two ? -2 : a, two ? -1 : b)
      disk(dx[i], y, 7.5, col, v)
    }
    for (let i = 1; i < dx.length; i++) {
      let u = two
        ? 1
        : E(t, [0, 635.5, 637, 638.1, 639.31, 640.33][i], [0, 636.62, 638.35, 639.55, 640.76, 641.34][i])
      line(dx[i - 1], y, mix(dx[i - 1], dx[i], u), y, i < 3 ? O : i === 3 ? Y : G, 3.4, u)
    }
    wr('rl0', 0, C, 634.55, 635.8)
    wr('dots', 1, M, 635.68, 636.93)
    wr('stm', 2, C, 636.5, 637.72)
    wr('st', 3, C, 637.46, 638.65)
    wr('pivot', 4, C, 639.17, 640.54)
    wr('dots', 5, M, 640.41, 641.72)
    for (const [i, k] of [
      [0, 'a0'],
      [2, 'tm2'],
      [3, 'at']
    ]) {
      const x = (dx[i] + dx[i + 1]) / 2
      put(k, x, y + 65, 70, t, two ? -2 : 635.72 + i * 0.47, two ? -1 : 636.97 + i * 0.47)
      if (i === 3) {
        const q = two ? 0 : win(t, 648.26, 659.55)
        brace(x, y + 128, 210, 29, Y, q)
        put('nextp', x, y + 218, 63, 1, -2, -1, q)
      }
    }
    const a = two ? win(t, 864.6, 876.18) : win(t, 640.58, 657.06)
    brace(670, y + 139, 951, 33, O, a)
    put('tl0', 670, y + 239, 68, 1, -2, -1, a)
    if (two) {
      const u = win(t, 874.62, 892.91)
      brace(1446, y + 139, 603, 33, G, u)
      put('tl1', 1446, y + 239, 68, 1, -2, -1, u)
    }
  })
}
function draw(t) {
  const { below, rim, rect, words } = use(t)
  const sec = (a, b) => E(t, a, b)
  // The old result remains for comparison while the sum moves outside.
  const regroup = sec(496.3, 498.97),
    fall = sec(555.8, 558.35)
  if (t <= 607.41) {
    const before = result(198 - 39 * regroup, 80)
    const target = row(early, 960, 485 - 326 * fall, 73)
    room(before, 3, 3, t, 506.68, 511.32, 15, 24)
    room(target, 3, 3, t, 551.72, 557.51, 22, 31, 0.55)
    const pushSum = sec(515, 517.89)
    scope(1 - sec(556.01, 557.51), () => {
      render(before)
      below(bounds(before, 6, 9), 176.08, 177.39, P)
      rim(before[5], 177.34, 178.9, G)
      rim({ ...before[3], h: before[3].h + 40 }, 179.02, 180.14, C, 20)
      below(before[6], 180.25, 181.67, Y)
      below(before[5], 184.18, 185, Y)
      below(before[6], 187.31, 189.4, Y)
    })
    scope(1 - sec(494.9, 497.16), () => render(withC(574 + 60 * regroup)))
    const swap = sec(603.14, 605.71)
    const vanish = sec(604.83, 607.39)
    scope(1 - vanish, () => {
      c.translate(0, -21 * swap)
      const times = [
        [500.75, 502.05],
        [501.67, 504.38],
        [504.53, 506.84],
        null,
        [526.44, 527.67],
        [527.61, 528.51],
        [528.55, 529.67],
        [529.72, 531.24],
        [531.03, 536.87],
        [537.55, 538.6],
        [540.33, 544.82],
        [545.02, 546.79],
        [547.11, 550.19],
        [550.45, 552.24]
      ]
      clock(t, target, times)
      if (pushSum > 0) move(before[6], target[3], pushSum, 97, E(pushSum, 0.33, 0.68))
      below(target[3], 182.12, 183.06, Y)
      below(bounds(target, 6, 8), 183.19, 184.17, P)
      below(bounds(target, 10, 12), 185.68, 187.66, G)
      rim(target[3], 188.05, 189.66, Y, 23)
      const block = bounds(target, 10, 12)
      const v = sec(558.16, 560.9)
      brace(block.x, block.y + 117, block.w, 31, G, v)
      const down = row('past gp oldr plus fut gp rp', 960, 521 - 139 * swap, 78)
      room(down, 4, 4, t, 578.49, 583.53, 15, 27)
      clock(t, down, [
        [561.11, 564.75],
        [564.94, 566.24],
        [566.13, 571.71],
        [572.8, 573.86],
        [575.9, 579.55],
        [580.35, 581.94],
        [581.88, 586.35]
      ])
      below(down[2], 192, 193.22, O)
      rim(down[4], 194.14, 194.5, G, 26)
      below(down[5], 195.09, 196.24, L)
      const later = bounds(down, 4, 6)
      brace(later.x, 640 - 139 * swap, later.w, 28, G, sec(594.35, 596.01))
      put('retT', later.x, 748 - 139 * swap, 82, t, 596.29, 598.85)
      rect(bounds(down, 0, 2), 200, 202.08, O)
    })
  }
  if (t >= 600 && t < 896.21) {
    // Past reward. The assertion is written before the proof on the next board.
    const line1 = claim(536 - 126 * sec(607.56, 609.42) - 273 * sec(632.12, 634.83))
    scope(1 - sec(883.82, 887.2), () => {
      clock(t, line1, [
        [605.73, 607.63],
        [607.59, 608.41],
        [608.49, 609.57],
        [609.77, 610.24],
        [610.29, 614.47],
        [614.72, 615.27],
        [615.3, 618.64],
        [619.14, 621.87],
        [624.96, 629.41],
        [629.73, 630.82],
        [630.97, 631.59],
        [631.42, 632.05]
      ])
      below(bounds(line1, 6, 8), 208.9, 211.47, O)
      below(line1[4], 211.86, 214.92, Y)
      rim(line1[11], 218.3, 220.2, G)
      below(bounds(line1, 6, 8), 268.05, 270.66, O)
    })
    history(t, win(t, 634.13, 666.48, 1.22))
    if (t >= 665.11 && t < 866.67) {
      const y = 441 - 114 * sec(773.65, 776.25),
        s = 62
      const nested = row(common, 960, y, s, 1740)
      room(nested, 2, 2, t, 720.12, 728.42, 13, 21)
      room(nested, 8, 10, t, 766.36, 781.67, 14, 15)

      const A = 1 - sec(861.69, 864.91)
      scope(A, () => {
        if (t < 794.8) {
          // Left subscript is written in the actual order s0,a0,...,s_{t-1},a_{t-1},st.
          const top = nested[0],
            trans = sec(682.73, 683.35)
          put('EE', top.x, top.y - 15, 66, t, 666.3, 669.3, 1 - trans)
          put('hist', top.x + 110, top.y + 116, 51, t, 672.3, 682.96, 1 - trans)
          item(top, t, 683.31, 684.12)
          clock(t, nested, [
            null,
            [684.18, 685.3],
            [689.3, 692.39],
            [692.53, 694.06],
            [694.18, 694.95],
            [694.8, 695.91],
            [696, 699.21],
            [699.46, 700.22],
            [702.15, 705.72],
            [705.69, 708.71],
            [713.6, 718.89],
            [721.65, 724.17],
            [728.18, 737.86],
            [737.92, 739.42],
            [739.56, 740.82]
          ])
          rim(nested[2], 230, 231.45, C)
          below(nested[12], 232.54, 234.64, C)
          below(nested[0], 235, 236.67, C)
          below(bounds(nested, 2, 13), 236.69, 238.1, Y)
          below(nested[0], 238.08, 240.4, C)
          below(nested[12], 241.56, 242.65, C)
          rect(bounds(nested, 8, 10), 242.39, 246.62, O, 12)
          if (t >= 769.06) {
            const u = sec(769.53, 772.82)
            const block = bounds(nested, 2, 13)
            brace(block.x, block.y + 105, block.w, 30, C, u * (1 - sec(790.79, 792.42)))
          }
        }
        const inner0 = row('ea ll nar log act mid shist rrr dot past gp oldr', 960, 655, 67, 1630)
        const inner1 = row('ea ll nar log act mid st rrr dot past gp oldr', 960, 655, 67, 1630)
        room(inner0, 9, 11, t, 803.21, 807.76, 14, 0)
        room(inner1, 6, 6, t, 824.23, 828.35, 19, 13, 0.51)
        const constant = bounds(inner0, 9, 11)
        // Carry the identical past-reward factors out along three parallel arcs.
        const take = sec(791.39, 794.8),
          mark = sec(815.16, 823.89)
        if (t >= 774.99 && t < 794.8) {
          clock(t, inner0, [
            [775.53, 777.94],
            [777.89, 778.44],
            [778.5, 779.48],
            [779.88, 780.89],
            [781.28, 785.63],
            [785.86, 787.15],
            [787.32, 791.54],
            [791.65, 792.42],
            [793, 793.78],
            null,
            null,
            null
          ])
          if (take > 0)
            for (let i = 0; i < 3; i++) {
              const p = nested[8 + i],
                q = inner0[9 + i]
              const side = sec(791.91, 793.5),
                down = sec(791.39, 794.8)
              put(
                p.k,
                mix(p.x, q.x, side),
                mix(p.y, q.y, down),
                mix(p.s, q.s, side),
                1,
                -1,
                0,
                E(t, 792.54, 793.16)
              )
            }
        }
        // Fold the outer expectation out of view briefly, as the speaker does.
        if (t >= 794.8 && t < 827.87) {
          pass(inner0, inner1, mark, [
            [0, 0],
            [1, 1],
            [2, 2],
            [3, 3],
            [4, 4],
            [5, 5],
            [7, 7],
            [8, 8],
            [9, 9],
            [10, 10],
            [11, 11]
          ])
          below(inner0[6], 249.34, 250.01, C)
          rect(constant, 250.13, 252.08, O, 11)
          below(inner0[6], 253.11, 255.06, C)
          rim(inner1[6], 256.1, 257.06, C)
        }
        // The score, then the inner product with the fixed factor, then E[0].
        if (t >= 794.8) {
          const z = sec(794.8, 796.32)
          scope(1 - z, () => render(nested))
          const zeroFactor = row('zero dot past gp oldr', 960, 655, 77)
          const zeroInner = row('eh bigl zero dot past gp oldr bigr', 960, 441, 77)
          const base0 = row('eh bigl zero bigr', 960, 441, 87)
          const base1 = row('eh bigl zero bigr eq zero', 960, 441, 87)
          if (t >= 827.87 && t < 838.96) {
            const v = sec(828.14, 831.33)
            pass(inner1, zeroFactor, v, [
              [8, 1],
              [9, 2],
              [10, 3],
              [11, 4]
            ])
          }
          if (t < 839.1) {
            const ref = row('Epa lsq nar logp rsq eq zero', 960, 367, 71)
            render(ref, t, 796.88, 801.38, 1 - sec(837.21, 839.1))
            below(bounds(ref, 2, 3), 257.77, 259.52, Y)
          }
          if (t >= 838.96 && t < 846.46) {
            const change = sec(839.1, 841.61)
            pass(zeroFactor, zeroInner, change, [
              [0, 2],
              [1, 3],
              [2, 4],
              [3, 5],
              [4, 6]
            ])
            below(bounds(zeroInner, 4, 6), 261.52, 263.15, O)
          }
          if (t >= 846.46 && t < 851.95) {
            pass(zeroInner, base0, sec(846.53, 849.76), [
              [0, 0],
              [1, 1],
              [2, 2],
              [7, 3]
            ])
            rim(base0[2], 264.5, 265.02, G)
          }
          if (t >= 851.95)
            pass(base0, base1, sec(852.01, 854), [
              [0, 0],
              [1, 1],
              [2, 2],
              [3, 3]
            ])
        }
      })
    }
    history(t, win(t, 863.77, 896.19, 2.15), true)
  }
  if (t > 883.65) {
    const p = sumLine(),
      f = formula()
    clock(t, p, [
      [891.4, 892.46],
      [892.58, 894.78],
      [894.97, 896.8],
      [898.5, 900.24],
      [900.37, 901.33],
      [901.66, 904.92],
      [904.8, 905.86],
      [905.92, 907.18],
      [907.23, 911.77],
      [912, 912.57],
      [916.93, 918.79],
      [918.72, 919.73]
    ])
    below(p[10], 279.09, 281.51, G)
    words('reward-to-go', 960, 441, 64, G, 279.13, 280.39, 1 - sec(927.11, 929.51))
    clock(t, f, [
      [925.78, 926.66],
      [926.71, 928.21],
      [928.27, 931.37],
      [932.89, 936.39],
      [936.77, 943.39]
    ])
    below(bounds(p, 7, 8), 284.05, 285.04, Y)
    below(bounds(f, 2, 4), 285.13, 286.46, G)
  }
}
module.exports = { draw, init, sumLine, formula, terms, clock }
