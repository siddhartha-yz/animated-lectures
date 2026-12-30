'use strict'
// pp.14–16. There is one set of 300 observations and two ways to group
// them. Bin membership comes from the original histograms, not rounded x.
const {c,E,mix,win,scope,stroke,letters,label,math,at,row,load,line,rule,curve,tip,underline,hand,ink,ring,disk,box,rgb,C,Y,G,W,L,O,B,T,R}=require('./chalk.cjs')
const M=require('./window.cjs'),D=require('./a-density.cjs'),A=require('./a-log.cjs')
async function init(){
 await D.init()
 await load({
 'h.F':['F_b',C],'h.log':math`\log`,'h.zero':[math`F_b=0`,R],
 'h.inf':[math`-\infty`,R],'h.mean':[math`\langle F\rangle`,O],
 'h.con':[math`\mathrm{constant}`,L],'h.min':'-','h.ap':math`\approx`,'h.fr':[math`\frac{x}{\lambda}`,Y],
 'h.1':['1',C],'h.2':['2',C],'h.3':['3',L],'h.4':['4',L]
 })
}
const log=y=>Math.log10(y)
const charts=[[162,708,674,409],[1061,708,689,409]]
function plot(t,[x,y,w,h],data,depth,k,opts={}){
 const {a=0,sub=1,axis=1,labelAlpha=1}=opts
 const coarse=data.length===10
 const maxCount=coarse?90:20
 const sw=coarse?4.4:3
 const u=coarse?O:G
 const yy=val=>mix(y-h*val/maxCount,val>0?y-h*log(val)/2:y+57,k)
 const dx=w/data.length
 const left=x-w/19,baseline=y+78*k
 M.axes(t,[left,baseline,w*22/19,h+36+78*k],a,a+.94,W,12)
 if(t>a+1){
  for(let [val,z] of [[0,left],[5,left+5*w/19],[10,left+10*w/19],[15,left+15*w/19],[20,x+w]]){
   const p=E(t,a+.92,a+1.45)*labelAlpha
   line(z,baseline-9,z,baseline+8,W,2.4,p);label(val,z,baseline+40,35,W,p)
  }
  at('win.x',x+w*21.2/19,baseline+39,47,t,a+1,a+1.63,labelAlpha)
  for(let val of coarse?[0,30,60,90]:[0,5,10,15,20]){
   const v=y-h*val/maxCount,p=(1-E(k,.03,.49))*E(t,a+.94,a+1.61)*labelAlpha
   line(left-9,v,left+8,v,W,2.4,p);label(val,left-40,v,34,W,p)
  }
  for(let val of [1,10,100]){
   const v=y-h*log(val)/2,p=E(k,.48,.95)*labelAlpha
   line(left-8,v,left+8,v,W,2.6,p);label(val,left-33,v,33,W,p)
  }
  for(let p=0;p<2;p++)for(let j=2;j<=9;j++){
   const v=y-h*(p+log(j))/2
   line(left,v,left+6,v,W,1.8,k*.91*labelAlpha)
  }
 }
 if(depth<=0)return
 const steps=[],cap=depth*data.length
 c.beginPath()
 for(let i=0;i<data.length;i++){
   const n=data[i],p=E(cap,i,i+1)
   if(p<=0)continue
   const z=x+dx*i,Y=yy(n)
   if(n>0){
    const cy=mix(y,Y,p)
    const q=coarse?.24:.35
    box(z,cy,dx,y-cy,u,p*q*(1-k))
    steps.push([z,cy,dx,n])
   }else steps.push([z,y,dx,0])
 }
 c.beginPath()
 for(let i=0;i<steps.length;i++){
  const [z,v,dx,n]=steps[i]
  if(!n)continue
  const prev=i===0?0:steps[i-1][3]
  const vy=i===0?y:steps[i-1][1]
  const floor=!prev&&i>0?y+52*k:y
  c.moveTo(z,prev?vy:floor)
  c.lineTo(z,v)
  c.lineTo(z+dx,v)
  if(i===steps.length-1||!steps[i+1][3]){
   c.lineTo(z+dx,i===steps.length-1?y:y+52*k)
  }
 }
 stroke(u,sw)
 if(k<1){
  for(let i=1;i<steps.length;i++){
   const [z,v,_,n]=steps[i]
   if(n&&steps[i-1][3])line(z,Math.max(v,steps[i-1][1]),z,y,u,sw*.8,1-k)
  }
 }
}
function fromStrip(t,chart,thin){
 const [x,y,w,h]=chart
 const move=E(t,797.5,800.94)
 const begin=thin?806.66:801.02
 const scale=thin?5:3.2
 const r0=thin?[x,135,w,117]:D.rect
 const r=[mix(r0[0],x,move),mix(r0[1],91,move),mix(r0[2],w,move),mix(r0[3],108,move)]
 const tr=E(t,begin,begin+4.08)
 M.strip(t,r,thin?805.43:0,1.17,W,1-E(t,begin+3.36,begin+5.6))
 const n=thin?100:10,dx=w/n
 const reveal=E(t,begin+.09,begin+1.56)*(1-E(t,begin+3.4,begin+5.45))
 for(let j=1;j<n;j++)line(x+j*dx,r[1],x+j*dx,r[1]+r[3],thin?G:O,thin?1.54:2.5,reveal)
 const q=1-E(t,begin+3.12,begin+5.3)
 const ranks=new Uint8Array(n)
 if(q>.001){
  const u=thin?E(t,805.53,807.36):1
  scope(q*u,()=>{
   c.beginPath()
   for(let [a,b,j] of M.marks){
    const i=thin?j:Math.floor(j/10)
    const v=ranks[i]++
    const p=E(t,begin+1.06*i/n,begin+2.54+1.06*i/n)
    const col=thin?1:6
    const y0=thin?y-(v+.5)*h/20:y-(Math.floor(v/col)+.55)*col*h/90
    const px=mix(r[0]+a*r[2],x+dx*(i+((v%col)+.5)/col),p)
    const py=mix(r[1]+(.5+b*.72)*r[3],y0,p)
    c.moveTo(px,py-1.4);c.lineTo(px,py+1.4)
   }
   stroke(rgb(C,thin?G:O,tr),thin?4.15:4.9)
  })
 }
}
function spread(t,again=false,sel=-1){
 const lg=again?1:E(t,825.65,828.29)
 for(let j of [0,1]){
  if(sel>=0&&sel!==j)continue
  const [x,y,w,h]=charts[j]
  const data=j?M.bins:M.wide
  const start=j?806.51:800.21
  if(!again&&t<start-.9&&j)continue
  const phase=again?1:E(t,start,start+.47)
  const n=data.length
  if(!again&&t<start+7)fromStrip(t,charts[j],j===1)
  scope(phase,()=>{
   plot(t,charts[j],data,again?1:E(t,start+3.1,start+5.96),lg,{a:again?0:start})
   if(!again){
    const b=E(t,start+4.73,start+6.71)
    const left=x+181
    at('h.F',x+w*.49+lg*49,148,59,t,start+4.9,start+6.11)
    at('h.log',x+w*.49-58,148,60,t,825.33,827.19)
    const count=j?100:10,p=win(t,j?813.46:812.06,818.98,.67)
    if(p>0){
     const z=x+(j?8:0)*w/n
     M.bracket(t,z,241,w/n,j?813.54:812.08,j?814.89:812.94,L,p,11)
     const a=[[left-69,157],[left-92,157],[z+w/n/2,174],[z+w/n/2,215]]
     curve(a,L,3.3,p,E(t,j?814:812.11,j?815.13:813.14))
     tip(a,L,13,p*E(t,j?815:813,j?815.39:813.4))
     at('win.Δ',left-21,149,48,t,j?813.88:812.01,j?815.24:813.06,p)
    }
   }else{
    row(t,x+w*.5,144,58,'h.log h.F',.19)
   }
  })
 }
 if(again&&sel!==1){
  // His “if you get lucky” points at the fat-bin graph. Only a stroke
  // following its general direction, no additional fitted value.
  const [x,y,w,h]=charts[0]
  c.save();c.setLineDash([15,13])
  rule(t,x+.05*w,y-h*log(82)/2,x+.95*w,y-h*log(6)/2,911.07,914.68,W,4.1,1-E(t,916.87,919.64))
  c.restore()
 }
}
const plops=[[.104,.665],[.321,.478],[.541,.344],[.688,.215],[.865,.157]]
function chalk(t){
 if(t<=831)return
 const steps=E(t,867.49,870.21)
 const x=1060,w=642,h=335,y=511
 // The chalk dots are separate from the projected histogram. The
 // lecturer taps out six syllables but leaves five short horizontal marks.
 const wait=1-E(t,864.81,867.52)
 scope(wait,()=>{
  at('h.log',163,278,62,t,833.54,834.89)
  at('h.mean',296,278,61,t,834.75,835.99)
  at('h.ap',418,278,53,t,836.07,836.54)
  at('h.con',616,278,55,t,836.36,837.34)
  at('h.min',781,278,55,t,837.33,837.61)
  at('h.fr',852,278,54,t,837.66,838.96)
  const [x,y,w,h]=[162,748,591,289]
  M.axes(t,[x,y,w+36,h+27],835.91,837.12)
  M.trace(t,x,w,z=>y-h*(.90-.69*z),837.07,838.88,Y,4.6)
  at('win.x',x+w+38,y+47,45,t,838.22,839.15)
 })
 scope(steps,()=>{
  const v=E(t,903.72,906.39)
  const p=[177,655,605,382].map((s,i)=>mix(s,charts[1][i],v))
  plot(t,p,M.bins,1,1)
  row(t,mix(446,1405.5,v),mix(157,144,v),mix(62,58,v),'h.log h.F',.19)
  const i=M.bins.indexOf(0)
  if(t>881&&t<903.76)scope(1-E(t,902.49,903.75),()=>{
   const gap=p[2]/M.bins.length,l=p[0]+(i+.5)*gap
   const a=[[l+119,425],[l+47,442],[l,575],[l,626]]
   curve(a,R,3,1,E(t,882.63,885.46));tip(a,R,15,E(t,885.23,885.72))
   at('h.zero',l+158,380,50,t,883.64,887.02)
  })
 })
 scope(1-E(t,902.75,904.34),()=>{
 at('h.F',x-42,120,68,t,841.83,843.6)
 at('h.log',x-157,120,63,t,843.74,844.89)
 M.axes(t,[x,y,w+62,h+3],844.87,847.73)
 at('win.x',x+w+55,y+53,55,t,848.03,849.2)
 for(const [i,[a,b]] of plops.entries()){
  const z=x+a*w,q=y-b*h,u=[849.67,849.94,850.16,850.34,850.53][i]
  rule(t,z-11,q,z+14,q-3,u,u+(i===4?.34:.17),C,5.7)
 }
 letters('“fit”',1600,197,60,L,t,858.67,861.36)
 const a=x+w*.602
 at('h.zero',1630,657,59,t,883.3,886.94)
 rule(t,a,242,a,769,893.21,896.28,R,4.2,1,15)
 at('h.inf',a+89,766,55,t,896.03,897.64)
 })
}
function draw(t){
 if(t<801.9){
  if(t<797.5)D.detector(t)
  else{
   c.save();c.beginPath();c.rect(0,317,912,571);c.clip();scope(1-E(t,797.51,800.08),()=>D.detector(t));c.restore()
  }
  scope(1-E(t,797.4,800.04),()=>A.logline(t))
 }
 if(t>=797.5&&t<840.4){
  scope(1-E(t,830.82,833.12),()=>spread(t,false,0))
  scope(1-E(t,838.18,840.4),()=>spread(t,false,1))
 }
 if(t>=831)chalk(t)
 if(t>=905.79)scope(E(t,905.79,907.58),()=>spread(t,true,0))
}
module.exports={init,draw,spread,plot}
