const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S

const forms=require('./d-forms.cjs')
function exponent(t){
 const f=E(t,3307.91,3310.13)
 const g=E(t,3310.82,3312.66)
 const k=E(t,3317.13,3321.63)
 const x=438-117*k,y=392
 at('cep',x,y+33,168,t,3292.6,3293.35)
 at('bmin',x+106,y-68,77,t,3293.24,3294.09)
 at('dhalf',x+186,y-68,76,t,3294.07,3295.28,1-f)
 at('qd',x+359-f*79,y-82,78,t,3295.08,3296.69,1-g)
 at('qfun',x+184,y-68,82,t,3312.53,3314.42)
 row(t,x+233,y-68,73,[['bl',3314.28,3314.71],['qx',3314.68,3315.24],['qb',3317.17,3318.94,.05],['qmg',3319.09,3320.65,.04],['bc',3321.17,3321.56,.04],['qs',3321.42,3322.96,.07],['br',3322.94,3323.57,.05]],.08,0)
}
function edited(t){
 const left=layout(617,431,86,['bresp','beq'],.23,1)
 paint(t,left)
 const x=1150
 const r=row(t,x,288,81,['dpi',['qnp',3325.87,3327.46,.17]],.12)
 rule(t,657,431,1736,431,-1,0,W,4.7)
 const q=row(t,x,560,77,['dks','dpip',['qnpp',3327.49,3329.6,.17]],.15)
 return [r,q]
}
function change(t){
 const p=E(t,3290.44,3294.46)
 const h=E(t,3293.87,3298.15)
 const v=E(t,3303.81,3307.92)
 const o=E(t,3323.26,3327.19)
 const m=E(t,3336.62,3340.53)
 const end=1-E(t,3356.84,3359.61)
 scope(end,()=>{
  scope(1-E(t,3322.89,3324.21),()=>frame(mix(1252,546,h),mix(388,382,h),.86,()=>exponent(t),555,388))
  const y=mix(391,152,p)
  letters('metric',1387,y,79,W,t,3290.37,3291.61,1-v)
  at('cask',1553,y,82,t,3291.34,3292.33,1-v)
  scope(win(t,3299.16,3306.31,1.47),()=>frame(1406,505,.622,()=>forms.form(2746.21)))
  letters('Gaussian',508,568,77,C,t,3298.93,3300.91,1-v)
  at('qnp',1395,427,75,t,3317.24,3323.71,1-o)
  letters('Assign',493,177,72,C,t,3324.68,3326.48,1-E(t,3357.84,3359.69))
  scope(E(t,3324.19,3326.59),()=>frame(499,449,.584,()=>edited(t),988,424))
  letters('Update',1390,177,72,G,t,3331.86,3333.34)
  const update=E(t,3332.4,3335.72)
  scope(update,()=>{
    at('qup',1394,675,71)
    frame(1392,412,.616,()=>forms.variance(2673.01),960,294)
    const q=E(t,3338.59,3341.54)
    ring(1694,298,35,Y,3.6,win(t,3338.37,3343.07,1.03),q)
    rule(t,1012,535,1787,285,3342.71,3345.72,R,5.4)
    at('cask',1583,674,76,t,3344.89,3346.73)
  })
 })
}
// Only the qualitative comparison the lecturer makes. Peak alignment
// keeps the tail widths visible. No fitted degrees of freedom or weights.
function graph(t){
 const start=3359.51
 const exit=1-E(t,3382.06,3385.87)
 const shift=E(t,3371.55,3375.03)
 const x=mix(960,519,shift),y=619
 const span=mix(622,426,shift)
 const student=(z)=>Math.pow(1+z*z/3,-2)
 const normal=(z)=>Math.exp(-.5*z*z)
 function path(fn,col,q,alpha=1,w=5.1){
  if(q<=.002||alpha<=.002)return
  const X=476
  c.beginPath()
  for(let i=0;i<=Math.ceil(X*q);i++){
   const p=i/X*2-1
   const h=y-349*fn(p*5.4)
   if(!i)c.moveTo(x+span*p,h);else c.lineTo(x+span*p,h)
  }
  stroke(col,w,alpha)
 }
 scope(exit,()=>{
  rule(t,x-span-41,y,x+span+41,y,3358.43,3359.86,W,3.4)
  const glyph=1-shift
  path(student,O,E(t,start,3362.41))
  path(normal,C,E(t,3362.22,3364.54),glyph)
  at('qt',x+span*.39,229,81,t,3359.56,3360.44)
  letters('distribution',x+span*.39+187,228,57,O,t,3360.21,3362.49,1-shift)
  letters('Gaussian',x-304,229,60,C,t,3362.45,3364.61,glyph)
  const s=win(t,3364.19,3369.13,1.34)
  const z=E(t,3364.38,3366.91)
  if(s){
   // Same x coordinate on the two curves.
   const px=1.79+.86*z
   for(const sign of [-1,1]){
    const sx=x+sign*px*span/5.4
    const a=y-349*student(px),b=y-349*normal(px)
    line(sx,a,sx,b,Y,5.6,s)
    disk(sx,a,6.4,O,s);disk(sx,b,5,C,s)
   }
  }
  letters('heavy tails',x,725,61,Y,t,3364.43,3366.72,1-E(t,3367.81,3369.87))
  letters('Update',x-147,742,63,G,t,3368.69,3370.54,1-shift)
  at('qup',x+102,743,69,t,3369.95,3371.74,1-shift)
  const x1=1410
  rule(t,1031,y,1788,y,3372.81,3374.34,W,3.4)
  if(t>3372.91){
   at('qgaussian',x1,165,77,t,3373.22,3375.83,1-E(t,3381.24,3382.75))
   rule(t,x1,y-417,x1,y+15,3375.11,3376.42,R,3.3)
   at('qmg',x1,y+75,79,t,3375.37,3376.62)
   for(let j=0;j<5;j++){
    const k=.731+j*.268,q=E(t,3374.11+j*.61,3376.11+j*.61)
    if(!q)continue
    c.beginPath()
    for(let i=0;i<=Math.round(q*391);i++){
     const z=i/391*2-1
     const h=y-278*normal(z*5.1/k)/k
     if(i)c.lineTo(x1+369*z,h);else c.moveTo(x1+369*z,h)
    }
    stroke([C,T,G,V,Y][j],4.3)
   }
  }
 })
}
function close(t){
 const move=E(t,3384.11,3387.35)
 const done=1-E(t,3398.51,3400.48)
 scope(done,()=>{
  letters('variational methods',x(986),108,76,C,t,3382.66,3385.45)
  function x(a){return a-26*move}
  letters('hypothesis',408,414,74,W,t,3387.41,3389.05)
  rule(t,622,414,768,414,3389.21,3389.95,C,4.3,1,16)
  letters('algorithm',968,414,75,G,t,3389.34,3391.57)
  rule(t,968,488,968,587,3391.64,3392.34,G,4.2,1,16)
  letters('variational free energy',968,685,82,Y,t,3392.18,3394.77)
 })
 letters('Monte Carlo methods',960,mix(249,434,E(t,3400.41,3402.69)),94,C,t,3399.32,3402.49)
 underline(t,960,527,849,3406.49,3408.59,C,4.6)
}
function draw(t){
 if(t<3359.65)change(t)
 if(t>3357.89&&t<3387.1)graph(t)
 if(t>3381.4)close(t)
}
module.exports={draw}
