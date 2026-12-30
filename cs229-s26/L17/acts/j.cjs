'use strict'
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
  note,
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
  frame,
  at,
  use,
  pass,
  spline,
  per,
  trace,
  path
} = require('./reasoning.cjs')
const { max, min, sin, cos, PI } = Math
const terms = {
  jllm: [T`\mathrm{LLM}`, Y],
  jcot: [T`\text{Chain of thought}`, L],
  jadd: [T`1+1\,=?`, W],
  jk: [T`y_1,\ldots,y_k`, Y, 0.13],
  jleft: [T`\texttt{<think>}`, L],
  jright: [T`\texttt{</think>}`, L],
  jplease: [T`\text{Please}`, W],
  jstep: [T`\text{think step by step.}`, W],
  j5: [T`5\%`, G],
  j10: [T`10\%`, G],
  j20: [T`20\%`, G],
  jwhat: [T`?`, W]
}
for (let i = 1; i <= 3; i++) {
  for (const [k, col] of [
    ['x', C],
    ['z', L],
    ['y', Y]
  ]) {
    terms['j' + k + i + 'i'] = [k + '^{(' + i + ')}', col, -0.08]
  }
}
async function init() {
  await load(terms)
}
function start(t) {
  const e = E(t, 3387.99, 3391.3)
  const p = row('alg alg2', 960, 445 - 180 * e, 96 - 15 * e)
  p[0].x -= 100
  p[1].x += 100
  scope(1 - E(t, 3398.8, 3401.32), () => {
    render(p)
    for (let i = 0; i < 2; i++) {
      const x = p[i].x,
        sgn = i ? 1 : -1
      // Follow the moving baseline. Only extend the two curves once
      // there is space between the algorithm names and the LLM.
      const tail = 361 + 180 * (1 - e),
        u = E(t, 3389.21, 3391.3)
      spline(
        [
          [x, tail],
          [x, mix(tail, 556, 121 / 195)],
          [960 + sgn * 94, 469],
          [960 + sgn * 69, 556]
        ],
        u,
        p[i].k === 'alg' ? Y : C
      )
    }
    put('jllm', 960, 635, 100, t, 3389.35, 3391.24)
  })
}
function board(t) {
  if (t < 3401.32) start(t)
  const e = E(t, 3405.74, 3409.11),
    d = E(t, 3438.58, 3442.43)
  const v = E(t, 3488.5, 3491.41)
  const f = E(t, 3517.7, 3522.25)
  const tiny = E(t, 3525.13, 3528.91)
  const w = E(t, 3540.64, 3543.7)
  const z = E(t, 3552.9, 3556.79)
  const center = 445 - e * 76 - 159 * d
  const top = row('jcot', 960, 444 + 185 * e, 84 - 14 * e)
  const low = trace(960, mix(550, 381, v), 84 + 4 * v)
  const pp = row('jq', mix(960, 589, e), center, 92 - 20 * d)[0],
    an = row('jk', 1321, center, 92 - 20 * d)[0]
  if (t < 3443.78) render(top, t, 3400.45, 3404.73, 1 - E(t, 3439.43, 3443.78))
  if (t < 3491.41) {
    scope(1 - E(v, 0, 0.53), () => {
      item(pp, t, 3411.07, 3414.72)
      item(an, t, 3422.76, 3425.4)
      for (let [p, txt, col, begin] of [
        [pp, 'Question', C, 3415.5],
        [an, 'Answer', Y, 3425.25]
      ]) {
        const a = E(t, begin, begin + 0.85)
        brace(p.x, center + 79, p.w, 25, col, a)
        note(txt, p.x, center + 161, 54, col, t, begin + 0.27, begin + 2)
      }
      per(t, 3418.42, 3423, () => put('jadd', pp.x, 174, 76))
      under(pp, t, 3427.79, 3430.28, C)
      under(an, t, 3429.12, 3432.02, Y)
      mark({ ...an, h: an.h + 34 }, t, 3434.08, 3437.78, P)
    })
  }
  if (t < 3514.73) {
    item(low[0], t, 3442.01, 3446.41)
    const width = bounds(low, 1, 2),
      x = width.x
    let u = E(t, 3446.57, 3449.95)
    line(x - width.w / 2, low[1].y + 77, x + (u - 0.5) * width.w, low[1].y + 77, W, 3.9, u * (1 - v))
    item(low[1], t, 3451, 3455.17)
    item(low[2], t, 3455.35, 3457.67)
    const tag = 1 - E(t, 3470.5, 3473.56)
    eq('jleft jj jright', x, 766, 60, t, 3460.3, 3469.13, tag)
    under(low[1], t, 3479.15, 3481.89, L)
    under(low[2], t, 3481.05, 3483.31, Y)
    const step = win(t, 3491.81, 3514.48, 1.15)
    brace(low[1].x, 495, low[1].w + 11, 30, L, step)
    note('step by step', low[1].x, 606, 62, L, t, 3492.88, 3494.75, step)
    mark({ ...low[2], h: low[2].h + 37 }, t, 3503.3, 3506.35, Y)
    under(low[1], t, 3508.44, 3511.18, L)
    return
  }
  if (t < 3528.91) {
    const a = trace(960, 381 - 221 * f, 88 - 23 * f)
    const r = row('jx1i comma jz1i comma jy1i', 960, 160, 80)
    for (let i = 0; i < 3; i++) {
      const phase = E(tiny, 0.12 * i, 0.76 + 0.12 * i)
      const src = { ...a[i], s: 39, x: mix(a[i].x, r[i * 2].x, 0.68) }
      move(a[i], src, E(phase, 0, 0.48), 0, 1 - E(phase, 0.25, 0.48))
      move({ ...src, k: r[i * 2].k }, r[i * 2], E(phase, 0.48, 0.95), 0, E(phase, 0.48, 0.69))
    }
    item(r[1], tiny, 0.65, 1)
    item(r[3], tiny, 0.65, 1)
  }
}
function examples(t) {
  const u = E(t, 3552.9, 3556.79)
  const v = E(t, 3579.9, 3584.33)
  const y = mix(694, 315, E(v, 0.35, 1)),
    sc = mix(84, 93, v)
  let x = mix(960 - (552 * 84) / 88, 378, v)
  const p = row('jq', x, y, sc)[0]
  if (t < 3584.33) {
    scope(1 - E(v, 0, 0.52), () => {
      for (let i = 1; i <= 3; i++) {
        const col = 375 + 564 * (i - 1)
        const a = row(
          'jx' + i + 'i comma jz' + i + 'i comma jy' + i + 'i',
          mix(960, col, u),
          mix(160 + 169 * (i - 1), 272, E(u, 0.65, 1)),
          80 - 7 * u
        )
        if (i === 1) {
          if (t >= 3528.91) render(a)
        } else {
          const first = i === 2 ? 3532.78 : 3545.46
          render(a, t, first, first + (i === 2 ? 3.72 : 5.71))
          if (i === 3) {
            under(a[0], t, 3546.21, 3548, C)
            under(a[2], t, 3548.21, 3550.41, L)
            under(a[4], t, 3550.29, 3552.81, Y)
          }
        }
        if (i < 3) put('comma', col + 283, 284, 73, t, 3555.65, 3556.6)
      }
      brace(960, 376, 1590, 30, C, E(t, 3556.47, 3557.19))
      note('examples', 960, 463, 56, C, t, 3556.32, 3557.39)
      note('few-shot CoT', 960, 105, 62, W, t, 3562.2, 3564.44)
    })
  }
  const squeeze = E(t, 3628.75, 3633.04)
  const relax = E(t, 3638.16, 3641.54)
  const ft = E(t, 3651.46, 3656.6)
  const q = trace(960, 363, 88)
  const b = trace(960, 694, 84)
  if (t < 3584.33) item(p, t, 3538.92, 3541.93)
  else if (t < 3633.04) move(p, q[0], squeeze)
  if (t < 3584.33) {
    for (let i = 1; i <= 2; i++) {
      const mid = i === 1 ? 3558.84 : 3560.32
      move(b[i], b[i], v, 0, E(t, mid, mid + 1.4) * (1 - E(v, 0, 0.43)))
    }
    under(p, t, 3559.07, 3561.33, C)
  }
  if (t > 3574) {
    note(
      'zero-shot CoT',
      960,
      mix(812, 124, E(v, 0.52, 1)),
      60,
      W,
      t,
      3575.55,
      3578.46,
      (1 - squeeze) * (1 - E(v, 0.06, 0.43) + E(v, 0.9, 1))
    )
    const tag = row('jplease jstep', 1227, 316, 66)
    tag[0].x -= 16
    tag[1].x += 16
    item(tag[0], t, 3592.63, 3594.81, 1 - squeeze)
    item(tag[1], t, 3594.97, 3600.48, 1 - squeeze)
    under(tag[0], t, 3595.43, 3597.59, L)
    const pp = bounds(tag)
    under(pp, t, 3602.61, 3606.63, C)
    under(pp, t, 3609.09, 3613.75, C)
    const output = trace(732, 559, 84)
    if (t < 3633.04) {
      for (let i = 1; i <= 2; i++) {
        const a = i === 1 ? 3605.53 : 3607.59
        if (t < 3628.75) item(output[i], t, a, a + 1.87)
        else move(output[i], q[i], squeeze)
      }
      under(output[1], t, 3612.18, 3614.67, L)
      under(output[2], t, 3614.34, 3616.14, Y)
    }
    note('accuracy', 544, 755, 58, W, t, 3618.51, 3619.67, 1 - E(t, 3624.83, 3627.6))
    ;['j5', 'j10', 'j20'].forEach((k, i) =>
      put(k, 897 + i * 263, 753, 75, t, 3619.41 + i, 3620.32 + i, 1 - E(t, 3624.83, 3627.6))
    )
    mark(pp, t, 3616.13, 3620.14, L, 37)
  }
  if (t >= 3633.04 && t < 3656.6) {
    const dest = trace(960, 363 - 129 * ft, 88)
    render(dest)
    mark({ ...dest[1], h: dest[1].h + 35 }, t, 3636.94, 3641.94, L)
    brace(dest[1].x, 480 - 129 * ft, dest[1].w + 62, 31, L, relax * (1 - ft))
    put('jwhat', dest[1].x, 611 - 129 * ft, 96, t, 3640.47, 3641.79, 1 - ft)
  }
}
function training(t) {
  const fold = E(t, 3668.39, 3672.08)
  const idea = E(t, 3673.49, 3676.26)
  const peek = win(t, 3683.55, 3691.74, 1.24)
  const q = trace(960, 234 + 74 * idea, 88)
  const u = E(t, 3694.56, 3699.1)
  const zz = E(t, 3729.76, 3734.57) - E(t, 3742.78, 3748.2)
  const shape = u * (1 - zz)
  if (t >= 3656.6) {
    scope(1 - E(peek, 0, 0.54), () => item(q[1]))
    item(q[0])
    item(q[2])
    put('jj', q[1].x, q[1].y, 91, 1, -1, 0, E(peek, 0.46, 1))
    note('summary', q[1].x, 444, 58, L, t, 3687.43, 3689.55, peek)
  }
  note('instruction tuning', 960, 687, 64, W, t, 3657.59, 3659.83, 1 - E(t, 3665.76, 3667.23))
  if (t < 3672.08) {
    for (let i = 1; i <= 3; i++) {
      const x = 960 + 515 * (i - 2)
      const cols = row('jx' + i + 'i comma jz' + i + 'i comma jy' + i + 'i', x, 442 - 51 * fold, 65)
      render(cols, t, 3660.18 + 1.35 * i, 3662.28 + 1.35 * i, 1 - fold)
    }
  }
  note('supervised fine-tuning', 960, 687, 64, W, t, 3667.34, 3669.61, 1 - idea)
  mark({ ...q[1], h: q[1].h + 35 }, t, 3671.1, 3674.52, L)
  if (t >= 3674.85) {
    const l = q[0].x,
      r = q[2].x
    const a = [l, 610],
      b = [r, 610]
    const openness = 1 - peek
    const f = E(t, 3676.8, 3681.13)
    disk(...a, 10, C, openness * f)
    disk(...b, 10, Y, openness * E(t, 3680, 3681.13))
    path(t, l + 13, 610, r - l - 36, 211, shape, f, openness)
    under(q[1], t, 3691.91, 3694.69, L)
    mark({ ...q[0], h: q[0].h + 68 }, t, 3701.42, 3704.33, C)
    per(t, 3696.04, 3702.14, () => eq('dots', q[1].x, 804, 77))
    const suggest = win(t, 3705.36, 3711.56, 1.13)
    line(l + 11, 610, r - 25, 610, M, 2.5, suggest)
    per(t, 3715.1, 3721.17, () => {
      const p = E(t, 3715.1, 3718.78)
      spline(
        [
          [l + 245, 471],
          [l + 414, 312],
          [r - 121, 498],
          [r - 104, 656]
        ],
        p,
        B,
        3.7
      )
    })
    mark({ ...q[1], h: q[1].h + 35 }, t, 3723.87, 3727.15, L)
    brace(q[1].x, 235, q[1].w + 16, -30, L, E(t, 3749.84, 3751.6))
    note('supervised fine-tuning', q[1].x, 132, 60, W, t, 3751.17, 3753.8)
  }
}
function draw(t) {
  if (t < 3528.91) board(t)
  // Feed the common row exactly once, including frame 219396.
  if (t >= 3528.91 && t < 3656.6) examples(t)
  if (t >= 3656.6) training(t)
}
module.exports = { init, draw }
