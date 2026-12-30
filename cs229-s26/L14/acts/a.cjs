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
  init: load,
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
  bezier,
  book,
  network,
  frame,
  bounds,
  note,
  textFont
} = require('./seq.cjs')
const { PI, sin, cos, min, max, abs } = Math
const ink = [C, Y, G, L, O, P]
const glossary = {
  model: ['large language models', G],
  rl: ['reinforcement learning', L],
  reason: ['reasoning models', G],
  transformers: ['Transformers', G],
  gpt: ['GPT-3', Y],
  ar: ['autoregressive', Y],
  tk: ['tokenization', Y],
  tt: ['text', C],
  numerical: ['numbers', L],
  wrd: ['word', W],
  chars: ['character', C],
  intern: ['internationalization', W],
  intered: ['internationalized', W],
  nation: ['nation', W],
  llm: ['LLM', C],
  fic: ['ification', Y],
  biol: ['biology', G],
  de: ['German', L],
  vox: ['vocabulary', Y],
  a: ['a', C],
  aa: ['A', C],
  dog: ['dog', G],
  runs: ['runs', L],
  punct: [',', O],
  qwen: ['Qwen 3.5', W],
  happy: ['happiness', W],
  un: ['un', C],
  h: ['h', Y],
  app: ['appiness', G],
  glio: ['glio', C],
  blast: ['blast', Y],
  oma: ['oma', G],
  tokenizer: ['tokenizer', Y],
  bpe: ['BPE', Y],
  byte: ['Byte-Pair Encoding', W],
  source: ['Claude Code', W],
  freq: ['frequent subwords', G]
}
async function init() {
  const terms = {
    x2: ['x_2', C, 0.07],
    x3: ['x_3', C, 0.07],
    x4: ['x_4', C, 0.07],
    x5: ['x_5', C, 0.07],
    x6: ['x_6', C, 0.07],
    x7: ['x_7', C, 0.07],
    dep: ['p(x_t\\mid x_1,\\ldots,x_{t-1})', P],
    ask: ['?', Y],
    fifth: ['10^5', W],
    near: ['\\sim', W],
    numberA: ['1', C],
    numberDog: ['356', G],
    numberRuns: ['2568', L],
    qsize: ['248{,}320', W],
    lbrace: ['\\{', Y],
    rbrace: ['\\}', Y]
  }
  for (let [k, [word, col]] of Object.entries(glossary)) terms[k] = ['\\text{' + word + '}', col]
  for (let ch of new Set('internationalizedword')) terms['char_' + ch] = ['\\text{' + ch + '}', W]
  await load(terms)
}
function metrics(k) {
  return book.get('seq14_' + k)
}
function boxWord(k, x, y, s) {
  return { k, x, y, s, w: metrics(k).w * s, h: metrics(k).h * s }
}
function words(ks, x, y, s, gap = 0, leading = 0) {
  const widths = ks.map(k => metrics(k).w * s)
  let l = x - (widths.reduce((x, y) => x + y) + gap * (ks.length - 1) + leading) / 2
  return ks.map((k, i) => {
    if (i === 0) l += leading
    const p = boxWord(k, l + widths[i] / 2, y, s)
    p.y +=
      s *
      ({
        llm: -0.082,
        app: 0.075,
        glio: 0.04,
        blast: -0.065,
        oma: 0.05,
        un: 0.046,
        h: -0.071,
        fic: -0.063,
        aa: -0.1,
        dog: 0.018,
        runs: 0.018,
        punct: 0.209
      }[k] || 0)
    l += widths[i] + gap
    return p
  })
}
function brackets(pt, y, w, p, col, lead = 0) {
  const x = pt.x - pt.w / 2 - lead,
    y0 = y
  if (p <= 0) return
  const span = pt.w + lead
  const k = E(p, 0, 0.81)
  line(x, y0, x + span * k, y0, col, w, p)
  line(x, y0, x, y0 - 12 * p, col, w, p)
  line(x + span, y0, x + span, y0 - 12 * E(p, 0.59, 1), col, w, E(p, 0.59, 1))
}
function blank(pt) {
  const x = pt.x - pt.w / 2 - 38,
    y = pt.y + 14
  line(x - 2, y, x + 22, y, M, 3.2)
  line(x - 2, y, x - 2, y - 10, M, 3.2)
  line(x + 22, y, x + 22, y - 10, M, 3.2)
}
function chain(t) {
  const { u, draw, txt, hl, box, span } = view(t)
  const p = u(4, 6.71) - u(8.33, 10.93),
    f = u(16.54, 20.46),
    rise = u(24, 28)
  const modelX = mix(961, 596, p),
    modelY = 429 - 203 * f
  const step = 179
  for (let i = 0; i < 7; i++) {
    const x = 961 + (i - 3) * step,
      y = 603 - 78 * rise
    const active = E(t, 0.09 + i * 0.47, 1.1 + i * 0.47)
    const col = ink[i % ink.length]
    const k = E(t, at(27) + i * 0.48, at(27) + i * 0.48 + 0.95)
    const a = 1 - E(k, 0, 0.49)
    const base = y + 45 * E(t, at(27) + i * 0.48 - 0.124, at(27) + i * 0.48 + 0.081)
    trace([x - 66, base], [x + 66, base], active, col, 12, a)
    if (k) put(i ? 'x' + (i + 1) : 'xs', x, y, 69, t, at(27) + i * 0.48, at(27) + i * 0.48 + 0.91)
    if (i && rise) bezier(x - step + 46, y - 46, x - 49, y - 46, u(28 + i * 0.105, 28.73 + i * 0.133), C, 71)
  }
  const base = 1 - E(t, 47.36, 48.44)
  put('model', modelX, modelY - 123 * E(t, 46.07, 47.59), 72, t, 0.07, at(1.54), base)
  put('llm', 961, modelY, 85, t, 47.69, 49.38, 1 - E(t, 58.06, 60.04))
  if (p) {
    const k = 1 - u(8.42, 10.71)
    const r = draw('rl', 1264, 221, 57, 4.13, 5.63, k)
    const z = draw('reason', 1451, 418, 55, 6, 6.86, k)
    bezier(1266, 279, 1413, 363, u(6, 7.24), L, 34, k)
  }
  span(11, 16, () => {
    draw('transformers', 765, 231, 64, 12, 12.93)
    txt('GPU', 1172, 231, 62, O, 14, 14.83)
    ray([1000, 234], [1078, 234], u(13, 14), M, 4.3, 14)
  })
  draw('gpt', 962, 377, 82, 20, 20.93, 1 - u(25.8, 27.39))
  draw('ar', 961, 127, 68, 21.17, 22.86, 1 - u(34.2, 35.95))
  draw('dep', 960, 719, 70, 30.21, 31.92)
  if (t > at(29)) {
    const k = u(29, 29.96)
    for (let j = 0; j < 5; j++)
      bezier(
        423 + j * 179,
        451,
        1451,
        453,
        E(k, j * 0.134, 0.45 + j * 0.134),
        j % 2 ? L : C,
        113 + (5 - j) * 32,
        1 - u(35, 37.91)
      )
  }
}
function language(t) {
  const { u, draw, txt, hl, box, span } = view(t)
  const k = u(44, 47.87),
    turn = u(49, 52)
  const x = mix(960, 939, k)
  const y = mix(mix(243, 438, E(t, 111.91, 114.61)), 243, k)
  put('tk', x, y, 87 - 15 * k, t, 110.18, 114.42, 1 - u(52, 54.27))
  const y0 = 501
  const d = u(44.08, 45.29)
  const stages = [
    ['tt', 323, 47, 47.73, 1],
    ['numerical', 958, 46, 46.95, 1],
    ['transformers', 1535, 44.27, 45.94, 1]
  ]
  for (let [i, [key, x, a, b, A]] of stages.entries()) {
    const pos = draw(key, x, y0, i === 2 ? 65 : 70, a, b, 1 - turn)
    if (i !== 2)
      ray(
        [x + 179, y0],
        [x + (i === 1 ? 310 : 404), y0],
        u(i === 0 ? 48.05 : 46.16, i === 0 ? 48.81 : 47.03),
        M,
        4.9,
        16,
        1 - turn
      )
  }
  const m = u(55.66, 57.93)
  const h = u(58.26, 59.91)
  const px = 959,
    y1 = 473 + 148 * E(t, 170.32, 172.57)
  const pt = boxWord('wrd', px, y1, 97)
  const letters = words(['char_w', 'char_o', 'char_r', 'char_d'], px, y1, 98, 4 + (m - h) * 169)
  for (let [i, p] of letters.entries()) {
    p.y += i === 3 ? -13 : 0
    item(p, t, at(51.44 + i * 0.205), at(51.76 + i * 0.205))
    brackets(p, y1 + 75, 5, m - h, ink[i])
  }
  const p0 = u(54, 55.87)
  txt('character', 954, 707, 60, C, 56, 56.73, 1 - h)

  brackets(pt, y1 + 77, 5, h, C)
}
function intl(t) {
  const { u, draw, txt, hl, box, span } = view(t)
  const lifted = u(67, 69)
  const p = draw('intern', 960, 429 - 201 * lifted, 92, 63, 63.94)
  const middle = 1 - E(t, 215.14, 215.95)
  const q = draw('intered', 960, 450, 92, 69, 69.97, middle)
  const z = draw('nation', 960, 683, 92, 70, 70.94)
  for (let [j, a] of [p, q, z].entries())
    brackets(
      a,
      a.y + 76,
      5.2,
      u([64, 69.66, 70.53][j], [65.14, 70.24, 71.11][j]) * (1 - u(73, 73.97)),
      ink[j]
    )
  const left = p.x - p.w / 2,
    right = p.x + p.w / 2
  const m = u(73.06, 74.09)
  if (m) {
    const p1 = metrics('intern').w,
      q1 = metrics('intered').w
    c.font = textFont(92)
    for (let [j, w] of ['internationalization', 'internationalized'].entries()) {
      const pt = j ? q : p
      const s = c.measureText('internationaliz').width / c.measureText(w).width
      const x0 = pt.x - pt.w / 2
      trace([x0, pt.y + 72], [x0 + pt.w * s, pt.y + 72], m, G, 5, j ? middle : 1)
    }
  }
}
function coined(t) {
  const { u, draw, txt, hl, box, span } = view(t)
  const split = E(t, 244.19, 248.39) - u(99, 101.23) + u(107, 109)
  const shift = u(103, 105) + 1.46 * E(t, 298.68, 300.82)
  const parts = words(['llm', 'fic'], 960, 426 + 85 * shift, 128 - 17 * shift, 8 + 127 * split)
  const word = bounds(parts)
  for (let [j, p] of parts.entries()) {
    item(p, t, j ? 217.47 : 215.84, j ? 220.84 : 217.49)
    const active = E(t, j ? 246.18 : 244.22, j ? 248.53 : 245.48) - u(99, 100.77) + u(108, 109.78)
    brackets(p, p.y + 99, 5, active, j ? Y : C)
    hl(p, 92 + j, 94 + j, j ? Y : C)
    box(p, j === 0 ? 96 : 98, j === 0 ? 98 : 99, j ? C : Y, 21)
  }
  draw('ask', 960, 239, 74, 81, 81.72, 1 - u(83.82, 84.94))
  if (t > at(85) && t < at(88.76)) brackets(word, 562, 5, u(85, 85.76) - u(88, 88.74), W)
  draw('biol', 648, 225, 65, 103, 103.89)
  draw('de', 1263, 225, 65, 105, 105.87)
}
function vocab(t, centre = 1) {
  const { u, draw, txt, hl, box, span } = view(t)
  const r = E(t, 304.36, 307.66),
    k = E(t, 342.26, 346.17),
    sub = E(t, 330.58, 332.19)
  const x = mix(961, 571, k)
  const z = put('vox', x, 443 - 201 * r, 74, t, 300.82, 304.53)
  const factor = 1 - 0.22 * k
  scope(centre, () => {
    const glyph = (name, dx, dy, size, a, b) =>
      put(name, x + dx * factor, 456 + dy * factor, size * factor, t, a, b)
    glyph('lbrace', -464, 5, 91, 308.11, 308.66)
    glyph('a', -352, 0, 85, 309.03, 310.82)
    glyph('dog', -141, 0, 82, 313.92, 315.63)
    const a = glyph('dog', 151, 0, 82, 331.91, 334.23)
    if (sub) scope(sub, () => blank(a))
    glyph('dots', 351, 0, 70, 334.08, 334.78)
    glyph('rbrace', 464, 5, 91, 334.71, 335.46)
    brackets(a, 539, 5, E(t, 335.42, 338.42), G, 50 * sub)
  })
  span(122, 127.41, () => txt('OpenAI Tokenizer', 960, 718, 55, W, 122, 122.91))
  const exact = E(t, 357.86, 359.48)
  draw('qwen', 1414, 306, 72, 132.04, 133.48)
  const rhs = row('size near fifth', 1414, 503, 75)
  const dst = row('size eq qsize', 1414, 503, 75)
  if (t < at(132)) {
    render(rhs, t, at(130.07), at(130.97))
  } else {
    move(rhs[0], dst[0], exact)
    for (let i of [1, 2]) {
      item(rhs[i], 1, -2, -1, 1 - E(exact, 0, 0.44))
      item(dst[i], t, 358.96, 361.29)
    }
  }
}
function tokenFrame(t, p, middle, a, b, color, gap = 0, pad = 15, h = 1.21) {
  const w = p.w + 2 * pad + gap,
    x = p.x - gap / 2 - w / 2,
    y = middle - p.s * h * 0.5
  const k = E(t, a, b)
  if (k <= 0) return
  c.save()
  c.beginPath()
  c.roundRect(x, y, w, p.s * h, 11)
  c.setLineDash([2 * (w + p.s * h) * k, 2 * (w + p.s * h) + 6])
  stroke(color, 3.8)
  c.restore()
}
function ids(t) {
  const { u, draw, txt, hl, box, span } = view(t)
  const start = E(t, 389.54, 391.52),
    k = E(t, 394.81, 398.7),
    shift = E(t, 408.35, 410.71)
  const x = 960,
    y = 405 - 98 * shift
  const tokens = words(['aa', 'dog', 'runs', 'punct'], x, y, 106, 64 + 126 * k)
  if (start < 1) scope(1 - E(start, 0.24, 1), () => vocab(t, 1 - E(start, 0, 0.33)))
  for (let [i, p] of tokens.entries()) {
    const [a, b] = [
      [390.09, 391.03],
      [391.11, 392.42],
      [392.48, 393.72],
      [406.11, 406.55]
    ][i]
    item(p, t, a, b)
    const blanked = i === 1 || i === 2
    const [m, n] = [
      [395.21, 397.15],
      [398.65, 400.31],
      [401.36, 403.01],
      [406.4, 407.24]
    ][i]
    if (blanked) scope(E(t, m, n), () => blank(p))
    tokenFrame(t, p, y, m, n, [C, G, L, O][i], blanked ? 49 : 0)
    const X = p.x - (blanked ? 24 : 0)
    if (i < 3) {
      const [x, y] = [
        [411.86, 412.68],
        [413.12, 415.02],
        [417.88, 420.3]
      ][i]
      ray([X, 411], [X, 531], E(t, x - 0.75, x), M, 4.6, 13)
      put(['numberA', 'numberDog', 'numberRuns'][i], X, 620, 82, t, x, y)
    }
  }
}
function more(t) {
  const { u, draw, txt, hl, box, span } = view(t)
  const q = E(t, 444.61, 446.13),
    r = E(t, 456.16, 459.14),
    split = E(t, 467.87, 469.82)
  const y = 434 - 165 * r
  const parts = words(['un', 'h', 'app'], 960, y, 101 - 10 * r, 5 + 56 * q)
  for (let [j, b] of parts.entries()) {
    const [a, z] = [
      [443.19, 444.36],
      [438.48, 438.94],
      [438.98, 441.53]
    ][j]
    item(b, t, a, z)
    const [t1, t2] = [
      [445.19, 446.09],
      [446.14, 447.05],
      [447.85, 448.91]
    ][j]
    tokenFrame(t, b, y, t1, t2, ink[j], 0, 14)
  }
  if (r) {
    const d = words(['llm', 'fic'], 960, 613, 84, 57)
    for (let [i, b] of d.entries()) item(b, t, 456.64, 458.13, 1 - E(t, 458.3, 459.6))
  }
  for (let [j, b] of words(['glio', 'blast', 'oma'], 960, 621, 99, 6 + 58 * split).entries()) {
    const [a, z] = [
      [462.37, 464.23],
      [464.23, 466.98],
      [467.07, 468.36]
    ][j]
    item(b, t, a, z)
    const [t1, t2] = [
      [469.78, 470.54],
      [469.02, 469.79],
      [468.26, 469.04]
    ][j]
    tokenFrame(t, b, 621, t1, t2, ink[j], 0, 14)
  }
}
function granularity(t) {
  const { u, draw, txt, hl, box, span } = view(t)
  const k = u(186, 187)
  const v = u(178, 179.64)
  const p = draw('tokenizer', 960, 411 - 126 * v, 81, 178.23, 179.84)
  const focus = u(188, 190.72)
  const left = draw('tt', 356, 499, 73, 178, 178.92)
  const right = draw('seq', 1531, 499, 68, 179, 179.97)
  ray([541, 504], [1251, 504], v, M, 4.1, 15)
  const df = u(186.01, 187.21)
  draw('source', 966, 110, 54, 186, 186.82, 1 - u(196, 198))
  if (df) {
    const step = 115
    for (let j = 0; j < 7; j++) {
      const x = 592 + step * j,
        y = 676
      line(x, y, x + step - 12, y, ink[j % 6], 12, df)
      if (j === 1 || j === 3 || j === 6) {
        const a = x + 0.49 * step
        line(a - 6 * focus, y, a + 6 * focus, y, K, 17, focus)
      }
    }
  }
}
function bpe(t) {
  const { u, draw, txt, hl, box, span } = view(t)
  const reveal = u(200, 200.87)
  const k = u(204, 206.89)
  const y = 458 - 195 * k
  put('bpe', 552, y, 87, t, 552.06, 554.9)
  put('byte', 1145, y, 75, t, 555.82, 559.18)
  const m = u(210, 211.98)
  const merge = u(215, 216.76)
  const word = draw('freq', 962, 711, 69, 206, 207.16, 1 - m)
  if (m) {
    const str = 'internationalization'
    const chars = [...str].map(ch => 'char_' + ch)
    const first = words(chars, 961, 553, 83, 15)
    const second = words(chars, 961, 553, 83, 5)
    const loc = first.map((p, j) => {
      const r = second[j]
      const f = lerp([p.x, p.y], [r.x, r.y], merge)
      const y = f[1] - ('litd'.includes(str[j]) ? 9 : 0)
      return { k: p.k, x: f[0], y, w: p.w, h: p.h, s: p.s }
    })
    for (let [j, p] of loc.entries()) {
      const a = E(m, j / 25, (j + 6) / 25)
      item(p, 1, -1, 0, a)
      const exposed = j !== 14 && j !== 15
      brackets(p, 622, 3.2, a * (1 - merge), C)
    }
    const pairs = Array.from(str.slice(1), (_, i) => str.slice(i, i + 2))
    const tally = pairs.reduce((a, v) => ((a[v] = (a[v] || 0) + 1), a), {})
    const common = Object.keys(tally).filter(z => tally[z] === max(...Object.values(tally)))
    const starts = []
    for (let z = 0; z < str.length - 1; z++) if (common.includes(str.slice(z, z + 2))) starts.push(z)
    if (merge > 0)
      for (let i of starts) {
        const j = common.indexOf(str.slice(i, i + 2))
        brackets(bounds(loc, i, i + 1), 622 + j * 33, 4.5, merge, ink[j])
      }
  }
}
function draw(t) {
  const { u, span } = view(t)
  if (t < 111.46) scope(1 - E(t, 110.13, 111.46), () => chain(t))
  span(40, 63.51, () => language(t))
  if (t > at(62.63) && t < 216.95) scope(1 - E(t, 215.83, 216.94), () => intl(t))
  if (t > 215.11 && t < 302.62) scope(1 - E(t, 300.72, 302.61), () => coined(t))
  if (t >= 299.21 && t < at(139)) vocab(t)
  if (t >= at(139) && t < 439.18) scope(1 - E(t, 438.47, 439.18), () => ids(t))
  if (t >= 436 && t < 490.13) scope(1 - E(t, 488.77, 490.13), () => more(t))
  if (t >= at(178) && t < 553.62) scope(1 - E(t, 552.36, 553.61), () => granularity(t))
  if (t >= at(200)) scope(u(200, 200.39), () => bpe(t))
}
module.exports = { init, draw, bpe }
