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
  feat,
  dot,
  objective,
  preopt,
  trained,
  probe,
  head
} = require('./readout.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math

async function init() {
  await load({
    src: [T`\phi_\theta(x)`, G, 0.085],
    vis: [T`\phi_{\hat\theta}(x)`, G, 0.085],
    pred: [T`\hat y`, G],
    arrowLong: [T`\longrightarrow`, W],
    nott: [T`\not\equiv`, M]
  })
}
const untrained = 'x to phit left x right in rm'
function adaptation(t) {
  const h = E(t, 2849.26, 2855.38),
    u = E(t, 2867.8, 2872.13)
  const y = 508 - 271 * h
  const p = eq(pre, 960, y, 79 - 18 * h)
  scope(1 - E(h, 0, 0.38), () => {
    eq(data, 960, 199, 74)
    eq('nt tiny n', 960, 740, 70)
  })
  scope(1 - u, () => {
    follow(t, [960, 342], [960, 493], 2856.18, 2860.03, Y)
    let pairs = eq(task, 960, 665, 65, t, 2859.58, 2865.76)
    under(pairs[4], t, 2863.72, 2867.11, G)
  })
  if (u) {
    note('Representation learning', 960, 665, 70, G, t, 2871.53, 2882.16)
    follow(t, [960, 367], [960, 559], 2883.86, 2888.2, Y, 0, 1 - E(t, 2898.07, 2900.51))
    under(p[2], t, 2888.44, 2891.44, Y)
    under(p[9], t, 2894.08, 2897.29, C)
  }
}
function mapping(t) {
  const q = E(t, 2897.7, 2901.46)
  if (!q) return
  const a = row('phit left x right in rm', 960, 419, 100)
  const u = E(t, 2915.6, 2919.27)
  const g = E(t, 2930.49, 2933.42)
  const b = row(untrained, 960, 419 - 209 * g, 100 - 9 * g)
  if (t < 2915.6) {
    item(a[0], t, 2901.12, 2905.4)
    render(a.slice(1, 4), t, 2905.43, 2907.91)
    render(a.slice(4), t, 2908.56, 2913.96)
  } else {
    for (let i = 0; i < 6; i++) move(a[i], b[i + 2], u)
    item(b[0], t, 2919.39, 2920.94)
    item(b[1], t, 2920.87, 2922.49)
    under(b[2], t, 2922.94, 2925.65, G)
    under(b[7], t, 2926.69, 2930.46, W)
  }
  const z = E(t, 2948.97, 2953.07)
  scope(1 - z, () => {
    follow(t, [960, 483], [960, 357], 2931.03, 2933.4, G)
    for (let [i, [a, b, w]] of [
      [2933.02, 2936.1, 'Representation'],
      [2936.4, 2938.81, 'Feature'],
      [2939.03, 2941.88, 'Embedding']
    ].entries())
      note(w, 960, 544 + 110 * i, 62, [G, W, W][i], t, a, b)
  })
}
function trainedVector(t) {
  const p = E(t, 2977.67, 2984.4)
  const old = row(untrained, 960, 210, 91),
    target = row(feat, 960, 210, 91)
  if (t >= 2953.07)
    scope(1 - E(t, 2996.72, 2999.44), () =>
      transit(old, target, p, [
        [0, 0],
        [1, 1],
        [3, 3],
        [4, 4],
        [5, 5],
        [6, 6],
        [7, 7]
      ])
    )
  scope(1 - E(t, 2993.46, 2996.03), () => {
    const a = sequence(preopt, 960, 553, 79, t, [
      [2955.23, 2958.17],
      [2962.13, 2964.91],
      [2964.13, 2967.17],
      [2966.82, 2968.42],
      2968.56,
      2969.44,
      2969.93,
      2970.07,
      2970.78,
      [2972.68, 2973.48],
      [2973.36, 2975.29]
    ])
    under(a[10], t, 2975.68, 2979.83, Y)
    if (p && p < 1)
      move(
        a[10],
        { ...target[2], x: target[2].x + 31, y: target[2].y + 34, s: 51 },
        p,
        -41,
        E(p, 0.23, 0.44) * (1 - E(p, 0.67, 0.88))
      )
  })
  under(target[4], t, 2984.36, 2988.6, C)
  under(target[2], t, 2989.32, 2992.61, G)
}
function vectorGraph(t) {
  const d = E(t, 2995.77, 2999.84),
    i = E(t, 3001.87, 3006.2)
  const u = E(t, 3030.11, 3032.92)
  const y = 445
  const z = E(t, 2992.72, 2996.82)
  scope(1 - u, () => {
    model(844, y, 0.99, d)
    put('x', 388, y, 81, t, 2996.72, 2998.73)
    follow(t, [470, y], [685, y], 2998.53, 3001.92, C)
    head(989, y, 0.99, i)

    note('Linear probing', 1346, y + 1, 50, P, t, 3007.66, 3012.16)
    note('Mechanistic interpretability', 960, 141, 59, W, t, 3014.67, 3019.05, 1 - E(t, 3026.4, 3029.59))
    const k = E(t, 3019.58, 3021.13) * (1 - E(t, 3028.84, 3030.13))
    if (k) {
      const j = E(t, 3020.7, 3026.37)
      bezier(1346, 383, 917, 278, j, P, -113, k)
    }
  })
}
function shift(t) {
  const u = E(t, 3032.48, 3036.07)
  eq('phih left x right', 850 + 110 * u, 697 - 259 * u, 75 + 36 * u, t, 3000.76, 3005.03)
}
function dotProduct(t) {
  const v = E(t, 3050.31, 3054.35),
    n = E(t, 3057.86, 3061.67),
    s = E(t, 3070.88, 3075.73)
  const y = 438 - 225 * s
  const a = row('phih left x right', 960, y, 111 - 12 * s)
  const b = row(dot, 960, y, 111 - 12 * s)
  const g = row('w in rm', 960, 189, 81)
  if (t < 3050.31) render(a, t, 3034.71, 3036.07)
  else for (let j = 0; j < 4; j++) move(a[j], b[j + 1], v)
  render(g, t, 3047.43, 3051.5, 1 - E(t, 3069.87, 3072.17))
  item(b[0], t, 3051.93, 3054.71)
  under(b[0], t, 3053.58, 3055.76, P)
  under(bounds(b, 1, 4), t, 3055.35, 3058.52, G)
  note('Prediction', 960, 697, 58, W, t, 3058.25, 3061.88, 1 - E(t, 3063.49, 3065.72))
  under(b[0], t, 3065.59, 3067.2, P)
  under(bounds(b, 1, 4), t, 3067.3, 3070.79, G)
  note('Regression', 960, 423, 57, W, t, 3073.43, 3075.43, 1 - E(t, 3084.68, 3088.49))
}

function fit(t) {
  const v = E(t, 3076.03, 3083.15),
    m = E(t, 3129.68, 3134.18),
    d = E(t, 3167.59, 3171.28)
  const gap = E(t, 3180.97, 3182.47)
  const p = eq(dot, 960, 213 - 62 * m + 62 * d - 92 * gap, 99 - 19 * m + 19 * d)
  const q = sequence(objective, 960, 641 - 71 * v + 99 * m - 99 * d + 151 * gap, 78 - 7 * m + 7 * d, t, [
    [3077.61, 3082.51],
    [3083.18, 3087.86],
    [3088.96, 3092.22],
    3093.09,
    [3093.72, 3098.74],
    3098.83,
    [3099.78, 3101.66],
    [3104.62, 3107.57],
    3107.83,
    [3109.31, 3112.87],
    3112.92,
    3113.45
  ])
  under(bounds(q, 7, 10), t, 3114.88, 3117.88, G)
  under(q[6], t, 3117.71, 3120.19, P)
  under(q[0], t, 3119.91, 3123.51, P)
  under(q[4], t, 3122.92, 3125.08, G)
  under(p[1], t, 3128.29, 3130.83, G)
  under(q[9], t, 3136.35, 3139.43, C)
  under(bounds(q, 7, 10), t, 3139.81, 3146.81, G)
  scope(1 - d, () => {
    const y = 382,
      s = E(t, 3151.78, 3155.55)
    const a = row('x arrowLong y', 960, y, 78),
      b = row('x to vis to pred', 960, y, 78)
    if (t < 3151.78) render(a, t, 3147.37, 3149.84)
    else {
      move(a[0], b[0], E(s, 0, 0.81))
      render(a.slice(1), 1, -1, 0, 1 - E(s, 0, 0.36))
      render(b.slice(1), t, 3154.48, 3155.55)
    }
    note('Linear', 960, 307, 43, W, t, 3147.29, 3149.1, 1 - s)
    const u = E(t, 3149.27, 3151.3) * (1 - s)
    line(a[1].x - 35, y - 53, a[1].x - 35 + 70 * u, y - 53 - 49 * u, R, 6, u)
    put('wt', b[3].x, y - 72, 53, t, 3157.03, 3159.28)
  })
  under(q[6], t, 3158.59, 3162.01, P)
  under(q[4], t, 3162.39, 3165.78, G)
  under(p[1], t, 3174.74, 3179.54, G)
}
function domains(t, labels = 1, exit = 0) {
  const a = E(t, 3181.75, 3186.41),
    s = E(t, 3206.84, 3214.56)
  const open = E(t, 3184.25, 3187.33),
    join = E(t, 3207.55, 3210.44)
  const y = 441,
    j = E(t, 3213.76, 3217.13)
  const height = 184 - 42 * s
  const nx = 953
  if (!a) return
  // Start both input layers in the clear space between the two equations.
  // Keep just one full-strength encoder when the examples change.
  for (let k = 0; k < 2; k++) {
    const u = k ? 1 : -1,
      ys = y + u * 184 * (1 - s)
    if (s < 1)
      scope(k ? 1 - E(s, 0.025, 0.145) : 1, () =>
        model(nx, mix(405 + u * 105, ys, open), mix(0.52, 0.81 + 0.32 * s, open), a)
      )
    const yi = y + u * height - 76 * j
    const tt = [3199.66, 3202.14][k]
    note(k ? 'Language' : 'Vision', 372, yi, 60, k ? L : C, t, tt, tt + 2.36, labels)
    const target = k ? mix(ys + 81 * s, y - 184 * (1 - s) + 81, join) : ys - 81 * s
    follow(t, [595, yi], [810 - 28 * s, target + 58 * exit], tt + 0.74, tt + 2.39, k ? L : C, u * 34, labels)
  }
  note('Video', 372, 649, 58, M, t, 3215.18, 3217.64, labels)
  follow(t, [592, 649], [782, 565 + 58 * exit], 3215.97, 3218.63, M, -34, labels)
  note('Multimodal', 1462, 434, 68, G, t, 3208.97, 3212.63, labels)
  note('Omni', 1462, 547, 51, Y, t, 3226.11, 3228.45, labels)
}
function imaging(t) {
  const h = E(t, 3263.18, 3269.58)
  note('Vision', 339, 445, 68, C, t, 3249.46, 3252.21, 1 - E(t, 3257.11, 3258.93))
  note('Medical imaging', 339, 445, 54, C, t, 3259.27, 3261.92)
  follow(t, [566, 445], [708, 445], 3251.46, 3253.17, C)
  put('vis', 897, 736, 70, t, 3252.64, 3254.95)
  const n = E(t, 3255.17, 3257.14)
  for (let j = -1; j <= 1; j++) {
    const a = j === 0 ? n : h,
      dy = 236 * j
    if (a <= 0) continue
    const y = 445 + dy
    bezier(1067, 445 + 83 * j, 1347, y, a, G, j * 48)
    head(1369, y, 0.7, a)
    const v = E(t, 3269.77, 3272.51)
    for (let i = 0; i < 4; i++) disk(1617 + 27 * i, y, 7 * v, i % 2 ? C : G)
    under({ x: 1426, w: 133, h: 152, y }, t, 3272.67, 3276.35, P)
  }
}
function draw(t) {
  if (t < 2902.63) scope(1 - E(t, 2900.18, 2902.63), () => adaptation(t))
  if (t >= 2897.7 && t < 2953.07) mapping(t)
  if (t >= 2952.93 && t < 2999.49) trainedVector(t)
  if (t >= 2995.77 && t < 3035.21) vectorGraph(t)
  if (t >= 3000 && t < 3036.07) shift(t)
  if (t >= 3036.07 && t < 3076.03) dotProduct(t)
  if (t >= 3076.03 && t < 3088.49)
    note('Regression', 960, 423, 57, W, t, 3073.43, 3075.43, 1 - E(t, 3084.68, 3088.49))
  if (t >= 3076.03 && t < 3184.25) scope(1 - E(t, 3182.26, 3184.25), () => fit(t))
  if (t >= 3181.75 && t < 3244.71) domains(t, 1 - E(t, 3238.43, 3243.26))
  if (t >= 3214.56 && t < 3287.35) {
    // Same network for the domain-specific heads and the universal model.
    const p = E(t, 3242.85, 3245.92) - E(t, 3277.97, 3280.09)
    const exit = E(t, 3285.14, 3286.33)
    scope(1 - E(t, 3286.14, 3287.35), () => {
      model(953 - 56 * p, 441 + 4 * p + 58 * exit, 1.13 + 0.01 * p)
      if (t >= 3278.16) domains(3237, E(t, 3278.16, 3280.83), exit)
    })
  }
  if (t >= 3245.92 && t < 3278.16) scope(1 - E(t, 3276.63, 3278.16), () => imaging(t))
  if (t >= 3286.01) {
    scope(E(t, 3286.01, 3287.35), () => eq(dot, 960, 213, 99))
    scope(E(t, 3287.4, 3289.32), () => eq(objective, 960, 570, 78))
  }
}
module.exports = { init, draw }
