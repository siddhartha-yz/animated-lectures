'use strict'
// Real targets on pp.71,73–74. The chalk examples on pp.72,86 are
// different drawings, not alternate fits to the five measured points.
const {c,mix,E,win,ramp,scope,local,rule,line,arrow,stroke,box,ring,disk,rect,shape,ink,at,dot,layout,row,letters,label,load,math,underline,under,clamp,enter,W,C,R,Y,G,L,O,B,V,P,T}=require('./ink.cjs')
const M=require('./d-functions.cjs')
const A=require('./d-network.cjs')
const old=require('./c-loss.cjs')
const grad=require('./c-gradient.cjs')
const input=require('./c-fit.cjs')
const food=require('./c-produce.cjs')
const path=require('./d-down.cjs')
const data=[[-3.5,-3],[-3,-3.5],[2,6],[3,4],[4,4.5]]
const green='#55F38C',red='#FF5145'
async function init(){
 await old.init();await grad.init()
 await load({
  'dr.ED':[math`E_D`,G],'dr.w':[math`(\underline w)`,O],
  'dr.half':math`\frac12`,'dr.sq':'2',
  'dr.del':[math`\partial`,G]
 })
}
function iterate(t){
 if(t<3298.81)return {j:0,u:0,n:0}
 if(t<3312.81)return {j:1,u:E(t,3298.81,3300.04),n:1}
 const raw=t
 for(let j=2;j<path.length;j++){
  const [time,n]=path[j]
  const before=j===2?3312.81:path[j-1][0]
  if(raw<=time)return {j,n:raw<(before+time)/2?path[j-1][1]:n,u:ramp(raw,before,time)}
 }
 return {j:path.length-1,u:1,n:9999}
}
function target(t,P,index,a=3190.94,size=1){
 const [x,y]=data[index]
 const begin=a+.234*index
 const hot=win(t,3210.41+index*.259,3211.47+index*.251,.284)+win(t,3319.11+index*.229,3320.36+index*.227,.27)
 const r=(9.3+hot*3.44)*E(t,begin,begin+.72)*size
 if(r>.05){
   disk(P.x(x),P.y(y),r+1.54,'#360604')
   disk(P.x(x),P.y(y),r,red)
 }
}
function tally(t,n,x,y,a=3190.24){
 const key=n===1?'iteration':'iterations'
 letters(String(n),x,y,78,n?green:M.sky,t,a,a+1.02)
 letters(key,x,y+85,49,W,t,a+.44,a+1.63)
}
function chart(t,show=true,alpha=1,drawGrid=true){
 const {j,u,n}=iterate(t)
 const p=M.chart
 if(drawGrid)p.grid(t)
 const initial=1-E(t,3312.21,3313.07)
 const hot=win(t,3306.11,3308.62,.47)
 const extra=win(t,3317,3320.38,.81)+win(t,3345.56,3349.37,.78)
 if(j<1||initial>0)p.graph(u=>M.f(path[0][2],u),M.sky,5.99+1.94*hot,E(t,3189.94,3192.91),initial)
 if(j>0){
  const v=path[j][2],w=path[j-1][2]
  p.graph(x=>mix(M.f(w,x),M.f(v,x),u),green,6.83+1.29*extra,1,j===1?clamp(u*4.2):1)
 }
 for(let i=0;i<5;i++)target(t,p,i)
 if(show){
  const z=win(t,3302.27,3308.92,.9)
  const prefix=win(t,3193.31,3209.33,1.36)+win(t,3213.27,3231.37,1.59)
  if(prefix<1)scope((1-prefix)*alpha,()=>{
   tally(t,n,1473,378+63*z)
   if(z>0)scope(z,()=>row(t,1473,276,62,[['dn.H',3302.41,3303.09],['dn.eq',3303.03,3303.57,.26],['dn.25',3303.54,3304.87,.26]]))
  })
 }
}
function dataIntro(t){
 const before=1-E(t,3189.14,3191.23)

 const next=win(t,3193.48,3209.97,2.22)
 const offset=175*E(t,3191.13,3192.52)-194*next
 local(offset,0,1,()=>M.chart.grid(t))
 if(before>0)scope(before,()=>M.curves(t,'draw',false))
 const a=E(t,3189.59,3191.34)
 if(a>0){
  scope(a,()=>{
   local(offset,0,1,()=>chart(t,true,1,false))
   if(next>.001){
    scope(next,()=>{
      const n=30*Math.exp(E(t,3198.32,3202.9)*Math.log(40000/30))
      const hot=win(t,3203.9,3207.6,.55)
      input.input(t,{center:1514,centerY:374,s:.676,show:E(t,3196.53,3198.91),w:input.result(n),high:hot})
      const w=win(t,3203.52,3209.41,.83)
      const q=win(t,3205.81,3209.68,.81)
      scope(w,()=>{
       input.mark(t,1285,758,0,18,3204.01,3204.64)
       food.pebble(E(t,3204.22,3205.61),1393,753,.658)
      })
      scope(q,()=>{
       input.mark(t,1554,758,1,18,3205.92,3206.63)
       food.raisin(E(t,3206.12,3207.82),1661,753,.645)
      })
    })
   }
  })
 }
}
function cross(t,x,y,a,b,s=12,col=L){
 rule(t,x-s,y-s,x+s,y+s,a,mix(a,b,.531),col,4.72)
 rule(t,x+s,y-s,x-s,y+s,mix(a,b,.491),b,col,4.72)
}
function bilateral(t,x,y,to,a,b,sw=4.35){
 const q=E(t,a,b)
 if(q<.006)return
 const l=mix(y,to,q)
 const head=Math.min(15,Math.abs(l-y)*.24)
 arrow(x,l,x,y,O,sw,1,head)
 arrow(x,y,x,l,O,sw,1,head)
}
function sketch(t){
 // He starts on the vertical, moves right on the horizontal, then
 // draws the curved response. Target crosses precede all residuals.
 rule(t,248,134,248,696,3233.51,3234.11,W,4.19)
 rule(t,87,397,815,397,3234.11,3234.82,W,4.19)
 ink('M248 236 C361 217 402 266 463 387 C498 464 559 444 577 507 C593 594 655 521 712 521 Q754 520 801 573',Y,6.88,E(t,3234.83,3236.74))
 at('cl.say',174,233,75,t,3236.91,3238.17)
 const ticks=[[368,205,259],[585,186,532],[787,213,558]]
 for(let i=0;i<3;i++){
   const [x,y,u]=ticks[i],a=3238.79+.53*i
   cross(t,x,y,a,a+.57)
 }
 const stronger=win(t,3281.45,3284.68,.45)
 for(let i=0;i<3;i++){
  const [x,y,u]=ticks[i],a=3240.57+1.58*(2-i)
  bilateral(t,x,y+15,u-8,a,a+1.22,4.3+1.01*stronger)
 }
 at('cl.tn',829,130,68,t,3246.76,3248.41)
 at('cl.yn',816,642,68,t,3248.51,3250.19)
}
function ed(t,x=1374,y=318,s=80){
 const u=s/80
 const r=row(t,x,y,s,[
  ['dr.ED',3250.44,3251.98],['cl.eq',3251.97,3252.49,.35],
  ['cl.sum',3252.51,3253.41,.317],['dr.half',3253.42,3255.41,.215],
  ['cl.L',3255.6,3256.22,.21],['cl.tn',3256.18,3257.25,.059],
  ['cl.min',3257.24,3257.67,.177],['cl.yn',3257.62,3258.85,.176],
  ['cl.R',3258.79,3259.29,.051]
 ])
 at('dr.sq',r[8].r+s*.21,y-s*.542,s*.62,t,3259.18,3260.28)
 const q=win(t,3264.96,3268.97,.74)
 underline(t,(r[8].r+r[4].l)/2,y+76*u,r[8].r-r[4].l,3265.47,3267.11,Y,4.23,q)
 at('dr.w',r[0].r+u*9,y+u*126,s*.712,t,3269.29,3271.36)
 rule(t,r[7].x+29*u,y+u*148,r[7].x,y+52*u,3272.65,3273.69,O,4.4,1,16)
 at('dr.w',r[7].x+35*u,y+u*197,s*.721,t,3273.7,3275.46)
 return r
}
function partial(t,x=1343,y=670,s=84){
 const q=row(t,x-120,y,s,[['cg.g',3286.23,3287.39],['cl.eq',3287.43,3287.99]],.289)
 const u=q[1].r+142
 row(t,u,y-65,s*.898,[['cg.d',3288.07,3288.57],['dr.ED',3288.57,3289.32,.109]])
 rule(t,u-102,y,u+102,y,3289.31,3289.69,W,4.4)
 row(t,u,y+61,s*.886,[['cg.d',3289.63,3290.16],['cl.w',3290.07,3290.97,.104]])
 underline(t,q[0].x,y+.948*s,q[0].w,3293.68,3294.84,C,4.2,win(t,3293.61,3296.79,.57))
}

