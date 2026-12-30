'use strict'
// 3912.65–4362.25. Generated noise trajectories are illustrations of the
// lecturer's thought experiment. No pretrained model or borrowed artwork.
const {
  c,
  cv,
  W,
  Y,
  C,
  B,
  G,
  L,
  P,
  K,
  T,
  mix,
  arc,
  E,
  win,
  pulse,
  prep,
  scope,
  write,
  label,
  arrow,
  disk,
  line,
  ring,
  curve,
  stroke,
  grad,
  box,
  tex,
  book
} = require('../../core/stage.cjs')
const { cat, elephant } = require('./animals.cjs')
const { createCanvas } = require('@napi-rs/canvas'),
  { PI, sin, cos, sqrt, exp, log, abs, max, min, floor } = Math
const orange = '#FFA744',
  sky = '#5CD1F1',
  mint = '#55E5AE',
  coral = '#FF795D'
const photos = [],
  slabs = []
const D = 248
function makeScene(n) {
  const img = createCanvas(D, D),
    g = img.getContext('2d')
  let gr = g.createLinearGradient(0, 0, 0, D)
  gr.addColorStop(0, n ? '#291851' : '#053754')
  gr.addColorStop(1, n ? '#0B4760' : '#0E1646')
  g.fillStyle = gr
  g.fillRect(0, 0, D, D)
  g.drawImage(cv, 0, 0, D, D, 0, 0, D, D)
  return img
}
function mountain(ctx, x, y, size, pal = 0) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(size / D, size / D)
  const color = pal
    ? ['#0D2651', '#F26A61', '#FFE481', '#A8326E', '#2B1562', '#181947']
    : ['#11194D', '#5576E4', '#F6F3D9', '#288FBA', '#136E89', '#0C365F']
  ctx.beginPath()
  ctx.rect(-124, -124, 248, 248)
  ctx.clip()
  let sky = ctx.createLinearGradient(0, -124, 0, 124)
  sky.addColorStop(0, color[0])
  sky.addColorStop(0.55, color[1])
  sky.addColorStop(1, color[5])
  ctx.fillStyle = sky
  ctx.fillRect(-125, -125, 250, 250)
  let sunX = pal ? -36 : 42
  ctx.beginPath()
  ctx.arc(sunX, -31, 37, 0, 2 * PI)
  ctx.fillStyle = color[2]
  ctx.fill()
  for (let layer = 0; layer < 3; layer++) {
    ctx.beginPath()
    ctx.moveTo(-125, 125)
    for (let x = -125; x <= 125; x++) {
      let u = 0.04 * x + 1.6 * layer + pal * 0.86
      let h =
        37 +
        layer * 34 -
        31 * abs(sin(0.56 * u - 1 + layer * 3)) -
        27 * abs(sin(u)) -
        0.95 * abs(9 * sin(2.7 * u) + 5 * sin(5 * u) + 2 * cos(11 * u))
      ctx.lineTo(x, h)
    }
    ctx.lineTo(125, 125)
    ctx.closePath()
    ctx.fillStyle = color[3 + layer]
    ctx.fill()
  }
  ctx.fillStyle = pal ? '#392861' : '#085276'
  ctx.fillRect(-125, 71, 250, 55)
  for (let i = 0; i < 11; i++) {
    let u = sunX + 8.2 * sin(i * 3.4),
      half = 24 * (0.11 + 0.78 * cos(i * 2.5) ** 2) * (1 - 0.055 * i)
    ctx.fillStyle = i < 6 ? color[2] : color[1]
    ctx.fillRect(u - half, 74 + 4.9 * i, 2 * half, 1.65)
  }
  ctx.restore()
}
let seed = 28
function rand() {
  seed = (1664525 * seed + 1013904223) >>> 0
  return (seed + 0.5) / 4294967296
}
function normal() {
  return sqrt(-2 * log(rand())) * cos(2 * PI * rand())
}
// Draw a forward sequence x[k+1] = a*x[k] + sqrt(1-a^2)*epsilon.
// Different animals use independent noise paths.
function chain(img) {
  const frames = [img],
    buf = img.getContext('2d').getImageData(0, 0, D, D).data
  let centered = Float32Array.from(buf, v => (v - 127) / 74)
  for (let j = 1; j <= 17; j++) {
    const a = cos((PI * 0.5 * j) / 17) / cos((PI * 0.5 * (j - 1)) / 17),
      b = sqrt(1 - a * a)
    let frame = createCanvas(D, D),
      ctx = frame.getContext('2d'),
      im = ctx.createImageData(D, D)
    for (let k = 0; k < centered.length; k += 4) {
      for (let i = k; i < k + 3; i++) {
        centered[i] = centered[i] * a + b * normal()
        im.data[i] = 127 + 74 * centered[i]
      }
      im.data[k + 3] = 255
    }
    ctx.putImageData(im, 0, 0)
    frames.push(frame)
  }
  return frames
}
async function init() {
  for (let j of [0, 1]) {
    c.save()
    c.clearRect(0, 0, D, D)
    ;(j ? elephant : cat)(124, 124, 0.93, 0, j ? -1 : 1)
    photos.push(makeScene(j))
    c.restore()
    slabs.push(chain(photos[j]))
  }
  for (let pal of [0, 1]) {
    const q = createCanvas(D, D)
    mountain(q.getContext('2d'), 124, 124, 248, pal)
    photos.push(q)
  }
  slabs.push(chain(photos[2]))
  for (let [k, s, col] of [
    ['xy', T`P(x\mid y)`, sky],
    ['cx', T`P(\text{next token}\mid\text{context})`, W],
    ['cov', T`\Sigma_{ij}>0`, Y],
    ['inv', T`\Sigma^{-1}`, P],
    ['iid', T`\Sigma`, Y],
    ['noise', T`\mathcal N(0,I)`, sky],
    ['theta', T`\theta`, Y],
    ['x', 'x', sky],
    ['y', 'y', mint],
    ['h', T`h_\theta(x)`, Y],
    ['w', T`\mathbf{W}`, Y],
    ['n', T`\ldots`, W],
    ['code', T`\{\ \}`, Y]
  ])
    await prep('h' + k, s, col)
}
function stamp(type, p, x, y, size, alpha = 1) {
  scope(alpha, () => {
    let f = min(17, max(0, 17 * p)),
      a = floor(f)
    const dst = [x - size / 2, y - size / 2, size, size]
    c.imageSmoothingEnabled = true
    c.imageSmoothingQuality = 'high'
    c.drawImage(slabs[type][a], ...dst)
    if (a !== f && a < 17) scope(f - a, () => c.drawImage(slabs[type][a + 1], ...dst))
  })
}
function strip(t, noise, photo, fade = 1, y = 419, size = 272) {
  for (let i = 0; i < 5; i++) {
    let x = 960 + (i - 2) * 350
    let p = i / 4
    stamp(photo, p, x, y, size, fade)
    let active = 1 - E(abs(noise - p), 0, 0.29)
    line(x - size / 2, y + size / 2 + 15, x + size / 2, y + size / 2 + 15, Y, 5, active * fade)
    if (i < 4) {
      const d = 166
      if (t < 4209.42) arrow(x + d - 15, y, x + d + 34, y, sky, 4, fade, 11)
      else arrow(x + d + 34, y, x + d - 15, y, mint, 4, fade, 11)
    }
  }
}
function intro(t) {
  let p = E(t, 3919.8, 3922.21),
    s = E(t, 3922.33, 3925.5) - E(t, 3927.61, 3930.63)
  let random = E(t, 3932.25, 3934.34)
  let k = 1 - E(t, 3939.44, 3940.12)
  let lift = E(t, 3938.24, 3939.72)
  label(
    'Diffusion',
    960 - 442 * p - 102 * lift,
    291 + 52 * p - 50 * lift,
    72 - 13 * lift,
    sky,
    k * E(t, 3912.81, 3913.96)
  )
  write('hnoise', 960 - 442 * p, 483, 74, t, 3915.22, 3917.47, k * (1 - E(t, 3938.63, 3939.63)))
  let v = E(t, 3927.39, 3929.48)
  let len = E(t, 3922.26, 3925.23)
  if (len > 0) {
    let x0 = 824,
      x1 = 1170
    arrow(x1, 437, mix(x1, x0, len), 437, orange, 4.8, k * len * (1 - v), 16)
    arrow(x0, 437, mix(x0, x1, v), 437, mint, 4.8, k * v, 16)
  }
  stamp(0, s, 1446, 437, 420, p * k * (1 - random))
  stamp(1, 1 - E(t, 3934.21, 3937.61), 1446, 437, 420, random * k)
}
function families(t) {
  let p = E(t, 3940.19, 3942.96),
    g = E(t, 3943.06, 3946.84),
    q = E(t, 3951.39, 3955.12)
  let exit = 1 - E(t, 3991.14, 3991.94)
  let a = E(t, 3939.52, 3940.18) * exit

  for (let j = 0; j < 3; j++) {
    let x = 960 + (j - 1) * 544
    let y = 315 - 20 * q
    label(['Diffusion', 'LLMs', 'GANs'][j], x, y - 22, 59, [sky, Y, mint][j], a * [1, p, g][j])
    if (j === 0) stamp(0, 0.47 * (1 - E(t, 3939.91, 3944.1)), x, y + 190, 206, a)
    if (j === 1) write('hcx', x, y + 190, 42, t, 3940.55, 3944.5, a * p)
    if (j === 2) {
      label('Generator', x, y + 120, 41, orange, a * E(t, 3945.18, 3946.74))
      arrow(x, y + 159, x, y + 211, mint, 3.2, a * E(t, 3945.86, 3946.98), 12)
      label('Discriminator', x, y + 249, 41, C, a * E(t, 3946.35, 3947.86))
    }
  }
  let b = E(t, 3955.22, 3959)
  line(960 - q * 644, 646, 960 + q * 644, 646, C, 3, q * exit)
  label('GDA', 829, 739, 57, Y, b * exit)
  write('hxy', 1106, 739, 64, t, 3956.05, 3958.62, exit)
  label('Naive Bayes', 960 + 381 * E(t, 4001.09, 4002.55), 398, 81, orange, win(t, 3991.52, 4003.53, 0.72))
  label('Discrete features', 960 + 381 * E(t, 4001.09, 4002.55), 545, 54, W, win(t, 3995.36, 4002.6, 1.46))
}
function question(t) {
  let a = E(t, 4002.43, 4003.76),
    b = E(t, 4013.48, 4016.65)
  let emit = E(t, 4009.16, 4011.76)
  let x = 646,
    y = 437
  arrow(x - 325, y, x + 325, y, W, 3, a)
  arrow(x, y + 279, x, y - 279, W, 3, a)
  for (let i = 0; i < 5; i++) {
    let f = E(t, 4006.1 + i * 0.55, 4008.48 + i * 0.55)
    c.beginPath()
    c.ellipse(x, y, 73 + i * 47, 51 + i * 27, -0.63 * emit, 0, 2 * PI * f)
    stroke(sky, 3.4, f)
  }
  write('hcov', 1324, 317, 88, t, 4005.9, 4009.41)
  label('Positive correlation', 1324, 436, 51, sky, emit)
  write('hinv', 1324, 599, 79, t, 4013.64, 4016)
  label('?', 1434, 586, 64, P, b)
  label('2D', x - 241, y - 234, 52, Y, E(t, 4017.06, 4019.55))
}

