// Run "node check.cjs [PNG directory]" or "--data" for a dependency-free check.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const {lecture} = require('./core/clock.cjs')
const {run} = require('./frame.cjs')

function checkWalk() {
  const {seen, walk, histogram} = require('./L13/acts/b-observed.cjs')
  assert.equal(seen.length, 60)
  assert.equal(walk[0], 10)
  assert.equal(walk.length, 1201)
  const bins = Array(21).fill(0)
  let visits = 0, rejected = 0
  for (let i = 1; i < walk.length; i++) {
    const x = walk[i], step = Math.abs(x - walk[i-1])
    assert(Number.isInteger(x) && x >= 0 && x <= 20)
    const wall = x === 0 || x === 20
    assert(step === 1 || (wall && step === 0), 'Invalid step ' + i)
    if (wall) visits++
    if (step === 0) rejected++
    bins[x]++
    if (i % 40 === 0) assert.deepEqual(bins, histogram[i/40])
  }
  assert.deepEqual([walk.indexOf(20),walk.indexOf(0),visits,rejected,bins[12]], [88,474,102,52,103])
}

function metadata(q, songs) {
  const {info, acts, sourceFrames, pauses} = q
  const voice = q.data('voice'), mix = q.data('mix')
  assert.equal(info.id, q.id)
  assert.equal(info.fps, 60)
  assert.equal(info.offset * 60, q.offset)
  assert.equal(sourceFrames[1] - q.offset, info.frames)
  assert.equal(mix.sampleRate, 48000)
  assert.equal(mix.samples, info.frames * 800)
  assert(voice.inputSamples >= sourceFrames[1] * 800)
  assert.equal(voice.profileAt.length, voice.noiseProfiles.length)
  assert.equal(voice.profileAt[0], 0)
  const duration = info.frames / 60
  const inputDuration = voice.inputSamples / 48000
  for (const [a,b,c,d,g,writing] of voice.focus) {
    assert(0 <= a && a <= b && b <= c && c <= d && d <= inputDuration)
    assert(g > 0 && typeof writing === 'boolean')
  }
  for (const [a,b,lo,hi,db] of voice.chalk) {
    assert(0 <= a && a < b && b <= inputDuration && 900 < lo && lo < hi && hi < 10500 && db > 0 && db < 18)
  }
  assert(voice.gainDb.every(([x,g],i) => Number.isFinite(g) && (!i || voice.gainDb[i-1][0] < x)))
  let cursor = 0
  for (const {act,start,end} of acts) {
    assert.equal(start, cursor, q.id + act)
    assert(Number.isInteger(end) && end > start && /^[a-h]$/.test(act))
    assert(fs.statSync(path.join(q.base,'acts',act+'.cjs')).isFile())
    cursor = end
  }
  assert.equal(cursor, info.frames)
  assert.equal(info.chapters[0][0], 0)
  let last = -1
  for (const [start,zh,en] of info.chapters) {
    assert(Number.isInteger(start) && last < start && start < info.frames && zh && en)
    last = start
  }
  assert.equal(info.pauses, pauses.length)
  cursor = 0
  for (const {start,end,classroom,animation} of pauses) {
    assert(Number.isInteger(start) && Number.isInteger(end) && start >= cursor && end > start &&
           end <= info.frames && classroom && animation)
    cursor = end
  }
  cursor = 0
  const local = new Set()
  for (const cue of mix.cues) {
    const {start,end,song,offset,up,down,reason,target,measured} = cue
    assert(start >= cursor && end <= duration && offset >= 0 && up > 0 && down > 0 && end-start > up+down)
    assert([start,end,offset].every(t => Math.abs(t*50 - Math.round(t*50)) < 1e-6))
    assert(song && !local.has(song) && reason && target > 0 && Number.isFinite(measured))
    songs.add(song)
    local.add(song)
    cursor = end
  }
  for (const [a,b] of mix.gaps) {
    assert(a < b && mix.cues.some(cue => cue.start < a && b < cue.end), 'Music dropped inside a recording gap')
  }
  return [info.frames, acts.length, info.chapters.length, info.subtitlePairs, pauses.length,
          mix.cues.length, mix.gaps.length, info.pages]
}

// Probe both sides of every act boundary, including the original 35 s opening splice.
const extra = {
  L01:[390,642,108690,184380], L13:[91200,92700,94740],
  L16:[24673,24720,24810,24889,301200,302100,314160]
}
function points(q, {act,start,end}) {
  const targets = [start, Math.floor((start+end)/2), end-1, ...(extra[q.id] ?? [])]
  if (act === 'a') targets.push(75, 385, 690)
  if (act === 'a' && +q.id.slice(1) <= 4) targets.push(2099, 2100)
  return [...new Set(targets.filter(f => start <= f && f < end))].sort((a,b) => a-b)
}
async function sample(q, act, dir) {
  const s = q.acts.find(section => section.act === act)
  const draw = await require('./core/draw.cjs').renderer(q, act)
  const start = Buffer.alloc(1920 * 890 * 4, Buffer.from([0,0,0,255]))
  let visible = false
  for (const f of points(q,s)) {
    const img = draw(f)
    assert.equal(img.width,1920)
    assert.equal(img.height,1080)
    const empty = img.data().subarray(0,start.length).equals(start)
    if (!f) assert(empty, 'Opening fade must start at black')
    if (!empty) visible = true
    if (dir) fs.writeFileSync(path.join(dir,q.id+'-'+act+'-'+f+'.png'), img.toBuffer('image/png'), {flag:'wx'})
  }
  assert(visible, 'No content in ' + q.id + act)
}
function main(dir) {
  const checks = [0,0,0,0,0,0,0,0]
  let images = 0
  const songs = new Set()
  checkWalk()
  if (dir && dir !== '--data') fs.mkdirSync(dir,{recursive:true})
  for (let n = 1; n <= 16; n++) {
    const q = lecture('L' + String(n).padStart(2,'0'))
    metadata(q, songs).forEach((value,i) => { checks[i] += value })
    if (dir !== '--data') {
      for (const s of q.acts) {
        run(__filename,['--act',q.id,s.act,dir || ''])
        images += points(q,s).length
      }
    }
    console.log(q.id, q.acts.length, 'acts,', q.info.chapters.length, 'chapters')
  }
  assert.deepEqual(checks, [3800178,80,1169,20423,1466,180,33,1033])
  assert.equal(songs.size,30)
  const q = lecture('L16')
  assert.equal(q.where(q.frameAt('412')).sourceSeconds,413)
  assert.equal(q.where(q.frameAt('@24720')).pause.start,24673)
  assert.equal(q.where(40271).code, 'mackay2012/L16/acts/a.cjs')
  assert.equal(q.where(40272).code, 'mackay2012/L16/acts/b.cjs')
  for (const bad of ['-1', 'NaN', 'Infinity', '', '@1.5', '@'+q.info.frames]) assert.throws(() => q.frameAt(bad))
  console.log(checks[0], 'frames,', checks[4], 'pauses,', checks[5], 'cues,', images ? images + ' sample frames checked' : 'metadata only')
}
if (process.argv[2] === '--act') {
  sample(lecture(process.argv[3]),process.argv[4],process.argv[5]).catch(e => {
    console.error(e)
    process.exitCode = 1
  })
} else main(process.argv[2])
