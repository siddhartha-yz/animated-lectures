const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S

const {chalk}=S,K=require('./c-tickets.cjs'),A=require('./e-mean.cjs')
async function init(){
 await load({eF:[math`f`,Y],eSto:[math`\frac MN`,G],eQED:[math`\mathrm{Q.E.D.}`,W]})
}
function denominator(t,x=1395,y=206){
 const d=E(t,3531.21,3536.44)
 const p=E(t,3510.67,3515.74)
 const X=mix(969,x-162,p)
 const Y0=mix(134,y,p)
 const pow=layout(X-185,Y0-53,65,'tkN tkH tkPlus tkR',.05,0)
 const tgt=layout(x-269,y+81,61,'eMod hNeg hopen tkN tkH tkPlus tkR hclose',.07,0)
 const s=E(t,3541.84,3545.51), a=E(t,3545.73,3548.93)
 const head=E(t,3528.17,3533.6)
 dot('tkTwo',mix(X-232,x-328,d),mix(Y0+5,y+133,d),103)
 for(let i=0;i<4;i++){
  const w=i<2?s:a,q=slide(pow[i],tgt[i+3],w)
  q.y-=Math.sin(w*Math.PI)*14
  if(t<3534.1)paint(t,[{...q,u:1-E(t,3531.22,3534)}])
  paint(t,[{...tgt[i+3],a:[3541.86,3543.24,3545.97,3546.81][i],b:[3543.17,3545.56,3546.78,3548.94][i]}])
 }
 dot('eTimes',mix(1317,x+164,p),Y0,69,1,-1,0,1-head)
 dot('ePow',mix(1523,x+332,p),Y0,89,1,-1,0,1-head)
 dot('dW',x,y-69,85,t,3534.78,3537.79)
 rule(t,x-412,y,x+408,y,3534.2,3538.52,W,3.9)
 paint(t,[0,1,2,7].map((i,j)=>({...tgt[i],a:[3538.52,3540.64,3541.42,3548.78][j],b:[3540.62,3541.38,3542.29,3550.22][j]})))
}
function board(t){
 const h=E(t,3592.45,3596.24)
 const y=mix(206,161,h)
 if(t<3510.61){
  scope(1-E(t,3509.59,3510.51),()=>A.sum(3509.65))
 }
 const duty=E(t,3519.88,3521.79)
 if(t>=3509.59){
  dot('eError',330,y,81,t,3509.74,3516.11)
  dot('dLe',612,y,84,t,3516.67,3517.86)
  dot('faI',740,y,83,t,3517.8,3519.2)
  underline(t,741,y+77,100,3518.83,3520.51,C,4,win(t,3518.81,3524.31,1))
  dot('hplus',864,y,82,t,3520.68,3521.79)
  scope(E(t,3509.59,3510.51),()=>denominator(t,1395,y))
 }
 const v=E(t,3555.41,3557.91)
 if(v>0){
  const y1=y+217
  ink('M987 '+y1+' q13 27 53 27 h300 q36 0 55 29 q18 -29 53 -29 h300 q38 0 51 -27',Y,4,v)
  letters('vanishes',1074-490*E(t,3569.41,3572.5),y1+97-48*E(t,3571.25,3573.1),59,C,t,3562.61,3564.66,1-h)
  letters('if',1270-490*E(t,3569.41,3572.5),y1+97-48*E(t,3571.25,3573.1),59,W,t,3564.59,3565.06,1-h)
  dot('eDown',1395,y1+106,81,t,3595.61,3599.68)
 }
}
function rearrange(t){
 if(t<=3564.95)return
 const p=E(t,3571.44,3575.45),q=E(t,3579.77,3584.21),r=E(t,3586.74,3588.23),s=E(t,3592.41,3597.49)
 const v=E(t,3598.64,3601.47)
 const a=layout(1579,520,75,'eMod eGt tkN tkH',.122)
 const b=layout(750,645,89,'eRate eGt tkH',.20)
 const g=layout(806,668,85,'dW hNeg eRate eLt dW hNeg tkH',.138)
 const h=layout(663,608,76,'dW hNeg eRate eLt dW hNeg tkH',.138)
 const m=layout(663,697,113,'hRate eLt eC',.56)
 function ratio(z){
  // After division the original two letters stay on screen, with N still violet.
  at('eMod',z.x,z.y-.582*z.s,z.s)
  at('tkN',z.x,z.y+.65*z.s,z.s)
  line(z.x-z.s*.618,z.y,z.x+z.s*.618,z.y,W,z.s*.042)
 }
 if(t<3575.45){
  const t0=[3565.04,3566.42,3567.23,3568.84],t1=[3566.41,3567.22,3568.83,3571.19]
  const d1=slide(a[0],b[0],p),d2=slide(a[2],b[0],p)
  d1.y-=.582*b[0].s*p;d2.y+=.65*b[0].s*p+Math.sin(Math.PI*p)*88
  const state=[d1,slide(a[1],b[1],p),d2,slide(a[3],b[2],p)]
  paint(t,state.map((f,i)=>({...f,a:t0[i],b:t1[i],u:1})))
  rule(t,d1.x-d1.s*.618,d1.y+.582*b[0].s*p,d1.x+d1.s*.618,d1.y+.582*b[0].s*p,3573.41,3575.25,W,d1.s*.042)
 }
 if(t>=3575.45){
  let items=g.map((u,i)=>slide(u,h[i],s))
  items[3]=slide(items[3],m[1],v)
  const f=1-E(t,3598.81,3601.18)
  const entries=[0,1,4,5].map((i,j)=>({...items[i],a:[3583.78,3584.68,3587.97,3588.76][j],b:[3584.67,3585.13,3588.73,3589.41][j],u:f}))
  let a0=slide(b[0],items[2],q),a1=slide(b[1],items[3],q),a2=slide(b[2],items[6],q)
  scope(1,()=>{
   scope(f,()=>{ratio(a0);paint(t,[a2])})
   paint(t,entries)
   paint(t,[{...a1,u:1-E(t,3582.38,3583.61)},{...a1,k:'eLt',u:r}])
   paint(t,[{...m[0],a:3599.82,b:3601.63},{...m[2],a:3604.76,b:3606.37}])
   const dl=layout(m[0].x,m[0].y-166,63,'dW hNeg eRate',.11)
   const dr=layout(m[2].x+54,m[0].y-166,63,'dW hNeg tkH',.11)
   paint(t,dl.concat(dr).map((u,i)=>({...u,a:[3610.79,3611.51,3612.12,3617.21,3617.94,3618.56][i],b:[3611.5,3612.11,3614.43,3617.93,3618.55,3620.46][i]})))
  })
 }
 dot('eQED',1537,724,77,t,3623.06,3626.02)
 underline(t,1537,788,295,3625.92,3627.42,Y,4)
}
function proof(t){
 const p=E(t,3628.63,3632.69)
 if(t<3633)scope(1-p,()=>{board(t);rearrange(t)})
 if(t>3628.6){
  scope(p,()=>{
   K.bag(t,958,436,.944,{flip:i=>E(t,3631.91+i*.27,3633.6+i*.27),back:()=>row(t,0,0,96,'Hmat Hn',.093)})
   letters('source coding',343,328,71,C,t,3632.74,3634.83)
   dot('tkH',343,480,97,t,3633.43,3635.34)
   letters('channel coding',1558,328,71,G,t,3635.61,3637.07)
   row(t,1558,480,85,chalk('dW hNeg tkH',3636.29,3638.19))
  })
 }
}
module.exports={init,proof}
