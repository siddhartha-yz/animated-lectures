'use strict'
const S=require('./d-kit.cjs'),{E,mix,win,scope,letters,dot,row,rule,ink,box,at,line,hand,underline,layout,paint,slide,W,Y,R,T,G,C,B,V,O,c}=S
// A common scale throughout: one horizontal unit = one eighth of a bit.
// No conjectural data on screen. During the aside about independence
// the figures disappear, and the bars are permitted to just touch.
function strips(t,opt){
 const {x,p,y=377,h=135,dy=161,ind=0,full=false}=opt
 const r=27+3*ind,xi=x+14*p,yi=x+(r-16)*p,xe=x+r*p
 const top=y-dy,mid=y+dy,low=y+dy*2
 const nudge=full?0:1-E(t,2766.64,2769.18)
 const base=full?1:win(t,2772.11,2787.28,1.05)+E(t,2797.43,2801.96)
 const hot=full?[win(t,3131.90,3135.11,.61)+win(t,3137.27,3139.22,.48)+win(t,3149,3152,.51)+win(t,3194.76,3199.49,.62),
   win(t,3120.2,3123.56,.65)+win(t,3124.61,3126.51,.46)+win(t,3203.75,3210.67,.78),
   win(t,3116.05,3120.31,.78)+win(t,3129.06,3132.12,.65)+win(t,3139.08,3141.32,.54)+win(t,3151.08,3152.68,.54)]:
   [win(t,2774.15,2776.92,.56),win(t,2775.28,2778.50,.72),win(t,2778.16,2781.69,.64)]
 const weight=full?win(t,3141.42,3147.06,.88)+win(t,3157.94,3184.3,1.19)+E(t,3186.44,3189.13):
   win(t,2772.07,2787.13,1.08)+E(t,2797.1,2799.57)
 const focus=full?[win(t,3097.98,3102.78,.78)+win(t,3134.61,3137.21,.78)+win(t,3137.84,3139.28,.37)+
    win(t,3149.95,3152.18,.65)+win(t,3207.13,3210.97,.67),
  win(t,3104.02,3111.87,1.26)+win(t,3122.92,3125.17,.5)+win(t,3126.31,3128.57,.48)+win(t,3196.51,3199.47,.5)]:[0,0]
 function slab(l,r,cy,col,key,a,b,wa,wb,high=0,part=false){
  if(t<=a||r-l<1)return
  const v=E(t,a,b),w=r-l,y0=cy-h/2
  const path='M'+l+' '+(cy+h/2)+' v-'+h+' h'+w+' v'+h+' h-'+w
  box(l,y0,w,h,col,(.19+.24*high)*E(v,.3,1))
  ink(path,col,3.65+1.81*high,v)
  if(!part&&key!=='dHXY'&&base>0&&xi>yi+1){
   box(yi,y0,xi-yi,h,V,(.12+.22*weight)*base)
  }
  if(key)dot(key,(l+r)/2,cy,Math.min(h*.545,p*1.81),t,wa,wb)
 }
 slab(x,xi,y,C,'dHX',2751.02,2753.71,2753.78,2756.21,hot[0])
 slab(x,xe,low,G,'dHXY',2757.92,2760.32,2760.38,2763.80,hot[2])
 slab(yi-70*nudge,xe-70*nudge,mid,Y,'dHY',2764.61,2767.94,2768.24,2771.51,hot[1])
 if(full){
  slab(xi,xe,y,O,'dHYX',3097.18,3099.85,3099.64,3103.77,focus[0],true)
  slab(x,yi,mid,B,'dHXYc',3104.19,3106.87,3106.06,3110.88,focus[1],true)
 }
 if(t>2771.84){
  const a=(1-ind)*base
  const z=E(t,2799.24,2801.85)
  if(a>0){
   scope(a*(full?.42+.58*weight:1),()=>{
    c.setLineDash([8,9])
    line(yi,top+h/2+(1-z)*(dy-h),yi,mid+h/2,V,3.59)
    line(xi,top+h/2+(1-z)*(dy-h),xi,mid+h/2,V,3.59)
   })
  }
  if(t>2799.1)slab(yi,xi,top,V,null,2799.12,2802.15,0,0,weight,true)
 }
 return {end:xe,X:xi,Y:yi,mid:(xi+yi)/2,cy:top}
}
function marginal(t){
 const into=E(t,2744.84,2750.61),out=E(t,2781.71,2784.11)
 const first=1-E(t,2744.36,2747.12)
 if(first>0)scope(first,()=>{
  hand('marginal entropy',1424,103,.795,t,2679.08,2686.43,T,5.77)
 })
 if(t<2668.72||out>=1)return
 scope(1-out,()=>{
  const sets=[
   ['dHX','d74',228,375,2670.98,2675.86,2690.47,2694.16,2694.36,2697.56],
   ['dHY','d2',367,536,2676.11,2678.94,2698.64,2700.19,2700.31,2702.86]
  ]
  for(let [id,num,a,b,lo,hi,r,s,q,p] of sets){
   const left=layout(1133,a,61,[[id,lo,hi],['eq',r,r+.63],[num,r+.58,s],['dbits',q,p]],.22,0)
   const right=layout(1506,b,64,[id,'eq',num,'dbits'],.22)
   S.interp(t,left,right,into)
  }
  const lhs=layout(1127,504,60,[['dHXY',2703.33,2707.89]],.2,0)[0]
  const rhs=layout(1407,796,57,[['eq',2736.18,2736.91],['d27',2737.34,2741.37],['dbits',2741.01,2743.62]],.22)
  const all=layout(1505,697,64,'dHXY eq d27 dbits',.22)
  S.interp(t,[lhs,...rhs],all,into)
  if(first>0)scope(first,()=>{
    row(t,1414,636,54,[['eq',2721.4,2722.54],['dSum',2722.61,2725.73],['dxy',2725.83,2728.48],
      ['log',2728.6,2730.42],['dInv',2730.46,2735.05]],.17)
  })
 })
}
function first(t){
 const together=E(t,2786.72,2789.50)-E(t,2797.55,2799.73)
 const move=E(t,2783.28,2786.61),away=E(t,2811.21,2815.76)
 const x=mix(mix(113,185,move),95,away),p=mix(mix(38,51,move),28.5,away)
 const o=strips(t,{x,p,ind:together,h:135-24*away,dy:161-29*away,y:375+24*away})
 const eq=1-E(t,2806.74,2810.02)
 if(t>2781.92&&eq>0)scope(eq,()=>{
  const level=E(t,2797.31,2799.57)
  const state=E(t,2788.28,2789.48)-E(t,2797.55,2798.41)
  const y=mix(148,76,level)
  const list=layout(960,y,73,[['dHXY',2782.33,2783.58],['dless',2784.95,2785.98],
   ['dHX',2783.5,2784.6],['plus',2784.26,2784.93],['dHY',2784.83,2785.94]],.21)
  list[1].u=1-state;paint(t,list)
  dot('eq',list[1].x,y,73,t,2788.73,2789.81,state)
  scope(together,()=>hand('independent',1447,363,.85,t,2793.04,2795.43,T))
 })
}
module.exports={marginal,strips,first}
