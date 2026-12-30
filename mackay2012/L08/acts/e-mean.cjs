const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S

const K=require('./c-tickets.cjs'), A=require('./d-average.cjs'),F=require('./d-event.cjs'),M=require('./e-rows.cjs')
const {chalk}=S
async function init(){
 await load({eAvg:[math`\left\langle P_{\mathrm{II}}(\mathbf H)\right\rangle_{\mathbf H}`,V],
 eRate:[math`\frac{M}{N}`,G],eMod:[math`M`,G],eC:[math`C`,Y],eGt:'>',eLt:'<',eOne:'1',eTimes:math`\times`,
 eN2:[math`\mathbf n\in T`,C],eN3:[math`\mathbf n\in\mathrm{bag}`,C],
 eError:[math`\langle P(\mathrm{error})\rangle_{\mathbf H}`,V],eDown:[math`\longrightarrow 0`,C]})
}
function weight(t,x,y,u=0){
 const v=E(t,3462.91,3465.18)
 scope(1-v,()=>{
  F.sumN(t,x-98,y,83,3398.18,3399.39,3399.34,3402.06)
  F.prob(t,x+79,y,74,3402.24,3405.26)
  underline(t,x,y+136,351,3459.35,3461.84,C,4)
 })
 dot('dW',x,y,85,t,3464.13,3465.64)
}
function factor(t,x,y,s){
 let g=layout(x,y,s,'hopen tkT hNeg dW hclose',.098)
 paint(t,g.map((v,i)=>({...v,a:[3446.4,3446.83,3450.59,3451.18,3451.56][i],b:[3446.87,3449.14,3451.23,3451.77,3452.09][i]})))
 return g
}
function power(t,x,y,s=1){
 local(x,y,s,()=>{
  dot('tkTwo',-232,5,103,t,3472.08,3473.28)
  row(t,-185,-53,65,[['tkN',3473.17,3474.76],['tkH',3474.79,3477.63],['tkPlus',3479.51,3480.17],['tkR',3480.17,3482.08]],.05,0)
 })
}
function sum(t){
 const u=E(t,3389.79,3392.7), j=E(t,3421.47,3424.14), k=E(t,3440.63,3442.03), f=E(t,3454.43,3456.98)
 const tall=E(t,3466.87,3469.74),below=E(t,3488.41,3491.57)
 const y=mix(261,200,tall),y2=mix(611,134,below)
 if(t<3421.47)dot('ePow',mix(960,1406,u),mix(415,646,u),mix(130,97,u))
 if(t>=3421.47)dot('ePow',mix(1406,1395,j)+76*k+31*f,mix(646,571,j)-k*(571-y),97-8*k,1,-1,0,1-E(t,3488.13,3489.45))
 if(t<3390.45)return
 const tx=win(t,3390.44,3490.65,1.6)
 scope(1-E(t,3488.13,3489.45),()=>{
  const left=E(t,3440.56,3442.66)
  dot('eAvg',mix(229,318,left),y,70,t,3390.7,3397.44)
  dot('dLe',mix(446,535,left),y,72,t,3397.41,3398.19)
  weight(t,658+67*left-8*f,y)
  scope((1-E(t,3444.96,3446.66)),()=>{
    const x=942+113*left
    dot('dSigY',x,y,88,t,3405.69,3407.43)
    dot('gIN',x,y+89,44,t,3407.45,3411.43)
    dot('gNE',x,y+146,43,t,3411.79,3416.46)
   })
  if(t>3416.83&&t<3442.06){
    const vanish=E(t,3440.65,3441.45)
    scope(1-vanish,()=>{
     const clock=2984.63+clamp((t-3417.08)/4.29)*10.84
     frame(1448-68*vanish,y+25*vanish,.865*(1-.78*vanish),()=>{
       A.atom(clock,0,1037,y,true);A.test(clock,y,true)
     },1372,y)
     underline(t,1446,398,792,3420.66,3421.95,Y,4)
     A.notation(t,585,602,68,3432.37,3436.59)
     underline(t,424,671,63,3435.31,3436.39,T,4)
     underline(t,1238,230+134,215,3428.71,3430.58,G,4,win(t,3428.6,3432.31,1))
    })
  }
  if(t>3445.62){
   const g=factor(t,1132+1*f,y,85)
   underline(t,1096,y+99,310,3457.38,3458.91,G,4,win(t,3457.36,3460.19,.83))
   if(t>3470.01){
    const a=g[2],b=g[3]
    rule(t,a.l-6,y+24,b.r+5,y-32,3470.18,3471.62,R,4)
   }
  }
  dot('eTimes',853,y,70,t,3465.64,3466.45)
  underline(t,1068,299,144,3467.23,3469.48,G,4,win(t,3467.2,3471.7,1.36))
 })
 // Keep the correction term in the exponent, including during the transfer into the denominator.
 if(t>=3471.75){
  const x=mix(740,873,below)
  scope(1-E(t,3488.13,3489.45),()=>{
   dot('dLe',413,y2,76,t,3471.59,3472.17)
  })
  dot('eAvg',432,134,75,t,3490.35,3492.67,1-E(t,3507.02,3509.24))
  dot('dLe',649,134,75,t,3490.88,3492.31,1-E(t,3507.02,3509.24))
  power(t,x+96, y2,1)
  dot('eTimes',mix(1185,1317,below),y2,69,t,3484.76,3485.95)
  const drop=E(t,3484.97,3487.61)
  dot('ePow',mix(1502,mix(1391,1523,below),drop),mix(200,y2,drop),89,1,-1,0,E(t,3484.97,3486.04))
 }
 if(t>3490.58&&t<3510.39){
   scope(win(t,3490.68,3510.36,2.01),()=>{
    A.matrixRows(t,406,545,.96,3491.56)
    K.bag(t,1438,567,.764,{pile:3498.89,step:.38,a:3498.08,b:3500.77,flip:i=>E(t,3502+i*.24,3503.75+i*.24),back:()=>row(1,0,0,99,'Hmat Hn',.092)})
    rule(t,827,545,1065,545,3498.86,3502.24,V,5,1,20)
    dot('faII',946,458,73,t,3501.6,3502.63)
   })
 }
}
module.exports={init,sum,power}
