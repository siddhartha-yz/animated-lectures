'use strict'
// A single set of illustrations for the objects in Lecture 13. A character
// used as an input is frozen across views, so that crops really do correspond.
const { c, W, K, G, B, C, P, Y, L, M, O, R, line, stroke, disk, scope, seeded } = require('./rep.cjs')
const { PI, sin, cos, max, min } = Math
const ivory = '#FFF1CC',
  ginger = '#FFAD40',
  cocoa = '#7A3818',
  salmon = '#FF8FA5',
  sky = '#A0E3F5',
  navy = '#284783'
function oval(x, y, rx, ry, col, rot = 0) {
  c.beginPath()
  c.ellipse(x, y, rx, ry, rot, 0, 2 * PI)
  c.fillStyle = col
  c.fill()
}
function shape(col, ...v) {
  c.beginPath()
  c.moveTo(...v[0])
  for (let p of v.slice(1))
    if (p.length === 6) c.bezierCurveTo(...p)
    else if (p.length === 4) c.quadraticCurveTo(...p)
    else c.lineTo(...p)
  c.closePath()
  c.fillStyle = col
  c.fill()
}
function eye(x, y, blink, look, col) {
  c.save()
  c.translate(x, y)
  c.scale(1, max(0.07, 1 - blink))
  oval(0, 0, 14, 17, K)
  oval(0, -1, 12, 14, col)
  oval(3 * look, -1, 6, 13, K)
  disk(3 * look - 4, -8, 3.6, W)
  c.restore()
}
function pet(x, y, s, style = 0, blink = 0, look = 0) {
  const dog = style === 2,
    persian = style === 3,
    grey = style === 1,
    fur = dog ? '#C37340' : persian ? '#F4E4C4' : grey ? '#A7BBD3' : ginger
  const trim = dog ? '#5F2919' : persian ? '#906853' : grey ? '#4F627F' : '#BE5122'
  c.save()
  c.translate(x, y)
  c.scale(s, s)
  for (let sign of [1, -1]) {
    c.save()
    c.scale(sign, 1)
    if (dog) shape(trim, [36, -57], [69, -95, 117, -46, 100, 19], [93, 54, 64, 33, 57, 25])
    else {
      shape(fur, [20, -56], [68, -105, 81, -101, 78, -80], [78, -34], [73, 2])
      shape(salmon, [43, -57], [68, -88, 70, -87, 69, -81], [68, -38])
    }
    c.restore()
  }
  if (persian) {
    for (let j = 0; j < 26; j++) {
      let a = (2 * PI * j) / 26
      disk(69 * cos(a), 65 * sin(a), 19 + 4 * cos(5 * a), fur)
    }
  }
  oval(0, 3, 80, 73, fur)
  if (dog) {
    shape(ivory, [-10, -68], [-9, -13, -53, 3, -44, 41], [-27, 87, 28, 87, 44, 41], [53, 3, 9, -13, 10, -68])
  } else {
    for (let i of [-1, 0, 1])
      shape(trim, [19 * i - 6, -65 + 4 * abs(i)], [19 * i + 6, -65 + 4 * abs(i)], [14 * i, -39 + 10 * abs(i)])
    for (let i of [1, -1])
      for (let j of [0, 1]) shape(trim, [i * 78, 5 + j * 13], [i * 75, 15 + j * 13], [i * 53, 11 + j * 8])
  }
  const nose = dog ? 11 : 7
  for (let i of [-1, 1]) {
    eye(i * 31, -9, blink, look, dog ? ivory : grey ? Y : G)
    oval(i * 16, 32, 24, 20, ivory)
    if (!dog) for (let j of [-1, 0, 1]) line(i * 44, 30 + 6 * j, i * 97, 29 + 19 * j, W, 2.8)
    c.beginPath()
    c.arc(i * 10, 28, 10, 0, PI)
    stroke(K, 3)
  }
  shape(dog ? K : '#9C3447', [-nose, 19], [0, 14, nose, 19], [0, 31])
  c.restore()
}
function plane(x, y, s, alternate = 0) {
  const shell = alternate ? '#F5FAFF' : sky,
    edge = alternate ? O : B
  c.save()
  c.translate(x, y)
  c.rotate(alternate ? 0.06 : -0.23)
  c.scale(s, s)
  shape(edge, [-35, -3], [-58, -84], [-33, -84], [30, -8], [30, 8], [-33, 84], [-58, 84], [-35, 3])
  shape(edge, [-76, -4], [-93, -35], [-79, -35], [-49, -4], [-49, 4], [-79, 35], [-93, 35], [-76, 4])
  shape(shell, [-99, 0], [-70, -15, 40, -15, 65, -13], [100, -11, 120, 0, 95, 8], [65, 19, -59, 13, -99, 0])
  shape(navy, [62, -10], [80, -7, 81, 7, 62, 10], [58, 0])
  for (let i = 0; i < 8; i++) disk(-37 + 10 * i, 0, 2.6, navy)
  c.restore()
}
function ball(x, y, s) {
  c.save()
  c.translate(x, y)
  c.scale(s, s)
  disk(0, 0, 51, W)
  c.beginPath()
  c.arc(0, 0, 51, 0, 2 * PI)
  c.clip()
  for (let k = -1; k < 5; k++) {
    const a = (2 * PI * k) / 5
    const h = k < 0 ? 0 : 53
    const pts = Array.from({ length: 5 }, (_, j) => {
      const p = (2 * PI * j) / 5 + (k < 0 ? 0 : a - PI)
      return [h * cos(a) + 17 * cos(p), h * sin(a) + 17 * sin(p)]
    })
    shape('#202944', ...pts)
    if (k >= 0) line(0, 0, 53 * cos(a), 53 * sin(a), '#202944', 3)
  }
  c.restore()
}
const { abs } = Math
function object(name, x, y, s = 1, A = 1, look = 0, blink = 0) {
  scope(A, () => {
    if (['cat', 'cat2', 'dog', 'persian'].includes(name))
      pet(x, y, s, ['cat', 'cat2', 'dog', 'persian'].indexOf(name), blink, look)
    if (name === 'plane' || name === 'plane2') plane(x, y, s, name === 'plane2')
    if (name === 'ball') ball(x, y, s)
  })
}
// The two corner crops start with the same artwork and the same coordinates.
// cx,cy are the corner signs in the unit image; crop is the retained width.
function sample(name, x, y, w, A = 1, opt = {}) {
  const { cx = 0, cy = 0, crop = 1, flip = 0, dx = 0, dy = 0, mono = 0, shift = 0, noise = 0, blur = 0 } = opt
  scope(A, () => {
    c.translate(x, y)
    c.scale(w / 300, w / 300)
    if (abs(1 - 2 * flip) < 0.009) return
    c.scale(1 - 2 * flip, 1)
    c.beginPath()
    c.rect(-150, -150, 300, 300)
    c.clip()
    c.scale(1 / crop, 1 / crop)
    c.translate(-cx * 150 * (1 - crop), -cy * 150 * (1 - crop))
    c.fillStyle = shift ? '#293C6B' : '#244D65'
    c.fillRect(-150, -150, 300, 300)
    shape('#267562', [-150, 124], [-68, 58, 78, 44, 150, 68], [150, 150], [-150, 150])
    if (blur > 0) c.filter = 'blur(' + Math.max(0.1, (blur * w) / 55) + 'px)'
    object(name, dx, dy, 1.13)
    c.filter = 'none'
    if (noise > 0) {
      const rand = seeded(13)
      for (let j = 0; j < 516; j++) {
        c.globalAlpha = A * noise * (0.15 + 0.48 * rand())
        c.fillStyle = rand() > 0.5 ? W : K
        c.fillRect(300 * (rand() - 0.5), 300 * (rand() - 0.5), 2.7, 2.7)
      }
    }
    if (mono > 0) {
      c.globalAlpha = mono * A
      c.globalCompositeOperation = 'saturation'
      c.fillStyle = '#888'
      c.fillRect(-150, -150, 300, 300)
    }
  })
}
module.exports = { eye, pet, object, sample, ball, oval, shape }
