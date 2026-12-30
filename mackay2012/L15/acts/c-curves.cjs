'use strict'
// pp.46, 50–54 and 56–60. The neuron always sees the same ten rows.
// Time traces show the full projected range, with log10 spacing.
// Stop plotting the bias when it exits at −12. Never clamp the curve.
const {c,E,mix,scope,win,local,math,load,at,row,letters,label,rule,rect,underline,under,line,stroke,clamp,disk,ring,enter,G,Y,O,C,L,B,R,W}=require('./ink.cjs')
const loss=require('./c-loss.cjs')
const F=require('./c-fit.cjs')
const left=626.5,top=125.5,span=667,right=left+span,bottom=top+span
const sequence=Array.from({length:319},(_,j)=>j<33?j+1:33*Math.pow(40000/33,(j-32)/286))
const runs=[0,1].map(k=>sequence.map(n=>F.result(n,k)))
const marks=[1,2,3,5,8,12,17,23,29,35,43,52,62,74,87,103,122,143,167,196,229,266,310,361,421,487,563,649,749,865,999,1150,1325,1523,1750,2013,2316,2668,3062,3516,4042,4671,5379,6215,7274,8624,10000,12000,16000,20000,30000,40000]
const colors=[R,Y,G]
const logn=Math.log10(40000)
function grid(t,phase=false,energy=false,a=2190.38,first=false){
 const xl=phase?-.5:0,xh=phase?3:5
 const yl=phase?-.5:energy?0:-12,yh=phase?3:energy?400:3
 const x=v=>left+span*(v-xl)/(xh-xl),y=v=>bottom-span*(v-yl)/(yh-yl)
 const p=(u,v)=>[x(u),y(v)]
 if(first)rect(t,left,top,span,span,a,a+1.31,W,2.92)
 else rect(t,left,top,span,span,0,1,W,2.84)
 const step=phase?.5:1
 for(let v=xl;v<=xh;v+=step){
   const q=a+.075*(v-xl)/step
   if(v>xl&&v<xh)rule(t,x(v),bottom,x(v),bottom-11,q,q+.29,W,2.63)
   const tick=phase?v:10**v
   at('cf.'+tick,x(v),bottom+40,phase?35:34,t,q,q+.6)
 }
 const stepY=phase?.5:energy?50:2
 for(let v=yl;v<=yh;v+=stepY){
  const q=a+.052*(v-yl)/stepY
  if(v>yl&&v<yh)rule(t,left,y(v),left+12,y(v),q,q+.39,W,2.74)
  const offset=String(v).length===1?36:String(v).length===2?44:56
  at('cf.'+v,left-offset,y(v),36,t,q,q+.59)
 }
 if(phase){
   at('cf.w1',right+95,bottom,66,t,a+.17,a+1.1)
   at('cf.w2',left-5,top-74,66,t,a+.32,a+1.19)
 }else{
   letters('iterations',right+217,bottom+37,47,W,t,a+.11,a+1.22)
   if(energy)at('cf.E',left+165,top+112,56,t,a+.31,a+1.24)
 }
 return p
}
const exponent=(a,b,t)=>Math.pow(10,logn*E(t,a,b))
function tracer(p,n,col,idx=0,phase=false,energy=false,k=0,sw=5.71){
 if(n<=1.00001)return
 const pair=(n,w)=>phase?p(w[1],w[2]):p(Math.log10(n),energy?w.reduce((s,v)=>s+.5*v*v,0):w[idx])
 c.save()
 c.beginPath();c.rect(left+.4,top+.3,span-.8,span-.6);c.clip()
 c.beginPath();c.moveTo(...pair(1,runs[k][0]))
 for(let j=1;j<sequence.length;j++){
   if(sequence[j]>=n){c.lineTo(...pair(n,F.result(n,k)));break}
   c.lineTo(...pair(sequence[j],runs[k][j]))
 }
 stroke(col,sw);c.restore()
}
function key(t,phase,k,a,compare){
 const x=1442,y=306
 at('cf.penalty',x+184,y,58,t,a,a+1.11)
 if(phase)F.star(t,x-19,y,13,a+.16,a+.94,C,3.34)
 else for(let i=0;i<3;i++)rule(t,x-72,y-16+i*16,x+18,y-16+i*16,a+.07*i,a+.79+.07*i,colors[i],5)
 if(compare>0)scope(compare,()=>{
  at('cf.none',x+151,y+113,58,t,a,a+1.11)
  rule(t,x-72,y+113,x+18,y+113,a,a+.79,O,5)
 })
}
function traceTime(t,opt={}){
 const {penalty=0,n=40000,a=2192.28,compare=0,energy=false,first=false}=opt
 const p=grid(t,false,energy,a,first)
 if(energy){
   tracer(p,n,Y,0,false,true,0,6.2)
   return
 }
 if(penalty)key(t,false,1,a,compare)
 const fixed=penalty?1:0
 if(compare>0)scope(compare,()=>{
  for(let k=0;k<3;k++)tracer(p,exponent(2443.69,2447.71,t),O,k,false,false,0,5.56)
 })
 for(let k=0;k<3;k++){
  const col=colors[k],b=a+.21*k
  const y=p(0,-4-k*1.836)[1]
  rule(t,left+109,y,left+224,y,b,b+.74,col,5.28)
  at('cf.w'+k,left+58,y,48,t,b+.07,b+.981)
  tracer(p,n,col,k,false,false,fixed)
 }
}
function tracePhase(t,opt={}){
 const {penalty=0,n=40000,a=2203.09}=opt
 const p=grid(t,true,false,a)
 const w=F.result(n,penalty)
 if(penalty){
  key(t,true,1,a,1)
  tracer(p,40000,O,0,true,false,0,5.23)
  for(const i of marks){
   if(i>n+.05)break
   const v=F.result(i,1)
   const r=i>=7000?6.81:8.26
   F.star(t,...p(v[1],v[2]),r,a,a+.18,C,3.82)
  }
  scope(E(t,2457.17,2457.91),()=>ring(...p(w[1],w[2]),17.51,W,4.08))
 }else{
  tracer(p,n,R,0,true,false,0,5.86)
  if(n>1.003&&t<2212.89)disk(...p(w[1],w[2]),8.86,R,1-E(t,2212.03,2212.88))
 }
}
function count(t,x,y,s,n){
 // Readable count at each held slide; switch during its transition only.
 const ix=[30,80,500,3000,10000,40000].findIndex(v=>v+.01>=n)
 const prev=[30,80,500,3000,10000,40000][Math.max(0,ix-1)]
 const next=[30,80,500,3000,10000,40000][ix<0?5:ix]
 const chosen=next/Math.max(30,n)<n/prev?next:prev
 const num=chosen.toString()
 local(x,y,s,()=>{
   c.translate(-960,-57)
   letters('iterations',1040,57,51,W,t,2217.83,2218.93)
   letters(num,912,57,59,C,t,2217.3,2218.31,1,{align:'right'})
 })
}
function focusData(t,opt={}){
 const {x=960,y=459,s=1,ratio=1,show=1,n=F.iteration(t),penalty=0,tell=true,high=0,cursor=false}=opt
 F.input(t,{center:x,centerY:y,s,w:F.result(n,penalty),show,ratio,cursor,high,levelEmphasis:win(t,2228.91,2231.61,.5)})
 if(tell&&t>=2217.29)scope(show,()=>count(t,x,y-405*s,s,n))
}
function change(q,old,next){
 if(q<.0001)return old()
 if(q>.9999)return next()
 const a=1-E(q,.01,.53)
 const b=E(q,.5,.99)
 scope(a,old);scope(b,next)
 const f=1-a-b
 if(f>0)rect(2,left,top,span,span,0,1,W,2.78,f)
}
function early(t){
 change(E(t,2191.63,2192.83),()=>F.input(t,{labels:1}),()=>traceTime(t,{n:exponent(2192.46,2201.19,t),a:2192.11}))
}
function phase(t){
 const h=E(t,2203.26,2204.65)
 change(h,()=>early(t),()=>{
  const s=E(t,2204.39,2208.73)
  const v=E(t,2208.75,2212.37)
  tracePhase(t,{n:10**(Math.log10(59)*s+(logn-Math.log10(59))*v),a:2203.46})
 })
}
function divided(t){
 const p=E(t,2253.92,2259.58)
 const up=E(t,2287.74,2291.88)
 const earlier=win(t,2267.14,2273.38,1.83)
 const n=40000*Math.pow(3000/40000,earlier)
 const x=960-455*p,y=459+50*up
 const s=1-.159*p-.062*up
 focusData(t,{x,y,s,n,tell:false,high:win(t,2263.8,2266.87,.71)})
 scope((1-up)*(1-E(t,2253.53,2257.3)),()=>count(t,x,y-405*s,s,n))
 const h=E(t,2258.18,2261.16)
 if(h>0)F.steep(t,1413,y,.833,F.result(n),h)
 if(up>0)scope(up,()=>local(960,106,.89,()=>{
  c.translate(-960,-131)
  const r=loss.g(t,960,131,66,false)
  under(t,r[0],2290.13,2291.31,'#67EDC0',.726,win(t,2290.17,2300.87,.87))
 }))
}
function draw(t){
 if(t<2214.42)return phase(t)
 if(t<2215.97){
  const q=E(t,2214.42,2215.97)
  change(q,()=>phase(t),()=>focusData(t,{show:0,tell:false}))
  return
 }
 if(t<2235.21)return focusData(t,{show:E(t,2217.15,2218.44),high:win(t,2221.01,2224.84,1.14)})
 if(t<2241.38){
   const q=win(t,2235.21,2241.38,1.037)
   change(q,()=>focusData(t),()=>traceTime(t,{n:exponent(2235.47,2239.63,t),a:2235.36,energy:true}))
   return
 }
 divided(t)
}
module.exports={draw,traceTime,tracePhase,focusData,divided,count,exponent,change}
