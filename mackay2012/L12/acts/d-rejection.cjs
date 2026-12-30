// Redrawn projections from pp.41-42. Coordinates come from the two trials.
// Blue stars below the x-axis are projections, not additional samples.
const {W,C,G,Y,V,R,T,B,K,c,scope,load,mark,M,row,layout,paint,move,at,E,win,mix,clamp,slant,letters,geom,
       ramp,pulse,ink,hand,fly,line,along,disk,local,stroke,underline,rgb}=require('./ink.cjs')
const {P,Q,phi,box,trace,axis,stem}=require('./density.cjs')
const {rejection}=require('./d-samples.cjs')
const chart=require('./c-chart.cjs')
const board=require('./d-board.cjs')
const {fill}=require('./d-importance.cjs')
const comp=require('./d-compare.cjs')
async function init(){
 await load({
  dN19:['19',C],dN27:['27',C],dN50:['50',W],dMaybe:M`\mathrel{\overset{?}{<}}`
 })
}
function square(x,y,r=10.5,a=1,col=Y){
 if(a<.001)return
 const l=r*a
 c.beginPath()
 c.rect(x-l,y-l,2*l,2*l)
 stroke(col,3.68,a)
}
function all(m,which=0,opt={}){
 const {accept=1,reject=1,project=1,projectY=m.y+26,scale=1,marker=0}=opt
 const [keep,toss]=rejection[which]
 for(const [x,u] of toss)square(m.X(x),m.Y(u),9.11*scale,reject)
 for(const [x,u] of keep){
   chart.asterisk(m.X(x),m.Y(u),11.1*scale,C,accept,3.59*scale)
   chart.asterisk(m.X(x),projectY,10*scale,C,project,3.22*scale)
 }
}
function legend(t,index,p,project){
 if(project<.001)return
 scope(project,()=>{
 const x=1728
 mark('dcQs',x,134,53,t,2892.06,2893.88)
 mark('pLab',x,231,53,t,2892.77,2894.86)
 scope(p,()=>{
   row(t,x-48,384,48,[['dN50',2895.83,2897.91]],.2,1)
   letters('samples',x+52,384,46,W,t,2897.81,2899.95)
   square(x-92,495,10,E(t,2895.71,2896.25))
   letters('rejected',x+25,495,46,Y,t,2895.78,2897.25)
   chart.asterisk(x-131,575,12,C,E(t,2896.41,2896.85),3.61)
   letters('accepted',x+49,575,44,C,t,2896.35,2897.87)
   mark(index?'dN27':'dN19',x-75,575,46,t,2897.09,2898.04)
   if(t<2952.3){
     slant(x+49,618,160,t,2935.31,2937.14,C,win(t,2935.27,2944.94,1.17))
     slant(x+25,495,188,t,2939.58,2941.35,Y,1-E(t,2949.22,2950.88))
   }
 })
 })
}
function observe(t,m){
 // Indicate the conditional vertical extent in turn. The x coordinates stay put.
 const [keep,toss]=rejection[0]
 const points=[...keep,...toss].sort((a,b)=>a[0]-b[0])
 if(t>2901.78&&t<2911.29){
    for(let [x,u] of points){
       const a=2901.99+6.95*(x+5)/10
       const up=E(t,a,a+.72),p=win(t,a,a+1.95,.46)
       const x0=m.X(x),y=m.Y(2*Q(x,3))
       along(x0,m.y,x0,y,up,W,2.58,p*.82)
       disk(x0,y,4.5*up,G,p)
    }
 }
 if(t>2921&&t<2929.86){
   const [x,u]=toss[2],y=m.Y(u),x0=m.X(x)
   const px=win(t,2922.61,2929.81,.94)
   scope(px,()=>{
     along(x0,m.y,x0,m.Y(2*Q(x,3)),E(t,2922.68,2924.34),W,3.16)
     along(m.X(-5),y,x0-8,y,E(t,2924.62,2926.03),V,3.05)
     mark('dxu',m.X(-4.07),m.Y(2.17),52,t,2925.14,2926.66)
     square(x0,y,11)
   })
 }
}
function cut(t,m){
 const under=win(t,2914.01,2934.64,1.33)
 const slice=win(t,2929.05,2951.03,1.52)
 const area=E(t,2929.36,2934.42)
 if(under>.001){
   fill(m,x=>2*Q(x,3),G,.29*under,E(t,2914.72,2918.46))
   fill(m,P,K,.95*under,area)
 }
 if(slice>.001){
   fill(m,P,C,.38*slice,area)
   trace(m,P,R,area,8,slice)
 }
}
function hybrid(t,m,g){
 const area=win(t,2968.82,2983.07,1.35)
 const f=x=>Math.min(P(x),g(x))
 fill(m,f,C,.42*area,E(t,2968.92,2973.73))
 // Lost portions lie between the two coloured boundaries, not between
 // the target and zero. Draw each hatching stroke inside the gap.
 const p=win(t,2971.32,2983.64,1.27)
 if(p>.001)for(let i=0;i<=58;i++){
   const u=-3.6+i*.12
   const x=m.X(u),a=m.Y(g(u)),b=m.Y(P(u))
   if(a-b>13)along(x,b+6,x,a-6,E(t,2971.45+i*.033,2972.95+i*.033),R,3.19,p*.81)
 }
 if(area>.001)trace(m,f,C,E(t,2974.8,2977.31),4.76,area)
}
function emphasis(t,m,which,alpha){
 const cut=win(t,2958.35,2984.15,.74)
 const b=E(t,2982.83,2986.47)
 const px=1482+14*b,py=339-135*b
 scope(alpha,()=>{
   const cond=board.condition(t,px,py,64,{a:2953.35,b:2957.18,cut})
   board.every(t,px+64,py+111,.66,2986.86,2990.24,E(t,2986,2987.13))
   letters('?',1775,py+117,65,Y,t,3019.32,3022.37,1-E(t,3053.76,3055.09))
   scope(win(t,2963.88,2983.24,.81),()=>{
      mark('dN50',1265,551,49,t,2963.98,2964.44)
      letters('samples',1389,551,46,W,t,2964.4,2965.37)
      mark('dN27',1549,551,49,t,2964.47,2965.26)
      letters('accepted',1672,551,46,C,t,2965.21,2966.26)
   })
   const c=cond[0]
   slant(c.x,c.y+54,c.w+11,t,2994.53,2996.47,Y,1-E(t,3006.83,3008.17))
   if(t>=2999.93&&t<3019.63){
     const step=win(t,2999.93,3019.63,1.92)
     scope(step,()=>{
       mark('v2',1177,514,51,t,3000.62,3002.11)
       const q=board.uniform(t,1231,514,46,{a:3001.06,b:3006.94})
       slant(q[5].x,557,37,t,3004.02,3005.36,Y)
       const qx=q[5].x
       fly([[c.x,py+71],[c.x-96,py+265],[qx,395],[qx,462]],E(t,3005.25,3007.71),Y,3.69,14,1-E(t,3010.1,3012.21))
     })
   }
 })
}
function localTest(t,m,which,env){
 if(t<3017.51||t>3064.71)return
 const a=win(t,3019.71,3029.64,1.21)
 const {X,Y:fy}=m
 const keep=rejection[0][0]
 const examples=[keep[0],keep[4],keep[7],keep[10],keep[15],keep[18]]
 scope(a,()=>{
   for(let j=0;j<examples.length;j++){
      const [x,u]=examples[j],b=3020.23+j*.76
      const p=E(t,b,b+1.06)
      along(X(x),fy(P(x)),X(x),fy(env(x)),p,W,3.6)
      disk(X(x),fy(P(x)),6.19*p,R)
      disk(X(x),fy(env(x)),6.19*p,G)
   }
 })
 if(t>3030.8&&t<3050.55){
   const [x,u]=rejection[1][0][2]
   const p=win(t,3031.13,3049.24,1.04)
   const shift=E(t,3041.16,3044.59)
   scope(p,()=>{
      along(X(x),m.y,X(x),fy(env(x)),E(t,3031.11,3034.94),W,3.4)
      disk(X(x),fy(mix(u,env(x),shift)),9.43,V)
      const y=521
      mark('du',1213,y,55,t,3031.5,3034.33)
      mark('dEq',1280,y,53,t,3034.62,3035.93)
      mark('dU1',1350,y,55,t,3035.88,3037.26,1-E(t,3041.08,3042.06))
      row(t,1333,y,53,[['dcQ',3041.93,3044.54],['dMaybe',3044.36,3045.56],['pLab',3045.43,3046.41]],.29,0)
      const q=E(t,3044.14,3046.45)
      along(X(x),fy(env(x)),X(x),fy(P(x)),q,Y,4.85,1,17)
      disk(X(x),fy(P(x)),7*q,R)
   })
 }
 if(t>3048.49){
    const p=win(t,3048.69,3064.31,1.34)
    slant(1560,376,347,t,3048.72,3050.39,Y,p)
    scope(p,()=>{
      row(t,1476,585,64,[['drX',3056.21,3057.62],['dSim',3057.29,3059.12],['dP',3059.09,3060.86]],.29)
    })
 }
}
function diagram(t){
 // Place a new plot on the area vacated by the algorithm, then center it.
 const grow=E(t,2892.17,2895.05)
 const shrink=E(t,2950.24,2953.05)
 const cx=mix(1380,825,grow)-205*shrink,w=mix(676,1314,grow)-388*shrink
 const m=box(cx,746-26*shrink,w,570-43*shrink,4)
 const bad=win(t,2957.71,2984.76,1.78)+win(t,3028.89,3050.18,1.78)
 const which=bad>.5?1:0
 const env=x=>2*Q(x,3-2*bad)
 const absent=win(t,2957.12,2964.64,.91)+win(t,2982.44,2985.63,1.26)+win(t,3028.17,3031.38,.92)+win(t,3047.77,3050.97,1.01)
 const dots=E(t,2894.85,2895.79)*(1-absent)
 const removeGreen=win(t,2933.45,2951.54,1.83)
 const thrown=win(t,2939.61,2951.54,1.94)+win(t,2966.12,2982.51,1.9)
 chart.scale(t,m,{v:2890.52,u:2893.61,step:1,yOffset:74,hasX:shrink<.5})
 trace(m,env,G,ramp(t,2892.58,2894.36),6.8,1-removeGreen)
 trace(m,P,R,ramp(t,2892.98,2894.88),6.9)
 if(t>=2901.53&&t<2952.29){observe(t,m);cut(t,m)}
 if(t>=2968.4&&t<2984)hybrid(t,m,env)
 all(m,which,{accept:dots,reject:dots*(1-thrown),project:dots,scale:1-.14*shrink})
 legend(t,which,dots,(1-shrink)*E(t,2894.11,2895.47))
 if(t>2950.1)emphasis(t,m,which,E(t,2953.24,2954.7))
 localTest(t,m,which,env)
}
function draw(t){
 if(t<=2892.37){
   scope(1-E(t,2891.31,2892.37),()=>board.chalk(t))
   scope(1-E(t,2889.91,2890.68),()=>board.steps(t))
 }
 if(t>=2890.43&&t<3065.25)scope(1-E(t,3063.51,3065.13),()=>diagram(t))
 if(t>=3063.46&&t<=3066.33){
   const v=E(t,3065,3065.44)
   const x=mix(157,202,v),y=mix(720,766,v)
   scope(E(t,3063.46,3063.97),()=>{
     along(x,y,mix(1106,1501,v),y,1,W,3,1,15)
     along(x,y,x,mix(176,103,v),1,W,3,1,15)
   })
 }
 if(t>=3065.39)comp.compare(t,true)
}
module.exports={init,draw,all,square}
