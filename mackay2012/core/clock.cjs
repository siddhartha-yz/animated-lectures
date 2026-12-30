// Sections, chapters and pauses are half-open intervals on the edition's 60 fps grid.
// A scene's draw(t) still takes the absolute time of the original recording.
const fs = require('node:fs')
const path = require('node:path')

function lecture(id) {
  if (!/^L(0[1-9]|1[0-6])$/.test(id)) throw Error('Expected L01 … L16')
  const base = path.join(__dirname, '..', id)
  const data = name => JSON.parse(fs.readFileSync(path.join(base, name + '.json'), 'utf8'))
  const info = data('lecture')
  const {sourceFrames, sections} = data('timeline')
  const acts = Object.entries(sections).map(([act, [start, end]]) => ({act, start, end}))
  const offset = sourceFrames[0]
  const pauses = fs.readFileSync(path.join(base, 'board.tsv'), 'utf8').trimEnd()
    .split('\n').slice(1).map(line => {
      const [a,b,classroom,animation,flag] = line.split('\t')
      if (flag !== '0' && flag !== '1') throw Error(id + ' invalid chalkDuck at ' + a)
      return {start: Number(a), end: Number(b), classroom, animation, chalkDuck: flag === '1'}
    })
  function frameAt(token) {
    if (!/^(?:@\d+|\d+(?:\.\d+)?)$/.test(token)) throw Error('Use seconds or @frame, counted from zero')
    const f = token.startsWith('@') ? Number(token.slice(1)) : Math.round(Number(token) * info.fps)
    if (!Number.isSafeInteger(f) || f < 0 || f >= info.frames) throw RangeError(id + ' outside lecture: ' + token)
    return f
  }
  function where(f) {
    const s = acts.find(({start,end}) => start <= f && f < end)
    if (!s || !Number.isInteger(f)) throw RangeError(id + ' missing frame ' + f)
    const [start, zh, en] = info.chapters.findLast(ch => ch[0] <= f)
    const seconds = f / info.fps
    const cue = data('mix').cues.find(r => r.start <= seconds && seconds < r.end)
    return {
      lecture: id, frame: f, seconds, sourceSeconds: (offset + f) / info.fps,
      code: 'mackay2012/' + id + '/acts/' + s.act + '.cjs',
      chapter: {startFrame: start, zh, en},
      pause: pauses.find(p => p.start <= f && f < p.end) ?? null,
      music: cue?.song ?? null
    }
  }
  return {id, base, info, data, sourceFrames, acts, offset, pauses, frameAt, where}
}
module.exports = {lecture}
