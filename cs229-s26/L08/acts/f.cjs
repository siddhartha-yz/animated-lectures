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
  timed,
  step,
  block,
  bracket,
  edge,
  local
} = require('./modules.cjs')
// Same first layer, different differentiated argument. Then the speaker redraws
// his vertical notes horizontally, placing a parameter branch under each MM.
const last = require('./e.cjs')
async function init() {
  await last.init()
  await load(
    {
      vk: ['u^{[k]}', W],
      dvk: ['\\frac{\\partial J}{\\partial u^{[k]}}', P],
      dvp: ['\\frac{\\partial J}{\\partial u^{[k-1]}}', P],
      dtk1: ['\\frac{\\partial J}{\\partial\\theta_{k-1}}', P],
      dtk2: ['\\frac{\\partial J}{\\partial\\theta_{k-2}}', P],
      dTheta: ['\\frac{\\partial J}{\\partial\\theta}', P],
      pair: ['(W,b)', Y],
      rmap: ['\\mapsto', W]
    },
    {
      Btheta: [
        ['b', 'B[', P],
        ['m', '\\mathrm{MM}', Y],
        ['k', ',', P],
        ['th', '\\theta_1', Y],
        ['r', ']', P]
      ],
      Btheta2: [
        ['b', 'B[', P],
        ['m', '\\mathrm{MM}', Y],
        ['k', ',', P],
        ['th', '\\theta_2', Y],
        ['r', ']', P]
      ],
      ff1: [
        ['m', '\\mathrm{MM}', Y],
        ['p', '_{\\theta_1}', Y]
      ],
      ff2: [
        ['m', '\\mathrm{MM}', Y],
        ['p', '_{\\theta_2}', Y]
      ],
      ptheta: [
        ['o', '(', W],
        ['m', 'W', Y],
        ['k', ',', W],
        ['b', 'b', L],
        ['c', ')', W]
      ]
    }
  )
}
function reprise(t) {
  // De-emphasise the old backward row once the question has shifted to theta.
  const p = E(t, 2038.2, 2043.95)
  c.save()
  c.beginPath()
  c.rect(0, 329, 1920, 561)
  c.clip()
  scope(1 - p, () => last.concrete(t))
  c.restore()
  c.save()
  c.beginPath()
  c.rect(0, 0, 1920, 329)
  c.clip()
  last.concrete(t)
  c.restore()
  const xx = get('x', 144, 278, 72)
  scribble(xx, t, 2022.56, 2035.58, 0.74, C)
  under(get('dx', 144, 555, 54), t, 2027.42, 2039.66, P)
  under({ x: 347, y: 278, w: 139, h: 97 }, t, 2039.28, 2048.49, Y)
  under({ x: 1159, y: 278, w: 139, h: 97 }, t, 2041.54, 2048.49, Y)
  if (t < 2037) return
  const p1 = E(t, 2115.41, 2116.84)
  const a = E(t, 2080.48, 2086.94)
  const x = mix(418, 347, a),
    y = mix(388, 549, a)
  const q = get('th1', x, y, 72)
  const v = get('v1', 550, 278, 59)
  scope(1 - E(t, 2160.69, 2163.73), () => {
    glyph('th', x, y, 72, t, 2066.76, 1.66, 1 - p1)
    glyph('th1', x, y, 72, t, 2115.3, 1.25, p1)
    step(t, 347, y - 53, 347, 338, 2085.53, 1.68, Y, 4)
    under({ x: 347, y: 278, w: 130, h: 92 }, t, 2058.3, 2068.1, Y)
    under(q, t, 2087.37, 2092.66, Y)
    under(xx, t, 2088.57, 2092.66, C)
    glyph('th2', 1159, 431, 59, t, 2118.17, 1.14, win(t, 2118, 2123.89))
    step(t, 1159, 383, 1159, 335, 2119.44, 0.67, Y, 4, win(t, 2119.42, 2123.89))
    under(xx, t, 2126.18, 2129.79, C)
    under(q, t, 2129.18, 2133.41, Y)
    label('fixed', 144, 354, 48, C, win(t, 2139.87, 2153.09))
    outline({ x: 444, y: 403, w: 330, h: 368 }, t, 2142.01, 2149.69, 1.04, Y)
    under(xx, t, 2150.36, 2158.84, C)
    under(q, t, 2151.93, 2158.84, Y)
  })
  scope(win(t, 2069.46, 2083.36), () => {
    timed(t, 960, 577, 84, 'th eq ptheta', [2069.55, 2070.37, 2070.99], [0.79, 0.65, 3.92])
  })
  if (t < 2092.6) return

  const [goal, equals, bm, up] = layout(960, 677, 81, 'dth1 eq Btheta dv1', 0.31)
  const raw = get('dv1', 873, 583, 74)
  const thg = get('dth1', 1414, 583, 74)
  // Keep one copy of the two-term map visible while the full equation is written.
  const dp = E(t, 2159.54, 2162.75)
  scope(1 - E(t, 2182.7, 2187.38), () => {
    at(917 * dp * 0.25, 18 * dp, 1 - 0.25 * dp, () => {
      ink(raw, t, 2102.36, 4.07)
      label('given', 610, 583, 53, W, win(t, 2097.93, 2138.19))
      under(v, t, 2104.85, 2109.64, W)
      under(raw, t, 2107.05, 2110.96)
      glyph('dTheta', 1414, 583, 74, t, 2111.91, 3.39, 1 - p1)
      glyph('dth1', 1414, 583, 74, t, 2115.62, 1.42, p1)
      step(t, 999, 583, 1297, 583, 2134.96, 2.68, P, 5)
      under(raw, t, 2136.21, 2140.26, P)
      under(thg, t, 2137.49, 2140.26, P)
      under(thg, t, 2146.59, 2149.73, P)
    })
  })
  if (t < 2160.4) return
  // The board is written left-to-right while retaining the givens above it.
  ink(goal, t, 2163.09, 3.27)
  ink(equals, t, 2166.37, 1.11)
  ink(bm, t, 2167.38, 9.88)
  ink(up, t, 2177.59, 4.44)
  under(goal, t, 2185.46, 2189.47, P)
  if (t >= 2185) {
    for (let i = 0; i < 2; i++) under([up, goal][i], t, 2192.71 + i * 0.85, 2196.77 + i * 0.62, i ? Y : P)
  }
}
function erasing(t) {
  const progress = E(t, 2215.21, 2227.92)
  const keepY = E(t, 2198.33, 2201.36)
  const k = 1 - 0.19 * keepY
  scope(1 - E(t, 2223.19, 2226.6), () => {
    c.save()
    c.beginPath()
    c.rect(0, 0, 1920, 421)
    c.clip()
    // Shift the cleared board up, in step with the real board and eraser.
    c.translate(1920 * 0.19 * keepY, 0)
    c.scale(k, k)
    c.beginPath()
    const cuts = 43,
      q = 1920 * progress
    c.moveTo(1920, 0)
    c.lineTo(1920, 500)
    for (let j = cuts; j >= 0; j--) c.lineTo(max(0, q + 24 * cos(j * 0.19 + t * 4.7)), (j * 500) / cuts)
    c.closePath()
    c.clip()
    reprise(2198.15)
    c.restore()
  })

  const p = E(t, 2198.43, 2202.15),
    fold = E(t, 2224.97, 2230.21),
    turn = E(t, 2230.99, 2235.04)
  const x = mix(960, 926, p),
    y = mix(677, 551, p)
  const items = layout(x, y, mix(81, 90, p), 'dth1 eq Btheta dv1', 0.31)
  const lost = 1 - E(t, 2224.38, 2227.5)
  ink(items[1], t, 0, 1, lost)
  const center = [960, 450]
  const target = s => [center[0] + s * 524 * turn, center[1] - s * 275 * (1 - turn)]
  const moved = items.map((v, j) => move(v, get(v.key, ...target([-1, 0, 0, 1][j]), j === 2 ? 75 : 73), fold))
  // Lift the incoming derivative clear of the MM block before centering.
  const arc = 4 * fold * (1 - fold)
  moved[3].x += 82 * arc
  moved[3].y -= 40 * arc
  moved[0].x -= 25 * arc
  moved[0].y += 18 * arc
  const alpha = 1 - E(t, 2245.91, 2248.73)
  scope(alpha, () => {
    for (let i of [0, 2, 3]) ink(moved[i], t)
    const [a, b] = target(1),
      [u, v] = target(-1)
    const p = E(t, 2228.19, 2229.81)
    const m = 0.38 - 0.088 * turn,
      n = 0.21 - 0.097 * turn
    for (let [a0, a1] of [
      [n, m],
      [1 - m, 1 - n]
    ])
      step(
        t,
        mix(a, u, a0),
        mix(b, v, a0),
        mix(a, u, a1),
        mix(b, v, a1),
        2228.7,
        1.3,
        P,
        4.7,
        p * (1 - win(t, 2231.21, 2234.69, 0.86))
      )
  })
}
function firstLayer(t) {
  if (t < 2198.33) reprise(t)
  else erasing(t)
}
// Coordinates match the three rows on the whiteboard. Layer activations and
// parameter groups are indexed separately (theta2 feeds u[3], not u[2]).
const pos = [104, 261, 420, 578, 726, 893, 1058, 1215, 1375, 1582, 1787]
const keys = ['x', 'ff1', 'v1', 'gm', 'v2', 'ff2', 'v3', 'gm', 'dots', 'vk', 'J']
const gradX = [420, 726, 1058, 1364, 1671]

