'use strict'
// A maximum is a point, an evidence averages the whole grid. Horizontal
// scales are log-lambda and the ordinate scales differ by two decades.
// Each dot in the re-summation sits on an evaluated likelihood.
const {c,E,win,clamp,mix,scope,math,load,at,row,rule,line,disk,stroke,letters,label,ink,rgb,curve,tip,underline,under,C,G,Y,R,W,L,T,B,O}=require('./chalk.cjs')
const D=require('./e-decay.cjs'),J=require('./e-mesh.cjs'),M=require('./window.cjs')
const {cond}=require('./d-prior.cjs')
const {third}=D,one=D.fitted[2]
const cold='#4CDEAC'
function aCurve(t,x,y,w,h,one,limit,from,prog,opt={}){
 const X=v=>x+w*(.5+Math.log(v)/10),Q=v=>y-h*v/limit
 const area=opt.area||0
 const a=E(t,from,from+1.01)
 M.axes(t,[x,y,w+22,h+21],from,from+1.25)
 const data=opt.data||D.log390
 const k=opt.max||6
 const exp=opt.exp||-6
 for(let i=0;i<=2;i++){
  const y0=Q(i*.5*limit)
  line(x-8,y0,x+7,y0,W,2.51,a);label(i*k*.5,x-19,y0,31,W,a,{align:'right'})
  line(x+w*i/2,y-8,x+w*i/2,y+7,W,2.5,a)
  label(-5+i*5,x+w*i/2,y+35,31,W,a)
 }
 at('em.ten'+exp,x+9,y-h-65,36,t,from+.25,from+1.23)
 at('fv.log',x+w/2,y+97,48,t,from+.62,from+1.55)
 if(prog<.001)return
 if(area>.001){
   c.beginPath()
   for(let j=0;j<Math.floor(area*data.length);j++){
     const xx=X(data[j]),yy=Q(one.f(data[j]))
     c.moveTo(xx,y-3);c.lineTo(xx,Math.min(y-3,yy))
   }
   stroke('#228D91',1.73)
 }
 c.beginPath()
 for(let j=0;j<data.length&&j<=prog*(data.length-1);j++){
   const xx=X(data[j]),yy=Q(one.f(data[j]))
   if(!j)c.moveTo(xx,yy);else c.lineTo(xx,yy)
 }
 stroke(Y,5.66)
 if(opt.active>.001){
   const xx=X(one.ml),yy=Q(one.peak)
   const m=opt.active
   disk(xx,yy,m*11.3,G)
   rule(t,xx,yy+4,xx,y,opt.at,opt.at+1.26,G,3.36,m)
 }
}
function compare(t){
 const x=172,y=508,w=603,h=256
 const a=4155.49
 const mark=win(t,4162.25,4185.18,1.62)
 const average=E(t,4184.37,4196.43)
 const flash=win(t,4170.95,4179.31,1.2)
 const r=E(t,4156.06,4159.41)
 const p=J.camera({x:1379,y:434,w:578,h:141,z:237,theta:.479-.218*E(t,4168.08,4179.13)})
 at('fv.L1',479,83,56,t,a,a+2.37)
 at('fv.L2',1379,83,56,t,a+.2,a+2.91)
 aCurve(t,x,y,w,h,one,6e-6,a,r,{area:average,active:mark,at:4162.4})
 J.axes(t,p,a,{zmax:3,exp:-4,text:29,size:43})
 J.mesh(p,third,{max:3e-4,lift:r,progress:r,width:1.53,spectrum:average})
 if(average>.001){
   // Sweep equal-area log cells in both directions. Never normalise
   // a single cross-section to itself.
   const active=win(t,4185.28,4197.71,1.51)
   if(active>.001){
    const l=J.lim/10
    const k=Math.min(31,Math.floor(average*32))
    const d=(2*k/31-1)*l
    c.beginPath()
    for(let i=0;i<32;i++){
     const value=third.z[k*32+i]/3e-4
     const q=p((2*i/31-1)*l,d,value+.019)
     if(i)c.lineTo(...q);else c.moveTo(...q)
    }
    stroke(W,4.86,active)
   }
 }
 if(mark>.001){
  for(let j=0;j<2;j++){
    const u=Math.log(third.ml[j])/10,v=Math.log(third.ml[1-j])/10
    const q=p(u,v,third.peak/3e-4)
    disk(...q,(10.82+2*flash)*mark,G)
  }
 }
 for(let j=0;j<2;j++){
  const x=j?1379:475,n=j+1
  const opacity=1-E(t,4181.05,4184.41)
  if(opacity>.001){
    const a=4161.19+1.19*j
    scope(opacity,()=>{
     const list=[['fc.m'+n,a,a+.94],['cb.eq',a+.92,a+1.42],['fv.ml'+n,a+1.41,a+3.46]]
     row(t,x,747,57,j?list.reverse():list,.17)
    })
  }
  const b=4184.13+j*.86
  if(t>b){
    row(t,x,745,49,[['fv.Z'+n,b,b+2.19],['cb.eq',b+2.07,b+2.76],['fv.ev'+n,b+2.76,b+5.09]],.18)
  }
 }
 at('dm.lt',939,747,72,t,4167.71,4169.18,mark)
 underline(t,1387,812,431,4171.21,4172.72,G,4.78,flash)
}
async function init(){
 await load({'dm.lt':[math`<`,G],'fc.m1':math`\mathrm{ML}_1`,'fc.m2':math`\mathrm{ML}_2`})
}
module.exports={init,aCurve,compare}
