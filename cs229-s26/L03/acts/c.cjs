// CS229 S26 L03, 824.733–1449.567. Keep the same curve, and the same
// normalizing factor, through the change to a conditional density.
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
const red = '#FF5866',
  pink = '#FF758C',
  mint = '#39E9AD',
  gold = '#FFE052',
  sky = '#52D2FA'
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
  await prep('c' + id, latex, colors)
}
const xi = 'x^{(i)}',
  yi = 'y^{(i)}',
  th = T`\theta`,
  dp = T`\theta^Tx^{(i)}`,
  eps = T`\epsilon^{(i)}`
const mu = T`\mu`,
  v = T`\sigma^2`,
  sd = T`\sigma`
async function init() {
  for (let [k, s, col] of [
    ['z', 'z', sky],
    ['y', yi, sky],
    ['m', mu, gold],
    ['sd', sd, mint],
    ['sdK', sd, K],
    ['s2', v, mint],
    ['dot', dp, gold],
    ['ep', eps, sky],
    ['zero', '0', gold],
    ['A', 'A', sky],
    ['B', 'B', pink],
    ['sig1', T`\mu+\sigma`, pink],
    ['sig2', T`\mu+2\sigma`, pink],
    ['sig3', T`\mu+3\sigma`, pink],
    ['sigL1', T`\mu-\sigma`, sky],
    ['sigL2', T`\mu-2\sigma`, sky],
    ['sigL3', T`\mu-3\sigma`, sky],
    ['half', T`34.13\%`, W],
    ['pm1', T`\pm\sigma`, W],
    ['pm2', T`\pm2\sigma`, W],
    ['pm3', T`\pm3\sigma`, W],
    ['one', T`68.27\%`, gold],
    ['two', T`95.45\%`, gold],
    ['three', T`99.73\%`, gold],
    ['plus', T`z-\mu`, K],
    ['norm', T`\displaystyle\int_{-\infty}^{\infty}P(z)\,dz=1`, mint],
    ['var', T`\operatorname{Var}(z)=\sigma^2`, mint],
    ['standard', T`\sigma`, mint],
    ['condx', xi, C],
    ['param', th, L],
    ['ga', T`\gamma`, L],
    ['al', T`\alpha`, L],
    ['bar', T`\bar{\phi}`, L],
    ['normal', T`\mathcal N`, W],
    ['vdy', T`\operatorname{Var}\!\left(y^{(i)}\mid x^{(i)};\theta\right)`, sky],
    ['vde', T`\operatorname{Var}\!\left(\epsilon^{(i)}\right)`, pink],
    ['equal', '=', W]
  ])
    await prep('c' + k, s, col)
  const sim = ['sim', T`\sim`, W],
    norm = ['N', T`\mathcal{N}(`, W],
    mean = ['m', mu, gold],
    dot = ['dot', dp, gold],
    comma = ['comma', ',', W],
    variance = ['v', v, mint],
    end = ['r', ')', W],
    y = ['y', yi, sky],
    z = ['z', 'z', sky],
    e = ['ep', eps, pink],
    equal = ['eq', '=', W],
    con = [y, ['mid', T`\mid`, W], ['x', xi, sky], ['sep', ';', W], ['th', th, L]]
  await register('zdist', [z, sim, norm, mean, comma, variance, end])
  await register('expect', [['exp', T`\mathbb E[`, W], z, ['eq', ']=', W], mean])
  await register('edist', [e, sim, norm, ['zero', '0', gold], comma, variance, end])
  await register('model', [y, equal, dot, ['plus', '+', W], e])
  await register('compact', [...con, sim, norm, dot, comma, variance, end])
  await register('res', [y, ['minus', '-', W], dot, equal, e])
  await register('second', [
    ['E', T`\mathbb E\bigl[(`, W],
    y,
    ['minus', '-', W],
    dot,
    ['r', T`)^2\bigr]`, W],
    equal,
    variance
  ])
  const two = ['n', '2', W]
  await register('den', [two, variance])
  // Keep all pieces on a common MathJax baseline. Phantom numerator leaves
  // the fraction bar in place while individual terms travel from notation.
  for (let reg of [false, true]) {
    let a = reg ? 'reg' : 'base'
    const num = reg ? T`(y^{(i)}-\theta^Tx^{(i)})^2` : T`(z-\mu)^2`
    await register(a + 'n', [
      ['l', '(', W],
      reg ? y : z,
      ['minus', '-', W],
      reg ? dot : mean,
      ['r', ')^2', W]
    ])
    await register(a, [
      ['prob', reg ? T`P\bigl(` : T`P(`, W],
      ...(reg ? con : [z]),
      ['end', reg ? T`\bigr)` : ')', W],
      equal,
      ['factor', T`\frac1{\sigma\sqrt{2\pi}}`, mint],
      ['fun', T`\exp`, W],
      ['lb', T`\Biggl\{`, W],
      ['minus', '-', W],
      ['line', T`\frac{\phantom{` + num + T`}}{\phantom{2\sigma^2}}`, W],
      ['rb', T`\Biggr\}`, W]
    ])
  }
  await register('params', [
    ['t', th, L],
    ['g', T`,\gamma`, L],
    ['a', T`,\alpha`, L],
    ['dots', T`,\ldots`, L]
  ])
  await register('tuple', [
    ['l', '(', W],
    ['t', th, L],
    ['g', T`,\gamma`, L],
    ['a', T`,\alpha`, L],
    ['dots', T`,\ldots`, L],
    end
  ])
}
function put(id, x, y, s, t, a, d = 1.3, opacity = 1) {
  write('c' + id, x, y, s, t, a, a + d, opacity)
}
function metric(id, x, y, s) {
  const m = book.get('c' + id),
    [a, b] = slot('c' + id, x, y, s)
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
// Cross the space between lines, then drop upright into the new slot.
function carry(a, b, t, u, v, alpha = 1, leave = 0.27) {
  const p = E(t, u, v)
  if (!p || !alpha) return
  const m = move(a, b, p)
  m.x = mix(a.x, b.x, E(p, 0.02, 0.7))
  drawPart(m, t, 0, 1, alpha * E(p, leave, leave + 0.24))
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
function inkLoop(x, y, rx, ry, a, b, n = 3.4, skew = 0, tilt = 0) {
  // Let a rounded stroke clear superscripts without changing its pen clock.
  for (let i = 0; i <= 96; i++) {
    const r = a + ((b - a) * i) / 96,
      u = Math.cos(r),
      v = Math.sin(r)
    const k = (Math.abs(u) ** n + Math.abs(v) ** n) ** (-1 / n)
    c.lineTo(x + rx * u * k - tilt * v, y + ry * v * k + skew * u)
  }
}
// Pen onset → horizontal and vertical clearance, centre offset and curvature.
const loopRoom = {
  846.7: [6, 17, -1, 0, 2.65],
  918.7: [8, 19, -5, 0, 4],
  940.7: [7, 18, 0, 0, 2.87],
  949.07: [-2, 25, -4, 0, 4.85],
  972.04: [-2, 25, -4, 0, 4.85],
  986.95: [14, 12, 0, 0, 3.58],
  990.7: [4, 11, -1, 0, 3.42],
  993.31: [6, 10, 3, 0, 2.72],
  1000.9: [5, 11, 3.3, 1, 3.4],
  1165.7: [9, 19, -6, 0, 3.9, -6],
  1173.1: [16, 24],
  1178.1: [15, 22],
  1184.6: [16, 25],
  1186.2: [6, 18, 0, 0, 3.54],
  1194.2: [9, 18],
  1263.38: [8, 15, 0, 0, 3.85],
  1265.3: [5, 11, 3, 1, 3.4],
  1267.71: [8, 19, -5, 0, 4],
  1303.12: [16, 10, 0, -4, 5.22, 0],
  1307.46: [-2, 23, -3, 0, 4.8]
}
function pen(m, t, a, b, pad = 17, col = red) {
  if (t <= a || t >= b) return
  let p = E(t, a, a + 0.74)
  scope(1 - E(t, b - 0.6, b), () => {
    c.beginPath()
    if (loopRoom[a]) {
      const [px, py, dx = 0, dy = 0, n = 3.28, skew = -2] = loopRoom[a]
      inkLoop(
        m.x + dx,
        m.y + dy,
        m.w / 2 + px,
        m.h / 2 + py,
        -1.57,
        -1.57 + 6.53 * p,
        n,
        skew,
        a === 1165.7 ? 5 : 0
      )
    } else c.ellipse(m.x, m.y, m.w / 2 + pad, m.h / 2 + pad, -0.062, -1.57, -1.57 + 6.53 * p)
    stroke(col, a === 1000.9 ? 2.55 : 4.4)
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
function area(f, x0, x1, base, col, opacity = 1) {
  if (opacity < 0.001 || x1 <= x0) return
  scope(opacity, () => {
    c.beginPath()
    c.moveTo(x0, base)
    for (let x = x0; x < x1; x += 3) c.lineTo(x, f(x))
    c.lineTo(x1, f(x1))
    c.lineTo(x1, base)
    c.closePath()
    c.fillStyle = col
    c.fill()
  })
}
function axis(base, half = 772, p = 1) {
  if (p <= 0) return
  line(960 - half * p, base, 960 + half * p, base, W, 3)
}
function split(f, M, s, base, height, left, right, slice = 1, opacity = 1) {
  const blue = grad(M, base - height, M, base, '#60E8FF', '#1794E2'),
    coral = grad(M, base - height, M, base, '#FF9F7E', '#F84772')
  for (let k of [-1, 1]) {
    const x1 = k < 0 ? left : M,
      x2 = k < 0 ? M : right
    area(f, x1, x2, base, k < 0 ? blue : coral, opacity)
    for (let j = 1; j <= 3; j++) {
      let x = M + j * k * s
      if (x <= left || x >= right) continue
      area(f, k === 1 ? x : left, k === 1 ? right : x, base, K, 0.26 * slice * opacity)
      line(x, base, x, f(x), K, 3.2, slice * opacity)
    }
  }
  line(M, base, M, f(M), K, 3, opacity)
}
function gaussian(t) {
  const density = E(t, 888.4, 892),
    shrink = win(t, 1026, 1046, 3.1),
    mixture = win(t, 1079.5, 1100.8, 3.0)
  const station = win(t, 1126, 1141.5, 2.7),
    trans = E(t, 1143.4, 1150.1)
  const shift = win(t, 848.8, 856.5, 2.1),
    width = 1 - 0.58 * win(t, 1030, 1037.9, 2.4) + 0.6 * win(t, 1035.5, 1045, 2.9)
  const M = 960 - 174 * shift,
    s = mix(185, 170, trans) * width,
    base = mix(771, 765, trans),
    h = mix(mix(457, 389, density), 310, trans),
    H = mix(h, 188, shrink) / width
  const single = x => base - H * bell(x, M, s),
    left = mix(156, 178, trans),
    right = mix(1764, 1742, trans)
  const graphCut = E(t, 823.68, 827.18),
    xEnd = mix(left, right, graphCut)
  const A = mixture * 214,
    B = mixture * 187,
    splitAB = win(t, 1132.65, 1141.3, 2.4)
  const sA = s * (1 - 0.41 * mixture - 0.44 * splitAB),
    sB = s * (1 - 0.35 * mixture + 0.33 * splitAB)
  const fa = x => base - ((H * s) / sA) * bell(x, M - A, sA),
    fb = x => base - ((H * s) / sB) * bell(x, M + B, sB)
  const mixFill = Math.max(mixture, station)
  const f = mixFill > 0 ? x => (fa(x) + fb(x)) * 0.5 : single
  // The width and height multiply to a constant during the sigma sweep.
  // Pull back the vertical axis before narrowing the curve.
  scope(1, () => {
    axis(base, right - 960, E(t, 823.72, 825.52))
    const cuts =
      (1 - shrink) *
      (1 - E(t, 1062, 1065)) *
      (1 - win(t, 975, 988.5, 0.77)) *
      (1 - win(t, 1008.1, 1017.6, 0.7))
    if (mixFill < 1) split(f, M, s, base, H, left, right, cuts, E(t, 826.25, 828.74) * (1 - mixFill))
    if (mixFill > 0) {
      area(f, left, right, base, grad(M, base - H, M, base, '#FFE767', '#DA7638'), mixFill * 0.77)
      let comp = win(t, 1091.1, 1100.6, 1.8) + win(t, 1129.8, 1141.6, 1.4)
      if (comp > 0) {
        let weighted = win(t, 1091, 1100.8, 1.1)
        trace(x => mix(fa(x), 0.5 * (fa(x) + base), weighted), left, right, sky, 5, comp)
        trace(x => mix(fb(x), 0.5 * (fb(x) + base), weighted), left, right, pink, 5, comp)
      }
      if (station > 0) {
        put('A', M - 143, Math.max(174, fa(M) - 37), 55, t, 1131.2, 0.8, station)
        put('B', M + 411, fb(M + 411) - 48, 55, t, 1132.1, 0.8, station)
      }
    }
    trace(f, left, xEnd, W, 5.5)
    const sym = win(t, 1064.8, 1078.4, 0.9) + win(t, 1109.7, 1119.7, 0.9)
    if (sym > 0) {
      const r = (0.58 + 1.22 * E(t, 1068.7, 1073.2) - 0.71 * E(t, 1074, 1076.8) + 0.74 * E(t, 1111, 1114)) * s
      let y = f(M - r)
      scope(sym, () => {
        line(M, base, M, f(M), gold, 4)
        for (let k of [-1, 1]) {
          arrow(M, y, M + k * r, y, gold, 4.5, 1, 18)
          line(M + k * r, y, M + k * r, base, W, 2.5)
          disk(M + k * r, y, 9, K)
          disk(M + k * r, y, 6, gold)
        }
      })
    }
    const markShift = win(t, 849.2, 855.4, 0.42)
    if (t >= 845) {
      line(M, base, M, base + 13, gold, 4, (1 - mixFill) * E(t, 846, 847))
      put(
        'm',
        M,
        base + 54,
        64,
        t,
        845.7,
        1,
        (1 - E(markShift, 0, 0.54)) * (1 - mixFill) * (1 - E(t, 1106, 1107.11))
      )
      put('zero', M, base + 54, 53, t, 849.12, 0.89, Math.max(E(markShift, 0.5, 1), E(t, 1107.02, 1108)))
    }
    put('z', right + 45, base, 56, t, 843.7, 0.8, 1 - E(t, 1106, 1107.19))
    put('ep', right + 46, base - 4, 47, t, 1107.1, 1, 1 - trans)
    let labels = win(t, 857.1, 1027.5, 1.25)
    if (labels > 0) {
      for (let k of [-1, 1])
        for (let j = 1; j <= 3; j++) {
          const x = M + j * k * s
          put((k < 0 ? 'sigL' : 'sig') + j, x, base + 56, 42, t, 862.1 + (j - 1) * 1.18, 0.88, labels)
          line(x, base, x, base + 12, W, 2.8, labels * E(t, 861, 862))
        }
      for (let k of [-1, 1])
        put(
          'half',
          M + (k * s) / 2,
          base - 94,
          37,
          t,
          887.3,
          1.5,
          labels * (1 - win(t, 975.7, 988.4, 0.47)) * (1 - win(t, 1008, 1017.7, 0.4))
        )
    }
    let showSD = win(t, 867.7, 876, 0.55) + win(t, 1008.25, 1017.6, 0.51) + win(t, 1041, 1047.7, 0.51)
    if (showSD > 0) {
      let n = 1 + E(t, 1012.55, 1013.7) + E(t, 1014, 1015.17) - 2 * E(t, 1018.6, 1020)
      const last = (n - 1) * s + M,
        endpoint = M + s * n,
        y = f(endpoint)
      scope(showSD, () => {
        for (let j = 1; j < n; j++) line(M + (j - 1) * s, f(M + j * s), M + j * s, f(M + j * s), gold, 4)
        arrow(last, y, endpoint, y, gold, 4, 1, 16)
        const upper = E(t, 1039, 1040)
        const labelX = last + s / 2
        // Outside the second step the tail is too thin to hold the label.
        put('sdK', labelX, y - 39, 54, t, 868.4, 0.8, (1 - upper) * (1 - E(n, 1.78, 2)))
        put(
          'sd',
          labelX,
          mix(Math.min(y - 39, f(labelX - 22) - 32), base - H - 47, upper),
          54,
          t,
          868.4,
          0.8,
          upper + win(t, 1013.66, 1018.08, 0.32)
        )
      })
    }
    if (t > 976 && t < 988) {
      const r = s * (1.54 - 0.36 * E(t, 982.2, 986)),
        y = f(M + r)
      scope(win(t, 976, 988, 0.84), () => {
        arrow(M, y, M + r, y, gold, 4.5, 1, 17)
        line(M + r, base, M + r, y, sky, 4)
        put('plus', M + r * 0.5, y - 38, 44, t, 977.2, 0.93)
        put('z', M + r + 24, y - 39, 47, t, 977.8, 0.7)
      })
    }
    if (t > 1017 && t < 1027.5) {
      const step = E(t, 1017.2, 1018.95) + E(t, 1019, 1020.42) + E(t, 1020.55, 1022.46)
      let w = s * step,
        op = win(t, 1017.2, 1027.4, 0.7)
      brace(M, base - H - 24, w * 2, -37, gold, op)
      for (let [i, key] of ['one', 'two', 'three'].entries()) {
        let x = 304,
          y = base - H + 72 + i * 74
        put('pm' + (i + 1), x - 112, y, 44, t, 1017.25 + i * 1.43, 0.58, op)
        put(key, x + 100, y, 48, t, 1017.56 + i * 1.43, 0.84, op)
        if (i === 2) pen({ x: x + 100, y, w: 184, h: 49 }, t, 1022, 1027.2, 14)
      }
      for (let k of [-1, 1]) {
        line(M + k * w, base - H + 31, M + k * w, base - H - 22, gold, 3.4, op)
        line(M + k * w, base + 2, M + k * w, f(M + k * w) - 18, gold, 3.4, op)
      }
    }
  })
}
function density(id, x, y, s) {
  let row1 = row(id, x, y, s),
    q = row1.line
  return { r: row1, n: row(id + 'n', q.x, q.y - s * 0.792, s), d: row('den', q.x, q.y + s * 0.715, s) }
}
function intro(t) {
  let slide = E(t, 888.3, 892.9),
    ask = E(t, 1052.8, 1056),
    noise = E(t, 1105.6, 1109.2)
  let splitTime = win(t, 1078.9, 1101, 1.5) + win(t, 1125.4, 1142.9, 1.9)
  let z = row(
    'zdist',
    mix(960, 327, slide * (1 - ask)),
    mix(159, 180, slide),
    mix(112, 76, slide * (1 - ask))
  )
  const op = (1 - splitTime) * (1 - noise)
  if (!noise) paint(z, t, 833.5, 0.49, 1.24, op)
  else if (noise < 1) {
    // Follow the same normal law. Only the variable and mean change.
    const err = row('edist', 960, 157, 98)
    for (let [k, m] of Object.entries(z)) {
      if (k === 'z' || k === 'm') {
        const target = err[k === 'z' ? 'ep' : 'zero']
        drawPart(move(target, m, 1 - noise), t, 0, 1, 1 - E(t, 1106.55, 1107.11))
        drawPart(move(m, target, noise), t, 1105.6 + (k === 'z' ? 0 : 0.81), 1, E(t, 1107.02, 1107.43))
      } else drawPart(move(m, err[k], noise), t, 0)
    }
  }
  pen(z.m, t, 846.7, 849)
  underline(z.z, t, 844, 849)
  pen(z.v, t, 862.17, 865)
  underline(z.m, t, 866.7, 871)
  pen(z.sim, t, 877.4, 882.7)
  label('distributed as', z.sim.x, 280, 44, W, win(t, 877.8, 885, 0.6))
  if (t > 848 && t < 878) {
    const ed = row('expect', 406, 417, 78)
    let into = E(t, 853.4, 854.9)
    let alpha = win(t, 849, 863.8, 1)
    for (let k of ['exp', 'z', 'eq']) drawPart(ed[k], t, 849.3, 1.74, alpha)
    put('zero', ed.m.x, ed.m.y - 8, 78, t, 850.45, 1.14, (1 - into) * alpha)
    copy(z.m, ed.m, t, 853.75, 856.3, -18, -92, alpha)
    put('var', 1448, 421, 63, t, 859.4, 2.9, win(t, 858.5, 868.09, 0.84))
    label('mean', 456, 404, 54, gold, win(t, 866.04, 875.4, 0.69))
    put('m', 456, 483, 72, t, 866.35, 1.04, win(t, 866.2, 875.4, 0.69))
    label('standard deviation', 1467, 404, 50, mint, win(t, 868, 875.4, 0.69))
    put('standard', 1467, 483, 72, t, 868.9, 1.17, win(t, 868.5, 875.4, 0.69))
  }
  const { r, n, d } = density('base', 1180, 173, 73)
  scope(1 - E(t, 1052.8, 1053.78), () => {
    for (let [i, key] of Object.keys(r).entries()) drawPart(r[key], t, 891.3 + i * 0.49, 1.25)
    paint(n, t, 894.83, 0.3, 1.18)
    paint(d, t, 896.64, 0.27, 1)
    underline(r.z, t, 914.55, 917.2, sky)
    let f = r.factor,
      q = r.line,
      top = { x: q.x, y: n.minus.y - 1, w: q.w * 0.97, h: 85 },
      bot = { x: q.x, y: d.v.y, w: 118, h: 68 }
    pen(f, t, 918.7, 926.23, 18)
    put('norm', 448, 441, 53, t, 921.94, 2.2, win(t, 921.82, 938.53, 0.95))
    underline(f, t, 929.83, 935.82, mint)
    pen(r.fun, t, 940.7, 946.41, 18)
    let arg = { x: q.x - 20, y: q.y, w: q.w + 82, h: 184 }
    pen(arg, t, 949.07, 953.7, 17)
    underline(r.fun, t, 964.79, 969.5, gold, 18)
    pen(arg, t, 972.04, 979.24, 17)
    underline(top, t, 975.3, 982.16, red, 4)
    pen(bot, t, 986.95, 991, 10)
    pen(d.n, t, 990.7, 996.99, 10)
    pen({ ...n.r, x: n.r.x + 13, y: n.r.y - 25, w: 31, h: 38 }, t, 993.31, 996.99, 8)
    pen(d.v, t, 1000.9, 1007.59, 11, mint)
    underline(d.v, t, 1029.95, 1042, mint)
  })
  const out = E(t, 1142, 1151)
  if (noise === 1)
    paint(
      row('edist', mix(960, 1398, out), mix(157, 249, out), mix(98, 78, out)),
      t,
      1105.6,
      0.27,
      1,
      noise * (1 - splitTime)
    )
}
// Two readings of the regression model. Copies of the original objects
// indicate what survives the change of notation and what gets translated.
function regression(t) {
  const lift = E(t, 1177, 1181),
    lift2 = E(t, 1250.8, 1256.2),
    q = E(t, 1310.2, 1314.2),
    qa = E(t, 1415.8, 1418.4)
  const focus = win(t, 1177.17, 1200.16, 3.4) + win(t, 1248.45, 1254.71, 2.51)
  let y1 = mix(249, 153, lift) + focus * 105,
    s1 = 78 + focus * 10
  let y2 = mix(mix(540, 374, lift) + focus * 200, mix(148, 207, q), lift2)
  let model = row('model', 581, y1, s1),
    err = row('edist', 1398, y1, s1)
  const comp = row('compact', 960, y2, mix(78, 94, q) + focus * 16)
  scope(1 - E(lift2, 0, 0.58), () => {
    paint(model, t, 1146.4, 0.6, 1.42)
    if (t >= 1151.1) paint(err, t, 1105.6, 0.27, 1)
    underline(model.y, t, 1163.9, 1166.5)
    pen({ ...model.dot, x: model.dot.x - 55, w: 75 }, t, 1165.7, 1172.9)
    pen(model.dot, t, 1173.1, 1181.9, 18)
    pen(model.ep, t, 1175.32, 1181.8)
    pen(model.y, t, 1178.1, 1182.8)
    connect(model.dot, comp.dot, t, 1185.45, 1191.54)
    pen(model.dot, t, 1184.6, 1191.75)
    pen(comp.dot, t, 1186.2, 1191.7)
    pen(err.v, t, 1194.2, 1199.4, 12)
    connect(err.v, comp.v, t, 1194.94, 1199.4, 28)
    pen(model.ep, t, 1203.78, 1208.43)
    pen(model.dot, t, 1210.6, 1216)
    underline(model.y, t, 1212.46, 1216.9)
  })
  if (t >= 1150.1 && t < 1179.1) {
    let shift = E(t, 1173.14, 1176.63),
      start = 1
    let M = 960 + shift * 239,
      base = 765,
      H = 310,
      s = 170
    let f = x => base - H * bell(x, M, s)
    let alpha = start * (1 - E(t, 1177.2, 1179.1))
    scope(alpha, () => {
      axis(base, 783)
      split(f, M, s, base, H, 178, 1742, 0)
      trace(f, 178, 1742, W, 5.4)
      put('zero', 960, base + 52, 53, t, 1146, 1)
      line(960, base, 960, base + 11, gold, 3.6)
      if (shift > 0) {
        arrow(960, base - 103, M, base - 103, gold, 4, shift, 16)
        put('dot', M, base + 46, 58, t, 1174.7, 1)
        put('y', 1792, base, 46, t, 1177.04, 0.78)
      }
    })
  }
  // Write the condition. Carry the mean from the dot product, the variance
  // from the error distribution, then hold while the lecturer's ink fades.
  const keys = ['mid', 'x', 'sep', 'th', 'sim', 'N', 'comma', 'r']
  for (let [i, k] of keys.entries())
    drawPart(comp[k], t, 1179.82 + 0.31 * i, 1, i < 4 ? +(t <= 1415.8) : 1 - qa)
  copy(model.y, comp.y, t, 1179.44, 1180.64, 12, 6, +(t <= 1415.8))
  carry(model.dot, comp.dot, t, 1181.72, 1183.66, 1 - qa)
  carry(err.v, comp.v, t, 1182.77, 1184.21, 1 - qa)
  if (t < 1249.25) {
    const delta = win(t, 1209, 1220.1, 1.09),
      ratio = E(t, 1213.81, 1215.44)
    const disp = win(t, 1197.6, 1209.8, 0.88) + win(t, 1220.1, 1227, 0.9)
    if (disp > 0) {
      put('vdy', 521, 651, 67, t, 1198.66, 2.6, disp)
      put('equal', 909, 657, 77, t, 1201.3, 0.84, disp)
      put('vde', 1154, 651, 67, t, 1203, 1.92, disp)
      put('equal', 1398, 657, 77, t, 1205.55, 0.74, disp)
      put('s2', 1518, 648, 72, t, 1206.05, 1.21, disp)
    }
    if (delta > 0) {
      let res = row('res', 960, 669, 80),
        sec = row('second', 960, 669, 80)
      for (let k of ['y', 'minus', 'dot']) {
        let target = move(res[k], sec[k], ratio)
        if (k === 'minus') drawPart(target, t, 1211.7, 0.76, delta)
        else carry(comp[k], target, t, 1210.71, 1212.54, delta)
      }
      for (let k of ['eq', 'ep']) drawPart(res[k], t, 1212.1, 0.89, delta * (1 - ratio))
      for (let [i, k] of ['E', 'r', 'eq', 'v'].entries()) drawPart(sec[k], t, 1214.12 + 0.72 * i, 1.08, delta)
    }
    underline(comp.y, t, 1222, 1231)
    underline(comp.x, t, 1223.98, 1231)
    pen(comp.th, t, 1225.3, 1231, 12)
    underline({ ...comp.dot, w: comp.dot.w * 0.9 }, t, 1228.99, 1231.75, gold)
    underline(comp.v, t, 1229.86, 1232.24, mint)
    let compare = win(t, 1231.64, 1249.23, 1.16)
    if (compare > 0) {
      scope(compare, () => {
        const M = 960,
          base = 771,
          width = 1 + 0.96 * (win(t, 1235, 1243, 2.64) + E(t, 1245.7, 1248.06))
        let f = x => base - (254 / width) * bell(x, M, width * 147)
        axis(base, 780)
        trace(x => base - 254 * bell(x, M, 147), 180, 1740, pink, 4.6, E(t, 1235, 1236.5))
        trace(f, 180, 1740, mint, 5)
        area(f, 180, 1740, base, mint, 0.27)
        put('zero', M, base + 50, 55, t, 1232.4, 1.2)
        put('ep', 1788, base, 49, t, 1232.57, 1.44)
        pen(model.ep, t, 1235, 1241.2)
      })
    }
  }
  if (t >= 1251) substitute(t, comp, q, qa)
}
function substitute(t, comp, q, qa) {
  const show = E(t, 1252.48, 1255.02),
    progress = E(t, 1259.1, 1260.95)
  const reg = density('reg', 960, 420, 74),
    base = density('base', 960, 420, 74)
  const { r, n, d } = reg
  const hide = E(t, 1309.83, 1314.2)
  r.end.x += 9 * E(t, 1306.42, 1307.47)
  if (hide < 1)
    scope(1 - hide, () => {
      for (let [i, key] of Object.keys(base.r).entries()) {
        const m = base.r[key]
        if (key === 'z') drawPart(m, t, 1253.95, 1.28, 1 - progress)
        else if (key === 'line') {
          let w = mix(m.w, r.line.w, progress)
          let x = mix(m.x, r.line.x, progress)
          line(x - w / 2, 420, x - w / 2 + w * E(t, 1255.1, 1256.9), 420, W, 5)
        } else drawPart(move(m, r[key], progress), t, 1253.74 + i * 0.29, 1.18)
      }
      for (let k of ['y', 'mid', 'x', 'sep', 'th']) carry(comp[k], r[k], t, 1259.68, 1261.78)
      for (let [i, k] of Object.keys(base.n).entries()) {
        let m = base.n[k]
        if (k === 'm' || k === 'z') {
          const target = k === 'm' ? n.dot : n.y
          const retire = k === 'm' ? E(t, 1262.11, 1262.64) : E(t, 1263.29, 1264.1)
          drawPart({ ...m, x: mix(m.x, target.x, progress) }, t, 1256.56 + 0.23 * i, 0.99, 1 - retire)
        } else drawPart(move(m, n[k], progress), t, 1256.56 + 0.23 * i, 0.99)
      }
      for (let k of ['v', 'n']) drawPart(move(base.d[k], d[k], progress), t, 1257.31, 0.94)
      // Replace one slot, then the other, in the order used on the slide.
      carry(comp.dot, n.dot, t, 1261.86, 1263.46, 1, 0.38)
      carry(comp.y, n.y, t, 1262.44, 1264.84, 1, 0.46)
      underline({ ...comp.dot, w: comp.dot.w * 0.9 }, t, 1261.78, 1265.9)
      pen(n.dot, t, 1263.38, 1266.24, 9)
      pen(d.v, t, 1265.3, 1268, 9)
      pen(r.factor, t, 1267.71, 1276.03)
      underline(n.dot, t, 1277.21, 1283.9, gold, 6)
      underline(r.factor, t, 1283.75, 1289.93, mint)
      pen({ x: r.line.x, y: n.y.y, w: r.line.w * 0.979, h: 98 }, t, 1303.12, 1306.05, 12)
      underline(d.v, t, 1305.28, 1309, mint, 11)
      pen({ ...r.x, w: 244, x: (r.mid.x + r.th.x) * 0.5, h: 83 }, t, 1307.46, 1313, 13)
    })
  if (show > 0 && t < 1418.4) family(t, q, qa)
  pen(comp.mid, t, 1314.74, 1319.1, 14)
  pen(comp.sep, t, 1316.21, 1319.38, 14)
  const condTime = win(t, 1314.4, 1331.71, 1.12) + win(t, 1334.28, 1347.37, 1.13) + win(t, 1391, 1408.92, 1)
  const parTime = win(t, 1315.88, 1331.71, 1.2) + win(t, 1358.1, 1368.6, 1.16) + win(t, 1397.49, 1408.92, 1)
  // Labels name the two roles, below the corresponding operands.
  if (condTime > 0) {
    const a = comp.x
    line(a.x, a.y + 68, a.x - 118, 341, sky, 3.4, condTime)
    label('condition', a.x - 137, 384, 49, sky, condTime)
  }
  if (parTime > 0) {
    let b = comp.th
    line(b.x, b.y + 53, b.x + 87, 340, L, 3.4, parTime)
    label('parameter', b.x + 101, 384, 49, L, parTime)
  }
  underline(comp.x, t, 1336.41, 1345.87, sky)
  underline({ ...comp.dot, w: comp.dot.w * 0.9 }, t, 1351.59, 1355.9, gold)
  pen(comp.th, t, 1359.21, 1366.95, 14)
  underline(comp.th, t, 1386.61, 1391.73, L)
  underline(comp.x, t, 1391.2, 1396.68, sky)
  pen(comp.sep, t, 1399.91, 1405.21, 15)
  pen(comp.mid, t, 1404.35, 1408.51, 14)
  if (t > 1415.8) parameters(t, comp, qa)
}
function family(t, q, qa) {
  // Same normal density throughout. Translate its center, then rescale width
  // and height inversely. No sample values are introduced in this picture.
  const start = E(t, 1266.71, 1271.05)
  const H = mix(162, 314, q),
    s = mix(181, 170, q),
    base = 773
  let shift = win(t, 1277, 1283.7, 1.9) - win(t, 1279.58, 1285.2, 2.12)
  let w = 1 + 0.47 * win(t, 1283.57, 1287.54, 1.81) - 0.22 * win(t, 1285.85, 1290.29, 1.98)
  let cond = win(t, 1347.05, 1354, 2.32) - win(t, 1350.14, 1357, 2.24)
  let options = win(t, 1367.48, 1392.05, 2.57)
  let sweep = win(t, 1374.03, 1380.2, 2.24) - win(t, 1377.8, 1383.2, 2.29)
  let M = 960 + 215 * shift + 229 * cond + 304 * sweep
  let f = x => base - (H / w) * bell(x, M, w * s)
  scope((1 - qa) * start, () => {
    axis(base, 771)
    if (options > 0) {
      for (let j of [-1, 1]) {
        let m = 960 + j * 304 * options
        trace(x => base - H * bell(x, m, s), 189, 1731, j < 0 ? sky : L, 5, options)
      }
      trace(x => base - H * bell(x, 960, s), 189, 1731, pink, 4.5, options)
    }
    if (options < 1) split(f, M, s * w, base, H / w, 189, 1731, 0, 1 - options)
    area(f, 189, 1731, base, gold, 0.29 * options)
    trace(f, 189, 1731, W, 5.2)
    put('dot', M, base + 51, 58, t, 1270.6, 1.12)
    put('y', 1789, base, 47, t, 1270.1, 1.24)
    line(M, base, M, base + 12, gold, 3.5)
  })
}
function parameters(t, comp, qa) {
  // Abstract the parameter list only, without inventing dependence of the
  // previous Gaussian on additional parameters.
  let y = mix(420, 302, E(t, 1422, 1426.78)),
    s = 121,
    base = row('compact', mix(1378, 1053, E(t, 1418.6, 1420.56)), y, s)
  let list = row('tuple', 1190, y, 114),
    separate = E(t, 1418.6, 1420.56),
    bundle = E(t, 1426.1, 1428.22)
  for (let k of ['y', 'mid', 'x', 'sep', 'th']) {
    const trg = k === 'th' ? move(base.th, list.t, separate, 0, 53) : base[k]
    const m = move(comp[k], trg, qa, 0, -133)
    drawPart(m, t, 0, 1)
  }
  drawPart(list.g, t, 1420.35, 0.99)
  drawPart(list.a, t, 1422.16, 0.89)
  drawPart(list.dots, t, 1423.16, 0.79)
  for (let k of ['l', 'r']) drawPart(list[k], t, 1426.37, 1.03, bundle)
  const b = win(t, 1424.44, 1434.55, 1.3)
  brace(1190, y + 116, 570, 43, L, b)
  const replacement = row('compact', 1304, 641, 103)
  const fold = E(t, 1433.31, 1435.15)
  let xy = arc([1190, 534], [replacement.th.x, replacement.th.y], fold, 9, 0)
  put('bar', xy[0], xy[1], mix(106, 103, fold), t, 1431.68, 1.56)
  for (let k of ['y', 'mid', 'x', 'sep']) copy(base[k], replacement[k], t, 1433.31, 1435.15, 0, -93)
}
function draw(t) {
  if (t < 1150.1) gaussian(t)
  if (t < 1151.1) intro(t)
  if (t > 1146.3) regression(t)
}
module.exports = { init, draw }
