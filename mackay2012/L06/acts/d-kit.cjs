'use strict'
const S=require('./c-kit.cjs'),{G,C,Y,O,T,B,V,W,R,math,E,mix,win,box,ink,rule,scope,line,layout,paint,slide,dot}=S
async function init(){
 await S.init()
 const dict={
  dX:['X',C],dY:['Y',Y],dxy:['P(x,y)',G],dyx:[math`P(y\mid x)`,O],dcond:[math`P(x\mid y)`,B],
  dpx:['P(x)',C],dpy:['P(y)',Y],dHX:['H(X)',C],dHY:['H(Y)',Y],dHXY:['H(X,Y)',G],
  dHYX:[math`H(Y\mid X)`,O],dHXYc:[math`H(X\mid Y)`,B],dxyl:[math`H(X\mid y)`,B],
  dI:[math`I(X;Y)`,V],d74:[math`\frac74`,C],d27:[math`\frac{27}8`,G],
  d2:['2',Y],d11:[math`\frac{11}8`,B],d13:[math`\frac{13}8`,O],
  dSum:[math`\sum_{(x,y)}`,W],dInv:[math`\frac1{P(x,y)}`,G],dAvg:[math`\sum_y`,Y],dmin:'-',
  dbits:math`\mathrm{bits}`,dless:math`\le`,d9:[math`90\%`,G],
  dcmp:[math`\frac74`,W],d2b:'2',d1to6:[math`1\text{–}6`,Y],d8to10:[math`8,\ 9,\ 10`,Y],
 }
 for(let j=1;j<=4;j++){
  dict['dx'+j]=[String(j),C];dict['dy'+j]=[String(j),Y]
  dict['drow'+j]=[math`H(X\mid y=`+j+')',B]
 }
 for(let [id,col] of Object.entries({j:W,x:C,y:Y,c:W})){
  for(let n of [0,1,2,4,8,16,32]){
   if(id==='x'&&![2,4,8].includes(n)||id==='y'&&n!==4||id==='j'&&[1,2].includes(n)||id==='c'&&n>8)continue
   dict['d'+id+'f'+n]=[n>1?math`\frac{1}{`+n+'}':String(n),col]
  }
 }
 await S.load(dict)
}
function interp(t,src,dst,u){
 return paint(t,src.map((p,i)=>slide(p,dst[i],u)))
}
// An x-conditioned transition is a pair of outgoing branches, not just
// the correct edge. Only the two "ninety per cent" lines single one out.
function channel(t,cx,cy,s,last=false){
 const t0=last?3223.34:2486.56
 const v=last?0:E(t,2496.08,2499.95)
 for(let j=0;j<2;j++){
  const x=cx+s*(j?342:-342),a=t0+j*1.06
  const col=j?Y:C
  const u=last?(j?0:win(t,3234.83,3239.68,.8)+win(t,3256.45,3260.98,.95)):
    win(t,2492.68+1.12*j,2494.92+1.13*j,.58)+win(t,2500.5+1.98*j,2503.11+2.68*j,.88)
  dot(j?'cy':'cx',x+(j?145:-145)*s,cy,(97+9*u)*s,t,last?a+.31:2492.43+1.13*j,last?a+1.54:2493.62+1.14*j)
  if(!last)S.letters(j?'output':'input',x,cy+287*s,62*s,col,t,2492.31+1.11*j,2493.68+1.24*j,1-v)
  rule(t,x+(j?1:-1)*69*s,cy-196*s,x+(j?1:-1)*69*s,cy+196*s,-1,0,col,4.8*s,u)
 }
 for(let k=0;k<2;k++){
  const q=k?1:-1,y=cy+q*153*s
  const l=cx-342*s,r=cx+342*s
  const u=last?win(t,3240.25+3.42*k,3243.77+2.92*k,.72):win(t,2500.44,2506.21,.84)*(k===0)
  const a=t0+k*.52
  for(let j=0;j<2;j++)dot(k?'n1':'n0',j?r:l,y,s*(106+13*u),t,a+j*1.06,a+1.03+j*1.06)
  const b=t0+.94+k*.52
  rule(t,l+67*s,y,r-61*s,y,b,b+1.19,G,(5+4*u)*s,1,24*s)
  const cross=last?b+1.15:b+1.57
  rule(t,l+63*s,y-38*q*s,r-61*s,cy-115*q*s,cross,cross+1.44,R,(4.44+(last?0:3*u))*s,1,22*s)
  const intro=last?3226.08:2496.56
  const nine=last?E(t,3241.05+k*3.12,3241.74+k*3.12):0
  dot('nf',cx,y+q*76*s,s*78,t,intro+k*.49,intro+1.51+k*.50,1-nine)
  if(last)dot('d9',cx,y+q*76*s,s*81,t,3241.49+k*3.12,3242.47+k*3.12)
  dot('fl',cx,cy+q*96*s,s*76,t,intro+1.07+k*.23,intro+1.89+k*.63)
 }
}
module.exports={...S,init,channel,interp}
