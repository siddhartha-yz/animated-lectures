// Chalk on the right-hand board, slides pp.45–47.
// The exponent follows his chalk, including his explicit caveat about the sign.
const {c,W,C,T,Y,G,V,R,B,K,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,box,disk,along,fly,
       curve,ring,line,local,letters,ink,hand,slant,M,beam,stroke,layout,paint,move,pulse}=require('./ink.cjs')
const {mem,col,pixels,pt,dot,diff,silver}=require('./pixels.cjs')
const {clause}=require('./script.cjs')
const {weight}=require('./b-weights.cjs')
const run=require('./c-projection.cjs')[23].slice(3)
const {extend}=require('./extend.cjs')
async function init(){
 await load({
  ebEq:M`\equiv`,ebP:[M`P(x)`,R],ebe:['e',W],ebSum:M`\sum_{ij}`,ebZ:['Z',W],ebQ:['Q',G],
  ebF:[M`\tilde F`,V],ebSo:M`\therefore`,ebExists:M`\exists`
 })
}
function head(t){
 const v=1-E(t,3511.76,3516.21)
 scope(v,()=>{
   letters('HN',175,187,82,C,t,3439.62,3441.43)
   mark('ebEq',302,187,75,t,3441.53,3442.36)
   letters('VFE',485,187,80,V,t,3442.53,3444.72)
   hand('min',671,187,.74,t,3445.12,3446.64,W,5.52)
   hand('appro',855,183,.724,t,3446.84,3448.68,W,5.57)
   ink('M 950 176 q 5 -6 11 3 l 20 30 m -30 0 l 31 -36',W,4.24,E(t,3448.61,3448.96))
   hand('to',1054,185,.76,t,3449.12,3449.88,W)
   slant(879,239,212,t,3471.28,3471.92,G)
   mark('ebQ',879,316,74,t,3472.14,3473.71)
   for(let [i,x]of [815,925].entries())ink('M '+x+' 270 l '+(i?-6:6)+' 14 M '+(x+11)+' 270 l '+(i?-6:6)+' 14',G,3.91,E(t,3473.7+i*.224,3473.95+i*.224))
 })
}
function probability(t){
 // The denominator is added last to match the chalk rather than the spoken order.
 const u=E(t,3517.23,3524.22)
 const x=1210-912*u,y=191
 const hi=win(t,3478.44,3486.45,1.45)+win(t,3494.65,3498.93,.97)
 const high=win(t,3503.27,3513.1,1.22)+win(t,3538.38,3542.38,.832)
 const trace=win(t,3555.42,3558.6,.72)
 mark('ebP',x,y,81+5*hi,t,3452.36,3454.87)
 mark('hbEq',x+143,y,74,t,3455.28,3456.15)
 mark('ebe',x+268,y-5,84,t,3456.38,3457.28)
 mark('ebSum',x+353,108,52,t,3457.95,3460.35)
 row(t,x+535,95,55,[['hbX',3460.49,3461.46],['hbW',3461.47,3463.18],['hbJ',3463.11,3464.49]],.11)
 along(x+219,229,x+325,229,E(t,3464.49,3465.1),W,4.03)
 mark('ebZ',x+267,287,81,t,3465.17,3466.31)
 const peak=hi+high+trace
 if(peak>0)along(x-91,262,x+84,262,peak,R,4.26,peak)
 const z=E(t,3477.24,3479.82)
 const wiggle='M '+x+' 269 q 15 7 0 15 t 0 15 t 0 15 t 0 15 t 0 15 t 0 15 t 0 15 t 0 15 t 0 15 t 0 15'
 ink(wiggle,W,4.22,z)
 const start=x-119,end=x+503
 const yy=491
 letters('Boltzmann machine',x+191,yy,61,Y,t,3485.72,3492.61)
 ink('M '+(x-43)+' 429 H '+start+' Q '+(start-6)+' 429 '+start+' 541 L '+end+' 542 V 427 H '+(x+63),silver,4.03,E(t,3492.57,3494.11))
 if(t>=3505.61&&t<3515.07){
   const p=1-E(t,3512.12,3515.05)
   for(let i=0;i<6;i++){
    const a=3507.01+.482*i
    pixels(mem[i],454+206*i,713,24,col[i],{p:ramp(t,a,a+1.79),alpha:p})
   }
 }
}
function learn(t){
 if(t<3529.24)return
 const first=win(t,3542.76,3546.83,.817)+win(t,3559.73,3562.86,.56)
 const curve=win(t,3557.81,3560.21,.67)
 const end=win(t,3550.49,3553.99,.914)+win(t,3561.63,3565.13,.535)
 hand('learning algorithm',1221,430,.596,t,3529.32,3533.6,W,6.13)
 hand('for the',1593,428,.598,t,3533.59,3535.42,W,6.13)
 letters('BM',1788,429,58,Y,t,3535.5,3537.26)
 slant(1230,497,509,t,3558,3559.22,W,curve)
 along(1217,603,1389,603,E(t,3543.94,3545.49),rgb(W,G,first),4.22+first*2.37,1,24)
 letters('Hebb rule!',1612,602,69,rgb(W,Y,end),t,3546.78,3550.34)
}
function machine(t){
 if(t<3439.57||t>=3571.66)return
 scope(1-E(t,3568.98,3571.65),()=>{
  c.translate(0,207-137*E(t,3472.47,3478.65)+69*E(t,3517.23,3524.22))
  head(t);probability(t);learn(t)
 })
}
function board(t){
 letters('Hopfield net dynamics',1337,159,66,C,t,3603.28,3613.22)
 letters('minimize',1269,338,63,W,t,3615.42,3618.23)
 mark('ebF',1518,317,86,t,3618.89,3620.22)
 mark('ebSo',1082,521,87,t,3620.71,3622.7)
 mark('ebExists',1239,521,81,t,3623.12,3624.28)
 letters('fixed points',1511,521,63,G,t,3624.36,3628.51)
 letters('& dynamics',1423,719,65,W,t,3628.97,3632.51)
 fly([[1646,724],[1722,718],[1671,641],[1669,574]],E(t,3632.78,3634.14),G,4.31,18)
}
// Normalise only the drawing coordinates. Vertical intervals are measured in
// the energy from p.44 at the actual binary states in the 1659.80 s run.
// The tie on visit #6 therefore produces no downward jump.
const energy=q=>q.reduce((a,h,i)=>a+q.reduce((v,z,j)=>v-weight(i,j)*(h===z?1:-1),0)/2,0)
const bits=[...run[0]],journey=[{state:bits.join(''),e:energy(bits),visit:0}]
for(let i=1;i<run.length;i++){
 for(let j=0;j<25;j++){
  if(bits[j]===run[i][j])continue
  bits[j]=run[i][j]
  const e=energy(bits)
  if(e>journey.at(-1).e)throw Error('increase')
  journey.push({state:bits.join(''),e,visit:(i-1)*25+j+1})
 }
}
journey.push({...journey.at(-1),visit:75})
const xs=[154,266,388,480,576,716,863,1056,1177,1393,1746]
const when=[3580.56,3581.94,3582.96,3584.14,3585.22,3586.36,3587.53,3588.79,3589.85,3591.52,3593.79]
function descent(t){
 if(t<3574.1)return
 const split=E(t,3596.36,3602.94)
 const x=111*split,y=210*split,z=1-.61*split
 const pos=i=>[xs[i],323+358*(journey[0].e-journey[i].e)/(journey[0].e-journey.at(-1).e)]
 const cursor=mix(960,473,split)
 letters('Lyapunov function',cursor,102+43*split,68-8*split,V,t,3575.18,3577.51)
 local(x,y,z,()=>{
  scope(1,()=>{
    c.setLineDash([16,12])
    along(106,758,1805,758,E(t,3587.11,3590.32),silver,3.76/z)
  })
  if(t<3577.26)return
  let index=0,h=0,v=0
  for(let i=0;i<journey.length-1;i++){
    if(t<when[i])break
    const [x0,y0]=pos(i),[x1,y1]=pos(i+1)
    const r=ramp(t,when[i],when[i+1])
    h=E(r,.01,.679);v=E(r,.677,1)
    along(x0,y0,x1,y0,h,V,5.33/z)
    along(x1,y0,x1,y1,v,V,5.33/z)
    index=i
  }
  const i=index,a=journey[i].state,b=journey[i+1].state
  const [x0,y0]=pos(i),[x1,y1]=pos(i+1)
  const xx=mix(x0,x1,h),yy=mix(y0,y1,v)
  const up=E(t,3577.28,3579.71)
  pixels(a,Math.min(1746,xx+97),yy-107-49*split,28+16*split,rgb(G,Y,E(i+v,0,9)),{target:b,blend:v,p:up})
 })
}
function wander(t){
 if(t<3640.43)return
 const path='M 198 629 C 267 319 637 690 691 292 C 716 112 493 203 390 311 C 263 473 384 552 478 530 '+
   'C 648 497 704 742 405 722 Q 108 692 203 421 C 267 279 545 212 643 422 C 736 589 831 446 782 329 '+
   'C 718 168 196 198 319 510 Q 387 681 556 595 Q 774 467 545 299 Q 268 179 277 460 '+
   'C 286 720 701 687 701 442 C 701 177 277 177 277 460'
 const p=E(t,3642.71,3649.1)
 ink(path,T,4.62,p)
}
function draw(t){
 if(t<3567.26)return
 const end=1-E(t,3652.74,3655.99)
 scope(end,()=>{
  scope(1-E(t,3638.49,3642.88),()=>{
    descent(t)
    mark('ebF',994,420,147,t,3569.09,3571.07,1-E(t,3577.29,3579.91))
  })
  board(t)
  scope(1-E(t,3650.86,3652.92),()=>wander(t))
 })
}
module.exports={init,machine,draw}
