'use strict'
// The projection changes 31 times, around one second apart. Keep
// the first display and all subsequent changes without a counter.
const last=require('./e.cjs')
const F=require('./c-fit.cjs')
const P=require('./b-surface.cjs')
const Z=require('./e-weights.cjs')
const A=require('./e-extrapolation.cjs')
const Q=require('./e-prediction.cjs')
const series=require('./f-series.cjs')
const {states}=require('./f-plots.cjs')
const {c,E,disk,win,scope,local,letters,at,enter,mix,line,rule,row,underline,under,stroke,clamp,W,Y,R,C,G,O}=require('./ink.cjs')
async function init(){await last.init();await series.init()}
function all(t){
 const select=E(t,4246.04,4249.62)
 const p=Z.chart(t,{x:977,size:653,late:0,forecast:true,showOpt:false})
 c.save();c.beginPath();c.rect(p.left+2,p.top+2,p.s-4,p.s-4);c.clip()
 if(select<1)scope(1-select,()=>Z.cloud(t,p,1,1,1-select))
 if(select>.001)Z.cloud(t,p,2,select,0)
 Z.path(t,p,40000)
 c.restore()
 letters('40 000 iterations',977,52,49,Y,t,4186.51,4189.26,1-E(t,4244.88,4246.29))
}
function subset(t){
 Z.chart(t,{x:977,size:653,late:1,forecast:true})
 letters('Every 100th sample from 10 000 to 40 000',977,51,46,Y,t,4265.13,4267.92)
}
// The lecturer describes the previous boundary a moment after the
// projector switches. Hold the same samples until he actually says
// "blue" or "yellow". All measurements stay on the source clock in
// f-plots.cjs. Preserve the order, the full set and the two endpoints.
const spoken=new Map([
 [4304.44,4304.98],[4305.44,4305.62],[4306.44,4307.15],
 [4307.44,4308.34],[4308.44,4309.14],[4309.44,4309.88],
 [4310.44,4310.59],[4311.48,4311.55],[4312.48,4313.46],
 [4313.48,4314.69],[4314.48,4315.36],[4315.48,4316.05],
 [4316.48,4316.72]
])
function weights(t){
 let w=states[0][1]
 for(let i=1;i<states.length;i++){
   const [sourceTime,v]=states[i]
   const a=spoken.get(sourceTime)??sourceTime
   if(t<a-.138)break
   if(t<a+.138){
     const u=E(t,a-.138,a+.138)
     return v.map((n,j)=>mix(w[j],n,u))
   }
   w=v
 }
 return w
}
function focus(t,x,y){
 const a=E(t,4275.11,4276.66)
 if(a<.001)return
 const u=E(t,4280.04,4281.09),v=E(t,4283.84,4284.63)
 scope(a,()=>{
  const f=Q.sigmoid(t,x,y,94,'sample')
  underline(t,(f[0].l+f[2].r)/2,y+90,f[2].r-f[0].l,4276.14,4279.13,Y,4.56,1-u)
  under(t,f[4],4280.43,4281.63,O,.958,u*(1-v))
  under(t,f[2],4283.86,4284.79,C,.958,v)
 })
}
// Keep A and B legible as the red and purple boundaries pass under
// them, with the same small clearance as the shafts of the probes.
function clearance(p,pt,hot=0){
 const [x,y]=p(...pt)
 disk(x-55.3-5*hot,y-3.8,25.4+2.58*hot,'#000')
}
function input(t){
 const s=win(t,4274.23,4288.26,1.77)
 const x=994-392*s
 const w=weights(t)
 local(x,438,1.018-.091*s,()=>{
  c.translate(-960,-459)
  const p=P.camera(960,459,1,1)
  P.coordinates(t,p,1,1)
  // Keep the red zero contour and violet ±1 marks distinct from
  // the five-colour prediction maps which follow the board passage.
  const h=E(t,4292.21,4292.82)
  if(h>.001){
   for(const v of [-1,0,1]){
    const pair=F.level(w,v)
    if(!pair)continue
    rule(t,...p(...pair[0]),...p(...pair[1]),4292.19,4292.85,v?P.periwinkle:P.scarlet,v?4.62:6.82)
   }
   P.normal(t,p,w,{u:E(t,4292.46,4293.04)})
  }
  F.training(t,p)
  const hi=[win(t,4308.57,4317.52,.558),win(t,4300.57,4308.39,.512)]
  for(const [j,pt] of [A.A,A.B].entries()){
   const name=j?'B':'A'
   const z=P.act(w,...pt)
   const hot=hi[j]
   const more=win(t,4320.88+j*1.31,4324.72,.634)
   const opt={hot:hot+.77*more,width:5.96+1.81*hot}
   clearance(p,pt,opt.hot)
   A.cross(t,p,pt,name,-1,0,opt)
   if(hot>.001){
    // The markers are probes, not observations. A fleeting hue on
    // their shafts follows the side of the *current* zero contour.
    const u=E(z,-.038,.038)
    for(let k=0;k<2;k++)A.cross(t,p,pt,name,-1,0,{...opt,alpha:hot*(k?u:1-u),col:F.colors[k]})
   }
  }
 })
 if(s>.001)scope(E(s,.67,.975),()=>focus(t,1405,430))
}
function draw(t){
 if(t<4245.31)return enter(t,4243.71,4245.31,last.draw,all,1)
 if(t<4260)return enter(t,4249.68,4251.16,all,series.weights)
 if(t<4269.42)return enter(t,4264.11,4265.71,series.weights,subset,0)
 enter(t,4269.42,4271.61,subset,input,1)
}
module.exports={init,draw,input,weights,clearance}
