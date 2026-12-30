const {c,K,W,E,mix,scope,load,mark,local,trace,say,ink,poly,smooth,pulse,line,box,label,win,green,gold,aqua,lav,red,teal,rgb}=require('./a-pen.cjs')
async function init(){
 await load({s:['\\boldsymbol{s}',aqua],t:['\\boldsymbol{t}',aqua],r:['\\boldsymbol{r}',red],guess:['\\hat{\\boldsymbol{s}}',green]})
}
function block(x,y,col,name,t,a,b,z=1,width=363,size=58,emph=0){
 const u=E(t,a,b)
 if(u<=0)return
 local(x,y,z,()=>{
  const w=width/2
  ink('M'+(-w)+' 60 V-60 H'+w+' V60 H'+(-w),col,4.4+3.5*emph,u)
  label(name,0,0,size,col,E(t,a+.15,b+.15))
 })
}
function noise(x,y,w,t,alpha=1){
 poly(v=>[x+(v-.5)*w,y+Math.sin(v*Math.PI)*(.65*Math.sin(15*v+t*.6)+.3*Math.sin(36*v)+.28*Math.cos(115*v)+.14*Math.sin(391*v))*62],400,red,3.8,alpha)
}
function chain(t){
 // The source is above the encoder, as on the projection. Restore the same layout
 // when he returns to the figure at 56 and 141 seconds.
 const appear=E(t,7.46,8.66),be=E(t,20.58,23.08),de=E(t,24,26.49)
 const x=960,ey=376,cy=675,ex=495,dx=1425
 const channelY=442+233*be
 const early=1-E(t,19.9,21.05)
 scope(appear,()=>{
  c.translate(0,334*(1-E(t,8.51,10.49)))
  block(x,channelY,teal,'Noisy channel',t,12.98,15.17,1,426,58)
  scope(early,()=>noise(x,channelY-180+190*(1-E(t,11.23,14.72)),388+271*E(t,12.06,13.66),t))
  const relay=E(t,9.74,11.07)
  scope(early,()=>{
   for(let j of [0,1]){
    const pos=j?dx:ex
    const col=j?green:aqua
    const u=relay
    poly(v=>[pos+(v-.5)*336,442+65*Math.sin(Math.PI*v)*(Math.sin(17*v)+.5*Math.sin(23*v))],180,col,5)
    trace(j?1194:691,442,j?1241:726,442,W,u,3,12)
   }
  })
 })
 if(t<20)return
 const joint=E(t,22.66,24.08)
 label('Source',ex,106,66,W,be)
 trace(ex,161,ex,301,W,be)
 mark('s',ex-74,224,74,t,21.36,22.54)
 block(ex,ey,aqua,'Encoder',t,21.21,22.61,1,345,63,pulse(t,57,1.7))
 line(ex,ey+61,ex,ey+61+(cy-ey-61)*be,aqua,4,be)
 trace(ex,cy,722,cy,aqua,joint)
 mark('t',ex-70,517,76,t,22.37,23.62)
 scope(de,()=>{
  line(x+217,cy,dx,cy,red,4)
  trace(dx,cy,dx,ey+72,red,de)
  mark('r',dx+68,519,76,t,24.05,25.03)
  block(dx,ey,green,'Decoder',t,24.03,25.55,1,345,63,pulse(t,59.7,2.8))
  trace(dx,ey-68,dx,111,W,E(t,25.22,26.73))
  mark('guess',dx+71,220,76,t,25.91,26.94)
 })
 const explain=E(t,56.4,57.98)
 label('adds redundancy',ex,803,56,aqua,explain)
 label('does inference',dx,803,56,green,E(t,58.59,60.26))
 if(t>133){
  const u=E(t,137.73,140.32)
  label('redundancy',936,106,58,gold,u)
  trace(741,116,626,116,gold,u,4,16)
 }
}
function links(x,y,to,col,t,a,b){
 trace(x,y,x,to,col,smooth(t,a,b),4,17)
}
function full(t){
 const left=672,right=1542,comp=227,enc=529,bottom=755
 const board=E(t,353.55,357.49)

 const listen=win(t,395.43,403,.91)


 scope(1-board,()=>{
  label('Source',left,55,59,W,E(t,301.38,302.71))
  links(left,104,158,W,t,302,303.5)
  links(right,158,67,W,t,305.8,307.39)
  block(left,comp,green,'Compressor',t,302.73,303.88,1,395,59,pulse(t,313.51,2.36))
  block(right,comp,green,'Decompressor',t,305.6,306.59,1,418,57,pulse(t,332,2.3))
  mark('s',left-70,381,66,t,303.23,304.24)
  mark('guess',right+73,372,66,t,305.49,306.03)
  links(left,291,458,W,t,303.25,304.13)
  links(right,462,299,W,t,305.63,306.17)
  block(left,enc,aqua,'Encoder',t,303.44,304.46,1,358,61,pulse(t,325.25,2.92))
  block(right,enc,aqua,'Decoder',t,305.35,306.08,1,358,61)
  line(left,enc+62,left,bottom,W,4,E(t,304.19,304.73))
  trace(left,bottom,884,bottom,W,E(t,304.71,305.14))
  mark('t',left-62,657,67,t,304.52,305.14)
  block(1101,bottom,teal,'Noisy channel',t,304.58,305.48,1,406,55)
  line(1308,bottom,right,bottom,W,4,E(t,305.15,305.64))
  trace(right,bottom,right,601,W,E(t,305.34,305.96))
  mark('r',right+62,659,67,t,305.56,306.15)
  // The lecturer catches the two reversed labels himself at 346.3.
  // Do not let the slide's swapped column sit unexplained for the whole discussion.
  const err=E(t,344.72,345.71)*(1-E(t,350.13,352.18))
  label('Channel coding',243,comp,54,W,err)
  label('Source coding',243,enc,54,W,err)
  for(let y of [comp,enc])ink('M69 '+(y+28)+' Q214 '+y+' 429 '+(y-22),red,5.2,smooth(t,346.22,346.76),err)
  // Equal-length bars stand for the same incoming and restored message. No
  // invented bit counts or fixed compression factor.
  const boxA=win(t,306.36,334.24,1.3)
  scope(boxA,()=>{

   const n=13
   for(let i=0;i<n;i++){
    const col=i%3===1?gold:aqua
    const xx=950+i*26
    const y=146+Math.abs(6-i)*10
    const v=E(t,311.2+i*.098,313.03+i*.098)
    const keep=i%3!==1
    const dest=997+26*(i-Math.floor((i+1)/3))
    box(mix(xx,dest,v),mix(y,371,v),18,53,col,keep?1:1-v,3)
   }
   const q=E(t,321.27,324.21)
   scope(q,()=>{
    for(let i=0;i<13;i++)box(949+26*i,535,18,53,i<9?aqua:lav,i<9?1:E(t,321.37+(i-9)*.51,322.47+(i-9)*.51),3)
   })
  })
 })
 // Reconstruct the diagram in chalk without reintroducing the inverted labels.
 if(t>349){
  say('Source coding',248,comp,55,green,t,353.49,358.25)
  say('Channel coding',248,enc,55,aqua,t,360.21,364.82)
  say('Comp',left,comp,68,green,t,366.39,368.96)
  say('Uncompressor',right,comp,62,green,t,369.59,374.18)
  links(left,88,170,W,t,374.44,375.49)
  links(left,290,460,W,t,375.9,377.42)
  say('Encoder',left,enc,64,aqua,t,377.98,382.16)
  ink('M672 589 V730 H991',W,4,smooth(t,382.83,384.39))
  trace(976,730,1001,730,W,E(t,384.16,384.53),4,16)
  say('NC',1101,730,76,teal,t,384.55,387.19)
  ink('M1193 730 H1542 V608',W,4,smooth(t,387.25,388.72))
  trace(1542,613,1542,592,W,E(t,388.62,388.99),4,15)
  say('Decoder',right,enc,64,aqua,t,389.68,392.44)
  links(right,462,291,W,t,392.64,394.57)
  links(right,170,83,W,t,400.9,402.49)
  scope(listen,()=>{
   const v=E(t,395.9,398.7)
   for(let i=0;i<2;i++)for(let j=0;j<9;j++)box((i?right:left)-122+29*j,59,20,27,i?green:aqua,i?1:v,3)
  })
  ink('M86 279 Q240 280 412 278',green,4.1,smooth(t,407.03,408.28))
  label('Data compression',243,348,46,green,E(t,408.41,409.53))
  const focus=win(t,417.6,431.07,1.4)
  scope(focus,()=>{
   trace(1003,166,709,166,aqua,E(t,418.45,420.91),4,14)
   label('Source',1124,163,52,W,E(t,420.74,422.03))
   label('redundancy',1124,246,52,gold,E(t,425.87,427.69))
  })
 }
}
module.exports={init,chain,full,block}
