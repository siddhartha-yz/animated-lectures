'use strict'
const S=require('./d-kit.cjs'),A=require('./d-grid.cjs')
const {E,mix,win,scope,letters,hand,dot,row,rule,under,underline,layout,paint,slide,at,wrap,box,line,ink,curve,tip,W,Y,R,T,G,C,B,V,O,c}=S
const {D,cols,rows,grid,top,bot,h,ym}=A
function ratio(t){
 const u=1-E(t,2841.83,2846.78)
 if(u<=0)return
 scope(u,()=>{
  letters('conditional probabilities',1398,243,65,B,t,2814.71,2820.30)
  const y=489,x=1632
  dot('dcond',1204,y,94,t,2821.29,2823.78)
  dot('eq',1410,y,92,t,2823.98,2824.79)
  dot('dxy',x,y-82,85,t,2825.01,2828.13)
  rule(t,x-157,y,x+157,y,2828.16,2828.77,W,4.72)
  dot('dpy',x,y+88,85,t,2828.72,2831.37)
  under(t,layout(1204,y,94,'dcond')[0],2832.03,2834.40,B,.73,win(t,2832.03,2841.57,1.13))
 })
}
const entries=[
 [2856.64,2862.29,2864.27,2869.61],
 [2869.06,2872.72,2874.29,2874.94],
 [2874.66,2875.34,2877.06,2882.23],
 [2881.97,2882.65,2883.96,2888.05]
]
// One full bracket is unit mass. Keeping the four proportions exact,
// expand the highlighted row from its old marginal to a distribution.
function stretch(t,j){
 const [a,b,end,f]=entries[j],y=ym(j),colour=[C,Y,T,V]
 const u=win(t,a,f,.47)
 if(u<=0)return
 scope(u,()=>{
   const lift=E(t,a+.14,a+1.18),amount=mix(1/rows[j],1,E(t,b,end))
   const X=1167,d=608
   box(232,y-h/2+4,492,h-8,G,.16*lift)
   rule(t,229,y+54,721,y+54,a,a+1.26,G,3.75)
   wrap(t,821,y,127,111,a+.31,a+1.62,Y,1,3.66)
   const cut=E(t,a+.91,a+2.22)
   if(cut>0)rule(t,904,y,967,y,a+.91,a+2.22,B,3.9,cut,19)
   const cue=j?0:2.19
   const unit=E(t,a+.43+cue,a+1.56+cue)
   if(unit>0){
     const z=795
     line(X,z+20,X+d,z+20,W,2.93,unit)
     for(let r of [X,X+d])line(r,z+11,r,z+30,W,3.2,unit)
     let x=X
     for(let i=0;i<4;i++){
       const col=colour[i],p=D[j][i]?rows[j]/D[j][i]:0
       const length=d*amount*p
       if(length>0)box(x,z-31,length,39,col,unit)
       const time=A.cTime[j][i]
       rule(t,X+i*152+39,y+49,X+i*152+113,y+49,time+.55,time+1.01,col,4.2)
       x+=length
     }
   }
 })
}
function pair(t){
 if(t<2831.74)return
 const u=E(t,2892.28,2897.84),l=1-E(t,2890.81,2893.92)
 if(l>0)scope(E(t,2832.42,2836.61)*l,()=>{
   grid(t,474,124)
   if(t>2833.88&&t<2842.26)wrap(t,474,(top+bot)*.5,509,bot-top+7,2835.04,2838.02,G,win(t,2834.21,2841.86,1.22),4.24)
 })
 if(t<=2846.28)return
 const x=mix(1471,526,u),d=mix(152,143,u)
 grid(t,x,d,true)
 if(t>=2856.04&&t<=2888.28)for(let j=0;j<4;j++)stretch(t,j)
 if(t>=2887.32)for(let j=0;j<4;j++){
   const b=2887.92+j*.51
   const m=win(t,b,2894.07,.76)
   if(m>0)wrap(t,x,ym(j),4*d-11,h-5,b,b+1.12,B,m,3.2)
 }
}
const hTime=[[2899.64,2903.94,2913.69,2915.67],[2904.39,2908.98,2916.17,2918.65],
 [2918.74,2920.44,2920.73,2923.80],[2923.92,2925.94,2926.31,2929.65]]
