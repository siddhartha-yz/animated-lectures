'use strict'
const {
  c,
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
  data,
  scheduled,
  dot,
  dash,
  point,
  pc,
  vec,
  project,
  orth,
  nearest,
  nearSeq,
  lineSeq
} = require('./pca.cjs')
const { sin, cos, PI, hypot, max, min, sqrt, abs } = Math
async function init() {
  await load({
    has: ['\\alpha^2', Y],
    hu: ['\\lVert u_1\\rVert', R],
    hus: ['\\lVert u_1\\rVert^2', R],
    htwo: ['2', W],
    htwa: ['2\\alpha', Y],
    hleft: ['\\langle', W],
    hright: ['\\rangle', W],
    htrans: ['u_1^\\top', R, -0.07],
    hin: ['\\langle u_1,x\\rangle', W],
    hsq: ['{}^2', R, -0.34],
    hdd: ['\\frac{d}{d\\alpha}', M],
    hcoef: ['(u_1^\\top x)u_1', G],
    hproj: ['u_1u_1^\\top x', G],
    hau: ['\\alpha u_1', Y],
    hmap: ['\\Longrightarrow', M],
    hR: ['\\mathbb R', W],
    hspace: ['u_1,\\ldots,u_k\\in\\mathbb R^d', G],
    hres: ['\\left\\lVert x-\\sum_{i=1}^k\\alpha_i u_i\\right\\rVert^2', L],
    hbr: ['\\left(\\alpha_i^2-2\\alpha_i(u_i\\cdot x)\\right)', Y],
    hspan: ['\\operatorname{span}\\{u_1,\\ldots,u_k\\}', G],
    hmu: ['\\mu', Y],
    hireal: ['\\alpha\\in\\mathbb R', Y]
  })
}
const seq = 'pmin left psq plus has hu sub htwo pa hleft pu1 comma px hright right'
const done = 'pmin left psq plus has hus sub htwa htrans px right'
function build(t) {
  const { o, end, q, d, foot, set, a } = nearest(t)
  const m = E(t, 3495.46, 3498.37),
    e = E(t, 3512.31, 3515.32)
  const terms = row(seq, 960, 711, 72, 1538)
  const norm = 12 * win(t, 3481.11, 3485.88, 0.58)
  const inner = 16 * win(t, 3505.15, 3512.24, 0.58)
  const minGap = 30 * win(t, 3527.2, 3532.61, 0.58)
  terms.forEach(
    (v, i) =>
      (v.x +=
        (i < 5 ? -norm : i > 5 ? norm : 0) +
        (i < 9 ? -inner : i === 14 ? inner : 0) +
        (i === 0 ? -minGap : 0))
  )
  render(terms.slice(0, 2), t, 3460.45, 3462.75)
  for (let [j, b, dur] of [
    [2, 3462.71, 1.54],
    [3, 3465.16, 0.68],
    [4, 3466.04, 1.26],
    [5, 3467.71, 1.35],
    [6, 3469.58, 0.57],
    [7, 3470.67, 1.2],
    [8, 3472.94, 1.01]
  ])
    item(terms[j], t, b, b + dur)
  const u = terms[5],
    r = terms[6]
  const sq = put(
    'hsq',
    (u.x + u.w * 0.5 + r.x - r.w * 0.5) / 2 + 7,
    u.y - u.s * 0.54,
    u.s,
    t,
    3484.93,
    3486.57
  )
  frame(terms[5], t, 3481.71, 3484.96, R, 9)
  const unit = eq('pnorm1 eq one', 1331, 317, 61, t, 3493.52, 3497.52)
  const sk = E(t, 3490.62, 3492.35)
  line(
    u.x - u.w * 0.55,
    u.y + 41,
    mix(u.x - u.w * 0.55, sq.x + 13, sk),
    mix(u.y + 41, u.y - 51, sk),
    B,
    5,
    win(t, 3490.62, 3499.16, 0.31)
  )
  put('one', u.x + 36, u.y - 92, 49, t, 3492.22, 3493.64, 1 - E(t, 3497.63, 3499.46))
  const cross = bounds(terms, 9, 13)
  if (t < 3515.39) {
    render(terms.slice(9, 14), t, 3474.64, 3477.57, 1 - e)
    frame(cross, t, 3505.81, 3511.64, C, 8)
  }
  item(terms[14], t, 3477.22, 3478.4)
  const trans = eq('htrans px', cross.x, 711, 72, t, 3514.59, 3517.54)
  under(a[3], t, 3460.11, 3465.45, R)
  mark(terms[0], t, 3527.86, 3531.98, Y)
  const progress = E(t, 3535.1, 3538.13),
    v = E(t, 3538.17, 3540.78)
  const base = point(point(o, end, progress), foot, v)
  if (t > 3535.1 && t < 3542.69) {
    scope(win(t, 3535.1, 3542.69, 0.41), () => {
      line(...o, ...point(o, end, progress), R, 8)
      line(...q, ...base, L, 5.4)
      dot(...base, Y, 12)
    })
  }
  frame(a[3], t, 3540.84, 3545.51, R, 12)
  under(bounds(terms, 2, 5), t, 3542.93, 3546.32, R)
  mark({ x: a[2].x, y: a[2].y + a[2].s * 0.44, w: 37, h: 31 }, t, 3544.42, 3549.87, R, 8)
  under(terms[4], t, 3547.19, 3551.4, Y)
  under(set[1], t, 3566.58, 3569.64, Y)
  per(t, 3553.58, 3569.53, () => {
    const k = eq('hireal', 831, 296, 65, t, 3563.74, 3566.16)
    const p = E(t, 3554.92, 3557.83),
      loc = point(o, end, 0.34 + 0.42 * E(t, 3559.4, 3562.93))
    dot(...loc, Y, 12, p)
    put('hau', loc[0] + 20, loc[1] + 64, 51, t, 3556.62, 3558.51, 1 - E(t, 3562.66, 3564.18))
  })
}
// The expanded line stays on screen. Close the gaps of the handwritten
// corrections while aligning the exponent and the coefficient to the typeset row.
function alignExpansion(to, r) {
  const from = row(seq, 960, 711, 72, 1538)
  const trans = row('htrans px', bounds(from, 9, 13).x, 711, 72)
  for (const j of [0, 1, 2, 3, 4, 6]) move(from[j], to[j], r)
  move(from[14], to[10], r)
  move(trans[0], to[8], r)
  move(trans[1], to[9], r)
  const u = from[5],
    v = from[6]
  const sq = { k: 'hsq', x: (u.x + u.w * 0.5 + v.x - v.w * 0.5) / 2 + 7, y: u.y - u.s * 0.54, s: u.s }
  // Match each component to its own ink centre within the joined TeX glyph.
  function pair(a, b, end, split, ax, ay, bx, by) {
    const blend = E(r, 0.2, 0.95)
    for (const [p, x, y, lo, hi] of [
      [a, ax, ay, -300, split],
      [b, bx, by, split, 300]
    ]) {
      move(p, { ...p, x: end.x + x, y: end.y + y }, r, 0, 1 - blend)
      if (blend > 0) {
        c.save()
        c.translate((p.x - end.x - x) * (1 - r), (p.y - end.y - y) * (1 - r))
        c.beginPath()
        c.rect(end.x + lo, end.y - 130, hi - lo, 260)
        c.clip()
        c.globalCompositeOperation = 'lighter'
        item(end, 1, -1, 0, blend)
        c.restore()
      }
    }
  }
  pair(u, sq, to[5], 52, -17.48, 4.85, 70.1, -23.5)
  pair(from[7], from[8], to[7], -6, -24.1, 0, 17.57, 8.1)
}
function choose(t) {
  const settle = E(t, 3570.84, 3571.49)
  const roll = E(t, 3570.57, 3574.86) * settle
  const shrink = E(t, 3615.93, 3617.93)
  const fade = E(t, 3614.91, 3616.13)
  const o = [281, 420],
    d = [0.745, -0.667071],
    n = [d[1], -d[0]],
    len = 456
  const end = vec(o, d, len),
    foot = vec(o, d, len * 0.64),
    q = vec(foot, n, 138)
  const q0 = E(t, 3601.39, 3604.35)
  const left = point(o, vec(o, d, -68), q0)
  const p = E(t, 3573.03, 3575.12)
  scope(1 - fade, () => {
    if (p > 0) arrow(...left, ...point(left, end, p), R, 6, p, 18)
    const u = eq(lineSeq, 1191, 80, 57, t, 3575.18, 3577.87, 1, 653)
    const aa =
      0.57 + 0.33 * E(t, 3582.47, 3584.39) - 0.78 * E(t, 3584.37, 3586.51) + 0.52 * E(t, 3598.95, 3604.52)
    const knob = vec(o, d, len * aa)
    dot(...knob, Y, 11, E(t, 3579.08, 3580.47))
    put('hau', knob[0] + 71, knob[1] + 47, 58, t, 3579.54, 3581.51)
    put('hireal', 1032, 347, 62, t, 3586.62, 3588.83, 1 - E(t, 3598.13, 3601.23))
    const d0 = E(t, 3592.79, 3595.75)
    dash(...q, ...point(q, knob, d0), L, 4, d0)
    dot(...q, C, 11, d0)
    put('px', q[0] - 40, q[1] - 27, 54, t, 3593.27, 3594.81)
    orth(foot, d, n, 20, E(t, 3604.59, 3606.78))
  })
  const before = row(nearSeq, 960, 505, 66)
  const after = row(nearSeq, 1191, 505 - 288 * roll, 64, 972)
  const terms = row(done, 960, 711, 72, 1538)
  const next = row(done, 960, 504, 67, 1520)
  const target = row(done, 960, 326, 71, 1630),
    final = row(nearSeq, 960, 122, 69)
  const p2 = E(t, 3571.49, 3575.71)
  for (let j = 0; j < before.length; j++)
    move(...(shrink ? [after[j], final[j], shrink] : [before[j], after[j], roll]))
  if (settle < 1) alignExpansion(terms, settle)
  else
    for (let j = 0; j < terms.length; j++)
      move(...(shrink ? [next[j], target[j], shrink] : [terms[j], next[j], p2]))
  const ans = row('pa1 eq pinner', 1387, 357, 65)
  ans[2].x += 12
  render(ans, t, 3605.08, 3607.38, 1 - fade)
  mark(ans[2], t, 3606.97, 3613.33, R, 16)
  eq('hau eq hcoef', 960, 738, 76, t, 3608.86, 3612.96, 1 - fade)
}
function solve(t) {
  const z = E(t, 3625.89, 3627.93)
  const obj = row(nearSeq, 960, 122, 69)
  const full = row(done, 960, 326, 71, 1630)
  const gap = 14 * win(t, 3623.5, 3628.89, 0.6)
  full.forEach((v, i) => (v.x += i < 5 ? -gap : i > 5 ? gap : 0))
  if (t >= 3617.93) {
    render(obj)
    render(full)
  }
  const d = scheduled(
    'htwa hus sub htwo htrans px eq zero',
    960,
    554,
    73,
    t,
    [3619.6, 3620.43, 3621.45, 3621.89, 3622.43, 3622.95, 3623.72, 3624.06],
    0.87
  )
  under(bounds(full, 4, 9), t, 3619.15, 3624.71, R)
  under(bounds(d, 6), t, 3623.63, 3627.91, R)
  frame(full[5], t, 3624.15, 3628.21, R, 10)
  line(d[1].x - d[1].w * 0.5, d[1].y + 47, d[1].x + d[1].w * (z - 0.5), d[1].y + 47 - z * 95, B, 5, z)
  put('one', d[1].x + 46, 472, 43, t, 3627.33, 3628.11)
  const h = row('htwa sub htwo htrans px eq zero hmap pa1 eq pinner', 960, 764, 70)
  const starts = [
    3627.86, 3629.36, 3629.59, 3630.13, 3630.44, 3631.09, 3631.43, 3632.05, 3632.76, 3633.06, 3633.42
  ]
  h.forEach((v, i) => {
    v.x += i < 5 ? -6 : i >= 8 ? 18 : 0
    item(v, t, starts[i], starts[i] + 0.87)
  })
  frame(bounds(h, 0, 4), t, 3630.22, 3636.54, R, 13)
  frame(bounds(h, 8), t, 3633.73, 3638.63, R, 12)
}
// Orthographic camera about the point's perpendicular, with a fixed foot.
// The two components are measured from the same x and line as the 2D sketch.
function plane(t) {
  const roll = E(t, 3654.32, 3661.76),
    turn = E(t, 3662.47, 3668.93),
    lift = E(t, 3681.89, 3690.12)
  const theta = -0.657 + 1.15 * roll + 0.59 * turn + 0.64 * lift
  const beta = 0.77 + roll * 0.285 + turn * 0.085 - lift * 0.32
  const center = [512, 486]
  const loc = ([x, y, z]) => [
    center[0] + x * cos(theta) - y * sin(theta),
    center[1] + (x * sin(theta) + y * cos(theta)) * cos(beta) - z * sin(beta)
  ]
  const foot = [104, 92 * roll, 0],
    top = [104, 92 * roll, 222],
    mag = E(t, 3651.61, 3654.42)
  function segment(a, b, col, w = 3, alpha = 1) {
    line(...loc(a), ...loc(b), col, w, alpha)
  }
  const origin = [0, 0, 0]
  const X = 304,
    Yr = 231 * roll
  if (roll > 0)
    scope(0.225 * roll, () => {
      c.beginPath()
      for (let p of [
        [-X, -Yr, 0],
        [X, -Yr, 0],
        [X, Yr, 0],
        [-X, Yr, 0]
      ])
        c.lineTo(...loc(p))
      c.closePath()
      c.fillStyle = G
      c.fill()
    })
  // Keep the plane colour behind the point label; clip only the grid
  // and basis strokes, in screen coordinates after the camera rotation.
  const [tx, ty] = loc(top)
  c.save()
  c.beginPath()
  c.rect(0, 0, 1920, 1080)
  c.moveTo(tx + 62, ty - 21)
  c.arc(tx + 38, ty - 21, 24, 0, 2 * PI)
  c.clip('evenodd')
  for (let i = -3; i <= 3; i++) {
    const y = (i * Yr) / 3
    if (i !== 0) segment([-X, y, 0], [X, y, 0], G, 2.9, 0.62 * roll)
    segment([(i * X) / 3, -Yr, 0], [(i * X) / 3, Yr, 0], G, 2.9, 0.62 * roll)
  }
  segment([-X, 0, 0], [X, 0, 0], R, 4, mag)
  if (mag > 0) arrow(...loc(origin), ...loc([X * mag, 0, 0]), R, 6, mag, 16 * mag)
  if (roll > 0) arrow(...loc(origin), ...loc([0, Yr, 0]), B, 6, roll, 16 * roll)
  c.restore()
  const name = loc([X + 38 + 43 * turn, 0, 0]),
    nameB = loc([0, Yr + 46, 0])
  put('pu1', ...name, 53, t, 3653.86, 3655.29)
  put('pu2', ...nameB, 53, t, 3658.45, 3659.84)
  const dx = E(t, 3654.8, 3656.52)
  dot(...loc(top), C, 11, dx)
  put('px', tx + 38, ty - 21, 57, t, 3654.8, 3656.34)
  const l = E(t, 3661.77, 3664.29)
  dash(...loc(top), ...point(loc(top), loc(foot), l), L, 4.5, l)
  dot(...loc(foot), Y, 11, l)
  const h = E(t, 3666.48, 3669.72)
  segment(origin, [104, 0, 0], Y, 5, h)
  segment([104, 0, 0], foot, Y, 5, h)
  const q = E(t, 3685.19, 3687.61)
  segment(origin, foot, Y, 5.7, q)
}
function higher(t) {
  const p = E(t, 3650.39, 3653.82)
  const x = 960 + 421 * p
  const hs = eq('hspace', x, 158 - 36 * p, 77 - 17 * p, t, 3642.47, 3644.72)
  const cond = eq('pdot eq pdelta', x, 358 - 92 * p, 84 - 20 * p, t, 3645.27, 3648.56)
  frame(bounds(cond), t, 3673.52, 3677.02, R, 13)
  const opt = row('parg hres', x, 646 - 178 * p, 70 - 6 * p, 874)
  opt[0].x -= 20 * win(t, 3705.67, 3715.51, 0.6)
  render(opt, t, 3647.11, 3651.97)
  const f = E(t, 3680.71, 3683.31)
  scope(1 - f, () => {
    const l = row('psq plus pk hbr', x, 649, 53, 887)
    l.forEach((v, i) => (v.x += i < 3 ? -8 : 8))
    render(l, t, 3664.71, 3668.35)
    const d = eq('pai eq pinneri', x, 801, 60, t, 3669.28, 3671.84)
    frame(l[3], t, 3668.67, 3675.16, R, 9)
    mark(bounds(d), t, 3670.43, 3676.38, R, 27)
  })
  plane(t)
  if (t >= 3681.02) {
    const e = eq('hspan', x, 649, 63, t, 3682.62, 3687.54)
    const m = eq('hmu eq zero', x, 795, 64, t, 3695.43, 3698.48)
    frame(hs[0], t, 3691.47, 3695.74, Y, 15)
  }
}
function draw(t) {
  if (t <= 3569.38) build(t)
  else if (t < 3570.84) {
    scope(1 - E(t, 3569.38, 3570.84), () => {
      c.beginPath()
      c.rect(0, 0, 1920, 450)
      c.clip()
      build(t)
    })
    scope(1, () => {
      c.beginPath()
      c.rect(0, 450, 1920, 450)
      c.clip()
      build(t)
    })
  }
  if (t >= 3570.84 && t < 3617.93) choose(t)
  if (t >= 3617.93 && t < 3642.79) scope(1 - E(t, 3640.1, 3642.79), () => solve(t))
  if (t >= 3640.33) higher(t)
}
module.exports = { init, draw, plane, higher }
