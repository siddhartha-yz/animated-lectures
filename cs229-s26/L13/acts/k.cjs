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
  seeded,
  cross
} = require('./rep.cjs')
const search = require('./search.cjs')
const { PI, cos, sin } = Math
async function init() {
  await search.init()
  await load({
    rag: ['\\text{Retrieval-Augmented Generation}', Y],
    llm: ['\\text{LLM}', Y],
    rm: ['\\widehat R(q)', G, -0.09],
    intr: ['\\mid', W],
    pPsi: ['p_\\psi', Y, 0.13],
    psi: ['\\psi', Y],
    five: ['5', W],
    ten: ['10', W],
    pres: ['\\text{proprietary information}', G],
    ans: ['y', P, 0.06],
    ask: ['?', Y],
    return: ['\\{d_{i_1},\\ldots,d_{i_k}\\}', G],
    train: ['\\text{training data}', C],
    pat: ['\\text{regular expressions}', O],
    words: ['\\text{keywords}', L],
    docs: ['\\text{relevant documents}', G]
  })
}
function open(t) {
  const { u, draw, txt, span, hl } = view(t)
  const r = u(1085, 1087)
  if (t < 3180.5) search.table(t)
  else {
    const v = 1 - r
    const x = 491 - 101 * r,
      y = 452
    const s = search.sphere(x, y, 325 - 85 * r, 0.19 - 0.41 * E(t, 3181.14, 3215.6), 0.71, { k: 1, ranks: 1 })
    put('pq', s.Q[0] + 83, s.Q[1] - 79, 55)
    scope(v, () => {
      search.objective(t)
      search.scores(1052, 378, 633, 326, 1, 1, 1)
      txt('vector database', 1356, 776, 57, W, 1051, 1051.88)
    })
    const st = put('rag', 1285, 437, 69, t, 3225.06, 3235.51, 1 - E(t, 3240.19, 3241.12))
  }
}
const rng = seeded(1094)
const cloud = Array.from({ length: 27 }, (_, i) => {
  const r = 150 * Math.sqrt((i + 0.7) / 27),
    theta = 2.399 * i
  return [r * cos(theta) + 4 * rng(), r * sin(theta) * 0.85]
})
function rawData(x, y, r = 1, a = 1, include = true) {
  for (let [j, p] of cloud.entries()) if (include || j !== 1) dot(x + p[0] * r, y + p[1] * r, G, r * 7, a)
}
function tune(t) {
  const { u, draw, txt, span, hl, box } = view(t)
  const intro = E(t, 3240.93, 3243.91),
    org = u(1094, 1095.97)
  const back = u(1106.18, 1108.83)
  const center = mix(951, 1318, org)
  const n = network(center - 249, 435, 498, 65, intro)
  draw('llm', center, 723, 77, 1091.05, 1092.79)
  const off = 1 - E(t, 3266.08, 3267.19)
  if (org) {
    rawData(445, 441, 1.37, org)
    draw('pres', 445, 681, 54, 1094, 1095.89)
    const q = u(1096.01, 1096.79)
    if (q) {
      dash(679, 438, 1014, 438, M, 3.7, q * (1 - back))
      cross(t, 860, 438, 33, R, at(1096.63), at(1097.52), PI / 4, 1 - back)
      draw('train', 1327, 121, 62, 1096.32, 1097.74, off)
    }
    txt('personal assistant', 1318, 121, 56, W, 1099, 1099.91, u(1099, 1099.87) - u(1102.1, 1102.86))
    txt('test time', 1318, 121, 58, W, 1104, 1104.81, 1 - u(1106, 1107))
    if (back) {
      const active = u(1108, 1109.6)
      ray([675, 433], [1018, 433], active, G, 5.3, 17)
      txt('fine-tuning', 844, 336, 53, G, 1108, 1109.44)
      draw('psi', 1329, 145, 69, 1108.38, 1109.74)
      for (let j = 0; j < 5; j++) {
        const a = u(1108.67 + j * 0.31, 1109.54 + j * 0.31)
        const p = n[j + 1]
        for (let k = 0; k < p.length; k++) if ((k + j) % 2 === 0) dot(...p[k], G, 10, a)
      }
      box({ x: 1318, y: 434, w: 590, h: 423 }, 1112, 1117, O, 15)
      txt('GPU', 847, 521, 53, W, 1114, 1114.85)
    }
  }
}
function flow(t) {
  const { u, draw, add, txt, span, hl, box, circle } = view(t)
  const build = E(t, 3329.83, 3331.94)
  const route = E(t, 3342, 3346.13)
  const chosen = E(t, 3375.17, 3379.88)
  const lm = E(t, 3384.61, 3387.52)
  const split = u(1155, 1157.74)
  const filtered = u(1163, 1165.48),
    deleted = u(1167, 1168.67)
  const shrink = E(t, 3372.17, 3375.76)
  const x0 = mix(960, 264, E(t, 3338.62, 3342.26)),
    y0 = 468
  const x1 = mix(1084, 712, shrink)
  const x2 = 1421
  const B = 1028
  const special = u(1159, 1162.67)
  const show = 1 - E(t, 3330.58, 3333.51)
  if (show > 0) put('rag', 960, mix(144, 431, E(t, 3323.53, 3326.03)), 74, t, 3321.77, 3325.73, show)
  if (!build) return
  const q = put('query', x0 - 53, 165, 76, t, 3329.86, 3330.61)
  note('query', x0 + 76, 165, 55, C, t, 3330.45, 3331.83)
  put('D', x0 - 91, 741, 66, t, 3331.88, 3332.64)
  note('corpus', x0 + 54, 741, 54, G, t, 3332.65, 3334.06)
  const pool = E(t, 3333.66, 3338.86)
  const n5 = E(t, 3382.35, 3383.35),
    n10 = E(t, 3383.43, 3384.62)
  const selected = 5 + 5 * n10
  const moved = cloud[1]
  for (let [i, p] of cloud.entries()) {
    const v = E(pool, (0.77 * i) / cloud.length, 0.23 + (0.77 * i) / cloud.length)
    const pt = [x0 + 1.23 * p[0], y0 + 1.23 * p[1]]
    const paint = special > 0 && i === 1
    const col = paint ? O : i < selected && chosen > 0.24 ? Y : G
    const a = v * (i === 1 ? 1 - deleted : 1)
    dot(...pt, col, 10, a)
    if (paint && a > 0) circ(...pt, 25, special, O, 3.6, a)
  }
  if (route) {
    trace([x0 + 184, 166], [x1, 166], E(t, 3342.14, 3343.39), C, 4.5)
    ray([x1, 166], [x1, 357], E(t, 3343.21, 3344.52), C, 4.5, 16)
    ray([470, y0], [x1 - 142, y0], E(t, 3345.18, 3346.36), G, 4.7, 17)
    note('retrieval', x1, 465, 55, G, t, 3346.17, 3348.78)
    frame({ x: x1, y: 465, w: 255, h: 152 }, t, 3348.32, 3642, G, 0)
  }
  span(1128, 1132.13, () => {
    txt('bank statements', x1, 639, 56, W, 1128, 1128.78, 1 - u(1130, 1130.9))
    txt('CEO’s memo', x1, 639, 56, W, 1131, 1131.71)
  })
  if (chosen) {
    ray([x1 + 142, 528], [1225, 528], E(t, 3375.02, 3376.43), G, 4.4, 15)
    note('relevant', B, 352, 46, W, t, 3375.96, 3377.57)
    note('documents', B, 407, 46, W, t, 3377.72, 3380.12)
    for (let i = 0; i < 10; i++) {
      const r = E(chosen, 0.075 * i, 0.31 + 0.075 * i)
      if (r <= 0) continue
      const pt = cloud[i]
      const target = [B + ((i % 5) - 2) * 44, 534 + (((i / 5) | 0) - 0.5) * 64]
      const pos = lerp([x0 + pt[0] * 1.23, y0 + pt[1] * 1.23], target, r)
      pos[1] += 532 * r * (1 - r)
      const k = E(selected, i, i + 1)
      if (i === 1 && filtered > 0) dot(...pos, O, 10, k * (1 - filtered))
      else dot(...pos, i === 1 && special ? O : Y, 10, k * r)
    }
  }
  const ret = put('rm', B, 643, 59, t, 3380.5, 3382.21)
  span(1134, 1137.61, () => {
    draw('five', B, 257, 57, 1134.23, 1135.05, n5 * (1 - E(n10, 0, 0.55)))
    draw('ten', B, 257, 57, 1135.12, 1135.55, E(n10, 0.54, 1))
  })
  if (lm) {
    network(1287, 461, 268, 44, lm)
    put('llm', x2, 657, 64, t, 3385.37, 3387.52)
    trace([x1, 166], [x2, 166], E(t, 3394.46, 3395.86), C, 4.5)
    ray([x2, 166], [x2, 309], E(t, 3395.88, 3396.59), C, 4.5, 16)
    ray([1583, 461], [1673, 461], E(t, 3399.04, 3400.17), P, 5.1, 16)
    put('ans', 1754, 461, 78, t, 3400.16, 3400.94)
    note('answer', 1754, 560, 47, P, t, 3400.81, 3402.24)
    const phase = 1 - u(1157.9, 1159.07)
    const Y0 = 797
    const parts = add(
      'ans sim pPsi left ans intr query comma rm right',
      1189,
      Y0,
      62,
      1142,
      1144.96,
      phase,
      1334
    )
    hl(parts[2], 1145, 1148, Y)
    hl(parts[8], 1149, 1152, G)
    if (split) dash(1228, 212, 1228, 702, M, 3.4, split)
  }
  if (special > 0) {
    txt('earnings projection', 799, 765, 51, O, 1161.21, 1162.77, 1 - deleted)
    if (filtered > 0 && deleted < 1)
      cross(t, B - 44, 502, 14, R, at(1164.32), at(1165.51), PI / 4, 1 - deleted)
  }
  if (t > at(1173)) {
    const r = u(1173, 1174.91) - u(1177.84, 1178.63)
    txt('fine-tuning', 1422, 797, 53, G, 1173, 1174.7, r)
    draw('ask', 1630, 797, 63, 1176, 1176.79, r)
  }
}
function regex(t) {
  const { u, draw, add, txt, span, hl, box, circle } = view(t)
  const split = u(1198, 1200.76),
    combine = u(1207, 1208.36)
  const x0 = mix(1421, 320, u(1181.09, 1182.87))
  const x1 = mix(950, 694, split)
  const x2 = 1532
  const mid = 433
  const up = 1 - E(split, 0, 0.26)
  if (t < at(1208.36))
    draw(
      'pat',
      mix(1021, 462, split) + 194 * combine,
      mix(432, 413, split) + 187 * combine,
      62 - 7 * combine,
      1184,
      1186
    )
  if (up)
    scope(up, () => {
      const drift = E(t, 3510.06, 3513.74)
      network(x0 - 134 - 31 * drift, 461 - 31 * drift, 268 + 62 * drift, 44 + 6 * drift, 1)
      put('llm', x0, 657 + 5 * drift, 64 + drift)
      txt('semantic search', 1144, 432, 72, G, 1182.48, 1183.23, 1 - u(1183.83, 1184.4))
      const k = u(1185, 1186.95)
      ray([531, 435], [680, 435], k, O, 5, 16)

      draw('words', 1587, 432, 63, 1187, 1187.97)
      ray([1352, 435], [1424, 435], u(1187, 1187.78), L, 4.4, 13)
      draw('ask', 1021, 247, 81, 1190, 1191.47, 1 - u(1194, 1195))
      if (t > at(1194)) {
        const columns = u(1194.22, 1195.94)
        for (let j of [0, 1, 2, 3, 4]) {
          const y = 604 + j * 32
          const x = 1230 + 88 * cos(1.71 * j)
          const q = E(columns, j * 0.116, 0.51 + j * 0.116)
          trace([941, y], [x, y], q, O, 5, q)
          trace([x + 49, y], [1561, y], q, L, 5, q)
        }
      }
    })
  if (split) {
    const active = u(1203, 1203.94)
    const shrink = 1 - combine
    scope(E(split, 0.58, 1) * shrink, () => {
      txt('code', 1278, 425, 67, C, 1198, 1198.92, 1 - E(active, 0, 0.11))
      ray([788, 419], [972, 419], u(1201, 1202.03), O, 5, 16)
      const a = [1063, 419]
      dot(...a, G, 12, active)
      for (let j = 0; j < 3; j++) {
        const end = [1275, 202 + j * 217]
        const v = E(active, j * 0.14, 0.57 + j * 0.14)
        trace(a, end, v, M, 3.7, v)
        dot(...end, C, 11, v)
        for (let i = 0; i < 2; i++) {
          const target = [1466, end[1] + (i - 0.5) * 114]
          trace(end, target, v, M, 3.7, v)
          dot(...target, L, 10, v)
        }
      }
      txt('variables', 1658, 254, 46, W, 1204, 1204.81)
      txt('function names', 1658, 561, 45, W, 1205, 1205.78)
    })
  }
}
function together(t) {
  const { u, draw, add, hl, box, circle, span, txt } = view(t)
  const join = u(1211, 1211.96)
  const x = 594,
    y = 424
  const offset = 175 * join
  const r = u(1208, 1209.21)
  draw('query', 199, y, 79, 1207, 1208)
  txt('semantic retrieval', x + 62, y - offset, 59, G, 1207.54, 1208.83)
  if (t >= at(1208.36)) put('pat', x + 62, y + 176, 55)
  for (let j = 0; j < 2; j++) {
    const d = j ? 176 : -offset
    const k = j ? join : r
    bezier(257, y, x - 213, y + d, k, j ? O : G, j ? -18 : 18)
    bezier(x + 343, y + d, 1126, y, k, j ? O : G, j ? -18 : 18)
  }
  draw('rm', 1243, y, 58, 1208, 1209.09)
  ray([1366, y], [1516, y], u(1214, 1215.76), Y, 5.3, 15)
  draw('llm', 1677, y, 71, 1215, 1216.74)
  if (t >= at(1217)) {
    draw('ask', x + 62, y, 79, 1217, 1219.08)
  }
}
function draw(t) {
  const { u, span } = view(t)
  if (t < 3243.4) scope(1 - E(t, 3242.39, 3243.4), () => open(t))
  if (t > 3240.78 && t < 3323.52) scope(1 - E(t, 3322.36, 3323.52), () => tune(t))
  span(1117.04, 1180.47, () => flow(t))
  span(1180, 1209.35, () => regex(t))
  if (t >= at(1207.85)) scope(u(1207.85, 1208.36), () => together(t))
}
module.exports = { init, draw }
