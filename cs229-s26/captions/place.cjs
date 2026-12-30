// Place the two XeLaTeX pages per cue using their ink bounds at 2x.
'use strict';
const fs = require('node:fs');
const {createCanvas, loadImage} = require('@napi-rs/canvas');
const count = Number(process.argv[2]);
if (!Number.isInteger(count) || count < 1 || count > 36) throw Error('invalid batch size');

const W = 3840, H = 360, LH = 320;
const strip = createCanvas(W,H), ctx = strip.getContext('2d');
const dst = createCanvas(W/2,H/2), small = dst.getContext('2d');
const line = createCanvas(W,LH), g = line.getContext('2d');
const outline = createCanvas(W,LH), edge = outline.getContext('2d');

async function place(page, chinese, above = 0) {
  const id = String(page).padStart(String(count*2).length, '0');
  const image = await loadImage(fs.readFileSync('line-' + id + '.png'));
  if (image.width !== W || image.height !== LH) throw Error('invalid page size');
  g.clearRect(0,0,W,LH);
  g.drawImage(image,0,0);
  const pixels = g.getImageData(0,0,W,LH);
  const p = pixels.data;
  let top = LH, bottom = -1, left = W, right = -1;
  for (let y=0; y<LH; y++) for (let x=0; x<W; x++) {
    const k = 4*(y*W+x);
    if (p[k+3] < 4) continue;
    top = Math.min(top,y); bottom = Math.max(bottom,y);
    left = Math.min(left,x); right = Math.max(right,x);
    p[k] = p[k+1] = p[k+2] = 255;
  }
  // Lift tall fractions first. Move English only if it would collide.
  let dy = chinese ? Math.max(12-top, Math.min(-42,180-bottom)) : 79;
  if (!chinese && Math.floor((dy+top)/2)-above < 9) dy = (above+12)*2-top;
  const margin = 160 + (chinese ? 7 : 0);
  if (top > bottom || top === 0 || bottom === LH-1 || left < margin ||
      right >= W-margin || top+dy < 0 || bottom+dy >= H) {
    throw Error('empty or clipped line on page ' + page);
  }
  g.putImageData(pixels,0,0);
  if (chinese) {
    edge.globalCompositeOperation = 'source-over';
    edge.clearRect(0,0,W,LH);
    edge.drawImage(line,0,0);
    edge.globalCompositeOperation = 'source-in';
    edge.fillStyle = '#100950';
    edge.fillRect(0,0,W,LH);
    for (let i=0; i<32; i++) {
      const angle = i*Math.PI/16;
      ctx.drawImage(outline,Math.round(7*Math.cos(angle)),dy+Math.round(7*Math.sin(angle)));
    }
  }
  ctx.drawImage(line,0,dy);
  return [Math.floor((top+dy)/2), Math.ceil((bottom+dy)/2)];
}

function save(name) {
  small.imageSmoothingEnabled = true;
  small.imageSmoothingQuality = 'high';
  small.drawImage(strip,0,0,W/2,H/2);
  fs.writeFileSync(name + '.png', dst.toBuffer('image/png'), {flag: 'wx', mode: 0o600});
}

async function main() {
  ctx.fillStyle = '#000';
  ctx.fillRect(0,0,W,H);
  save('blank');
  for (let i=0; i<count; i++) {
    ctx.fillRect(0,0,W,H);
    const zh = await place(2*i+1,true);
    const en = await place(2*i+2,false,zh[1]);
    if (en[0]-zh[1] < 9 || zh[0] < 5 || en[1] >= 166) throw Error('spacing at cue ' + (i+1));
    save('card' + i);
  }
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
