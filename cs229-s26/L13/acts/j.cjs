'use strict'
const {
  Y,
  C,
  G,
  L,
  O,
  W,
  P,
  M,
  R,
  K,
  note,
  mix,
  E,
  win,
  c,
  scope,
  at,
  view,
  put,
  eq,
  item,
  render,
  row,
  move,
  line,
  trace,
  ray,
  dot,
  bounds,
  transit,
  frame,
  loop,
  lerp,
  bezier,
  dash,
  circ,
  stroke,
  frac,
  init: load,
  network,
  seeded
} = require('./rep.cjs')
const { object, oval, sample, shape } = require('./art.cjs')
const search = require('./search.cjs'),
  prev = require('./i.cjs')
async function init() {
  await search.init()
  await load({
    pos: ['\\text{positive pair}', G],
    neg: ['\\text{negative pair}', O],
    head: ['\\text{title and headers}', C],
    body: ['\\text{raw text}', L]
  })
}
function lang(t) {
  const { u, draw, add, hl, box, circle, span, txt } = view(t)
  const split = u(989.16, 991.92),
    second = u(996, 998)
  const x = 960 - 589 * split
  put('di', x, 449 - 143 * second, 93, t, 2925.03, 2927.66)
  draw('xt', 960, 265, 72, 988, 989.04, 1 - u(989, 990.03))
  const y0 = 241,
    y1 = 617
  if (split) {
    const k = u(990.15, 991.74)
    bezier(x + 96, 420 - 114 * second, 849, y0, k, C, 47)
    bezier(x + 96, 473 - 122 * second, 987, y1, u(992, 992.73), L, -76, 1 - second)
    draw('head', 1176, y0, 71, 991, 991.84)
    draw('body', 1176, y1, 71, 992, 992.92)
    const off = u(997.18, 998.24)
    if (t > at(996)) {
      draw('dj', 371, 614, 87, 996.82, 997.63)
      bezier(469, 614, 985, y1, off, O, 0)
    }
    const p = u(993, 994.27)
    if (p) {
      trace([1575, 241], [1627, 241], p, G, 4)
      trace([1627, 241], [1627, 617], p, off > 0.5 ? O : G, 4)
      trace([1627, 617], [1575, 617], p, off > 0.5 ? O : G, 4)
      draw('pos', 1243, 430, 56, 995, 995.84, 1 - off)
      draw('neg', 1243, 430, 56, 998, 998.79, off)
    }
  }
}
function query(t) {
  const { u, draw, add, hl, box, circle, span, txt } = view(t)
  const s = E(t, 2974.24, 2976.62),
    r = u(1008, 1009.16) - u(1011, 1011.87)
  const k = u(1015, 1017.03)
  note(
    'Semantic search',
    mix(960, 632, s),
    mix(442, 383, s),
    mix(73, 43, s),
    G,
    t,
    2970.49,
    2974.21,
    1 - u(1014.81, 1015.68)
  )
  draw(
    'query',
    mix(316, 956, k),
    mix(473, 692, k),
    mix(95, 83, k),
    1005,
    1005.77,
    1 - u(1008.71, 1009.13) + u(1011.4, 1011.84)
  )
  if (s) {
    draw('D', 1246, 479, 84, 1006, 1007.01, 1 - u(1008, 1008.59))
    const gallery = E(u(1008, 1009.16), 0.33, 0.96) * (1 - u(1011.39, 1011.87))
    if (r > 0) {
      const pool = [
        'plane',
        'dog',
        'cat',
        'plane2',
        'cat2',
        'dog',
        'persian',
        'plane',
        'dog',
        'plane2',
        'plane',
        'dog'
      ]
      sample('cat', 316, 462, 230, u(1009, 1009.36) * E(r, 0.33, 0.96))
      for (let [i, name] of pool.entries()) {
        const x = 962 + 204 * (i % 4),
          y = 247 + 207 * ((i / 4) | 0)
        sample(name, x, y, 145, gallery, { cx: i % 2 ? 1 : -1, cy: -1, crop: 0.86 })
        if (name.includes('cat') || name === 'persian') box({ x, y, w: 153, h: 153 }, 1010, 1011.46, Y, 5)
      }
    }
    ray([486, 468], [788, 468], s, M, 5.1, Math.min(16, s * 151), (1 - k) * E(s, 0, 0.075))
    draw('dseq', mix(1224, 966, k), mix(468, 318, k), 70, 1012, 1012.87)
    const p = u(1013, 1014.51)
    draw('di', 1224, 639, 78, 1013, 1014.33, 1 - k)
    if (p) loop(t, 1224, 639, 79, 77, at(1014), at(1015), Y, 1 - k)
  }
}
function draw(t) {
  const { u, span } = view(t)
  if (t < 2926.27) scope(1 - E(t, 2923.72, 2926.27), () => prev.code(t))
  if (t >= 2925 && t < 2971.72) scope(1 - E(t, 2970, 2971.72), () => lang(t))
  if (t >= 2970 && t < 3003.19) scope(1 - E(t, 3002.12, 3003.19), () => query(t))
  if (t >= 3002.12) scope(E(t, 3002.12, 3003.19), () => search.table(t))
}
module.exports = { init, draw }
