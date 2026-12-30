// Spring 2026 L02 • 2537.417–3138.683 s. The gradient is the one on the
// lecturer's slide. The missing (t) in h is added only as he corrects it.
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
  mix,
  E,
  win,
  pulse,
  arc,
  prep,
  scope,
  stroke,
  disk,
  line,
  ring,
  node,
  curve,
  tip,
  brace,
  write,
  label,
  box,
  arrow
} = require('../../core/stage.cjs')
const { createCanvas, Path2D } = require('@napi-rs/canvas')
const { layout } = require('../../core/base.cjs'),
  { schedule, drawWrite } = require('../../core/write.cjs')
const { PI, cos, sin, min, max, abs } = Math
const tan = '#FFAD42',
  cream = '#FFF1CF',
  red = '#FF626C',
  gray = '#AFC6D8'
const clamp = p => min(1, max(0, p))
const M = {}
function gradient(name, j, corrected = false) {
  const sub = j ? '_{\\class{j}{j}}' : '',
    fix = corrected ? '^{\\class{fix}{(t)}}' : ''
  const tokens = [
    ['after', '\\theta' + sub + '^{(t+1)}', G],
    ['eq', '=', W],
    ['now', '\\theta' + sub + '^{(t)}', C],
    ['minus', '-', W],
    ['alpha', '\\alpha', Y],
    ['sum', '\\sum_{i=1}^{n}', Y],
    ['left', '\\big(', W],
    ['model', 'h_{\\theta' + fix + '}', C],
    ['input', '(x^{(i)})', C],
    ['sub', '-', W],
    ['y', 'y^{(i)}', G],
    ['right', '\\big)', W],
    ['tail', 'x' + sub + '^{(i)}', C]
  ]
  const plan = layout(tokens.map(([part, s]) => '\\class{' + part + '}{' + s + '}').join(''))
  let out = {}
  for (let [key, _, col] of [...tokens, ['j', 'j', P], ['fix', '(t)', P]]) {
    const paths = plan.glyphs.filter(g => g.part === key)
    if (!paths.length) continue
    const chunks = key === 'j' ? paths.map(p => [p]) : [paths]
    for (let i = 0; i < chunks.length; i++) {
      let x0 = 1e5,
        y0 = 1e5,
        x1 = -1e5,
        y1 = -1e5
      for (const g of chunks[i]) {
        let [l, b, r, u] = g.path.computeTightBounds()
        x0 = min(x0, g.X + g.S * l)
        x1 = max(x1, g.X + g.S * r)
        y0 = min(y0, g.Y + g.T * u)
        y1 = max(y1, g.Y + g.T * b)
      }
      out[key + (key === 'j' ? i : '')] = {
        shapes: schedule(chunks[i]),
        col,
        scale: plan.scale,
        ox: ((x0 + x1) * plan.scale) / 2,
        oy: ((y0 + y1) * plan.scale) / 2,
        w: (x1 - x0) * plan.scale,
        h: (y1 - y0) * plan.scale
      }
    }
  }
  if ((j && !out.j2) || (corrected && !out.fix)) throw Error('formula groups')
  M[name] = out
}
async function init() {
  gradient('component', true)
  gradient('vector', false)
  gradient('corrected', false, true)
  for (let [k, s, col] of [
    ['n', 'n', Y],
    ['decimal', '10', Y],
    ['j', 'j=0,\\ldots,d', P],
    ['tenP', '10\\%', Y],
    ['ninety', '90\\%', C],
    ['one', '1', Y],
    ['ten', '10', Y],
    ['twelve', '12', Y],
    ['year', '1950\\mathrm{s}', Y],
    ['theta', '\\theta^{(t)}', C],
    ['first', '\\theta^{(t+1)}', G],
    ['all', 'i=1,\\ldots,n', Y],
    ['1', '1', K],
    ['2', '2', K],
    ['3', '3', K],
    ['4', '4', K],
    ['5', '5', K],
    ['6', '6', K],
    ['7', '7', K],
    ['8', '8', K],
    ['9', '9', K],
    ['10', '10', K]
  ])
    await prep('e2' + k, s, col)
  buildFaces()
}
function put(key, x, y, z, t, a, d = 1, alpha = 1) {
  write('e2' + key, x, y, z, t, a, a + d, alpha)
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
function pen(x, y, w, h, col, p, a = 1, n = 0) {
  if (p <= 0.001) return
  c.beginPath()
  if (n) inkLoop(x, y, w, h, -1.7, -1.7 + 6.47 * p, n, -2)
  else c.ellipse(x, y, w, h, -0.09, -1.7, -1.7 + 6.47 * p)
  stroke(col, 4.4, a)
}
function mark(x, y, w, col, t, a, b) {
  curve(
    [
      [x - w / 2, y],
      [x - w * 0.18, y - 4],
      [x + w * 0.23, y - 3],
      [x + w / 2, y + 2]
    ],
    col,
    4.4,
    win(t, a, b, 0.38),
    E(t, a, a + 0.6)
  )
}
function pointer(x, y, u, v, col, t, a, b, d = 0.8) {
  const k = E(t, a, a + d)
  if (k) arrow(x, y, mix(x, u, k), mix(y, v, k), col, 4.4, win(t, a, b, 0.45), min(16, k * 28))
}
function eq(t, from, to, u, x, y, z, alpha, opts = {}) {
  let where = {}
  scope(alpha, () => {
    for (let [key, g] of Object.entries(M[from])) {
      let dst = M[to][key] || g
      const a = (opts.start || 2500) + (opts.lag || 0) * Object.keys(where).length
      const opacity = key[0] === 'j' && from !== to ? 1 - u : 1
      const X = x + z * mix(g.ox, dst.ox, u),
        Y0 = y + z * mix(g.oy, dst.oy, u)
      where[key] = { x: X, y: Y0, w: g.w * z, h: g.h * z }
      const q = clamp((t - a) / (opts.duration || 1.22))
      if (q > 0) drawWrite(c, g, X, Y0, z, q, opacity)
    }
    if (to === 'corrected' && from !== to) {
      let fix = M.corrected.fix
      drawWrite(c, fix, x + z * fix.ox, y + z * fix.oy, z, E(t, 2805.14, 2806.51), 1)
    }
  })
  return where
}
function circleTerm(o, p, a, col = P, w = 12, h = 12, n = 0) {
  if (!o) return
  if (o.italic) {
    if (!p || !a) return
    c.save()
    c.translate(o.x, o.y)
    c.transform(1, 0, -0.34, 1, 0, 0)
    pen(0, 0, o.w * 0.5 + w, o.h * 0.5 + h, col, p, a, 2.65)
    c.restore()
    return
  }
  pen(o.x, o.y, o.w * 0.5 + w, o.h * 0.5 + h, col, p, a, n)
}
function edge(start, end, t, a, b, col, dy = 0) {
  let p = E(t, a, a + 0.98)
  if (!p) return
  let q = [start, [start[0], start[1] + dy], [end[0], end[1] - dy], end]
  let alpha = win(t, a, b, 0.72)
  curve(q, col, 4, alpha, p)
  if (p > 0.12) tip(q, col, 14, alpha, p)
}
function many(t) {
  // The growing field signifies n and not a measured sample count.
  let a = win(t, 2539.55, 2588.96, 1.67),
    left = E(t, 2550.85, 2554.46),
    wide = E(t, 2557.42, 2561.74)
  scope(a, () => {
    const focus = win(t, 2563.58, 2573.28, 0.93)
    for (let j = 0; j < 9; j++)
      for (let i = 0; i < 29; i++) {
        const p = E(t, 2540.63 + i * 0.18 + j * 0.066, 2541.91 + i * 0.18 + j * 0.066)
        const x = mix(319 + 45.8 * i, 130 + 23.5 * i, left),
          y = 508 + 31 * j
        if (p > 0) disk(x, y, p * (9 - 2 * left), [C, B, G][(i + 2 * j) % 3])
      }
    let mid = mix(959, 458, left)
    brace(mid, 467, 1315 - 638 * left, -36, Y, E(t, 2541.27, 2543))
    put('n', mid, 386, 69, t, 2541.41, 1.17)
    const width = E(t, 2551, 2553.54)
    if (width > 0) {
      let layers = [4, 5, 4, 3],
        vx = j => 1110 + j * 163,
        vy = (j, i) => 617 + (i - (layers[j] - 1) / 2) * 67
      scope(width * (1 - (t < 2572 ? focus : E(focus, 0.04, 0.58))), () => {
        pointer(859, 617, 1005, 617, W, t, 2552, 2589.1)
        for (let j = 0; j < 3; j++)
          for (let i = 0; i < layers[j]; i++)
            for (let k = 0; k < layers[j + 1]; k++) {
              let shine = pulse(t, 2553.35 + j * 0.7, 1.71) + pulse(t, 2572.37 + j * 0.69, 1.7)
              line(
                vx(j),
                vy(j, i),
                vx(j + 1),
                vy(j + 1, k),
                shine > 0.17 ? Y : C,
                2.4 + shine * 1.8,
                0.61 + shine * 0.36
              )
            }
        for (let j = 0; j < 4; j++)
          for (let i = 0; i < layers[j]; i++) node(vx(j), vy(j, i), 14 + wide * 7, [Y, C, L, G][j], 1)
        for (let j = 1; j <= 2; j++)
          for (let d of [-1, 1]) {
            const v = 617 + d * (layers[j] + 1) * 33.5 * wide
            for (let k = 0; k < layers[j - 1]; k++)
              line(vx(j - 1), vy(j - 1, k), vx(j), v, C, 2.7, 0.61 * wide)
            for (let k = 0; k < layers[j + 1]; k++)
              line(vx(j + 1), vy(j + 1, k), vx(j), v, C, 2.7, 0.61 * wide)
            if (wide) node(vx(j), v, 21, [Y, C, L, G][j], wide)
          }
      })
    }
    scope(focus, () => {
      let x = 1345
      for (let i = 0; i < 10; i++) {
        let p = E(t, 2564.3 + i * 0.36, 2565.15 + i * 0.36)
        line(x - 290 + 64 * i, 540, x - 290 + 64 * i, 540 + 85 * p, i === 9 ? Y : C, 6, p)
      }
      // Keep the ten marks during the handoff, releasing the caption first.
      scope(E(focus, 0.44, 0.91), () => {
        brace(x, 662, 624, 39, Y, E(t, 2567.66, 2568.62))
        put('decimal', x - 200, 777, 64, t, 2567.66, 0.87)
        label('significant digits', x + 62, 777, 49, W, E(t, 2568.03, 2569.04))
      })
    })
  })
}
function update(t) {
  const first = E(t, 2538, 2541.24) - E(t, 2586.1, 2590.16) + E(t, 2604.5, 2607.2)
  let q = eq(
    t,
    'component',
    'component',
    0,
    960,
    436 - 223 * first,
    84 - 8 * first,
    1 - E(t, 2618.28, 2621.09)
  )
  if (t < 2589) many(t)
  if (t < 2589) return
  for (let key of ['j0', 'j1', 'j2']) {
    const sub = q[key]
    if (!sub) continue
    // Match the slope of the italic j at the far right, away from x.
    const which = key === 'j2' ? { ...sub, italic: true, x: sub.x + 1 } : sub
    circleTerm(which, E(t, 2593.25, 2594.03), win(t, 2593, 2595.73, 0.63), P, 10, 9)
    circleTerm(which, E(t, 2612.67, 2613.57), win(t, 2612.66, 2616.97, 0.67), P, 10, 9)
  }
  if (q.tail)
    circleTerm(
      { ...q.tail, y: q.tail.y + 15 },
      E(t, 2595.63, 2596.47),
      win(t, 2595.53, 2599.78, 0.64),
      P,
      9,
      31,
      3.7
    )
  if (q.left)
    brace((q.left.x + q.right.x) / 2, 559, q.right.x - q.left.x + 38, 45, G, win(t, 2599.32, 2602.21, 0.65))
  circleTerm(q.sum, E(t, 2601.43, 2602.31), win(t, 2601.43, 2603.47), P, 12, 18, 4)
  if (q.after)
    circleTerm(
      { ...q.after, y: q.after.y + 14 },
      E(t, 2602.89, 2603.88),
      win(t, 2602.89, 2605.27),
      P,
      13,
      32,
      3.32
    )
  if (t < 2605) return
  // Move a second copy down. Removing just the pink subscripts yields
  // the vector line; the component-wise version stays above for comparison.
  const trace = E(t, 2605.81, 2608.67),
    up = E(t, 2618.43, 2621.76),
    large = E(t, 2785.85, 2789.64)
  let y =
      mix(213, 646, trace) -
      up * 452 +
      large * 76 +
      163 * win(t, 2787.35, 2801.28, 2.43) -
      63 * E(t, 2817.38, 2822.23),
    z = 76 + large * 7
  let from = t < 2616 ? 'component' : 'vector',
    to = t < 2616 ? 'vector' : t < 2798 ? 'vector' : 'corrected'
  let erase = t < 2616 ? E(t, 2608.31, 2609.39) : E(t, 2803.49, 2805.16)
  let visible = E(t, 2607.04, 2607.96)
  let v = eq(t, from, to, erase, 960, y, z, visible)
  if (t < 2619) {
    put('j', 960, 428, 54, t, 2607.43, 1.26, 1 - E(t, 2616.27, 2618.55))
    circleTerm(v.tail, E(t, 2608.82, 2609.98), win(t, 2608.71, 2615.56), P, 9, 15, 3.5)
  }
  let s = v.sum
  if (s) {
    circleTerm(s, E(t, 2622.12, 2623.32), win(t, 2621.94, 2629.2), P, 12, 19, 4)
    circleTerm(s, E(t, 2692.84, 2694.04), win(t, 2692.78, 2698.53), P, 12, 24, 4)
  }
  if (t >= 2788 && t < 2817) {
    const cur = v.now,
      h = v.model
    circleTerm(h, E(t, 2799.48, 2800.87), win(t, 2799.45, 2803.42), P, 8, 16, 3.5)
    put('theta', 784, 612, 101, t, 2800.45, 1.88, win(t, 2800.31, 2816.91))
    if (t > 2806) {
      let p = E(t, 2806.01, 2808.65)
      let route = [
        [cur.x, cur.y + cur.h * 0.5 + 14],
        [cur.x, 514],
        [h.x, 497],
        [h.x + 13, h.y + h.h * 0.5 + 14]
      ]
      curve(route, C, 4, win(t, 2806, 2815.1), p)
      if (p > 0.1) tip(route, C, 13, win(t, 2806, 2815.1), p)
    }
  }
}

// Shared cat and dog silhouettes from the adjacent L02 act, kept local
// so either act can be previewed without initializing its neighbor.
function path(d, col, width = 0) {
  const p = new Path2D(d)
  if (width) {
    c.lineWidth = width
    c.strokeStyle = col
    c.stroke(p)
  } else {
    c.fillStyle = col
    c.fill(p)
  }
}
function at(x, y, s, fn, r = 0, alpha = 1) {
  if (s < 0.0005) return
  scope(alpha, () => {
    c.translate(x, y)
    c.rotate(r)
    c.scale(s, s)
    fn()
  })
}
function ellipse(x, y, u, v, col, r = 0) {
  c.beginPath()
  c.ellipse(x, y, u, v, r, 0, 2 * PI)
  c.fillStyle = col
  c.fill()
}
function poly(col, ...a) {
  c.beginPath()
  for (let i = 0; i < a.length; i += 2) c.lineTo(a[i], a[i + 1])
  c.closePath()
  c.fillStyle = col
  c.fill()
}
const faces = []
function animal(x, y, s, t, type = 0, a = 1) {
  const dog = type === 1 || type === 3,
    near = type === 3
  const fur = type === 2 ? '#96BDD9' : type === 1 ? '#DB8640' : tan
  const deep = type === 2 ? '#354D73' : type === 1 ? '#7C4126' : '#CA581C'
  const q = 5 * sin(0.77 * t) * (dog ? -1 : 1),
    blink = 1 - 0.96 * pulse((t + (dog ? 1 : 0)) % 4.74, 1.4, 0.23)
  at(
    x,
    y,
    s,
    () => {
      for (let k of [-1, 1]) {
        if (dog && !near) ellipse(96 * k, -12, 52, 112, deep, -0.32 * k + 0.06 * sin(t * 4))
        else {
          const tip = near ? 120 : 108 + 7 * pulse(t % 4, 0, 0.61)
          poly(near ? deep : fur, k * 101, -12, k * tip, -133, k * 15, -68)
          poly(near ? fur : P, k * 86, -48, k * (tip - 14), -108, k * 45, -66)
        }
      }
      ellipse(0, 0, 111, 96, fur)
      if (!dog)
        for (let j of [-1, 0, 1]) poly(deep, j * 26 - 10, -87, j * 26 + 10, -87, j * 25, -45 + 7 * (j === 0))
      if (dog && !near) ellipse(-43, -19, 47, 55, cream)
      if (near) path('M-91 -25 Q-46 -40 0 4 Q46 -40 91 -25 Q93 45 0 84 Q-93 45 -91 -25', cream)
      for (let j of [-1, 1]) {
        ellipse(j * 44, -12, 24, 31 * blink, W)
        ellipse(j * 42 + q, -12, 15, 23 * blink, K)
        if (blink > 0.5) disk(j * 42 + q + 5, -20, 5, W)
      }
      if (dog) ellipse(0, 64, 18, 24 + 5 * sin(t * 6), P)
      for (let j of [-1, 1]) ellipse(j * 21, 41, 33, 27, cream)
      if (!dog)
        for (let j of [-1, 1])
          for (let k of [-1, 0, 1]) line(j * 62, 42 + 9 * k, j * 157, 42 + k * 27, cream, 4)
      ellipse(0, 27, 17, 11, dog ? K : '#AC3F54')
    },
    0.064 * sin(t * 0.91 + (dog ? 3 : 0)),
    a
  )
}
function buildFaces() {
  // Capture only this act's own vector drawings on the clean setup canvas.
  for (let k = 0; k < 4; k++) {
    c.clearRect(0, 0, 368, 342)
    animal(184, 171, 1, 0, k)
    const img = createCanvas(368, 342)
    img.getContext('2d').putImageData(c.getImageData(0, 0, 368, 342), 0, 0)
    faces[k] = img
  }
  c.clearRect(0, 0, 368, 342)
}
function face(x, y, s, k = 0, angle = 0, a = 1) {
  at(x, y, s, () => c.drawImage(faces[k], -184, -171), angle, a)
}
const species = [0, 1, 2, 1, 0, 3, 1, 2, 0, 1, 2, 3, 0, 1, 3, 2, 0, 1, 1, 2]
const group = [7, 2, 15, 18, 4]
const randomOrder = [9, 3, 16, 10, 6, 13, 17, 1, 8, 0, 11, 14, 2, 19, 15, 5, 4, 12, 7, 18]
const grouped = [0, 2, 4, 7, 8, 10, 12, 15, 16, 19, 1, 3, 5, 6, 9, 11, 13, 14, 17, 18]
const fromGrid = i => [238 + (i % 10) * 160, 487 + Math.floor(i / 10) * 174]
function feed(t) {
  if (t < 2618 || t > 2666) return
  const show = win(t, 2619.72, 2665.63, 1.25)
  scope(show, () => {
    let fold = E(t, 2636.8, 2640.3),
      width = 1310 - fold * 590,
      x = 960 - 394 * fold
    const dots = 46
    for (let i = 0; i < dots; i++) {
      let u = x - width / 2 + (width * (i % 23)) / 22,
        v = 508 + Math.floor(i / 23) * 47
      let a = E(t, 2619.75 + i * 0.088, 2620.61 + i * 0.088)
      let pick = pulse(t, 2622.5 + i * 0.16, 2.72) + pulse(t, 2635.4 + i * 0.097, 2.61)
      disk(u, v, 14 + 4 * pick, pick > 0.3 ? Y : [B, C, G][i % 3], a)
    }
    brace(x, 607, width + 30, 40, Y, E(t, 2622.91, 2624.22))
    put('all', x, 732, 63, t, 2623.36, 1.74)
    scope(fold, () => {
      label('Stochastic gradient descent', 1375, 433, 47, G, E(t, 2640.17, 2642.92))
      label('Incremental gradient', 1375, 530, 44, W, win(t, 2643.19, 2654.91, 1.52))
      label('Robbins & Munro', 1375, 644, 44, C, win(t, 2646.41, 2654.91, 1.33))
      put('year', 1375, 753, 54, t, 2645.65, 1.52, 1 - E(t, 2653.37, 2654.92))
      label('PyTorch', 1375, 654, 61, Y, E(t, 2656.68, 2658.22))
    })
  })
}
function mini(t) {
  if (t < 2664.63 || t > 2788.15) return
  let lift = win(t, 2664.78, 2788.11, 1.72)
  scope(lift, () => {
    let choose = win(t, 2667.95, 2709.87, 2.25),
      pets = E(t, 2672.58, 2675.84)
    let random = win(t, 2711.41, 2727.38, 2.47),
      pre = E(t, 2713.24, 2716.67)
    let ordered = E(t, 2740.51, 2744.89),
      send = E(t, 2748.36, 2750.51)
    let pop = E(t, 2768.94, 2771.97),
      paired = E(t, 2776.35, 2779.31)
    for (let i = 0; i < 20; i++) {
      const a = group.indexOf(i),
        row = Math.floor(i / 10),
        j = grouped.indexOf(i)
      let [x, y] = fromGrid(i)
      y -= 120 * choose
      if (a >= 0) {
        const pick = arc([x, y], [496 + a * 232, 677], choose, -11, a < 2 ? -28 : 28)
        x = pick[0]
        y = pick[1]
      }
      const idx = randomOrder.indexOf(i)
      let st = E(t, 2713.04 + (i % 5) * 0.124, 2715.06 + (i % 5) * 0.124)
      if (st > 0) {
        const dst = fromGrid(idx)
        ;[x, y] = arc([x, y], dst, st, (i % 2 ? -1 : 1) * (45 + 17 * (i % 4)))
      }
      if (ordered > 0) {
        const e = species[i] % 2 ? E(t, 2743.81, 2746.61) : ordered
        const dst = fromGrid(j)
        ;[x, y] = arc([x, y], dst, e, (i % 2 ? -1 : 1) * (38 + 13 * (i % 4)))
        if (send > 0) {
          const dx = 211 + (j % 5) * 143 + 855 * Math.floor((j % 10) / 5),
            dy = 468 + Math.floor(j / 10) * 194
          ;[x, y] = arc([x, y], [dx, dy], send)
        }
      }
      let scale = 0.416 + max(0, a >= 0 ? choose * 0.125 : -0.09 * choose)
      if (a < 0) scale -= 0.114 * choose
      if (pop) {
        const dst = fromGrid(idx)
        ;[x, y] = arc([x, y], dst, pop, j % 2 ? 38 : -38)
        const xt = paired * (368 + 104 * (idx % 10) - dst[0])
        x += xt
        y += paired * (-72 + Math.floor(idx / 10) * -45)
        scale -= 0.118 * paired
      }
      const emphasis = win(t, 2691.04, 2699.29, 0.72)
      if (emphasis && a >= 0) scale += pulse(t, 2691.58 + 0.41 * a, 2.21) * 0.1
      const from = E(t, 2664.86 + (i % 10) * 0.078, 2666.12 + (i % 10) * 0.078)
      if (!from) continue
      disk(x, y, 22 * (1 - pets), [B, C, L, G][i % 4], from * (1 - pets))
      if (pets > 0) face(x, y, scale, species[i], 0.054 * sin(i * 1.51), pets * from)
    }
    let braceAlpha = win(t, 2669.86, 2709.4, 1.04)
    brace(960, 777, 1080, 31, Y, braceAlpha)
    label('Minibatch', 960, 853, 45, Y, braceAlpha)
    if (t > 2708 && t < 2738) {
      let r = win(t, 2709.92, 2713.36, 0.83) + win(t, 2731.2, 2735.4, 0.78)
      for (let k of [1, 6, 9, 12, 14]) ring(...fromGrid(k), 75, Y, 4, r)
      let x = 237,
        scan = E(t, 2715.18, 2725.78)
      for (let i = 0; i < 4; i++) {
        let pos = E(scan, 0.25 * i, 0.25 * (i + 1)),
          y = 563 + Math.floor(i / 2) * 174
        if (!pos) continue
        let v = x + 800 * (i % 2) - 68
        line(v, y, v + 775 * pos, y, G, 5, 1 - E(t, 2727.45, 2729.44))
      }
      label('Random shuffle', 960, 821, 48, G, win(t, 2713.09, 2729.9, 1.01))
    }
    if (t > 2746 && t < 2772) {
      const intact = win(t, 2747.89, 2770.31, 0.98)
      for (let i = 0; i < 4; i++) {
        let x = 498 + 855 * (i % 2),
          y = 534 + 194 * Math.floor(i / 2)
        brace(x, y, 668, 32, i < 2 ? Y : C, intact)
      }
      const dogs = E(t, 2765.51, 2767.84)
      const initial = win(t, 2753.3, 2770.52, 1.62)
      // A class label, not a confidence score. Only the active group is
      // indicated. "Stuck predicting cats" is the student's actual answer.
      const r = win(t, 2753.53, 2765.92, 1.15)

      label('Cats', 960, 814, 58, Y, r)
      label('Dogs', 960, 814, 58, C, win(t, 2765.76, 2770.54))
      let v = 349 + 235 * dogs
      line(188, v, 1667, v, dogs > 0.5 ? C : Y, 5, initial)
    }
    if (paired > 0) {
      label('Training set', 1563, 467, 46, C, E(paired, 0.71, 0.99))
      label('Minibatch', 1563, 748, 46, Y, E(t, 2780, 2781.82))
      let a = E(t, 2779.61, 2783.8)
      for (let [j, i] of group.entries()) {
        const idx = randomOrder.indexOf(i)
        const [x, y] = arc(
          [368 + 104 * (idx % 10), 415 + Math.floor(idx / 10) * 129],
          [478 + j * 182, 743],
          a
        )
        face(x, y, 0.335, species[i], 0, a)
      }
    }
  })
}
// Same identities in both sets. The upper row allows an observation to be
// selected again, the lower one is reordered once, then visited in order.
function replacement(t) {
  if (t < 2817 || t > 2890) return
  scope(win(t, 2818.12, 2888.59, 1.36), () => {
    const shuffle = E(t, 2821.16, 2823.71)
    const visit = E(t, 2849.66, 2855.16),
      step = E(t, 2881.33, 2884.57)
    const reorder = [3, 9, 0, 6, 4, 2, 8, 1, 7, 5]
    const rhythm = E(t, 2857.39, 2866)
    const slots = [0, 5, 2, 0, 6, 9, 2, 6, 2, 1]
    for (let i = 0; i < 10; i++) {
      const x = 594 + i * 125,
        lead = E(t, 2818.99 + 0.041 * i, 2820.02 + 0.041 * i)
      if (!lead) continue
      const p = E(t, 2821.21 + 0.048 * i, 2823.54 + 0.047 * i)
      const [u, v] = arc([x, 678], [594 + 125 * reorder[i], 678], p, i % 2 ? 77 : -77)
      const revisit = E(t, 2845.32 + 0.08 * i, 2848.64 + 0.08 * i)
      let [bx, by] = arc([u, v], [594 + 125 * ((reorder[i] + 3) % 10), 678], revisit, i % 2 ? 73 : -73)
      ;[bx, by] = arc([bx, by], [594 + 125 * ((i + 7) % 10), 678], step, i % 2 ? 80 : -80)
      face(bx, by, 0.325, species[i], 0, lead)
      const top = win(t, 2827.94, 2888.48, 0.87)
      face(x, 436, 0.325, species[i], 0, top)
      for (let j = 0; j < slots.length; j++)
        if (slots[j] === i) {
          const q =
            pulse(t, 2829.18 + j * 0.46, 0.89) +
            pulse(t, 2836.25 + j * 0.49, 0.87) +
            pulse(t, 2857.71 + j * 0.72, 0.95)
          if (q) ring(x, 435, 56, Y, 4, q)
        }
      const pos = (reorder[i] + 3) % 10,
        tick = E(t, 2850.13 + pos * 0.53, 2850.6 + pos * 0.53)
      line(bx - 42, by + 63, bx + 42, by + 63, G, 4, tick * (1 - E(t, 2859, 2865)))
      if (t > 2884.67)
        line(
          bx - 42,
          by + 63,
          bx + 42,
          by + 63,
          G,
          4,
          E(t, 2884.67 + 0.144 * ((i + 7) % 10), 2884.92 + 0.144 * ((i + 7) % 10))
        )
    }
    label('With replacement', 287, 435, 43, Y, E(t, 2828.58, 2830.5))
    label('Without replacement', 287, 677, 43, G, E(t, 2830.02, 2832.63))
    label('PyTorch', 1118, 830, 47, C, win(t, 2851.61, 2858.25, 1.21))
    label('Random reshuffle', 1118, 830, 47, G, E(t, 2880.91, 2882.07))
  })
}
function voucher(x, y, j, s, t, start, blank = false) {
  // Self-drawn die-cut coupons. Ten labels are indices, not observations.
  const a = E(t, start, start + 0.62)
  if (!a) return
  scope(a, () => {
    const tone = j === 9 ? Y : [C, G, B, C, G][j % 5]
    const w = 120 * s,
      h = 166 * s
    if (!blank) {
      box(x - w * 0.5, y - h * 0.5, w, h, tone, 1, 11 * s)
      for (let i = -3; i <= 3; i++) {
        disk(x + 15 * i * s, y - h * 0.5, 4 * s, K)
        disk(x + 15 * i * s, y + h * 0.5, 4 * s, K)
      }
      for (let k of [-1, 1]) disk(x + (k * w) / 2, y + 34 * s, 11 * s, K)
      scope(1, () => {
        c.setLineDash([4 * s, 5 * s])
        line(x - w * 0.33, y + 34 * s, x + w * 0.33, y + 34 * s, K, 2.5 * s)
      })
      for (let i = 0; i < 16; i++) {
        const width = [2, 4, 2, 1, 2, 1, 3][(j * 2 + i) % 7]
        line(x + (-37.5 + 5 * i) * s, y + 48 * s, x + (-37.5 + 5 * i) * s, y + 65 * s, K, width * s)
      }
      put('' + (j + 1), x, y - 18 * s, 57 * s, t, start + 0.09, 0.71)
    } else {
      c.setLineDash([11, 10])
      c.beginPath()
      c.roundRect(x - w / 2, y - h / 2, w, h, 10 * s)
      stroke(tone, 4)
    }
  })
}
function coupon(t) {
  const q = E(t, 2911.61, 2915.4)
  const size = 1 - 0.17 * q
  if (t < 2938.5)
    for (let i = 0; i < 10; i++) {
      const a = 2888.36 + i * 0.189
      voucher(247 + i * 158.5, 391 - 145 * q, i, size, t, a)
    }
  label('Coupon collector', 960, 645, 59, C, win(t, 2890.75, 2912.91, 1.34))

  if (t < 2914) return
  const x = i => 247 + i * 158.5
  const arrive = E(t, 2915.1, 2917.38)
  for (let i = 0; i < 10; i++) voucher(x(i), 688, i, 0.83, t, 2915 + i * 0.092, true)
  // Collection state as the lecturer approaches the last coupon. No
  // simulated waiting time, count of trials or expected value is invented.
  for (let i = 0; i < 9; i++) {
    let a = 2916.97 + i * 0.495,
      r = E(t, a, a + 1.38)
    if (!r) continue
    const [u, v] = arc([x(i), 246], [x(i), 688], r, -25, 36)
    scope(E(r, 0.175, 0.325), () => voucher(u, v, i, 0.83, t, a - 0.04))
  }
  if (t > 2922.41) {
    const last = x(9)
    pointer(last, 403, last, 579, Y, t, 2923.17, 2938.33, 1.79)
    brace(881, 352, 1396, 42, C, E(t, 2926.73, 2928.35))
    put('ninety', 881, 476, 66, t, 2930.95, 1.43)
    put('tenP', 1515, 480, 64, t, 2932.85, 1.34)
    if (t < 2934.5)
      for (let j = 0; j < 4; j++) {
        const i = [1, 5, 2, 7][j],
          a = 2927.26 + 1.27 * j,
          p = E(t, a, a + 1.13)
        if (!p || p === 1) continue
        const [u, v] = arc([x(i), 246], [x(i), 688], p, -10, 34)
        scope(win(t, a, a + 1.13, 0.36) * E(p, 0.16, 0.31) * (1 - E(p, 0.69, 0.84)), () =>
          voucher(u, v, i, 0.69, t, a - 0.88)
        )
      }
  }
}
function rarity(t) {
  const q = E(t, 2938.63, 2941.62)
  for (let i = 0; i < 10; i++) {
    const x = 247 + i * 158.5
    let y = 246 + 179 * q
    scope(1 - q, () => voucher(x, y, i, 0.83, t, 2936))
    disk(x, y, 24 * q, i === 9 ? Y : C)
  }
  if (t < 2939) return
  const rare = E(t, 2941.03, 2943.24)
  label('Rare', 1673, 287, 56, Y, rare)
  for (let i = 0; i < 9; i++) {
    let x = 247 + i * 158.5
    line(x, 458, x, 458 + 56 * E(t, 2943.95 + i * 0.19, 2944.74 + i * 0.19), C, 3, q)
    disk(x, 568, 24, C, E(t, 2944.69 + i * 0.23, 2945.47 + i * 0.23))
  }
  ring(1673, 568, 25, Y, 3.5, rare)
  label('Sample', 881, 701, 56, C, E(t, 2945.95, 2947.57))
}
// A batch consists of individual observations. Use the three actual sizes
// queried in the room, with the same animal drawings throughout.
function batches(t) {
  const appear = E(t, 2961.31, 2963.29),
    mem = E(t, 2964.01, 2965.64)
  const b = E(t, 2969.24, 2971.18),
    split = E(t, 2987.21, 2991.79)
  const a = E(t, 2970.81, 2971.51),
    k = E(t, 2971.61, 2972.33),
    l = E(t, 2972.38, 2973.07)
  const z = 0.335 - 0.085 * split
  if (t < 2993) {
    const pad = win(t, 2963.36, 2970.08, 0.69)
    box(220, 508, 1480, 7, C, pad)
    label('GPU memory', 960, 610, 53, C, pad)
    const counts = 1 - E(t, 2987.21, 2989.53)
    put('one', 568, 746, 86, t, 2970.53, 0.7, counts)
    put('ten', 960, 746, 86, t, 2971.35, 0.68, counts)
    put('twelve', 1352, 746, 86, t, 2972.12, 0.77, counts)
    const s = E(t, 2970.74, 2972.96)
    pointer(960, 554, 960, 642, Y, t, 2970.89, 2988.62)
  }
  const old = win(t, 2991.24, 3009.88, 0.93)
  // Break the row into two groups to compare the geometry of a batch.
  let separation = E(t, 2988.11, 2991.32),
    panel = E(t, 3008.06, 3011.25)
  scope(1, () => {
    for (let i = 0; i < 12; i++) {
      let start = [262 + i * 127, 402]
      let large = [1135 + (i % 6) * 108, 341 + Math.floor(i / 6) * 146]
      let [u, v] = arc(start, large, separation, i % 2 ? -25 : 25)
      let p = E(t, 2961.02 + 0.11 * i, 2961.91 + 0.11 * i)
      face(mix(u, 316 + i * 118, panel), mix(v, 434, panel), mix(z, 0.319, panel), species[i], 0, p)
      const highlight = win(t, 2970.38, 2989.27, 0.96)
      if (highlight) {
        let selected = i === 0 ? a : i < 10 ? k : l
        line(u - 41, v + 80, u + 41, v + 80, Y, 6, highlight * selected)
      }
    }
    if (separation)
      scope(1 - E(panel, 0, 0.43), () => {
        face(476, 424, 0.42, species[0], 0, separation)
        brace(1404, 574, 690, 42, Y, separation)
        brace(476, 574, 165, 42, C, separation)
        label('Small batch', 476, 703, 52, C, separation)
        label('Large batch', 1404, 703, 52, Y, separation)
        let p = E(t, 3002.96, 3005.28)
        if (p) line(646, 426, 646 + 353 * p, 426, W, 3.4, p)
      })
    if (t < 2992) {
      const p = E(t, 2961.57, 2963.84)
      if (p) brace(960, 254, 1467 * p, -38, Y, appear * (1 - separation))
      label('Batch size', 960, 144, 56, Y, appear * (1 - separation))
    }
  })
}
function panel(t) {
  // The anecdote reports a direction, not numerical loss or test scores.
  // Keep these comparisons qualitative. Both refer to *larger* batches.
  const shift = E(t, 3057.31, 3059.17),
    returnTo = E(t, 3081, 3084.28)
  const m = E(t, 3066.38, 3069.8) - returnTo + E(t, 3121.31, 3124.78)
  const adjust = E(t, 3123.7, 3125.46) - 0.63 * win(t, 3126.17, 3129.28, 1.18)
  const w = 1260 + 155 * adjust
  const entry = E(t, 3009.92, 3011.25)
  const n = E(t, 3016.48, 3021.87)
  const x = mix(mix(960, 426, n), 960, m)
  if (t >= 3011.25)
    for (let i = 0; i < 12; i++) {
      const oldx = mix(316 + 118 * i, 244 + (i % 4) * 126, n)
      const oldy = mix(434, 276 + 158 * Math.floor(i / 4), n)
      const u = 960 - w / 2 + ((i + 0.5) * w) / 12
      box(u - w / 25.3, 386, w / 12.65, 185, C, 0.21 * m)
      face(mix(oldx, u, m), mix(oldy, 481, m), 0.319 - 0.06 * m, species[i])
    }
  brace(x, 687 - 51 * m, mix(1430 - 892 * n, w, m), 45, Y, entry)
  label('Larger batches', x, 810, 52, Y, E(t, 3018.97, 3021.39) * (1 - E(m, 0.16, 0.52)))
  if (m > 0) {
    const q = E(t, 3071.17, 3072.5)
    line(960 - w / 2, 388, 960 - w / 2, 568, C, 5, m)
    line(960 + w / 2, 388, 960 + w / 2, 568, C, 5, m)
    label('GPU memory', 960, 221, 56, W, m)
    label('HBM', 960, 340, 51, C, q * m)
    label('Batch size', 960, 771, 54, Y, E(m, 0.62, 1) * E(t, 3072.36, 3073.76))
  }
  scope(1 - E(m, 0.03, 0.36), () => {
    const a = 1 - shift + returnTo
    scope(a, () => {
      const sx = 1341
      for (let [i, start, col] of [
        [0, 3024.1, P],
        [1, 3016.3, G]
      ]) {
        const v = 326 + 260 * i
        const q = E(t, start, start + 1.26)
        const retry = win(t, 3035.76, 3043.98, 1.33)
        label(i ? 'Generalization' : 'Training loss', sx, v, 56, col, q)
        let dy = 121
        if (i === 0) dy *= 1 - 2 * retry
        if (q)
          arrow(
            1609,
            v + dy * 0.48,
            1609,
            v - dy * 0.48,
            col,
            7,
            q * (0.72 + 0.28 * pulse(t, start, 2.63)),
            23
          )
      }
      let h = win(t, 3035.38, 3044.14, 1.09)
      label('Training set', 1155, 145, 43, C, h)
      label('Test set', 1610, 145, 43, G, h)
      pointer(1303, 145, 1461, 145, W, t, 3036, 3044.15, 0.9)
      // The brief aside is made by the lecturer. No attribution to an
      // outside paper or a precise numerical claim is added.
      label('Statistics', 1237, 151, 47, C, win(t, 3092.97, 3099.89, 1.61))
      label('Machine learning', 1257, 759, 46, G, win(t, 3098.68, 3111.21, 1.26))
    })
    let v = win(t, 3058.74, 3068.43, 0.72)
    label('Variance', 1258, 446, 63, W, v)
    arrow(1548, 377, 1548, 507, C, 7, E(t, 3061.41, 3062.98) * v, 24)
  })
}
function draw(t) {
  if (t < 2889.8) {
    const active = 1 - E(t, 2887.51, 2889.42)
    scope(active, () => {
      update(t)
      feed(t)
      mini(t)
      replacement(t)
    })
  }
  if (t >= 2888.32 && t < 2939.41) {
    scope(1 - E(t, 2938.5, 2939.41), () => coupon(t))
  }
  if (t >= 2938.5 && t < 2962.55) scope(1 - E(t, 2961.01, 2962.55), () => rarity(t))
  if (t >= 2961 && t < 3011.25) batches(t)
  if (t > 3008) panel(t)
}
module.exports = { init, draw }
