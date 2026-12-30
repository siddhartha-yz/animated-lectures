'use strict'
// Programmatic illustrations of natural images. No ImageNet samples or
// third-party assets. Denoising is an illustration, not a trained sampler.
const { createCanvas } = require('../../core/base.cjs')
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
} = require('./process.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math
const map = new Map(),
  preview = new Map(),
  n = 256,
  noise = new Map()
const rgb = (a, b, u) => a.map((v, j) => mix(v, b[j], u))
const palettes = [
  [
    [19, 67, 140],
    [116, 201, 243],
    [255, 204, 138],
    [255, 249, 189],
    [65, 118, 171],
    [54, 80, 135],
    [26, 47, 85],
    [14, 30, 47]
  ],
  [
    [52, 42, 109],
    [233, 101, 127],
    [255, 174, 93],
    [255, 242, 192],
    [163, 87, 133],
    [81, 56, 105],
    [53, 41, 91],
    [23, 19, 61]
  ],
  [
    [39, 93, 135],
    [121, 205, 200],
    [255, 237, 173],
    [255, 251, 229],
    [71, 157, 151],
    [44, 112, 117],
    [24, 69, 92],
    [12, 34, 55]
  ],
  [
    [34, 20, 90],
    [150, 101, 191],
    [255, 184, 187],
    [245, 247, 255],
    [95, 89, 153],
    [72, 59, 132],
    [50, 48, 108],
    [15, 23, 59]
  ],
  [
    [36, 90, 176],
    [96, 188, 222],
    [219, 238, 240],
    [255, 255, 230],
    [100, 150, 191],
    [39, 110, 147],
    [23, 59, 114],
    [11, 30, 59]
  ],
  [
    [105, 62, 121],
    [255, 138, 106],
    [255, 210, 122],
    [255, 247, 199],
    [215, 109, 91],
    [139, 69, 98],
    [77, 48, 91],
    [22, 27, 60]
  ]
]
function scene(seed) {
  if (map.has(seed)) return map.get(seed)
  const rng = seeded(11860 + 525 * seed),
    p = palettes[seed % palettes.length]
  const sun = 0.25 + 0.49 * rng(),
    alt = 0.22 + 0.112 * rng(),
    base = 0.674 + 0.039 * rng()
  const heights = [],
    av = []
  for (let i = 0; i < 4; i++) {
    const o = new Float32Array(n),
      u = rng() * 0.69 + 0.15
    for (let j = 0; j < n; j++)
      o[j] =
        0.507 +
        0.073 * i -
        0.21 * max(0, 1 - abs(j / n - u) * 3.5) +
        0.045 * sin((j / n) * 14 + 4 * i + seed) +
        0.021 * cos((j / n) * 26 + 2 * seed)
    for (let freq = 4; freq < 301; freq *= 2) {
      const h = Array.from({ length: freq + 1 }, () => rng() - 0.5)
      for (let j = 0; j < n; j++) {
        const t = (j * freq) / n,
          a = floor(t)
        o[j] += (0.29 / freq ** 0.75) * mix(h[a], h[a + 1], t - a)
      }
    }
    heights.push(o)
    av.push(u)
  }
  const data = new Uint8ClampedArray(4 * n * n)
  for (let j = 0; j < n; j++) {
    const v = j / n
    for (let i = 0; i < n; i++) {
      const u = i / n,
        d = hypot(u - sun, v - alt)
      let col = v < 0.32 ? rgb(p[0], p[1], v / 0.32) : rgb(p[1], p[2], E(v, 0.31, 0.6))
      if (v < base) {
        if (d < 0.091) col = p[3]
        else if (
          v > 0.16 &&
          abs(sin(132 * v + u * 1.8) + 0.26 * cos(421 * v - 4 * u)) < 0.16 &&
          sin(6 * u + v * 44) > 0.18
        )
          col = rgb(col, p[3], 0.3)
        for (let l = 0; l < 4; l++) {
          const h = heights[l][i]
          if (v < h) continue
          const slope = h - heights[l][max(0, i - 5)]
          const f = 0.35 * max(0, 1 - abs(v - h) / 0.23)
          col = rgb(p[4 + l], p[2], 0.21 - f * 0.5)
          if (l < 2 && v < 0.433 + 0.013 * sin(69 * u) + 1.34 * max(0, slope)) col = rgb(p[3], p[2], 0.14)
          else if (slope * (sun - av[l]) < -0.001) col = rgb(p[4 + l], p[7], 0.26)
        }
      } else {
        const z = (v - base) / (1 - base)
        col = rgb(p[1], p[6], 0.16 + 0.68 * z)
        const offset = (0.14 + 0.89 * z) * (0.015 * sin(627 * v) + 0.041 * sin(411 * v))
        const m = abs(u + offset - sun)
        if (m < 0.057 * (1 - z) + 0.015 && sin(415 * v + u * 12) > 0.08) col = p[3]
        else if (sin(370 * v + 1.9 * sin(28 * u)) > 0.54) col = rgb(col, p[2], 0.22)
        if (v > 0.962 - 0.144 * abs(u - 0.48) + 0.012 * sin(28 * u + seed)) col = p[7]
      }
      const idx = (j * n + i) * 4
      for (let b = 0; b < 3; b++) data[idx + b] = col[b]
      data[idx + 3] = 255
    }
  }
  const canvas = createCanvas(n, n),
    g = canvas.getContext('2d'),
    pic = g.createImageData(n, n)
  pic.data.set(data)
  g.putImageData(pic, 0, 0)
  const a = { data, canvas }
  map.set(seed, a)
  return a
}
function cloud(seed) {
  if (noise.has(seed)) return noise.get(seed)
  const rand = seeded(300 + seed),
    a = new Float32Array(4 * n * n)
  for (let i = 0; i < a.length; i += 4) for (let k = 0; k < 3; k++) a[i + k] = gauss(rand)
  noise.set(seed, a)
  return a
}
function tile(x, y, s, clean = 1, seed = 0, A = 1, offset = 0) {
  if (s <= 1 || A < 0.002) return
  const src = scene(seed)
  let img = src.canvas
  if (clean < 0.999999) {
    const id = seed * 100 + offset
    if (!preview.has(id)) {
      const cv = createCanvas(n, n),
        g = cv.getContext('2d')
      preview.set(id, { cv, g, pic: g.createImageData(n, n), old: -2 })
    }
    const r = preview.get(id)
    if (abs(clean - r.old) > 0.000001) {
      const q = r.pic.data,
        a = src.data,
        b = cloud(id),
        gain = 67 * sqrt(max(0, 1 - clean * clean))
      for (let j = 0; j < q.length; j += 4) {
        q[j] = 128 + (a[j] - 128) * clean + b[j] * gain
        q[j + 1] = 128 + (a[j + 1] - 128) * clean + b[j + 1] * gain
        q[j + 2] = 128 + (a[j + 2] - 128) * clean + b[j + 2] * gain
        q[j + 3] = 255
      }
      r.g.putImageData(r.pic, 0, 0)
      r.old = clean
    }
    img = r.cv
  }
  scope(A, () => c.drawImage(img, x - s / 2, y - s / 2, s, s))
}
const names = ['x0', 'x1', 'dots', 'xPP', 'xP', 'xT'],
  pos = [197, 503, 804, 1103, 1412, 1720],
  signals = [1, 0.989, 0.9, 0.35, 0.17, 0]
function chain(t, opt = {}) {
  const {
    show = names.map(() => 1),
    forward = [],
    backward = [],
    s = 1,
    x = 960,
    y = 427,
    A = 1,
    top = [],
    bottom = [],
    selection = -10
  } = opt
  const u = pos.map(p => x + (p - 960) * s)
  scope(A, () => {
    for (let i = 0; i < 6; i++) {
      const p = show[i] ?? 1
      if (!p) continue
      if (i === 2) put('dots', u[i], y, 85 * s, t, -2, -1, p)
      else {
        const h = 1 + 0.1 * max(0, 1 - abs(i - selection))
        tile(u[i], y, 196 * s * h, signals[i], 0, p, i)
        put(names[i], u[i], y + 166 * s, 67 * s, p, 0, 1, p)
      }
      if (i > 0) {
        const l = u[i - 1],
          r = u[i],
          mid = (l + r) / 2,
          span = (i === 2 || i === 3 ? 62 : 83) * s
        const f = forward[i - 1] || 0,
          b = backward[i - 1] || 0
        if (f > 0) bezier(l + span, y - 128 * s, r - span, y - 128 * s, f, C, 69 * s)
        if (b > 0) bezier(r - span, y + 240 * s, l + span, y + 240 * s, b, Y, 58 * s)
        if (top[i - 1]) put(top[i - 1], mid, y - 239 * s, 46 * s, t, -2, -1, f)
        if (bottom[i - 1]) put(bottom[i - 1], mid, y + 341 * s, 46 * s, t, -2, -1, b)
      }
    }
  })
}
module.exports = { tile, chain, signals, pos, names }
// Actual same-path two-step illustration. Signal kept in floating point,
// palette clipping happens only at display time. Noise fields 1 and 2
// are independent of each other, and field 1 matches chain's first tile.
module.exports.twoSteps = function (x, y, size, b1, b2, A = 1) {
  if (size < 1 || A < 0.002) return
  const id = -1
  if (!preview.has(id)) {
    const cv = createCanvas(n, n),
      g = cv.getContext('2d')
    preview.set(id, { cv, g, pic: g.createImageData(n, n) })
  }
  const r = preview.get(id)
  if (r.a !== b1 || r.b !== b2) {
    const a = scene(0).data,
      q = r.pic.data,
      e = cloud(1),
      f = cloud(2)
    const s = sqrt((1 - b1) * (1 - b2)),
      d = 67 * sqrt(b1 * (1 - b2)),
      h = 67 * sqrt(b2)
    for (let j = 0; j < q.length; j += 4) {
      for (let k = j; k < j + 3; k++) q[k] = 128 + (a[k] - 128) * s + d * e[k] + h * f[k]
      q[j + 3] = 255
    }
    r.a = b1
    r.b = b2
    r.g.putImageData(r.pic, 0, 0)
  }
  scope(A, () => c.drawImage(r.cv, x - size / 2, y - size / 2, size, size))
}
