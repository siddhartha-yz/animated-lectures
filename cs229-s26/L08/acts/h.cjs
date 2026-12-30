// cs229-s26-e08, English master. t=0 is 52:34.400. No added holds.
const {
  W,
  Y,
  C,
  B,
  P,
  G,
  K,
  cv,
  c,
  mix,
  E,
  win,
  pulse,
  arc,
  prep,
  tex,
  book,
  slot,
  formula,
  start,
  scope,
  stroke,
  disk,
  line,
  grad,
  ring,
  node,
  path,
  bez,
  curve,
  beam,
  tip,
  brace
} = require('../../core/stage.cjs')
const { Path2D } = require('@napi-rs/canvas')
const rows = '1in',
  cols = '1jm'
const D = x => '\\frac{\\partial J}{\\partial ' + x + '}'
const cls = (n, v) => '\\class{' + n + '}{' + v + '}'
async function init() {
  for (const [name, w, u, z] of [
    ['s', 'W_{ij}', 'u_i', 'z_j'],
    ['m', 'W', 'u', 'z^\\top']
  ])
    await prep(name, cls('a', D(w)) + cls('e', '=') + cls('b', D(u)) + cls('z', '\\,' + z), {
      a: Y,
      e: W,
      b: P,
      z: C
    })
  for (let [id, s, col] of [
    ['mm', cls('g', 'g(z)=') + cls('w', 'W') + cls('z', 'z') + cls('b', '+b'), { g: W, w: W, z: C, b: W }],
    ['J', 'J', W],
    ['f', 'f', W],
    ['W', 'W', W],
    ['ij', 'W_{ij}', Y],
    ['ink', 'W_{ij}', K],
    ['r', '\\mathrm{rank}\\ 1', W],
    ['one', '(\\textit{one example})', Y],
    ['vd', '\\vdots', W],
    ['hd', '\\cdots', W],
    ['dd', '\\ddots', W],
    ['i', 'i', P],
    ['j', 'j', C]
  ])
    await prep(id, s, col)
  for (let i of rows) {
    await prep('u' + i, 'u_' + i, W)
    await prep('d' + i, D('u_' + i), P)
    for (let j of cols) {
      let k = i + j
      await prep('w' + k, 'W_{' + k + '}', W)
      await prep('p' + k, cls('b', D('u_' + i)) + cls('z', '\\,z_' + j), {
        b: k == 'ij' ? K : W,
        z: k == 'ij' ? K : W
      })
    }
  }
  for (let j of cols) {
    await prep('z' + j, 'z_' + j, W)
    await prep('q' + j, 'z_' + j, C)
  }
}
const { drawWrite } = require('../../core/write.cjs')
const ramp = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)))
function write(id, x, y, s, t, a, b, alpha = 1) {
  const p = ramp(t, a, b)
  if (p <= 0 || alpha < 0.001) return
  if (p === 1) return tex(id, x, y, s, alpha)
  drawWrite(c, book.get(id), x, y, s, p, alpha * Math.min(1, 8 * p))
}
function pen(d, amount, col, w) {
  if (amount < 0.0001) return
  const p = new Path2D(d)
  c.strokeStyle = col
  c.lineWidth = w
  c.stroke(amount >= 1 ? p : p.trim(0, amount, false))
}
// Single-stroke handwriting, including the pen lifts visible on S08.
const letters = {
  H: [70, 'M12 3 Q10 42 5 75 M64 0 Q56 46 57 75 M3 40 Q34 37 68 36'],
  e: [48, 'M5 55 C20 55 41 45 35 36 C27 25 5 39 5 59 C5 80 27 79 44 63'],
  b: [46, 'M13 3 Q7 54 5 74 C9 40 37 20 40 46 C43 66 14 88 6 68'],
  i: [24, 'M10 36 Q3 74 10 74 Q15 76 21 68 M13 14 L14 11'],
  a: [51, 'M41 40 C19 12 -9 77 11 75 Q28 77 42 33 C32 68 34 83 48 68'],
  n: [50, 'M10 34 L4 75 C16 33 46 15 39 50 Q32 87 48 67'],
  r: [40, 'M8 33 L4 75 Q16 27 35 35'],
  u: [52, 'M10 33 C-8 109 32 66 42 32 Q30 90 49 68'],
  l: [24, 'M6 57 C21 34 26 -1 18 1 C5 7 -5 98 23 68']
}
function hebbian(t, x, y, s, alpha) {
  if (t < 3.18 || alpha <= 0) return
  scope(alpha, () => {
    c.translate(x - 277 * s, y - 38 * s)
    c.scale(s, s)
    c.transform(1, 0, -0.09, 1, 0, 0)
    const beats = [3.19, 3.96, 4.32, 4.84, 5.31, 5.64, 6.05, 6.51, 6.87, 7.21, 7.63, 7.99, 8.35]
    for (let [k, o] of [...'Hebbian rule'].entries()) {
      if (o == ' ') {
        c.translate(36, 0)
        continue
      }
      const [dx, d] = letters[o]
      pen(d, E(t, beats[k], beats[k + 1]), W, 5.6)
      c.translate(dx + 4, 0)
    }
  })
}
function partial(id, x, y, s, t, beats) {
  const progress = beats.map(([a, b]) => ramp(t, a, b))
  if (progress[2] === 1) return tex(id, x, y, s)
  drawWrite(c, book.get(id), x, y, s, progress, Math.min(1, 8 * progress[0]))
}
function bracket(mx, my, w, h, a) {
  for (let d of [-1, 1]) {
    let x = mx + d * w
    c.beginPath()
    c.moveTo(x - d * 22, my - h)
    c.lineTo(x, my - h)
    c.lineTo(x, my + h)
    c.lineTo(x - d * 22, my + h)
    stroke(W, 4, a)
  }
}
function draw(lectureTime, rest = false) {
  const t = lectureTime - 3154.4
  const e = (a, b) => E(t, a, b),
    hold = (a, b, d = 0.8) => win(t, a, b, d)
  const shift = e(11.35, 15.32),
    up = e(30.85, 34.98),
    sel = e(53.55, 55.75),
    leave = e(120.41, 122.31),
    move = e(126.3, 130.85),
    end = e(140.48, 146.37)
  const A = hold(76.13, 83.98, 1.15) + hold(105.32, 116.95, 1.38),
    Z = hold(83.28, 91.21, 1.38) + hold(115.94, 121.78, 1.24),
    H = hold(70, 76.91, 1.3) + hold(95, 100.82, 1.02)
  let fx = 960 - 506 * shift,
    fy = 337 + 9 * shift - 182 * up + 5 * move,
    sz = 163 - 51 * shift - 12 * up
  const pos = k => slot('s:' + k, fx, fy, sz)
  // On entry the professor has already derived this expression.
  for (let [k, q] of [
    ['a', H],
    ['e', 0],
    ['b', A],
    ['z', Z]
  ]) {
    const key = 's:' + k,
      [x, y] = pos(k)
    tex(
      key,
      x,
      y,
      sz * (1 + 0.076 * q),
      1 - (k === 'b' ? hold(124.65, 126.44, 0.53) : k === 'z' ? hold(122.84, 124.35, 0.5) : 0)
    )
  }
  hebbian(t, fx, 621 - 36 * shift, 1.33 - 0.37 * shift, 1 - e(30.7, 32.7))
  const xz = 1010 - 34 * sel,
    xu = 1486 + 33 * sel,
    mid = 456
  const z = k => [xz, mid + 285 * k + (1 - Math.abs(k)) * 110 * sel],
    u = k => [xu, mid + 285 * k - (1 - Math.abs(k)) * 108 * sel]
  const edge = (j, i) => path(z(j), u(i), 0.32),
    main = edge(0, 0)
  const focus = hold(91, 99.6, 1.8),
    toOut = e(76.3, 78.75)
  let place = [1248, 68]
  // Nodes and lines follow the marker. Secondary strands stand for elided coordinates.
  scope(1 - leave, () => {
    let gp = e(22.08, 23.74) * (1 - e(34.86, 36.67)),
      link = path([xz + 68, mid], [xu - 74, mid])
    curve(link, W, 4, gp, e(22.12, 23.66))
    tip(link, W, 16, gp, e(22.12, 23.66))
    let net = e(26.72, 28.41),
      join = [1716, mid]
    for (let k of [-1, 0, 1]) {
      let q = path([xu + 35, u(k)[1]], join, k == -1 ? 0.25 : 0.48)
      curve(q, G, 3.3, net * 0.87, net)
    }
    tip(path([xu + 48, mid], join), G, 15, net * (1 - sel), net)
    write('f', 1590, mid - 58, 59, t, 27, 28.33, 1 - e(52.54, 53.64))
    node(1780, mid, 57, G, e(28.1, 29.47), 0, e(28.1, 29.47))
    write('J', 1780, mid, 65, t, 28.45, 29.5)
    for (const [k, a, b] of [
      ['g', 32.31, 33.52],
      ['w', 32.97, 33.66],
      ['z', 33.08, 33.79],
      ['b', 33.17, 33.91]
    ]) {
      write('mm:' + k, ...slot('mm:' + k, 1248, 68, 63), 63, t, a, b, 1 - e(52.96, 54.29))
    }
    hebbian(t, ...place, 0.79, focus)
    if (t > 34.85) {
      for (let j = -6; j <= 6; j++)
        for (let i = -6; i <= 6; i++) {
          if (i % 6 && j % 6) continue
          const major = !(i % 6 || j % 6),
            q = edge(j / 6, i / 6),
            a =
              i == -6
                ? 35.06 + (6 - j) * 0.15
                : i == 6
                  ? 37.62 + (6 - j) * 0.167
                  : i == 0
                    ? 40.25 + (j + 6) * 0.193
                    : 41 + (6 + i) * 0.16
          const p = e(a, a + (major ? 0.69 : 0.88)),
            r = i == 0 ? A : 0,
            h = j == 0 ? Z : 0
          if (!p) continue
          if (j % 6 && i === 0) disk(...z(j / 6), 2.6, C, p * 0.6)
          if (i % 6 && j === 0) disk(...u(i / 6), 2.6, G, p * 0.6)
          curve(q, grad(xz, 0, xu, 0, C, G), major ? 3.6 : 1.95, (major ? 0.91 : 0.41) * (1 - 0.59 * sel), p)
          if (r + h > 0) curve(q, r ? P : C, major ? 5 : 2.85, (major ? 0.95 : 0.72) * Math.max(r, h))
        }
    }
    if (sel > 0) {
      curve(main, K, 14, 0.88, sel)
      curve(main, Y, 7.2 + H * 3.5, 1, sel)
      tip(main, Y, 15, sel, 0.89 * sel)
      for (let [a, b, color, rev] of [
        [61.8, 64.35, Y, 0],
        [66.1, 68.45, Y, 0],
        [77.1, 80.2, P, 1],
        [84.95, 87.98, C, 0],
        [97.35, 99.42, Y, 0],
        [108.86, 111.72, P, 1],
        [116.71, 119.83, C, 0]
      ])
        beam(rev ? [...main].reverse() : main, e(a, b), color, 1.62)
    }
    for (let side of [0, 1]) {
      const at = side ? u : z,
        ink = side ? G : C
      for (let k of [-1, 0, 1]) {
        const [x, y] = at(k),
          b = side ? [22.45, 54.37, 24.62][k + 1] : [15.38, 57.94, 18.72][k + 1],
          r = k ? 56 : 57 + 6 * sel,
          a = k ? e(b, b + 0.76) : e(41.53, 43.25),
          hot = k ? 0 : side ? A : Z
        node(x, y, r, ink, a, hot, k ? e(b, b + 0.87) : e(41.53, 43.25))
        write(
          side ? 'u' + rows[k + 1] : 'z' + cols[k + 1],
          x,
          y,
          66,
          t,
          b + 0.24,
          b + (k === 1 ? 1.78 : 1.34)
        )
      }
      for (let d of [-1, 1]) {
        const [x, y] = at(d * 0.5)
        for (let h = -1; h <= 1; h++)
          disk(
            x,
            y + 15 * h,
            3.8,
            ink,
            e((side ? 23.51 : 16.87) + 0.41 * d + 0.13 * h, (side ? 24 : 17.42) + 0.41 * d + 0.13 * h)
          )
      }
    }
    // A node carries u_i. Its derivative is drawn separately.
    let back = path([1680, 292], [1588, 345], 0.39)
    curve(back, P, 4, toOut, toOut)
    tip(back, P, 14, toOut, toOut)
    write('di', 1771, 279, 75, t, 76.3, 78.75)
  })
  const mx = 451 + 990 * move,
    my = 584 - 61 * move + 57 * hold(120.56, 128.8, 1.85),
    dx = 127 + 20 * move,
    dy = 92 + 32 * move,
    w = dx * 2.394,
    h = dy * 2.393
  const grid = (i, j) => [mx + (j - 2) * dx * 0.91, my + (i - 2) * dy * 0.91]
  const open = e(34.71, 36.65)
  if (open) {
    bracket(mx, my, w + 23, h + 8, open)
    if (t < 55) write('W', mx, my - h - 54, 61, t, 34.71, 36.11, 1 - e(52.75, 54.63))
    else write('W', mx, my - h - 54, 61, t, 129, 130.65, 1 - e(139.83, 141.43))
    write('i', mx - w - 59, my, 52, t, 55.39, 56.99, 1 - leave)
    write('j', mx, my - h - 48, 54, t, 58.64, 60.52, 1 - leave)
    let tint = grad(mx - w, my, mx + w, my, B, G)
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 5; j++) {
        const [x, y] = grid(i, j),
          rx = dx * 0.91 * (j % 2 ? 0.37 : 0.63),
          ry = dy * 0.91 * (i % 2 ? 0.37 : 0.63)
        const on = i == 2 && j == 2,
          init = e(34.9 + i * 1.08 + 0.115 * (4 - j), 35.79 + i * 1.08 + 0.115 * (4 - j)),
          hot = on ? sel : Math.max(i == 2 ? A : 0, j == 2 ? Z : 0)
        const index = rows[i / 2] + cols[j / 2],
          k = i % 2 && j % 2 ? 'dd' : i % 2 ? 'vd' : j % 2 ? 'hd' : null
        const rel = hold(151.1 + i * 0.36, 155.94 + i * 0.36, 1.23) * (i % 2 ? 0 : 1),
          vertical = j % 2 ? 0 : hold(158.31 + j * 1.73, 162.73 + j * 1.73, 1.28)
        let flip = e(141.25 + (i + j) * 0.29, 142.86 + (i + j) * 0.29)
        scope(init, () => {
          for (let [col, a] of [
            [tint, 0.82 - 0.3 * sel + 0.23 * end],
            [on ? Y : i == 2 ? P : C, hot],
            [P, 0.46 * rel * !on],
            [C, 0.62 * vertical * !on]
          ])
            scope(a, () => {
              c.fillStyle = col
              c.fillRect(x - rx, y - ry, rx * 2, ry * 2)
            })
          c.strokeStyle = W
          c.lineWidth = 1.55
          c.strokeRect(x - rx, y - ry, rx * 2, ry * 2)
          if (k) {
            tex(k, x, y, 34 + 8 * move)
            return
          }
          let alpha = 1 - E(flip, 0, 0.49)
          const born = 35.19 + i * 1.08 + 0.115 * (4 - j)
          write('w' + index, x, y, 51, t, born, born + 0.98, alpha * (on ? 1 - sel : 1))
          if (on) tex('ink', x, y, 52, alpha * sel)
          if (flip > 0.48) {
            const mark = 142.05 + (i + j) * 0.29
            for (let term of ['b', 'z']) {
              const key = 'p' + index + ':' + term,
                [a, b] = slot(key, x, y, 44)
              write(key, a, b, 44, t, mark + (term == 'z' ? 0.34 : 0), mark + (term == 'z' ? 1.23 : 0.95))
            }
          }
        })
      }
    let fin = bez(main, 0.52)
    if (t > 61.63 && t < 125) {
      const loc = [fin[0] - 33, fin[1] - 96]
      const a = e(61.65, 62.45) * (1 - leave)
      scope(a, () => {
        c.fillStyle = K
        c.beginPath()
        c.roundRect(loc[0] - 86, loc[1] - 50, 172, 100, 40)
        c.fill()
      })
      write('ij', ...loc, 83, t, 61.78, 63.73, a)
    }
  }
  // Carry the factors back into the scalar expression at the lecturer's pointing gesture.
  if (t > 120.41 && t < 126.44) {
    const [bx, by] = pos('b'),
      [zx, zy] = pos('z'),
      r = e(122.32, 125.01),
      p = e(124.83, 126.36),
      l = e(121.71, 124.26)
    tex(
      's:b',
      mix(1771, bx, r),
      mix(mix(279, 347, e(122.23, 124.1)), by, p),
      mix(mix(75, 52, e(122, 124)), sz, p),
      leave * (1 - e(125.91, 126.44))
    )
    tex('s:z', mix(xz, zx, l), mix(z(0)[1], zy, l), mix(66, sz, l), leave * (1 - e(123.84, 124.35)))
  }
  // The matrix equation uses one TeX layout. The fraction bars have their own pen beats.
  if (t >= 131) {
    let X = 456,
      F = 501,
      S = 114
    let spot = k => slot('m:' + k, X, F, S)
    let [x, y] = spot('a'),
      v = book.get('m:a'),
      rx = (v.w * S) / 2 + 19,
      ry = (v.h * S) / 2 + 20
    if (!rest) {
      partial('m:a', x, y, S, t, [
        [131.06, 131.98],
        [132.06, 132.4],
        [132.46, 133.63]
      ])
      let d =
        'M' +
        (x + rx - 28) +
        ' ' +
        (y - ry) +
        ' h' +
        (-2 * rx + 56) +
        ' q-28 0 -28 28 v' +
        (2 * ry - 56) +
        ' q0 28 28 28 h' +
        (2 * rx - 56) +
        ' q28 0 28 -28 v' +
        (-2 * ry + 56) +
        ' q0 -28 -28 -28'
      pen(d, e(133.68, 135.09), W, 3.6)
      write('m:e', ...spot('e'), S, t, 135.3, 135.76)
      partial('m:b', ...spot('b'), S, t, [
        [136.27, 136.99],
        [137.04, 137.29],
        [137.31, 138.23]
      ])
      if (t >= 139.77) tex('m:z', ...spot('z'), S)
      else if (t >= 138.64)
        drawWrite(c, book.get('m:z'), ...spot('z'), S, [ramp(t, 138.64, 139.14), ramp(t, 139.13, 139.77)], 1)
    }
    const hidden = hold(173.48, 179.7, 0.61),
      rank = e(147.06, 147.99) * (1 - hidden)
    if (rank) {
      line(x, y + ry + 12, x, mix(y + ry + 12, 735, rank), W, 3, rank)
      tip(
        [
          [x, 668],
          [x, 674],
          [x, 685],
          [x, mix(695, 735, rank)]
        ],
        W,
        14,
        rank
      )
      write('r', x, 790, 65, t, 148.54, 149.96, 1 - hidden)
    }
    write('one', 551, 790, 57, t, 151.27, 152.88, 1 - hidden)
    if (t > 140.48) {
      for (let i = 0; i < 3; i++) {
        let [gx, gy] = grid(i * 2, i * 2)
        const v = hold(151.1 + i * 0.72, 155.94 + i * 0.72, 1.23),
          z = hold(158.31 + i * 3.46, 162.73 + i * 3.46, 1.28)
        write('d' + rows[i], mx - w - 126, gy, 62 + 6 * v, t, 140.55 + i * 0.45, 142.68 + i * 0.45)
        write('q' + cols[i], gx, my - h - 81, 65 + 8 * z, t, 141.1 + i * 0.43, 143.13 + i * 0.43)
      }
      for (let k of [-1, 1]) {
        tex('vd', mx - w - 126, my + k * dy * 0.91, 39, end)
        tex('hd', mx + k * dx * 0.91, my - h - 81, 43, end)
      }
    }
  }
}

module.exports = { init, draw }
