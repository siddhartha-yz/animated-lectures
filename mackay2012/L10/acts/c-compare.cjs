'use strict'
// The live gnuplot run, 2095–2270. Red/orange/yellow always index model
// values; cyan/blue/purple always index observed positions. The close-up
// on the right magnifies the same cut through the same three densities.
const {c,E,mix,win,math,load,scope,at,row,letters,label,line,rule,underline,hand,disk,W,C,Y,L,T}=require('./chalk.cjs')
const M=require('./window.cjs'),I=require('./c-sum.cjs'),Q=require('./c-plots.cjs')
const {geometry,axes,point,graph,graphSeries,guide,legend,interp,data,lambda,hues,points,density,product,mode}=Q
const rect=[226,721,1090,512]
async function init(){await I.init()}
function again(t){
 if(t>2108.22)return
 const lower=1-E(t,2104.12,2106.05)
 const upper=1-E(t,2105.39,2106.86)
 c.save();c.beginPath();c.rect(0,404,1920,479);c.clip()
 scope(lower,()=>I.pairs(t,1));c.restore()
 c.save();c.beginPath();c.rect(0,0,1920,404);c.clip()
 scope(upper,()=>I.pairs(t,1));c.restore()
}
// Which model did best at the fixed point? Zoom in locally while the
// unzoomed spacing and heights are still visible.
function cut(t,p,j,start,end,order,orderDelay=.38){
 const u=win(t,start,end,Math.min(.7,(end-start)*.18))
 if(u<.001)return
 const x0=data[j],lo=x0-.46,hi=x0+.46
 const pos=[1474,768,303,182]
 const small=geometry(pos,'pred',{xmin:lo,xmax:hi,max:Math.max(...lambda.map(l=>density(lo,l)))*1.03})
 scope(u,()=>{
  const {x,y,w,h,X,Y:yy}=small
  rule(t,x,y,x+w,y,start,start+.41,W,2.7)
  guide(t,small,x0,start+.22,start+.64,points[j],1,3.47,1.05)
  at('cp.x'+j,x+.5*w,y-h-51,44,t,start+.08,start+.91)
  for(let k=0;k<3;k++){
   const l=lambda[k]
   const a=start+order.indexOf(k)*orderDelay
   const c=hues[k]
   graph(t,small,v=>density(v,l),a,a+.85,c,4.32)
   point(t,small,x0,density(x0,l),a+.47,a+.92,c,6.4)
   point(t,p,x0,density(x0,l),a+.14,a+.62,c,5.84)
  }
  guide(t,p,x0,start,start+.62,points[j],1,4.8,.93)
  const k=order[0]
  underline(t,1619,283+k*95,287,start+.83,start+1.71,hues[k],4.28)
 })
}
function predictions(t,repeat=false){
 const begin=repeat?2200.62:2106.38
 const z=repeat?1:E(t,2106.8,2109.57)
 const p=geometry(interp([233,354,831,259],rect,z),'pred')
 const grow=E(t,begin,begin+1.54)
 const outgoing=1-E(t,repeat?2227.58:2156.72,repeat?2229.89:2159.07)
 const lines=[0,1,2].map(j=>repeat?2204.81+j*.25:2115.56+j*.63)
 scope(outgoing,()=>{
  axes(t,p,repeat?begin:0,.92,{ticks:E(t,begin+.56,begin+1.46),letters:E(t,begin+.86,begin+1.73)})
  const start=repeat?2201.24:2106.87
  const step=repeat?.28:.68
  graphSeries(t,p,start,step,repeat?1.21:2.21)
  legend(t,'pred',1619,242,48,start,step,{dist:95,d:1.38})
  for(let j=0;j<3;j++){
   const v=data[j],a=lines[j]
   guide(t,p,v,a,a+.89,points[j],.72,3.19,.93)
   at('cp.n'+j,p.X(v),p.y-.93*p.h-51,47,t,a+.41,a+1.12)
  }
  if(!repeat){
   cut(t,p,0,2128.1,2135.71,[0,1,2],.77)
   cut(t,p,2,2135.54,2139.6,[2,1,0],.46)
   cut(t,p,1,2139.43,2143.4,[1,2,0],.38)
   for(let j=0;j<3;j++){
    const d=data[j]
    const best=Math.max(...lambda.map(l=>density(d,l)))
    const b=lambda.findIndex(l=>density(d,l)===best)
    const a=2144.54+j*1.12
    point(t,p,d,best,a,a+.64,hues[b],7.78,1-E(t,2152.84,2155.91))
   }
  }else{
   cut(t,p,0,2211.02,2216.09,[0,1,2])
   cut(t,p,1,2215.99,2222.56,[1,2,0])
   cut(t,p,2,2222.35,2229.22,[2,1,0])
  }
 })
}
function likelihood(t,second=false){
 const a=second?2235.21:2158.11
 const retiring=second?1:1-E(t,2199.63,2201.23)
 const compact=second?E(t,2242.17,2245.29):0
 const p=geometry(interp(rect,[233,741,831,275],compact),'product')
 const q=second?1-E(t,2242.11,2244.59):1
 scope(retiring,()=>{
  axes(t,p,a,.81,{text:36-5*compact,ticks:E(t,a+.89,a+1.43)})
  graph(t,p,product,a+.38,a+(second?2.14:2.71),T,5.72)
  scope(q,()=>{
  const t0=second?2236.95:2163.45
  at('cp.product',1619,163,51,t,t0-1.07,t0+.34)
  if(!second){
   const off=1-E(t,2167.97,2170.48)
   scope(off,()=>{
    for(let j=0;j<3;j++){
     const b=2164.43+j*.74
     at('cp.p'+j,1629,353+j*97,49,t,b,b+1.23)
     if(j>0)at('cb.times',1461,353+j*97,43,t,b-.26,b+.46)
    }
   })
  }
  for(let j=0;j<3;j++){
   const b=second?2236.19+j*.17:[2169.16,2169.99,2170.68][j]
   const l=lambda[j]
   guide(t,p,l,b,b+.68,hues[j],.84,3.42,.99)
   point(t,p,l,product(l),b+.27,b+.88,hues[j],7.71)
   at('cp.λ'+j+'label',1621,293+j*91,48,t,b,b+1.24)
   if(!second){
    const high=win(t,2175.28+.56*j,2176.52+.56*j,.31)
    underline(t,1622,326+j*91,187,b,b+.78,hues[j],3.82,high)
   }
  }
  if(!second)Q.strip(t,1460,633,335,87,2178.01,1.32,{times:[2181.62,2183.63,2184.51],radius:8,size:38})
  })
 })
}
function one(t){
 if(t<2228.69||t>=2237.89)return
 const q=1-E(t,2234.76,2236.44)
 scope(q,()=>{
  const p=geometry(rect,'like')
  axes(t,p,2228.73,.93,{ticks:E(t,2229.71,2230.16)})
  graphSeries(t,p,2229.21,.49,1.26,{widths:[5.35,5.35,5.35]})
  for(let j=0;j<3;j++){
   const b=2229.71+j*.34
   guide(t,p,lambda[j],b,b+.7,hues[j],.66,3.35,.92)
   at('cp.like'+j,1628,273+114*j,47,t,b,b+.95)
   const v=win(t,2232.6+.56*j,2233.81+j*.56,.32)
   underline(t,1628,313+114*j,307,b,b+1,points[j],3.76,v)
  }
 })
}
function draw(t){
 if(t<2108.3)again(t)
 if(t>=2106.37&&t<2159.08)predictions(t)
 if(t>=2158.09&&t<2202)likelihood(t)
 if(t>=2200.61&&t<2229.92)predictions(t,true)
 if(t>=2228.61)one(t)
 if(t>=2235.15&&t<2245.29)likelihood(t,true)
 if(t>=2245.29)I.pairs(t,2)
}
module.exports={init,draw}
