'use strict'
// pp.95,103,114. Preserve the envelopes of overplotted samples.
// Never substitute newly simulated randomness for the projected run.
const {c,rule,line,stroke,scope,local,clamp,win,mix,letters,math,load,at,graph,rect,E,R,G,O,C,Y,W,L}=require('./ink.cjs')
const data=require('./f-plots.cjs')
const F=require('./c-fit.cjs')
const left=238,right=1397,top=113,bottom=757
const scales=[
  [-30,10,5,[0,10000,20000,30000,40000]],
  [0,12,2,[1,10,100,1000,10000,100000]],
  [0,120,20,[0,5000,10000,15000,20000,25000,30000]]
]
const fit=[]
async function init(){
 const obj={
  'fs.G':math`G(\underline w)`,'fs.M':[math`M(\underline w)`,R],
  'fs.EW':[math`E_W(\underline w)`,'#C4FC89'],'fs.ED':[math`E_D(\underline w)`,O]
 }
 for(const [lo,hi,d,ticks] of scales){
  for(let y=lo;y<=hi;y+=d)obj['fs.'+y]=String(y)
  for(const x of ticks)obj['fs.'+x]=String(x)
 }
 await load(obj)
 if(fit.length===0){
  for(let k=0;k<=284;k++){
   // G in this plot does not include the weight term.
   const i=Math.exp(Math.log(40000)*k/284)
   const [b,w1,w2]=F.result(i-1,1)
   const g=F.data.reduce((s,[x,y,t])=>s+Math.log1p(Math.exp((b+w1*x+w2*y)*(1-2*t))),0)
   fit.push([Math.log10(i)/5,g])
  }
 }
}
function panel(t,k,a){
 const [lo,hi,d,ticks]=scales[k]
 const X=u=>mix(left,right,u),Y=v=>mix(bottom,top,(v-lo)/(hi-lo))
 rect(t,left,top,right-left,bottom-top,a,a+1.2,W,3.02)
 for(let y=lo;y<=hi;y+=d){
  const j=(y-lo)/(hi-lo)
  rule(t,left,Y(y),left+13,Y(y),a+.435*j,a+.48+.435*j,W,2.97)
  at('fs.'+y,left-50,Y(y),38,t,a+.18+.407*j,a+.66+.407*j)
 }
 for(const [i,x] of ticks.entries()){
  const z=i/(ticks.length-1),u=X(z),v=a+.68*z
  rule(t,u,bottom,u,bottom-13,v,v+.48,W,2.97)
  at('fs.'+x,u,bottom+39,36,t,v+.21,v+.82)
 }
 letters('iterations',X(.5),849,44,W,t,a+.71,a+1.61)
 return {X,Y}
}
function clip(draw){
 c.save();c.beginPath();c.rect(left+1.5,top+1.5,right-left-3,bottom-top-3);c.clip()
 draw()
 c.restore()
}
function trace({X,Y},z,arr,col,u=1,style=0,sw=3.21){
 if(z<.001||u<.001)return
 const end=z*arr.at(-1)[0]
 // style 2 traces the bottom and top of
 // each spike. Its two boundaries were measured, neither a fit.
 if(style===2){
  c.beginPath()
  let j=0
  for(const [x,hi,mid,lo] of arr){
   if(x>end)break
   if(j===0)c.moveTo(X(x),Y(hi))
   else if(x<=.25)c.lineTo(X(x),Y(mid))
   else{c.moveTo(X(x),Y(lo));c.lineTo(X(x),Y(hi))}
   j++
  }
  stroke(col,sw*.704,u)
  c.beginPath()
  for(let i=1;i<j;i++){
   const a=arr[i-1],b=arr[i]
   if(a[0]>.249){
    c.moveTo(X(a[0]),Y(a[3]))
    c.lineTo(X(b[0]),Y(b[3]))
   }
  }
  stroke(col,sw*.976,u)
  return
 }
 if(style===1||style===3){
  c.beginPath()
  for(const [x,hi,mid,lo] of arr){
   if(x>end)break
   const d=style===3?.57:.822
   c.moveTo(X(x),Y(mix(mid,lo,d)));c.lineTo(X(x),Y(mix(mid,hi,d)))
  }
  stroke(col,sw*.721,u*.754)
 }
 c.beginPath()
 let last
 for(const p of arr){
   const x=p[0],v=p[style===1||style===3?2:1]
   if(x>end){
     if(last&&x>last[0])c.lineTo(X(end),Y(mix(last[1],v,(end-last[0])/(x-last[0]))))
     break
   }
   if(!last)c.moveTo(X(x),Y(v));else c.lineTo(X(x),Y(v))
   last=[x,v]
 }
 stroke(col,sw,u)
}
function weights(t){
 const a=4249.88,p=panel(t,0,a)
 const col=[R,'#FFE85F','#59F389']
 const draw=E(t,4250.65,4254.2)
 const add=E(t,4255.73,4258.81)
 clip(()=>{
  for(let i=0;i<3;i++)trace(p,draw,data.weights[i],col[i],1,3,i?3.04:4.13)
  if(add>.001){
   for(let i=0;i<3;i++){
    c.beginPath()
    for(let k=0;k<=260;k++){
      const z=add*(k/260)**2.43
      const y=p.Y(F.result(z*40000,1)[i])
      if(k===0)c.moveTo(p.X(z),y);else c.lineTo(p.X(z),y)
    }
    stroke('#050B0E',i?4.3:7.34);stroke(C,i?2.47:4.8)
   }
  }
 })
 letters('Langevin',1645,248,48,W,t,a+.47,a+1.7)
 for(let i=0;i<3;i++){
  const y=341+80*i
  rule(t,1510,y,1616,y,a+.7+i*.16,a+1.4+i*.16,col[i],5.82)
  at('cf.w'+i,1705,y,53,t,a+.84+i*.15,a+1.63+i*.15)
 }
 rule(t,1510,615,1774,615,4255.68,4256.71,C,5.82)
 letters('optimizer',1643,693,48,C,t,4255.98,4257.38)
}
function objective(t){
 const a=4459.93,p=panel(t,1,a)
 at('fs.G',282,54,53,t,a+.62,a+2.04)
 const soft=1-.397*win(t,4465.78,4471.11,.774)
 const one=E(t,4460.89,4465.41),two=E(t,4461.1,4464.33)
 clip(()=>{
  trace(p,one,data.single[0],R,soft,2,3.12)
  trace(p,two,fit,Y,1,0,4.79)
 })
 for(let i=0;i<2;i++){
   const v=i?520:302,col=i?R:Y,b=a+1.32+.71*i
   rule(t,1500,v,1771,v,b,b+1.17,col,5.81)
   letters(i?'Langevin':'optimizer',1633,v+82,48,col,t,b+.22,b+1.7)
 }
}
function cost(t){
 const a=4703.49,p=panel(t,2,a)
 const palette=[R,'#BEFE74',O]
 const z=E(t,4704.35,4707.69)
 clip(()=>{
   for(let i=0;i<3;i++)trace(p,z,data.deep[i],palette[i],1,1,3.96)
 })
 for(let i=0;i<3;i++){
   const y=309+129*i,b=a+.48+.25*i
   rule(t,1474,y,1574,y,b,b+.63,palette[i],5.25)
   at(['fs.M','fs.EW','fs.ED'][i],1711,y,50,t,b+.12,b+1.05)
 }
}
module.exports={init,weights,objective,cost}
