'use strict'
// Slide 71 and the chalk reading “Evidence 1”, “Evidence 2” at
// 4035.6–4046.8. The normalisers from the upper board move into the
// numerators for model comparison. Keep both data and background I.
const {c,E,win,mix,scope,math,load,at,row,rule,line,disk,stroke,letters,label,ink,rgb,curve,tip,underline,under,C,G,Y,R,W,L,T,B,O}=require('./chalk.cjs')
const A=require('./d-odds.cjs'),{cond}=require('./d-prior.cjs'),M=require('./window.cjs')
const D=require('./e-decay.cjs'),H=require('./f-contours.cjs'),J=require('./e-mesh.cjs')
const Q=require('./f-fit.cjs'),F=require('./e-labs.cjs')
const xi=['0.64','0.016','0.100','0.050','3.09','2.14','0.200','7.10']
const odd=[519,1401]
async function init(){
 const table={
  'fv.u':[math`1.6637`,Y],
  'fv.ml1':[math`5.6254\times10^{-6}`,Y],
  'fv.ml2':[math`2.5026\times10^{-4}`,O],
  'fv.ev1':[math`5.4555\times10^{-7}`,G],
  'fv.ev2':[math`1.3994\times10^{-5}`,G],
  'fv.ML':[math`\mathrm{ML}`,W],
  'fv.r':[math`25.651`,G],
  'fv.n':[math`26\!:\!1`,G],'fv.prior':[math`P(\log\lambda)`,Y],'fv.den':[math`1`,W],
  'fv.rho':[math`\simeq`,W],
  'fv.log':[math`\log\lambda`,Y],
  'fv.p1':[math`0.037522`,B],'fv.p2':[math`0.96248`,G],
  'fv.f1':[math`4\%`,B],'fv.f2':[math`96\%`,G],
  'fv.Z1':[math`P(\{x\}\mid H_1,I)`,G],'fv.Z2':[math`P(\{x\}\mid H_2,I)`,G],
  'fv.Z':[math`P(\{x\}\mid H_1)`,G],
  'fv.L1':[math`P(\{x\}\mid \lambda,H_1)`,Y],
  'fv.L2':[math`P(\{x\}\mid \lambda_1,\lambda_2,H_2)`,O],
  'fv.mean':[math`\langle P(\{x\}\mid \lambda,H_1)\rangle`,Y],
  'fv.mean2':[math`\langle P(\{x\}\mid \lambda_1,\lambda_2,H_2)\rangle`,O]
 }
 for(let j=0;j<8;j++){
   table['fv.x'+j]=[xi[j],C]
   table['fv.dim'+j]=['x_'+(j+1),C]
 }
 await load(table)
}
// Just the four seconds of the final data set before he turns back to
// the previous question. Preserve the same observed positions at 4209.
function sample(t,brief=false){
 const arrived=brief?4003.03:4208.06
 const start=brief?4004.08:4211.12
 const settle=brief?0:E(t,4217.97,4220.21)
 const fit=brief?0:E(t,4223.96,4225.09)
 const run=brief?1-E(t,4002.98,4004.69):0
 const y=mix(mix(587,764,settle),708,fit)+143*run
 const x=257-23*run,w=1406+40*run,lim=mix(6,16,fit+run)
 const X=v=>x+v*w/lim
 rule(t,x-(brief?0:12),y,x+w+51,y,brief?0:arrived,brief?1:arrived+1.41,W,3.79,1,15)
 const ink=brief?1:E(t,arrived+.52,arrived+1.56)
 for(const [ns,a] of [[[0,1,2,3,4,5,6],1-E(fit+run,.06,.46)],[[0,2,4,6,8,10,12,14,16],E(fit+run,.45,.98)]]){
  if(a<.001)continue
  for(const v of ns){
    if(v>lim)continue
    line(X(v),y-7,X(v),y+8,W,2.96,ink*a)
    label(v,X(v),y+47,38,W,ink*a)
  }
 }
 at('cb.x',x+w+84,y+47,54,t,brief?0:arrived+.79,brief?1:arrived+1.7)
 Q.marks(t,{X,y},H.fourth,start,brief?1.94:3.16)
 return {x,w,y,lim,X,fit,settle}
}
function link(t){
 const fade=1-E(t,4020.25,4022.39)
 if(fade>.001){
   // Isolate the two evidence factors before changing their places.
   c.save()
   c.beginPath();c.rect(0,0,1920,880)
   c.rect(827,345,428,145);c.rect(1438,186,241,80)
   c.clip('evenodd');scope(fade,()=>A.board(3092.65))
   c.restore()
   const u=win(t,4013.18,4021.52,1.24)
   underline(t,646,326,266,4014.31,4015.83,R,3.78,u)
   underline(t,1573,278,223,4015.82,4017.43,R,3.78,u)
 }
 const v=E(t,4021.09,4024.16)
 for(const j of [0,1]){
  const n=j+1
  const x=mix(j?1572:1044,odd[j],v)
  const y=mix(j?224:422,504,v)
  const s=mix(j?33.73:58,62,v)
  const q=cond(t,x,y,s,'set | H',0,1,{index:n,add:j?4023.56:1})
  if(j)A.ellipse(t,x,y,(q.r-q.l)/2+24,34+28*v,0,1,R,3.91)
  else A.frill(t,x,y,(q.r-q.l)/2+25,47+12*v,0,1)
 }
}
function points(t,recede){
 const rich=win(t,4052.61,4075.49,2.18)
 const s=48+7*rich
 const y=mix(79,133,rich)
 const x0=960,d=198
 for(let j=0;j<8;j++){
   const x=x0+d*(j-3.5)
   const a=4023.17+j*.207
   at('fv.x'+j,x,y,s,t,a,a+.86,1-recede)
   const n=4054.23+j*.581
   at('fv.dim'+j,x,55,47,t,n,n+.78,E(rich,.63,.97))
   const focus=win(t,4067.71+j*.42,4073.21,.52)
   underline(t,x,181,120,4067.89+j*.43,4068.44+j*.43,C,3.6,focus)
 }
}
function values(t){
 const q=E(t,4078.91,4082.06)
 const alpha=(1-E(t,4051.71,4053.34))+win(t,4075.22,4080.12,1.31)
 points(t,q)
 scope(alpha,()=>{
  for(let j=0;j<2;j++){
   const n=j+1,x=odd[j]
   at('dm.H'+n,x,193,60,t,4024.53+j*.22,4025.59+j*.22)
   row(t,x,384,52,[['fv.ML',4026.17+j*.33,4026.86+j*.33],
    ['cb.eq',4026.83+j*.33,4027.27+j*.33],['fv.ml'+n,4027.26+j*.33,4028.55+j*.33]],.19)
  }
  row(t,odd[0],283,53,[['el.max',4025.31,4025.79],['cb.eq',4025.71,4026.13],['fv.u',4026.07,4027.37]],.18)
  const names=['ff.l1','cb.eq','ff.1','dh.comma','ff.l2','cb.eq','ff.2']
  row(t,odd[1],283,49,names.map((k,j)=>[k,4025.48+j*.229,4026.03+j*.229,k==='dh.comma'?.012:.147]),.119)
 })
 if(t<4024.16||t>=4079.03)return
 for(let j=0;j<2;j++){
  const index=j+1,x=odd[j]
  const z=win(t,4053.3,4075.17,1.67)
  const y=504-z*117
  const scale=62+6*z
  const p=cond(t,x,y,scale,'set | H',0,1,{index,add:1})
  const fn=j?A.ellipse:A.frill
  fn(t,x,y,(p.r-p.l)*.5+25,(j?62:59)+z*6,0,1,R,3.63)
  const d=j?4029.39:4029.14
  row(t,x,y+223,59+5*z,[['cb.eq',d,d+.59],['fv.ev'+index,d+.48,d+2.23]],.19)
  const a=j?4042.15:4035.36,b=j?4046.12:4039.67
  const x0=x+(j?282:-273)
  const y0=y+117
  letters('Evidence '+index,x0,y0,48,W,t,a,b-.55)
  const anchor=x+(j?213:-211)
  rule(t,x0,y0-34,anchor,y+47,b-.72,b+.13,W,3.41,1,11.74)
  const u=j?win(t,4073.68,4079.83,1):win(t,4047.86,4053.27,.91)+win(t,4061.6,4066.59,1.07)
  underline(t,x+27,y+283,413,j?4074.48:4048.42,j?4077.81:4050.67,G,4.41,u)
 }
}

