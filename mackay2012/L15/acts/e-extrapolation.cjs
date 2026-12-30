'use strict'
// pp.80–82,90. Same ten examples and axes as c, now also alpha .1
// and 1. Reuse the optimizer, including its penalty on the bias.
const F=require('./c-fit.cjs')
const P=require('./b-surface.cjs')
const D=require('./e-regression.cjs')
const U=require('./b-demo.cjs')
const {pebble,raisin}=require('./c-produce.cjs')
const {pigeon}=require('./a-pigeon.cjs')
const {c,E,mix,ramp,clamp,win,scope,local,math,load,at,row,layout,paint,letters,rule,rect,underline,under,line,arrow,arrowPath,ink,enter,stroke,disk,G,Y,O,C,L,B,R,W}=require('./ink.cjs')
const A=[4.3,4.8],B0=[7,.85]
let solutions
async function init(){
 await D.init()
 if(!solutions)solutions=[F.result(40000,1),Array.from(F.run(.1).slice(-3)),Array.from(F.run(1).slice(-3))]
 await load({'ex.ten':[math`\alpha=0.1`,C],'ex.A':'A','ex.B':'B'})
}
function cross(t,p,point,n,a,b,opt={}){
 const {hot=0,col=W,width=5.64,alpha=1}=opt
 const [x,y]=p(...point)
 const dist=25.3+5*hot
 const u=E(t,a,b)
 if(u<.001||alpha<.001)return
 scope(alpha,()=>{
   // For the bright crosses, keep their shafts visible over the earlier
   // normal. Their centres have no disk and are never training samples.
   for(const [sw,z] of [[width+4.2,'#000'],[width,col]]){
    rule(t,x-dist,y,x+dist,y,a,mix(a,b,.55),z,sw)
    rule(t,x,y-dist,x,y+dist,mix(a,b,.41),mix(a,b,.78),z,sw)
   }
   at('ex.'+n,x-dist-30,y,49+hot*5.1,t,mix(a,b,.45),b)
 })
}
function both(t,p,opt={}){
 const {a=3659.52,b=3660.93,h1=0,h2=0,alpha=1,shade=W}=opt
 cross(t,p,A,'A',a,a+1.4,{hot:h1,alpha,col:shade})
 cross(t,p,B0,'B',b,b+1.38,{hot:h2,alpha,col:shade})
}
// These are cursor locations, not probability calculations. MacKay
// gives rough percentages, and moves the cursor too fast for a readout.
const sweep=[
 [3644.32,4.96,4.21],[3645.37,5.3,5.43],[3645.66,4.81,4.87],[3646.04,6.02,5.38],
 [3646.6,4.96,4.47],[3647.03,5.75,5.2],[3647.42,5,4.47],[3647.67,6.02,5.36],
 [3648.32,4.74,4.04],[3648.76,5.77,4.87],[3649.34,4.85,4.21],[3650.8,4.96,4.44],
 [3651.57,4.96,4.44],[3652.18,5.83,5.2],[3652.51,5.83,5.2],[3653.05,5.19,4.44],
 [3653.59,5.19,4.44],[3654.58,8.42,1.39],[3655.05,7.59,.99],[3655.31,8.2,1.23],
 [3655.6,7.33,.93],[3655.91,8.35,1.36],[3656.25,7.56,.83],[3656.64,7.56,.83],[3657.25,4.81,1.36]
]
function hover(t,p){
 const alpha=win(t,3644.13,3657.46,.57)
 if(!alpha)return
 let [x,y]=sweep[0].slice(1)
 for(let i=1;i<sweep.length;i++){
   const [b,X,Y]=sweep[i],[a]=sweep[i-1]
   if(t>=b){x=X;y=Y;continue}
   const k=E(t,a,b)
   x=mix(x,X,k);y=mix(y,Y,k)
   break
 }
 const [X,Y]=p(x,y)
 const s=E(t,3650.95,3651.76),q=E(t,3653.28,3653.93)
 const tx=X+mix(-32,-59,s)+132*q,ty=Y+mix(85,-86,s)-42*Math.sin(Math.PI*s)
 scope(alpha,()=>{
   arrow(tx,ty,X,Y,'#000',10.9,1,23.3)
   arrow(tx,ty,X,Y,C,5.95,1,18.7)
 })
}
function panel(t,x=988,y=469,s=.979,w=solutions[0],opt={}){
 const {legend=true,cursor=false,marks=false,starting=false,h1=0,h2=0,confirm=1,baseAlpha=1}=opt
 local(x,y,s,()=>{
  c.translate(-960,-459)
  const p=P.camera(960,459,1,1)
  if(starting){
    P.coordinates(t,p,1,1,{start:3581.68,end:3585.2})
    F.training(t,p,{a:3583.35})
  }else{
    P.coordinates(t,p,1,1)
    F.training(t,p)
  }
  F.boundary(t,p,w,baseAlpha*(starting?E(t,3584.76,3586.98):1))
  F.training(t,p,{a:starting?3583.35:1995.59})
  if(cursor)hover(t,p)
  if(marks)both(t,p,{a:confirm?3659.36:-9,b:confirm?3660.98:-9,h1,h2})
 })
 if(legend)at('cf.penalty',x,51,57,t,3584.56,3586.08)
}
function address(t){
 const g=win(t,3591.27,3599.64,2.17)
 const mention=win(t,3603.2,3613.85,2.21)
 const x=990-g*459-mention*389+385*(1-E(t,3583.49,3586.17))
 const show=E(g,.44,.96)
 if(show>.001)scope(show,()=>{
   local(1398,468,.717,()=>{
     c.translate(-658,-440)
     D.chart(t,{zero:true})
   })
 })
 if(mention>.001){
    scope(E(mention,.64,1),()=>{
     const v=E(t,3605.99,3607.35)
     if(v<1)scope(1-v,()=>U.neuron(t,1396,433,.912))
     if(v>.995)scope(v,()=>{
      pigeon(t,1404,347,385,3607.21,3608.72)
      F.mark(t,1143,666,0,18.4,3609.19,3609.73)
      F.mark(t,1491,666,1,18.5,3610.89,3611.49)
      pebble(E(t,3609.25,3610.44),1277,668,.767)
      raisin(E(t,3610.86,3611.93),1621,666,.771)
     })
    })
 }
 const progress=[E(t,3612.97,3614.74),E(t,3625.84,3627.41),E(t,3633.85,3635.81)]
 let w=solutions[0]
 for(let i=0;i<progress.length;i++){
   const k=progress[i]
   if(k>0)w=w.map((v,j)=>mix(v,solutions[(i+1)%3][j],k))
 }
 const k=win(t,3665.78,3672.54,.78)
 const l=win(t,3671.93,3675.64,.62)
 const s=.979-.087*g-.043*mention
 panel(t,x,469,s,w,{legend:false,cursor:true,marks:true,h1:k,h2:l,starting:true})
 for(let i=0;i<4;i++){
   const start=[3584.19,3613.55,3626.38,3634.51][i]
   const visible=(i===0?1:E(progress[i-1],.49,.79))*(i===3?1:1-E(progress[i],.14,.493))
   if(visible<.001)continue
   at(['cf.penalty','ex.ten','er.alpha1','cf.penalty'][i],x,53,59,t,start,start+1.19,visible)
 }
}
function initial(t){
 const k=E(t,3577.74,3579.89)
 local(958+455*k,445,1.004-.38*k,()=>{
   c.translate(-658,-440)
   D.chart(t,{zero:true})
 })
}
function start(t){
 if(t<3574.4)return D.draw(t)
 const a=t=>enter(t,3574.39,3576.89,D.draw,initial)
 if(t<=3578.83)return a(t)
 const cross=E(t,3579.23,3581.54)
 if(cross<1)scope(1-cross,()=>a(t))
 if(cross>.001)scope(cross,()=>U.neuron(t,492,453,1.08))
}
function draw(t){
 if(t<=3581.58)return start(t)
 if(t<3584.08){
   const k=E(t,3581.58,3584.08)
   if(k<1)scope(1-k,()=>U.neuron(t,492,453,1.08))
 }
 address(t)
}
module.exports={init,draw,panel,cross,both,A,B:B0}
