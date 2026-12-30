// node check.cjs [PNG directory] draws the whole course sparsely, one act per process.
// node check.cjs --data uses the Node standard library only.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const {lecture} = require('./core/clock.cjs')
const {run} = require('./frame.cjs')

// The photographed dots are schematic. Match the vertical scale in L09 b and c,
// then independently check the initial assignments and the change of two labels.
function clusters() {
  const {points, initial, groups} = require('./L09/acts/kmeans.json')
  const squared = ([x, y], [u, v]) => (x - u) ** 2 + ((y - v) * 1.43) ** 2
  let centers = initial
  let previous = Infinity
  const stable = [0, 0, 0, 1, 1, 1]
  for (const target of [groups, stable, stable]) {
    const labels = points.map(p => Number(squared(p, centers[0]) > squared(p, centers[1])))
    assert.deepEqual(labels, target)
    const cost = points.reduce((sum, p, i) => sum + squared(p, centers[labels[i]]), 0)
    assert(cost < previous)
    previous = cost
    centers = [0, 1].map(label => {
      const set = points.filter((p, i) => labels[i] === label)
      return [0, 1].map(axis => set.reduce((sum, p) => sum + p[axis], 0) / set.length)
    })
  }
  assert.deepEqual(centers, [[388, 613 / 3], [1565 / 3, 350 / 3]])
}

function audio(q, songs) {
  const {frames} = q.info
  const voice = q.data('voice'), mix = q.data('mix')
  const seconds = frames / 60
  for (const plan of [voice, mix]) {
    assert.equal(plan.sampleRate, 48000)
    assert.equal(plan.samples, frames * 800)
  }
  assert(Math.abs(voice.inputSamples - voice.samples) <= 400)
  assert.equal(mix.aacSha256.length, 2)
  for (const digest of [voice.inputPcmSha256, voice.voiceWavSha256, mix.mixWavSha256,
    mix.dynamicsSha256, ...mix.aacSha256]) assert.match(digest, /^[0-9a-f]{64}$/)
  for (const [key, rows] of Object.entries({
    raw: voice.raw, rawCeiling: voice.rawCeiling, quiet: voice.quietSpeakers,
    trim: voice.transientTrim, eq: voice.micEq, squeaks: voice.squeaks, room: mix.room
  })) {
    for (const row of rows) {
      const [a, b, value, high, amount] = row
      assert(row.every(Number.isFinite) && 0 <= a && a < b && b <= seconds, q.id + ' ' + key)
      if (key === 'raw' || key === 'rawCeiling') assert(value >= 0 && value <= 1)
      if (key === 'quiet') assert(value > 0)
      if (key === 'trim') assert(value < 0)
      if (key === 'room') assert(value > 0 && (row.length === 3 || (high > 0 && amount > 0)))
      if (key === 'eq' || key === 'squeaks') assert(value > 0 && value < high && high < 24000 && amount > 0)
    }
  }
  const used = new Set()
  let cursor = 0
  for (const {start, end, song, offset, up, down, target, measured} of mix.cues) {
    assert(start >= cursor && end <= seconds && end - start > up + down)
    assert(up > 0 && down > 0 && offset >= 0 && target > 0 && measured > 0)
    assert(song && !used.has(song))
    used.add(song)
    songs.add(song)
    cursor = end
  }
  for (const [a,b] of mix.gaps) {
    assert(a < b && mix.cues.some(cue => cue.start < a && b < cue.end), 'Music cut at a source dropout')
  }
  assert.equal(mix.levels.length, 2)
  for (const level of mix.levels) {
    assert(Number.isFinite(level.lufs) && level.range >= 0 && level.dbtp < 0)
  }
  return [mix.cues.length, mix.gaps.length, mix.room.length]
}

