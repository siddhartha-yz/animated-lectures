'use strict'
// Positions read on pp.46,50–54,60. The upper right x coordinate of
// class one is 9.5; the central star is the ONLY 5.5,4.5 observation.
// Full batch GD is used to join the projected states, not for a new
// example. The effective rate .01 and near-zero origin reproduce the
// first three curves and the last pair of contours within line width.
const P=require('./b-surface.cjs')
const {c,E,mix,scope,local,math,load,at,letters,label,rule,win,stroke,clamp,disk,ring,arrow,line,curve,ramp,rect,graph,G,Y,C,O,R,L,B,W}=require('./ink.cjs')
const data=[[2,3,0],[3,2,0],[3,6,0],[5,3,0],[5.5,4.5,0],[5,6,1],[7,4,1],[8,6,1],[9,7,1],[9.5,5,1]]
const colors=['#FFF656','#54DFFA']
const sigmoid=P.sigmoid
const rate=.01
const iters=40000
function run(alpha){
 const out=new Float64Array((iters+1)*3)
 let b=0,p=0,q=0
 for(let i=1;i<=iters;i++){
  let f=-alpha*b,g=-alpha*p,h=-alpha*q
  for(const [x,y,t] of data){
   const e=t-sigmoid(b+x*p+y*q)
   f+=e;g+=e*x;h+=e*y
  }
  b+=rate*f;p+=rate*g;q+=rate*h
  out[i*3]=b;out[i*3+1]=p;out[i*3+2]=q
 }
 return out
}
let curves=null
function samples(){
 if(curves)return curves
 curves=[run(0),run(.01)]
 return curves
}
function result(n=iters,u=0){
 const [free,decay]=samples()
 const i=3*Math.max(0,Math.min(iters,Math.floor(n)))
 const j=Math.min(iters*3,i+3)
 const f=clamp(n-i/3)
 return [0,1,2].map(k=>mix(mix(free[i+k],free[j+k],f),mix(decay[i+k],decay[j+k],f),u))
}
const checkpoints=[[2217.68,30],[2228,80],[2231.72,500],[2232.48,3000],[2233.32,10000],[2234.24,40000]]
function iteration(t){
 for(let k=1;k<checkpoints.length;k++){
  const [u,n]=checkpoints[k]
  const d=k===1?1.24:k===2?1.177:.661
  if(t<=u-d/2)return checkpoints[k-1][1]
  if(t<u+d/2)return Math.exp(mix(Math.log(checkpoints[k-1][1]),Math.log(n),E(t,u-d/2,u+d/2)))
 }
 return 40000
}
function level(w,a=0){
 const [bias,f,g]=w
 const b=a-bias
 const p=[]
 for(const y of [0,10]){
  if(Math.abs(f)<1e-9)break
  const x=(b-g*y)/f
  if(x>=0&&x<=10)p.push([x,y])
 }
 for(const x of [0,10]){
  if(Math.abs(g)<1e-9)break
  const y=(b-f*x)/g
  if(y>=0&&y<=10)p.push([x,y])
 }
 // Choose the diameter when one endpoint falls on a corner.
 let max=1e-6,v
 for(const m of p)for(const n of p){
  const d=Math.hypot(n[0]-m[0],n[1]-m[1])
  if(d>max){max=d;v=[m,n]}
 }
 if(v&&v[1][1]<v[0][1])v.reverse()
 return v
}
async function init(){
 samples()
 const d={
  'cf.none':[math`\alpha=0`,O],'cf.penalty':[math`\alpha=0.01`,C],
  'cf.w1':['w_1',Y],'cf.w2':['w_2',G],'cf.w0':['w_0',R],
  'cf.a1':['w_1',O],'cf.a2':['w_2',O],
  'cf.E':[math`E_W(\underline{w})`,Y],
  'cf.lo':['0',colors[0]],'cf.hi':['1',colors[1]]
 }
 for(const v of [-12,-10,-8,-6,-4,-2,-.5,0,.5,1,1.5,2,2.5,3,4,5,6,8,10,12,50,100,150,200,250,300,350,400,500,1000,3000,10000,40000,100000]){
  d['cf.'+v]=String(v)
 }
 await load(d)
}
function star(t,x,y,r,a,b,col=Y,sw=4.7){
 const p=ramp(t,a,b)
 for(let j=0;j<4;j++){
  const q=E(p,.116*j,.652+.116*j)
  if(q<=0)continue
  const z=Math.PI/4*j
  const xx=Math.cos(z)*r,yy=Math.sin(z)*r
  line(x-xx,y-yy,x+xx*(2*q-1),y+yy*(2*q-1),col,sw)
 }
}
function mark(t,x,y,i,r,a,b){
 const col=colors[i]
 if(i===0)star(t,x,y,r,a,b,col,4.92)
 else ring(x,y,r-1,col,5.59,1,E(t,a,b))
}
function training(t,p,opt={}){
 const {a=1995.59,alpha=1,strong=0,only=-1,tickTimes=1}=opt
 scope(alpha,()=>{
  for(let i=0;i<10;i++){
   if(only!==-1&&i!==only)continue
   const [x,y,f]=data[i]
   const u=a+tickTimes*[.382,.886,.072,.757,.243,.018,.503,.623,.189,.39][i]
   mark(t,...p(x,y),f,14+3.05*strong,u,u+.734)
  }
 })
}
function boundary(t,p,w,alpha=1,emphasis=0){
 if(alpha<.001)return
 const mid=P.scarlet
 scope(alpha,()=>{
  for(const v of [-1,0,1]){
   const both=level(w,v)
   if(!both)continue
   const a=p(...both[0]),b=p(...both[1])
   line(...a,...b,v?P.periwinkle:mid,v?4.92:6.3+2.3*emphasis)
  }
  P.normal(t,p,w)
 })
}
function cross(x,y,s=1,a=1){
 line(x-12*s,y,x+12*s,y,W,4.17,a)
 line(x,y-12*s,x,y+12*s,W,4.17,a)
}
function finalPointer(t,p){
 const a=win(t,2493.42,2505.23,1)
 const b=win(t,2505.89,2513.4,.82)
 const d=E(t,2505.93,2508.53)
 const strength=win(t,2493.42,2515.71,1.18)
 if(strength<.001)return
 // Cursor is immediately to the left of the circle at (7,4) and
 // below the star, not a newly sampled training observation.
 const q=p(mix(6.79,5.51,d),mix(3.93,4.37,d))
 const x=q[0]+128,y=q[1]+76
 rule(t,x,y,q[0]+8,q[1]+6,2494.03,2496.15,W,4.11,strength,15)
}
function input(t,opt={}){
 const {center=960,centerY=459,s=1,ratio=1,show=0,axis=1,w=P.B0,labels=false,high=0,cursor=false,levelEmphasis=0,alpha=1,marks=1,a=1995.59}=opt
 local(center,centerY,s,()=>{
  c.translate(-960,-459)
  const p=P.camera(960,459,1,1,ratio)
  scope(alpha,()=>{
    scope(axis,()=>P.coordinates(t,p,1,1))
    boundary(t,p,w,show,levelEmphasis)
    training(t,p,{a,alpha:marks,strong:high})
    if(labels)scope(labels,()=>{
     const xs=[853,1083]
     for(let i=0;i<2;i++){
       const x=xs[i],a=1997.1+.27*i
       mark(t,x-32,63,i,15,a,a+.66)
       at(i?'cf.hi':'cf.lo',x+33,63,56,t,a+.29,a+.82)
     }
    })
    const f1=win(t,2023.35,2024.81,.22)+win(t,2036.97,2037.81,.22)
    const f2=win(t,2024.31,2025.93,.27)+win(t,2037.84,2038.92,.24)
    if(f1>0)rule(t,...p(0,0),...p(10,0),2023.47,2024.33,C,5.15,f1)
    if(f2>0)rule(t,...p(0,0),...p(0,10),2024.52,2025.27,C,5.15,f2)
    if(cursor)finalPointer(t,p)
  })
 })
}
function steep(t,x,y,s,w,alpha=1){
 local(x,y,s,()=>{
  c.translate(-960,-465)
  const p=P.camera(960,465,1,0)
  scope(alpha,()=>{
   P.coordinates(t,p)
   P.mesh(t,p,w)
   P.levels(t,p,w)
  })
 })
}
module.exports={init,data,run,result,level,iteration,colors,training,star,mark,boundary,input,steep}
