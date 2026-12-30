'use strict'
const {
  c,
  T,
  W,
  Y,
  B,
  C,
  G,
  L,
  O,
  M,
  R,
  K,
  P,
  mix,
  E,
  win,
  pulse,
  scope,
  line,
  arrow,
  disk,
  stroke,
  label,
  init: load,
  put,
  row,
  item,
  render,
  eq,
  move,
  bounds,
  under,
  mark,
  per,
  note,
  frame,
  axes,
  bezier,
  transit,
  sequence,
  follow,
  box,
  loop,
  curve,
  tip,
  model,
  fan,
  data,
  pre,
  task,
  cols,
  keys,
  links,
  grid,
  strip,
  mat,
  delims,
  duo,
  quad,
  hues,
  expert,
  vector,
  net,
  pool,
  align,
  amount,
  writeText,
  annotation,
  network
} = require('./prompt.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math

const prior = require('./k.cjs')
async function init() {
  await prior.init()
  await load({
    xx: [T`x^{(i)}`, C, -0.12],
    yy: [T`y^{(i)}`, G, -0.035],
    wideX: [T`x^{(i)}_{1:L_i}`, C],
    wideY: [T`y^{(i)}_{1:T_i}`, G],
    ynow: [T`y^{(i)}_t`, G, -0.022],
    ypast: [T`y^{(i)}_{<t}`, G, -0.009],
    cond: [T`\mid`, W],
    li: ['L_i', C, 0.12],
    tiL: ['T_i', G, 0.12],
    setEnd: [T`\}^{n}_{i=1}`, W],
    ssi: [T`\sum_{i=1}^{n}`, W],
    sst: [T`\sum_{t=1}^{T_i}`, W],
    ell1: [T`\log`, W],
    pr: [T`p_{\theta}`, Y, 0.12],
    fnsft: [T`\mathrm{SFT}`, P],
    lo: [T`\mathrm{LoRA}`, L],
    Dx: [T`\Delta W`, L],
    Wa: ['W_0', Y, 0.065],
    Aa: ['A', C],
    Bb: ['B', L],
    hth: [T`\hat\theta`, Y, -0.09],
    step: ['t', G],
    startOne: ['1', M],
    nlog: [T`-\log`, W],
    thp: [T`\theta`, P],
    sgm: [T`\sum`, W]
  })
}
function why(t) {
  const a = E(t, 3863.51, 3868.72)
  const y = 434 - 62 * a
  const p = E(t, 3877.67, 3884.01)
  model(523, y, 1.57, E(t, 3861.02, 3864.07))
  for (let j = 0; j < 2; j++) {
    const k = 3864.29 + 2.56 * j
    const v = y + 268 * (j - 0.5)
    const col = j ? L : C
    follow(t, [779, y], [1061, v], k, k + 1.34, col)
    note(j ? 'In-context learning' : 'Zero-shot', 1421, v, 63, col, t, k + 0.61, k + 2.29)
  }
  const question = win(t, 3870.03, 3878.65, 1.65)
  if (question) put('testq', 1371, y, 78, t, 3871.2, 3872.7, question)
  const s = E(t, 3887.83, 3892.14)
  put('fnsft', 525, 735, 78, t, 3887.17, 3889.32)
  follow(t, [645, 736], [908, 736], 3889.46, 3891.47, P)
  note('Instruction tuning', 1318, 737, 62, P, t, 3890.74, 3895.74)
}
function pairs(t) {
  const center = E(t, 3906.96, 3911.84)
  const small = E(t, 3936.25, 3941.9)
  const old = E(t, 3969.07, 3975.75)
  const s = 115 - 26 * small
  const y = 430 - 182 * center - 99 * small
  const md = E(t, 3925.49, 3929.48)
  const row0 = 'open left xx sep yy right setEnd'
  const row1 = 'open left wideX sep wideY right setEnd'
  const a = row(row0, 960, y, s),
    b = row(row1, 960, y, s)
  const grow = E(t, 3948.44, 3953.11)
  a.forEach((r, i) => {
    if (i === 2 || i === 4) {
      const x = mix(r.x, b[i].x, grow)
      const term = i === 2 ? 'xx' : 'yy'
      const v = i === 2 ? E(t, 3961.54, 3964.23) : E(t, 3965.49, 3968.16)
      const p = item(
        { ...r, x },
        t,
        i === 2 ? 3905.81 : 3907.82,
        i === 2 ? 3907.72 : 3909.4,
        1 - E(v, 0, 0.35)
      )
      if (v) put(b[i].k, x, y, s, v, 0.31, 1)
    } else {
      const start = [3925.93, 3905.09, 0, 3907.14, 0, 3908.97, 3927.36][i]
      item({ ...r, x: mix(r.x, b[i].x, grow) }, t, start, start + (i === 6 ? 2.07 : 1.12))
    }
  })
  const u = 1 - E(t, 3929.1, 3932.4)
  if (u)
    scope(u, () => {
      follow(t, [576, 507], [a[2].x, 337], 3910.01, 3911.89, C)
      follow(t, [1347, 507], [a[4].x, 337], 3916.08, 3918.93, G)
      note('Instruction', 576, 572, 66, C, t, 3911.88, 3914.02)
      note('Task description', 576, 675, 54, W, t, 3914.28, 3917.99)
      note('Answer', 1347, 572, 66, G, t, 3918.78, 3921.65)
    })
  const ck = win(t, 3929.62, 3939.46, 1.9)
  if (ck)
    scope(ck, () => {
      model(963, 598, 1.03, E(t, 3929.66, 3932.18))
      put('hth', 586, 607, 83, t, 3931.21, 3933.18)
      follow(t, [670, 595], [759, 595], 3933.32, 3934.74, Y)
      follow(t, [1174, 595], [1294, 595], 3934.21, 3935.72, P)
      put('thp', 1403, 605, 82, t, 3934.99, 3937.34)
    })
  const up = win(t, 3949.1, 3974.86, 1.4)
  if (up) {
    const q = win(t, 3950.21, 3965.11, 1.65)
    under(a[2], t, 3949.18, 3954.66, C)
    const h = win(t, 3955.9, 3961.88, 1.12)
    if (h) put('TT', 756, 324, 57, t, 3958.38, 3959.57, h)
    const r = win(t, 3962.03, 3971.47, 1.82)
    if (r) put('li', 756, 324, 62, t, 3962.08, 3963.32, r)
    put('tiL', 1114, 324, 62, t, 3966.46, 3968.38, r)
  }
  under(b[2], t, 3968.84, 3973.73, C)
  under(b[4], t, 3973.77, 3976.44, G)
}
const full = 'avg ssi sub ell1 pr left wideY cond xx right'
const parts = 'avg ssi sub sst ell1 pr left ynow cond xx sep ypast right'
function loss(t) {
  const r = E(t, 3970.74, 3978.04)
  const u = E(t, 4010.97, 4015.72)
  const x = 960,
    y = 495 - 356 * u
  const s = 93 - 12 * u
  const raw = row(full, x, y, s)
  const q = E(t, 3972.53, 3978.06)
  const b = E(t, 4001.42, 4004.88)
  if (t <= 4001.42) put('sgm', mix(960, raw[1].x, q), y, s, t, 3941.02, 3943.38)
  else if (t < 4004.88) {
    // The indexed sum is optically centred a little higher. Move its body
    // once, and reveal the upper and lower limits with the original pen.
    const sigma = { ...raw[1], y: y + 0.069 * s * (1 - b) }
    const top = sigma.y - 0.865 * s,
      base = sigma.y + 0.732 * s
    c.save()
    c.beginPath()
    c.rect(0, top, 1920, base - top)
    c.clip()
    item(sigma)
    c.restore()
    c.save()
    c.beginPath()
    c.rect(0, 0, 1920, top)
    c.rect(0, base, 1920, 1080 - base)
    c.clip()
    item(sigma, t, 4001.42, 4004.81, b)
    c.restore()
  } else item(raw[1])
  item(raw[0], t, 4004.67, 4006.83)
  const keys = [3977.03, 3977.68, 3981.62, 3984.11, 3985.62, 3988.24, 3990.06, 3992.97]
  for (let k = 0; k < 8; k++)
    item(raw[k + 2], t, keys[k], keys[k] + [0.88, 2.14, 2.16, 1.35, 3.29, 1.21, 2.49, 1.39][k])
  const after = row(parts, 960, 449, 85)
  const down = E(t, 4014.48, 4018.18)
  if (down) {
    follow(t, [960, 269], [960, 314], 4015.01, 4016.89, M)
    const map = [
      [0, 0],
      [1, 1],
      [2, 2],
      [3, 4],
      [4, 5],
      [5, 6],
      [7, 8],
      [8, 9],
      [9, 12]
    ]
    for (const [i, j] of map) {
      const a = [4014.51, 4015.12, 4015.74, 4022.82, 4023.42, 4024.16, 4027.66, 4028.23, 4031.79][
        map.findIndex(k => k[0] === i)
      ]
      const p = E(t, a, a + 1.36)
      if (!p) continue
      if (i === 9) {
        // First open the closing parenthesis sideways, then set it down.
        const src = raw[i],
          dst = after[j]
        put(
          src.k,
          mix(src.x, dst.x, E(t, a, a + 0.86)),
          mix(src.y, dst.y, p),
          mix(src.s, dst.s, p),
          1,
          -1,
          0,
          p
        )
      } else move(raw[i], after[j], p, 0, i < 2 ? E(p, 0.52, 0.86) : p)
    }
    item(after[3], t, 4018.16, 4023.02)
    item(after[7], t, 4025.02, 4027.86)
    item(after[10], t, 4029.12, 4030.27)
    item(after[11], t, 4030.12, 4032.84)
  }
  const z = win(t, 4032.84, 4052.41, 1.71)
  if (z) {
    const yt = 718
    const v = E(t, 4033.21, 4035.08)
    vector(555, yt, 558, 61, C, v * z, 11)
    vector(1065, yt, 386, 61, G, E(t, 4035.26, 4037.21) * z, 7)
    const hot = E(t, 4037.34, 4038.82)
    box(1309, yt - 30, 55, 60, G, z * hot)
    put('step', 1336, 817, 51, t, 4037.65, 4039.42, z)
    under(after[9], t, 4033.24, 4036.38, C)
    under(after[11], t, 4035.69, 4038.38, G)
    under(after[7], t, 4037.47, 4041.13, G)
    under(after[3], t, 4039.74, 4042.49, Y)
    under(after[0], t, 4042.72, 4049.76, Y)
  }
}
function sft(t) {
  const s = win(t, 4061.87, 4071.28, 1.72)
  const grow = E(t, 4074.57, 4079.51)
  const yp = 239
  const v = E(t, 4054.31, 4057.73)
  const storage = E(t, 4060.68, 4064.04)
  const right = E(t, 4066.89, 4071.02)
  let x = 960 - 481 * storage
  for (let i = 0; i < 4; i++) {
    const d = E(v, 0.12 * i, 0.48 + 0.12 * i)
    vector(x - 98, yp + 89 * i, 429, 54, C, d, 15)
    vector(x + 207, yp + 89 * i, 125, 54, G, d, 4)
  }
  put('xx', x - 98, yp - 125, 68, t, 4056.19, 4057.49)
  put('yy', x + 207, yp - 125, 68, t, 4057.86, 4059.81)
  if (storage) note('Instruction tuning', x, 650, 59, C, t, 4076.93, 4079.46)
  note('Supervised fine-tuning', 1367, 646, 56, P, t, 4063.06, 4065.76)
  model(1367, 351, 1.16, E(t, 4063.31, 4065.73))
  follow(t, [822, 361], [1099, 361], 4065.94, 4067.67, P)
  put('hth', 1181, 787, 68, t, 4072.66, 4074.17)
  follow(t, [1247, 779], [1444, 779], 4073.86, 4075.53, Y)
  put('thp', 1516, 786, 73, t, 4074.92, 4076.32)
  const a = win(t, 4068.8, 4073.12, 1.27)
  if (a) quad(x + 207, yp + 133, 167, 388, a, G)
}
function question(t) {
  const d = E(t, 4096.53, 4101.76),
    p = E(t, 4117.82, 4124.31)
  const focus = win(t, 4118.34, 4135.19, 2.32)
  eq(parts, 960, 171, 81)
  under(row(parts, 960, 171, 81)[7], t, 4094.55, 4098.86, G)
  const x = 358,
    y = 572
  put('xx', x, y, 87, t, 4094.68, 4096.39)
  for (let j = 0; j < 2; j++) {
    const cy = y + (2 * j - 1) * 122
    const a = E(t, 4094.74 + j * 3.28, 4097.72 + j * 3.59)
    if (!a) continue
    const col = j ? L : G
    bezier(x + 111, y, 1314, cy, a, col, j ? -89 : 89)
    if (!j) put('yy', 1472, cy, 87, t, 4097.04, 4098.99)
    else put('testq', 1472, cy, 87, t, 4101.27, 4103.43)
  }
  if (focus) {
    note('Instruction', 339, 765, 59, C, t, 4119.13, 4123.24, focus)
    under(row('xx', 358, 572, 87)[0], t, 4123.25, 4130.37, C)
  }
}
function math(t) {
  const p = E(t, 4137.46, 4141.47)
  const xx = 343,
    yy = 392
  const X = 960
  put('x', 347, 156, 82, t, 4135.24, 4137.02)
  note('Solve the math problem for me.', X, 156, 62, C, t, 4137.33, 4141.86)
  const pathA = E(t, 4141.77, 4145.59)
  const pathB = E(t, 4145.29, 4148.92)
  for (let j = 0; j < 3; j++) {
    const col = [C, L, Y][j]
    const f = E(t, 4141.63 + j * 1.72, 4144.29 + j * 2.09)
    if (f) bezier(357, 493, 1497, 493, f, col, (j - 1) * 203)
  }
  put('y', 1596, 493, 85, t, 4145.78, 4147.63)
  note('Task', 264, 491, 56, W, t, 4142.43, 4144.47)
  const z = win(t, 4157.76, 4161.47, 1.06)
  if (z) line(491, 214, 491 + 915 * z, 214, C, 4, z)
  const mode = win(t, 4162.89, 4176.08, 1.73)
  note('Method', 702, 798, 55, L, t, 4163.34, 4165.78, mode)
  note('Format', 1185, 798, 55, G, t, 4168.06, 4170.41, mode)
  if (mode) line(965, 777, 965, 819, M, 3, mode)
  const eq = win(t, 4178.26, 4184.19, 1.14)
  if (eq) note('Equation?', 960, 796, 56, Y, t, 4179.31, 4181.46, eq)
}
function reasoning(t) {
  const p = E(t, 4187.02, 4191.05)
  const x = 395,
    y = 440
  put('x', 208, y, 85, t, 4188.81, 4190.35)
  follow(t, [302, y], [521, y], 4189.32, 4191.06, C)
  const u = E(t, 4204.32, 4208.37)
  const source = E(t, 4217.47, 4220.18)
  const show = win(t, 4220.08, 4242.93, 2.21)
  const y1 = 406 - 93 * show
  const v = E(t, 4213.06, 4219.78)
  put('y', 1093, 96, 91, t, 4190.68, 4192.52)
  const f = E(t, 4190.63, 4192.82)
  if (f) {
    annotation(619, 249, -37, 403, G, f)
    annotation(1754, 249, 37, 403, G, f)
  }
  for (let j = 0; j < 2; j++) {
    const yj = j ? 560 : y1
    const z = j ? show : p
    if (!z) continue
    const col = j ? L : Y
    scope(z, () => {
      for (let i = 0; i < 6; i++)
        vector(698 + i * 122, yj + (j ? 11 : -11) * sin(i * 1.43), 86, 53, col, 1, 3)
      follow(t, [1390, yj], [1492, yj], 4187.6, 4189.89, G)
      vector(1616, yj, 161, 55, G, E(t, 4189.02, 4191.42), 5)
      if (j) note('Human', 1011, yj + 94, 53, L, t, 4220.27, 4222.14)
      else note('Model', 1011, yj - 98, 53, Y, t, 4217.39, 4220.01)
    })
  }
  const v1 = 1 - E(t, 4216.17, 4218.23)
  note('Chain of thought', 1014, 291, 60, Y, t, 4186.17, 4188.89, v1)
  note('Answer', 1616, 296, 54, G, t, 4189.31, 4191.12, v1)
  const l = win(t, 4229.14, 4240.53, 2.69)
  if (l) line(698, 694, 698 + 644 * l, 694, L, 3.9, l)
}
function user(t) {
  const p = E(t, 4281.22, 4286.72)
  const dx = E(t, 4271.31, 4275.87)
  const x = 960
  const tokens = row(parts, x, 160, 79)
  const room = win(t, 4271.37, 4278.73, 1.25)
  tokens.forEach((p, i) => (p.x += room * (i < 5 ? -35 : i > 5 ? 35 : 0)))
  render(tokens)
  const A = win(t, 4269.37, 4278.86, 2.44)
  if (A) mark(tokens[5], t, 4272.62, 4277.4, Y, 22)
  const modelY = 489
  model(960, modelY, 0.98, E(t, 4270.92, 4273.66))
  put('hth', 349, modelY, 92, t, 4271.63, 4273.08)
  follow(t, [463, modelY], [741, modelY], 4273.18, 4275.68, Y)
  follow(t, [1183, modelY], [1472, modelY], 4275.16, 4277.32, P)
  put('thp', 1569, modelY, 89, t, 4276.41, 4278.61)
  note('Training', 363, 778, 54, P, t, 4285.76, 4287.95)
  note('ChatGPT', 1571, 778, 54, W, t, 4280.61, 4283.09)
  follow(t, [493, 778], [1372, 778], 4288.74, 4293.23, P)
  const k = win(t, 4294.3, 4300.64, 1.95)
  if (k)
    scope(k, () => {
      put('x', 206, 370, 56, t, 4294.98, 4296.37)
      put('y', 321, 370, 56, t, 4296.02, 4297.17)
    })
}
function preference(t) {
  const y = 264
  note('Which answer do you prefer?', 960, 178, 63, W, t, 4308.74, 4311.44)
  put('x', 314, 509, 89, t, 4308.86, 4310.16)
  for (let j = 0; j < 2; j++) {
    const v = 414 + 214 * j
    const col = j ? L : G
    follow(t, [383, 509], [972, v], 4310.01 + j * 0.48, 4312.55 + j * 0.45, col, j ? -59 : 59)
    vector(1234, v, 397, 62, col, E(t, 4310.61 + j * 0.59, 4313.08 + j * 0.87))
  }
  note('RL', 1628, 507, 74, Y, t, 4317.14, 4319.33)
}
function phases(t) {
  const x = 486,
    y = 394
  const f = win(t, 4346.99, 4356.89, 2.18)
  const shift = E(t, 4334.24, 4339.26)
  note('Pretraining', x, 712, 63, M, t, 4322.69, 4324.77)
  for (let j = 0; j < 5; j++) {
    const y0 = 218 + j * 91
    const col = j % 2 ? C : M
    const inpt = E(t, 4321.21 + j * 0.49, 4323.43 + j * 0.59)
    vector(x, y0, 601, 49, col, inpt, 17)
    const d = E(t, 4326.12 + j * 0.51, 4328.19 + j * 0.74)
    vector(1322, y0, 428, 49, C, d, 12)
    vector(1631, y0, 126, 49, G, d, 4)
    if (f && j % 2) vector(x + 229.79, y0, 141.41, 49, G, f, 4)
  }
  put('x', 1322, 107, 63, t, 4328.53, 4329.41)
  put('y', 1631, 107, 63, t, 4329.47, 4330.68)
  note('Instruction tuning', 1413, 712, 58, P, t, 4327.55, 4330.07)
  if (shift) bezier(825, y, 1054, y, shift, Y)
  const mark = win(t, 4338.67, 4344.28, 1.43)
  if (mark) line(1173, 775, 1173 + 469 * mark, 775, P, 3.8, mark)
}
function experts(t) {
  const r = E(t, 4363.65, 4366.46)
  const q = E(t, 4378.16, 4381.44)
  const lora = E(t, 4383.21, 4385.32)
  const lift = E(t, 4381.65, 4384.4)
  const y = 500 - 152 * lift
  for (let j = 0; j < 4; j++) {
    const x = 377 + j * 388
    const p = E(t, 4359.44 + j * 0.62, 4361.53 + j * 0.74)
    if (!p) continue
    const col = [C, Y, G, L][j]
    const A = j % 2 ? 1 - 0.45 * r * (1 - q) : 1
    expert(t, x, y, j, 1.19, -2, -1, p * A)
    scope(A, () => net(x, y - 204, 1.17, p, col))
    const h = win(t, 4362.57 + j * 0.27, 4367.05, 1.35)
    if (h && !(j % 2)) quad(x, y, 246, 193, h, P)
    if (q) quad(x, y, 246, 193, q, P)
  }
  if (lora) {
    note('LoRA', 493, 701, 60, G, t, 4383.72, 4385.37)
    eq('Wa plus Aa Bb', 1119, 690, 88, t, 4384.01, 4387.82)
  }
}
function draw(t) {
  const a = win(t, 3859.42, 3867.72, 3.17)
  const b = win(t, 3901.81, 3910.59, 3.17)
  if (t < 3865.61) scope(1 - E(t, 3863.03, 3865.61), () => align(a, -1, () => prior.scale(3857.94)))
  if (t >= 3861.02 && t < 3908.26) scope(1 - E(t, 3906.12, 3908.26), () => align(a + b, 1, () => why(t)))
  if (t >= 3905.03 && t < 4012.42) scope(1 - E(t, 4009.31, 4012.42), () => align(b, -1, () => pairs(t)))
  if (t >= 3941.02 && t < 4059.85)
    scope(1 - E(t, 4056.89, 4059.85), () => align(win(t, 4052.22, 4062.72, 3.43), -1, () => loss(t)))
  const d = win(t, 4089.61, 4098.89, 3.57)
  if (t >= 4054.31 && t < 4096.19)
    scope(1 - E(t, 4093.54, 4096.19), () => align(win(t, 4052.22, 4062.72, 3.43) + d, 1, () => sft(t)))
  const e = win(t, 4132.11, 4140.73, 3.14)
  if (t >= 4092.4 && t < 4138.27)
    scope(E(t, 4092.42, 4094.52) * (1 - E(t, 4135.44, 4138.27)), () => align(d + e, -1, () => question(t)))
  const f = win(t, 4183.21, 4191.35, 3.03)
  if (t >= 4135.24 && t < 4188.36) scope(1 - E(t, 4186.07, 4188.36), () => align(e + f, 1, () => math(t)))
  const g = win(t, 4266.59, 4275.73, 3.42)
  if (t >= 4186.15 && t < 4272.83)
    scope(1 - E(t, 4270.34, 4272.83), () => align(f + g, -1, () => reasoning(t)))
  const h = win(t, 4306.11, 4315.49, 3.38)
  if (t >= 4269.37 && t < 4312.72)
    scope(E(t, 4269.37, 4271.18) * (1 - E(t, 4310.43, 4312.72)), () => align(g + h, 1, () => user(t)))
  const i = win(t, 4319.75, 4329.53, 3.66)
  if (t >= 4308.74 && t < 4327.37)
    scope(1 - E(t, 4324.21, 4327.37), () => align(h + i, -1, () => preference(t)))
  const l = win(t, 4356.66, 4366.82, 3.92)
  if (t >= 4321.21 && t < 4364.26) scope(1 - E(t, 4361.31, 4364.26), () => align(i + l, 1, () => phases(t)))
  if (t >= 4359.44) align(l, -1, () => experts(t))
}
module.exports = { init, draw }
