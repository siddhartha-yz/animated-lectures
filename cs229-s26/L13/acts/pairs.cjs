'use strict'
// In the lecture i indexes the first view (column), j the second (row).
const {
  c,
  Y,
  C,
  G,
  L,
  O,
  W,
  P,
  M,
  R,
  mix,
  E,
  scope,
  at,
  view,
  init: load,
  row,
  render,
  item,
  move,
  put,
  line,
  trace,
  ray,
  dot,
  boxGrid,
  bounds,
  transit,
  frame
} = require('./rep.cjs')
const { sample } = require('./art.cjs')
async function init() {
  const terms = {
    simclr: ['\\text{SimCLR}', Y],
    aX: ['\\phi_\\theta(x)^{\\!\\top}', C],
    simxz: ['s(x,z)', W],
    cos: ['\\cos', W],
    ang: ['\\alpha', Y],
    prodxz: ['\\phi_\\theta(x)^\\top\\phi_\\theta(z)', W],
    unit: ['\\lVert\\phi_\\theta(x)\\rVert=\\lVert\\phi_\\theta(z)\\rVert=1', W],
    vd: ['\\vdots', M],
    dd: ['\\ddots', M],
    matS: ['S', W],
    Sij: ['S_{ij}', O, 0.08],
    Sii: ['S_{ii}', G, 0.08],
    exp: ['\\exp', W, 0.1],
    rho: ['\\rho_i', P, 0.16],
    log: ['\\log', W],
    other: ['\\sum_{j\\ne i}', L, 0.14],
    sum: ['\\sum_{i=1}^B', Y, -0.03],
    Lpre: ['\\mathcal{L}_{\\rm pre}(\\theta)', P],
    QA: ['?', Y],
    up: ['\\uparrow', G],
    down: ['\\downarrow', O],
    ipa: ['(i,j)', W]
  }
  for (const i of ['1', '2', 'i', 'j', 'B']) {
    const x = 'x^{(' + i + ')}'
    terms['raw' + i] = [x, W, -0.09]
    for (let k of ['h', 't']) {
      const col = k === 'h' ? C : L
      const v = (k === 'h' ? '\\hat ' : '\\tilde ') + x
      terms[k + i] = [v, col, -0.11]
      terms['p' + k + i] = ['\\phi_\\theta(' + v + ')', col, -0.06]
      if (k === 'h') terms['v' + i] = ['\\phi_\\theta(' + v + ')^{\\!\\top}', col, -0.06]
    }
  }
  await load(terms)
}
const labs = ['1', '2', 'dots', 'B']
const names = ['cat', 'plane', null, 'dog']
function tile(k, j, x, y, s = 1, A = 1, which = names) {
  if (j === 2) return put(k === 't' ? 'vd' : 'dots', x, y, 52 * s, 1, -1, 0, A)
  const opt =
    k === 'h' ? { crop: 0.74, cx: 1, cy: -1 } : k === 't' ? { crop: 0.74, cx: -1, cy: 1, flip: 1 } : {}
  sample(which[j], x, y, 129 * s, A, opt)
}
function matrix(x = 457, y = 494, s = 1) {
  const d = 143 * s
  const px = i => x + (i - 1.5) * d,
    py = j => y + (j - 1.5) * d
  const H = i => [px(i), y - 2.61 * d],
    T = j => [x - 2.63 * d, py(j)]
  const cell = (i, j) => [px(i), py(j)]
  const grid = (p = 1) => boxGrid(x - 2 * d, y - 2 * d, d * 4, d * 4, 4, 4, p, '#8199AF', 2.7)
  const caption = (k, j, v = labs[j]) => ({
    k: v === 'dots' ? (k === 'h' ? 'dots' : 'vd') : k + v,
    x: k === 'h' ? H(j)[0] : T(j)[0],
    y: k === 'h' ? H(j)[1] : T(j)[1],
    s: 48 * s
  })
  const heads = (a = 1, variable = 0) => {
    for (let k of ['h', 't'])
      for (let j = 0; j < 4; j++) {
        const q = caption(k, j)
        if (j === 1 || j === 3) {
          item(q, 1, -2, -1, (1 - variable) * a)
          item(caption(k, j, j === 1 ? 'i' : 'j'), 1, -2, -1, variable * a)
        } else item(q, 1, -2, -1, a)
      }
  }
  const slot = (i, j) => ({ x: px(i), y: py(j), w: d * 0.86, h: d * 0.85 })
  const col = i => ({ x: px(i), y, w: 0.89 * d, h: d * 3.9 })
  const across = j => ({ x, y: py(j), w: d * 3.9, h: d * 0.89 })
  const content = (a = 1, opt = {}) => {
    const { diag = 1, off = 1, letter = 0, selector = () => 1, omit = () => false } = opt
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++) {
        if (omit(i, j)) continue
        const p = a * selector(i, j)
        if (p <= 0) continue
        if (i === 2 || j === 2) {
          put(i === j ? 'dd' : i === 2 ? 'dots' : 'vd', ...cell(i, j), 40 * s, 1, -1, 0, p)
          continue
        }
        const u = i === j ? diag : off
        const color = i === j ? G : O
        const dir = i === j ? -1 : 1
        const lab = i === 1 && (j === 1 || j === 3) ? letter : 0
        ray(
          [px(i), py(j) - dir * d * 0.212],
          [px(i), py(j) + dir * d * 0.212],
          u,
          color,
          5 * s,
          16 * s,
          p * (1 - lab)
        )
        if (lab) put(j === 1 ? 'Sii' : 'Sij', ...cell(i, j), 42 * s, 1, -1, 0, p * lab)
      }
  }
  const base = (variable = 0, letter = 0) => {
    grid()
    heads(1, variable)
    content(1, { letter })
  }
  return { x, y, d, s, px, py, H, T, cell, grid, caption, heads, slot, col, across, content, base }
}
function prod(k, v, x, y, s, w) {
  return row('v' + k + ' pt' + v, x, y, s, w)
}
function formula(t, mode, X = 1210, Y0 = 454, scale = 1) {
  const { u } = view(t)
  const expanded = mode === 'long',
    con = mode === 'short'
  const size = (expanded ? 42 : 62) * scale
  let U = row(expanded ? 'exp left v i right'.replace('v i', 'vi pti') : 'exp left Sii right', 0, 0, size)
  let D = row(
    expanded
      ? 'exp left vi pti right plus other exp left vi ptj right'
      : 'exp left Sii right plus other exp left Sij right',
    0,
    0,
    size
  )
  const pref = row('rho eq sub log', 0, 0, (expanded ? 52 : 62) * scale)
  const w = bounds(D).w + size * 0.4,
    pw = bounds(pref).w
  const x = X + pw * 0.5 + 10 * scale
  function offset(ary, cx, cy) {
    for (let p of ary) {
      p.x += cx
      p.y += cy
    }
  }
  offset(U, x, Y0 - (expanded ? 47 : 61) * scale)
  offset(D, x, Y0 + (expanded ? 61 : 72) * scale)
  offset(pref, X - w / 2 - 10 * scale, Y0)
  const bar = (p = 1, alpha = 1) => trace([x - w / 2, Y0], [x + w / 2, Y0], p, W, 3.25 * scale, alpha)
  const all = () => {
    render(U)
    render(D)
    render(pref)
    bar()
  }
  return { U, D, pref, bar, x, y: Y0, w, all }
}
module.exports = { init, labs, names, tile, matrix, prod, formula }