function chalk(t){
 const u=E(t,3213.22,3216.23),v=E(t,3228.63,3234.57)

 const shift=mix(175,303,u)+517*v
 const scale=mix(1,.709,u)-.127*v
 if(t<3248.71){
   const a=1-E(t,3243.81,3248.16)
   local(658+shift,440+112*u-100*v,scale,()=>{
    c.translate(-658,-440)
    scope(a,()=>chart(t,false))
   })
 }
 if(t<3231.65){
  scope(E(t,3215.93,3217.53),()=>{
   const q=E(t,3220.74,3230.81)
   c.save()
   c.beginPath();c.rect(44+q*1832,0,1833,303);c.clip()
   const p=old.g(t,960,126,68,false)
   under(t,p[0],3217.13,3218.76,G,.75,win(t,3217.07,3221.06,.79))
   c.restore()
  })
 }
 if(t>3233.49)sketch(t)
 if(t>3250.24)ed(t)
 if(t>3285.84)partial(t)
}
function noise(t){
 // A separate drawing, read in the board close-up on p.86.
 // Seven small examples, with perturbations on both sides.
 rule(t,397,539,397,817,3335.11,3336.06,W,4.2)
 rule(t,199,727,825,727,3336.03,3336.88,W,4.2)
 ink('M293 636 C344 601 408 592 453 634 C493 669 536 714 600 670 C681 612 710 472 834 507',Y,6.2,E(t,3336.86,3338.07))
 for(let i=0;i<7;i++){
   const [x,y]=[[329,582],[428,580],[483,684],[620,687],[715,571],[799,484],[816,533]][i]
   const a=3338.09+i*.507
   cross(t,x,y,a,a+.53,10.7)
 }
}
function side(t){
 const u=win(t,3333.7,3347.79,2.22)
 const scale=1-u*.151
 const a=175+531*u
 if(u>.001){
  scope(E(u,.61,.991),()=>{
   local(72,-7,.66,()=>sketch(t))
   noise(t)
  })
 }
 local(658+a,440,scale,()=>{
  c.translate(-658,-440)
  chart(t,true,1-win(t,3332.78,3348.64,1.15))
 })
}
function draw(t){
 if(t<=3189.14)return M.draw(t)
 if(t<3213.22)return dataIntro(t)
 enter(t,3295.96,3298.39,chalk,side,1)
}
module.exports={init,draw,data,green,red,iterate,chart,target,tally,sketch,ed,partial,noise,side}
