'use strict'
const { c, W, Y, C, P, G, K, stroke, disk, line } = require('../../core/stage.cjs')
function ell(x, y, rx, ry, col, a = 0) {
  c.beginPath()
  c.ellipse(x, y, rx, ry, a, 0, 2 * Math.PI)
  c.fillStyle = col
  c.fill()
}
function eye(x, y, b, f, r) {
  c.save()
  c.translate(x, y)
  c.scale(1, 1 - 0.85 * b)
  disk(0, 0, r, W)
  disk(4 * f, 0, r * 0.72, K)
  disk(4 * f - r * 0.2, -r * 0.33, r * 0.2, W)
  c.restore()
}
function cat(x, y, s = 1, blink = 0, look = 0) {
  c.save()
  c.translate(x, y + 10 * s)
  c.scale(s, s)
  for (let i of [-1, 1]) {
    c.save()
    c.scale(i, 1)
    c.beginPath()
    c.moveTo(18, -55)
    c.lineTo(80, -107)
    c.lineTo(75, -17)
    c.fillStyle = Y
    c.fill()
    c.beginPath()
    c.moveTo(42, -59)
    c.lineTo(70, -87)
    c.lineTo(66, -35)
    c.fillStyle = P
    c.fill()
    c.restore()
  }
  ell(0, 0, 80, 73, Y)
  for (let i of [-1, 1]) {
    eye(i * 31, -13, blink, look, 13)
    for (let j = -1; j < 2; j++) line(41 * i, 24 + j * 8, 104 * i, 26 + j * 20, W, 3)
    c.beginPath()
    c.arc(i * 11, 28, 11, 0, Math.PI)
    stroke(K, 4)
  }
  disk(0, 17, 8, K)
  c.restore()
}
function elephant(x, y, s = 1, blink = 0, look = 0) {
  c.save()
  c.translate(x, y - 10 * s)
  c.scale(s, s)
  for (let i of [-1, 1]) {
    ell(74 * i, 0, 43, 73, '#2787ba', i * 0.16)
    ell(74 * i, 1, 31, 57, '#a2b7ee', i * 0.16)
  }
  ell(0, -12, 68, 83, C)
  for (let i of [-1, 1]) {
    eye(i * 30, -10, blink, look, 13)
    c.save()
    c.scale(i, 1)
    c.beginPath()
    c.moveTo(27, 35)
    c.quadraticCurveTo(40, 68, 66, 61)
    c.quadraticCurveTo(43, 82, 19, 55)
    c.fillStyle = W
    c.fill()
    c.restore()
  }
  c.beginPath()
  c.moveTo(0, 30)
  c.bezierCurveTo(4, 72, -6, 118, 49 + look * 5, 90)
  stroke(C, 31)
  for (let i = 0; i < 3; i++) line(-10, 39 + 12 * i, 11, 41 + 12 * i, '#23759a', 3.6)
  ell(49 + look * 5, 90, 7, 10, '#267daa', 0.98)
  c.restore()
}
module.exports = { cat, elephant }