const pts = require('./a-points.json')
function distribution(x, y, scale, detail, boundary) {
  const pos = (u, v) => [x + (u - 459) * scale, y + (v - 483) * scale]
  for (let j = 0; j < 2; j++) {
    let col = j ? '#D1E1ED' : orange
    for (let [u, v] of pts[j]) {
      const [a, b] = pos(u, v)
      j ? box(a - 3.8, b - 3.8, 7.6, 7.6, col) : disk(a, b, 4, col)
    }
    let [a, b] = pos(...(j ? [616, 365] : [317, 609]))
    for (let n = 0; n < 3; n++) {
      c.beginPath()
      c.ellipse(a, b, (94 + n * 65) * scale, (58 + n * 34) * scale, -0.568, 0, 2 * PI * detail)
      stroke(j ? sky : orange, 2.8, detail)
    }
  }
  if (boundary > 0) line(...pos(45, 145), ...pos(45 + 814 * boundary, 145 + 662 * boundary), mint, 4.8)
}
function why(t) {
  let enter = E(t, 4022.67, 4023.62)
  let g = E(t, 4036.66, 4040.9),
    x = 941 - g * 449
  scope(enter, () => {
    label('GDA', x, 265, 67, Y, 1 - E(t, 4035.81, 4037.61))
    label('Generative models', x, 265, 58, Y, E(t, 4037.29, 4039.71))
    scope(1 - E(t, 4035.5, 4037.09), () => distribution(x, 542, 0.59, 1, 0))
    write('hxy', x, 467, 83, t, 4036.91, 4039.32)
    let j = E(t, 4040, 4042.95)
    arrow(756, 433, 756 + j * 278, 433, mint, 4, j)
    let k = E(t, 4043.81, 4046.53)
    write('hcx', 1404, 431 - 139 * k, 56, t, 4041.95, 4044.76)
    stamp(0, 0, 1404, 567, 272, k)
  })
}
function uses(t) {
  let enter = E(t, 4050.4, 4052.68),
    center = E(t, 4054.32, 4058.26)
  let frame = win(t, 4057.18, 4079.38, 2.95)
  let k = E(t, 4066.85, 4068.5),
    next = E(t, 4075.32, 4079.29)
  scope(enter, () => {
    let x = 960 - 408 * center + 408 * next
    let y = 435
    scope(1 - next, () => {
      if (frame > 0.01) {
        c.beginPath()
        c.rect(165, 143, 1590, 589)
        stroke(sky, 3, frame)
      }
      distribution(x, y, 0.63 + 0.18 * (1 - center), 1 - E(t, 4062.61, 4065.84) + k, E(t, 4068.27, 4069.84))
      arrow(911, 437, 1032, 437, W, 4, k)
      write('hh', 1341, 436, 94, t, 4067.29, 4068.93)
      let q = E(t, 4069.88, 4072.45)
      write('htheta', 1312, 583, 76, t, 4070.51, 4071.91)
      label('?', 1382, 579, 61, Y, q)
    })
    scope(next, () => {
      let shift = E(t, 4091.89, 4094.52)
      write('hcx', 960 - 389 * shift, 387, 68, t, 4077.15, 4081.93)
      let phrase = ['cool', 'text', 'and', 'pretty', 'pictures']
      for (let i = 0; i < 5; i++) {
        let a = E(t, 4092.76 + 0.39 * i, 4093.31 + 0.39 * i)
        let x = 960 + [-290, -165, -45, 103, 297][i] - 389 * shift
        label(phrase[i], x, 520, 54, i === 4 ? Y : sky, a)
        box(x - 43, 492, 86, 49, i === 4 ? Y : sky, win(t, 4081.7 + 0.48 * i, 4093.1 + 0.35 * i, 0.65), 6)
      }
      let val = win(t, 4087.61, 4093.77, 1.42)
      label('?', 960, 645, 95, coral, val)
      stamp(2, 0.61 * (1 - shift), 1425, 434, 409, E(shift, 0.68, 1))
    })
  })
}
function cup(x, y, size, t, dir, tone) {
  c.save()
  c.translate(x, y)
  c.scale(dir * size, size)
  let oval = (a, b, u, v, col) => {
    c.beginPath()
    c.ellipse(a, b, u, v, 0, 0, 2 * PI)
    c.fillStyle = col
    c.fill()
  }
  oval(0, 89, 149, 31, tone)
  oval(0, 82, 144, 26, '#183347')
  oval(0, 82, 110, 20, '#28495B')
  c.beginPath()
  c.ellipse(88, 26, 42, 37, -0.67, 0, 2 * PI)
  stroke(tone, 13)
  c.beginPath()
  c.moveTo(-97, -12)
  c.bezierCurveTo(-94, 126, 94, 126, 97, -12)
  c.closePath()
  c.fillStyle = grad(-110, 60, 90, 20, '#174064', tone)
  c.fill()
  oval(0, -12, 97, 26, tone)
  oval(0, -12, 86, 19, '#772D11')
  oval(2, -8, 82, 15, '#3D190E')
  c.beginPath()
  c.ellipse(0, -8, 75, 12, 0, 0.95, 2.67)
  stroke(orange, 2.7)
  for (let i = -1; i <= 1; i++) {
    c.beginPath()
    for (let k = 0; k <= 50; k++) {
      let u = k / 50,
        d = sin(4.3 * u + t * 1.7 + i * 0.6) * (9 + 5 * u)
      c.lineTo(i * 27 + d, -45 - (82 - 21 * i * i) * u)
    }
    stroke('#D3EEF0', 3.4, 0.7)
  }
  c.restore()
}
function laptop(t, k) {
  let a = E(t, 4107.09, 4109.32),
    sc = 0.68 + 0.32 * k
  c.save()
  c.translate(960, 433)
  c.scale(sc, sc)
  scope(a, () => {
    box(-435, -279, 870, 502, '#C0D2E1', 1, 21)
    box(-428, -273, 856, 489, '#151C2E', 1, 17)
    box(-410, -253, 820, 450, K)
    let x = E(t, 4109.28, 4112.8),
      y = E(t, 4113.35, 4115.8)
    let w = 396
    scope(x, () => mountain(c, -203, -28, w, 0))
    if (y > 0) scope(y, () => mountain(c, 204, -28, w, 1))
    disk(0, -263, 3.2, sky)
    c.beginPath()
    c.moveTo(-433, 225)
    c.lineTo(433, 225)
    c.lineTo(524, 276)
    c.lineTo(510, 290)
    c.lineTo(-510, 290)
    c.lineTo(-524, 276)
    c.closePath()
    c.fillStyle = '#BACFDA'
    c.fill()
    box(-100, 276, 200, 8, '#405B7B', 1, 5)
    line(-420, 241, 420, 241, '#405B7B', 4)
    line(-445, 253, 445, 253, '#405B7B', 4)
  })
  c.restore()
}
function coffee(t) {
  let a = E(t, 4100.18, 4102.32),
    k = E(t, 4105.43, 4109.83),
    l = E(t, 4116.75, 4119.31)
  let x = 300 + 389 * k
  let b = win(t, 4096.01, 4107.12, 1.56)
  label('GANs', 960, 443 - 178 * a + 33 * (1 - E(t, 4096.01, 4097.57)), 73, mint, b)
  label('CycleGANs', 960, 224 - 118 * k, 60, mint, win(t, 4107.12, 4115.8, 1.61))
  scope(a, () => {
    cup(960 - x, 532 + 85 * k, 1.21 - 0.36 * k, t, -1, orange)
    cup(960 + x, 532 + 85 * k, 1.21 - 0.36 * k, t, 1, sky)
  })
  laptop(t, k)
  label('How do you evaluate it?', 960, 105, 54, Y, l * (1 - E(t, 4122.34, 4124.63)))
  label('“and I love her.”', 960, 103, 57, coral, win(t, 4127.7, 4130.58, 0.72))
  label('“and I love it.”', 960, 103, 57, coral, win(t, 4130.62, 4135.35, 0.81))
}
function result(t) {
  const a = E(t, 4135.51, 4138.03),
    b = E(t, 4144.25, 4147.53),
    d = E(t, 4153.91, 4157.36)
  const n = E(t, 4165.75, 4168.55),
    o = E(t, 4169.03, 4172.12)
  scope(a, () => {
    let shift = E(t, 4140.85, 4144.27) - E(t, 4152, 4155.28)
    scope(1 - E(t, 4165.75, 4166.81), () =>
      distribution(
        960 - 432 * shift,
        413 - 47 * d,
        0.72 + 0.11 * d,
        1 - d,
        E(t, 4141.62, 4143.48) - E(t, 4146.36, 4149.44) + d
      )
    )
    scope(shift, () => {
      write('hxy', 1334, 278, 74, t, 4143.02, 4146.6)
      stamp(0, 0, 1182, 512, 246, b)
      stamp(1, 0, 1487, 512, 246, b)
    })
    scope(1 - n, () => {
      label('GDA', 654, 752, 56, Y, E(t, 4163.65, 4165.67))
      label('Logistic regression', 1172, 752, 56, mint, E(t, 4164.94, 4166.72))
    })
    scope(E(t, 4166.81, 4167.98), () => {
      label('LLMs', 960 - 366 * o, 329, 69, Y)
      write('hcx', 960 - 366 * o, 475, 61, t, 4166.57, 4169.06)
      label('Nano Banana', 1386, 210, 60, orange, o * (1 - E(t, 4178.15, 4179.18)))
      stamp(2, 1 - o, 1386, 492, 391, o)
    })
  })
}

