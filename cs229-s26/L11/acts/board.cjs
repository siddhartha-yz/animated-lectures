'use strict'
const { c, W, G, C, Y, L, mix, E, scope, stroke } = require('./process.cjs')
// Single-stroke lettering of the lecturer's opening "Diffusion model".
// Stroke coordinates in pen units, grouped by letter and timed by word.
const alphabet = {
  D: [
    53,
    [
      [7, -58, 9, 2],
      [-4, -51, 5, -69, 54, -68, 49, -35, 46, -8, 17, 0, 2, 0]
    ]
  ],
  i: [
    18,
    [
      [6, -32, 3, -2, 7, 5, 16, -3, 19, -9],
      [7, -48, 8, -48]
    ]
  ],
  f: [
    29,
    [
      [1, 17, 8, 5, 3, -58, 19, -63, 26, -66, 31, -61, 26, -55],
      [-3, -32, 26, -33]
    ]
  ],
  u: [38, [[3, -33, 1, -4, 4, 6, 19, -2, 26, -20, 29, -32, 27, -2, 31, 1, 37, -6]]],
  s: [30, [[25, -30, 19, -39, 5, -33, 5, -25, 4, -18, 27, -16, 25, -7, 23, 2, 6, 3, 0, -5]]],
  o: [
    38,
    [
      [
        22, -34, 4, -32, -3, -2, 12, -1, 30, 0, 37, -24, 25, -33, 21, -37, 14, -30, 23, -26, 27, -23, 34, -24,
        37, -26
      ]
    ]
  ],
  n: [42, [[5, -33, 4, -1, 8, -20, 22, -39, 29, -34, 37, -30, 23, 9, 42, -5]]],
  m: [
    59,
    [
      [
        4, -36, 3, -1, 8, -26, 20, -39, 25, -33, 30, -29, 21, -2, 25, -1, 28, -26, 44, -42, 49, -32, 53, -23,
        42, 9, 58, -4
      ]
    ]
  ],
  d: [
    40,
    [
      [
        30, -30, 11, -43, -2, -16, 5, -4, 11, 7, 27, -9, 30, -22, 32, -35, 38, -69, 33, -66, 29, -63, 24, 14,
        39, -5
      ]
    ]
  ],
  e: [36, [[4, -16, 17, -14, 34, -27, 21, -35, 6, -41, -4, -8, 9, -2, 19, 3, 28, -3, 34, -10]]],
  l: [20, [[3, -9, 21, -41, 18, -69, 10, -66, 2, -63, -3, 21, 20, -6]]]
}
function points(P) {
  const a = [[P[0], P[1]]]
  if (P.length === 4) return a.concat([[P[2], P[3]]])
  for (let n = 2; n < P.length; n += 6) {
    const p = a.at(-1)
    for (let j = 1; j <= 24; j++) {
      const t = j / 24,
        r = 1 - t
      a.push(
        [0, 1].map(
          k =>
            r * r * r * p[k] +
            3 * r * r * t * P[n + k] +
            3 * r * t * t * P[n + 2 + k] +
            t * t * t * P[n + 4 + k]
        )
      )
    }
  }
  return a
}
function hand(word, x, y, size, col, t, a, b) {
  const glyphs = Array.from(word, j => alphabet[j] || [30, []])
  const total = glyphs.reduce((s, v) => s + v[0], 0)
  let z = total * Math.max(0, Math.min(1, (t - a) / (b - a))),
    p = -0.5 * total
  scope(1, () => {
    c.translate(x, y)
    c.scale(size / 65, size / 65)
    c.transform(1, -0.018, -0.09, 1, 0, 0)
    for (const [w, ss] of glyphs) {
      const r = ss.length > 1 ? 0.78 : 1
      ss.forEach((v, j) => {
        const f = j === 0 ? z / (w * r) : (z / w - r) / (1 - r)
        if (f <= 0) return
        const a = points(v)
        c.beginPath()
        for (let i = 0; i < a.length; i++) {
          let k = Math.min(i, f * (a.length - 1)),
            l = Math.floor(k),
            u = Math.ceil(k)
          c.lineTo(p + mix(a[l][0], a[u][0], k - l), mix(a[l][1], a[u][1], k - l))
          if (k < i) break
        }
        stroke(col, 4.2)
      })
      p += w
      z -= w
    }
  })
}
module.exports = { hand }