function metadata(q, songs, sources) {
  const {info, acts, timeline, board, id} = q
  const n = Number(id.slice(1))
  assert.equal(info.id, id)
  assert.equal(info.fps, 60)
  assert.equal(info.offset, 0)
  assert.equal(info.sourceLecture, n <= 14 ? n : 2 * n - 14)
  assert.match(info.source, /^https:\/\/www\.youtube\.com\/watch\?v=[A-Za-z0-9_-]{11}$/)
  assert(!sources.has(info.source))
  sources.add(info.source)
  assert.equal(info.instructor, [2,3,4,5,6,9,10].includes(n) ? 'Chris Ré' : 'Tengyu Ma')
  assert(info.title && info.titleEn && info.movieTitle.includes('Lecture ' + info.sourceLecture))
  assert(info.notes.length && info.notes.every(([s,p]) => s && Number.isInteger(p) && p >= 1))
  assert.deepEqual(q.sourceFrames, [0, info.frames])
  assert.equal(new Set(q.dips).size, q.dips.length)
  assert(q.dips.every(key => acts.some(s => s.act === key && s.start > 0)))
  let cursor = 0, cue = 0
  for (const {act, start, end, topic, sourceCues: [first, last]} of acts) {
    assert.equal(start, cursor, id + act)
    assert(Number.isSafeInteger(end) && start < end && /^[a-m]$/.test(act))
    assert(topic && fs.statSync(path.join(q.base, 'acts', act + '.cjs')).isFile())
    assert(first === cue + 1 && Number.isInteger(last) && last >= first)
    cursor = end
    cue = last
  }
  assert.equal(cursor, info.frames)
  assert.equal(info.chapters[0][0], 0)
  for (const rows of [info.chapters, timeline.review]) {
    let last = -1
    for (const [f, label] of rows) {
      assert(Number.isInteger(f) && last < f && f < info.frames && label.trim())
      last = f
    }
  }
  assert.equal(timeline.review.length, 3)
  for (const rows of [timeline.captionGaps, board.map(b => [b.start, b.end])]) {
    let last = 0
    for (const [a,b] of rows) {
      assert(Number.isInteger(a) && Number.isInteger(b) && a >= last && b > a && b <= info.frames)
      last = b
    }
  }
  assert(timeline.captionGaps.every(([a,b]) => b - a >= 300))
  const times = path.join(q.base, 'acts/times.json')
  if (fs.existsSync(times)) {
    const rows = JSON.parse(fs.readFileSync(times, 'utf8'))
    // Two scenes interpolate to a dummy endpoint after the last source cue.
    const sentinel = id === 'L13' || id === 'L14'
    assert.equal(rows.length, cue + Number(sentinel))
    assert(rows.every(([a,b],i) => a < b && (!i || rows[i-1][1] <= a) && (i === cue || b <= info.frames)))
  }
  return [info.frames, acts.length, cue, info.chapters.length, info.subtitlePairs,
    info.notes.length, board.length, timeline.captionGaps.length, q.dips.length, ...audio(q, songs)]
}

function clock() {
  const q = lecture('L08')
  assert.equal(q.frameAt('1.025'), 62)
  assert.equal(q.frameAt('3206.5'), 192390)
  assert.equal(q.where(189273).act.act, 'g')
  assert.equal(q.where(189274).act.act, 'h')
  assert.equal(q.where(q.frameAt('@193680')).music, 'Quantum Blue')
  assert.equal(q.where(193680).board.start, 192408)
  assert.equal(q.where(193680).sourceSeconds, 3228)
  assert.equal(q.where(205174).captionGap[1], 206252)
  assert.equal(q.where(206252).captionGap, null)
  assert.equal(lecture('L10').where(242640).music, 'Fragments')
  assert.equal(lecture('L17').where(219396).sourceLecture, 20)
  for (const bad of ['-1', 'NaN', 'Infinity', '', '@1.5', '1e2', '@' + q.info.frames]) {
    assert.throws(() => q.frameAt(bad))
  }
  for (const bad of ['L00','L18','../L01']) assert.throws(() => lecture(bad))
}

