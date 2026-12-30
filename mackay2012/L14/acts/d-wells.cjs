const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
const M=require('./b-mesh.cjs'),meter=require('./d-readings.cjs')
const F=M.free,SADDLE=-2*Math.log(2),curves=new Map()
function beta(t){
 // Hold during a steady reading. Ease only the measured jump, except
 // on the rewinding gestures for which the camera cut away to the board.
 let i=0
 while(i+1<meter.length && meter[i+1][0]<=t)i++
 const [a,b]=meter[i]
 if(i+1>=meter.length)return b
 const [u,v]=meter[i+1]
 let ramp=.065
 if(a===2083)ramp=.84
 if(a===2172.12||a===2177.34)ramp=u-a
 if(a===2178.79)ramp=.75
 if(a===2224.96)ramp=.97
 if(a===2291.7)ramp=.4
 return mix(b,v,E(t,Math.max(a,u-ramp),u))
}
function best(b){
 // The nonzero mean solves m=tanh(b*m). Bracket the positive root only.
 if(b<=1)return .5
 let p=0,q=1
 for(let i=0;i<46;i++){const m=(p+q)/2;if(Math.tanh(b*m)>m)p=m;else q=m}
 return .5+.25*(p+q)
}
const eps=1e-11
function root(fn,a,b){
 let lo=fn(a)
 if(Math.abs(lo)<eps)return a
 if(Math.abs(fn(b))<eps)return b
 for(let i=0;i<28;i++){
  const m=(a+b)/2,v=fn(m)
  if(lo*v<=0)b=m;else a=m
 }
 return (a+b)/2
}
// u=x+d, v=x-d. For fixed x the free energy strictly increases with
// positive d. Invert it, then reflect the arcs instead of using noisy
// sampled contours at the pitchfork. Never join points outside [0,1]^2.
function half(b,h){
 const f0=x=>F(x,x,b)-h,f1=x=>F(1,2*x-1,b)-h
 const optimum=best(b)
 if(f0(optimum)>eps||f1(.5)<-eps)return []
 const left=f0(.5)>eps?root(f0,.5,optimum):.5,right=f0(1)>eps?root(f0,optimum,1):1
 const turn=.5+.25*(1+Math.tanh(b)) // unique minimum along u=1
 let pieces=[[left,right]]
 if(f1(turn)<-eps){
  pieces=[[left,Math.min(right,root(f1,.5,turn))]]
  if(f1(1)>eps)pieces.push([Math.max(left,root(f1,turn,1)),right])
 }
 const out=[]
 for(const [l,r] of pieces){
  if(r-l<.000002)continue
  const n=Math.max(17,Math.round(108*(r-l)+17)),arc=[]
  for(let i=0;i<=n;i++){
   const x=mix(l,r,.5-.5*Math.cos(Math.PI*i/n))
   const d=f0(x)>=-eps?0:f1(x)<=eps?1-x:root(y=>F(x+y,x-y,b)-h,0,1-x)
   arc.push([x+d,x-d])
  }
  out.push(arc)
 }
 return out
}
function contours(b){
 if(curves.has(b))return curves.get(b)
 const q=best(b),low=F(q,q,b)
 const values=[.018,.055,.119,.206,.315,.457,.622,.817,1.041,1.298,1.589,1.911,2.268,2.666,3.106]
 const r=[]
 function add(h,col,w,alpha=1){
  for(const path of half(b,h))r.push({path,h,col,w,alpha})
 }
 for(const w of values){
  if(Math.abs(low+w-SADDLE)<.012&&b>1)continue
  add(low+w,rgb('#FFF08A','#53E6B3',clamp(.14+w*.48)),2.58)
 }
 if(b>1.002)add(SADDLE,Y,4.6,E(b,1.002,1.034))
 if(curves.size>=5)curves.clear()
 curves.set(b,r)
 return r
}
function levels(b,project,w=1,progress=1){
 const r=contours(b)
 c.save()
 c.lineJoin='round';c.lineCap='round'
 for(let i=0;i<r.length;i++){
  const {path,h,col,w:wd,alpha}=r[i],v=clamp((progress-i*.34/r.length)/.66)
  if(!v)continue
  scope(v*alpha,()=>{
   c.strokeStyle=col;c.lineWidth=wd*w
   c.beginPath()
   for(const r of [1,-1])for(const swap of [true,false]){
    let j=0
    for(let [x,y] of path){
     if(r<0){x=1-x;y=1-y}
     const xy=swap?project(y,x,h):project(x,y,h)
     if(j++===0)c.moveTo(...xy);else c.lineTo(...xy)
    }
   }
   c.stroke()
  })
 }
 c.restore()
}
async function init(){
 const m={dAxis1:[math`q_1`,C],dAxis2:[math`q_2`,V],dBA:[math`\beta`,Y],dOne:math`1`,
   dHalf:math`0.5`,dZero:'0',dHot:math`0.4`,dCold:'2',dB0:[math`\beta=0.4`,Y],dB2:[math`\beta=2`,Y],
   dPair:[math`q_1^*,q_2^*`,G],dHalf0:math`\frac12`,dOpt:[math`q_1^*,q_2^*`,G],
   dLe1:[math`q_1`,C],dLe2:[math`q_2`,V],dStar:[math`{}^*`,Y],dHalfEq:[math`=\tfrac12`,G],
   dFree:[math`\beta\widetilde F`,Y],dF1:[math`q_1`,G],dF2:[math`q_2`,G]}
 for(const b of [...new Set(meter.map(a=>a[1]))]){
  const k=Math.round(b*40)
  m['dLayer'+k]=[String(+b.toFixed(3)),Y]
 }
 await load(m)
}
function value(t,x,y,b,s=52,a=2086.7){
 const f=meter.reduce((v,u)=>Math.abs(u[1]-b)<Math.abs(v-b)?u[1]:v,2),name='dLayer'+Math.round(f*40)
 row(t,x,y,s,[['dBA',a,a+.85],['aEq',a+.53,a+1.12,.2],[name,a+.87,a+1.52,.2]],.17,0)
}
function minima(b,project,t,alpha=1,scale=1){
 const q=best(b)
 for(const i of q===.5?[q]:[q,1-q]){
  const pt=project(i,i,F(i,i,b))
  disk(...pt,11.75*scale,'#050505',alpha)
  disk(...pt,8.46*scale,P,alpha)
 }
}
function anchors(t,p,k,bb,a,opt={}){
 const f=p.floor,g=(x,y)=>p.proj(x,y,f)
 const {size=38,axis=true}=opt
 for(let i of [0,1,2]){
  const q=i/2,tick=i===0?'dZero':i===1?'dHalf':'dOne'
  for(let j=0;j<(i===0?1:2);j++){
   const [x,y]=g(j?0:q,j?q:0)
   const xx=x+(i?(j?-17:17):0)*size/35
   dot(tick,xx,y+size*.8,size,t,a+i*.15,a+.8+i*.15,k)
  }
 }
 if(axis){
  let [x,y]=g(.7,0)
  dot('dAxis1',x+61,y+75,52,t,2118.17,2119.7,k)
  ;[x,y]=g(0,.7)
  dot('dAxis2',x-57,y+76,52,t,2119.45,2120.78,k)
 }
}
// Left camera sees the surface. Right camera sees the same surface
// above its contours. Tilt it overhead while lifting the sheet.
function displays(t,b,o={}){
 const {a=2084.04,angle=.516,open=0,left=1,right=1,show=1}=o
 const k=E(t,2116.28,2117.64)*show
 scope(left,()=>{
 const p=M.camera(506,408,524,angle,.434,.911,-2.16,2.13)
 const u=E(t,a+.53,a+2.91)
 M.axis(t,p,a,false,2.58,B,.78)
 M.mesh(p,b,28,1.97,u)
 M.axis(t,p,a,true,3.36,C,.94)
 anchors(t,p,1,b,a+1.22)
 minima(b,p.proj,t,k,1.03)
 value(t,846,84,b,64,a+1.45)
 })
 if(right<.001)return
 scope(right,()=>{
 const m=M.camera(1414,410,425,.751,.595,1.19,-6.1,2.13)
 const gg=(x,y)=>m.proj(x,y,m.floor),edge=560
 const h=(x,y)=>{
  const q=gg(x,y)
  return [mix(q[0],1430+edge*(x-.5),open),mix(q[1],421+edge*(.5-y),open)]
 }
 scope(1-open,()=>{M.axis(t,m,a+.7,false,2.6,B,.77)})
 // On the second view turn the contour plane continuously into the axis square.
 levels(b,h,.80+.50*open,E(t,a+1.06,a+3.72))
 minima(b,h,t,k,.96)
 scope(1-open,()=>{
  frame(960,440-96*open,1,()=>M.mesh(m,b,23,1.61,E(t,a+1.02,a+3.79)))
  anchors(t,m,1-E(open,0,.18),b,a+2.54,{size:34,axis:false})
 })
 for(const [x,y,v,z] of [[0,0,1,0],[0,0,0,1],[1,0,1,1],[0,1,1,1]]){
  const front=!(x+y)
  rule(t,...h(x,y),...h(v,z),a+.67,a+1.76,front?(v?C:V):B,3.16,front?.96:open)
 }
 if(open>.001){
  dot('dAxis1',1430,761,62,t,2118,2119,open)
  dot('dAxis2',1083,421,62,t,2118,2119,open)
 }
 })
}
module.exports={M,beta,best,contours,half,levels,minima,init,value,displays}
