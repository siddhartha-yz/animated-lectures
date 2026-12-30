// The same locations in the 25 by 25 matrix survive each of the three
// destructive tests. Erased locations are the measured @ signs printed
// at 2282.80, 2358.43 and 2441.10, reflected across the main diagonal.
const {c,W,C,T,Y,G,V,R,B,E,scope,win,pulse,mix,ramp,clamp,rgb,along,fly,ink,slant,mark,row,letters,
  load,M,local,disk,ring,box}=require('./ink.cjs')
const {mem,col,pixels,pt,dot,diff,silver}=require('./pixels.cjs')
const {keys,w,erased,fraction}=require('./d-live.cjs')
const {equation}=require('./b-hebb.cjs')
const {clause}=require('./script.cjs')
const tone=h=>h>0?'#5CEDB2':h<0?'#FF706D':silver
const key=v=>'dmValue'+(v+6),sig=v=>'dmSigned'+(v+6)
async function init(){
 const pack={dmW:['W',Y],dm01:['w_{12}',Y],dm12:['w_{23}',Y]}
 for(let h=-6;h<=6;h++){
  pack[key(h)]=[String(h),tone(h)]
  pack[sig(h)]=[(h>0?'+':'')+h,tone(h)]
 }
 await load(pack)
}
const mat=(i,j)=>[(j-12)*36.45,(i-12)*30.71]
function matrix(t,x,y,scale,a,b,d=-1,dAt=0,n=3,nAt=0,nDone=0,focus=()=>0,opt={}){
 const {dim=0}=opt
 if(t<=a)return
 local(x,y,scale,()=>{
  for(let h of [-1,1]){
   ink('M '+(h*443)+' -398 h '+(h*22)+' v 796 h '+(-h*22),W,4.02,E(t,a,b))
  }
  c.translate(-960,-445)
  for(let i=0;i<25;i++)for(let j=0;j<25;j++){
    const delay=(i*.67+j*.33)/24
    const begin=mix(a,b,.799*delay),end=begin+.201*(b-a)
    if(t<begin)continue
    const [xx,yy]=mat(i,j),u=xx+960,v=yy+445
    const p=E(t,begin,end)
    if(i===j){disk(u,v,3.53*p,silver);continue}
    const stage=erased[25*i+j]
    const cut=stage&&stage<=d?(stage===d?E(t,dAt,dAt+.828):1):0
    const du=nDone-nAt
    const slide=!du||n<=3?1:E(t,nAt+delay*.592*du,nAt+(.408+delay*.592)*du)
    const value=w(i,j,n,0),previous=n<=3?value:w(i,j,n-1,0)
    const val=slide<.5?previous:value
    const hot=focus(i,j,val,stage)
    const alpha=mix(1,1-dim,1-hot)
    const size=24.2*(1+hot*.094)
    if(hot>.001){
      box(u-17.73,v-14.72,35.46,29.44,Y,.24*hot,2)
      along(u-12,v+13,u+12,v+13,1,Y,2.56,hot)
    }
    const turn=Math.abs(slide*2-1)
    const q=size*turn*(1-cut)
    if(q>.92)mark(key(val),u,v+(slide<.5?-slide:1-slide)*19*Math.sign(value-previous),q,t,begin,end,alpha)
    if(cut>0)mark(key(0),u,v,size*cut,t,begin,end,alpha)
  }
 })
}
function damage(t){
 if(t>=2254.8)scope(1-E(t,2260.65,2262.97),()=>equation(962,473,210,.829))
 const h=E(t,2262.44,2265.58),z=E(t,2290.62,2293.52)
 const stay=1-E(t,2288.64,2290.86)
 const x=mix(455,122,z),y=mix(530-357*h,153,z)
 const s=mix(62,38,z)
 letters('corrupt',x,y,s,T,t,2254.23,2256.27)
 letters('weights',x,y+68-19*z,s,T,t,2256.29,2258.92)
 const perm=[1,3,-1,-3],cue=[2267.78,2268.62,2269.37,2270.55]
 const lit=perm.map((v,i)=>win(t,cue[i],cue[i]+.915,.21))
 const dim=Math.max(...lit)
 const alert=win(t,2272.37,2277.39,1.29)
 const pick=(i,j,v,d)=>Math.max(lit[perm.indexOf(v)]||0,d===1?alert:0)
 const scale=mix(.963,.61,z)
 scope(stay,()=>matrix(t,mix(1384,1529,z),mix(439,311,z),scale,2255.47,2261.52,1,2275.94,3,0,0,pick,{dim:.637*Math.max(dim,alert)}))
 scope(stay,()=>{
   for(let j=0;j<4;j++){
     const xx=139+208*j,yy=426
     mark(sig(perm[j]),xx,yy,73+6*lit[j],t,cue[j],cue[j]+.694)
     const a=2272.36+j*.357
     const b=E(t,a,a+1.43),drop=1-E(t,2283.73,2285.41)

     fly([[xx,488],[xx,534],[453+(xx-450)*.56,581],[453+(xx-450)*.166,617]],b,tone(perm[j]),4.19,14,drop)
   }
   mark(key(0),453,687,83,t,2275.99,2277.08,1-E(t,2283.73,2285.41))
 })
 if(t<2294.8)fraction(t,mix(455,124,z),mix(672,366,z),mix(72,36,z),1,2285.67,2290.29)
}
function panel(t,n,d,a,b,u,v,x=1558,y=371,scale=.646){
 if(t<a||t>v)return
 const k=win(t,a,v,Math.min(.71,(v-a)/6))
 scope(k,()=>{
  const hot=win(t,b-1.37,b+.67,.39)
  matrix(t,x,y,scale,a-1,a-.01,d,b,n,0,0,(i,j,w,z)=>z===d?hot:0,{dim:.57*hot})
  fraction(t,x,y+328,53,d,u,u+1.68)
 })
}
function m(t){
 if(t<2590.35||t>2662.72)return

 const in0=E(t,2592.38,2594.01),out=1-E(t,2659.81,2660.31)
 const alpha=in0*out
 const small=E(t,2597.14,2599.72)
 const x=468,y=411-92*small,s=65-6*small
 const matrixX=1375
 const frac=win(t,2608.16,2623.99,1.12),frac2=win(t,2624.04,2635.47,.97)
 const first=frac>frac2
 const which=first?0:1
 const alive=Math.max(frac,frac2)
 const pick=(i,j,v)=>((i===which&&j===which+1)||(j===which&&i===which+1))?alive:0
 const plus=win(t,2599.68,2602.48,1.1)+win(t,2641.08,2642.98,.68)
 const less=win(t,2602.43,2604.49,.71)+win(t,2642.78,2644.76,.78)
 const both=(i,j,v)=>Math.max(pick(i,j,v),v>w(i,j,3,0)?plus:less)
 scope(alpha,()=>{
  const active=Math.max(plus,less,alive)
  const bye=E(t,2656.97,2659.01)
  matrix(t,matrixX+186*bye,438,.977-.385*bye,2596.68,2599.65,0,0,4,2599.86,2604.26,both,{dim:.437*active})
  scope(1-bye,()=>{
  pixels(mem[3],x,y,s,V,{p:ramp(t,2592.92,2595.29),focus:(i,h,b)=>rgb(h,Y,i===which||i===which+1?alive:0),
    visit:(i,u,v,b,h)=>{if(!b&&(i===which||i===which+1)&&alive>.01)dot(u,v,s,h,1+alive*.645)}})
  mark(keys[3],x,y+236,74,t,2594.58,2596.18)
  const symbols=[[1,2599.97],[-1,2602.41]]
  const early=1-E(t,2607.13,2609.17)
  for(let [n,a] of symbols)mark(sig(n),x-n*129,718,71,t,a,a+1.06,early)

  if(t>=2608.17&&t<2635.74){
   const a=first?2609.21:2627.12
   const link=first?E(t,2613.92,2616.83):E(t,2629.05,2631.43)
   for(let i=which;i<=which+1;i++){
     const [px,py]=pt(i,x,y,s)
     mark('hbIdx'+i,px,99,47,t,a+(i-which)*.266,a+.838+(i-which)*.266,alive)
     along(px-21,py-38,px+21,py-38,link,first?(i===0?G:R):G,5.7,alive)
   }
   const q=first?[[ 'dm01',2608.61,2610.63],['hbEq',2610.71,2611.02],[sig(1),2611.07,2612.44],
      ['dmAr',2616.77,2617.52],[key(0),2617.57,2618.43]] :
      [['dm12',2624.14,2625.47],['hbEq',2625.29,2625.81],[sig(3),2625.76,2626.29],['dmAr',2626.17,2626.7],[key(4),2626.67,2627.41]]
   scope(alive,()=>row(t,x,737,75,q,.196))
   if(!first)mark(sig(1),584,646,53,t,2631.76,2633.13,alive)
  }
  const more=E(t,2635.5,2637.64)
  scope(more,()=>equation(962,x,733,.788))
  })
 })
}
function x(t){
 if(t<2938.22||t>=2963)return
 const p=1-E(t,2959.45,2960.25)
 const pos=i=>i<4?160+i*204:469
 scope(p,()=>{
  for(let i=0;i<5;i++){
    const arc=E(t,2940.47,2942.58),leave=E(t,2957.63,2959.56)
    const x=i<4?mix(1297,pos(i),arc):pos(i),y=i<4?mix(173+i*190,172,arc):472,s=i<4?30-15.5*Math.sin(Math.PI*arc):45
    const a=[2941.48,2942.17,2942.95,2943.68,2944.49][i]
    const p0=win(t,a,a+.72,.224)
    pixels(mem[i],x,y,s+2.82*p0,col[i],{p:i===4?ramp(t,a,a+1.58):1,alpha:1-leave})
    mark(keys[i],x,y+(i<4?132:175),53,t,i<4?Math.max(a+.17,2942.39):a+.17,i<4?Math.max(a+.66,2943.08):a+1.58,1-leave)
  }
  const values=[-4,-2,0,2,4],times=[2951.21,2951.76,2952.36,2952.82,2953.38]
  const lit=times.map(a=>win(t,a,a+.71,.204))
  const alter=E(t,2953.88,2955.87)
  const late=E(t,2957.93,2959.36)
  matrix(t,1380+181*late,436,.989-.387*late,2946.87,2950.22,0,0,5,2953.93,2956.33,
   (i,j,v)=>lit[values.indexOf(v)]||0,{dim:.629*Math.max(...lit)})
  scope(1-alter,()=>{
    for(let i=0;i<5;i++)mark(key(values[i]),149+i*159,777,63,t,times[i],times[i]+.461)
  })
  mark(sig(1),334,777,62,t,2954.31,2955.01,1-late)
  mark(sig(-1),604,777,62,t,2955.06,2955.72,1-late)
 })
}
module.exports={init,matrix,damage,panel,m,x,key,sig}
