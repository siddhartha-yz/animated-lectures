// p.84: the second book carries a paper pinwheel. Construct the
// folds and project a tilted shaft, instead of moving a cover image.
const {c,scope,E,ramp,rgb,clamp,ink,line,along,local,disk,W,Y,C,G,V,R}=require('./ink.cjs')
const {Path2D}=require('@napi-rs/canvas')
const pig=['#FFC52F','#FF7625','#FB4156','#DC448E','#9161FB','#3BB0F3','#55D872']
const blades=pig.length,tau=Math.PI*2
function vane(turn,n,p,r){
 if(p<=.001)return
 const th=turn+n*tau/blades
 const a=Math.cos(th),b=Math.sin(th)
 const point=(x,y,z=0)=>{
   const q=1-.86*(1-p)
   const d=x*a-y*b,e=x*b+y*a
   const u=d*.974+.228*z,v=d*.023+e*.995-z*.102
   const depth=-d*.227+e*.099+z*.968
   const k=r*q/(1-depth*.118)
   return ' '+(k*u).toFixed(3)+' '+(k*v).toFixed(3)
 }
 const shade=clamp(.5+.5*(a*.44+b*.68))
 const dye=pig[n],face=rgb(dye,W,.045+.119*shade)
 const back=rgb(dye,'#14092B',.487+.078*shade)
 const fold=rgb(dye,'#260C49',.146+.145*(1-shade))
 const origin=point(0,0,.014),edge=point(.576,-.414,-.11),tip=point(1,-.098,.085)
 const outer=' L'+edge+' C'+point(.826,-.529,-.059)+point(.957,-.36,.026)+tip
 const returnEdge=' L'+point(.502,.296,.086)+' Q'+point(.268,.186,.131)+origin
 const curl=' C'+point(.693,-.04,.28)+point(.516,.271,.289)+origin
 const outline='M'+origin+outer+returnEdge+' Z'
 const ridge='M'+origin+' C'+point(.232,.11,.3)+point(.462,-.351,.16)+edge+
    ' C'+point(.747,-.514,.048)+point(.964,-.357,.042)+tip+curl+' Z'
 const lip='M'+tip+curl+' Q'+point(.254,.189,.151)+point(.502,.296,.086)+' Z'
 if(p<.87)ink(outline,face,3.22,E(p,0,.724),1-E(p,.6,.87))
 // Each tip slips underneath the next folded face, including the
 // last under the first. Never swap whole blades at a depth crossing.
 const alpha=E(p,.32,.94)
 scope(alpha,()=>{
    for(const [d,col]of [[outline,back],[lip,fold]]){
      c.fillStyle=col;c.fill(new Path2D(d))
    }
 })
 return ()=>scope(alpha,()=>{
    c.fillStyle=face;c.fill(new Path2D(ridge))
    ink('M'+tip+curl,rgb(face,W,.2),1.26)
 })
}
function wheel(t,x,y,r){
 if(t<5767.14)return
 const q=Math.max(0,t-5767.55)
 // Start at rest. The angular speed approaches 0.51 radians per second.
 const turn=-1.44+.51*(q-1.85*(1-Math.exp(-q/1.85)))
 const stick=E(t,5767.17,5768.1)
 local(x,y,1,()=>{
    const base=r*1.27
    along(10,base,10,7,stick,'#C28A55',11.4)
    along(7,base,7,7,stick,'#FFD080',4.53)
    const faces=Array.from({length:blades},(_,i)=>{
      const a=5767.65+i*.183
      return vane(turn,i,E(t,a,a+1.091),r)
    })
    for(const paint of faces)if(paint)paint()
    const k=E(t,5767.94,5768.68)
    disk(4,1,19*k,'#262552')
    disk(4,-1,13*k,'#FEE8B3')
    disk(5,-3,7*k,'#C28A55')
 })
}
module.exports={wheel}
