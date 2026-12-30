'use strict'
// Stable axes. Colour follows each individual level across the
// changes of method on pp.98,100,104,106–107. The two bent families
// below are measured isocurves (spacing 0.5 in x2) with edge knots.
const S=require('./f-samples.cjs')
const P=require('./b-surface.cjs')
const F=require('./c-fit.cjs')
const A=require('./e-extrapolation.cjs')
const Z=require('./e-weights.cjs')
const {c,E,mix,win,scope,local,letters,at,rule,enter,stroke,math,load,W,Y,R,C,G,O}=require('./ink.cjs')
const curves=[
 [
  [0,7.93,5.21,5.12,5.03,4.9,4.76,4.64,4.48,4.3,4.09,3.82,3.47,3.08,2.59,2.00,1.36,.63,0],
  [0,9.74,6.56,6.43,6.27,6.1,5.91,5.73,5.52,5.29,5.05,4.76,4.45,4.09,3.68,3.22,2.77,2.31,1.83,1.32,.81,.28,0],
  [0,10,8.18,7.92,7.65,7.4,7.12,6.85,6.54,6.24,5.93,5.62,5.28,4.94,4.62,4.28,3.98,3.67,3.36,3.07,2.77,2.48,2.2],
  [.44,10,10,9.94,9.47,9.01,8.54,8.08,7.65,7.25,6.85,6.47,6.1,5.76,5.47,5.22,4.99,4.79,4.6,4.43,4.27,4.11,3.96],
  [2.24,10,10,9.65,9.02,8.45,7.91,7.42,6.99,6.63,6.35,6.14,5.97,5.84,5.75,5.66,5.59,5.54,5.49]
 ],
 [
  [0,5.96,3.66,3.75,3.81,3.86,3.88,3.86,3.79,3.63,3.35,2.88,2.15,1.15,0],
  [0,8.72,6.39,6.26,6.11,5.95,5.78,5.61,5.43,5.21,4.95,4.62,4.25,3.81,3.3,2.74,2.15,1.54,.92,.28,0],
  [0,10,8.71,8.38,8.03,7.69,7.35,7.01,6.66,6.32,5.98,5.64,5.3,4.96,4.61,4.27,3.93,3.59,3.25,2.91,2.57,2.22,1.88],
  [1.66,10,10,9.58,9.01,8.43,7.86,7.34,6.85,6.44,6.10,5.81,5.58,5.38,5.19,5.03,4.87,4.72,4.58,4.44],
  [4.29,10,10,9.47,8.61,8.01,7.61,7.4,7.3,7.26,7.27,7.31,7.36,7.43,7.52]
 ]
]
function view(a){
 const [lo,hi,...f]=a
 const Y=[lo]
 for(let i=Math.floor(2*lo)+1;i<2*hi;i++)Y.push(.5*i)
 Y.push(hi)
 if(Y.length!==f.length)throw Error('mismatched contour '+[lo,hi,Y.length,f.length])
 const slopes=f.map((x,j)=>{
  const l=Math.max(0,j-1),r=Math.min(j+1,f.length-1)
  return (f[r]-f[l])/(Y[r]-Y[l])
 })
 return u=>{
  const y=mix(lo,hi,u)
  let j=0;while(j+2<f.length&&Y[j+1]<y)j++
  const d=Y[j+1]-Y[j],s=(y-Y[j])/d,b=1-s
  return [f[j]*b*b*(1+2*s)+f[j+1]*s*s*(1+2*b)+s*b*d*(b*slopes[j]-s*slopes[j+1]),y]
 }
}
function straight(w,a){
 const [[x,y],[X,Y]]=F.level(w,a)
 return u=>[mix(x,X,u),mix(y,Y,u)]
}
let profiles
async function init(){
 await S.init()
 if(!profiles){
  const lambda=F.result(4e4,1),w=S.weights(4365)
  profiles=[-2,-1,0,1,2].map((a,i)=>{
   const fs=[straight(w,Math.min(1,Math.max(-1,a))),straight(lambda,a),view(curves[0][i]),view(curves[1][i])]
   return Array.from({length:129},(_,j)=>fs.map(f=>f(j/128)))
  })
 }
}
const tint=(a,b,u)=>'rgb('+[1,3,5].map(j=>Math.round(mix(parseInt(a.slice(j,j+2),16),parseInt(b.slice(j,j+2),16),u)))+')'
function maps(t,stage,bayes,gaussian,center=994,options={}){
 const {x=center,y=438,s=1.018}=options
 local(x,y,s,()=>{
   c.translate(-960,-459)
   const p=P.camera(960,459,1,1)
   P.coordinates(t,p,1,1)
   for(let j=0;j<5;j++){
    const u=j===0||j===4?stage:1
    if(u<.001)continue
    const col=tint(j===2?P.scarlet:P.periwinkle,[R,'#FFB460','#F6FA77','#64F193','#58E1FC'][j],stage)
    c.beginPath()
    for(const [i,[a,b,d,e]] of profiles[j].entries()){
     const [x,y]=a.map((v,k)=>mix(mix(mix(v,b[k],stage),d[k],bayes),e[k],gaussian))
     if(i===0)c.moveTo(...p(x,y));else c.lineTo(...p(x,y))
    }
    stroke(col,mix(j===2?6.82:4.62,5.16,stage),u)
   }
   if(stage<1)scope(1-stage,()=>P.normal(t,p,S.weights(t)))
   F.training(t,p)
   S.clearance(p,A.A)
   S.clearance(p,A.B)
   A.both(t,p)
 })
}
function flip(t){
 const a=1-E(t,4450.96,4451.68)+E(t,4453.95,4454.6)-E(t,4454.96,4455.64)+E(t,4458.6,4459.26)
 maps(t,1,a,0)
}
function gaussian(t,opt={}){
 const {x=971,y=430,s=695,add=E(t,4518.89,4523.67),clock=t,clean=false,zoom=1}=opt
 // Frame 4495, p.105: this graph has a tighter horizontal crop
 // than p.96. The ellipses are the w1,w2 marginal of the 3-D
 // Gaussian at the .01 optimum, not contours fitted to the cloud.
 const p=Z.xy(x,y,s,[-1+.5*zoom,7-.7*zoom,-3,5])
 const {left,right,top,bottom,X,Y}=p
 const a=4491.61,u=E(clock,a,a+1.31)
 for(let i=0;i<2;i++){
   const x=i?right:left,y=i?top:bottom
   rule(clock,x,y,i?left:right,y,a,a+1.31,W,3.08)
   rule(clock,x,y,x,i?bottom:top,a,a+1.31,W,3.08)
   for(let v=i?-3:0;v<=(i?5:6);v++){
    const r=i?left:X(v),q=i?Y(v):bottom
    rule(clock,r,q,r+(i?11:0),q-(i?0:11),a+.37,a+1.33,W,2.7)
    at('ew.'+v,r-(i?39:0),q+(i?0:36),34,clock,a+.57,a+1.47)
   }
 }
 const h1=clean?0:win(t,4495.17,4497.14,.33)+win(t,4506.15,4507.24,.23)
 const h2=clean?0:win(t,4496.43,4498.47,.33)+win(t,4506.96,4508.44,.23)
 at('cf.w1',right+65,bottom-29,56+11*h1,clock,a+.55,a+1.49)
 at('cf.w2',left-114,top+29,56+11*h2,clock,a+.71,a+1.71)
 if(!u)return
 const [_,h,k]=F.result(40000,1)
 // Cholesky factor of the 2x2 submatrix of the inverse Hessian.
 const z=Math.sqrt(.60287463),d=.09590943/z,e=Math.sqrt(.7948839-d*d)
 c.save();c.beginPath();c.rect(left+1.61,top+1.61,s-3.22,s-3.22);c.clip()
 if(add>.001)Z.cloud(t,p,2,add,0)
 for(let i=1;i<=2;i++){
   const v=E(clock,4492.25+.67*i,4493.51+.71*i)*zoom
   if(!v)continue
   const hot=clean?0:win(t,4526.57,4529.67,.72)
   c.beginPath()
   for(let j=0;j<=139;j++){
    const a=2*Math.PI*v*j/139
    const point=p.q(h+i*z*Math.cos(a),k+i*(d*Math.cos(a)+e*Math.sin(a)))
    if(j===0)c.moveTo(...point);else c.lineTo(...point)
   }
   if(add>.001)stroke('#000000',8.38,add*.69)
   stroke('#58FA8B',5.28+1.48*hot)
 }
 Z.path(t,p,4e4*E(clock,4492.14,4493.69))
 c.restore()
}
function detail(t,u,b,g){
 if(u<.001)return
 const v=E(b,.12,.79),q=E(g,.12,.79)
 scope(u,()=>{
   local(1452,438,.794,()=>{
    c.translate(-969,-430)
    if(q<.001){
      const p=Z.chart(t,{x:969,y:430,size:652,late:v,forecast:true})
      if(v<.999){
       const [_,h,k]=F.result(40000,1)
       at('fm.star',p.X(h)+82,p.Y(k)-43,71,t,4366.19,4367.44,1-v)
      }
    }else gaussian(t,{x:969,s:652,clock:4561,clean:true,add:1-q,zoom:q})
   })
 })
}
function compare(t){
 const stage=E(t,4365.41,4366.95)
 const late=t>=4500
 const b=E(t,late?4537.13:4369.48,late?4538.54:4371.21)
 const g=late?E(t,4540.11,4541.68):0
 const a=late?1:E(t,4363.63,4365.96)
 maps(t,stage,b,g,994-393*a)
 detail(t,E(a,.52,1),b,g)
}
module.exports={init,maps,flip,gaussian,compare}
