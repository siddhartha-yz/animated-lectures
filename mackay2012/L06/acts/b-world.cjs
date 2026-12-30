'use strict'
const S=require('./chalk.cjs')
const {load,math,dot,at,rule,letters,curve,ink,scope,c,line,box,mix,row,layout,E,win,Y,C,R,W,G,V,O,P,B,T}=S
async function init(){
 const dict={
   L:['L',G],eq:'=',HX:['H(X)',V],p1:['p_1',Y],half:math`\tfrac12`,
   le:math`\le`,lt:'<',gt:'>',plus:'+',times:math`\times`,
   n1:['1',Y],n0:['0',C],n2:['2',Y],n01:['0.1',V],n32:['32',O],N:['N',C],
   len:[math`\ell_i^*`,G],ld:[math`\ell(\mathbf{x})`,G],log:math`\log_2`,invP:[math`\frac1{p_i}`,Y],
   invX:[math`\frac1{P(\mathbf{x})}`,Y],X:[math`\mathbf{x}`,C],x1:['x_1',C],x2:['x_2',C],x3:['x_3',C],
   dots:math`\ldots`,xN:['x_N',C], xt:['x_t',Y],prev:['x_{t-1}',C],lp:'P(',rt:')',mid:math`\mid`,
   qm:['?',Y],f15:[math`\tfrac15`,Y],f25:[math`\tfrac25`,Y],
   zero:'0',one:'1',prA:['p_a',C],prB:['p_b',Y],u:['u',G],
   small:['0.01',C],large:['0.99',Y],n99:['0.99',C],r01:['0.01',Y],range:math`\mathord{\sim}(0,1)`,
   n10:[math`10\,000\,000`,C],ab0:['a',C],ab1:['b',Y],approx:math`\approx`,h2:[math`H_2(0.01)`,V],
   xx:['x',W],ac:['ac',G],ab:['ab',Y],aab:['aab',Y],cent:[math`1\%`,C],
   m:['m',C],m32:[math`2^{32}`,O],neq:math`\ne`,least:math`\frac{1}{2^{32}}`,
   level00:['00',C],level01:['01',B],level10:['10',G],level11:['11',Y],
 }
 for(let [i,n] of [...'abcd'].entries())dict[n]=[n,[C,Y,G,V][i]]
 await load(dict)
}
// Projected a,b,c and binary intervals (PDF pp 9 & 19). Vertical distance
// is probability. The fine divider on the right belongs to the next bit.
function boundary(t,x,y,w,h,a,b,col,u=1){
 const z=E(t,a,b)
 if(z<=0||u<=0)return
 scope(u,()=>{
  box(x,y,w,h,col,.17*z)
  const d='M'+x+' '+(y+h)+' v-'+h+' h'+w+' v'+h+' h-'+w
  ink(d,col,3.8,z)
 })
}
function partitions(t,x,y,s,source,a,appearance=1,second=true){
 const w=s*.26
 const alphabet=source?['a','b','c']:['n0','n1']
 const probs=source?[.435,.435,.13]:[.5,.5]
 const cols=[C,Y,G]
 const right=x+w
 let sum=0
 for(let i=0;i<alphabet.length;i++){
  const lo=a+i*.48,h=s*probs[i],ty=y+s*sum
  boundary(t,x,ty,w,h,lo,lo+.78,cols[i],appearance)
  dot(alphabet[i],x+w*.5,ty+h/2,Math.min(h*.59,w*.62),t,lo+.23,lo+1.01,appearance)
  if(second&&i===0&&!source){
   for(let j=0;j<2;j++){
    const yy=ty+h*.5*j,tm=lo+1.05+.4*j
    boundary(t,right,yy,w*.68,h*.5,tm,tm+.63,j?B:C,appearance)
    dot(j?'level01':'level00',right+w*.34,yy+h*.25,w*.415,t,tm+.28,tm+.96,appearance)
    if(j)for(let k=0;k<2;k++){
     boundary(t,right+w*.68,yy+h*.25*k,w*.39,h*.25,tm+.82+k*.31,tm+1.42+k*.31,k?G:P,appearance)
     dot(k?'n1':'n0',right+w*.875,yy+h*(k*.25+.125),w*.33,t,tm+1+k*.31,tm+1.57+k*.31,appearance)
    }
   }
  }
  sum+=probs[i]
 }
 const left=x-33
 for(let j=0;j<2;j++){
   const z=y+j*s
   dot(j?'one':'zero',left-48,z,61,t,a-.72+j*.39,a+.09+j*.44,appearance)
   rule(t,left-13,z,x,z,a-.56+j*.41,a+.06+j*.39,W,3.4,appearance)
 }
}
function pin(t,x,y,a,b,col=R,u=1,dir=1){
 const v=E(t,a,b)
 if(v<=0)return
 scope(u*v,()=>{
  c.translate(-77*dir*(1-v),-75*(1-v))
  const tx=x-dir*169,ty=y-84
  line(tx,ty,x,y,W,3.6)
  rule(t,tx,ty,tx+dir*41,ty+20,-1,0,col,9)
  S.disk(tx,ty,15,col)
 })
}
module.exports={...S,init,boundary,partitions,pin}
