'use strict'
// The two log plots have DIFFERENT horizontal domains: 1…10000 on
// p.76 and 3…10000 on p.78. These vertices are measured independently
// at source times 3495, 3501 & 3540 in the common 166…614 window.
const path=require('./e-down.cjs')
const D=require('./d-regression.cjs')
const M=require('./d-functions.cjs')
const N=require('./d-network.cjs')
const groups=require('./e-groups.cjs')
const {c,E,mix,ramp,clamp,win,scope,local,math,load,at,row,layout,paint,letters,rule,rect,underline,under,line,arrow,arrowPath,ink,enter,stroke,G,Y,O,C,L,B,R,W}=require('./ink.cjs')
const bare=[
 [[190,25],[201,11.2],[221,5],[234,3.88],[247,3.4],[278,2.62],[310,2.17],[390,1.0],[421,.69],[452,.48],[488,.41],[533,.26],[576,.16],[600,.05],[614,0]],
 [[166,2.71],[183,2.8],[201,2.99],[221,3.31],[234,3.53],[255,3.6],[278,3.76],[310,4.01],[390,5.98],[422,7.6],[446,9.02],[462,10.04],[478,11.19],[494,12.47],[510,14],[526,15.63],[542,17.77],[550,18.99],[558,20.34],[566,21.87],[574,23.52],[577,24.88]]
]
const trained=[
 [[166,5.01],[182,3.86],[201,3.34],[218,2.92],[231,2.69],[246,2.5],[270,2.31],[302,2.08],[326,1.92],[366,1.67],[414,1.51],[454,1.50],[509,1.50],[574,1.45],[614,1.44]],
 [[166,3.30],[180,3.39],[190,3.47],[211,3.5],[246,3.56],[278,3.58],[318,3.59],[334,3.62],[390,3.62],[414,3.59],[446,3.5],[462,3.46],[494,3.43],[526,3.43],[542,3.45],[614,3.45]],
 [[166,13.4],[182,11.4],[201,10.16],[215,9.54],[231,8.93],[246,8.57],[262,8.29],[302,7.75],[334,7.35],[366,6.96],[390,6.75],[422,6.55],[454,6.42],[470,6.39],[510,6.39],[550,6.36],[614,6.37]]
]
async function init(){
 await groups.init()
 await load({
  'cf.15':'15','cf.20':'20','cf.25':'25','cf.14':'14','cf.10000':'10000',
  'er.obj':[math`M(\underline w)`,L],'er.ed':[math`E_D(\underline w)`,G],'er.ew':[math`E_W(\underline w)`,Y],
  'er.m':['M',L],'er.beta':[math`\beta`,C],'er.alpha1':[math`\alpha=1`,C]
 })
}
const names=['er.ed','er.ew','er.obj']
const colors=[G,Y,L]
function loss(t,reg=false){
 const left=312,right=1608,bot=703,top=77
 const yMax=reg?15:25
 const vMin=reg?3:1
 const x=a=>left+(a-166)/448*(right-left)
 const y=z=>bot-(bot-top)/yMax*z
 const a=reg?3537.43:3491.7
 rule(t,left,top,left,bot,a,a+.92,W,3.73)
 rule(t,left,bot,right,bot,a+.37,a+1.73,W,3.73)
 for(let i=0;i<=yMax;i+=reg?2:5){
   const u=a+.77*(1-i/yMax)
   if(i)rule(t,left,y(i),left+15,y(i),u,u+.52,W,3.42)
   at('cf.'+i,left-47,y(i),43,t,u,u+.83)
 }
 for(let i=0;i<=4;i++){
   for(let j=1;j<10;j++){
    const v=10**i*j
    if(v<=vMin||v>10000)continue
    const k=Math.log(v/vMin)/Math.log(10000/vMin)
    const X=mix(left,right,k)
    const u=a+.49+k
    rule(t,X,bot,X,bot-(j===1?16:7),u,u+.33,W,3.23)
   }
   if(i<1&&reg)continue
   const k=Math.log(10**i/vMin)/Math.log(10000/vMin)
   at('cf.'+10**i,mix(left,right,k),bot+43,45,t,a+.49+k,a+1.31+k)
 }
 letters('Number of iterations',960,823,53,W,t,a+1.2,a+2.47)
 const all=reg?trained:bare
 for(let i=0;i<all.length;i++){
   const u=reg?3538.04+i*.37:i===1?3498.24:3492.87
   if(t<=u)continue
   const v=reg?3542.01+i*.72:i===1?3501.74:3497.88
   const q=E(t,u,v)
   const arr=all[i]
   const color=colors[i],X=reg?1312:832,Y=reg?121+91*(2-i):154+100*i
   at(names[i],X,Y,61,t,u,u+1.08)
   rule(t,X+138,Y,X+240,Y,u+.48,u+1.21,color,6.6)
   const now=mix(arr[0][0],arr.at(-1)[0],q)
   c.beginPath()
   c.moveTo(x(arr[0][0]),y(arr[0][1]))
   for(let j=1;j<arr.length;j++){
      const [b,m]=arr[j-1],[e,n]=arr[j]
      const z=ramp(now,b,e)
      c.lineTo(x(mix(b,e,z)),y(mix(m,n,z)))
      if(z<1)break
   }
   stroke(color,6.64+(i===2?2.37*win(t,3559.51,3563.88,.76):0))
   if(i===2)rule(t,x(468),y(6.38),x(614),y(6.38),3561.46,3563.31,W,5.97,win(t,3561.44,3564.19,.47))
   if(i===1&&reg)rule(t,x(463),y(3.45),x(614),y(3.45),3564.18,3565.63,W,5.56,win(t,3564.16,3566.94,.55))
 }
}
function three(t,x,y){
 const width=143
 const a=[3509.47,3510.09,3510.58]
 for(let j=0;j<3;j++){
   at('eg.a'+(j+1),x+(j-1)*width,y,69,t,a[j],a[j]+.72)
   if(j<2)at('cl.eq',x+(j-.5)*width,y,54,t,a[j]+.37,a[j]+.91)
 }
 row(t,x,y+105,71,[['cl.eq',3511.16,3511.62],['cl.1',3511.52,3512.12]],.21)
}
function stage(t){
 if(t<3512.32)return {j:0,f:1,n:0}
 if(t<3515.72)return {j:1,f:E(t,3512.32,3513.55),n:1}
 for(let i=2;i<path.length;i++){
   const [time,n]=path[i],d=i===2?3515.72:path[i-1][0]
   if(t<=time){
     const f=ramp(t,d,time)
     return {j:i,f,n:f<.39?path[i-1][1]:n}
   }
 }
 return {j:path.length-1,f:1,n:9999}
}
function chart(t,opt={}){
 const {grid=true,zero=false}=opt
 const p=M.chart
 if(grid)p.grid(t)
 const {j,f,n}=zero?stage(3511):stage(t)
 if(!j||j===1){
  const a=zero?1:1-E(t,3514.86,3515.86)
  p.graph(x=>M.f(path[0][2],x),M.sky,6.11,1,a)
 }
 if(j){
   const w=path[j][2],b=path[j-1][2]
   const h=win(t,3516.91,3520.87,1.1)
   p.graph(x=>mix(M.f(b,x),M.f(w,x),f),D.green,6.81+1.65*h,1,j===1?clamp(f*4):1)
 }
 for(let k=0;k<5;k++)D.target(t,p,k)
 return n
}
function solution(t){
 const other=win(t,3519.17,3530.87,2.31)
 const panel=1-.276*other
 const sep=E(t,3506.04,3508.83)
 const x=833-122*sep+(1391-711)*other
 local(x,440+44*other,panel,()=>{
  c.translate(-658,-440)
  const n=chart(t)
  if(other<1)scope(1-E(other,.01,.21),()=>D.tally(t,n,1473,378+151*sep))
 })
 if(other<1&&sep>.001)scope(1-E(other,.01,.21),()=>{
    const r=win(t,3505.79,3509.62,.65)
    if(r>0)at('er.alpha1',1511,314,69,t,3506.14,3508.04,r)
    three(t,1511,250)
 })
 if(other>.001){
   scope(E(other,.79,.994),()=>{
     local(508,484,.724,()=>{
       c.translate(-658,-440)
       D.chart(3349.55,false)
     })
     at('cf.none',508,81,62,t,3520.04,3521.71)
     at('er.alpha1',1391,81,62,t,3520.04,3521.71)
   })
 }
}
function combined(t,x=960,y=136,s=83){
 const r=row(t,x,y,s,[
   ['er.m',3546.22,3546.87],['cl.eq',3546.98,3547.44,.247],
   ['er.beta',3547.43,3548.16,.237],['dr.ED',3548.07,3549.22,.153],
   ['dr.w',3549.13,3549.96,.053],['cl.plus',3550.05,3550.69,.3],
   ['cl.sum',3550.67,3551.87,.36],['eg.ac',3551.97,3553.24,.35],
   ['eg.c',3553.15,3555.04,.162],['dr.w',3555.04,3555.91,.069]
 ])
 at('eg.ct',r[6].x,r[6].y-1.047*s,.56*s,t,3557.03,3557.83)
 at('eg.from',r[6].x,r[6].y+1.069*s,.56*s,t,3556.07,3557.04)
 return r
}
function objective(t){
 const p=E(t,3543.63,3547.78)
 const x=960
 local(x,438+121*p,1-.283*p,()=>{
  c.translate(-960,-438)
  loss(t,true)
 })
 if(t>3546.12)combined(t)

}
function draw(t){
 const first=t=>enter(t,3491.45,3493.35,groups.draw,loss,1)
 const more=t=>enter(t,3502.27,3504.81,first,solution,-1)
 enter(t,3536.97,3539.12,more,objective,1)
}
module.exports={init,draw,solution,chart,loss,combined}