const YGrad = 430,
  YBranch = 701
function horizontal(t) {
  let fold = 1 - E(t, 2248.41, 2255.39),
    h = 158 + 109 * (1 - E(t, 2285.27, 2289.41)) + 152 * fold
  let starts = [
    2245.03, 2247.72, 2254.02, 2257.14, 2260.33, 2263.49, 2267.12, 2271.69, 2274.42, 2281.66, 2284.47
  ]
  const alpha = 1 - win(t, 2504.27, 2516.83, 2.43)
  const size = [63, 46, 50, 48, 50, 46, 50, 48, 49, 50, 65]
  for (let j = 0; j < 11; j++) {
    const x = pos[j],
      s = size[j],
      k = keys[j]
    const a = j >= 7 ? alpha : 1
    if (j === 1 || j === 5) {
      block(t, x, h, 138, 87, null, Y, starts[j] - 0.3)
      const b = Eq(k, t, x, h, s, 1, starts[j], j === 1 ? 2.04 : 1.33, 1.15)
      under(b.p, t, 2300.19 + (j - 1) * 0.32, 2304.91, Y)
    } else {
      glyph(k, x, h, s, t, starts[j], [0.95, 0, 1.87, 1.14, 1.41, 0, 1.94, 1.5, 0.8, 2.13, 1.12][j], a)
    }
    if (j) {
      const l = pos[j - 1] + (j === 1 ? 34 : j === 2 || j === 6 ? 76 : 49)
      const r = x - (j === 1 || j === 5 ? 76 : j === 10 ? 43 : j === 8 ? 47 : 50)
      const begin = starts[j] - (j === 1 || j === 5 ? 1.4 : 0.87)
      // At the two short gaps grow the head with the shaft, so that its
      // back edge cannot point through the preceding activation.
      const head = j === 4 || j === 5 ? min(17, (r - l) * 0.72 * E(t, begin, begin + 0.77)) : 17
      pen(l, h, r, h, t, begin, 0.77, light, 3.6, head, a)
    }
    if ([2, 4, 6, 9].includes(j)) {
      const g = get(k, x, h, s)
      under(g, t, 2294.47 + j * 0.35, 2299.21 + j * 0.18, W)
      under(g, t, 2313.18 + j * 0.33, 2317.01 + j * 0.18, W)
    }
  }
  if (t < 2288) return
  const dirs = [2338.19, 2332.82, 2326.52, 2320.39, 2289.24]
  const gn = ['dv1', 'dv2', 'dv3', 'dvp', 'dvk']
  let grad = []
  for (let j = 4; j >= 0; j--) {
    const a = j >= 3 ? alpha : 1
    const x = gradX[j],
      y = YGrad
    const o = get(gn[j], x, y, 50)
    grad[j] = o
    ink(o, t, dirs[j], [2.42, 3.03, 2.95, 3.27, 3.03][j], a)
    if (j === 4) {
      under(o, t, 2317.92, 2320.41, P)
      continue
    }
    const u = gradX[j + 1]
    if (j !== 2)
      step(t, u - (j === 3 ? 90 : 74), y, x + (j === 3 ? 100 : 74), y, dirs[j] - 1.41, 1.14, P, 4.6, a)
    else
      scope(alpha, () => {
        glyph('dots', 1222, y, 57, t, 2324.09, 1.39)
      })
  }

  const q = layout(917, YBranch, 48, 'dth2 eq Btheta2 dv3', 0.17)
  const branch = [
    get('dth1', 262, YBranch, 55),
    q[0],
    get('dtk2', 1321, YBranch, 49),
    get('dtk1', 1651, YBranch, 49)
  ]
  const from = [0, 2, 3, 4]
  const launch = [2348.75, 2365.62, 2425.11, 2432.51]
  const drawTime = [2353.12, 2367.21, 2427.12, 2434.53]
  let flow = []
  for (let j = 0; j < 4; j++) {
    let o = branch[j],
      v = grad[from[j]]
    let path = [
      [v.x - 27, YGrad + 82],
      [v.x - 39, 553],
      [o.x + 39, 569],
      [o.x + 19, YBranch - 85]
    ]
    flow[j] = path
    edge(t, path, launch[j], 1.67, P, 4.5, j > 1 ? alpha : 1)
    if (j < 2) ink(o, t, drawTime[j], j ? 3.49 : 3.77)
    else {
      const a = j === 2 ? 2439.56 : 2444.7,
        b = j === 2 ? 2441.17 : 2446.48
      if (t <= a) ink(get('dTheta', o.x, YBranch, 50), t, drawTime[j], 3.35)
      else if (t < b)
        require('./d.cjs').indexMotion(
          [[token('dTheta'), o.x, YBranch, 50]],
          [token(o.key), o.x, o.y, o.size],
          (t - a) / (b - a)
        )
      else ink(o, t, 0, 1)
    }
  }
  edge(
    t,
    [
      [261, 207],
      [263, 347],
      [223, 449],
      [245, 613]
    ],
    2350.73,
    1.94,
    Y,
    3.8
  )
  under(grad[0], t, 2348.4, 2356.82)
  under(grad[2], t, 2365.37, 2373.11)
  under(branch[1], t, 2370.83, 2373.84)
  outline({ x: 893, y: h, w: 145, h: 101 }, t, 2372.14, 2380.05, 0.81, amber)
  under(get('v3', 1058, h, 50), t, 2374.01, 2378.55)
  // The teacher marks f and g again with the orange pen.
  outline({ x: 1482, y: h, w: 693, h: 119 }, t, 2389.01, 2411.75, 2.04, amber, 14, 7)
  glyph('f', 1482, 48, 51, t, 2391.03, 1.24, 1 - E(t, 2410.65, 2411.75))
  outline({ x: 894, y: h, w: 147, h: 115 }, t, 2397.23, 2411.75, 1.48, amber, 11, 6)
  glyph('g', 1010, 61, 54, t, 2401.27, 1.15, 1 - E(t, 2410.65, 2411.75))
  glyph('th2', 812, 48, 51, t, 2396.63, 1.35, 1 - E(t, 2410.65, 2411.75))
  step(t, 857, 56, 891, 103, 2398.49, 0.78, Y, 3.8, win(t, 2398.36, 2411.75))
  under(grad[2], t, 2406.25, 2410.35, P)
  under(branch[1], t, 2409.55, 2412.51, P)
  ink(q[1], t, 2411.63, 1.05)
  ink(q[2], t, 2412.3, 5.75)
  ink(q[3], t, 2418.11, 4.55)
  if (t < 2447) return
  const mark = (idx, s, d) => under(grad[idx], t, s, s + d, C, 0.55)
  const route = (idx, s, d) => {
    edge(t, flow[idx], s, 0.83, W, 5.6, win(t, s, s + d))
    under(branch[idx], t, s + 0.68, s + d, amber)
  }
  under(branch[0], t, 2450.92, 2454.07, Y)
  for (let j = 0; j < 5; j++) {
    mark(4 - j, 2453.18 + j * 0.58, 1.99)
    mark(4 - j, 2466.24 + j * 0.53, 2.07)
    mark(4 - j, 2485.86 + j * 0.53, 1.47)
    mark(4 - j, 2532.66 + j * 0.52, 1.58)
  }
  route(0, 2455.64, 2.38)
  for (let j = 0; j < 4; j++) {
    under(branch[j], t, 2457.75 + 0.31 * j, 2463.48, Y)
    route(3 - j, 2488.42 + 0.99 * j, 3.58)
  }
  under(branch[0], t, 2464.48, 2470.17, Y)
  under(branch[3], t, 2474.35, 2479.37, Y)
  mark(4, 2480.09, 2.38)
  route(3, 2480.82, 2.69)
  route(2, 2482.35, 2.43)
  under(branch[3], t, 2500.56, 2505.22, Y)
  under(branch[2], t, 2501.28, 2505.55, Y)
  mark(2, 2520.57, 4.72)
  route(1, 2522.23, 4.51)
  route(3, 2533.41, 2.32)
  route(2, 2534.18, 2.43)
  route(1, 2535.28, 2.27)
  route(0, 2536.39, 2.22)
}
function draw(t) {
  if (t < 2250) firstLayer(t)
  if (t >= 2244) horizontal(t)
}
module.exports = { init, draw }