const extra = {
  L03: [98823], L04: [57294, 57345],
  L08: [187520, 192420, 193680, 194040, 205560],
  L09: [239100], L10: [220014], L11: [169980, 170100, 170700],
  L17: [219395, 219396, 219397]
}

function points(q, {start, end}) {
  const targets = [start, Math.floor((start + end) / 2), end - 1,
    ...q.timeline.review.map(([f]) => f), ...(extra[q.id] ?? [])]
  return [...new Set(targets.filter(f => start <= f && f < end))].sort((a,b) => a-b)
}

function colored(pixels, x, y, width, height, test) {
  let count = 0
  for (let row = y; row < y + height; row++) {
    for (let col = x; col < x + width; col++) {
      const offset = 4 * (row * 1920 + col)
      if (test(pixels[offset], pixels[offset + 1], pixels[offset + 2])) count++
    }
  }
  return count
}

function regressions(id, f, pixels) {
  const gold = (r,g,b) => r > 225 && g > 175 && b < 110
  if (id === 'L08' && (f === 192420 || f === 193680)) {
    // Matrix entry and connecting edge change together.
    const cell = colored(pixels, 395, 547, 112, 74, gold)
    const edge = colored(pixels, 1070, 300, 375, 310, gold)
    if (f === 192420) assert(cell < 20 && edge < 20)
    else assert(cell > 3000 && edge > 1200)
  }
  if (id === 'L17' && Math.abs(f - 219396) <= 1) {
    // One missing frame used to blank all three token sequences during the handoff.
    for (const x of [140, 720, 1270]) {
      assert(colored(pixels, x, 140, 510, 185, (r,g,b) => Math.max(r,g,b) > 120) > 500)
    }
  }
}

async function sample(q, act, dir) {
  const section = q.acts.find(s => s.act === act)
  const draw = await require('./core/draw.cjs').renderer(q, act)
  const black = Buffer.alloc(1920 * 890 * 4, Buffer.from([0, 0, 0, 255]))
  let visible = false
  for (const f of points(q, section)) {
    const img = draw(f)
    assert.equal(img.width, 1920)
    assert.equal(img.height, 1080)
    const rgba = img.data()
    if (!rgba.subarray(0, black.length).equals(black)) visible = true
    regressions(q.id, f, rgba)
    if (dir) fs.writeFileSync(path.join(dir, q.id + '-' + act + '-' + f + '.png'),
      img.toBuffer('image/png'), {flag: 'wx'})
  }
  assert(visible, 'No content in ' + q.id + act)
}

function main(dir) {
  const checks = Array(12).fill(0), songs = new Set(), sources = new Set()
  let images = 0
  clusters()
  clock()
  if (dir && dir !== '--data') fs.mkdirSync(dir, {recursive:true})
  for (let n = 1; n <= 17; n++) {
    const q = lecture('L' + String(n).padStart(2, '0'))
    metadata(q, songs, sources).forEach((value,i) => { checks[i] += value })
    if (dir !== '--data') {
      for (const s of q.acts) {
        run(__filename, ['--act', q.id, s.act, dir || ''])
        images += points(q,s).length
      }
    }
    console.log(q.id, 'source', q.info.sourceLecture, q.acts.length, 'acts,', q.info.chapters.length, 'chapters')
  }
  assert.deepEqual(checks, [4450255,167,28150,1000,26338,52,72,184,43,222,6,2169])
  assert.equal(songs.size, 28)
  console.log(checks[0], 'frames,', checks[6], 'board excerpts,', checks[9], 'music cues,',
    images ? images + ' sample frames checked' : 'metadata only')
}

if (process.argv[2] === '--act') {
  sample(lecture(process.argv[3]), process.argv[4], process.argv[5]).catch(error => {
    console.error(error)
    process.exitCode = 1
  })
} else main(process.argv[2])
