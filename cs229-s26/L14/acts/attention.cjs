'use strict'
const {
  c,
  K,
  C,
  G,
  O,
  Y,
  W,
  L,
  P,
  M,
  R,
  B,
  scope,
  at,
  view,
  put,
  eq,
  row,
  item,
  move,
  render,
  trace,
  line,
  dot,
  ray,
  dash,
  lerp,
  E,
  mix,
  circ,
  stroke,
  loop,
  curve,
  bezier,
  book,
  network,
  frame,
  bounds,
  note,
  textFont,
  box,
  under,
  per
} = require('./seq.cjs')
const A = require('./architecture.cjs'),
  I = require('./interface.cjs')
const { PI, sin, cos, min, max, abs, exp } = Math
const tone = { q: C, k: Y, v: G, p: P, hi: L, ho: B }
async function init(extra = {}) {
  const e = {
    rd1: ['\\mathbb R^{1\\times d}', W, -0.13],
    rdh: ['\\mathbb R^{1\\times d_h}', W, -0.13],
    rddh: ['\\mathbb R^{d\\times d_h}', W, -0.13],
    R: ['\\mathbb R', W],
    rt: ['\\mathbb R^T', W, -0.14],
    parameter: ['\\text{parameter}', M],
    queries: ['\\text{queries}', C],
    keys: ['\\text{keys}', Y],
    values: ['\\text{values}', G],
    query: ['\\text{query}', C],
    key: ['\\text{key}', Y],
    value: ['\\text{value}', G],
    scalar: ['\\text{scalar}', W],
    position: ['t\\text{-th position}', L],
    product: ['\\cdot', W],
    slashc: ['/c', M],
    dc: ['c', M],
    dh: ['d_h', C, 0.09],
    oneOverC: ['\\frac1c', M],
    firstT: ['k_1^{\\top}', Y],
    wO: ['W^O', O, -0.14],
    inV: ['\\text{in}', L],
    outV: ['\\text{out}', B],
    slot: ['t', Y],
    tT: ['T', L],
    symbol: ['h', L],
    symbolOut: ['h', B],
    shapeq: ['1\\times d_h', C],
    shapek: ['d_h\\times 1', Y],
    shapev: ['1\\times d_h', G]
  }
  for (let k of ['q', 'k', 'v']) {
    const up = k.toUpperCase(),
      col = tone[k]
    e[k] = [k, col]
    e['w' + up] = ['W^{' + up + '}', col, -0.145]
    e[up] = [up, col]
    e[up + 'tr'] = [up + '^{\\top}', col, -0.12]
  }
  for (let i of ['1', '2', '3', '4', '5', 'i', 'j', 't', 'T']) {
    for (let k of ['q', 'k', 'v']) e[k + i] = [k + '_{' + i + '}', tone[k], 0.09]
    e['k' + i + 'tr'] = ['k_{' + i + '}^{\\top}', Y, 0.025]
    e['p' + i] = ['p_{t,' + i + '}', P, 0.125]
    e['hi' + i] = ['h_{' + i + '}^{\\mathrm{in}}', L]
    e['ho' + i] = ['h_{' + i + '}^{\\mathrm{out}}', B]
  }
  await A.init({ ...e, ...extra })
}
function queryGroup(t, x, y, size, alpha = 1) {
  const args = [
    ['qt', 'wQ'],
    ['kt', 'wK'],
    ['vt', 'wV']
  ]
  const rows = []
  for (let [j, [k, w]] of args.entries()) {
    const p = row(k + ' eq hit product ' + w, x, y + j * size * 1.95, size)
    render(p, t, -2, -1, alpha)
    rows.push(p)
  }
  return rows
}
function fan(t, x = 1335, y = 456, dx = 175, h = 268, s = 64, a = 1, focus = 0) {
  const ts = [-2, -1, 0, 1, 2],
    py = y + h
  const qs = ['q1', 'dots', 'qt', 'dots', 'qT'],
    ks = ['k1', 'k2', 'dots', 'kt', 'kT']
  for (let [i, k] of qs.entries()) {
    const X = x + dx * ts[i]
    const [m, n] = [
      [2894.57, 2895.39],
      [2895.44, 2896.18],
      [2898.24, 2900.62],
      [2895.77, 2896.78],
      [2896.85, 2898.16]
    ][i]
    if (i === 2) {
      if (t < 2897.48) continue
      const r = E(t, 2897.48, 2900.62)
      put(k, mix(960, X, r), mix(176, y, r), mix(91, s, r), t, 2893, 2893.1, a)
    } else put(k, X, y, s, t, m, n, a)
  }
  for (let [i, k] of ks.entries()) {
    const X = x + dx * ts[i]
    const [m, n] = [
      [2900.76, 2901.87],
      [2901.94, 2902.76],
      [2902.85, 2903.54],
      [2903.56, 2904.73],
      [2904.76, 2906.19]
    ][i]
    put(k, X, py, s, t, m, n, a)
    const z = E(t, 2906.26 + 0.97 * i, 2907.54 + 0.97 * i)
    const matched = focus && focus === i + 1
    const col = matched ? P : C
    bezier(x + 13 * ts[i], y + 0.81 * s, X, py - 0.87 * s, z, col, ts[i] * 5, a)
  }
}
const dotKeys = 'qt k1tr slashc comma qt k2tr slashc comma dots comma qt kTtr slashc'
function scores(t, x = 960, y = 174, s = 69, a = 1, dimension = true) {
  const k = E(t, 2926.21, 2928.67),
    r = E(t, 2967.86, 2971.27)
  const base = row('qt k1tr comma qt k2tr comma dots comma qt kTtr', x, y, s, 1298)
  const seq = row(dotKeys, x - (dimension ? 116 * r : 0), y, s, 1383)
  const parts = [
    [2913.51, 2914.89],
    [2914.91, 2916.89],
    [2917.02, 2917.52],
    [2917.54, 2918.71],
    [2918.71, 2920.28],
    [2920.28, 2920.85],
    [2920.88, 2921.86],
    [2921.86, 2922.21],
    [2922.23, 2923.83],
    [2923.83, 2925.55]
  ]
  let old = 0
  for (let [i, p] of seq.entries()) {
    if (p.k === 'slashc') {
      const m = { 2: 2928.21, 6: 2929.48, 12: 2930.84 }[i]
      item(p, t, m, m + 0.95, a)
      continue
    }
    const q = base[old]
    if (k > 0) move(q, p, k, 0, a)
    else item(q, t, ...parts[old], a)
    old++
  }
  if (dimension) eq('in rt', x + 718, y, s * 0.85, t, 2968.29, 2971.83, a)
  return seq
}
function dotProduct(t, opacity = 1) {
  const x = 414,
    y = 607
  const rise = E(t, 2958.19, 2964.41)
  I.square(t, x - 153, y, 337, 103, 2949.93, 2951.37, opacity)
  I.square(t, x + 126, y, 131, 344, 2953.56, 2956.97, opacity)
  put('qt', x - 153, y, 68, t, 2951.34, 2953.3, opacity)
  put('k1tr', x + 126, y, 63, t, 2955.19, 2957.81, opacity)
  for (let j = 0; j < 5; j++) {
    const z = E(rise, j * 0.146, 0.414 + j * 0.146)
    if (z > 0) {
      const v = x - 153 + (j - 2) * 55,
        b = y + (j - 2) * 59
      const m = E(t, 2957.76 + j * 0.82, 2958.89 + j * 0.82)
      dot(v, y + 88, C, 8 * z, opacity)
      dot(x + 224, b, Y, 8 * z, opacity)
      const path = [
        [v, y + 88],
        [v + 53, 870 - j * 16],
        [x + 142, 812 + 10 * j],
        [x + 211 + 7 * j, 812 + 10 * j]
      ]
      const a = opacity * (1 - E(t, 2963.27, 2966.67))
      const end = [x + 224, b]
      curve(path, P, 2.8, a, E(m, 0, 0.59))
      curve([path[3], [x + 256 + 7 * j, 812 + 10 * j], [x + 303, b], end], P, 2.8, a, E(m, 0.59, 1))
    }
  }
  put('scalar', 439, 385, 60, t, 2963.33, 2966.19, opacity)
}
function completed(t) {
  scores(t)
  fan(t)
  dotProduct(t)
}
module.exports = { init, A, I, tone, queryGroup, fan, scores, dotProduct, completed, dotKeys }
