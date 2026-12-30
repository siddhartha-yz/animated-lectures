// From the last successful recall to the three questions on p.43.
// The 25 vertices occupy the same slots as the bits in the recalled D.
const {c,W,C,T,Y,G,V,R,B,K,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,box,disk,along,fly,
       curve,ring,line,local,letters,ink,hand,slant,M,beam,stroke,layout,paint,move,pulse}=require('./ink.cjs')
const {mem,col,pixels,pt,dot,diff,silver}=require('./pixels.cjs')
const {measured,sweep}=require('./e-recall.cjs')
const {equation}=require('./b-hebb.cjs')
const a0=[3297.13,3297.36,3297.59]
function recall(t){
 const q=measured[18],z=E(t,3308.43,3311.31)
 const hi=k=>q.f.includes(k)?E(t,a0[q.f.indexOf(k)],a0[q.f.indexOf(k)]+.813):0
 if(t>=3297.11){
  pixels(mem[0],485,438,48.71,C,{target:q.initial,blend:hi,alpha:1-E(t,3307.02,3309.06),
    focus:(i,h)=>rgb(h,R,hi(i))})
 }
 const walk=E(t,3298.36,3300.27)
 along(689,438,1211,438,walk,W,5.05,1-E(t,3306.95,3308.44),25)
 const xs=mix(1423,414,z),ys=mix(438,387,z)
 if(t<3303.71)scope(E(t,3299.91,3300.41),()=>sweep(t,q,xs,ys,48.71,3300.18,3303.71))
 else pixels(mem[0],xs,ys,48.71,C,{alpha:1-E(t,3319.65,3321.34)})
 if(t>3310.92){
   const p=E(t,3311.15,3313.47)
   const m=1-E(t,3318.23,3320)
   fly([[316,216],[96,48],[693,37],[493,216]],p,G,4.79,19,m)
   letters('fixed point',414,655,62,G,t,3312.83,3314.29,m)
 }
}
function six(t){
 const exit=1-E(t,3324.97,3325.74)
 const a=3321.36,b=3322.36
 for(let j=0;j<6;j++){
   const d=j<3?a+j*.358:b+.181*(j-3)
   const x=172+j%3*233,y=j<3?248:515
   pixels(mem[j],x,y,32,col[j],{p:ramp(t,d,d+.938),alpha:exit})
 }
 scope(1-E(t,3324.91,3325.8),()=>{
  row(t,418,79,57,[['hN',3321.14,3321.59],['hbEq',3321.36,3321.92],
   ['dmN3',3321.63,3322.09],['dmAr',3322.13,3322.79],['dmN6',3322.65,3323.21]],.185)
 })
 if(t<3325.83)row(t,411,756,57,[['hbI',3323.16,3323.82],['hbEq',3323.46,3324.09],['r25',3323.91,3324.62]],.19)
}
function graph(t){
 const more=E(t,3326.67,3329.63),rise=E(t,3331.71,3334.12)
 const r=276-31*rise,y=381-48*rise
 const theta=i=>(i/25-.25)*2*Math.PI
 const pt=i=>[405+r*Math.cos(theta(i)),y+r*Math.sin(theta(i))]
 for(let i=0;i<25;i++)for(let j=i+1;j<25;j++){
   const a=(i*.33+j*.67)*.026
   const [x,y]=pt(i),[u,v]=pt(j),z=E(more,a,a+.34)
   along(x,y,u,v,z,'#41879E',1.08,1)
 }
 for(let i=0;i<25;i++){
   const [x,v]=pt(i)
   const p=E(t,3325.82+i*.047,3326.63+i*.047)
   if(p>0){disk(x,v,p*12.46,K);ring(x,v,p*12.98,C,4.49)}
 }
 scope(1-E(t,3331.61,3332.41),()=>row(t,411,756,57,['hbI','hbEq','r25'],.19))
 const q=923.11+37.48*E(t,3332.49,3335.95)
 equation(q,408,742,.849)
}
function questions(t){
 const q=E(t,3349.29,3351.13)
 const first=1-E(t,3354.49,3357.24)
 const last=1-E(t,3348.37,3350.43)
 const x=1326-366*E(t,3350.61,3353.24)
 letters('Why does Hopfield net',x,172+136*q,55,G,t,3313.68,3315.13,first)
 letters('have stable states at all?',x,252+136*q,55,W,t,3315.1,3317.04,first)
 letters('What is the capacity',x,408,55,V,t,3317.43,3319.02,last)
 letters('of the Hopfield net?',x,484,55,W,t,3318.88,3320.87,last)
 letters('What else can we do with them?',x,702,51,T,t,3340.72,3343.94,last)
}
function draw(t){
 if(t<3296.81||t>3357.29)return
 if(t<3321.72)recall(t)
 if(t>=3313.43)questions(t)
 if(t>3320.34&&t<3326.64)six(t)
 if(t>=3325.83)scope(1-E(t,3350.93,3353.32),()=>graph(t))
}
module.exports={draw}
