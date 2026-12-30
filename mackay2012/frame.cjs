// The same player-time interface as mit6041/frame.cjs, plus @frame and --where.
const fs = require('node:fs')
const {spawnSync} = require('node:child_process')
const {once} = require('node:events')
const {lecture} = require('./core/clock.cjs')

function run(script, args) {
  const child = spawnSync(process.execPath, ['--expose-gc', script, ...args], {
    stdio: ['ignore', 'inherit', 'inherit'],
    env: {...process.env, RAYON_NUM_THREADS: '1'}
  })
  if (child.error) throw child.error
  if (child.status !== 0) throw Error('Failed to render ' + args.slice(0,3).join(' ') + ' (' + (child.signal ?? child.status) + ')')
}

async function main(args) {
  if (args.length < 3 || args.length > 4) {
    throw Error('Usage: node mackay2012/frame.cjs L13 1520 walk.png  |  L13 @91200 --where  |  L13 1520 - 180')
  }
  const [id, token, out, count = '1'] = args
  const q = lecture(id)
  const first = q.frameAt(token), n = Number(count)
  if (!/^\d+$/.test(count) || !Number.isSafeInteger(n) || n < 1 || first + n > q.info.frames) {
    throw RangeError('Requested interval outside ' + id)
  }
  if (out !== '-' && n !== 1) throw Error('For multiple frames, use - to stream raw RGBA')
  if (out === '--where') {
    console.log(JSON.stringify(q.where(first), null, 2))
    return
  }
  if (out !== '-' && !/\.png$/i.test(out)) throw Error('Expected a .png output file, - or --where')
  if (out === '-' && process.stdout.isTTY) throw Error('Pipe raw RGBA to FFmpeg or a file')
  const sections = q.acts.filter(s => s.end > first && s.start < first + n)
  if (sections.length > 1 || !global.gc) {
    // Releasing the process also frees native Skia surfaces, including on very long streams.
    let cursor = first
    for (const s of sections) {
      if (cursor < s.start) throw Error('Gap in timeline')
      const end = Math.min(s.end, first + n)
      run(__filename, [id, '@' + cursor, out, String(end - cursor)])
      cursor = end
    }
    if (cursor !== first + n) throw Error('Missing final frames')
    return
  }
  if (!sections.length) throw Error('No scene at frame ' + first)
  const draw = await require('./core/draw.cjs').renderer(q, sections[0].act)
  if (out !== '-') {
    fs.writeFileSync(out, draw(first).toBuffer('image/png'), {flag: 'wx'})
    return
  }
  for (let f = first; f < first + n; ++f) {
    if ((q.offset + f) % 90 === 0) {
      await new Promise(setImmediate)
      global.gc()
    }
    if (!process.stdout.write(draw(f).data())) await once(process.stdout, 'drain')
  }
}
module.exports = {run}
if (require.main === module) main(process.argv.slice(2)).catch(error => {
  console.error(error.message)
  process.exitCode = 1
})
