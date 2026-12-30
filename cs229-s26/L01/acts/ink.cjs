'use strict'
// Use the same single-stroke letters as the classroom annotations in L16.
const { c, mix, scope, stroke } = require('../../core/stage.cjs')
const alphabet = {
  c: [33, [[26, -25, 36, -43, 7, -37, 4, -17, 0, 7, 20, 1, 31, -9]]],
  u: [38, [[5, -33, -2, 5, 9, 13, 23, -14, 27, -22, 28, -29, 28, -33, 27, -9, 26, 6, 37, -5]]],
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
  n: [42, [[4, -32, 5, -24, 3, -6, 5, -1, 12, -22, 19, -38, 28, -34, 37, -30, 21, 7, 40, -6]]],
  e: [36, [[4, -16, 17, -14, 34, -27, 21, -35, 6, -41, -4, -8, 9, -2, 19, 3, 28, -3, 34, -10]]]
}
function points(P) {
  const a = [[P[0], P[1]]]
  if (P.length === 4) return a.concat([[P[2], P[3]]])
  for (let n = 2; n + 5 < P.length; n += 6) {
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
  if ((P.length - 2) % 6) a.push(P.slice(-2))
  return a
}
function hand(word, x, y, size, col, t, a, b) {
  const glyphs = Array.from(word, j => alphabet[j])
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
