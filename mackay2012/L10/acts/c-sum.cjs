'use strict'
// pp.37–38. The factors and product share a log-lambda coordinate.
// Returning to the board, carry the product into the exponent as a sum.
const {c,E,win,scope,math,mix,load,at,rule,letters,ink,hand,curve,tip,underline,line,row,stroke,disk,Y,G,L,W,C,T,O,V}=require('./chalk.cjs')
const I=require('./c-slices.cjs'),A=require('./c-code.cjs'),P=require('./c-board.cjs'),Q=require('./c-plots.cjs')
const {geometry,axes,point,graph,guide,data,points,density,mode,product}=Q
async function init(){
 await I.init()
 await load({
  'cs.Nbar':[math`N\bar x`,C],'cs.avg':[math`\bar x`,C],
  'cs.subsum':[math`\sum_{n=1}^N x_n`,C],
  'cs.each':[math`x_1,\,x_2,\ldots,\,x_N`,C],
  'cs.n':[math`\lambda=`,Y]
 })
}
const topRect=[233,354,831,259],baseRect=[233,741,831,275]
function pairs(t,again=0){
 const second=again===1,final=again===2
 const a=second?2091.08:final?2244.57:1992.04
 const top=geometry(topRect,'like')
 const low=geometry(baseRect,'product')
 if(t>=1992.45)scope(final?E(t,2245.29,2247.61):1,()=>I.right(t))
 axes(t,low,final?0:a,1.21,{text:31})
 graph(t,low,product,final?0:a+.81,final?1:a+(second?2.63:3.86),T,5.81)
 if(!final){
  at('cb.times',1218,218,61,t,a-.9,a+.11)
  at('cb.times',1218,308,61,t,a-.09,a+.68)
  rule(t,1172,382,1761,382,a+.35,a+1.77,W,3.64)
  at('cp.product',1473,511,58,t,a+1.37,a+3.03)
  row(t,1473,675,53,[['cb.set',1996.06,1996.9],['cb.eq',1996.82,1997.67],['cp.3,5,12',1997.73,1999.87]],.16)
 }else{
  const times=[2251.17,2252.19,2253.48]
  const visible=1-E(t,2258.3,2261.72)
  for(let j=0;j<3;j++){
   const y=469+j*113
   const z=A.statement(t,j,1471,y,j===2?39:42,2248.27+j*1.66,2250.46+j*1.55,.5)
   const span=z.at(-1).r-z[0].l
   underline(t,1471,y+44,span,times[j],times[j]+.66,L,3.36,visible*(1-E(t,times[j]+.95,times[j]+1.52)))
  }
 }
 const show=second?E(t,2092.16,2094.12):final?E(t,2257.33,2258.94):win(t,1999.9,2005.07,.84)
 if(show>.001){
  const v=final?2257.62:second?2092.08:2000.07
  guide(t,low,mode,v,v+1.28,T,show,2.85,product(mode)/low.max)
  point(t,low,mode,product(mode),v+.76,v+1.85,T,7.3,show)
  if(!final){
   guide(t,top,mode,v-.26,v+.66,W,show*.62,2.34,.93)
   for(let j=0;j<3;j++)point(t,top,mode,density(data[j],mode),v+.08,v+.73,points[j],6.07,show)
  }
 }
}
function expansion(t){
 const y=697,s=63
 at('cb.eq',645,y,s,t,2015.04,2015.74)
 at('cb.one',847,y-55,s,t,2015.75,2016.22)
 rule(t,718,y,983,y,2016.19,2016.82,W,3.71)
 at('cb.Z',784,y+51,s,t,2016.87,2017.32)
 at('cb.args',869,y+68,.585*s,t,2017.24,2018.95)
 at('cb.N',968,y+39,s*.617,t,2019.07,2019.84)
 at('cb.e',1051,y,s*1.18,t,2020.16,2021.03)
 at('cb.-',1127,638,s*.83,t,2025.53,2026.1)
 const q=E(t,2023.4,2025.77)
 const u=E(t,2024.58,2025.58)
 const x=mix(753,1231,q)-121*4*q*(1-q)
 const z=mix(425,565,q)+27*4*q*(1-q)
 // Keep the original product legible. It is the second copy that climbs
 // above the e. Its index and limits stay attached.
 const fill=E(t,2023.33,2023.9)
 const h=mix(52,46,q)
 if(fill>.001){
  at('cb.prod',x,z,h,t,-1,0,(1-u)*fill)
  at('cb.sum',x,z,h,t,-1,0,u*fill)
  at('cb.N',x,z-1.11*h,h*.58,t,-1,0,fill)
  at('cb.base',x,z+1.014*h,h*.55,t,-1,0,fill)
 }
 underline(t,753,318,93,2021.97,2023.02,Y,3.2,1-E(t,2023.74,2025.23))
 at('cb.xn',1311,565,s*.84,t,2027.13,2028.57)
 rule(t,1178,644,1378,644,2028.87,2029.53,W,3.25)
 at('cb.λ',1276,684,s*.834,t,2029.61,2030.64)
 const o=E(t,2053.92,2055.47)
 ink('M 1194 610 C 1121 562 1161 483 1257 485 C 1333 484 1396 528 1368 578 C 1340 650 1191 637 1178 599',C,3.05,o)
}
function link(t){
 if(t<2036.12)return
 const b=2*E(t,2036.41,2039.22)
 const first=[[687,210],[275,147],[151,220],[151,356]]
 const tail=[[151,356],[151,519],[364,546],[382,651]]
 curve(first,G,3.25,1,Math.min(1,b))
 curve(tail,G,3.25,1,Math.max(0,b-1));tip(tail,G,13.6,E(t,2038.78,2039.33))
 // Add the missing k as a single one-off pen gesture between li and elihood.
 const s=.79,y=726
 hand('li',232,y,s,t,2039.53,2039.93,G,5.56)
 ink('M 278 693 Q 274 718 263 751 M 296 719 C 286 710 253 736 276 731 Q 277 756 296 746',G,4.22,E(t,2039.88,2040.46))
 hand('elihood',419,y,s,t,2040.32,2042.48,G,5.56)
}
function emphasis(t){
 if(t>=2042&&t<2051)scope(1-E(t,2048.39,2050.55),()=>{
   at('cs.avg',1523,733,74,t,2045.28,2046.68)
   underline(t,1523,781,86,2047.06,2047.96,G)
 })
 if(t>=2057&&t<2069)scope(1-E(t,2064.38,2068.71),()=>{
   const p=E(t,2061.83,2063.26)
   at('cs.each',1605,657,49,t,2058.36,2060.56,1-p)
   at('cs.subsum',1605,657,52,t,2062.03,2063.52)
 })
 if(t>=2064.47&&t<2075.44){
  const center=[[2064.71,2066.83,889,312,168],[2066.94,2068.65,1044,312,150]]
  for(const [a,b,x,y,w] of center)underline(t,x,y,w,a,b,Y,3.71,1-E(t,2071.23,2074.51))
 }
 if(t>=2075&&t<2084)scope(1-E(t,2081.49,2083.52),()=>{
  letters('“any problem”',1620,653,49,L,t,2078.57,2080.55)
  rule(t,1461,677,1789,625,2080.63,2081.05,O,4.37)
 })
 underline(t,378,796,361,2081.58,2083.34,G,3.91,1-E(t,2086.71,2089.67))
}
function board(t){
 P.posterior(t,1)
 expansion(t)
 link(t)
 emphasis(t)
}
function draw(t){
 if(t<2009.87)return pairs(t)
 if(t<2013.31)return pan(E(t,2009.87,2013.31),()=>pairs(t),()=>board(t))
 if(t<2089.91)return board(t)
 if(t<2093.32)return pan(E(t,2089.91,2093.32),()=>board(t),()=>pairs(t,1))
 pairs(t,1)
}
// Move between the projected graph and the board as separate regions
// of a single canvas. At no point can formulas print over the graph.
function pan(q,f,g){
 c.save();c.beginPath();c.rect(0,0,1920,882);c.clip()
 c.save();c.translate(0,-888*q);f();c.restore()
 c.save();c.translate(0,888*(1-q));g();c.restore()
 c.restore()
}
module.exports={init,draw,pairs,board,pan}