// Move the two conditional probabilities themselves onto a common
// division line. The coloured frill identifies H1 as the denominator.
function ratio(t){
 if(t<4079.03)return
 const top=219
 const vanish=1-E(t,4079.12,4080.58)
 const sensitivity=win(t,4125.74,4137.16,1.57)
 const focus=win(t,4094.48,4099.16,1.17)+win(t,4111.42,4121.34,1.67)
 const numeric=1-E(sensitivity,.005,.478)
 for(let j=0;j<2;j++){
  const n=j+1,y=top+(j?-1:1)*76
  const u=j?E(t,4079.05,4082.78):E(t,4079.91,4083.34)
  const x0=mix(odd[j],368,u)
  const y0=mix(504,y,u)-4*u*(1-u)*(j?72:4)
  const s=mix(62,58,u)
  const p=cond(t,x0,y0,s,'set | H',0,1,{index:n,add:1})
  const fn=j?A.ellipse:A.frill
  const halo=1-E(t,4081.91,4084.81)
  if(halo>.001)scope(halo,()=>fn(t,x0,y0,(p.r-p.l)*.5+25,(j?62:59)-u*9,0,1,R,3.63))
  under(t,p.at(-2),4094.77,4095.75,R,.67,focus)
  const h=j?E(t,4080.26,4083.61):E(t,4080.74,4084.17)
  const x1=mix(odd[j]+31,971,h),y1=mix(727,y,h)
  at('fv.ev'+n,x1,y1,59,t,-1,0,numeric)
  at('cb.eq',odd[j]-183,727,59,t,-1,0,vanish)
  const x=odd[j]+(j?282:-273)
  letters('Evidence '+n,x,621,48,W,t,0,1,vanish)
  rule(t,x,587,odd[j]+(j?213:-211),551,0,1,W,3.41,vanish,11.74)
 }
 rule(t,114,top,623,top,4081.83,4083.91,W,3.84)
 scope(numeric,()=>{
   at('cb.eq',699,top,57,t,4083.16,4083.89)
   rule(t,769,top,1174,top,4083.85,4084.79,W,3.76)
   row(t,1497,top,55,[['cb.eq',4084.8,4085.43],['fv.r',4085.55,4087.96],['fv.rho',4088.76,4089.52],['fv.n',4089.61,4091.51]],.2)
 })
 if(sensitivity>.001){
   scope(E(sensitivity,.51,1),()=>{
    cond(t,1098,139,53,'L1 , L2 | H',0,1,{index:2,add:1})
    cond(t,1098,297,53,'λ | H',0,1,{index:1,add:1})
   })
 }
 const u=win(t,4084.11,4094.35,1.59)
 const again=E(t,4136.72,4137.95)*(1-E(t,4145.88,4146.9))
 if(u+again>.001){
   const d=t<4110?4084.67:4136.93
   const y=595
   scope(u+again,()=>{
     const eq=E(t,4144.35,4146.37)
     for(const j of [0,1]){
       const b=y+(j?-1:1)*73
       cond(t,441,b,58,'H | set',d+j*.73,d+1.76+j*.73,{index:j+1,add:d+1.4+j*.73,stop:d+1.84+j*.73})
       cond(t,934,b,58,'set | H',0,1,{index:j+1,add:1})
       const prior=cond(t,1429,b,58,'H',d+1.73+j*.34,d+3.03+j*.34,{index:j+1,add:d+2.57+j*.34,stop:d+3.15+j*.34})
       underline(t,prior.mid,b+49,prior.r-prior.l,4143.87+j*.34,4144.89+j*.41,C,3.73,eq)
     }
     at('cb.eq',695,y,58,t,d+.6,d+1.67)
     at('cb.times',1184,y,58,t,d+1.5,d+2.41)
     for(const x of [441,934,1429])rule(t,x-184,y,x+184,y,0,1,W,3.51)
     at('cb.eq',1662,y,46,t,4144.94,4145.54)
     at('fv.den',1737,y,58,t,4145.57,4146.05)
   })
 }
}
function prior(t){
 const u=win(t,4094.22,4136.85,1.81)
 if(u<.001)return
 const x=439,w=1065,y=729,h=192
 const m=win(t,4127.23,4136.38,3.63)
 // Change the support, preserving the area. The numerical odds leave
 // the board while his prior varies; no new answers are attributed to him.
 const lower=x+173-151*m,upper=x+w-192+77*m
 const height=h*(w-365)/(upper-lower)
 scope(u,()=>{
  M.axes(t,[x,y,w+24,h+58],4093.81,4096.84)
  at('fv.prior',x+37,y-h-114,51,t,4096.77,4100.54)
  at('fv.log',x+w+87,y+49,54,t,4102.45,4104.27)
  const ink=E(t,4100.63,4102.47)
  if(ink>.001){
    const area=E(t,4101.08,4104.35)
    c.fillStyle='#1D5D69'
    c.fillRect(lower,y-height,(upper-lower)*area,height-3)
    rule(t,lower,y-2,lower,y-height,4100.59,4101.64,Y,4.6)
    rule(t,lower,y-height,upper,y-height,4101.54,4103.55,Y,4.6)
    rule(t,upper,y-height,upper,y-2,4103.53,4104.41,Y,4.6)
  }
  const span=1-E(t,4125.63,4127.53)
  M.bracket(t,lower,y+31,upper-lower,4105.92,4107.97,C,span,11)
  letters('about 4 orders of magnitude',.5*(lower+upper),825,45,C,t,4107.21,4109.77,span)
 })
}
// Probabilities under equal prior odds. Order remains H2 then H1, with
// H1 deliberately first only for the fourth data set (spoken order).
function bars(t,last=false){
 const a=last?4299.17:4146.87
 if(t<=a)return
 const prop=last?.78287:.96248
 const L0=last?1:2,R0=last?2:1
 const x=283,y=764,w=1354
 const sec=last?1:1.48
 const col1=last?B:G,col2=last?G:B
 const m=E(t,a+1.06,a+1.06+1.94*sec)
 const mid=x+w*prop
 const ymid=last?594:560
 for(let j=0;j<2;j++){
   const q=a+j*1.21*sec
   const n=j?R0:L0
   const x0=535+j*844
   const p=cond(t,x0,ymid-82,54,'H | set',q,q+1.13*sec,{index:n,add:q+.93*sec,stop:q+1.38*sec})
   const m=last?'fv.last':'fv.'
   row(t,x0,ymid+44,55,[['cb.eq',q+.93*sec,q+1.39*sec],[m+'p'+n,q+1.21*sec,q+2.14*sec],
     ['fm.about',q+1.54*sec,q+2.04*sec],[m+'f'+n,q+1.9*sec,q+2.87*sec]],.173)
 }
 if(m>.001){
   line(x,y,x+(mid-x)*m,y,col1,25)
   line(x+w,y,x+w+(mid-x-w)*m,y,col2,25)
   line(mid,y-24,mid,y+24,W,3.86,E(m,.81,1))
 }
}
module.exports={init,link,sample,points,values,ratio,prior,bars}
