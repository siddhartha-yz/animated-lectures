// One act per process. Each act owns formula names, canvas resources and scratch buffers.
const {cv, c, start, E} = require('./stage.cjs')
const black = Buffer.alloc(1920 * 190 * 4, Buffer.from([0, 0, 0, 255]))

async function renderer(lecture, act) {
  const section = lecture.acts.find(s => s.act === act)
  if (!section || !/^[a-h]$/.test(act)) throw Error('Invalid act ' + act)
  const scene = require('../' + lecture.id + '/acts/' + act + '.cjs')
  await scene.init()
  const [first, last] = lecture.sourceFrames
  return function draw(frame) {
    if (!Number.isInteger(frame) || frame < section.start || frame >= section.end) {
      throw RangeError(lecture.id + act + ' outside act: ' + frame)
    }
    const i = first + frame
    start()
    c.save()
    try {
      scene.draw(i / 60)
    } finally {
      c.restore()
    }
    // Only the two ends of the lecture fade. Keep the drawing across chapter cuts.
    const dim = Math.max(1 - E(i, first, first + 10), E(i, last - 55, last))
    if (dim > .0001) {
      c.fillStyle = '#000'
      c.globalAlpha = dim
      c.fillRect(0, 0, 1920, 1080)
      c.globalAlpha = 1
    }
    const rgba = cv.data()
    if (!rgba.subarray(1920 * 890 * 4).equals(black)) {
      throw Error(lecture.id + ' frame ' + frame + ' touches the subtitle margin')
    }
    return cv
  }
}
module.exports = {renderer}
