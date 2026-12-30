// pp. 46–48. MacKay draws the four lines in silence, then puts in
// symbols from top to bottom on the left and again on the right.
const {W,c,Y,C,G,V,T,E,M,mix,win,pulse,ramp,mark,at,load,row,layout,paint,move,
       scope,slant,ink,hand,letters,underline,along,local,line,disk}=require('./ink.cjs')
const D=require('./c-rate.cjs'),N=require('./a-network.cjs')
async function init(){
 await N.init();await D.init()
 const glyphs={
   cC:['C',C],capprox:M`\approx`,c53:['0.53',C],cBscsub:[M`\mathrm{BSC}`,C],
   cOpt:[M`P_X^\star`,V],cIn:['P_X',V],
   dQ:['?',Y],d4:[M`\tfrac14`,V],d4g:[M`\tfrac14`,G],
   dLB:M`\big\{`,dRB:M`\big\}`,dComma:',',
   d2bits:[M`2\,\mathrm{bits}`,C],d0bits:[M`0\,\mathrm{bits}`,T],
   dHX:['H(X)',V],dHY:['H(Y)',G],dHYX:[M`H(Y\mid X)`,T],
   dHXY:[M`H(X\mid Y)`,Y],dSub:'-',dLog4:[M`\log_2 4`,G],
   dOne:['1',C],dZero:['0',W],dO:['1',W],
 }
 for(let i=0;i<4;i++){
   glyphs['da'+i]=['abcd'[i],V]
   glyphs['dy'+i]=['abcd'[i],G]
   glyphs['db'+i]=[i.toString(2).padStart(2,'0'),Y]
 }
 await load(glyphs)
}
function bounds(t,l,r,top,base,ta,tb,d,k=1){
 const q=41*k
 ink('M '+(l+q)+' '+top+' H '+l+' V '+base+' h '+q,W,5.3*k,ramp(t,ta,ta+d))
 ink('M '+(r-q)+' '+top+' H '+r+' V '+base+' h '+(-q),W,5.3*k,ramp(t,tb,tb+d))
}
function diagonal(t){
 scope(1-E(t,2185.79,2189.39),()=>{
  bounds(t,1060,1664,141,713,2165.18,2166.44,.78)
  for(let i=0;i<4;i++){
    const a=2167.36+.374*i
    mark('dOne',1158+136*i,204+149*i,87,t,a,a+.421)
  }
 })
}
function opening(t){
 scope(1-E(t,2153.37,2157.23),()=>{
   const u=E(t,2147.81,2151.33)
   local(32*u,218*u,1-.494*u,()=>{D.number(2146);D.disks(2146)})
 })
}
function channel(t){
 const toBoard=E(t,2162.86,2165.64)
 const toTernary=E(t,2291.87,2297.89)
 const moreRoom=E(t,2170.26,2174.19)*(1-E(t,2186.99,2190.15))
 const x=952+388*(1-E(t,2154.14,2158.43))-486*toBoard,xx=x+200,xx0=x-200
 const y0=206-56*moreRoom
 const s=147,clear=1-E(t,2289.15,2294.23)
 for(let i=0;i<4;i++){
   const y=y0+i*s
   const r=E(t,2151.23+i*.637,2151.84+i*.637)
   const code=2267.31+i*1.29
   const p=pulse(t,2274.29+i*.235,.91)
   scope(i===3?clear:1,()=>{
    const yy=mix(y,220+208*i,toTernary)
    const lhs=mix(xx0,249,toTernary)
    mark('da'+i,lhs,yy,96+17*p,t,2159.62+i*.611,2160.19+i*.611)
   })
   scope(clear,()=>{
     along(xx0+58,y,xx-58,y,r,C,6.6+3*p,1,19)
     mark('dy'+i,xx,y,96,t,2162.14+i*.561,2162.71+i*.561)
   })
   const a=win(t,2228.68,2258.47,2.05)
   scope(a,()=>{
    mark('d4',xx0-137,y,65,t,2228.63+i*.202,2229.78+i*.202)
    const up=E(t,2230.54+.231*i,2232.36+.188*i)
    along(xx0+57,y,xx-57,y,up,T,7.7,1,20)
    mark('d4g',xx+137,y,65,t,2231.91+.187*i,2232.39+.187*i)
   })
   scope(1-E(t,2287.22,2292.09),()=>{
    mark('db'+i,xx0-141,y,71,t,code,code+.97)
    along(xx0-86,y,xx0-53,y,E(t,2273.82+.217*i,2274.46+.217*i),Y,3.7,1,14)
    along(xx+53,y,xx+86,y,E(t,2275.95+.184*i,2276.89+.184*i),Y,3.7,1,14)
    mark('db'+i,xx+141,y,71,t,2276.28+i*.271,2277.08+i*.245)
   })
 }
}
function ask(t){
 scope(1-E(t,2186.06,2188.27),()=>{
  row(t,1357,795,67,[['cC',2172.07,2173.14],['dQ',2173.28,2174.15]],.18)
  letters('encoding',264,795,53,Y,t,2175.99,2177.78)
  letters('decoding',669,795,53,Y,t,2177.51,2179.35)
 })
 letters('What is the optimal input distribution?',1334,381,53,V,t,2186.75,2190.92,1-E(t,2195.43,2198.12))
}
function solution(t){
 const q=[
  ['cOpt',2197.13,2198.81],['nq',2198.77,2199.26],['dLB',2199.21,2199.83],
  ['d4',2199.72,2200.83],['dComma',2200.68,2200.98],
  ['d4',2200.93,2201.93],['dComma',2201.81,2202.06],
  ['d4',2202.02,2203.02],['dComma',2202.97,2203.16],
  ['d4',2203.09,2204.14],['dRB',2204.13,2204.86]
 ]
 const prior=row(t,1333,146,74,q,.13)
 slant(prior[0].x,211,102,t,2229.02,2229.85,V,1-E(t,2232.58,2234.87))
 const ax=1069
 mark('cC',ax-106,304,80,t,2206.14,2207.54)
 mark('nq',ax,304,68,t,2207.61,2208.33)
 mark('d2bits',ax+190,304,75,t,2218.43,2221.35)
 // The first row is a single identity. Draw its subtraction sign with
 // the first H so that the partial blackboard is never an equality to H(Y).
 const r1=row(t,ax+72,453,67,[
  ['dHY',2221.93,2225.04],['dSub',2224.26,2225.27],['dHYX',2225.58,2231.92]],.21,0)
 mark('nq',ax,453,68,t,2221.39,2222.19)
 const r2=row(t,ax+72,606,67,[
  ['dLog4',2237.86,2242.84],['dSub',2242.44,2244.18],['d0bits',2252.12,2255.65]],.28,0)
 mark('nq',ax,606,68,t,2236.14,2237.87)
 underline(r1[0],t,2233.55,2235.46,2244.07,G)
 underline(r1[2],t,2246.42,2248.57,2256.04,T)
 mark('nq',ax,755,68,t,2256.08,2256.74)
 mark('d2bits',ax+190,755,75,t,2256.52,2259.68)
}
function draw(t){
 if(t<=2158)opening(t)
 channel(t)
 if(t<2190)diagonal(t)
 if(t>2170&&t<2199)ask(t)
 if(t>2197)scope(1-E(t,2286.21,2291.78),()=>solution(t))
}
module.exports={init,draw,bounds}
