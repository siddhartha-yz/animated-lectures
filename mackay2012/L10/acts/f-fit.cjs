'use strict'
// pp.70 and 76. The purple and grey densities include their half weights.
// At full scale one is almost vertical. Open up just that bit of the
// existing axes so the grey-to-green overlap is actually visible.
const {c,E,win,mix,scope,math,load,at,row,rule,line,disk,stroke,letters,label,ink,rgb,curve,tip,underline,C,G,Y,R,W,L,T,B,O}=require('./chalk.cjs')
const J=require('./e-mesh.cjs'),D=require('./e-decay.cjs'),H=require('./f-contours.cjs')
const S=require('./e-sheets.cjs'),M=require('./window.cjs'),A=require('./e-labs.cjs')
const violet='#CC8BFF',grey='#B8C7D4'
async function init(){
 await load({
  'ff.l1':[math`\hat\lambda_1`,Y],'ff.l2':[math`\hat\lambda_2`,O],
  'ff.t1':[math`\frac{e^{-x/\hat\lambda_1}}{2\hat\lambda_1}`,violet],
  'ff.t2':[math`\frac{e^{-x/\hat\lambda_2}}{2\hat\lambda_2}`,grey],
  'ff.pdf':[math`P(x\mid\hat\lambda_1,\hat\lambda_2)`,G],
  'ff.1':['0.080025',Y],'ff.2':['2.8289',O],
  'ff.4a':['2.1017',Y],'ff.4b':['2.1017',O]
 })
}
const terms=f=>[v=>D.density(v,f.ml[0])*.5,v=>D.density(v,f.ml[1])*.5,
  v=>D.density(v,f.ml[0])*.5+D.density(v,f.ml[1])*.5]
const fun=[terms(D.third),terms(H.fourth)]
const col=[violet,grey,G]
function trace(t,f,x,y,w,h,maxX,maxY,a,b,index,size=6,amp=1){
 const p=E(t,a,b)
 if(amp<.001||p<.001)return
 c.save();c.beginPath();c.rect(x-3,y-h-7,w+6,h+12);c.clip()
 c.beginPath()
 // A square parameter gives many samples where the first graph bends.
 for(let i=0;i<=288;i++){
  const v=maxX*(p*i/288)**2
  const X=x+w*v/maxX,Q=y-h*f(v)/maxY
  if(i)c.lineTo(X,Q);else c.moveTo(X,Q)
 }
 stroke(col[index],size,amp)
 c.restore()
}
const offsets=[7,19,6,21,24,11,25,13]
function marks(t,p,f,start,duration=.76){
 const j=f===D.third?D.jitters[2]:offsets
 for(const [k,v] of f.xs.entries()){
  const a=start+duration*.79*k/7
  A.marker(t,p.X(v),p.y-12-j[k]*1.41,9.57,a,a+duration*.36,C,1,4.38)
 }
}
function ticks(t,p,a,b,fast=false){
 const {x,w,h,y,yt,X,Y:yp}=p
 const u=E(t,a+.04,b)
 M.axes(t,[x,y,w+55,h+39],a,b)
 for(let k=0;k<=16;k+=2){
  const xx=X(k)
  line(xx,y-8,xx,y+9,W,2.86,u)
  label(k,xx,y+48,37,W,u)
 }
 at('cb.x',x+w+86,y+38,55,t,a+.18,b+.26)
 for(const k of yt){
  const yy=yp(k)
  line(x-8,yy,x+8,yy,W,2.76,u);label(k,x-20,yy,35,W,u,{align:'right'})
 }
}
function inset(t,p){
 const span=win(t,3986.13,3997.11,2.42)
 if(span<.001)return
 const x=p.x,y=p.y,w=p.w/16,h=p.h*.43
 const xo=mix(x,874,span),yo=mix(y,546,span),wo=mix(w,724,span),ho=mix(h,199,span)
 const ink=E(span,.26,.96)
 scope(E(span,.06,.41),()=>{
   M.bracket(t,x+4,y+14,w-2,3986.06,3987.31,C,1,8)
   line(x+w,y-h,x+w,y,C,2.65,.87)
   line(x,y-h,x+w,y-h,C,2.65,.87)
   line(x+w,y-h,xo-91*ink,yo-ho,C,2.57,.65)
   line(x+w,y,xo,yo,C,2.57,.65)
 })
 scope(ink,()=>{
   c.fillStyle='#000000';c.fillRect(xo-3,yo-ho-7,wo+2,ho+12)
   line(xo,yo,xo+wo+25,yo,W,3.18)
   line(xo,yo-ho-10,xo,yo,W,3.16)
   for(let k of [0,.2,.4,.6,.8,1]){
     const a=xo+k*wo
     line(a,yo-7,a,yo+8,W,2.53);label(k,a,yo+39,32,W)
   }
   for(let k of [.2,.4]){
     const b=yo-k*ho/.43
     line(xo-6,b,xo+7,b,W,2.41);label(k,xo-16,b,31,W,1,{align:'right'})
   }
   for(let j=0;j<3;j++)
    trace(t,fun[0][j],xo,yo,wo,ho,1,.43,0,1,j,j===2?6:5.2)
   const u=win(t,3991.93,3995.81,.8)
   if(u>.001){
    const m=.235
    const xx=xo+wo*m,yy=yo-ho*fun[0][1](m)/.43
    rule(t,xx-29,yy+47,xx-4,yy+7,3992.42,3993.56,grey,3.31,u,12.5)
   }
 })
}
function draw(t,last=false){
 const f=last?H.fourth:D.third
 const start=last?4282.79:3962.97
 const x=234,w=1446,y=730,h=497,high=last?.5:1
 const p={x,w,y,h,X:v=>x+w*v/16,Y:v=>y-h*v/high,
      yt:last?[.1,.2,.3,.4,.5]:[.2,.4,.6,.8,1]}
 ticks(t,p,start,start+(last?.61:1.3),last)
 const a=last?4283.31:3964.41
 const arr=last?[4283.47,4283.51,4283.65]:[3974.77,3978.86,3981.8]
 for(let j=0;j<3;j++){
  const b=arr[j]+(last?1.63:j===2?4.14:2.68)
  trace(t,fun[last?1:0][j],x,y,w,h,16,high,arr[j],b,j,j===2?6.42:5.56)
 }
 marks(t,p,f,a,last?.74:2)
 const u=last?4283.26:3967.8
 const first=last?['ff.4a','ff.4b']:['ff.1','ff.2']
 for(let i=0;i<2;i++){
  const b=u+(last?.52:2.72)*i,d=last?.58:1.77
  row(t,661+609*i,81,60,[['ff.l'+(i+1),b,b+d*.43],['cb.eq',b+d*.4,b+d*.62],[first[i],b+d*.58,b+d*1.32]],.15)
 }
 if(last){
  at('ff.pdf',884,228,67,t,4283.77,4285.12)
  return
 }
 const move=E(t,3981.53,3983.74)
 const {layout}=require('./chalk.cjs')
 const q=layout(1089,223,60,['ff.pdf','cb.eq','ff.t1','dm.plus','ff.t2'],.27)
 at('ff.t1',mix(661,q[2].x,move),223,60,t,3975.04,3977.84)
 at('ff.t2',mix(1270,q[4].x,move),223,60,t,3979.06,3981.48)
 at('dm.plus',q[3].x,223,60,t,3983.19,3983.96)
 at('ff.pdf',q[0].x,223,60,t,3982.63,3985.21)
 at('cb.eq',q[1].x,223,60,t,3985.16,3985.94)
 inset(t,p)
}
module.exports={init,marks,trace,ticks,draw}
