// The 50-draw and the logarithmic 2000-draw projections (pp.35,36,43).
// They are distinct demonstrations. Change the axis before tracing the other run.
const {W,C,G,Y,V,R,T,B,K,c,scope,load,mark,M,row,layout,paint,move,at,E,win,mix,clamp,slant,letters,geom,
       ramp,pulse,ink,hand,fly,line,along,disk,local,stroke,underline,rgb}=require('./ink.cjs')
const {P,Q,phi,box,trace,axis,stem}=require('./density.cjs')
const {brief}=require('./d-samples.cjs')
const {long}=require('./d-traces.cjs')
const chart=require('./c-chart.cjs')
const weight=require('./c-weight.cjs')
const prior=require('./d-importance.cjs')
const {extend}=require('./extend.cjs')
const hues=['#48eed4','#549dff','#c479fa','#cee5ff','#94fa51']
const small=[.2,.4,.6,.8,1,1.2,1.4,1.6,1.8,2]
const big=[.8,.85,.9,.95,1,1.05,1.1,1.15,1.2]
const idx=[0,5,10,15,20,25,30,35,40,45,50], logarithmic=[20,100,1000,2000]
async function init(){
 const entries={
  dr1:['r=1',hues[1]],dr2:['r=1/3',hues[2]],dr3:['r=3',hues[3]]
 }
 for(const v of new Set([3,...small,...big,...idx,...logarithmic]))entries['dt'+v]=String(v)
 await load(entries)
}
function graph(t,useLong,replay=false){
 const intro=replay?1:E(t,2511.46,2514.65)
 const aside=replay?0:win(t,2510.92,2528.35,3.04)+win(t,2576.95,2628.01,2.9)+win(t,2647.33,2656.04,1.52)+win(t,2671.07,2698.83,2.72)
 const x0=mix(269,202-27*aside,intro),length=mix(1456,1276-434*aside,intro),x1=x0+length
 const y0=mix(295,766-107*aside,intro),height=mix(216,646-201*aside,intro),y1=y0-height
 const lo=useLong?.78:mix(0,.2,intro),hi=useLong?1.2:mix(3,2,intro)
 const X=u=>x0+length*(useLong?Math.log(u/20)/Math.log(100):u/50)
 const Y=u=>y0-height*(u-lo)/(hi-lo)
 return {x0,x1,y0,y1,height,width:length,X,Y,aside,intro,lo,hi}
}
function scale(t,m,useLong,alpha,stage=1){
 const {x0,x1,y0,y1,X,Y,aside,intro}=m
 if(t<3063.46||t>3066.33){
   along(x0,y0,x1+23,y0,E(stage,0,.76),W,3,1,15)
   along(x0,y0,x0,y1-17,E(stage,.14,.88),W,3,1,15)
 }
 const labels=useLong?big:small
 const ticks=useLong?logarithmic:idx
 scope(alpha,()=>{
   for(let i=0;i<ticks.length;i++){
     const value=ticks[i],dx=X(value)
     const u=.58*i/(ticks.length-1)
     const a=useLong||i%2===0?1:intro
     const size=useLong?38:34
     along(dx,y0,dx,y0+11,E(stage,u,u+.21),W,2.65,a)
     mark('dt'+value,dx,y0+38,size,stage,u+.06,u+.38,a)
   }
   const show=useLong?1:E(t,2512.53,2514.64)
   for(let i=0;i<labels.length;i++){
     const v=labels[i],dy=Y(v),u=.59*i/(labels.length-1)
     along(x0,dy,x0-11,dy,E(stage,u,u+.21),W,2.57,show)
     mark('dt'+v,x0-62,dy,36,stage,u+.06,u+.38,show)
   }
   if(!useLong&&t<2512.61){
      scope(1-E(t,2511.46,2512.48),()=>{
         for(let v=0;v<=3;v++){
           const dy=Y(v)
           along(x0,dy,x0-11,dy,1,W,2.62)
           mark('dt'+v,x0-53,dy,35)
         }
      })
   }
 })
}
function legend(t,m,replay){
 const {x1,y1,aside,intro}=m
 const x=x1+75,y=y1+41
 const a=replay?3065.71:2513.42
 for(let j=0;j<4;j++){
   const y0=y+j*66
   const z=a+j*.44
   const highlight=replay?0:win(t,[2520.19,2521.09,2522.13,2523.13][j],[2521.23,2522.37,2523.31,2525.88][j],.36)
   const more=j===2&&!replay?win(t,2541.2,2547.12,.79)+win(t,2572.44,2577.71,.87)+win(t,2655.66,2660.56,.87):0
   scope(1-E(aside,.04,.5),()=>{
     along(x,y0,x+66,y0,E(t,z,z+.54),hues[j],5.51+4.33*(more+highlight))
     if(j===0)letters('uniform',x+93,y0,43,hues[j],t,z+.25,z+1.49,1,{align:'left'})
     else mark('dr'+j,x+158,y0,42,t,z+.24,z+1.33)
   })
   scope(E(aside,.51,.97),()=>{
     const l=[116,406,646,908][j],h=809
     along(l,h,l+47,h,E(t,z,z+.54),hues[j],5.51+4.33*(more+highlight))
     if(j===0)letters('uniform',l+72,h,42,hues[j],t,z+.25,z+1.49,1,{align:'left'})
     else mark('dr'+j,l+129,h,42,t,z+.24,z+1.33)
   })
 }
 if(replay){
   const j=4,yn=y+319
   along(x,yn,x+66,yn,E(t,3075.94,3076.84),hues[j],6.1)
   letters('rejection',x+94,yn-16,42,hues[j],t,3076.31,3078.51,1,{align:'left'})
   letters('sampling',x+94,yn+39,42,hues[j],t,3078.32,3079.88,1,{align:'left'})
 }
}
function longLine(m,j,p=1,w=4.8,lo=0,col=hues[j]){
 if(p<=lo+.0001)return
 const xn=p*1600,points=long[j]
 const {x0,y1,height,width}=m
 const coord=(x,y)=>[x0+width*x/1600,y1+height*y/1100]
 let begun=false
 c.beginPath()
 for(let i=1;i<points.length;i++){
   const [x,y]=points[i-1],[xx,yy]=points[i]
   if(xx<lo*1600)continue
   if(x>xn)break
   const u=xx>x?clamp((1600*lo-x)/(xx-x)):0,v=xx>x?clamp((xn-x)/(xx-x)):1
   if(!begun){c.moveTo(...coord(mix(x,xx,u),mix(y,yy,u)));begun=true}
   c.lineTo(...coord(mix(x,xx,v),mix(y,yy,v)))
 }
 if(begun)stroke(col,w)
}
function lines(t,m,old,wide,replay){
 const {x0,x1,y0,y1,X,Y:fy,aside,intro}=m
 const u=E(t,2510.06,2511.55),b=E(t,2514.11,2515.59)
 if(!replay){
    scope(1-u,()=>{
       letters('number of samples',X(19),93,40,W)
    })
    mark('eLab',mix(1550.28,x0+49,intro),mix(107,y1-61,intro),57)
 }else mark('eLab',x0+49,y1-61,57,t,3065.26,3066.77)
 if(old>.001)scope(old,()=>{
   const seq=t<2561.15?ramp(t,2527.39,2532.62):ramp(t,2653.46,2655.73)
   const a=1-.65*E(t,2525.36,2527.32)-.35*E(t,2531.68,2532.54)
   if(a>.001)scope(a,()=>chart.lineplot(m,brief[3],1,rgb(V,hues[3],b),5.1))
   if(a>.001)scope(a,()=>{
     for(let i=0;i<3;i++){
       const p=ramp(t,2513.32+.57*i,2516.41+.53*i)
       chart.lineplot(m,brief[i],p,hues[i],4.7)
     }
   })
   for(let j of [0,1,3,2]){
      const emphasis=win(t,2541.28,2546.55,.65)+win(t,2655.96,2664.57,1.48)
      const w=j===2?5.4+2.51*emphasis:4.98
      if(seq>.001)chart.lineplot(m,brief[j],seq,hues[j],w)
   }
   scope(win(t,2535.63,2547.18,.76),()=>{
     for(const j of [0,1,3,2]){
       const f=fy(brief[j].at(-1)),sz=j===2?6.71:5.28
       along(x1+2,f,x1+66,f,E(t,2536.18,2538.3),hues[j],sz)
     }
     const top=fy(brief[2].at(-1)),bot=fy(brief[0].at(-1))
     along(x1+53,top+6,x1+53,bot-6,E(t,2541.51,2543.66),W,3)
   })
 })
 if(wide>.001)scope(wide,()=>{
   const p=replay?ramp(t,3065.64,3071.54):ramp(t,2562.51,2566.73)
   const major=replay?win(t,3083.72,3089.29,1.43):win(t,2569.15,2572.56,.92)
   const narrow=replay?0:win(t,2572.53,2578.72,.77)+win(t,2641.24,2646.19,.8)
   for(const j of [3,1,0,2])longLine(m,j,p,4.83+2*(j===2?narrow:major))
   if(replay)longLine(m,4,ramp(t,3076.86,3081),5.64+major*1.82)
   if(!replay){
      const up=win(t,2575.08,2578.34,.61)+win(t,2590.99,2594.58,.96)+win(t,2627.45,2632.17,.49)
      const down=win(t,2629.02,2634.04,.52)
      scope(up,()=>longLine(m,2,327/1600,10.13,321/1600,'#e2b3ff'))
      scope(down,()=>longLine(m,2,371/1600,10.13,364/1600,'#e2b3ff'))
   }
 })
}
function distributions(t){
 const y=615,m=box(1568,y,465,337),f=x=>Q(x,.33333333)
 scope(win(t,2514.61,2526.51,1.04),()=>{
   axis(m,E(t,2514.64,2515.52))
   trace(m,P,R,ramp(t,2515.32,2517.04),5.8)
   trace(m,x=>Q(x,3),G,ramp(t,2517.04,2518.86),5.6,1-E(t,2519.26,2520.33))
   const a=win(t,2519.51,2521.41,.38)
   along(m.X(-5),m.Y(1.54),m.X(5),m.Y(1.54),E(t,2519.72,2520.76),G,5.53,a)
   const r=mix(mix(1,1/3,E(t,2521.97,2522.91)),3,E(t,2523.1,2524.12))
   trace(m,x=>Q(x,r),G,ramp(t,2520.95,2521.87),5.62)
   mark('pLab',1466,736,54,t,2515.52,2517.35)
   mark('qSLab',1664,736,54,t,2517.18,2519.1)
 })
}
function warning(t,m){
 const x=1512
 const active=win(t,2579.39,2596.21,1.34)+win(t,2674.18,2689.31,1.35)
 if(active>.001)scope(active,()=>{
   const a=t<2650?2579.48:2674.36
   const b=box(x,580,582,325)
   axis(b)
   trace(b,P,R,1,6.12);trace(b,u=>Q(u,1/3),G,1,6.27)
   const shade=E(t,a,a+2.33)
   prior.fill(b,P,R,.46,shade,-3.28,-1.09)
   row(t,x,141,59,[['dP',a+.11,a+1.3],['dWide',a+.98,a+2.21],['wQ',a+1.95,a+2.83]],.29)
   if(t>2650){
      scope(1-E(t,2680.57,2682.15),()=>prior.project(t,b,2,1))
      letters('typical set',x,756,53,W,t,2681.78,2684.12)
   }else{
      weight.weight(t,x,738,55)
      along(x-116,738,x+116,738,E(t,2592.86,2594.99),Y,5.41)
   }
 })
 const formula=win(t,2596.14,2625.4,1.14)
 if(formula>.001)scope(formula,()=>{
   const e=weight.estimator(t,1547,405,51)
   const fore=win(t,2599.83,2608.73,1.21)
   if(fore>.001)scope(fore,()=>hand('health warning',1500,111,.81,t,2600.07,2603.58,Y,5.6))
   along(e.k.a,e.k.y,e.k.b,e.k.y,E(t,2603.49,2605.44),Y,5.6)
   const a=E(t,2612.62,2613.96),q=layout(1488-53*a,753,66,[['wR',2610.09,2611.32],['dEq',2610.93,2611.94],['dR50',2611.71,2612.51]],.29)
   paint(t,q.slice(0,2));extend(t,{...q[2],x:q[2].x+53*a},'dR50k',2612.58,2614.58)
 })
 scope(win(t,2648.62,2654.27,1.06),()=>{
   weight.weight(t,1484,431,81)
   along(1310,431,1658,431,E(t,2649.87,2651.8),Y,6.37)
 })
 scope(win(t,2688.93,2696.19,1.26),()=>{
   weight.weight(t,1495,378,75)
   letters('variance',1495,603,54,Y,t,2689.72,2692.19)
   letters('moments',1495,712,54,W,t,2692.21,2694.66)
 })
}
function compare(t,replay=false){
 const longRun=replay||t>=2562.45&&t<2653.54
 const m=graph(t,longRun,replay)
 const old=longRun?0:1-win(t,2561.43,2654.56,1.02)
 const wide=replay?1:win(t,2562.48,2653.49,.72)
 const show=replay?1:Math.max(old,wide)
 scale(t,m,longRun,show,replay?ramp(t,3064.94,3066.62):1)
 legend(t,m,replay)
 lines(t,m,old,wide,replay)
 if(!replay){distributions(t);warning(t,m)}
}
function draw(t){
 if(t<2511.55){
   scope(1-E(t,2509.93,2511.52),()=>{
     c.beginPath();c.rect(0,360,1920,550);c.clip();prior.draw(t)
   })
 }
 compare(t)
}
module.exports={init,draw,compare,longLine,hues}
