// Visual study. These times belong to the two silent shots, not the lecture.
const {once} = require('node:events')
const {cv, c, start} = require('../../core/pen.cjs')
const gate = require('./gate.cjs')
const edge = require('./edge.cjs')

const cuts = {
  preview: [
    [gate, 56 * 60, 62 * 60], // split
    [gate, 70 * 60, 74 * 60], // merge
    [edge, 17 * 60, 27 * 60] // edge, row, column
  ],
  full: [[gate, 0, 4608], [edge, 0, 4500]]
}

async function run(cut) {
  if (!Array.isArray(cut) || process.stdout.isTTY) throw Error('Use replay.sh preview|full output.mp4')
  for (const scene of new Set(cut.map(([s]) => s))) await scene.init()
  for (const [scene, first, end] of cut) {
    for (let f = first; f < end; f++) {
      if (global.gc && f % 120 === 0) {
        await new Promise(setImmediate)
        global.gc()
      }
      start()
      c.save()
      scene.draw(f / 60)
      c.restore()
      if (!process.stdout.write(cv.data())) await once(process.stdout, 'drain')
    }
  }
}

run(cuts[process.argv[2]]).catch(error => {
  console.error(error)
  process.exitCode = 1
})
