// MacKay 5634–5696. Reproject the recovered lozenges. The bottom of
// the largest tiling is outside the original page, hence the crop below.
const S=require('./ink.cjs'),M=require('./g-rows.cjs'),P=require('./g-cubes.cjs'),Flat=require('./g-flat.cjs')
const {createCanvas}=require('@napi-rs/canvas')
const {c,E,win,mix,scope,stroke,W}=S
const palette=['#FF303D','#FFD923','#3456FA'],sq=Math.sqrt(3)
const radius=1080,center=1100,mid=950
let small,large,edges
function aForty(){
 if(!small){
   small=createCanvas(1080,1080)
   P.paint(Flat.forty,540,540,525,{n:40,context:small.getContext('2d'),colors:[palette[1],palette[2],palette[0]],outline:'#FFFEFA',weight:.99})
 }
 return small
}
function at(u,v){return [center+(512-v)*radius/512,mid+u*sq*radius/512]}
function flatten(){
 if(large)return
 large=createCanvas(2200,1900)
 edges=createCanvas(2200,1900)
 const d=large.getContext('2d'),e=edges.getContext('2d')
 d.lineJoin=e.lineJoin='round'
 Flat.large.forEach((line,i)=>{
   const u=i-256
   for(let j=0;j<line.length;j++){
     const v=Math.abs(u)+1+2*j
     const p=+line[j]
     const A=at(u,v-1),B=at(u,v+1),C=at(u+1,v)
     const ps=p===0?[A,C,B,at(u-1,v)]:p===1?[A,C,at(u+1,v+2),B]:[A,at(u+1,v-2),C,B]
     P.poly(d,ps,palette[p],palette[p],.72)
     const fade=E(Math.hypot(512-v,sq*u),397,451)
     if(fade>.001){e.globalAlpha=fade;P.poly(e,ps,null,'#110A2C',.49)}
   }
 })
}
function scene(t){
 const retire=E(t,5643.93,5645.96)
 if(t<5645.96){
   const a=E(t,5634.16,5635.24)
   if(a<1)scope(1-a,()=>require('./g-break.cjs').scene(t))
   if(a>0){
     const lead=E(t,5635.15,5637.34)
     const last=M.runs.at(-1).seen.at(-1)[1]
     scope(a*(1-retire),()=>{
       const m=E(t,5642.67,5644.06)
       if(m<1)scope(1-m,()=>P.paint(last,960,261+182*lead,229+55*lead-112*m))
       for(let j=0;j<2;j++){
         const q=E(t,5634.79+.61*j,5637.47+.64*j)
         const shift=(j*2-1)*(581+67*(1-q)+47*retire)
         if(q>.002)P.paint(M.p92[j],960+shift,443,284*q-101*q*retire)
       }
     })
   }
 }
 const join=E(t,5650.03,5652.95),left=E(t,5654.22,5657.34)
 if(t>5643.56&&t<5657.35){
   const gate=E(t,5643.56,5646.54)
   const X=960-519*join-199*left,Y=443
   const r=(243+174*gate)-95*join-140*left
   const w=1080*r/525
   scope(E(t,5643.82,5644.62)*(1-left),()=>{
      c.beginPath();c.rect(X-w/2,Y-r-4,w,(2*r+8)*Math.min(gate*1.4,1));c.clip()
      c.drawImage(aForty(),X-w/2,Y-w/2,w,w)
   })
 }
 if(t>5651.35)ending(t)
}
function ending(t){
 flatten()
 const reveal=E(t,5651.35,5654.01),enter=1-E(t,5654.22,5657.34)
 const zoom=E(t,5663.18,5665.51)*(1-E(t,5670.61,5674.46))
 const turn=E(t,5666.11,5669.05)
 const r=502+(reveal-1)*259+zoom*1022
 const x=960+294*enter+zoom*(1053-390*turn)
 const y=456+zoom*973*turn
 const cut=Math.min(870,y+240*sq*r/512)
 const s=r/radius
 const w=2200*s,h=1900*s
 scope(reveal,()=>{
   c.beginPath()
   c.rect(102,12,1716,cut-12)
   c.clip()
   c.drawImage(large,x-w/2,y-h/2,w,h)
   if(zoom>.001)scope(.53*zoom,()=>c.drawImage(edges,x-w/2,y-h/2,w,h))
   const a=win(t,5660.19,5664.34,.87)
   const b=E(t,5685.93,5687.34)
   const p=a>.001?E(t,5660.24,5663.03):E(t,5686.08,5689.61)
   if(p>.001&&(a+b)>.001){
     // The projected incircle is the proposed boundary, distinct
     // from the irregular microscopic frontier in this sample.
     c.beginPath();c.arc(x,y,r*sq/2,Math.PI/2,Math.PI/2+2*Math.PI*p)
     stroke('#15172F',8.73,(a+b)*.73)
     stroke(W,4.32,a+b)
   }
 })
}
module.exports={scene,ending}
