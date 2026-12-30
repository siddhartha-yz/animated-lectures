'use strict'
const S=require('./b-pen.cjs')
const {c,scope,W,E,mix,label,local,poly,mark,row,hp,frac,line,disk,smooth,swipe,trace,ink,G,Y,A,L,B,T,R,say,win,brace,hand}=S
const prev=require('./a-tail.cjs'),coins=require('./a-coin.cjs')
const {curve,chart,compact,readings}=require('./b-graph.cjs')
async function init(){await prev.init();await coins.init();await S.init()}
function intro(t){
 const k=E(t,652.6,656.14),q=E(t,675.3,678.71)
 local(197*k,445*k,.71+.29*(1-k),()=>local(-285*k,-452*k,1,()=>prev.tail(650.95,1-q)))
 const keep=1-E(t,695.6,699.8),m=E(t,675.03,681.39)
 for(let i=0;i<2;i++){
  const u=E(t,655.78+i*.85,657.42+i*.85),x=1598-29*m,y=224+i*391+m*(53-i*74)
  scope(keep*u,()=>{
   coins.coin(x,y,94-15*m,i+2*(1-u))
   mark(i?'p1':'p9',x,y+157-m*33,64,t,657.2+i*.6,658.31+i*.6)
  })
 }
}
function initial(t){
 const up=E(t,696.96,702.12),drop=E(t,705.61,709.21)
 const z=E(t,744.91,747.07)
 scope(1-z,()=>{
  const x=711+249*up,y=313-116*up-32*drop,s=80-7*up
  say('Shannon information content',x,y,s,B,t,677.53,687.47)
  say('of an outcome',x,y+112-8*up,s*.87,W,t,691.38,697.88)
  row(t,960,526-93*drop,102-13*drop,[['x',699.23,700.42],['eq',700.82,701.64],['a',702.02,704.76]],.18)
 })
 const k=E(t,746.54,750.4),left=960-543*k,centre=663-486*k,s=105-22*k
 // The long expression first contracts to the compact notation used on p.14.
 scope(1,()=>{
  row(t,left-mix(5.08,3.17,k)*s,centre,s,[
   ['h',708.13,709.71],['l',709.77,710.1]
  ],.051,.5)
  row(t,left-1.84*s,centre,s,[['r',711.86,712.24]])
  const sub=E(t,747.16,747.91),sb=E(t,747.71,748.39)
  scope(1-sub,()=>row(t,left-mix(3.27,2.35,k)*s,centre,s*(1-k*.79),[['x',710.14,710.54],['eq',710.56,710.92],['a',710.94,711.85]],.071))
  scope(sb,()=>row(t,left-mix(3.27,2.35,k)*s,centre,s,['p']))
  row(t,left-.08*s,centre,s,[['eq',712.67,713.42],['log',713.58,715.7]],.2)
  const xx=left+mix(3.93,2.11,k)*s
  const len=mix(4.25,1.08,k)
  mark('one',xx,centre-.72*s,s*.95,t,716.23,717.31)
  const q=smooth(t,717.31,718.15)
  if(q)line(xx-len*s/2,centre,xx-len*s/2+q*len*s,centre,W,s*.052)
  scope(1-sub,()=>row(t,xx,centre+.75*s,s*.91*(1-k*.76),['P','l','x','eq','a','r'].map((g,i)=>[g,718.15+i*.66,718.81+i*.66]),.065))
  scope(sb,()=>row(t,xx,centre+.75*s,s*.91,['p']))
  say('bits',left+806*s/105,centre,70,W,t,722.69,725.37,1-sub)
  swipe(left+407*s/105,centre+s*1.55,s*3.85,G,E(t,743.46,744.34),win(t,743.26,746.4,.38))
 })

}
function claim(t){
 const enter=E(t,920.02,932.75),back=E(t,954.36,959.02)-E(t,970.08,975.57)
 const rel=enter-.43*back,zoom=1-.12*rel
 const dx=1390-928*rel
 const cy=328-5*back
 const widen=E(t,966.69,967.43)
 const stage=E(t,930.52,934.76)
 scope(1-E(t,984.42,988.05),()=>{
  row(t,dx,cy-85*zoom,99*zoom,[['h',863.6,864.38],['l',864.67,865.03],['x',865.04,865.5],
   ['eq',967.36,968.18,1,mix(-.778,.045,widen)],['point',968.17,968.76,1,mix(-.278,.11,widen)],['r',865.61,866.13]],.061)
  say('is the compressed',dx,cy+53*zoom,63*zoom,W,t,866.42,872.37)
  say('file length',dx,cy+147*zoom,71*zoom,A,t,872.39,876.42)
  say('to which we should',dx,cy+241*zoom,62*zoom,W,t,876.66,883.75)
  hand('aspire',dx,cy+350*zoom,zoom*1.19,t,883.85,886.72,Y)
  // The lecturer writes CLAIM beside h, then drops “Shannon” in his naming convention.
  const off=1-E(t,917.54,922.23)
  const q=E(t,901.66,903.48)
  scope(off,()=>{
   say('Claim',dx,cy-203,52,Y,t,891.37,893.64)
   label('Shannon',dx-284,799,52,B,win(t,895.77,903.27,.58))
   label('information content',dx+103*(1-q),799,52,W,E(t,897.85,898.99))
  })
  // 962–968. He adds an arrow and then inserts “=” AFTER x inside h( ).
  const u=E(t,961.97,963.49)
  if(u)scope(u,()=>{
   const xx=dx+25*zoom-50*widen,yy=cy-146*zoom
   trace(xx,yy-63,xx,yy,B,smooth(t,962.25,963.25),4,18)
   say('an outcome',xx,yy-108,49,A,t,963.28,966.02)
  })
 })
}
function additivity(t){
 const f=E(t,985.74,992.84),left=1415-926*f,d=1-.18*f
 const cy=446-119*f
 scope(1-E(t,1025.27,1030.72),()=>{
  const gone=1-E(t,954.32,958.66)+E(t,969.94,976.07)
  scope(gone,()=>{
   mark('h',left-211*d,cy-153*d,94*d,t,938.07,939.61)
   say('is',left-122*d,cy-153*d,69*d,W,t,939.62,940.11)
   say('additive',left+64*d,cy-153*d,75*d,Y,t,940.14,943.83)
   swipe(left+65*d,cy-98*d,266*d,Y,smooth(t,985.56,986.66))
   say('for',left,cy-37*d,60*d,W,t,944.12,945.2)
   say('independent',left,cy+87*d,74*d,G,t,945.42,949.89)
   swipe(left,cy+139*d,387*d,G,smooth(t,951.95,952.79))
   say('random variables',left,cy+220*d,65*d,W,t,949.94,953.91)
  })
 })
}
function draw(t){
 if(t<700.34)intro(t)
 if(t>=677.42&&t<750.4)initial(t)
 if(t>=750.4&&t<865.11)chart(t)
 else if(t>=865.11&&t<925)scope(1-E(t,917.89,924.40),()=>curve(t,329,649,.671))
 if(t>=863.53&&t<994.84)claim(t)
 if(t>=938.04)additivity(t)
}
module.exports={init,draw,additivity,claim}
