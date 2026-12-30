// Run each act in its own process. A scene owns its formula names and Skia buffers.
const {cv, c, start, E} = require('./stage.cjs')
const black = Buffer.alloc(1920 * 190 * 4, Buffer.from([0, 0, 0, 255]))

async function renderer(lecture, act) {
  const {id, acts, dips} = lecture
  const index = acts.findIndex(s => s.act === act)
  if (index < 0 || !/^[a-m]$/.test(act)) throw Error('Invalid act ' + act)
  const {start: first, end: last} = acts[index]
  const enter = first > 0 && dips.includes(act)
  const exit = index + 1 === acts.length || dips.includes(acts[index + 1].act)
  const scene = require('../' + id + '/acts/' + act + '.cjs')
  await scene.init()
  if (global.gc) {
    await new Promise(setImmediate)
    global.gc()
  }
  return function draw(i) {
    if (!Number.isInteger(i) || i < first || i >= last) {
      throw RangeError(id + act + ' outside act: ' + i)
    }
    start()
    c.save()
    try {
      scene.draw(i / 60)
    } finally {
      c.restore()
    }
    // Only an explicit change of scene (or the very end) dips to black.
    // Keep the board lit across all other chapter and act boundaries.
    const dim = Math.max(enter ? 1 - E(i, first, first + 20) : 0, exit ? E(i, last - 20, last) : 0)
    if (dim) {
      c.fillStyle = '#000'
      c.globalAlpha = dim
      c.fillRect(0, 0, 1920, 1080)
      c.globalAlpha = 1
    }
    const rgba = cv.data()
    if (!rgba.subarray(1920 * 890 * 4).equals(black)) {
      throw Error(id + ' frame ' + i + ' touches the subtitle margin')
    }
    return cv
  }
}
module.exports = {renderer}
