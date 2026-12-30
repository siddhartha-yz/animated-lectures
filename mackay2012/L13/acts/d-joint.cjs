// Blackboard pp.62–63. First write the two distributions where he does,
// then put the expanded exponent and its normaliser on a second line.
const S=require('./ink.cjs')
const {W,K,G,C,Y,V,R,O,c,mark,row,layout,paint,E,win,mix,clamp,scope,slip,stroke,curve,tip,letters,slant,along,disk,line,ring,ink,hand}=S
const xr='#FF9752'
const data={
 dH:['H',Y],dM:['M',C],dC:['C',C],dP:'P',dX:['x',xr],dMom:['p',C],
 dOrig:['P(x)',xr],dExp:'e',dMin:'-',dNeg:['-',C],dZ:'Z',dZp:['Z_p',C],
 dL:'\\bigl\\{',dmR:'\\bigr\\}',dPot:['E(x)',xr],dHalfK:['\\tfrac12',C],
 dKin:['\\tfrac{p^2}{m}',C],dK2:['\\tfrac12\\tfrac{p^2}{m}',C],
 dV:['\\dot x',xr],dA:['\\dot p',C],dLink:'\\sim',
 dN:['\\partial E',xr],dD:['\\partial x',xr],dF:['F',G],dma:'ma'
}
function initials(t){
 const u=E(t,2729.99,2732.74)
 const x=960-406*u
 const a=1-E(t,2754.91,2759.54)
 scope(a,()=>{
   c.translate(0,-187*E(t,2752.73,2756.73))
   const m=row(t,x,427,126,[['dH',2727.07,2727.91],['dM',2727.89,2728.66],['dC',2728.59,2729.34]],.08)
   slant(x,519,347,t,2729.29,2730.02,W)
   letters('Hamiltonian',1052,344,92,Y,t,2731.07,2734.96)
   const Q=[[805,294],[676,162],[514,199],[m[0].x,344]]
   const p=E(t,2735.28,2736.26)
   curve(Q,W,4,1,p)
   if(p>.1)tip(Q,W,16,1,p)
   letters('Hybrid',1038,509,87,Y,t,2736.82,2739.82)
   letters('or',859,514,57,W,t,2743.21,2743.94)
   letters('(',807,510,83,W,t,2744.11,2744.68)
   letters(')',1203,510,83,W,t,2744.71,2745.11)
   letters('MC',1466,343,91,C,t,2745.92,2747.01)
   slant(1039,578,309,t,2748.41,2749.91,Y,win(t,2748.35,2751.91,.77))
 })
}
function momentumLaw(t,x,y,s,times,normal=false){
 const u=E(t,times[4],times[4]+.91)
 const off=normal?u:0
 const z=y-54*off*s
 mark('dExp',x-119*s,z,115*s,t,times[0],times[0]+.73)
 row(t,x+52*s,z-76*s,77*s,[['dNeg',times[1],times[1]+.51],['dHalfK',times[1]+.49,times[2]],['dKin',times[2],times[3]]],.09)
 if(normal){
   along(x-178*s,y+3*s,x+178*s,y+3*s,u,W,4*s)
   mark('dZp',x,y+83*s,88*s,t,times[5],times[6])
 }
}
function probability(t){
 const lift=E(t,2828.65,2833.61)
 const y=447-197*lift
 const arrange=E(t,2763.66,2771.13)
 const x=960-56*arrange
 const key=1-E(t,2825.02,2829.01)
 // Position and momentum have independent colour throughout both rows.
 mark('dOrig',x,y,122,t,2756.51,2759.72)
 const lhs=row(t,378,y,115,[['dP',2773.46,2774.39],['lp',2774.45,2775.01],['dX',2775.10,2776.46],['comma',2776.59,2776.92],['dMom',2777.12,2778.37],['rp',2778.51,2779.43]],.017)
 const xp=lhs[4].x
 along(xp,y-203,xp,y-83,E(t,2779.59,2781.31),C,4.31,key,17)
 letters('momentum',xp,y-261,69,C,t,2781.29,2784.69,key)
 mark('eq',661,y,111,t,2787.14,2787.89)
 mark('times',1141,y,94,t,2795.35,2796.12)
 momentumLaw(t,1450,y,1.08,[2798.12,2799.39,2801.59,2805.02,2808.53,2809.67,2813.19],true)
 for(let [a,b,co,k,len] of [[2763.57,2770.64,xr,960,294],[2784.32,2786.92,C,378,421],[2790.33,2794.88,xr,x,305],[2805.25,2807.72,C,1453,371],[2814.94,2817.66,C,378,431],[2818.69,2821.82,xr,x,305],[2821.87,2827.86,C,378,431]]){
   if(t>=a&&t<=b)slant(k,y+109,len,t,a,a+.65,co,win(t,a,b,.53))
 }
 if(t>2832.25){
   const v=E(t,2850.02,2851.54)
   const center=1128,base=671-56*v
   mark('eq',661,671,111,t,2833.36,2834.04)
   mark('dExp',821,base,120,t,2834.05,2835.32)
   row(t,874,base-80,76,[['dMin',2835.35,2835.82],['dL',2841.84,2842.31],['dPot',2835.74,2838.79],['plus',2842.16,2842.93],['dHalfK',2843.48,2844.72],['dKin',2844.77,2847.71],['dmR',2847.69,2848.41]],.064,0)
   const a=win(t,2839.23,2844.09,.67)
   along(1049,420,1049,505,E(t,2839.27,2840.45),xr,4.37,a,15)
   along(751,671,1524,671,v,W,4)
   mark('dZ',center,750,93,t,2851.71,2853.54)
   const p=win(t,2856.39,2864.57,.97)
   if(p>0){
     letters('potential',1029,427,51,xr,t,2857.63,2860.53,p)
     letters('kinetic',1355,427,51,C,t,2860.27,2862.88,p)
   }
 }
}
function energyBar(t,x,y,frac,p=1,width=510,caption=true){
 const l=x-width/2,r=x+width/2,m=mix(l,r,frac)
 const draw=(x,u,col)=>{if(u>x+.1){c.fillStyle=col;c.fillRect(x,y-12,u-x,24)}}
 scope(p,()=>{
    draw(l,m,xr);draw(m,r,C)
    for(let e of [l,r])line(e,y-21,e,y+21,W,3.4)
    if(caption)letters('total energy',x,y-75,57,W,t,2867.67,2870.81)
 })
}
function phase(t){
 // A normal section of this quadratic problem, in scaled x,p coordinates.
 // The two parts of the same bar are proportional to cos² and sin². The
 // force always points back to equilibrium, including during the aside
 // about omitting signs on the blackboard.
 const a=E(t,2865.18,2867.31),leave=E(t,2971.03,2976.29)
 const x=1441,y=513,rad=217
 const heat=win(t,2902.77,2920.11,1.94)
 const h=Math.PI*.75*(clamp((t-2865.45)/2.16))
 const theta=h+Math.max(0,Math.min(t,2902.76)-2867.61)*.728+Math.max(t-2920.05,0)*.654
 const [r,s]=[Math.cos(theta),Math.sin(theta)]
 const [u,v]=[x+rad*r,y+rad*s]
 const p=E(t,2866,2869.83)
 const active=win(t,2867.78,2902.93,2.15)
 scope(a*(1-leave),()=>{
   along(x-309,y,x+312,y,1,W,3,1,15)
   along(x,y+297,x,y-293,1,W,3,1,15)
   mark('dX',x+353,y,59)
   mark('dMom',x+43,y-288,59)
   ring(x,y,rad,Y,4.09,1-heat,p,0)
   if(active>.001){
      energyBar(t,x,141,r*r,active)
      mark('dPot',x-165,825,58,1,0,1,active)
      mark('dK2',x+164,825,60,1,0,1,active)
   }
   if(p>.001){
      scope(E(t,2867.95,2869.76)*(1-heat),()=>{
         line(u,y,u,v,C,3.3)
         line(x,y,u,y,xr,4.81)
         disk(u,y,7.87,xr);disk(u,v,11.9,Y)
      })
   }
   // When the instructor points back to the simple momentum factor, show
   // its whole distribution at fixed x; no extra random sample is chosen.
   if(heat>0)scope(heat,()=>{
      line(u,y-241,u,y+241,W,3.3)
      const prog=E(t,2904.59,2908.14)
      if(prog>.002){
         c.beginPath()
         for(let j=0;j<=166;j++){
            const dy=-237+474*prog*j/166
            const dx=229*Math.exp(-.5*(dy/74)**2)
            if(j)c.lineTo(u+dx,y+dy);else c.moveTo(u+dx,y+dy)
         }
         stroke(C,5.8)
      }
      disk(u,y,9,xr)
      letters('heat bath',x,119,64,C,t,2903.02,2904.92)
   })
   if(t>=2924){
      const vv=win(t,2924.52,2966.04,1.09)
      const z=win(t,2930.78,2963.87,1.34)
      const dx=-s*137,dy=r*137
      if(Math.abs(dx)>4)along(u,v,u+dx,v,1,C,5.7,vv*Math.min(1,Math.abs(dx)/24),Math.min(18,Math.abs(dx)*.34))
      if(Math.abs(dy)>4)along(u,v,u,v+dy,1,G,5.7,z*Math.min(1,Math.abs(dy)/24),Math.min(18,Math.abs(dy)*.34))
      disk(u,v,11.9,Y)
   }
 })
}
function laws(t,x=491,y=333,scale=1,extra=true){
 const px=431,eq=568,v=737
 slip(x,y,scale,()=>{
   mark('dV',px,324,116,t,2924.16,2925.74)
   mark('dLink',eq,324,88,t,2925.66,2926.13)
   mark('dMom',v,324,110,t,2926.26,2927.87)
   mark('dA',px,571,113,t,2930.89,2932.55)
   mark('dLink',eq,571,88,t,2932.77,2933.92)
   mark('dN',v,507,87,t,2934.16,2935.97)
   along(v-85,571,v+85,571,E(t,2936.01,2936.55),xr,4.51)
   mark('dD',v,636,87,t,2936.61,2938.45)
   if(extra){
      slant(568,627,94,t,2939.47,2940.56,Y,win(t,2939.45,2941.77,.52))
      row(t,585,767,79,[['dF',2945.77,2946.41],['eq',2946.42,2946.87],['dma',2946.95,2948.24]],.19)
      for(let [dt,pt,x,y0,l,col] of [[2928.04,2930.86,v,414,94,C],[2942.59,2944.99,v,414,94,C],[2948.41,2952.02,v,699,172,xr],[2952.1,2955.55,v,699,153,xr],[2955.68,2960.17,px,680,95,G]]){
        if(t>=dt&&t<=pt)slant(x,y0,l,t,dt,dt+.49,col,win(t,dt,pt,.46))
      }
   }
 },570,434)
}
function scene(t){
 if(t<2759.56)initials(t)
 if(t<=2756.47)return
 const r=E(t,2862.31,2867.15)
 const u=E(t,2918.61,2923.79)
 scope(1-u,()=>slip(960-r*362,440,1-.31*r,()=>{
    probability(t)
    if(t>2866.29){
       for(let [a,b,x,y,w,col] of [[2867.77,2873.73,1197,635,571,Y],[2876.19,2880.92,381,364,393,C],[2883.16,2891.44,1197,635,571,Y],[2903.74,2917.62,1461,435,399,C]])if(t>=a&&t<=b)slant(x,y,w,t,a,a+.97,col,win(t,a,b,.8))
    }
 },960,440))
 if(t>2862)phase(t)
 if(t>2922.05){
    const w=E(t,2985.57,2991.29)
    scope(1-w,()=>laws(t,542,440,.99,true))
 }
}
module.exports={scene,data,momentumLaw,laws,energyBar,xr}
