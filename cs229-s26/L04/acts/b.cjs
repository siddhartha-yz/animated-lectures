// L04 b    429.683 – 1076.033    CS229 S26
// The four colors from act a follow the roles, including the minus sign on a.
'use strict'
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
  arc,
  prep,
  book,
  slot,
  scope,
  stroke,
  disk,
  line,
  grad,
  curve,
  tip,
  brace,
  write,
  label,
  arrow
} = require('../../core/stage.cjs')
const red = '#FF6652',
  mint = '#39E9AD',
  sky = '#67CFFF'
const { cos, sin, PI, exp } = Math
const cls = (k, s) => '\\class{' + k + '}{' + s + '}'
const sets = {}
async function register(id, defs) {
  let latex = '',
    colors = {}
  for (let [k, s, col] of defs) {
    latex += cls(k, s)
    colors[k] = col
  }
  sets[id] = Object.keys(colors)
  await prep('b' + id, latex, colors)
}
const phi = T`\phi`,
  eta = T`\eta`,
  mu = T`\mu`,
  a = T`a(\eta)`
async function init() {
  for (let [k, s, col] of [
    ['y', 'y', G],
    ['p', phi, Y],
    ['pm', T`1-\phi`, C],
    ['u', eta, Y],
    ['m', mu, Y],
    ['sig', T`\sigma^2=1`, P],
    ['prob', T`0<\phi<1`, mint],
    ['log0', T`\log 0`, red],
    ['zero', '0', W],
    ['one', '1', W],
    ['q', '?', W],
    ['head', '1', '#40280A'],
    ['tail', '0', '#062F46'],
    ['y1', 'y=1', Y],
    ['y0', 'y=0', C],
    ['cap', T`\phi=\mathbb E[y]`, Y],
    ['ty', 'T(y)=y', G],
    ['nu', T`\eta=\mu`, Y],
    ['au', T`a(\eta)=\tfrac12\eta^2`, P],
    ['im', T`\Longrightarrow`, W],

    ['prodA', T`\phi(1-\phi)^0=\phi`, Y],
    ['prodB', T`\phi^0(1-\phi)=1-\phi`, C]
  ])
    await prep('b' + k, s, col)
  const eq = ['eq', '=', W],
    p = ['p', phi, Y],
    u = ['u', eta, Y],
    ty = ['t', 'T(y)', G],
    by = ['b', 'b(y)', C],
    an = ['a', a, P],
    e = ['e', T`\exp\bigl\{`, W],
    r = ['r', T`\bigr\}`, W],
    plus = ['plus', '+', W],
    minus = ['minus', '-', W],
    log = ['log', T`\log`, W],
    yt = ['y', 'y', G],
    et = ['et', T`\eta^T`, Y],
    ld = ['ld', T`\log(1-\phi)`, P],
    logp = ['lp', T`\log\phi`, Y],
    pm = ['pm', T`(1-\phi)`, C]
  const prob = ['P', T`P(y;\eta)`, W],
    pp = ['P', T`P(y;\phi)`, W],
    pg = ['P', T`P(y;\mu)`, W]
  await register('law', [prob, eq, by, e, et, ty, minus, an, r])
  await register('bern', [pp, eq, ['f', T`\phi^{y}`, Y], ['g', T`(1-\phi)^{1-y}`, C]])
  await register('logs', [pp, eq, e, yt, logp, plus, ['ny', '(1-y)', G], ld, r])
  await register('lin', [pp, eq, e, yt, logp, minus, ['yy', 'y', G], ['lo', T`\log(1-\phi)`, Y], plus, ld, r])
  const odds = ['odds', T`\log\frac{\phi}{1-\phi}`, Y]
  await register('group', [pp, eq, ['e', T`\exp\Biggl\{`, W], yt, odds, plus, ld, ['r', T`\Biggr\}`, W]])
  await register('logit', [u, eq, odds])
  await register('aph', [an, eq, minus, ld])
  const power = ['power', T`e^\eta`, Y]
  await register('inverse', [power, pm, eq, p])
  await register('isol', [power, eq, ['par', T`(e^\eta+1)`, Y], p])
  await register('sigmoid', [p, eq, ['frac', T`\frac{1}{1+e^{-\eta}}`, Y]])
  // The slide at 671 s accidentally calls log(1-phi) a; here it is -a
  // as dictated by the earlier displayed density and the 596 s slide.
  await register('minusA', [
    minus,
    an,
    eq,
    ld,
    ['eq2', '=', W],
    ['ratio', T`\log\frac{e^{-\eta}}{1+e^{-\eta}}`, Y],
    ['eq3', '=', W],
    ['neg', '-', W],
    ['main', T`\log(1+e^\eta)`, P]
  ])
  await register('finalA', [an, eq, ['main', T`\log(1+e^\eta)`, P]])
  const gf = ['b', T`\frac1{\sqrt{2\pi}}`, C],
    hy = ['half', T`-\frac12`, W],
    cross = ['prod', T`\mu y`, G],
    g2 = ['g2', T`\tfrac12\mu^2`, P],
    ysq = ['ysq', T`-y^2/2`, C],
    ef = ['e', T`\exp\Biggl\{`, W],
    rf = ['r', T`\Biggr\}`, W]
  await register('gauss', [pg, eq, gf, ef, hy, ['diff', T`(y-\mu)^2`, G], rf])
  await register('square', [pg, eq, gf, ef, ysq, plus, cross, minus, g2, rf])
  await register('factor', [
    pg,
    eq,
    gf,
    ['ef', T`\exp\{`, C],
    ysq,
    ['close', T`\}`, C],
    ef,
    cross,
    minus,
    g2,
    rf
  ])
  await register('gfirst', [
    ['d', T`\partial_\eta`, W],
    an,
    eq,
    u,
    ['eq2', '=', W],
    ['mu', mu, Y],
    ['eq3', '=', W],
    ['mean', T`\mathbb E[y]`, Y]
  ])
  await register('gsecond', [
    ['d', T`\partial_\eta^2`, W],
    an,
    eq,
    ['one', '1', C],
    ['eq2', '=', W],
    ['s', T`\sigma^2`, C],
    ['eq3', '=', W],
    ['var', T`\operatorname{var}(y)`, C]
  ])
  const summ = ['sum', T`\sum_y`, W],
    bexp = [by, e, et, ty, r]
  await register('partition', [an, eq, log, summ, ...bexp])
  await register('under', [summ, ...bexp])
  await register('over', [summ, ['t0', 'T(y)', G], ...bexp])
  await register('grad', [['d', T`\nabla_\eta`, W], an, eq])
  await register('expect', [eq, ['exp', T`\mathbb E[`, W], ty, ['end', T`;\eta]`, W]])
  await register('recip', [['one', '1', W], eq, ['neg', T`e^{-a(\eta)}`, P]])
  await register('summean', [summ, ['out', 'T(y)', G], prob, eq, ['exp', T`\mathbb E[T(y);\eta]`, Y]])
  await register('vgrad', [['d', T`\nabla^2_\eta`, W], an, eq, ['var', T`\operatorname{var}[T(y);\eta]`, G]])
}
function put(id, x, y, s, t, a, d = 1.3, opacity = 1) {
  write('b' + id, x, y, s, t, a, a + d, opacity)
}
function metric(id, x, y, s) {
  const m = book.get('b' + id),
    [a, b] = slot('b' + id, x, y, s)
  return { id, x: a, y: b, w: m.w * s, h: m.h * s, s }
}
function row(id, x, y, s) {
  return Object.fromEntries(sets[id].map(k => [k, metric(id + ':' + k, x, y, s)]))
}
function drawPart(m, t, a, d = 1.05, alpha = 1) {
  put(m.id, m.x, m.y, m.s, t, a, d, alpha)
}
function paint(r, t, a, lag = 0.18, d = 1, alpha = 1) {
  let i = 0
  for (let m of Object.values(r)) drawPart(m, t, a + i++ * lag, d, alpha)
}
function move(a, b, p, dy = 0, dx = 0) {
  const [x, y] = arc([a.x, a.y], [b.x, b.y], p, dy, dx)
  return { ...b, x, y, s: mix(a.s, b.s, p) }
}
function copy(a, b, t, u, v, dy = 0, dx = 0, alpha = 1) {
  let p = E(t, u, v)
  if (p > 0) drawPart(move(a, b, p, dy, dx), t, 0, 1, alpha * E(p, 0.195, 0.462))
}
function underline(m, t, a, b, col = red, dy = 13) {
  const p = E(t, a, a + 0.62),
    x = m.x - m.w * 0.56,
    y = m.y + m.h / 2 + dy
  if (p > 0)
    curve(
      [
        [x, y],
        [x + m.w * 0.32, y + 2],
        [x + m.w * 0.64, y - 3],
        [x + m.w * 1.12, y - 2]
      ],
      col,
      4.6,
      1 - E(t, b - 0.55, b),
      p
    )
}
function inkLoop(x, y, rx, ry, a, b, n = 3.4, skew = 0) {
  // Let a rounded stroke clear superscripts without changing its pen clock.
  for (let i = 0; i <= 96; i++) {
    const r = a + ((b - a) * i) / 96,
      u = Math.cos(r),
      v = Math.sin(r)
    const k = (Math.abs(u) ** n + Math.abs(v) ** n) ** (-1 / n)
    c.lineTo(x + rx * u * k, y + ry * v * k + skew * u)
  }
}
// Pen onset → horizontal and vertical clearance, centre offset and curvature.
const loopRoom = {
  1034: [5, 22, -3, 0, 4.3],
  444.42: [16, 23, 0, 0, 3.54],
  451.11: [7, 18, -2, 0, 3.24],
  453.88: [7, 22, 2, 0, 3.94],
  487.3: [1, 12, 7, 1, 3.36],
  499.25: [7, 22, 2, 0, 3.94],
  501.47: [7, 18, -2, 0, 3.24],
  513.26: [7, 18, -2, 0, 3.24],
  516.79: [7, 22, 2, 0, 3.94],
  517.23: [9, 22, 0, 0, 3.78],
  524.08: [8, 21, -1, 0, 4.62],
  549.16: [7, 13, -1, 0, 2.78],
  549.95: [7, 13, -1, 0, 2.78],
  555.68: [8, 19],
  593.11: [6, 15, 2],
  599.4: [8, 17, 0, 0, 4.31],
  599.57: [10, 21, 0, 0, 4.55],
  606.8: [8, 16],
  607.44: [9, 19, 0, 0, 3.88],
  609.38: [18, 23, 0, 0, 4.5],
  654.32: [17, 20, 0, 0, 3.75],
  675.3: [11, 24, 0, 0, 3.69],
  723.91: [16, 23, 0, 0, 3.7],
  789.05: [8, 20, 3, 0, 3.62],
  791.64: [7, 21, -2, 0, 3.88],
  815.18: [9, 19, 0, 0, 4.82],
  817.61: [9, 17],
  829.32: [8, 20, 3, 0, 3.62],
  834.37: [10, 18],
  847.89: [10, 18],
  910.15: [16, 23],
  914.22: [18, 22],
  948.22: [10, 19, 0, 0, 4.85],
  955.31: [16, 21, -6, 0, 6.8],
  965.89: [6, 19, -1, 0, 3.65],
  1018.15: [13, 23, 0, 0, 4.25],
  1040.94: [17, 22, 0, 0, 4]
}
function pen(m, t, a, b, pad = 17, col = red) {
  if (t <= a || t >= b) return
  let p = E(t, a, a + 0.74)
  scope(1 - E(t, b - 0.6, b), () => {
    c.beginPath()
    if (loopRoom[a]) {
      const [px, py, dx = 0, dy = 0, n = 3.28, skew = -2] = loopRoom[a]
      inkLoop(m.x + dx, m.y + dy, m.w / 2 + px, m.h / 2 + py, -1.57, -1.57 + 6.53 * p, n, skew)
    } else
      c.ellipse(m.x, m.y, m.w / 2 + pad, m.h / 2 + pad, m.w > 650 ? -0.009 : -0.062, -1.57, -1.57 + 6.53 * p)
    stroke(col, 4.4)
  })
}
function connect(a, b, t, u, v, bend = 0) {
  if (t <= u || t >= v) return
  let q = [
    [a.x, a.y + a.h * 0.5 + 17],
    [a.x + bend, mix(a.y, b.y, 0.48)],
    [b.x + bend, mix(a.y, b.y, 0.52)],
    [b.x, b.y - b.h * 0.5 - 17]
  ]
  const p = E(t, u, u + 0.87),
    op = 1 - E(t, v - 0.6, v)
  curve(q, red, 4.4, op, p)
  tip(q, red, 13, op, p)
}
const bell = (x, mean, width) => Math.exp(-0.5 * ((x - mean) / width) ** 2)
function trace(f, x0, x1, col, w, op = 1) {
  if (op <= 0.001 || x1 <= x0) return
  c.beginPath()
  c.moveTo(x0, f(x0))
  for (let x = x0 + 4; x < x1; x += 4) c.lineTo(x, f(x))
  c.lineTo(x1, f(x1))
  stroke(col, w, op)
}
function span(a, b) {
  const x1 = Math.min(a.x - a.w / 2, b.x - b.w / 2),
    x2 = Math.max(a.x + a.w / 2, b.x + b.w / 2)
  const y1 = Math.min(a.y - a.h / 2, b.y - b.h / 2),
    y2 = Math.max(a.y + a.h / 2, b.y + b.h / 2)
  return { x: (x1 + x2) / 2, y: (y1 + y2) / 2, w: x2 - x1, h: y2 - y1 }
}
function ray(x, y, u, v, col, t, a, d = 1, alpha = 1) {
  let p = E(t, a, a + d)
  if (p > 0.03) arrow(x, y, mix(x, u, p), mix(y, v, p), col, 4.5, alpha, Math.min(19, p * 80))
}
function segment(x, y, u, v, col, t, a, d = 1, alpha = 1) {
  let p = E(t, a, a + d)
  if (p > 0.001) line(x, y, mix(x, u, p), mix(y, v, p), col, 4, alpha)
}
function coin(x, y, r, angle, t, a) {
  // Orthographic view of a medallion with a reeded edge. Project the face
  // onto the image plane, then rotate about a horizontal diameter.
  const k = Math.abs(cos(angle)),
    thick = 0.123 * r * Math.abs(sin(angle)),
    heads = cos(angle) >= 0
  const light = heads ? '#FFF2A5' : '#A4F9FF',
    dark = heads ? '#9E540C' : '#096B92',
    body = heads ? Y : sky
  const edge = grad(x - r, y, x + r, y, dark, body)
  c.beginPath()
  c.ellipse(x, y + thick / 2, r, r * k, 0, 0, PI)
  c.ellipse(x, y - thick / 2, r, r * k, 0, PI, 2 * PI)
  c.closePath()
  c.fillStyle = edge
  c.fill()
  if (thick > 1)
    for (let i = 0; i < 67; i++) {
      const s = (PI * i) / 66
      line(
        x + r * cos(s),
        y + k * r * sin(s) - thick * 0.45,
        x + r * cos(s),
        y + k * r * sin(s) + thick * 0.36,
        light,
        2,
        0.74
      )
    }
  if (k < 0.02) return
  scope(1, () => {
    c.translate(x, y - thick / 2)
    c.scale(1, k)
    c.translate(-x, -y)
    const g = grad(x - r * 0.7, y - r * 0.85, x + r * 0.75, y + r * 0.93, light, body)
    disk(x, y, r, g)
    for (let rad of [0.94, 0.81]) {
      c.beginPath()
      c.arc(x, y, r * rad, 0, PI * 2)
      stroke(dark, rad > 0.89 ? 3 : 2.2)
    }
    for (let i = 0; i < 48; i++) {
      let b = (PI * i) / 24
      disk(x + r * 0.874 * cos(b), y + r * 0.874 * sin(b), r * 0.017, dark)
    }
    put(heads ? 'head' : 'tail', x, y, 1.38 * r, t, a, 0.83)
  })
}
function toss(t) {
  let intro = E(t, 429.58, 431.04),
    p = Math.max(0, Math.min(1, (t - 431.33) / 3.06)),
    split = E(t, 434.96, 438.64)
  let x = 960 + 164 * (p - 0.5) * (1 - split) + 379 * split,
    y = 468 - 265 * 4 * p * (1 - p) - 166 * split
  let r = mix(141, 120, split),
    op = 1 - E(t, 456.44, 459.2)
  scope(op, () => {
    scope(intro, () => coin(x, y, r, 4 * PI * p, t, 434.42))
    if (split > 0) scope(split, () => coin(960 - 379 * split, 302, 120, PI, t, 435.23))
    put('y0', 581, 507, 60, t, 438.14, 0.92)
    put('y1', 1339, 507, 60, t, 439.23, 0.92)
    label('Tails', 581, 120, 48, C, split)
    label('Heads', 1339, 120, 48, Y, split)
  })
}
function startBern(t) {
  const p = E(t, 456.9, 460.82),
    shrink = E(t, 480.46, 485.8),
    q = E(t, 531.11, 537.89)
  const first = row('bern', 960, mix(mix(679, 580, p), 307, shrink), mix(mix(104, 111, p), 87, shrink))
  if (t < 459.2) toss(t)
  scope(1 - q, () => {
    paint(first, t, 434.32, 1.93, 1.57)
    pen(span(first.f, first.g), t, 444.42, 448.64, 20)
    underline(first.f, t, 441.94, 444.8, Y)
    underline(first.g, t, 443.04, 444.94, C)
    const a = win(t, 447.61, 454.31, 0.46),
      b = win(t, 453.97, 457.53, 0.46)
    if (a > 0 || b > 0) {
      put('prodA', 960, 818, 61, t, 450.41, 1.82, a)
      put('prodB', 960, 818, 61, t, 454.11, 1.64, b)
      pen(first.f, t, 451.11, 453.44)
      pen(first.g, t, 453.88, 456.84)
    }
    underline(first.P, t, 473.9, 479.11)
    pen({ ...first.f, x: first.f.x + 19, y: first.f.y - 29, h: 40, w: 37 }, t, 487.3, 491.9, 11)
    pen(first.g, t, 499.25, 501.71, 12)
    pen(first.f, t, 501.47, 503.68, 14)
    pen(first.f, t, 513.26, 516.85)
    pen(first.g, t, 516.79, 520.68)
  })
}
function family(t) {
  const a = E(t, 480.5, 485.8),
    d = E(t, 585.7, 590.01)
  let law = row('law', 960, mix(mix(281, 119, a), 142, d), mix(92, 78, a))
  scope(1 - E(t, 613.64, 617.59), () => {
    for (const [k, v] of Object.entries(law))
      if (k !== 'et') v.x += (v.x < law.et.x ? -8 : 8) * win(t, 591.85, 604.45, 0.96)
    paint(law, t, 459.13, 0.76, 1.64)
    underline(law.et, t, 477, 480.69, Y)
    pen(law.t, t, 542.07, 547.53)
    underline(span(law.et, law.t), t, 551.48, 556.35, G)
    pen(law.a, t, 555.68, 558.32, 12)
    pen(law.t, t, 593.11, 597.15, 13)
    pen(law.et, t, 599.4, 603.28, 13)
    pen(law.a, t, 606.8, 612.18, 12)
  })
  const groupIn = E(t, 533.3, 538),
    out = E(t, 585.88, 589.22)
  let logs = row('logs', 960, mix(521, 326, groupIn), mix(83, 76, groupIn)),
    lin = row('lin', 960, 326, 76)
  let expand = E(t, 543.22, 546.55)
  if (t > 483.9 && t < 589.22)
    scope(1 - E(out, 0, 0.65), () => {
      for (let [i, k] of Object.keys(logs).entries()) {
        const from = logs[k]
        if (k !== 'ny')
          drawPart(move(from, lin[k], expand, k === 'plus' ? -76 : 0), t, 484.99 + i * 0.62, 1.38)
        else drawPart(from, t, 489.89, 1.5, 1 - E(t, 543.3, 544.08))
      }
      for (let [i, k] of ['minus', 'yy', 'lo'].entries()) drawPart(lin[k], t, 545.62 + i * 0.84, 1.11)
      underline(span(logs.y, logs.lp), t, 489.78, 493)
      underline(span(logs.y, logs.lp), t, 513.66, 516.98)
      pen(span(logs.ny, logs.ld), t, 517.23, 521.26, 18)
      pen(logs.e, t, 524.08, 526.8, 16)
      underline(logs.y, t, 526.43, 529.76, G)
      underline(logs.ny, t, 527.16, 530.25, G)
      pen(lin.y, t, 549.16, 554.81, 11)
      pen(lin.yy, t, 549.95, 554.81, 11)
      underline(span(lin.y, lin.lo), t, 563.6, 567.32, Y)
      underline(lin.ld, t, 580.27, 583.84, P)
    })
  if (t > 492.04 && t < 536.81) {
    let limit = win(t, 498.46, 505.81, 0.64)
    put('prob', 960 - 210 * limit, 744, 80, t, 493.19, 2.4, 1 - E(t, 529.91, 534))
    put('log0', 1232, 744, 74, t, 502.44, 0.96, limit)
  }
  let focus = win(t, 541.57, 557.57, 1.51)
  put('ty', 960, 641, 90, t, 541.92, 1.98, focus)
  if (t < 558.43) return
  const gt = row('group', 960, mix(621, 393, out), 78)
  if (t < 617.32)
    scope(1 - E(t, 612.72, 615.77), () => {
      for (let k of ['P', 'eq', 'e', 'r']) drawPart(gt[k], t, k === 'r' ? 569.13 : 563.65, 1.38)
      copy(lin.y, gt.y, t, 563.44, 565.27, 29, 0, E(t, 564.62, 565.09))
      drawPart(gt.odds, t, 566.32, 3.7)
      drawPart(gt.plus, t, 567.51, 1.28)
      copy(lin.ld, gt.ld, t, 567.57, 569.84, 19)
      let m = gt.odds
      brace(m.x, 739, m.w, 27, Y, win(t, 572.77, 582.37, 0.74))
      label('log odds', m.x, 816, 52, Y, win(t, 574.14, 582.6, 0.67))
      pen(gt.y, t, 593.51, 598.13, 10)
      pen(gt.odds, t, 599.57, 604.03, 11)
      pen(gt.ld, t, 607.44, 612.36, 13)
    })
}
function inverseGraph(t) {
  const a = win(t, 617.57, 649.62, 1.57),
    reveal = E(t, 634.14, 637.83)
  if (a < 0.001) return
  // Same probability pair in both plots, with coordinates exchanged.
  let fraction =
    0.5 -
    0.32 * win(t, 619.74, 627.6, 2.76) +
    0.33 * win(t, 624.4, 635.81, 3.56) -
    0.31 * win(t, 634.2, 641.87, 3.27)
  let z = Math.log(fraction / (1 - fraction))
  scope(a, () => {
    let x = 202,
      y = 563
    ray(x - 20, y, x + 575, y, W, t, 617.56, 0.96)
    ray(x, y + 221, x, y - 237, W, t, 617.57, 1.14)
    put('p', 811, y, 57, t, 618.16, 1)
    put('u', x - 38, 335, 57, t, 618.16, 1)
    put('zero', x - 33, y + 35, 41, t, 618.6, 0.77)
    put('one', x + 534, y + 43, 41, t, 618.6, 0.77)
    let end = E(t, 619.39, 621.74)
    let logit = x => Math.log(x / (1 - x)),
      logistic = x => 1 / (1 + exp(-x))
    trace(u => y - 69 * logit((u - x) / 534), x + 20, x + 20 + 494 * end, Y, 5.2)
    let cx = x + 534 * fraction,
      cy = y - 69 * z
    const show = E(t, 621.13, 622.14)
    line(cx, y, cx, cy, sky, 3.4, show)
    line(x, cy, cx, cy, sky, 3.4, show)
    disk(cx, cy, 8.4, W, show)
    ray(851, 526, 1058, 526, Y, t, 623.8, 1.07)
    put('q', 960, 458, 60, t, 625.23, 1.18, 1 - reveal)
    if (t > 629) {
      let u = 1418,
        v = 776
      ray(u - 287, v, u + 290, v, W, t, 630.15, 1.08)
      ray(u, v + 15, u, v - 435, W, t, 630.32, 1.14)
      put('p', u + 45, v - 421, 57, t, 630.3, 0.94)
      put('u', u + 333, v, 57, t, 630.5, 0.96)
      put('one', u - 39, v - 381, 41, t, 630.6, 0.73)
      put('zero', u - 30, v + 39, 41, t, 630.6, 0.73)
      trace(x => v - 381 * logistic((x - u) / 82), u - 273, u - 273 + 546 * reveal, Y, 5.2)
      let ux = u + 82 * z,
        uy = v - 381 * fraction
      const mirror = E(t, 636.63, 638.47)
      line(ux, v, ux, uy, C, 3.4, mirror)
      line(u, uy, ux, uy, C, 3.4, mirror)
      disk(ux, uy, 8.4, W, mirror)
    }
  })
}
function solve(t) {
  let gt = row('group', 960, 393, 78),
    link = E(t, 613.76, 618.43),
    right = E(t, 640.66, 644)
  let odds = row('logit', mix(399, 508, link), mix(686, 148, link), mix(70, 76, link))
  let a = row('aph', mix(1451, 1394, link), mix(686, 148, link), mix(69, 80, link))
  let done = E(t, 677.52, 678.69)
  if (t < 677.75) {
    drawPart(odds.u, t, 598.38, 1.13)
    drawPart(odds.eq, t, 598.81, 1.04)
    const progress = E(t, 599, 601.44)
    if (progress) {
      const drop = move(gt.odds, odds.odds, progress, 30)
      drop.x = mix(gt.odds.x, odds.odds.x, 1 - (1 - progress) ** 4)
      drawPart(drop, t, 0, 1, E(progress, 0.37, 0.72))
    }
  }
  if (t < 681)
    scope(1 - done, () => {
      pen(odds.u, t, 628.77, 632.37, 12)
      underline(odds.odds, t, 629.43, 633.1)
      put('ty', 875, 687, 70, t, 591.22, 1.86, 1 - link)
      connect(gt.y, { x: 972, y: 687, w: 50, h: 60 }, t, 594.26, 598)
      if (right < 1)
        scope(1 - right, () => {
          for (let [i, k] of ['a', 'eq', 'minus'].entries()) drawPart(a[k], t, 605.58 + i * 0.57, 1.28)
          copy(gt.ld, a.ld, t, 606.94, 609.22, 17, 0, E(t, 607.95, 608.49))
          pen(span(a.a, a.ld), t, 609.38, 613.73, 18)
          underline(a.ld, t, 634.86, 639.49, P)
        })
      inverseGraph(t)
      const inv = row('inverse', 1390, 148, 79),
        iso = row('isol', 505, 406, 79)
      put('im', 958, 146, 78, t, 644.5, 1.16)
      paint(inv, t, 646.36, 0.72, 1.15)
      for (let [i, k] of ['power', 'eq', 'par', 'p'].entries()) {
        if (k === 'power' || k === 'p') {
          const v = E(t, 649.35, 651.54)
          const arriving = move(inv[k], iso[k], v, 18)
          arriving.x = mix(inv[k].x, iso[k].x, E(v, 0.01, 0.72))
          drawPart(arriving, t, 0, 1, E(v, 0.34, 0.65))
        } else drawPart(iso[k], t, 650.21 + 0.16 * i, 1)
      }
      put('im', 958, 406, 78, t, 651.62, 1.19)
      const sig = row('sigmoid', 1386, 404, 85)
      paint(sig, t, 652.16, 0.5, 1.58)
      pen(sig.frac, t, 654.32, 661.84, 18)
      underline(sig.frac, t, 661.2, 664.71, Y)
    })
  if (t > 665.9) {
    const sol = row('minusA', 960, 688, 73)
    // Cancel the two minus signs, leaving a single copy of the result in place.
    for (let [i, k] of Object.keys(sol).entries()) {
      const keep = ['a', 'eq', 'main'].includes(k)
      if (!keep || t < 677.75)
        drawPart(sol[k], t, 666.63 + i * 0.95, 1.51, keep ? 1 : 1 - E(t, 677.67, 678.39))
    }
    pen(sol.main, t, 675.3, 678.39, 12)
  }
  if (t < 677.75) return
  let point = 1 - E(t, 705.27, 707.41)
  let ready = row('finalA', 1450, 681, 71)
  let upper = row('law', 960, 156, 91)
  const original = row('bern', 960, 404, 101)
  const act = row('minusA', 960, 688, 73)
  scope(point, () => {
    for (let k of ['a', 'eq', 'main']) drawPart(move(act[k], ready[k], E(t, 678.39, 680.67)), t, 0, 1)
    const back = row('logit', 375, 681, 71)
    for (let k of ['u', 'eq', 'odds'])
      drawPart(move(odds[k], back[k], E(t, 678.72, 681.1), 41, -119), t, 0, 1)
    put('ty', 897, 678, 72, t, 681, 1.26)
    paint(upper, t, 681.1, 0.34, 1.32)
    paint(original, t, 685.2, 0.57, 1.2)
    underline(original.P, t, 699.27, 702.97)
  })
}
function mass(t) {
  const op = win(t, 716.94, 761.02, 1.16)
  if (op < 0.001) return
  const bern = row('bern', 960, 175, 109)
  scope(op, () => {
    paint(bern, t, 718.31, 0.34, 1.26)
    pen(bern.P, t, 723.91, 729.02)
    underline(bern.P, t, 734.51, 739.06)
    const x0 = 490,
      x1 = 1430,
      base = 771
    let q = 0.5 + 0.18 * win(t, 726.61, 737.62, 3.56) - 0.124 * win(t, 742.99, 755.54, 3.1)
    const W0 = 1 - q,
      W1 = q
    line(187, base, 1733, base, W, 3.6)
    put('y', 1751, base - 6, 55, t, 719.34, 1)
    for (let [i, weight] of [W0, W1].entries()) {
      let x = i ? x1 : x0,
        y = base - 570 * weight * E(t, 719.64 + i * 0.52, 722.68 + i * 0.52)
      let color = i ? Y : C
      line(x, base, x, y, color, 8)
      disk(x, y, 17, color)
      put(i ? 'p' : 'pm', x, y - 67, 72, t, 721.14 + i * 0.69, 1.04)
      put(i ? 'one' : 'zero', x, base + 61, 59, t, 720.31 + i * 0.57, 0.88)
    }
    let M = mix(x0, x1, q),
      mean = E(t, 739.53, 742.2) * (1 - E(t, 758.61, 759.45))
    let top = base - 215
    if (mean > 0) {
      scope(mean, () => {
        line(M, base, M, top, G, 3.5)
        disk(M, base, 10, G)
        put('cap', M, top - 63, 72, t, 741.32, 1.71)
        let spread = win(t, 749.13, 755.68, 1.67)
        for (let x of [x0, x1]) arrow(M, base - 78, x, base - 78, G, 4, spread, 17)
      })
    }
  })
}
function bellGraph(t, muX, base, H, unit, markY, op = 1) {
  if (op <= 0) return
  scope(op, () => {
    const y = x => base - H * bell(x, muX, unit)
    let left = 187,
      right = 1733
    for (let side of [-1, 1]) {
      let x0 = side < 0 ? left : muX,
        x1 = side < 0 ? muX : right
      c.beginPath()
      c.moveTo(x0, base)
      for (let x = x0; x < x1; x += 3) c.lineTo(x, y(x))
      c.lineTo(x1, y(x1))
      c.lineTo(x1, base)
      c.closePath()
      c.fillStyle =
        side < 0
          ? grad(muX, base - H, muX, base, '#62EBFF', '#147CCD')
          : grad(muX, base - H, muX, base, '#FFAD86', '#F84273')
      c.fill()
    }
    line(muX, base, muX, y(muX), K, 3.3)
    trace(y, left, right, W, 5)
    line(left, base, right, base, W, 3.4)
    put('y', 1788, base - 4, 58, t, markY, 0.9)
    put('m', muX, base + 54, 64, t, markY, 0.9)
  })
}
function gaussian(t) {
  const early = win(t, 706.1, 718.84, 1.47),
    late = E(t, 759.45, 761.83),
    lift = E(t, 779.53, 782.88)
  const algebra = E(t, 796.79, 801.96),
    rearrange = E(t, 808.83, 813.85),
    compact = E(t, 859.51, 864.06)
  const compare = E(t, 882.37, 886.3),
    gone = E(t, 891.29, 895.61)
  let gauss = row('gauss', 960, mix(185, 156, algebra), mix(85, 74, algebra))
  let sigX = 951
  if (early > 0 || late > 0)
    scope((early + late) * (1 - E(t, 881.74, 883.92)), () => {
      const d = early > 0 ? 707.53 : 761.1
      paint(gauss, t, d, 0.45, 1.41)
      if (algebra < 1) {
        const shift = win(t, 769.7, 777.61, 2.86) - win(t, 773.16, 781.14, 2.74)
        bellGraph(t, 960 + 172 * shift, 771, 316, 175, d + 3.5, 1 - E(lift, 0, 0.41))
        put('sig', mix(1470, sigX, lift), mix(415, 689, lift), 67, t, d + 4.01, 1.51, 1 - algebra)
      }
      pen(gauss.diff, t, 789.05, 792.12, 21)
      pen(gauss.b, t, 791.64, 794.3, 14)
      underline(gauss.e, t, 794.32, 797.48, G)
    })
  if (t < 779.31) return
  const law = row(
    'law',
    960,
    mix(mix(466, 384, algebra), 131, E(t, 883.84, 886.31)),
    mix(mix(81, 76, algebra), 84, compare)
  )
  const square = row('square', 960, 653, 76)
  const split = row('factor', 960, mix(mix(653, 579, compact), 575, compare), mix(76, 73, compare))
  scope(1 - gone, () => {
    paint(law, t, 782.25, 0.47, 1.19)
    pen(span(law.et, law.t), t, 834.37, 840.95, 18)
    pen(law.b, t, 841.5, 851.3, 17)
    pen(law.a, t, 845.09, 851.32, 15)
    pen(span(law.et, law.t), t, 847.89, 857.95, 14)
    underline(span(law.et, law.t), t, 856.09, 860.22, G)
    if (t > 799) {
      for (let [i, k] of Object.keys(square).entries()) {
        if (k === 'plus') drawPart(square.plus, t, 804.93, 0.89, 1 - E(t, 810.33, 811.86))
        else {
          const m = move(square[k], k === 'e' ? split.ef : split[k], rearrange)
          if (['P', 'eq', 'b', 'e', 'r'].includes(k)) drawPart(m, t, 800.69 + i * 0.34, 1.06)
          else drawPart(m, t, 804.28 + (i - 4) * 0.91, 1.04)
        }
      }
      drawPart(split.e, t, 811.14, 1.37)
      drawPart(split.close, t, 812.03, 1.17)
      underline(square.ysq, t, 805.53, 808.72, C)
      pen(span(split.b, split.close), t, 815.18, 820.22, 13)
      pen(law.b, t, 817.61, 820.22, 13)
      pen(split.prod, t, 821.34, 826.2, 17)
      pen(gauss.diff, t, 829.32, 833.49, 18)
      underline(split.prod, t, 836.18, 840.62, G)
      underline(span(split.b, split.close), t, 842.47, 845.22, C)
      underline(split.g2, t, 845.64, 848.21, P)
      pen(split.prod, t, 848.8, 852.92, 19)
    }
    if (compare > 0)
      scope(compare, () => {
        paint(row('bern', 960, 350, 90), t, 885.64, 0.25, 1.15)
      })
  })
  connect(split.g2, { x: 1439, y: 782, w: 326, h: 88 }, t, 865.31, 868.41, 32)
}
function observe(t) {
  let op = 1 - E(t, 931.45, 932.63)
  if (op <= 0) return
  scope(op, () => {
    let lift = E(t, 912.19, 915.89),
      enter = E(t, 894.56, 900.68)
    let y = mix(mix(783, 272, enter), 129, lift) - 89 * E(t, 900.55, 903.12) * (1 - lift)
    let mid = mix(409, 311, lift),
      below = mix(669, 482, lift),
      size = mix(71, 81, enter)
    put('nu', 463, y, size, t, 869.12, 2.3)
    put('ty', 945, y, size, t, 874.48, 1.52)
    put('au', 1439, y, size, t, 864.86, 2.26)
    const first = row('gfirst', 960, mid, 87),
      sec = row('gsecond', 960, below, 82)
    for (let [i, k] of Object.keys(first).entries())
      drawPart(
        first[k],
        t,
        i < 4 ? 901.32 + i * 0.7 : 907.86 + (i - 4) * 1.11,
        1.23,
        1 - E(t, 931.45, 932.44)
      )
    for (let [i, k] of Object.keys(sec).entries()) drawPart(sec[k], t, 905.71 + i * 0.55, 1.19)
    pen(first.mean, t, 910.15, 913.83)
    pen({ x: 1440, y, w: 409, h: 107 }, t, 914.22, 918.47)
    underline(first.mean, t, 917.77, 920.77, Y)
    let moveX = win(t, 919.58, 927.23, 2.93) - win(t, 923.84, 931.38, 3.27)
    bellGraph(t, 960 + 172 * moveX, 791, 184, 171, 914.71, E(lift, 0.72, 1))
  })
}
function differentiate(t) {
  const start = E(t, 932.16, 933.16),
    drop = E(t, 935.88, 941.87)
  const fold = win(t, 964.78, 986.45, 2.67) + E(t, 1026.26, 1030.71)
  const question = E(t, 1050.64, 1053.17)
  const topY = mix(mix(394, 182, drop), 121, fold)
  const part = row('partition', 960, topY, mix(mix(97, 88, drop), 76, fold))
  const near = win(t, 993.17, 1003.62, 1.22)
  const center = mix(531, 429, fold),
    s = mix(72, 67, fold),
    x = 920,
    h = mix(112, 105, fold)
  const over = row('over', x, center - h, s),
    under = row('under', x, center + h, s)
  const left = row('grad', 308 + fold * 29, center, s + 2),
    right = row('expect', 1568 - fold * 29, center, s)
  scope(start, () => {
    paint(part, t, 931.38, 0.33, 1.16)
    underline(part.log, t, 939.28, 943.67, Y)
    drawPart(left.d, t, 936.47, 1.76)
    copy(part.a, left.a, t, 937.73, 939.87, 23, -70)
    // The quotient means the derivative only once the extra T(y) lands.
    drawPart(left.eq, t, 954.92, 0.74)
    segment(x - 424, center, x + 424, center, W, t, 941.21, 1.17, 1 - 0.86 * win(t, 943.69, 945.14, 0.34))
    // First the denominator from d log, then differentiate its exponent.
    for (let k in under) copy(part[k], under[k], t, 942.42, 945.59, 47, 8, E(t, 943.66, 944.02))
    underlineSpan(under.sum, under.r, t, 945.74, 947.89, C)
    pen(span(part.b, part.r), t, 948.22, 954.35, 19)
    for (let k of Object.keys(over))
      if (k !== 't0') copy(part[k], over[k], t, 949.39, 952.18, 0.2, 16, E(t, 950.93, 951.57))
    const travel = E(t, 953.35, 955.98)
    const carried = move(part.t, over.t0, travel, 0, 0)
    carried.x = mix(part.t.x, over.t0.x, E(travel, 0.04, 0.69))
    drawPart(carried, t, 0, 1, E(travel, 0.59, 0.84))
    pen(span(over.sum, over.r), t, 955.31, 958.39, 14)
    paint(right, t, 956.34, 0.58, 1.22)
    underlineSpan(under.sum, under.r, t, 959.82, 964.72, C)
    pen(over.t0, t, 965.89, 969.63, 12)
    const logTerm = span(part.a, part.log)
    underline({ ...logTerm, w: logTerm.w * 0.916 }, t, 971.23, 975.91, P)
    underlineSpan(left.d, left.a, t, 977.2, 981.55, P)
    underlineSpan(right.exp, right.end, t, 979.96, 983.53, G)
    if (near > 0) {
      let bounds = span(left.d, right.end)
      pen({ ...bounds, h: h * 2 + 204 }, t, 993.32, 1003.23, 23)
    }
    underlineSpan(part.b, part.r, t, 1013.32, 1017.73, G)
    pen(span(right.exp, right.end), t, 1018.15, 1021.32, 18)
    underlineSpan(left.d, left.a, t, 1022.47, 1027.52, P)
    if (t > 965 && t < 985.54) {
      let sum = row('summean', 960, 768, 72)
      scope(win(t, 965.91, 985.41, 1.01), () => {
        copy(under.sum, sum.sum, t, 965.98, 967.7, 1, 2, E(t, 966.92, 967.37))
        drawPart(sum.out, t, 966.98, 1.24)
        drawPart(sum.P, t, 967.73, 1.32)
        drawPart(sum.eq, t, 968.53, 0.93)
        drawPart(sum.exp, t, 969.36, 2.41)
      })
    }
    if (t > 1028.54) {
      const varT = row('vgrad', 960, 748, 87)
      paint(varT, t, 1029.02, 0.93, 1.68, 1 - question)
      pen(varT.d, t, 1034, 1039.9, 13)
      pen(varT.var, t, 1040.94, 1045.12, 18)
    }
    if (question > 0) {
      const recip = row('recip', 1209, 744, 80)
      const base = row('under', 767, 797, 57)
      drawPart({ ...recip.one, x: 767, y: 668, s: 63 }, t, 1052.84, 1.04)
      segment(483, 712, 1052, 712, W, t, 1053.51, 0.87)
      for (let k in base) copy(under[k], base[k], t, 1053.71, 1055.29, 4, -21, E(t, 1054.96, 1055.31))
      drawPart({ ...recip.eq, x: 1127, y: 712 }, t, 1055.39, 1.07)
      drawPart({ ...recip.neg, x: 1336, y: 712 }, t, 1055.87, 1.37)
      underlineSpan(under.sum, under.r, t, 1053.82, 1058.58, C)
      pen(part.a, t, 1059.13, 1064.12, 16)
      pen({ x: 1336, y: 712, w: recip.neg.w, h: recip.neg.h }, t, 1062.34, 1066.42)
    }
  })
}
function underlineSpan(x, y, t, a, b, col) {
  underline(span(x, y), t, a, b, col, 13)
}
function draw(t) {
  if (t < 537.91) startBern(t)
  if (t >= 457 && t < 617.61) family(t)
  if (t > 585 && t < 708) solve(t)
  if (t > 716 && t < 761.43) mass(t)
  if (t > 705.24 && t < 896.02) gaussian(t)
  if (t > 864 && t < 934.36) observe(t)
  if (t > 932.3) differentiate(t)
}
module.exports = { init, draw }
