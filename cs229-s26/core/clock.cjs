// The edition and the classroom share one clock. Frame intervals are half-open.
// Source cue numbers are one-based, inclusive, and independent of the bilingual cuts.
const fs = require('node:fs')
const path = require('node:path')

function lecture(id) {
  if (!/^L(0[1-9]|1[0-7])$/.test(id)) throw Error('Expected L01 … L17')
  const base = path.join(__dirname, '..', id)
  const data = name => JSON.parse(fs.readFileSync(path.join(base, name + '.json'), 'utf8'))
  const info = data('lecture')
  const timeline = data('timeline')
  const {sourceFrames, sections, topics, sourceCues, dips, captionGaps, review} = timeline
  if (info.id !== id || info.fps !== 60 || info.offset !== 0 ||
      !Number.isSafeInteger(info.frames) || info.frames <= 0 ||
      !Array.isArray(sourceFrames) || sourceFrames.length !== 2 ||
      sourceFrames[0] !== 0 || sourceFrames[1] !== info.frames) {
    throw Error('Invalid lecture clock in ' + id)
  }
  // A range spanning two acts is delegated once per act. Check the entire
  // partition first so a bad edit cannot send the same range back to itself.
  let cursor = 0
  const acts = Object.entries(sections).map(([act, span]) => {
    if (!/^[a-z]$/.test(act) || !Array.isArray(span) || span.length !== 2 ||
        span[0] !== cursor || !Number.isSafeInteger(span[1]) ||
        span[1] <= cursor || span[1] > info.frames) {
      throw Error('Invalid act boundary in ' + id + '/' + act)
    }
    const [start, end] = span
    cursor = end
    return {act, start, end, topic: topics[act], sourceCues: sourceCues[act]}
  })
  if (cursor !== info.frames) throw Error('Incomplete timeline in ' + id)
  const rows = fs.readFileSync(path.join(base, 'board.tsv'), 'utf8').trimEnd().split(/\r?\n/)
  if (rows.shift() !== 'startFrame\tendFrame\tclassroom\tanimation') throw Error('Invalid board header in ' + id)
  const board = rows.map(line => {
    const [a, b, classroom, animation, extra] = line.split('\t')
    if (extra !== undefined || !classroom || !animation) throw Error('Invalid board row in ' + id)
    return {start: Number(a), end: Number(b), classroom, animation}
  })
  function frameAt(token) {
    // Decimal half-frame ties go to the later frame, independent of floating point rounding.
    if (typeof token !== 'string' || token.length > 40 || !/^(?:@\d+|\d+(?:\.\d+)?)$/.test(token)) {
      throw Error('Use decimal seconds or @frame, counted from zero')
    }
    let f
    if (token.startsWith('@')) f = Number(token.slice(1))
    else {
      const [seconds, fraction = ''] = token.split('.')
      const scale = 10n ** BigInt(fraction.length)
      const ticks = BigInt(seconds + fraction) * BigInt(info.fps)
      f = Number((2n * ticks + scale) / (2n * scale))
    }
    if (!Number.isSafeInteger(f) || f < 0 || f >= info.frames) throw RangeError(id + ' outside lecture: ' + token)
    return f
  }

  function where(f) {
    const s = acts.find(({start, end}) => start <= f && f < end)
    if (!s || !Number.isInteger(f)) throw RangeError(id + ' missing frame ' + f)
    const [start, zh] = info.chapters.findLast(ch => ch[0] <= f)
    const seconds = f / info.fps
    const cue = data('mix').cues.find(r => r.start <= seconds && seconds < r.end)
    return {
      lecture: id, frame: f, seconds, sourceLecture: info.sourceLecture,
      sourceSeconds: seconds, classroom: info.source + '&t=' + Math.floor(seconds) + 's',
      code: 'cs229-s26/' + id + '/acts/' + s.act + '.cjs',
      act: s, chapter: {startFrame: start, zh},
      lectureNotes: info.notes.map(([label, page]) => ({
        label, url: 'https://cs229.stanford.edu/main_notes.pdf#page=' + page
      })),
      captionGap: captionGaps.find(([a, b]) => a <= f && f < b) ?? null,
      board: board.find(p => p.start <= f && f < p.end) ?? null,
      review: review.filter(([n]) => s.start <= n && n < s.end),
      music: cue?.song ?? null
    }
  }
  return {id, base, info, timeline, data, sourceFrames, acts, dips, board, frameAt, where}
}
module.exports = {lecture}
