'use strict'
const {
  c,
  W,
  K,
  C,
  G,
  Y,
  P,
  L,
  M,
  O,
  box: rect,
  line,
  disk,
  stroke,
  scope,
  label,
  E,
  mix
} = require('./mdp.cjs')
const { sin, cos, PI } = Math
const ink = '#102134',
  steel = '#314663',
  sea = '#28769D'
// x,y is the point on the ground halfway between the two axles. Both
// joints drive rigid links. The odometer turns the wheels, not the camera.
function bot(
  x,
  y,
  s = 1,
  { lift = 0, look = 0, blink = 0, travel = 0, mood = 0, alpha = 1, open = 0.25 } = {}
) {
  scope(alpha, () => {
    c.translate(x, y)
    c.scale(s, s)
    const A = -2.37 + 0.85 * lift,
      H = -0.19 - 0.82 * lift,
      u = -42 + cos(A) * 85,
      v = -144 + sin(A) * 85,
      X = u + cos(H) * 131,
      D = v + sin(H) * 131
    function disc(x, y, r, col) {
      disk(x, y, r + 3, K)
      disk(x, y, r, col)
    }
    function link(x, y, u, v, w, co) {
      line(x, y, u, v, K, w + 8)
      line(x, y, u, v, co, w)
      line(x, y, u, v, ink, w * 0.29)
    }
    link(-42, -144, u, v, 29, Y)
    link(u, v, X, D, 25, C)
    disc(u, v, 22, W)
    disk(u, v, 14, ink)
    disk(u, v, 6, C)
    c.save()
    c.translate(X, D)
    c.rotate(H)
    for (let i of [-1, 1]) {
      let z = i * (12 + 16 * open)
      line(2, 0, 23, z, W, 9)
      line(23, z, 53, 0.71 * z, Y, 9)
      line(53, 0.71 * z, 55, 0.37 * z, W, 7)
    }
    c.restore()
    disc(X, D, 14, C)
    disk(X, D, 7, ink)
    rect(-87, -154, 169, 116, K, 1, 28)
    rect(-83, -150, 161, 109, W, 1, 24)
    rect(-76, -146, 142, 94, C, 1, 19)
    rect(-63, -135, 128, 75, ink, 1, 17)
    rect(-87, -108, 10, 33, Y, 1, 4)
    for (let i of [-1, 1]) {
      const m = i * 26 + look * 13,
        y = -101 + 4 * mood,
        h = 26 - 22 * blink
      rect(m - 7, y - h / 2, 15, h, mood < 0 ? O : W, 1, 7)
      if (mood < 0) line(m - 9, y - 18 - i * 4, m + 9, y - 18 + i * 4, O, 4)
    }
    c.beginPath()
    c.moveTo(-10, -78)
    c.quadraticCurveTo(0, -68 + 9 * mood, 11, -78)
    stroke(C, 4)
    rect(-102, -59, 204, 40, K, 1, 15)
    rect(-98, -56, 196, 32, Y, 1, 13)
    for (let i of [-1, 1]) {
      c.save()
      c.translate(i * 65, -29)
      c.rotate(travel / 29)
      disc(0, 0, 27, W)
      disk(0, 0, 22, steel)
      for (let j = 0; j < 5; j++) {
        c.rotate((2 * PI) / 5)
        line(7, 0, 18, 0, ink, 6)
      }
      disk(0, 0, 10, C)
      disk(0, 0, 5, ink)
      c.restore()
    }
  })
}
function tape(x, y, w = 1580, n = 10, draw = 1, goal = 0, number = 1) {
  const z = w / n
  scope(1, () => {
    c.beginPath()
    c.rect(x - w / 2 - 5, y - 86, w * draw + 10, 176)
    c.clip()
    for (let i = 0; i < n; i++) {
      const u = x - w / 2 + (i + 0.5) * z
      if (goal && i === 8) {
        scope(goal, () => {
          rect(u - z / 2 + 1, y - 67, z - 2, 134, '#102F26')
          c.beginPath()
          c.rect(u - z / 2 + 1, y - 67, z - 2, 134)
          c.clip()
          for (let j = -4; j <= 4; j++) line(u + j * 33 - 33, y + 71, u + j * 33 + 33, y - 71, G, 6)
        })
      }
      line(u + z / 2, y - 67, u + z / 2, y + 67, C, 3.7)
    }
    line(x - w / 2, y - 67, x - w / 2, y + 67, C, 3.7)
    for (let d of [-1, 1]) line(x - w / 2, y + d * 67, x + w / 2, y + d * 67, C, 4)
  })
  for (let i = 0; i < n; i++)
    label(
      i + 1,
      x - w / 2 + (i + 0.5) * z,
      y + 113,
      50,
      i === 8 && goal ? G : W,
      E(number, i / n, (i + 1) / n)
    )
  if (goal) label('goal', x - w / 2 + 8.5 * z, y - 114, 50, G, goal)
  return i => x - w / 2 + (i - 0.5) * z
}
module.exports = { bot, tape }
