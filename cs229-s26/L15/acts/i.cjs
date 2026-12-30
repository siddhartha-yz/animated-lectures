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
  bezier,
  transit,
  sequence,
  follow,
  box,
  loop,
  curve,
  tip,
  model,
  fan,
  data,
  pre,
  task,
  cols,
  keys,
  links,
  grid,
  strip,
  mat,
  delims,
  duo,
  quad,
  hues,
  expert,
  vector,
  net,
  pool,
  align,
  amount
} = require('./moe.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math

const h = require('./h.cjs')
async function init() {
  await h.init()
  await load({
    trillion: [T`1\mathrm T`, C],
    active30: [T`\mathrm A30\mathrm B`, O],
    billion3: [T`3\mathrm B`, O]
  })
}
const group = [0, 1, 2, null, 'm']
const coord = [300, 615, 944, 1269, 1590]
const color = [C, Y, G, M, L]
function balance(t) {
  // One bar for each drawn expert; heights denote relative usage over tokens.
  const a = E(t, 2829.66, 2834.5)
  const b = E(t, 2830.17, 2832.44)
  const c1 = win(t, 2858.52, 2888.71, 3.49)
  const d = win(t, 2888.84, 2955.73, 4.3)
  const e = win(t, 2895.22, 2960.94, 4.06)
  const f = E(t, 2940.57, 2945.47)
  const g = E(t, 2910.37, 2914.32)
  const tail = E(t, 2964.49, 2971.8)

  const final = E(t, 2974.54, 2982.74)
  const z = E(t, 2980.17, 2986.81)
  const y = 430 + 41 * e
  const gpu = E(e, 0.46, 1)
  const old = 1 - E(t, 2829.66, 2831.26)
  if (old > 0)
    scope(old, () => {
      vector(960, 108, 374, 48, B, 1)
      put('outm', 960, 50, 56)
      bezier(944, 329, 956, 154, old, O, 17)
    })
  const inp = 1 - E(e, 0.01, 0.42)
  if (inp > 0)
    scope(inp, () => {
      vector(960, 745, 374, 48, L, 1)
      put('input', 960, 816, 65)
    })
  const output = E(t, 2972.57, 2976.88)
  if (output) {
    vector(960, 108, 374, 48, B, output)
    put('outm', 960, 50, 56, 1, -2, -1, output)
  }
  for (let j = 0; j < 5; j++) {
    const x = coord[j],
      col = color[j],
      left = j < 2
    if (j === 3) {
      put('dots', x, y, 74)
      continue
    }
    const on = left ? 1 - E(t, 2975.94, 2978.32) * (j === 1) : 1 - c1
    const chosen = j === 0 || j === 2
    const weight = chosen ? 1 : 1 - z * 0.47
    expert(t, x, y, group[j], 1.07, -2, -1, weight)
    const r = j === 2 ? 1 : E(a, 0.07 * j, 0.43 + 0.07 * j)
    const u = r * inp * on * (chosen ? 1 : 1 - final)
    const ux = 960 + (x - 960) * 0.25
    if (u) bezier(ux, 697, x, y + 98, u, j === 2 && b < 0.5 ? O : col, (j - 2) * 17, u)
    if (output && chosen) bezier(x, 329, ux, 154, output, col, 0, output)
    const high =
      j === 0 ? 1 - f : j === 1 ? 0.77 * (1 - f) + 0.14 * f : j === 2 ? f * 0.85 + 0.2 * (1 - f) : f
    const height = mix(166 + 124 * c1, 35 + 223 * high, d) * a * (1 - tail) * on
    if (height > 0) {
      for (let i = 0; i < 15; i++) {
        const drawn = min(1, max(0, height / 19 - i))
        if (drawn === 0) continue
        box(x - 84, 331 - 19 * i - 15 * drawn, 168, 15 * drawn, col, 0.87)
      }
    }
    if (c1 && !left)
      scope(c1, () => {
        for (let k = 0; k < 3; k++) vector(x, 584 + k * 23, 153, 17, col, win(t, 2865.52, 2884.94, 2.48), 6)
      })
    if (gpu) {
      // As traffic shifts, the attached capacity switches sides.
      const right = j >= 2
      const extra = right ? f : 1 - f
      const add = extra * g
      const w = 207
      if (gpu)
        scope(gpu, () => {
          for (let k = 0; k < 2; k++) {
            const p = k === 0 ? 1 : add
            if (!p) continue
            const q = x - 54 * add + 108 * k
            const busy = 0.24 + 0.74 * high
            quad(q, 685, 87, 116, p, col)
            for (let row = 0; row < 5; row++) {
              const f = E(busy, row * 0.19, 0.05 + row * 0.19)
              box(q - 32, 725 - 20 * row, 64, 12, col, p * (0.17 + 0.82 * f))
            }
          }
        })
    }
  }
  if (c1) note('Memory', 1268, 728, 54, M, t, 2866.34, 2869.17, c1)
  if (gpu) note('GPUs', 960, 821, 57, W, t, 2899.94, 2901.48, gpu)
  const reg = win(t, 2845.58, 2855.74, 1.34) + win(t, 2882.21, 2888.44, 1.46)
  if (reg) line(184, 145, 184 + 1536 * reg, 145, G, 3.6, reg)
  const america = win(t, 2926.87, 2937.88, 1.81)
  const china = win(t, 2942.76, 2951.63, 2.02)
  note('U.S. daytime', 1360, 119, 53, W, t, 2927.3, 2929.66, america)
  note('China daytime', 449, 119, 53, W, t, 2942.92, 2944.46, china)
  if (t > 2956.11 && t < 2972.19) {
    put('qmark', 1399, 711, 74, t, 2960.54, 2962.68, win(t, 2959.12, 2970.65, 1.9))
  }
}
function blocks(t) {
  const u = E(t, 2991.07, 2993.5),
    v = E(t, 2995.47, 2997.66)
  const m = win(t, 3008.23, 3019.43, 2.93)
  const w = E(t, 3024.56, 3029.26)

  const scale = E(t, 3028.69, 3033.42)

  const swap = E(t, 3006.31, 3010.12)
  const gain = E(t, 3061.48, 3065.47)
  const fade = E(t, 3024.31, 3028.16)
  const key = sequence(
    'names dash active',
    960 - 464 * fade,
    166 - 61 * fade,
    113 - 40 * fade,
    t,
    [[2990.67, 2992.33], 2992.08, [2992.42, 2993.87]],
    1 - fade
  )
  under(key[0], t, 2994.01, 2996.38, C)
  under(key[2], t, 2996.54, 2999.08, O)

  put('trillion', 960 - 121 * gain, 103, 103, t, 3029.27, 3031.27)
  put('dash', 952, 103, 103, t, 3063.84, 3064.59)
  put('active30', 1137, 103, 103, t, 3064.16, 3065.92)
  const circ = win(t, 3057.3, 3062.45, 0.82)
  if (circ) loop(t, 960, 103, 109, 74, 3057.38, 3058.91, W, circ)
  // The same unit represents a billion parameters in both capacities.
  for (let i = 0; i < 1000; i++) {
    if (i >= 30 && !scale) break
    const p = i < 30 ? E(u, 0.018 * i, 0.467 + 0.018 * i) : E(scale, 0.000714 * i, 0.27 + 0.000714 * i)
    if (!p) continue
    const width = mix(42, 31, w),
      height = mix(144, 17, w)
    const x = mix(960 + (i - 14.5) * 50, 960 + ((i % 40) - 19.5) * 37, w)
    const y = mix(447, 221 + 23 * floor(i / 40), w)
    const first = i < 3 ? 1 - swap : i >= 19 && i < 22 ? swap : 0
    const hot = first * v * (1 - w) + (i < 30 ? gain : 0)

    const bright = 1 - 0.56 * v * (1 - w) - 0.56 * gain
    box(x - width * 0.5, y - height * 0.5 * p, width, height * p, C, bright + 0.25 * m)
    if (hot) box(x - width * 0.5, y - height * 0.5 * p, width, height * p, O, p * hot)
  }
  const memory = E(t, 3011.28, 3015.27) * (1 - E(t, 3023.9, 3025.5))
  if (memory) {
    line(214, 342, 214 + 1492 * memory, 342, L, 4, memory)
    note('Memory', 960, 278, 58, L, t, 3013.24, 3015.97, memory)
  }
  let r = E(t, 2997.63, 2999.46) * (1 - fade)
  if (r) {
    const q = 285 + 950 * swap
    const z = abs(1 - 2 * swap)
    line(q - 72, 571, q - 72 + 144 * r, 571, O, 4, r * z)
    note('Compute', q, 659, 58, O, t, 2999.81, 3001.72, r * z)
  }
  const sp = win(t, 3031.47, 3058.19, 2.51)
  if (sp) note('Dense', 960, 842, 50, W, t, 3031.77, 3034.09, sp)
  const labelA = win(t, 3037.59, 3054.91, 2.83)
  const val = win(t, 3044.16, 3057.39, 3.02)
  const price = win(t, 3049.49, 3057.84, 1.73)
  if (labelA) note('Latency', 483, 112, 50, W, t, 3038.59, 3041.47, labelA)
  if (val) note('Cost', 1413, 112, 50, W, t, 3045.49, 3047.56, val * (1 - E(t, 3049.29, 3050.59)))
  if (price) note('API price', 1413, 112, 50, W, t, 3050.5, 3053.33, price)
}
function draw(t) {
  const a = win(t, 2986.67, 2995.77, 3.31)
  if (t < 2992.8) scope(1 - E(t, 2990.36, 2992.8), () => align(a, -1, () => balance(t)))
  if (t > 2990.54) align(a, 1, () => blocks(t))
}
module.exports = { init, draw, blocks }
