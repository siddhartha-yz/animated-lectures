const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
// pp.7–8. The strip of 300 decays and the 8-observation demo are distinct.
// The latter, and only the latter, uses the likelihood on (0,infinity).
const A=require('./mixture.cjs'),J=require('./mesh.cjs')
const {marks}=require('./decays.cjs')
const assignments=[7,114,141],ys=[237,466,700]
async function init(){
 await J.init()
 const D={dec1:['1',Y],dec20:['20',Y],dec0:['0',C],decIn:[math`\infty`,C],
  decX:['x',W],decLambda:[math`\lambda`,Y],decQuestion:'?',decL1:[math`\lambda_1`,Y],decL2:[math`\lambda_2`,O],
  decPosterior:[math`P(\lambda\mid x_1,\ldots,x_N)`,G],decMix:[math`2^8=256`,T],decW:[math`(1,20)`,Y],decReal:[math`(0,\infty)`,C]}
 for(const [i,v] of A.sets[2].entries())D['decN'+i]=[String(v),C]
 for(let i of [0,1])D['decd'+i]=[String(i),i?Y:O]
 await load(D)
}
function strip(t){
 const travel=E(t,87.1,91.1)
 const x=198,y=mix(440,227,travel),w=1514
 const dest=E(t,99.62,105.62)
 scope(1-E(t,107.29,109.22),()=>{
 rule(t,x,y+109,x+w,y+109,83,85.46,W,3.35)
 for(let j=0;j<2;j++){
  const X=x+j*w
  rule(t,X,y+120,X,y-107,84.9+j*.4,86.45+j*.4,Y,3.2)
  at(j?'dec20':'dec1',X,y+153,53,t,85.6+j*.33,86.8+j*.33)
 }
 for(const [i,[f,j]] of marks.entries()){
  const start=85.73+2.65*(137*i%300)/300
  if(t<start)continue
  const s=E(t,start,start+.47)
  const a=x+w*f,b=y+181*j
  line(a,b-3.8*s,a,b+3.8*s,C,5.1,s)
 }
 })
 const focus=E(t,103.14,104.41)
 const lambda=layout(955,566,102,['decL1','decL2'],.94)
 at('decLambda',mix(897,lambda[0].x,dest),636-77*travel,111,t,88.58,90.48,1-focus)
 at('decL1',lambda[0].x,561,102,t,103.01,104.61,focus)
 at('decL2',lambda[1].x,561,102,t,104.86,106.67)
 at('decQuestion',1023+201*dest,559,88,t,90.25,91.48)
 dot('decPosterior',956,742,74,t,94.79,98.38,1-E(t,99.38,102.25))
 scope(1-E(t,87.57,89.31),()=>letters('Exponential decays',958,170,78,W,t,84.07,87.14))
}
function card(t){
 // Left page shows the eight data in the same order that is used by the
 // code panel. Code 1 -> lambda 1, following MacKay's correction last time.
 const change=E(t,116.85,119.86)
 for(let i=0;i<8;i++){
  const x=123+95*i
  at('decN'+i,x,146,35.8,t,108.91+i*.19,110.01+i*.19)
 }
 for(let j=0;j<3;j++){
   const a=109.51+j*.86
   const bits=A.flags(assignments[j])
   const y=mix(328+j*118,ys[j]+33,change)
   const z=mix(1,.84,change)
   for(let i=0;i<8;i++)at('decd'+bits[i],123+95*i,y,54*z,t,a+i*.16,a+.56+i*.16)
   if(j<2)for(let k=0;k<3;k++)disk(446, y+48+k*13+50*change,3.3,W,E(t,a+1.77,a+2.41))
 }
 at('decMix',447,mix(715,495,change),76,t,113.92,115.88,1-E(t,115.97,118.41))
 const tilt=E(t,111,128.15)
 const u=E(t,116.51,120.69)
 const flat=E(t,120.36,124.82)
 const p=J.camera({x:1362,y:529-234*u,w:659-148*u,h:192-89*u,z:255-151*u,theta:.35+.38*tilt})
 scope(1-E(t,116.24,118.64),()=>J.axes(t,p,110.34,{zmax:4,exp:-5,text:31}))
 // The first mesh shows absolute height. Once the labels come apart, use
 // contours at matching fractions of each assignment's own maximum.
 const order=[2,1,0]
 for(const j of order){
  const a=116.79+j*.44,q=j===0?p:J.camera({x:1362,y:290+234*j,w:511,h:103,z:104,theta:p.angle})
  const d=A.third.data[assignments[j]]
  const v=j===0?E(t,111.54,114.56):E(t,a,a+2.07)
  if(!v)continue
  const x0=846,y0=mix(328+j*118,ys[j]+33,change)
  rule(t,x0,y0,984,y0,122.5+j*1.33,124.02+j*1.33,[G,C,V][j],3.2,1,13)
  J.mesh(q,d,{max:j===0?mix(4e-5,d.peak,u):d.peak,progress:v,lift:j===0?E(t,112.42,115.04):v,width:1.48,spectrum:j===0?0:flat})
 }
}
function correction(t){
 const change=E(t,141.56,144.48),both=E(t,149.63,153.46)
 const y=363-131*both, X=v=>247+v*68
 const w=E(t,137.68,141.36)
 rule(t,X(0),y,1717,y,130.77,134.16,W,4,1,15)
 at('decX',1766,y,58,t,133.59,134.93)
 function plot(hue,x1,x2,y,r,a){
   rule(t,x1,y-76,x1,y+29,a-.95,a,hue,4.7,r)
   if(x2<1640)rule(t,x2,y-76,x2,y+29,a+.19,a+1.07,hue,4.7,r)
   rule(t,x1,y-39,x2,y-39,a-.25,a+1.08,hue,6,r,x2<1640?0:18)
 }
 plot(Y,X(1),X(20),y,1-change,138.84)
 at('dec1',X(1),y+76,57,t,139.51,140.89,1-change)
 at('dec20',X(20),y+76,57,t,140.37,141.56,1-change)
 plot(C,X(0),1690,y,change,142.02)
 at('dec0',X(0),y+76,57,t,141.86,142.71)
 at('decIn',X(21),y+76,62,t,142.31,143.38)
 letters('Computer demo',952,y-187+36*both,68,C,t,132.27,135.6)
 scope(both,()=>{
   const y2=664
   letters('Finite window',952,y2-171,63,Y,t,150.36,152.97)
   rule(t,X(0),y2,1717,y2,149.99,152.32,W,4,1,15)
   plot(Y,X(1),X(20),y2,1,151.42)
   at('dec1',X(1),y2+72,55,t,151.53,152.49)
   at('dec20',X(20),y2+72,55,t,152.11,153.45)
 })
}
function draw(t){
 if(t<111.08)scope(1-E(t,109.33,111.08),()=>strip(t))
 if(t>108&&t<132.51)scope(1-E(t,129.68,132.51),()=>card(t))
 if(t>130.6&&t<158.55)scope(1-E(t,154.63,158.55),()=>correction(t))
}
module.exports={init,draw}
