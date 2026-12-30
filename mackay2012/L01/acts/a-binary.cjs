const {c,W,K,E,T,prep,book,scope,win,mix,smooth,trace,poly,ink,say,local,label,line,tex,slot,write,box,gold,aqua,green,sky,lav,red,teal}=require('./a-ink.cjs')
const {drive}=require('./a-channels.cjs')
const {createCanvas}=require('@napi-rs/canvas')
async function init(){
 const defs=[
  ['x','x',aqua],['y','y',green],['0','0',W],['1','1',W],['no','1-f',green],['flip','f',red],
  ['noflip',T`P(y=0\mid x=0)`,W],['flipped',T`P(y=1\mid x=0)`,W],['fval',T`0.1`,gold],['nfile',T`N=10{,}000`,aqua],['q','1',aqua]
 ]
 for(const [id,math,col] of defs)await prep('ab'+id,math,col)
 image=twoTone()
}
let image
// The lecture projection transmits a black-and-white drawing. Here we transmit our
// own drawing of a platter. No part of the original cartoon is used.
function twoTone(){
 const n=64,planes=[0,1].map(()=>createCanvas(n,n))
 let state=144
 for(let j=0;j<2;j++){
  const ctx=planes[j].getContext('2d')
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const d=Math.hypot(x-29,y-29)
   const arm=x>34&&y>13&&y<=51&&Math.abs(x-36-(y-12)*.43)<2.8
   const bit=(d<25&&(d>22||Math.abs(d-18)<.84||Math.abs(d-12)<.84||d<6&&d>2))||arm||Math.hypot(x-52,y-51)<5
   state=(Math.imul(1664525,state)+1013904223)>>>0
   const b=j&&state/4294967296<.1?!bit:bit
   ctx.fillStyle=b?'#0A2130':j?'#FFE496':'#9DEFFF';ctx.fillRect(x,y,1,1)
  }
 }
 return planes
}
function projection(t){
 const a=win(t,575.33,591.03,1.5),noise=E(t,577.41,581.9)
 scope(a,()=>{
  c.imageSmoothingEnabled=false
  c.drawImage(image[0],173,273,384,384)
  c.drawImage(image[0],1362,273,384,384)
  if(noise>0)scope(1,()=>{c.beginPath();c.rect(1362,273,384,384*noise);c.clip();c.drawImage(image[1],1362,273,384,384)})
  trace(577,465,682,465,W,1,5)
  trace(1238,465,1343,465,W,1,5)
 })
}
function diagram(t){
 const travel=E(t,611,614.29),toDisk=E(t,669.12,672.39)
 const x=986-travel*437,y=467,s=1.13-.11*travel
 const tx=x-254*s,rx=x+254*s
 const header=1-E(t,667.8,671.94)
 say('Binary symmetric channel',960-411*travel,102,65-10*travel,aqua,t,580.8,588.64,header)
 const hot=[win(t,644.43,647.68,.48),win(t,650.21,654.65,.53)]
 const thrown=win(t,640.62,644.48,.47)
 const emph=win(t,615,624.5,.92)
 const targets=[y-153*s,y+153*s]
 const fadeInput=1-E(t,611.3,613.93)
 say('input',tx-210,y-89,60,aqua,t,591.03,592.84,fadeInput)
 write('abx',tx-199*fadeInput,y,77+7*fadeInput,t,592.74,595.07)
 write('aby',rx,y,77,t,611.27,613.86)
 for(let j=0;j<2;j++){
  const yj=targets[j]
  write('ab'+j,tx,yj,s*101+9*(hot[j]+(j?0:thrown)),t,595.29+j*1.48,596.34+j*1.46)
  write('ab'+j,rx,yj,s*101+9*(hot[j]+(j?thrown:0)),t,608.38+j*.86,609.16+j*.89)
  const p=Math.max(hot[j],j?0:emph)
  trace(tx+57*s,yj,rx-57*s,yj,green,smooth(t,602.52+1.68*j,604.28+1.62*j),5+6*p,22+6*p)
  const q=j?0:Math.max(thrown,win(t,632.53,640,.6))
  const ya=yj+(j?-47:47)*s,yb=targets[1-j]+(j?47:-47)*s
  trace(tx+67*s,ya,rx-67*s,yb,red,smooth(t,606.28+j*.86,607.29+j*.87),4+6*q,20+6*q)
  write('abno',x,yj+(j?85:-85),66,t,j?649.6:619.13,j?650.84:620.73)
  write('abflip',x+(j?139:-139),y+18,66,t,j?649.33:637.31,j?650.35:638.84)
 }
 // The two equations refer to the top input only; do not swap them for the spoken symmetric case.
 scope(1-toDisk,()=>{
  for(let i=0;i<2;i++){
   const y=targets[i],key=i?'abflipped':'abnoflip',sz=74
   const x0=991+book.get(key).w*sz*.5
   write(key,x0,y,sz,t,i?631.19:613.07,i?637.04:618.99)
   write('aeq',1583,y,sz,t,i?637.02:619.01,i?637.64:619.58)
   write(i?'abflip':'abno',i?1682:1735,y,sz,t,i?637.6:619.55,i?639.12:621.54)
  }
 })
}
function unit(t){
 const shift=E(t,698.65,703.47)
 const spot=E(t,715.31,723.18)
 const x=1462-502*shift+300*spot
 const y=393-29*shift+32*spot
 const reveal=E(t,672.42,674.65)
 const sz=1.47+.29*shift-.34*spot
 const power=14+3*E(t,672.26,675.87)+9*E(t,679.95,688.3)+7*E(t,736.23,745.92)
 scope(reveal*(1-E(t,757.58,761.86)),()=>{
  local(x,y,sz,()=>drive(power,1))
  say('Cambridge Blue Disk Drives',x,135-47*shift,53,aqua,t,676.93,680.67,1-E(t,714.6,717.88))
 })
 const y0=y+sz*160+12

 scope(1-E(t,772.2,776.5),()=>{
 write('abflip',x-125,y0,100,t,688.35,689.46)
 write('aeq',x-28,y0,99,t,689.56,690.02)
 write('abfval',x+106,y0,99,t,690.03,692.07)
 })
 // As projected: the failed slide build is visible while he retries.
 label('No such file or directory',960,803,52,red,win(t,708.08,713.19,.45))
}
function file(t){
 const fade=1-E(t,772.2,776.5)
 const move=E(t,757.53,761.48)
 label('Q',134,130,58,aqua,win(t,718.13,759.33,.58))
 write('abq',188,130,63,t,718.65,719.36,win(t,718.13,759.33,.58))
 scope(fade,()=>{
  say('a file of',376,241+395*move,59,W,t,723.12,725.62)
  write('abnfile',702,241+395*move,75,t,726.28,732.53)
  say('bits',986,241+395*move,58,W,t,732.93,734.82)
  scope(1-E(t,756.64,758.8),()=>{
  say('is stored',609,394,60,W,t,735.52,739.65)
  say('then read',609,503,60,W,t,744.53,748.8)
  trace(784,394,1062,394,aqua,smooth(t,737,742.68),5)
  trace(1062,503,784,503,green,smooth(t,744.56,749.26),5)
  })
 })
}
function binary(t){
 if(t<591.04)projection(t)
 if(t>580.79&&t<701.45)scope(1-E(t,698.3,701.42),()=>diagram(t))
 if(t>=671.39)unit(t)
 if(t>=718.1)file(t)
}
module.exports={init,binary}
