'use strict'
const S=require('./d-kit.cjs'),{ym}=require('./d-grid.cjs')
const {E,mix,win,scope,letters,hand,dot,row,rule,under,underline,layout,paint,slide,at,wrap,box,line,ink,curve,tip,W,Y,R,T,G,C,B,V,O,c}=S
function mark(q,t,a,b,col,u=1){
 const p=E(t,a,b)
 if(u<=0||p<.001)return
 curve(q,col,3.7,u,p)
 if(p>.027)tip(q,col,14,u,p)
}
function draw(t){
 const fade=1-E(t,3079.37,3082.56)
 if(fade>0)scope(fade,()=>{
  const brace=1-E(t,3070.41,3074.88)
  if(brace>0){
   ink('M932 226 C992 226 940 453 1006 461 C940 465 992 700 932 700',G,4.3,E(t,2978.62,2981.27),brace)
   for(let j=0;j<4;j++){
    const m=3009.08+j*.59
    dot('dyf4',114,ym(j),40,t,m,m+.89,brace)
   }
   dot('dpy',115,144,54,t,3008.6,3009.68,brace)
  }
  const X=1412
  letters('conditional entropy',X,236,66,T,t,2989.06,2996.72)
  dot('dHXYc',X,367,88,t,2983.22,2987.78)
  const a=1-E(t,3025.72,3030.76)
  mark([[1118,224],[953,69],[508,66],[396,221]],t,2998.18,3000.69,T,a)
  mark([[1722,231],[1799,275],[1698,324],[1615,339]],t,3004.17,3006.13,T,a)
  const p=row(t,1416,545,75,[['eq',3007.02,3007.62],['dAvg',3007.44,3009.9],['dpy',3009.97,3012.15],['dxyl',3012.26,3016.24]],.18)
  const small=win(t,3016.28,3020.66,.86)
  const big=win(t,3020.43,3026.34,1.06)
  for(let k of [2,3]){
   underline(t,p[k].r-46,609,58,3016.81+.62*(k-2),3017.91+.64*(k-2),Y,5.0,small)
  }
  underline(t,1516,430,82,3020.83,3022.21,Y,5.0,big)
  const v=row(t,1410,747,68,[['eq',3028.4,3029.07],['d11',3029.09,3032.41],['dbits',3031.87,3033.49]],.19)
  row(t,1417,103,58,[['dHYX',3040.62,3046.91],['eq',3047.13,3047.85],['d13',3048.12,3050.06],['dbits',3050.09,3052.63]],.21)
  if(t>3065.28){
    underline(t,v[1].x,841,101,3065.85,3067.92,B,4.6,1-E(t,3072.64,3073.95))
    underline(t,670,205,92,3069.17,3071.17,C,4.6,1-E(t,3072.64,3073.95))
  }
 })
 if(t>=3078.03){
   const u=E(t,3087.41,3091.98)
   row(t,mix(942,1247,u),mix(443,94,u),mix(127,73,u),[
    ['dHXYc',3078.47,3082.56],['dless',3082.56,3083.75],['dHX',3083.69,3086.93]],.26)
 }
}
module.exports={draw}
