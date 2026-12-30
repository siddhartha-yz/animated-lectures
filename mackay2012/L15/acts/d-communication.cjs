'use strict'
const {c,mix,E,enter,ramp,win,scope,local,rule,line,stroke,curve,arrowPath,box,ring,disk,rect,shape,ink,at,dot,layout,row,letters,load,math,underline,under,W,C,R,Y,G,L,O,B}=require('./ink.cjs')
const {two,three,side}=require('./d-hand.cjs')
const A=require('./b-circuits.cjs')
const D=require('./b-demo.cjs')
const Wt=require('./b-weight.cjs')
const F=require('./c-fit.cjs')
async function init(){
 await A.init();await Wt.init();await D.init();await F.init()
 await load({
  'dp.16':['16',C],'dp.dim':['256',C],'dp.count':['257',O],
  'dp.last':['x_{256}',C],'dp.x':math`\times`,'dp.eq':'=',
  'dp.rate':[math`10\%`,R],'dp.right':[math`90\%`,G],
  'dp.t':[math`\{t_n\}_{n=1}^N`,L],'dp.th':[math`\{\hat{t}_n\}_{n=1}^N`,L],
  'dp.xx':[math`\{\mathbf{x}_n\}_{n=1}^N`,C],
  'dp.ww':[math`\mathbf{w}`,O],'dp.K':['K',C],
  'dp.N':['N',L],'dp.lte':math`\le`,'dp.2K':['2K',C],
  'dp.1':['w_1',O],'dp.seq':[math`,\ldots,`,O],'dp.Kw':['w_K',O],
  'dp.real':math`\in\mathbb R`
 })
}
const paths=[
 [[0,3],[2,1],[5,0],[8,0],[9,2],[9,5],[8,7],[6,9],[3,13],[1,15],[5,15],[9,14],[13,13],[15,12]],
 [[5,0],[10,1],[15,2],[15,4],[9,6],[11,7],[15,9],[14,12],[11,14],[9,15],[0,15]]
]
// Trace only the marked cells. The two isolated dots on the 2 are part
// of the observed specimen, so both remain after the stroke ends.
function order(k,i,j){
 if(!k&&(i===11&&j===9||i===13&&j===6))return .92+(i-11)*.039
 let len=0,d=Infinity,dist=0
 for(let n=1;n<paths[k].length;n++){
  const [x,y]=paths[k][n-1],[u,v]=paths[k][n]
  const a=u-x,b=v-y,h=Math.hypot(a,b)
  const p=Math.max(0,Math.min(1,((i-x)*a+(j-y)*b)/(h*h)))
  const r=Math.hypot(x+a*p-i,y+b*p-j)
  if(r<d){d=r;dist=len+p*h}
  len+=h
 }
 return (k?.997:.897)*dist/len
}
const cells=[two,three].map((d,k)=>d.flatMap((r,j)=>Array.from(r,(v,i)=>v==='#'?[i,j,order(k,i,j)]:null).filter(Boolean)))
function specimen(k,x,y,h,p=1,lattice=0){
 if(p<.001)return
 local(x,y,h/16,()=>{
  const u=E(p,0,.23)
  const paper='#EDF6FC'
  box(-8*u,-8*u,16*u,16*u,paper)
  if(lattice>0){
   for(let i=1;i<16;i++){
    const start=.018*i
    const a=E(lattice,start,start+.443),b=E(lattice,start+.234,start+.697)
    if(a>.005)line(i-8,-8,i-8,-8+16*a,'#89A7BC',.044)
    if(b>.005)line(-8,i-8,-8+16*b,i-8,'#89A7BC',.044)
   }
  }
  for(const [i,j,o] of cells[k]){
    const w=.931*E(p,.174+.727*o,.273+.727*o)
    if(w>.001)box(i-7.5-w/2,j-7.5-w/2,w,w,'#070C12')
  }
 })
}
function pattern(x,y,h,p=1){
 if(p<.001)return
 local(x,y,h/16,()=>{
  const q=E(p,0,.31)
  box(-8*q,-8*q,16*q,16*q,'#738899')
  for(let i=0;i<16;i++){
   for(let j=0;j<16;j++){
    const u=side[j][i],d=.016*(i+j)
    const a=Math.abs(u)/17*.966*E(p,.239+d,.52+d)
    if(a<=.001)continue
    box(i-7.5-a/2,j-7.5-a/2,a,a,u<0?'#000':W)
   }
  }
 })
}
function previous(t){
 F.input(t,{w:F.result(40000,1),show:1})
 at('cf.penalty',960,55,58)
}
function rewind(t){
 enter(t,2526.4,2528.71,previous,()=>D.doubled(1661.8),1)
}
function samples(t){
 const a=E(t,2556.81,2559.16)
 const b=E(t,2569.64,2573.76)
 const d=E(t,2584.31,2586.1),h=E(t,2584.3,2585.17)
 const u=win(t,2557.97,2570.96,1.33)
 const y=427-a*46+b*48
 const left=584-202*b+376*(1-E(t,2537.09,2539.89))-68*win(t,2572.28,2584.59,1.36),span=565-34*a-63*b-94*d
 specimen(0,left,y,span,ramp(t,2533.39,2538.44),u)
 const appear=1-E(t,2569.53,2572.46)+E(t,2585.43,2587.35)
 scope(appear,()=>specimen(1,1336+202*b,y,span,ramp(t,2538.31,2543.3),u))
 scope(u,()=>{
   const w=span/2
   for(let k=0;k<2;k++){
    const X=k?1336:left
    const edge=y+w+44
    rule(t,X-w,edge,X+w,edge,2558.51,2560.14,C,3.87)
    for(let i=0;i<=16;i++){
     const p=X-w+span*i/16,sz=i%4?5:11
     rule(t,p,edge-sz,p,edge+sz,2558.55+i*.078,2559.37+i*.078,C,3.1)
    }
   }
   row(t,960,786,71,[
    ['dp.16',2559.16,2560.27],['dp.x',2560.28,2560.92,.238],
    ['dp.16',2560.86,2561.57,.226],['dp.eq',2561.66,2562.29,.31],
    ['dp.dim',2562.22,2563.85,.33]
   ])
 })
 if(t>2571.7&&h<1){
  scope(1-h,()=>{
   for(const [i,[key,Y0]] of [['bn.x1',238],['bn.x2',348],['bn.dots',474],['dp.last',611]].entries()){
    const a=2574.61+i*.355
    at(key,833,Y0,69,t,a,a+.595)
    if(i===2)continue
    rule(t,949,Y0,1254,434,a+.113,a+.71,W,4.94)
   }
   rule(t,1164,191,1254,434,2576.99,2577.74,O,5.33)
   at('bs.input',1136,126,58,t,2576.87,2577.63)
   rule(t,1322,434,1576,434,2579.73,2580.55,W,5.1,1,18.91)
   at('bn.y',1645,434,89,t,2580.33,2581.15)
   A.unit(t,1254,434,68,G,2572.62,2574.39,7.7)
   at('dp.count',1006,758,68,t,2577.12,2578.71)
   letters('weights',1183,759,67,O,t,2578.58,2579.71)
  })
 }
 if(d>.001){
  const q=E(t,2585.03,2588.35)
  pattern(960,424,544,q)
  at('dp.ww',960,78,78,t,2585.91,2587.31)
  const u=E(t,2594.33,2596.29)
  letters('Error rate',861-235*u,789,55,W,t,2588.63,2590.85)
  at('dp.rate',1070-235*u,789,61,t,2591.57,2592.99)
  at('dp.right',1101,789,61,t,2595.71,2596.55)
  letters('right',1254,789,55,G,t,2596.49,2597.46)
  underline(t,1177,840,321,2597.37,2598.33,G,4,win(t,2597.34,2600.2,.47))
 }
}
function arrowLink(t,x,y,u,v,a,b,h=0,col=W){
 rule(t,x,y,u,v,a,b,col,4.27+h*2.5,1,17.21)
}
function communication(t){
 const lift=E(t,2615.91,2622.57)
 const f=win(t,2624,2668.19,3.45)
 const q=E(t,2684.27,2693.19)
 const y=320-87*lift+16*f-35*q
 const x=1254
 const y2=y+242-23*q
 const mark0=win(t,2626.86,2633.47,1.15)
 const mark1=win(t,2652.76,2656.93,.73)+win(t,2774.42,2780.47,.76)
 const mark2=win(t,2658.09,2663.42,.72)+win(t,2665.26,2671.61,.61)+win(t,2772.66,2776.45,.61)
 const mark3=win(t,2707.51,2719.77,1)
 const mark4=win(t,2727.79,2733.66,.66)
 const mark5=win(t,2722.83,2726.45,.64)
 at('dp.t',215,y,69+7*mark4,t,2610.88,2613.16)
 arrowLink(t,349,y,470,y,2612.32,2613.97,mark4)
 letters('Learning',625,y-38,59,G,t,2613.54,2614.98)
 letters('algorithm',625,y+38,59,G,t,2614.67,2616.57)
 underline(t,625,y+92,253,2723,2724.11,G,4,mark5)
 arrowLink(t,779,y,911,y,2616.44,2617.21)
 at('dp.ww',975,y,83,t,2616.99,2617.65)
 const tx=mix(975,x,E(t,2652.76,2655.79))
 arrowLink(t,1042,y,1188,y,2617.58,2618.53,mark1)
 at('dp.ww',x,y,83,t,2618.47,2619.23)
 if(mark1>0&&t<2657){
   const p=win(t,2652.69,2656.22,.76)
   at('dp.ww',tx,y-104,64,t,2652.77,2653.42,p)
 }
 arrowLink(t,1323,y,1532,y,2619.18,2620.47,mark2)
 at('dp.th',1699,y,69+6*(mark0+mark2),t,2620.32,2622.21)
 underline(t,1699,y+92,214,2627.21,2628.56,L,4,mark0)
 for(let i=0;i<2;i++){
  const X=i?x:625,a=2621.19+i*.86
  at('dp.xx',X,y2,66+7*mark3,t,a,a+1.76)
  const pulse=win(t,i?2663.1:2639.18,i?2666.51:2644.97,.91)
  arrowLink(t,X,y2-76,X,y+(i?60:92),a+.85,a+1.82,mark3+pulse,C)
  underline(t,X,y2+78,218,2663.16,2664.59,C,4.01,win(t,2663.07,2668.24,.37))
 }
 letters('Chapter 40',957,699,58,O,t,2620.18,2623.81,1-E(t,2633.22,2635.91))
 if(t>=2636.36&&t<2671.36){
   const alpha=win(t,2636.41,2671.21,2.37)
   const j=E(t,2646.66,2651.1)
   const m=0
   const r=E(t,2652.21,2654.29)
   scope(alpha,()=>{
     for(let k=0;k<2;k++){
      specimen(k,524+k*202,710,160,E(t,2638.2+1.16*k,2641.77+1.16*k))
      specimen(k,1153+k*202,710,160,E(t,2662.79+.688*k,2664.48+.688*k))
     }
     const X=mix(973,1254,m)
     const Y0=mix(701,431,j)-25*m
     scope(1-r,()=>pattern(X,Y0,166-58*j,E(t,2644.82,2647.93)))
     at('dp.count',892,115,55,t,2646.83,2648.32,1-E(t,2650.55,2652.33))
     letters('weights',1048,115,51,O,t,2648.09,2649.48,1-E(t,2650.55,2652.33))
   })
 }
}
function capacity(t){
 communication(t)
 const a=E(t,2703.41,2707.03)
 const b=E(t,2744.88,2747.32)
 const show=1-E(t,2756.13,2758.64)
 if(t>2685.94){
  const y=689-72*a-22*b
  local(960,y,1-.17*a,()=>{
    const h=1-E(t,2735.29,2737.72)
    letters('How many',-323,0,72,W,t,2691.92,2692.88,h)
    letters('bits',-61,0,72,R,t,2692.83,2693.34,h)
    letters('can a neuron learn?',318,0,72,W,t,2693.27,2695.18,h)
    letters('Chapter 40',2,121,55,O,t,2699.13,2700.92,win(t,2698.96,2707.38,1.3))
   })
  letters('general position',946,756,60,C,t,2709.51,2712.44,win(t,2709.41,2736.21,1.21))
  underline(t,948,807,373,2716.91,2718.48,C,4,win(t,2716.7,2722.73,.68))
 }
 if(t<2736)return
 const k=E(t,2745.96,2750.46)
 const z=E(t,2756.21,2759.93)
 const ring1=win(t,2798.92,2807.7,.83)
 const spans=E(t,2774.53,2777.54)
 const phrase=E(t,2780,2783.3)
 const deck=mix(681,727,k)
 const countX=960-369*k
 scope(1-z,()=>{
   row(t,countX,deck,88-k*14,[['dp.N',2738.33,2739.42],['dp.lte',2740.32,2741.49,.34],['dp.2K',2741.44,2744.17,.34]])
   letters('random binary labels',1107,deck,60,W,t,2752.61,2755.59)
   letters('A single neuron with',579,574,50,W,t,2748.27,2749.69)
   at('dp.K',846,574,52,t,2749.6,2750.09)
   letters('inputs can almost certainly memorize',1295,574,50,W,t,2750.09,2753.75)
 })
 if(t>2756.21){
  scope(z,()=>{
   row(t,962-55*spans+124*E(t,2807.62,2809.94),578,71,[['dp.1',2760.94,2761.69],['dp.seq',2761.62,2762.41,.044],['dp.Kw',2762.39,2764.04,.055],['dp.real',2764.58,2766.13,.29,1-spans]])
   underline(t,950,658,278,2768.42,2770.49,O,4,win(t,2768.19,2775.57,.71))
   letters('two bits',802,759,77,R,t,2777.45,2778.54)
   letters('per connection',1203,759,77,W,t,2778.47,2780.23)
   if(spans>0){

    const yy=578
    const u=win(t,2790.45,2799.21,.66)
    rule(t,1105,yy,1232,yy,2790.81,2792.68,W,4,u,16.34)
    at('dp.2K',1329,yy,71,t,2793.98,2795.86,u)
    letters('rule of thumb',1286,yy,56,Y,t,2780.24,2783.46,win(t,2780.17,2790.78,.86)+win(t,2800.78,2808.41,.91))
   }
   underline(t,1068,828,854,2804.32,2806.66,Y,4,win(t,2804.23,2808.62,.79))
  })
 }
}
function draw(t){
 enter(t,2610.78,2612.78,
  t=>enter(t,2533.05,2535.17,rewind,samples,1),capacity,1)
}
module.exports={init,draw,pattern,specimen}
