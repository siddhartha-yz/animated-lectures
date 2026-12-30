// Lecture 4, boards 42–45. Start with the exact ends of both previous proofs.
const prev=require('./c-end.cjs')
const {E,win,slip,scope,mix,hand,say,ink,along,slant,under,mark,at,row,paint,layout,length,formal,qdef,zdef,trace,local,W,G,C,Y,V,O}=require('./d-board.cjs')
function earlier(t){
 const up=E(t,2528.08,2531.16)
 scope(1-E(t,2536.63,2539.37),()=>slip(960,442-257*up,1-.57*up,()=>prev.end(2527.50)))
 const v=E(t,2532.71,2536.75)
 scope(win(t,2529.18,2537.64,1.3),()=>{
  say('How to make',502,669,73,W,t,2529.15,2530.03)
  hand('optimal',926,669,.94,t,2529.91,2530.52,G)
  say('symbol codes?',1400,669,74,W,t,2530.38,2531.16)
  slant(927,734,350,t,2530.72,2531.12,G,1-v)
 })
 // His "oh, no" sends us back to the first question he wrote at 559.
 const y=446-238*E(t,2542.3,2547.25)
 scope(1-E(t,2555.49,2558.41),()=>{
  say('How well might a symbol code perform?',960,y,76,W,t,2531.53,2534.25)
  slant(521,y+72,322,t,2533.06,2533.79,Y,1-E(t,2550.24,2553.78))
 })
}
function expected(t){
 const up=E(t,2576.71,2584.42),j=E(t,2621.92,2625.08)
 const r=length(t,960,473-296*up-71*j,116-11*up-29*j,true)
 under(t,r[0],2569.74,2572.28,G)
 under(t,r.at(-1),2579.38,2583.73,G)
}
function ideal(t){
 const v=E(t,2623.63,2628.73)
 const x=1166-206*v,y=490-143*v,s=111-25*v
 scope(1-v,()=>{
  say('Define',401,411,58,W,t,2588.61,2591.16)
  hand('ideal',401,501,.94,t,2591.24,2593.1,G)
  hand('length',401,594,.99,t,2593.21,2595.97,G)
 })
 const r=formal(t,x,y,s,[[2586.91,2588.41],[2596.03,2596.61],[2596.73,2598.34],[2598.47,2600.22],[2618.83,2619.36],[2619.42,2620.57]])
 under(t,r[3],2601.77,2607.57,Y,1.26)
 under(t,r[0],2610.19,2614.49,G,.84)
 under(t,r[3],2647.96,2650.18,Y,1.22)
}
function map(t){
 const a=E(t,2658.35,2662.34)
 const x=910-97*a,y=604-93*a, sz=110-31*a
 mark('ell',x-251+100*a,y,sz,t,2629.12,2629.96)
 const rad=186-89*a, edge=E(t,2634.82,2636.45)
 along(x,y,x+rad,y,edge,W,4.5,1,21-6*a)
 along(x,y,x-rad,y,edge,W,4.5,1,21-6*a)
 mark('q',x+251-100*a,y,sz,t,2636.39,2637.74)
 scope(1-a,()=>{
  trace(1109,506,1109,458,Y,E(t,2647.77,2648.45),4,18,win(t,2647.77,2649.81,.34))
 })
 say('implicit probabilities',1161+150*a,747-238*a,66-15*a,C,t,2653.16,2657.76)
}
function conditions(t,x,y,s){
 local(x-960*s,y-440*s,s,()=>{
   let r=row(t,540,355,100,[['Z',2707.68,2708.38],['le',2708.46,2709.15],['one',2709.28,2709.76]],.16)
   say('for any UD code',1196,355,79,W,t,2710.10,2715.88)
   r=row(t,540,550,100,[['Z',2716.02,2716.60],['eq',2716.62,2717.02],['one',2717.06,2717.62]],.16)
   say('for a complete code',1251,550,79,W,t,2717.78,2722.33)
 })
}
function notes(t){
 const m=E(t,2702.20,2706.5)
 scope(1-E(t,2700.08,2702.16),()=>{
  let v=E(t,2660.07,2662.68)
  scope(1-E(t,2657.82,2660.01),()=>expected(t))
  slip(960,442-188*v,1,()=>{
    ideal(t)
    map(t)
  })
  if(t>2690){
   const a=win(t,2690.04,2697.37,.55),b=win(t,2697.98,2701.74,.45)
   row(t,960,776,85,[['Z',2690.06,2690.48,a+b],['eq',2690.46,2690.72,a],['one',2690.74,2691.19,a]],.16)
   scope(b,()=>{let r=layout(960,776,85,['Z','lt','one'],.16);paint(t,r.slice(1))})
  }
 })
 const d=E(t,2682.27,2685.45),s=114-13*d-8*m
 const x=960-438*d,y=641-100*d-327*m
 const pts=qdef(t,x,y,s,true)
 if(t>2671)under(t,pts[2],2673.17,2676.46,G,.74)
 zdef(t,1380,541-327*m,s)
 if(t>=2705.4)conditions(t,960,572,.97)
}
function draw(t){
 if(t<2558.46)earlier(t)
 if(t<2623.63){
  if(t>2547.16)expected(t)
  if(t>2586.84)ideal(t)
 }else notes(t)
}
module.exports={init:prev.init,draw,conditions}
