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
  circuit,
  net,
  sumLoss
} = require('./circuit.cjs')
const extra = {
  iff: [T`\longleftrightarrow`, M],
  prop: [T`\propto`, M],
  p1: [T`\frac{\partial f}{\partial x_1}`, P],
  pl: [T`\frac{\partial f}{\partial x_\ell}`, P],
  params: [T`\text{\# parameters}`, Y],
  Op: [T`O(\text{\# parameters})`, Y],
  Od: [T`O(d^2)`, Y],
  sg: [T`\nabla f`, P],
  wij: [T`W_{ij}`, Y, 0.05],
  wj: [T`w_j`, Y, 0.05],
  xj: [T`x_j`, C, 0.06],
  ui: ['u_i', W, 0.07],
  accum: [T`\sum_{j=1}^d`, W],
  wx: [T`Wx`, Y],
  wu: [T`\sigma(u)`, G],
  half: [T`\vdots`, M]
}
async function init() {
  await load(extra)
}
function theorem(t) {
  const open = E(t, 399.71, 406.81),
    shrink = E(t, 422.47, 428.55),
    recall = E(t, 447.41, 451.38),
    focus = E(t, 473.84, 479.9)
  const pass = E(t, 570.86, 572)
  const x = 584 - 66 * open - 2 * pass,
    y = 474 - 78 * open + 51 * recall
  const fore =
    3 * (E(t, 446.16, 455.8) - E(t, 464.04, 470.37) + E(t, 542.66, 549.19)) * (1 - E(t, 570.11, 570.84))
  const back = 3 * E(t, 552, 561.21) * (1 - pass)
  const k = 0.89 - 0.135 * open
  const group = t >= 439.83 && t < 444.12 ? [4, 5, 6].slice(0, 1 + Math.floor((t - 439.83) / 0.96)) : []
  const p = circuit(t, x, y, k, { fore, back, group })
  // Keep the graph in place. Carry the output to the right after the
  // theorem has disappeared, instead of writing another f on top of it.
  output(t, p[7][0], p[7][1] - 74)
  scope(1 - E(t, 570.85, 571.88), () => {
    scope(1 - E(t, 399.47, 404.82), () => {
      const dy = -140 * open
      eq('left x1 plus x2 right times x3', 1430, 329 + dy, 79, 1, -2, -1, 1, 733)
      eq('left x1 plus x2 right plus x4', 1430, 580 + dy, 79, 1, -2, -1, 1, 733)
    })
    const center = 1370
    note('Theorem', center - 118, 398 - 282 * shrink, 67 - 14 * shrink, W, t, 407.72, 410.01, 1 - recall)
    note('(informal)', center + 157, 398 - 282 * shrink, 64 - 15 * shrink, M, t, 410.26, 414.31, 1 - recall)
    note(
      'Differentiable circuit',
      center,
      375 - 185 * recall,
      65,
      W,
      t,
      424.52,
      433.93,
      1 - E(t, 473.45, 475.41)
    )
    note('Size', center - 53, 517 - 210 * recall - 160 * focus, 58, M, t, 435.11, 437.34)
    put('N', center + 69, 511 - 210 * recall - 160 * focus, 78, t, 437.16, 438.72)
    const dy = 100 * focus
    note('Real-valued', center, 467 - dy, 60, W, t, 449.81, 456.07, 1 - E(t, 460.88, 462.44))
    mark({ x: p[7][0], y: p[7][1], w: 31, h: 31 }, t, 455, 461, C, 12)
    const f = row('f colon rd to real', center, 493 - 178 * focus, 82)
    render(f, t, 462.44, 470.2)
    under(f[2], t, 491.55, 497.82, C)
    const low = E(t, 505.35, 510.74)
    note('Gradient', center, 519, 61, P, t, 477.66, 482.6, 1 - E(t, 482.61, 483.79))
    const d = row('df in rd', center, 511 - 32 * low, 81)
    item(d[0], t, 483.54, 486.65)
    render(d.slice(1), t, 502.9, 505.96)
    under(d[2], t, 505.28, 510.86, C)
    per(t, 497.79, 506.32, () => {
      eq('left p1 comma dots comma pl right', center, 715, 57, t, 498.81, 502.89)
    })
    const cost = E(t, 521.8, 525.83)
    note('Time', center - 100, 696 - 69 * cost, 53, M, t, 508.85, 516.88)
    put('On', center + 105, 696 - 69 * cost, 67, t, 517.33, 519.82)
    note('Circuit size', center - 173, 768, 53, M, t, 522.81, 530.1)
    put('On', center + 105, 768, 67, t, 530.3, 532.48)
    per(t, 535.82, 545.29, () => {
      const a = p[4]
      put('O1', a[0] - 145, a[1], 52, t, 537.72, 540.64)
      mark({ x: a[0], y: a[1], w: 80, h: 80 }, t, 536.07, 543.42, Y, 10)
    })
    under(bounds(f), t, 544, 550.13, G)
    under(d[0], t, 555.01, 562.18, P)
    per(t, 546.53, 572.36, () => eq('fn to On', 532, 789, 65, t, 547.22, 550.54))
    under({ x: center + 105, y: 627, w: 180, h: 61 }, t, 557.2, 562.43, P)
    under({ x: center + 105, y: 768, w: 180, h: 61 }, t, 563.12, 568.98, Y)
  })
}
function output(t, x, y) {
  const u = E(t, 571.55, 573.83)
  put('fn', mix(x, 1215, u), mix(y, 354, u), mix(65, 77, u), t, 462.88, 465.17)
}
// Fade the assembled graph as one object. Fading each disk separately
// reveals the wire through the operator at the centre of the node.
function retireCircuit(t, x, y, k, u, opt = {}) {
  if (u >= 1) return
  circuit(t, x, y, k, opt)
  if (u > 0)
    scope(u, () => {
      c.fillStyle = K
      c.fillRect(60, 120, 875, 620)
    })
}
function gates(t) {
  const forward = 3 * E(t, 572, 582) - 3 * E(t, 590.2, 592.82) + 3 * E(t, 595.17, 598.41)
  const back = 3 * E(t, 583.18, 586.38) - 3 * E(t, 589.23, 591.45) + 3 * E(t, 598.57, 601.22)
  const x = 516,
    y = 447
  const turn = E(t, 602.16, 603.55),
    hint = win(t, 603.62, 620.88, 1.14)
  retireCircuit(t, x, y, 0.755, E(t, 601.5, 602.84), { fore: forward, back })
  scope(turn, () => {
    net(t, x, 447 - 135 * hint, 0.767, 4.21 * E(t, 601.85, 605.32), 4.4 * E(t, 626.17, 629.42))
    if (hint)
      scope(hint, () => {
        const g = row('ui eq accum wij xj', x, 638, 64)
        render(g, t, 604.15, 609.53)
        put('wu', x, 806, 71, t, 610.03, 612.42)
      })
  })
  const fx = 1391,
    fy = 220,
    by = 554
  note('Forward pass', fx, fy, 59, G, t, 575.52, 579.23)
  note('Backward pass', fx, by, 59, P, t, 583.31, 586.72)
  output(t, x + 113 * 0.755, y - 318 * 0.755 - 74)
  put('df', fx - 176, by + 134, 77, t, 582.84, 586.1)
  for (const [j, row] of [
    [0, fy],
    [1, by]
  ]) {
    const a = [592.99, 593.75][j],
      r = E(t, a, a + 1.31)
    arrow(fx - 27, row + 134, fx - 27 + 90 * r, row + 134, j ? P : G, 5, r, 14)
    put('On', fx + 208, row + 134, 77, t, a + 1.05, a + 2.52)
    under({ x: fx + 208, y: row + 134, w: 180, h: 75 }, t, [595.8, 598.86][j], [599.14, 601.85][j], j ? P : G)
    under({ x: fx - 176, y: row + 134, w: 165, h: 68 }, t, [621.5, 626.68][j], [625.89, 629.93][j], j ? P : G)
  }
}
function matrix(t, x, y) {
  // Symbolic grid; no numerical d is selected. The gaps in both axes are ellipses.
  const space = 62,
    start = x - 309,
    top = y - 122
  const show = E(t, 690.12, 693.71)
  const scan = E(t, 698.4, 702.82),
    raw = scan * 4.99
  const col = E(t, 697.7, 699.4)
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 5; j++) {
      const r = E(show, (i * 5 + j) / 31, (i * 5 + j + 5) / 31)
      const u = start + j * space,
        v = top + i * space
      if (i === 3 || j === 3) {
        put(i === 3 ? 'half' : 'dots', u, v, 29, t, 691 + j * 0.3, 691.9 + j * 0.3, r)
      } else {
        const bright = scan > 0 && i === Math.floor(raw)
        disk(u, v, 13, bright ? W : Y, r)
      }
    }
  function brackets(u, v, w, h, col, a) {
    for (const d of [1, -1]) {
      const z = u + (d * w) / 2
      line(z - d * 17, v - h / 2, z, v - h / 2, col, 4, a)
      line(z, v - h / 2, z, v + h / 2, col, 4, a)
      line(z - d * 17, v + h / 2, z, v + h / 2, col, 4, a)
    }
  }
  brackets(start + 124, y, 309, 314, W, show)
  const a = E(t, 692.15, 694.93)
  put('d', start + 124, top - 118, 59, t, 692.31, 693.72)
  put('d', start - 95, y, 59, t, 693.19, 694.9)
  brace(start + 124, top - 58, 302, -19, C, a)
  scope(col, () => {
    brackets(x + 94, y, 80, 314, C, 1)
    brackets(x + 329, y, 80, 314, W, E(t, 698.98, 699.93))
    for (let i = 0; i < 5; i++) {
      const v = top + space * i,
        alpha = E(scan, i / 5, (i + 1) / 5)
      if (i === 3) {
        put('half', x + 94, v, 31)
        put('half', x + 329, v, 31, 1, -2, -1, alpha)
      } else {
        disk(x + 94, v, 13, C)
        disk(x + 329, v, 13, W, alpha)
      }
    }
    put('eq', x + 211, y, 62)
  })
  const title = row('d2', x - 185, y + 243, 62)
  render(title, t, 695.47, 697.8)
  put('Od', x + 206, y + 243, 62, t, 701.78, 703.79)
}
function bridge(t) {
  const left = E(t, 658.7, 662.03),
    above = E(t, 716.12, 719.96)
  const x = 960 - 435 * left,
    y = 464 - 119 * above
  const f = row('f iff Ji theta', x, y, 90)
  render(f, t, 638.73, 648.42)
  const input = row('x iff t', x, y - 182, 90)
  render(input, t, 648.83, 652.9)
  const upper = E(t, 680.54, 685.32)
  // Keep the left correspondences while clearing the first matrix row
  // before its space is used by the parameter count again.
  const grid = E(t, 690.02, 690.75) - E(t, 704, 705.54)
  const names = 1 - E(t, 688.22, 690.02) + E(t, 705.54, 706.98)
  const rx = 1380
  if (grid) scope(grid, () => matrix(t, rx, 404))
  scope(names, () => {
    eq('ell colon params', rx, 377 - 132 * upper, 72, t, 660.96, 665.58)
    if (t > 678) {
      const r = E(t, 704.33, 706.89)
      scope(t > 704 ? 0 : 1 - r, () => eq('N prop ell', rx, 466, 88, t, 681.39, 686.86))
      eq('N prop params', rx, 466, 69, t, 706.73, 714.25)
    }
  })
  under(input[2], t, 653.59, 658.03, Y)
  under(f[3], t, 665.49, 668.82, Y)
  scope(win(t, 667, 687, 1.5), () => net(t, x, 703, 0.574, 4.4 * E(t, 668, 676)))
  const d = row('sg iff dJi', x, 563, 76)
  render(d, t, 717.61, 725.9)
  under(d[2], t, 726.82, 744.12, P)
  const r = E(t, 728.71, 731.09)
  arrow(879, 590, 879 + 169 * r, 590 + 89 * r, P, 5, r, 17)
  note('Time', 1170, 681, 56, M, t, 730.53, 732.57)
  put('On', 1437, 681, 72, t, 732.47, 734.37)
  eq('eq Op', 1516, 797, 61, t, 735, 738.21)
  under(bounds(f, 2, 3), t, 737.55, 743.53, G)
  under({ x: 1577, y: 797, w: 416, h: 65 }, t, 744.16, 749.91, Y)
}
function close(t) {
  const toNet = E(t, 765.92, 767.95)
  retireCircuit(t, 520, 473, 0.743, E(t, 764.38, 766.83), {
    fore: 3 * E(t, 755.02, 758.42),
    back: 3 * E(t, 758.45, 762.78)
  })
  scope(toNet, () => net(t, 520, 455, 0.733, 4.4 * E(t, 765.65, 768.83), 4.54 * E(t, 768.69, 772.92)))
  const x = 1382
  eq('f colon rd to real', x, 247, 79)
  eq('df in rd', x, 466, 79)
  eq('fn to On', x, 681, 65, t, 754.41, 757.42)
  eq('df to On', x, 808, 65, t, 757.66, 760.98)
}
function draw(t) {
  if (t < 572) per(t, 393, 573, theorem, 0.87)
  else per(t, 571.12, 639.12, gates, 0.86)
  per(t, 631.45, 754.81, bridge, 0.72)
  per(t, 754.42, 776, close, 0.69)
}
module.exports = { init, draw }