const numbers=['dcmp','dcmp','d2b','zero']
const values=[1.75,1.75,2,0]
const jp=[2949.74,2955.2,2957.04,2958.55]
function rowentropies(t){
 const toLeft=E(t,2975.65,2982.39)
 const anchor=mix(1428,620,toLeft)
 const x=526,d=143
 const comparison=win(t,2942.22,2975.11,2.26)
 const again=win(t,3056.94,3074.51,1.51)
 const xx=mix(1167,359,toLeft),ref=xx+1.75*220
 const bg=Math.min(1,comparison+again)
 if(bg>0){
  const show=t<3000?E(t,2949.64,2954.22):1
  scope(bg,()=>{
   if(t<3000)row(t,anchor,122,61,[['dHX',2943.97,2946.81],['eq',2949.03,2950.01],['d74',2952.12,2954.21],['dbits',2953.78,2954.99]],.2)
   else row(t,anchor,126,61,'dHX eq d74 dbits',.21)
   line(xx,185,mix(xx,ref,show),185,C,7.3,show)
   scope(show,()=>{
     c.setLineDash([6,10]);line(ref,191,ref,708,C,3,.87)
   })
  })
 }
 for(let j=0;j<4;j++){
  const [a,b,c0,end]=hTime[j],k='drow'+(j+1),y=ym(j)
  const h=win(t,a-.64,[2915.59,2918.23,2923.88,2935.16][j],.61)
  const boost=win(t,[2910.11,2915.67,2918.48,2923.98][j],[2915.44,2918.22,2923.59,2935.06][j],.56)
  const voice=win(t,jp[j],[2955.14,2957.02,2958.62,2960.3][j],.4)
  const a1=win(t,[2967.31,2967.41,2966.7,2968][j],[2968.22,2968.25,2967.67,2969.41][j],.31)
  const a2=win(t,[3061.36,3061.39,3062.58,3063.52][j],[3062.76,3062.87,3063.75,3065.26][j],.49)
  const high=Math.max(boost,a1,a2,voice)
  const hue=j===2?Y:j===3?O:B
  if(t<2974.24&&Math.max(h,high)>0){
   const v=Math.max(h*.47,high)
   box(x-2*d+4,y-56,4*d-8,111,hue,.20*v)
   rule(t,x+2*d+24,y,888,y,a-.56,a+1.03,hue,4.3,v,17)
  }
  if(high>0)box(anchor-444,y-53,765,106,hue,.14*high,9)
  row(t,anchor-81,y,60,[[k,a,b]],.22,1)
  dot('eq',anchor-24,y,61,t,c0-.13,c0+.5)
  dot(numbers[j],anchor+62,y,j<2?47:62,t,c0+.25,j<2?end:end-1.07)
  if(j>=2)dot('dbits',anchor+188,y,51,t,end-1.18,end)
  if(bg>0){
    const z=t>3000?1:E(t,jp[j],j?jp[j]+.82:2954.11)
    const endX=xx+220*values[j]*z
    if(z>0)scope(bg*z,()=>{
     line(xx,y+55,endX,y+55,hue,6.8)
     line(endX,y+46,endX,y+61,hue,4.4)
    })
  }
 }
 if(t<2931.02||t>2936.53)return
 // When y=4 is known there is only one x in the support.
 const u=win(t,2931.14,2936.31,.73)
 wrap(t,526-2*143-65,ym(3),80,90,2931.93,2933.47,Y,u,3.7)
 wrap(t,526-1.5*143,ym(3),107,95,2933.58,2934.92,C,u,4.1)
}
function draw(t){
 if(t<=2846.82)ratio(t)
 if(t<2977.65)scope(1-E(t,2972.58,2977.49),()=>pair(t))
 if(t>2898.43)rowentropies(t)
}
module.exports={draw,rowentropies}
