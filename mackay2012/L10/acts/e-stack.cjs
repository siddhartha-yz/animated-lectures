'use strict'
// pp.50–51, 65. Keep the two continuous axes on each page and the
// discrete labels on a separate vertical axis. The six little chalk
// blobs at the end come from six real assignments of the eight values.
const {c,E,win,mix,scope,math,load,layout,paint,row,at,under,rule,underline,line,disk,stroke,letters,curve,tip,ink,rgb,C,T,G,Y,W,R,L,V,B,O}=require('./chalk.cjs')
const J=require('./e-mesh.cjs'),A=require('./e-colours.cjs'),D=require('./e-decay.cjs'),S=require('./e-sheets.cjs'),M=require('./window.cjs')
const {third}=D,{K}=A
async function init(){
 await S.init()
 await load({
  'et.N':[math`2^N`,K],'et.λ':[math`\boldsymbol{\lambda}`,Y],
  'et.k':[math`\{k\}`,K],'et.num':[math`k_1\dots k_N`,K],
  'et.end0':['0',W],'et.end1':['1',W],
  'et.tail':math`\ldots`,
 })
}
function bracket(t,from=0){
 const x=1004
 const y0=202-67*from,y1=710+47*from
 const mid=(y0+y1)*.5
 const path='M '+(x+26)+' '+y0+' C '+(x-35)+' '+(y0+13)+' '+(x+28)+' '+(mid-26)+' '+(x-25)+' '+mid+
   ' C '+(x+27)+' '+(mid+22)+' '+(x-36)+' '+(y1-25)+' '+(x+26)+' '+y1
 ink(path,W,4.25,E(t,3409.22,3410.84))
 at('et.N',907,mid,71,t,3410.79,3412.21)
}
function layers(t){
 const spread=E(t,3803.38,3806.46)
 const tilt=E(t,3397.54,3412.21)
 const turn=E(t,3440.08,3460.39)
 const theta=.63+.182*tilt-.147*turn-.073*spread
 const width=488-49*spread
 const height=114-48*spread
 const x=1462
 const floors=[]
 for(let i=0;i<8;i++){
  const which=i<=4?i/2:2+(i-4)/3
  const y=mix(150+197.2*which,120+98.5*i,spread)
  const p=J.camera({x,y,w:width,h:height,z:53,theta})
  floors.push(p)
 }
 return {floors,spread}
}
function layer(t,p,i,alpha=1){
 const a=[3386.54,3400.63,3406.95,3411.93][i],b=[3389.42,3404.26,3408.72,3414.78][i]
 if(t<a||alpha<.001)return
 const m=E(t,a,b)
 const v=E(t,a+.56,b+.85)

 const key=win(t,3439.24,3447.23,1.5)
 const active=((i===1&&t<3442.93)||(i===2&&t>=3442.93))?key:0
 scope(alpha,()=>{
  J.edge(p,{progress:m,col:rgb(C,K,active),width:3.47})
  if(v>.001){
    for(let k=1;k<=3;k++){
     const q=k/4-.5
     line(...p(-.5,q),...p(-.5+v,q),'#2B92BE',1.94,.84)
     line(...p(q,-.5),...p(q,-.5+v),'#2B92BE',1.94,.84)
    }
  }
  if(i>1)return
  const y=i?3404.04:3389.24,o=i?3405.32:3390.43
  const q=1-E(t,3407.23+i*1.22,3411.13+i*1.73)

  if(q>.001||i===0){
   const s=i?48:56
   const p1=p(.526,.176),p2=p(-.195,-.53)
   at('ec.a',p1[0]+38,p1[1]+31,s,t,y,y+.94,i?q:1)
   at('ec.b',p2[0]-32,p2[1]+46,s,t,o,o+.95,i?q:1)
  }
 })
}
function endlabel(t,kind,x=490,y=0){
 const up=kind===0
 const s=57,anchor=up?3427.29:3415.57
 const first=up?3430.23:3418.71
 const token=up?'et.end0':'et.end1'
 const xs=[0,.78,1.56,2.34,3.12,3.9,4.68,5.46]
 row(t,x-163,y,s,[['et.num',anchor,first-.49],['cb.eq',first-.52,first-.09]],.27)
 for(let i=0;i<8;i++){
  const a=first+i*(up?.226:.22)
  at(token,x+26+s*xs[i],y,s,t,a,a+.38)
 }
 const v=E(t,3803.38,3806.46)
 const ptr=up?[[876,92],[977,40],[1121,56],[1197,92]]:[[865,782],[987,851],[1128,829],[1197,767+39*v]]
 const d=up?3432.27:3423.97
 curve(ptr,W,3.78,1,E(t,d,d+1.47));tip(ptr,W,15.71,E(t,d+1.13,d+1.51))
}
function product(t){
 const y=565,s=66
 at('cb.prod',259,y,s,t,3450.72,3451.65)
 at('cb.base',259,y+s*1.018,s*.56,t,3463.44,3464.89)
 at('cb.N',259,y-s*1.08,s*.58,t,3464.92,3465.64)
 row(t,542,y,s,[['cb.(',3451.72,3453.02],['cb.xn',3453.05,3455.41],
   ['cb.|',3455.43,3455.95,.135],['et.λ',3456.65,3458.23,.133],['dh.comma',3458.36,3458.85,.026],
   ['et.k',3458.86,3460.29,.13],['cb.)',3460.42,3461.16,.023]],.06)
}
function board(t){
 const f=E(t,3384.61,3387.36)
 if(f<.001)return A.equation(t)
 const {floors,spread}=layers(t)
 const q=A.equation(t,f)
 if(t<3407.73){
  const v=win(t,3389.06,3394.76,.71),u=win(t,3393.04,3401.61,.86)
  under(t,q[3],3388.97,3389.81,Y,.736,v)
  under(t,q[5],3390.64,3391.48,O,.736,v)
  under(t,q[7],3393.12,3394.71,K,.736,u)
 }
 const old=1-spread
 if(old>.001)scope(old,()=>{
   for(let j=3;j>=0;j--)layer(t,floors[[0,2,4,7][j]],j)
 })
 if(spread>.001)scope(spread,()=>blobs(t,floors))
 rule(t,1068,737+spread*37,1068,164-spread*41,3392.26,3394.65,W,3.74,1,16)
 at('et.num',919,192,49,t,3395.16,3397.55,1-E(t,3409.37,3412.66))
 bracket(t,spread)
 if(t>=3415.46)endlabel(t,1,482,772)
 if(t>=3427.13)endlabel(t,0,482,102)
 if(t>=3445.38){
  at('cb.eq',470,420,61,t,3448.23,3449.62)
  product(t)
 }
}
const examples=[0,7,41,102,114,141,249,255]
// In log coordinates a one-component likelihood falls from its peak by
// n * (exp(-d) + d - 1) nats. Trace nested equal-height loops of the
// actual two-component function instead of placing arbitrary ovals.
function loops(f){
 const a=f.a.length,b=f.b.length,u=Math.log(D.sum(f.a)/a),v=Math.log(D.sum(f.b)/b)
 const out=[]
 for(const level of [.042,.115,.192,.292,.38,.458,.542,.62,.71,.79,.89]){
  const ring=[]
  for(let j=0;j<=64;j++){
   const x=Math.cos(j*Math.PI/32),y=Math.sin(j*Math.PI/32)
   let lo=0,hi=9
   for(let k=0;k<22;k++){
    const r=(lo+hi)/2
    const drop=a*(Math.expm1(-r*x)+r*x)+b*(Math.expm1(-r*y)+r*y)
    if(drop>-Math.log(level))hi=r;else lo=r
   }
   ring.push([Math.max(-.46,Math.min(.46,(u+hi*x)/10)),Math.max(-.46,Math.min(.46,(v+hi*y)/10)),level])
  }
  out.push(ring)
 }
 return out
}
const contours=examples.map((k,i)=>i===0||i===7?null:loops(third.data[k]))
function hump(p,j,v){
 const colours=['#16798F','#168799','#1D9EA3','#59B9A0','#A6BC6C','#CFB545','#FDA22F','#FFB822','#FFC634','#FFDF43','#FFF06D']
 for(const [i,ring] of contours[j].entries()){
   c.beginPath()
   for(const [k,u] of ring.entries()){
    const q=p(u[0],u[1],v*u[2]*.585)
    if(k)c.lineTo(...q);else c.moveTo(...q)
   }
   c.fillStyle=colours[i];c.fill()
   stroke(colours[i],1.42)
 }
}
function blobs(t,floors){
 // Six rapid knocks, then the lower and upper ridges. For the middle
 // levels only contours are chalked, as on the original board.
 const times=[3811.41,3806.49,3807.28,3807.81,3808.25,3808.57,3808.86,3809.37]
 for(let j=7;j>=0;j--){
  const p=floors[j]
  J.edge(p,{col:C,width:3.12})
  const v=E(t,times[j],times[j]+(j===0?2.28:j===7?1.02:.37))
  if(v<.001)continue
  const f=third.data[examples[j]]
  if(j===0||j===7){
    J.mesh(p,f,{progress:Math.min(1,v*1.75),lift:v,max:6e-6,width:1,ustep:3})
  }else{
    scope(v,()=>hump(p,j,v))
  }
 }
}
module.exports={init,bracket,layers,board,blobs,examples}
