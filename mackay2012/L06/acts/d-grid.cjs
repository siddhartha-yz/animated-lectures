'use strict'
const S=require('./d-kit.cjs')
const {E,mix,win,scope,letters,hand,dot,row,rule,under,underline,layout,paint,slide,at,trio,wrap,box,line,W,Y,R,T,G,C,B,V,O}=S
// Store denominators of unit fractions; zero denotes a zero entry.
// The conditional table is obtained from the same object by row division.
const D=[[8,16,32,32],[16,8,32,32],[16,16,16,16],[4,0,0,0]]
const rows=D.map(v=>1/v.reduce((p,q)=>p+(q?1/q:0),0))
const cols=D.map((_,j)=>1/D.reduce((p,q)=>p+(q[j]?1/q[j]:0),0))
const jTime=[[2592.89,2594.35,2595.62,2597.34],[2600.24,2601.82,2603.23,2604.99],
 [2607.98,2609.21,2610.19,2611.16],[2612.54,2614.03,2614.95,2615.86]]
const cTime=[[2864.39,2865.28,2866.26,2867.12],[2870.21,2871.20,2872.04,2872.85],
 [2877.34,2878.56,2879.53,2880.77],[2883.85,2884.61,2885.36,2886.03]]
const top=226,h=119,bot=top+h*4,ym=j=>top+h*(j+.5)
function grid(t,x,d,cond=false,opts={}){
 const {marginals=!cond,colHint=0,rowHint=0,name=true,values=true}=opts
 const l=x-2*d,r=x+2*d,xc=i=>x+(i-1.5)*d
 const left=l-65,outer=l-141,margin=r+99
 const rowTime=cond?2849.23:2585.11,colTime=cond?2853.06:2581.12
 if(name)dot(cond?'dcond':'dxy',l-65,79,62,t,cond?2846.36:2571.25,cond?2848.67:2573.74)
 const atX=cond?2852.43:2578.29,atY=cond?2848.55:2579.42
 dot('cx',x,76,78,t,atX,atX+1.02)
 dot('cy',outer,(top+bot)*.5,79,t,atY,atY+1.04)
 for(let j=0;j<4;j++){
  const b=colTime+j*(cond?.79:.67)
  const a=rowTime+j*.73
  dot('dx'+(j+1),xc(j),168,58,t,b,b+.66)
  dot('dy'+(j+1),left,ym(j),58,t,a,a+.66)
 }
 const q=cond?2855.92:2587.84
 rule(t,l,top-98,l,bot+14,q,q+.75,W,3.4)
 rule(t,l-121,top,r+9,top,q+.64,q+1.27,W,3.4)
 rule(t,r,top-95,r,bot+16,q+1.32,q+1.95,W,3.4)
 rule(t,l-123,bot,r+10,bot,cond?2886.83:2590.02,cond?2887.70:2590.54,W,3.4)
 if(!values)return
 const all=win(t,2708.20,2717.03,1.14)
 for(let j=0;j<4;j++){
  const y=ym(j)
  for(let i=0;i<4;i++){
   const X=xc(i)
   const a=(cond?cTime:jTime)[j][i]
   const n=D[j][i]/(cond?rows[j]:1)
   const s=n<2?59:42
   const step=E(t,2710.43+(j*4+i)*.178,2710.87+(j*4+i)*.178)
   if(all>0)box(X-d*.5+5,y-h*.5+5,d-10,h-10,G,.17*step*all,5)
   dot('d'+(cond?'c':'j')+'f'+n,X,y,s,t,a,a+(cond?.81:Math.min(1.1,n===0?.67:1.07)))
  }
 }
 if(all>0)wrap(t,x,(top+bot)/2,4*d+6,bot-top+4,2708.26,2710.24,G,all)
 if(!marginals)return
 const transient=1-E(t,2662.19,2666.58)
 scope(transient,()=>hand('marginal',margin+20,81,.78,t,2620.61,2623.66,Y,5.87))
 dot('dpy',margin,166,61,t,2624.11,2626.74)
 dot('dpx',l-72,789,61,t,2637.67,2639.32)
 for(let j=0;j<4;j++){
   const y=ym(j),a=[2631.16,2632.02,2632.95,2633.81][j]
   const b=[2639.49,2640.61,2642.06,2645.14][j]
   // The short stroke traverses a whole row, and terminates underneath
   // the new entry in its outside margin. Columns run top to bottom.
   if(t<2664){
    const p=E(t,a-.93,a+.31),q=E(t,a-.41,a+.51)
    if(p>0)line(mix(l+4,margin-34,q),y+50,mix(l+4,margin+34,p),y+50,Y,4,(1-E(t,2636.78,2638.14))*.94)
    const k=E(t,b-.93,b+.39),m=E(t,b-.55,b+.54)
    if(k>0){
      const xx=xc(j)+d*.41
      line(xx,mix(top+8,740,m),xx,mix(top+8,835,k),C,3.76,(1-E(t,2647.35,2649.52))*.94)
    }
   }
   dot('dyf'+rows[j],margin,y,43,t,a,a+.84)
   dot('dxf'+cols[j],xc(j),789,43,t,b,b+.94)
 }
 if(rowHint>0)wrap(t,margin,(bot+top)*.5,132,4*h+16,-1,0,Y,rowHint,3.9)
 if(colHint>0)wrap(t,x,789,4*d+6,142,-1,0,C,colHint,3.9)
}
function example(t){
 const group=E(t,2565.30,2571.1)
 const go=E(t,2662.13,2669.29)
 const x=mix(1045,506,go),d=mix(162,132,go),l=x-2*d
 const mx=l-65
 const h0=1-E(t,2655.86,2658.67)
 const hx=mix(960,325,group),hy=mix(307,183,group)
 const n=mix(88,67,group)
 if(h0>0)scope(h0,()=>{
  letters('joint',hx-n*2.04,hy,n,T,t,2554.0,2556.53)
  letters('ensemble',hx+n*1.16,hy,n,T,t,2556.52,2560.12)
  underline(t,hx,hy+n*.84,n*5.91,2562.1,2563.61,T)
 })
 const k=E(t,2658.04,2662.88)
 dot('dxy',mix(325,mx,E(t,2662.39,2666.76)),mix(447,79,k),mix(106,62,k),t,2571.29,2573.72)
 if(t>2576.54&&t<2581.6){
  scope(win(t,2576.84,2581.42,.85),()=>trio(t,684,90,399,199))
 }
 if(t>2577.9)grid(t,x,d,false,{
   name:false,
   colHint:win(t,2650.27,2655.36,.92)+win(t,2671.57,2676.17,.84)+win(t,2687.53,2695.74,.88),
   rowHint:win(t,2676.19,2681.35,.76)+win(t,2695.72,2701.92,.7)
 })
}
module.exports={grid,example,D,cols,rows,top,bot,h,ym,cTime}