function diffusion(t) {
  const a = E(t, 4179.18, 4183.37),
    b = E(t, 4187.19, 4191.37),
    spread = E(t, 4196.12, 4202.63)
  const rew = E(t, 4209.02, 4212.73)
  let w = E(t, 4202.59, 4207.31) - rew
  let change = E(t, 4213.96, 4218.55)
  let pick = E(t, 4219.06, 4221.78),
    z = E(t, 4221.93, 4229.45),
    ex = E(t, 4228.61, 4231.3)
  let back = E(t, 4233.38, 4236.98),
    returning = E(t, 4244.8, 4248.87)
  if (t <= 4203.1)
    scope(a * (1 - E(spread, 0.88, 1)), () => {
      stamp(0, 1 - b, 1394 - 1134 * E(spread, 0.23, 0.89), 419, 402 - 130 * E(spread, 0, 0.68))
      label('Diffusion', 541, 348, 70, Y, b * (1 - E(spread, 0, 0.28)))
      write('hnoise', 541, 497, 80, t, 4181.91, 4186.38, 1 - E(spread, 0, 0.28))
    })
  if (t > 4196 && t < 4219) {
    scope(E(spread, 0.88, 1) * (1 - E(change, 0, 0.35)), () => {
      strip(t, w, 0)
    })
  }
  if (t > 4213.9 && t < 4219) {
    const lift = E(change, 0.13, 0.79),
      x = 1660 - 700 * lift
    stamp(0, 1, x, 419, 272 + 107 * lift, E(change, 0, 0.24) * (1 - E(change, 0.83, 1)))
  }
  if (t > 4213) {
    let last = E(t, 4257.1, 4260.55)
    let squeeze = ex - returning
    scope(E(change, 0.82, 0.92) * (1 - last), () => {
      for (let i = 4; i >= 0; i--) {
        let x = 960 + (i - 2) * 350
        let u = i === 4 ? 1 : E(z, (3 - i) * 0.238, 0.23 + (3 - i) * 0.238)
        let show = i === 0 ? u : u * (1 - E(squeeze, 0, 0.28))
        let hot = 1 - E(abs(1 - z - i / 4), 0, 0.295)
        if (i === 0) x += (700 - 412 * back) * E(squeeze, 0.28, 1)
        if (i === 4) x -= 700 * (1 - pick)
        let size = 272 + (i === 0 ? 160 * E(squeeze, 0.28, 1) : 0) + (i === 4 ? 107 * (1 - pick) : 0)
        const clear = 1 - E(t, 4257.1, 4258.65)
        const near = 1 - E(t, 4257.75, 4258.65)
        stamp(2, i / 4, x, 419, size, show * (i === 2 ? clear : i === 1 || i === 3 ? near : 1))
        if (i < 4) arrow(x + 200, 419, x + 151, 419, mint, 4, u * (1 - E(squeeze, 0, 0.28)) * clear, 13)
        line(x - size / 2, 434 + size / 2, x + size / 2, 434 + size / 2, Y, 5, show * hot * (1 - squeeze))
      }
      scope(back * (1 - returning), () => {
        label('Stochastic', 1269, 343, 60, Y)
        label('differential equations', 1269, 446, 60, Y)
      })
      label('Stable Diffusion', 960, 724, 60, Y, win(t, 4248.44, 4256.79, 1.75))
    })
  }
}
function testing(t) {
  let a = E(t, 4257.65, 4260.41),
    b = E(t, 4266.11, 4269.35)
  let slide = E(t, 4274.92, 4278.05),
    d = E(t, 4286.58, 4289.05)
  let x = 960 - 442 * slide
  scope(a, () => {
    label('Text diffusion', x, 382, 73, sky, E(t, 4258.65, 4259.52) * (1 - E(slide, 0, 0.5)))
    write('hcode', x, 536, 90, t, 4266.73, 4268.45, 1 - slide)
    label('LLMs', x, 433, 79, Y, E(slide, 0.5, 1))
    arrow(685, 433, 911, 433 + 116 * E(t, 4293, 4296), mint, 4, E(slide, 0.84, 1), 14)
    label('Discriminator?', 1282, 433 - 141 * d, 68, sky, slide * (1 - E(t, 4294, 4296.04)))
    write('hcode', 1149, 431 + 118 * d, 82, t, 4287.29, 4288.94)
    let j = E(t, 4288.65, 4290.39)
    arrow(1273, 549, 1398, 549, mint, 4, j)
    label('Test', 1529, 549, 65, mint, j)
  })
}
function vector(x, y, alpha, time, change = 0) {
  // No feature values, units or dimensions asserted. A schematic of a
  // representation shared between the pretrained and downstream systems.
  scope(alpha, () => {
    for (let j = 0; j < 11; j++) {
      let u = (j - 5) * 26
      let h = sin(j * 6.84 - 1.1) + 0.76 * cos(j * 2.14 + 0.11 * change) + 0.16 * change * sin(2 * j + 1)
      let d = h * 48 * E(time, 0.039 * j, 0.558 + 0.039 * j)
      box(x + u - 8, y + min(-d, 0), 16, abs(d) + 1, h > 0 ? mint : sky, 1, 4)
    }
    line(x - 159, y, x + 159, y, W, 2)
  })
}
function pretrained(t) {
  let enter = E(t, 4299.14, 4300.71),
    first = E(t, 4303.19, 4305.01),
    v = E(t, 4307.66, 4311.41)
  let q = E(t, 4312.43, 4314.88),
    e = E(t, 4314.73, 4317.82),
    use = E(t, 4317.82, 4320.16)
  let top = E(t, 4321.8, 4324.98),
    adapter = E(t, 4324.8, 4327.25)
  let move = E(t, 4335.22, 4339.72),
    tune = E(t, 4344.2, 4347.32)
  let dot = E(t, 4314.89, 4316.26)
  let x = 960 - 543 * q,
    keep = 1 - E(t, 4335.24, 4337.06),
    show = E(t, 4337.08, 4339.72)
  scope(enter, () => {
    label('GPT', 960 + 386 * first, 412, 73, sky, 1 - v)
    line(960, 341, 960, 564, W, 3, first * (1 - v))
    label('BERT', 575 + 385 * v, 412 - 116 * v, 73, Y, first * (1 - q))
    label('ELMo', 575, 520, 54, mint, E(t, 4305.87, 4307.29) * (1 - v))
    label('Pre-trained', 960, 438, 53, W, v * (1 - q))
    scope(q, () => {
      let yy = 522
      let xx = 930
      label('Sentence', 297, yy, 49, W, keep)
      arrow(439, yy, 529, yy, sky, 4, keep)
      label('BERT', 708, yy, 64, Y, keep)
      label('Backbone', 708 - 145 * move, yy, 59, Y, show)
      label('Generative pre-training', 562, yy + 116, 43, orange, show)
      let left = 830 - 96 * move
      arrow(left, yy, 1035, yy, sky, 4, e)
      if (dot > 0 && dot < 1) disk(mix(left, 1035, dot), yy, 9, Y, sin(dot * PI))
      vector(1264, yy, e, (t - 4315.32) / 2.72, tune)
      label('Embeddings', 1264, yy + 128, 50, sky, e * keep)
      label('Representation', 1264, yy + 128, 50, sky, show)
      arrow(1264, 408, 1264, 310, mint, 4, use)
      let fade = E(t, 4334.84, 4338.89)
      label('Classification', 1264, 239, 53, mint, use * (1 - E(t, 4321.8, 4323.35)))
      label('Discriminator', 1264, 239, 53, mint, E(t, 4323.4, 4324.85) * (1 - E(t, 4334.84, 4336.72)))
      label('Adapter', 1264, 146, 48, P, adapter * (1 - fade))
      label('Application', 1264, 239, 53, mint, E(t, 4336.72, 4338.89))
      label('Fine-tuning', 829, 248, 52, Y, tune)
      line(975, 251, 1072, 251, Y, 3, tune)
    })
  })
}
function draw(t) {
  if (t < 3940.2) intro(t)
  if (t >= 3939 && t < 4003.54) families(t)
  if (t >= 4002.43 && t < 4023.67) scope(1 - E(t, 4022.19, 4023.03), () => question(t))
  if (t >= 4022.49 && t < 4052.21) scope(1 - E(t, 4049.83, 4051.87), () => why(t))
  if (t >= 4050.4 && t < 4097.71) scope(1 - E(t, 4095.3, 4097.47), () => uses(t))
  if (t >= 4096 && t < 4137.2) scope(1 - E(t, 4134.67, 4136.76), () => coffee(t))
  if (t >= 4135.51 && t < 4181.92) scope(1 - E(t, 4179.08, 4181.92), () => result(t))
  if (t >= 4179.18 && t < 4260.75) diffusion(t)
  if (t >= 4257.65 && t < 4301.65) scope(1 - E(t, 4299.31, 4300.32), () => testing(t))
  if (t >= 4299.14) scope(1 - E(t, 4361.11, 4362.3), () => pretrained(t))
}
module.exports = { init, draw }
