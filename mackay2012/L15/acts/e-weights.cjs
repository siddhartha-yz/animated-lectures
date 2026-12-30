'use strict'
// L15 pp.91–94 and 96. The blue curve is the earlier .01 run. Red
// segments on the projection indicate links, not the gradient. The
// underlying order in an overprinted cloud is unknowable. Reveal
// groups spatially instead of manufacturing a chain.
const D=require('./e-langevin.cjs')
const F=require('./c-fit.cjs')
const clouds=require('./e-marks.cjs')
const {c,mix,E,ramp,win,scope,local,at,letters,rule,line,arrow,disk,ring,stroke,ink,load,math,enter,underline,under,arrowPath,C,W,G,O,Y,B,R,L}=require('./ink.cjs')
const bounds=[[-.2,3,-1.2,3],[-.2,1.6,-1.2,.4],[-1,7,-3,5]]
const intervals=[[.5,.5],[.2,.2],[1,1]]
const steps=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,22,24,26,28,30,32,34,36,38,40,43,46,49,52,55,58,61,66,72,80,100,150,200,250,300,350,400,450,500,550,600,650,700,750,800,900,1000,1100,1200,1300,1400,1500,1600,1700,1800,1900,2000,2200,2400,2600,2800,3000,3200,3400,3600,3800,4e3,4500,5e3,5500,6e3,7e3,8e3,9e3,1e4,12e3,15e3,2e4,3e4,4e4]
const sky='#54DDFF'
function tick(v){return Math.round(v*10)/10}
function values(a,b,d){
 const out=[]
 for(let i=Math.ceil(a/d-.0001);i<=Math.floor(b/d+.0001);i++)out.push(tick(i*d))
 return out
}
async function init(){
 await D.init()
 const obj={}
 for(const [i,[l,r,b,t]] of bounds.entries()){
   for(const v of [...values(l,r,intervals[i][0]),...values(b,t,intervals[i][1])])obj['ew.'+v]=v+''
 }
 await load(obj)
}
function xy(x,y,s,bounds0){
 const [l,r,b,t]=bounds0
 const left=x-s/2,top=y-s/2,right=x+s/2,bottom=y+s/2
 const X=v=>left+s*(v-l)/(r-l),Y=v=>bottom-s*(v-b)/(t-b)
 return {left,top,right,bottom,X,Y,q:(x,y)=>[X(x),Y(y)],s}
}
function axes(t,p,u,v){
 const {X,Y,left,right,bottom,top}=p
 const a=4111.77,b=4114.17
 rule(t,left,bottom,left,top,a,a+1.56,W,3.1)
 rule(t,left,bottom,right,bottom,a+.17,a+1.67,W,3.1)
 rule(t,left,top,right,top,a+1.55,b,W,3.1)
 rule(t,right,bottom,right,top,a+1.56,b,W,3.1)
 at('cf.w2',left-118,top+42,53,t,a+.67,b)
 at('cf.w1',right+54,bottom-53,53,t,a+1,b+.13)
 const starts=[4112.72,4142.59,4186.13]
 for(let i=0;i<3;i++){
  const alpha=[1-E(u,0,.52),E(u,.48,.94)*(1-E(v,0,.52)),E(v,.48,.93)][i]
  if(alpha<.001)continue
  const [l,r,b,t0]=bounds[i],d=intervals[i][0]
  for(let j=0;j<2;j++){
   const limit=values(j===0?l:b,j===0?r:t0,d)
   for(const [k,z] of limit.entries()){
    const a=starts[i]+.709*k/limit.length
    const x=j===0?X(z):left,y=j===0?bottom:Y(z)
    if(x<left-.08||x>right+.08||y>bottom+.08||y<top-.08)continue
    rule(t,x,y,x+9*j,y-(j?0:9),a,a+.319,W,2.61,alpha)
    at('ew.'+z,x-(j?41:0),y+(j?0:37),33,t,a,a+.654,alpha)
   }
  }
 }
}
function cross(x,y,r,col=Y,w=3){
 if(!r)return
 c.moveTo(x-r,y-r);c.lineTo(x+r,y+r)
 c.moveTo(x-r,y+r);c.lineTo(x+r,y-r)
}
function path(t,p,n,alpha=1){
 const {q}=p
 let v
 const pts=[]
 c.beginPath()
 for(let i of steps){
   const u=Math.min(n,i)
   if(u<=0)break
   const [_,x,y]=F.result(u,1)
   const point=q(x,y)
   if(!v)c.moveTo(...point)
   else c.lineTo(...point)
   pts.push(point)
   v=point
   if(u>=n)break
 }
 if(!v)return
 stroke(sky,4.96,alpha)
 c.beginPath()
 for(const [x,y] of pts)cross(x,y,6.22)
 stroke(sky,3.24,alpha)
 if(n<4e4)disk(...v,4.6,sky,alpha)
}
function cloud(t,p,i,k=1,edge=1){
 if(k<=.001)return
 const {p:samples,e:edges}=clouds[i]
 const pts=samples.map(([x,y])=>{
   // The drawing follows distance across the projected figure. It
   // makes no assumption about chronology, overlap or multiplicity.
   const z=i===0?Math.hypot(x,y)/1.82:Math.hypot(x-1,y-1)/6.77
   return [...p.q(x,y),E(k,z*.785,z*.785+.201)]
 })
 if(edge>.001){
   c.beginPath()
   for(const [a,b] of edges){
     const [x,y,v]=pts[a],[X,Y,u]=pts[b]
     const f=Math.min(u,v)
     if(f<.001)continue
     c.moveTo(x,y);c.lineTo(mix(x,X,f),mix(y,Y,f))
   }
   stroke('#FF6458',3.13,edge*.84)
 }
 c.beginPath()
 for(const [x,y,r] of pts)cross(x,y,r*6.76)
 stroke('#FFE862',3.57)
}
function chart(t,opts={}){
 const {
  x=940,y=432,size=660,
  u=E(t,4140.42,4143.98),
  v=E(t,4184.88,4187.4),
  early=E(t,4148.21,4151.69)*(1-E(t,4184.67,4185.61)),
  late=E(t,4186.82,4191.94),
  n=Math.exp(Math.log(40000)*E(t,4118.59,4121.96)+Math.log(300/40000)*(E(t,4147.64,4148.91)-v))*E(t,4118.38,4118.92),
  forecast=false,edge=1,showOpt=true
 }=opts
 const limits=bounds[0].map((a,i)=>mix(mix(a,bounds[1][i],u),bounds[2][i],v))
 const p=xy(x,y,size,limits)
 axes(t,p,u,v)
 c.save();c.beginPath();c.rect(p.left+1.5,p.top+1.5,size-3,size-3);c.clip()
 if(early>.001)cloud(t,p,0,early,edge)
 if(late>.001)cloud(t,p,forecast?2:1,late,edge)
 if(showOpt)path(t,p,n)
 const origin=E(t,4115.63,4116.67)*(1-E(t,4148.34,4149.87))
 if(origin>.001)ring(...p.q(0,0),(7.49+4*win(t,4116.66,4119.43,.74))*origin,G,3.43,origin)
 c.restore()
 if(!forecast){
  const a=1-E(t,4147.08,4148.37)
  at('cf.penalty',x,51,55,t,4112.09,4114.47,a)
  letters('first 300 states',x,52,51,Y,t,4148.11,4150.89,1-E(t,4184.14,4185.62))
  letters('40 000 iterations',x,52,49,Y,t,4186.51,4189.26)
 }
 return p
}
function diagram(t,x=1407,y=448,s=1.124){
 // Board contours are a sketch by the lecturer, not isolines
 // estimated by fitting to the cloud on the left.
 local(x,y,s,()=>{
  c.translate(-380,-290)
  rule(t,148,559,148,76,4161.38,4162.51,W,3.71,1,16.25)
  rule(t,47,429,703,429,4162.25,4163.49,W,3.72,1,16.25)
  at('cf.w1',681,484,59,t,4163.34,4164.48)
  at('cf.w2',94,104,59,t,4164.51,4165.91)
  ink('M151 429 C212 554 248 541 330 421 Q395 326 433 257',sky,4.5,ramp(t,4167.73,4169.54))
  ring(433,257,6.29,sky,3.14,1,E(t,4169.45,4169.86),.7)
  const levels=[
   [4170.58,4171.46,'M448 222 C420 218 389 279 425 278 C451 278 495 215 437 226'],
   [4171.37,4172.34,'M462 185 C420 178 344 240 374 289 C396 328 477 296 488 225 C496 178 460 188 438 196'],
   [4172.27,4173.86,'M483 158 C413 134 324 206 331 294 C335 351 433 326 511 286 C601 232 567 126 471 146'],
   [4173.79,4175.58,'M457 121 C367 91 196 169 292 337 C326 401 368 335 434 351 C493 371 543 387 613 302 C652 258 629 122 602 93 C554 42 508 123 449 110'],
   [4175.53,4177.88,'M456 54 C435 34 382 66 318 40 C162 -2 191 292 241 384 C283 458 379 341 452 404 C502 456 631 366 681 266 C746 131 645 -54 462 46']
  ]
  for(const [a,b,path] of levels)ink(path,R,3.97,ramp(t,a,b))
 })
}
function zoom(t){
 const proposal=win(t,4123.09,4140.17,2.073)
 const board=win(t,4157.41,4185.17,2.38)
 const shift=E(t,4195.77,4198.92)
 const x=991-392*proposal-441*(board+shift)
 chart(t,{x,size:664-50*(proposal+board+shift)})
 if(proposal>.001){
  scope(E(proposal,.5,.96),()=>{
   local(1427,372,.999,()=>{
     c.translate(-1534,-360)
     c.beginPath();c.rect(1254,43,562,821);c.clip()
     // Same proposal and vocabulary; no new trajectory in the plot.
     D.proposals(4101)
     underline(t,1534,852,322,4133.67,4135.38,G,4.28,win(t,4133.66,4137.17,.583))
   })
  })
 }
 if(board>.001)scope(E(board,.48,1),()=>diagram(t))
}
function draw(t){
 if(t<4111.08)return D.draw(t)
 return enter(t,4111.08,4113.88,D.demo,zoom,1)
}
module.exports={init,draw,diagram,zoom,chart,xy,cloud,path}
