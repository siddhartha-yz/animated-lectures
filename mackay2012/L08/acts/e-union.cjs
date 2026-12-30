const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S

const R0=require('./e-rate.cjs'),D=require('./d-graph.cjs'),K=require('./c-tickets.cjs'),F=require('./d-event.cjs')
const {chalk}=S
async function init(){
 let d={uNum:[math`\#`,Y],uFour:'4',uFive:'5',uEvs:math`P(A_1\cup A_2\cup A_3)`,uNumAll:math`\geq 1`,
 uKK:[math`K`,T],uEq:[math`N=K+M`,W],uTrue:math`\mathbf 1`,u4:['4',Y],u5:['5',Y]}
 for(let i=1;i<=5;i++){
  d['uV'+i]=[math`\tilde{\mathbf n}_{`+i+'}',O]
  d['uProb'+i]=[math`P(A_{`+i+'})',[C,G,V,Y,R][i-1]]
  d['uA'+i]=['A_{'+i+'}',[C,G,V,Y,R][i-1]]
 }
 await load(d)
}
function recall(t){
 if(t<3668.42)scope(1-E(t,3665.69,3667.54),()=>R0.proof(3645))
 const s=E(t,3667.58,3668.91),k=E(t,3681.59,3685.27)
 if(t>3666.24&&t<3668.92){
  const x=E(t,3666.3,3668.4)
  dot('dLe',mix(303,690,x),mix(666,586,x),mix(124,75,x),t,3666.34,3667.5,1-s)
 }
 if(t>3666.94)scope(s*(1-k),()=>{
  D.bound(2784.75)
  rule(t,1057,350,1104,464,3670.91,3672.42,Y,4,win(t,3670.91,3679.71,.94),19)
  underline(t,691,661,81,3672.11,3673.16,Y,5)
  underline(t,1452,787,738,3674.29,3676.88,Y,5)
 })
}
function numerator(t,x,y,sz,sec){
 local(x,y,sz,()=>{
  F.countText(t,-94,0,62,sec,Y)
  dot('dGe',105,0,64,t,sec+2.44,sec+3.02)
  dot('dW',183,0,64,t,sec+2.98,sec+3.43)
 })
}
function steps(t){
 // Count 0 through 5. The horizontal level is the event, the oblique line counts every collision.
 const a=E(t,3682.32,3686.19),to=E(t,3714.04,3717.95)
 const ox=196,oy=699,dx=143,dy=89
 scope(a,()=>{
  rule(t,151,oy,1005,oy,3682.44,3683.74,B,3.4,1,16)
  rule(t,ox,oy+25,ox,171,3683.55,3684.77,B,3.4,1,16)
  for(let i=0;i<=5;i++){
   let x=ox+dx*i,b=3684.47+i*.45
   rule(t,x,oy-10,x,oy+10,b,b+.45,B,3)
   dot(['h0','dW','dTwo','dTr','uFour','uFive'][i],x,751,55,t,b+.2,b+.73)
   if(i)rule(t,ox-9,oy-dy*i,ox+9,oy-dy*i,3693.02,3693.85,B,3.4)
  }
  dot('dW',145,oy-dy,55,t,3693.36,3694.29)
  F.countText(t,740,829,54,3687.03,Y)
  const path='M196 699 Q305 699 339 610 H955'
  ink(path,W,4.8,E(t,3693.26,3699.47))
  for(let i=0;i<=5;i++){
   const x=ox+dx*i,b=3694.74+i*1.12
   const z=E(t,b,b+.41)
   disk(x,i?oy-dy:oy,10.2*z,W)
   if(i>0){
    const u=win(t,3707.42+(i-1)*.63,3713.99,1.17)
    rule(t,x,oy-32,x,oy-dy+22,3707.38+(i-1)*.63,3708.1+(i-1)*.63,C,3.5,u,14)
   }
  }
  numerator(t,642,111,1,3696.66)
  rule(t,ox,oy,ox+5.36*dx,oy-5.36*dy,3732.45,3735.96,Y,5)
  for(let i=1;i<=5;i++){
    const b=[0,3765.63,3767.68,3768.39,3769.13,3769.8][i]
    const u=E(t,b,b+.67),x=ox+i*dx
    if(t<b)continue
    disk(x,oy-i*dy,11*u,Y)
    if(i>1){
      rule(t,x,oy-i*dy+24,x,oy-dy-17,b+.34,b+1.15,Y,3.7,u,14)
      disk(x,oy-dy,12*u,W)
    }
  }
  underline(t,645,155,493,3779.31,3781.58,C,4.3,win(t,3779.31,3786,1.41))
 })
}
function rival(t,i,x,y,flip,s=.473){
 K.ticket(t,x,y,s,0,flip,i,{outline:flip<.5?O:V,front:()=>dot('uV'+(i+1),0,0,91),back:()=>dot('Hz',0,0,101)})
}
function collision(t){
 const intro=E(t,3683.98,3686.21),extract=E(t,3717.31,3719.86),turn=E(t,3689.77,3692.57)
 const roll=E(t,3712.74,3716.81),open=E(t,3727.51,3730.65)
 const next=E(t,3747.24,3750.83),together=E(t,3779.36,3783.65)
 if(t<3721.41){
  scope(intro*(1-E(t,3716.56,3718.42)),()=>{
    K.bag(t,1455,530,.80,{skip:12,focus:3701.6})
    K.ticket(t,mix(1420,1455,E(t,3688.41,3690.11)),mix(432,260,E(t,3688.41,3690.11)),mix(.27,.62,E(t,3688.41,3690.11)),0,turn*(1-roll),2,{outline:Y,front:()=>dot('cwTilde',0,0,98,t,3688.36,3689.55),back:()=>row(1,0,0,93,'Hmat cwTilde heq Hz',.11)})
  })
 }
 if(t<3718.97)scope(1-E(t,3716.38,3717.45),()=>K.ticket(t,1455,129,.62,0,turn*(1-roll),1,{outline:C,draw:intro,front:()=>dot('Hn',0,0,108,t,3685.11,3687.2),back:()=>row(1,0,0,93,'Hmat Hn heq Hz',.11)}))
 if(t<3717.28)return
 if(t>3727.35&&t<3749.88)scope(win(t,3727.52,3749.86,2.09),()=>{
  D.compact(t,1191,131,81,3727.47,3731.86)
  dot('dIndY',1345,131,78,t,3729.92,3730.94)
  F.walls(t,1401,1816,79,184,3730.38,3731.84,Y)
  dot('gCl',1605,131,53,t,3730.32,3733.54)
  underline(t,1605,217,362,3738.71,3740.24,O,4,win(t,3738.71,3746.21,1.74))
  dot('ePow',1710,504,73,t,3744.88,3747.12)
 })
 for(let i=0;i<5;i++){
   const a=[3717.24,3722.16,3725.28,3769.13,3769.8][i],u=E(t,a,a+(i<3?1.6:.6))
   if(u<=0)continue
   const b=[3765.61,3767.58,3768.32,3769.13,3769.82][i],s=E(t,b,b+.81)
   const xx=mix(1420,1343,u)+35*next
   const yy=mix(i===0?339:167+i*133+44,167+i*133,u)+151*open*(1-next)
   const x=mix(xx,1444+i*3,together),y=mix(yy,346+23*i,together)
   const tilt=Math.sin(Math.PI*u)*(i===0?1:.31)
   scope(u,()=>{
    if(i<3&&t<3764.43){
     const mark=win(t,i===0?3718.42:i===1?3723.35:3726.38,3729.18,.63)
     const repeat=i<2?win(t,3747.89+2.31*i,3750.37+2.31*i,.53):0
     underline(t,x,y+55,375,-1,0,Y,4,Math.max(mark,repeat))
    }
    rival(t,i,x,y-67*tilt,s,.478+.064*tilt)
    dot('gPlus',x-248,y,73,t,a,a+.76,(1-together)*(i?1:0))
    dot('gW',x+243,y,73,t,b+.38,b+.82,1-together)
   })
 }
 scope(together,()=>{
   letters('error',1496,608,72,W,t,3780.34,3782.53)
   dot('dW',1371,608,74,t,3780.04,3780.78)
 })
}
function union(t){
 const written=E(t,3801.44,3804.78)
 if(t>=3801.36)letters('union bound',960,109,91,Y,t,3801.41,3804.77)
 const pairs=[[806,416],[1114,416],[960,528]],cols=[C,G,V]
 const prod=E(t,3815.71,3823.72),over=E(t,3827.62,3830.75)
 for(let i=0;i<3;i++){
  const a=3807.26+i*1.12,r=214,u=E(t,a,a+1.88)
  const [X,Y0]=pairs[i],x=mix(X,407+553*i,prod*(1-over)),y=mix(Y0,463,prod*(1-over))
  if(u<.001)continue
  disk(x,y,r,cols[i],.157*E(t,3810.73,3812.68))
  ring(x,y,r,cols[i],5,1,u)
  const k=1-prod*(1-over)
  dot('uA'+(i+1),x+(i===0?-91:i===1?91:0)*k,y+(i===2?87:-45)*k,82,t,a+.62,a+1.91)
 }
 if(t>3811.66){
  const a=layout(960,833,69,'uEvs dLe uProb1 hplus uProb2 hplus uProb3',.19)
  const l=[3811.86,3825.28,3815.89,3823.39,3818.69,3824.13,3820.79],e=[3815.42,3826.91,3818.44,3823.98,3820.66,3824.96,3823.23]
  paint(t,a.map((v,i)=>({...v,a:l[i],b:e[i]})))
  if(t>3829)rule(t,437,514,944,448,3829.38,3830.91,W,3.4,win(t,3829.38,3834.64,1.46),17)
  underline(t,957,171,497,3839.66,3841.37,Y,4)
 }
}
function sources(t){
 const x=E(t,3867.14,3870.26)
 K.bag(t,mix(960,499,x),432,.92,{focus:3866.35})
 scope(1-x,()=>{
  letters('data compression',325,372,62,C,t,3854.83,3856.87)
  letters('noisy-channel coding',1559,372,56,G,t,3856.87,3859.53)
  dot('tkH',325,516,94,t,3856.04,3857.72)
  row(t,1547,516,75,chalk('dW hNeg tkH',3858.13,3860.18))
 })
 scope(x,()=>{
  K.ticket(t,1328,313,.978,0,0,3,{light:win(t,3890.4,3899,2.22)})
  const a=row(t,1328,504,80,[['tkN',3872.3,3873.13],['pQ',3873.12,3873.64],['uKK',3874.17,3875.03,1.02],['pQ',3875.15,3875.63]])
  scope(E(t,3876.46,3878.31),()=>{
    box(1221,424,460,152,'#000000')
    dot('heq',1291,505,76,t,3879.07,3879.72)
    row(t,1514,505,80,chalk('hKo hplus hMo',3879.28,3881.56))
  })
  rule(t,1060,182,1060,243,3891.26,3893.01,O,4,win(t,3891.25,3899.18,1.11),14)
  rule(t,1021,182,1021,243,3895.97,3897.71,T,4,win(t,3895.94,3899.18,.86),14)
 })
}
function draw(t){
 if(t<=3685.91)recall(t)
 if(t>3682.16&&t<3797.5)scope(1-E(t,3793.14,3795.63),()=>{steps(t);collision(t)})
 if(t>=3793.46&&t<3797.92)scope(win(t,3793.46,3796.88,.72),()=>dot('dLe',mix(1024,748,E(t,3794.47,3796.26)),mix(434,640,E(t,3794.47,3796.26)),mix(136,59,E(t,3794.47,3796.26))))
 if(t>3794.31&&t<3804.03)scope(win(t,3795.38,3803.86,1.26),()=>frame(960,526,.784,()=>D.bound(2798)))
 if(t>3801.34&&t<3848.57)scope(1-E(t,3844.48,3848.55),()=>union(t))
 if(t>3846.05)scope(E(t,3846.11,3849.35),()=>sources(t))
}
module.exports={init,draw}
