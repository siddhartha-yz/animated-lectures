'use strict'
// The response is calculated FROM the individual tanhs in view, not
// animated independently of them. Fits describe the shape on screen.
// No numerical weight annotations or random seed are inferred.
const A=require('./d-network.cjs')
const samples=require('./d-observed.cjs')
const draws=require('./d-sigma.cjs')
const {c,mix,E,win,scope,local,rule,arrowPath,line,stroke,box,ring,disk,rect,shape,ink,at,dot,layout,row,letters,load,math,underline,under,clamp,enter,W,C,R,Y,G,L,O,B,V,P,T}=require('./ink.cjs')
const sky='#53B2FF'
const blues=[sky,'#448BFF','#6ADFFF']
const rainbow=[R,Y,G,O,'#89F3C2','#DE9BFF','#FFE089','#FF90E2','#46EBD7','#F88C6A']
const H=weights=>(weights.length-1)/3
function hidden(i,w,x){
 const n=H(w)
 return Math.tanh(w[i]*x+w[i+n])
}
function f(w,x,s=1){
 const n=H(w)
 let sum=w[3*n]
 for(let i=0;i<n;i++)sum+=w[i+2*n]*Math.tanh(w[i]*x+w[i+n]*s)
 return sum
}
async function init(){
 await A.init()
 await load({'df.-5':'-5','df.5':'5'})
}
function plot(opt={}){
 const {left=190,right=1126,top=84,bottom=796,height=10}=opt
 const x0=(left+right)*.5,y0=(top+bottom)*.5
 const dx=(right-left)/12,dy=(bottom-top)/(2*height)
 const x=a=>x0+a*dx,y=b=>y0-b*dy
 function grid(t,a=2813.87,names=true){
  const coldX=win(t,2947.17,2954.09,.74)
  const coldY=win(t,2954.03,2958.37,.72)
  const stop=a+1.91
  rule(t,left,top,left,bottom,a,a+.96,W,3.19)
  rule(t,left,bottom,right,bottom,a+.67,stop,W,3.16)
  rule(t,left,y0,right,y0,a+.91,stop+.36,'#C2D5E2',2.57)
  rule(t,x0,bottom,x0,top,a+1.32,stop+.69,'#C2D5E2',2.54)
  if(coldX>0)rule(t,left,y0,right,y0,2947.2,2950.66,C,4.44,coldX)
  if(coldY>0)rule(t,x0,bottom,x0,top,2954.1,2955.86,Y,4.44,coldY)
  for(let i=-6;i<=6;i+=2){
   const s=a+.91+.11*(i+6)
   if(i>-6)rule(t,x(i),bottom,x(i),bottom-12,s,s+.34,W,3.03)
   at('cf.'+i,x(i),bottom+41,38,t,s,s+.76)
  }
  for(let i=-10;i<=10;i+=5){
   const s=a+.24+.073*(10-i)
   if(i>-10)rule(t,left,y(i),left+13,y(i),s,s+.41,W,3.21)
   const key=(Math.abs(i)===5?'df.':'cf.')+i
   at(key,left-(i<=-10?55:i<0?45:36),y(i),39,t,s,s+.81)
  }
  if(names){
   at('bn.x1',right+58,y0,56,t,2950.55,2952.91)
   at('bn.y',x0,top-51,53,t,2954.66,2956.29)
  }
 }
 function graph(g,col=sky,sw=6.45,p=1,a=1,n=381){
  if(p<=0||a<.001)return
  c.save();c.beginPath();c.rect(left-sw/2,top,right-left+sw,bottom-top);c.clip()
  c.beginPath()
  for(let j=0;j<=n;j++){
    const v=-6+j*12*p/n,w=g(v)
    if(!j)c.moveTo(x(v),y(w));else c.lineTo(x(v),y(w))
  }
  stroke(col,sw,a)
  c.restore()
 }
 return {x,y,dx,dy,x0,y0,left,right,top,bottom,grid,graph}
}
const chart=plot()
const times=[
 2926.32,2943.45,2943.83,2944,2944.16,2944.28,2944.39,2944.58,
 2988.78,3003.43,3003.61,3003.81,3003.97,3004.15,3004.31,3004.57,3004.89,
 3011.21,3011.47,3011.72,3012,3012.41,3012.83,3013.09,3013.41,3013.73,3014.04
]
function state(t){
 let i=0
 while(i<times.length-1&&times[i+1]<=t)i++
 const now=samples[i][1]
 const prev=samples[Math.max(0,i-1)][1]
 const k=Math.min(H(now)!==H(prev)?.91:.284,times[i+1]?times[i+1]-times[i]:.27)
 const y=E(t,times[i],times[i]+k)
 return {h:H(now),previous:H(prev),p:y,now,prev}
}
function small(t,chart){
 const {h,previous,p,now,prev}=state(t)
 const eleven=win(t,2994.27,3002.17,.6)
 const redrawn=win(t,2963.1,2968.35,.67)
 const mark=win(t,2968.57,2972.17,.65)
 const thin=win(t,2970.5,2985.05,.98)
 const count=t<=3011.2?Math.max(previous,h):10
 if(previous<25){
  for(let i=0;i<count;i++){
   const start=2926.81+.49*i
   const sw=h===3?4.28:3.28
   const emphasis=win(t,2963.36+.67*i,2964.21+.67*i,.246)
   const alpha=(h===25?1-p:i<previous?1:p)
   const color=rainbow[i]
   const y=x=>h===25?hidden(i,prev,x):i>=previous?hidden(i,now,x):mix(hidden(i,prev,x),hidden(i,now,x),p)
   const ink=E(t,start,start+2.68)
   chart.graph(y,color,sw+emphasis*2.56+.75*eleven,ink,alpha)
  }
 }
 if(eleven>.001){
   for(let i of [-1,1]){
    const y=chart.y(i)
    rule(t,chart.left-9,y,chart.left-39,y,2994.67,2996.11,C,3.55,eleven)
    at(i>0?'dn.one':'dn.negone',chart.left-84,y,44,t,2995.17+i*.21,2996.93+i*.21,eleven)
   }
 }
 const q=x=>mix(f(prev,x),f(now,x),p)
 chart.graph(q,sky,7.13+mark*2.71+thin*.66,E(t,2929.14,2933.17))
}
function weighted(t){
 const a=win(t,2963.02,2988.67,1.4)
 if(a<.001)return
 scope(a,()=>{
   for(let i=0;i<3;i++){
    const x=1374+i*174,b=2963.41+i*.666
    rule(t,x-57,659,x+57,659,b,b+.54,rainbow[i],5.73)
    letters('tanh',x,712,51,rainbow[i],t,b+.14,b+1.29)
   }
   letters('weighted sum',1548,817,59,sky,t,2970.62,2973.22)
 })
}
function flexible(t){
 // Arclength-preserving strip. Restoring its local tangent field puts
 // the ruling edge back on the exact function that prompted the aside.
 const q=win(t,3018.15,3056.46,2.26)
 if(q<=0)return
 const w=samples.at(-1)[1]
 const {x,y}=chart
 const rest=[]
 const n=432
 for(let i=0;i<=n;i++){
  const u=i*12/n-6
  rest.push([x(u),y(f(w,u))])
 }
 const bend=.83*win(t,3035.28,3044.23,3.41)+.62*win(t,3049.27,3054.59,2.48)
 const pts=[[0,0,0]],width=q*41
 let len=0,dx=0,dy=0
 for(let j=1;j<=n;j++){
  const x1=rest[j][0]-rest[j-1][0],y1=rest[j][1]-rest[j-1][1]
  const ds=Math.hypot(x1,y1)
  const alpha=mix(Math.atan2(y1,x1),.061,bend)
  dx+=Math.cos(alpha)*ds;dy+=Math.sin(alpha)*ds;len+=ds
  pts.push([dx,dy,alpha,len])
 }
 pts[0][2]=pts[1][2];pts[0][3]=0
 const at=(i,d)=>{
  const [x0,y0,r]=pts[i]
  return [x0+Math.sin(r)*d,y0-Math.cos(r)*d]
 }
 const xpos=rest[0][0]-(dx-(rest[n][0]-rest[0][0]))/2+5*bend
 const ypos=rest[0][1]-(dy-(rest[n][1]-rest[0][1]))/2
 local(xpos,ypos,1,()=>{
  c.beginPath();c.moveTo(...at(0,0))
  for(let i=1;i<=n;i++)c.lineTo(...at(i,0))
  for(let i=n;i>=0;i--)c.lineTo(...at(i,width))
  c.closePath();c.fillStyle='#F7C35F';c.fill()
  let position=12,j=0
  for(let i=0;i<n&&position<len-9;i++){
   if(pts[i][3]<position)continue
   const p=at(i,width-1),r=at(i,width*(j%5?.78:.47))
   line(...p,...r,'#753B22',2.36,q)
   position+=11.51;j++
  }
  c.beginPath();c.moveTo(...at(0,0))
  for(let i=1;i<=n;i++)c.lineTo(...at(i,0))
  stroke(sky,6.92)
 })
}
function curves(t,which='draw',grid=true){
 const early=which==='early',a=early?2813.79:2917.29
 const preview=early||t>=3057.3
 const {h,previous,p}=early?{h:25,previous:25,p:1}:state(t)
 const shrinking=win(t,3015.31,3057.97,3.43)
 const data=preview?A.sigma(t):null
 const extra=early?0:E(t,3064.66,3068.18)
 const height=early?346:398-extra*85
 const span=early?7.23:6.5
 const start=early?2814.32:2917.81
 const offset=shrinking*203
 if(shrinking<1){
   scope(1-shrinking,()=>A.fan(t,{h,previous,p,start,span,y:height,intro:early,bar:data}))
   if(!early)scope((1-shrinking)*(1-extra),()=>A.count(t))
   if(preview&&!early)A.bars(t,data)
 }
 local(960+offset,451,1,()=>{
  c.translate(-960,-451)
  if(grid)scope(1-win(t,3033.79,3045.69,1.69)-win(t,3047.42,3056.48,1.69),()=>chart.grid(t,a,!early))
  if(preview){
    const q=early?1:1-E(t,3057.36,3059.34)
    if(!early&&q>0)scope(q,()=>small(t,chart))
    for(let i=0;i<3;i++){
      const s=(early?2814.37:3057.69)+i*.762
      const stroke=E(t,s,s+(early?4.48:2.21))
      const h=win(t,3095.75+.912*i,3098.46+.912*i,.67)
      chart.graph(x=>f(draws[i],x*data[0],data[1])*data[2],blues[i],5.96+h*2.29,stroke,1,data[0]>3?791:411)
    }
  }else{
    if(t<3035.61||t>3043.98){
      const a=1-win(t,3035.12,3044.49,.46)-win(t,3049.02,3054.87,.34)
      if(a>.001)scope(a,()=>small(t,chart))
    }
    flexible(t)
  }
 })
 if(t>=3015.24&&t<3058.64){
   const a=win(t,3016.47,3034.87,1.57)
   letters('French curve',637,658,63,Y,t,3016.54,3018.69,a)
   arrowPath(t,[[604,596],[581,559],[656,513],[808,496]],3018.74,3021.14,Y,3.53,16,a)
 }
 if(!preview)weighted(t)
}
function draw(t){
 const show=t=>curves(t,'early')
 const paper=t=>enter(t,2851.44,2853.51,show,A.classroom,1)
 const prior=t=>enter(t,2916.88,2919.34,paper,curves,-1)
 const delayed=t=>enter(t,3079.75,3082.33,prior,A.classroom,1)
 enter(t,3093.56,3096.81,delayed,curves,-1)
}
module.exports={init,plot,chart,draw,curves,f,sky,blues}
