// pp. 52–54. Reproduce the order on the board, including the
// previously missing base, the zeros, and the two surprising ticks.
// The count in the last row is the teacher's chalked six.
const {W,c,K,Y,C,V,G,T,R,E,M,mix,win,pulse,ramp,mark,at,load,geom,row,layout,paint,move,along,
       scope,slant,ink,hand,letters,underline,fly,arc,local,line,disk,ring,tau,curve}=require('./ink.cjs')
const A=require('./d-four.cjs'),B=require('./d-ternary.cjs'),D=require('./d-cards.cjs')
const tags=['omega','A','B','C','D','E','Z'],ys=[85,211,329,445,558,673,793]
async function init(){
 let map={domega:[M`\omega`,C],dVote4:['4',W],dVote6:['6',W],
   d2base:['2',V],d3:['3',V],dLog:[M`\log`,V],dLog3:[M`\log 3`,V],
   dBh:[M`H_2\big(\tfrac13\big)`,Y],dBhf:[M`H_2\big(\tfrac12\big)`,T],
   dThird:[M`\tfrac13`,T],d23:[M`\tfrac23`,Y],dHalf:[M`\tfrac12`,W],
   dTimes:M`\times`,dPlus:'+',d1G:['1',G],d0T:['0',T],d1T:['1',T],
 }
 for(const q of 'ABCDEZ')map['dv'+q]=['\\mathrm{'+q+'}',C]
 await load(map)
}
function question(t){
 const u=E(t,2486.93,2491.48)
 B.diagram(t,mix(489,442,u),mix(428,447,u),1-.16*u)
 B.prior(t,mix(1353,442,u),98,69)
 const vanish=1-E(t,2486.41,2489.57)
 if(vanish>.001){
  B.solution(t,1349,619,1,vanish)
  scope(vanish,()=>D.demonstrate(2484))
 }
 row(t,489-47*u,799,68,['ni','dQ'],.24)
}
function check(x,y,t,a,col=G,alpha=1){
 ink('M '+(x-23)+' '+(y+1)+' l 16 23 q 13 -31 36 -57',col,6,ramp(t,a,a+.67),alpha)
}
function ballots(t){
 const stable=1-E(t,2554.64,2557.03)
 const shift=E(t,2556.64,2560.98)
 const tighten=E(t,2596.18,2603.82)*(1-E(t,2643.29,2645.65))
 const release=E(t,2645.19,2649.49)
 const clear=1-E(t,2643.72,2645.34)
 const v=[
  [2496.83,2498.79],[2488.01,2490.83],[2489.38,2492.06],[2491.03,2493.38],
  [2492.36,2494.37],[2493.72,2495.98],[2496.37,2498.82]
 ]
 const sweep=[[2496.67,2500.16],[2502.69,2514.99],[2515.99,2520.94],[2521.27,2524.21],
    [2524.33,2527.51],[2527.54,2531.39],[2534.39,2538.42]]
 const tallies=[null,['dZero',2515.25],['dVote4',2520.37],['dZero',2523.52],
   ['dO',2526.74],['dZero',2530.15],['dVote6',2538.06]]
 for(let i=0;i<tags.length;i++){
   const tag=tags[i],main=i===1||i===2
   const alpha=main?1:stable
   if(alpha<.001)continue
   const [a,b]=v[i]
   const x=972+(main?44*shift:0)
   const y=mix(mix(ys[i],i===1?257-68*tighten:570-144*tighten,shift),415,release)
   const sz=64
   const p=win(t,...sweep[i],.62)
   const xx=mix(x+94,i===1?874:1386,release)
   scope(alpha,()=>{
    mark(i?'dv'+tag:'domega',x,y,62,t,a,a+.83,clear)
    along(x-105,y,x-58,y,E(t,sweep[i][0],sweep[i][0]+.58),Y,3.8,p,16)
    const u=win(t,2531.18,2533.58,.76)
    if(!i||i===6){
      const words=i?'Don’t know':'Something else'
      letters(words,xx,y,53,W,t,a+.4,b,1,{align:'left'})
      if(i===0)slant(xx+166,y+43,334,t,2531.23,2531.89,Y,u)
    }
    if(i===1){
      // A. He adds the 2 under "log" after saying "base two".
      const u=E(t,2507.52,2509.41)
      const terms=row(t,xx,y,sz,[['dLog',a+.31,a+1.38],['d3',a+1.04,a+1.52,1,.16+.31*u],
        ['dSub',a+1.25,a+1.79,1,.21],['dBh',a+1.47,b]],.21,0)
      mark('d2base',terms[0].r+.16*sz,y+.42*sz,42,t,2509.15,2510.28)
      slant((terms[0].l+terms[1].r)/2,y+60,terms[1].r-terms[0].l,t,2563.83,2564.91,V,1-E(t,2565.21,2566.43))
      underline(terms[3],t,2568.72,2570.69,2573.41,Y,4,24)
    }
    if(i===2){
      const terms=row(t,xx,y,sz,[['d1G',a+.36,a+1],['dSub',a+.84,a+1.27],['dThird',a+1.08,a+1.83],
       ['nq',a+1.52,a+2.04],['d23',a+1.86,b]],.23,0)
      underline(terms[0],t,2593.66,2595.07,2598.4,G)
      underline(terms[2],t,2640.45,2641.68,2643.92,T,4,25)
    }
    if(i===3||i===4)row(t,xx,y,sz,[['dLog3',a+.4,a+1.36],['dSub',a+1.03,a+1.58],[i===3?'dThird':'dO',a+1.37,b]],.23,0)
    if(i===5)row(t,xx,y,sz,[['dHalf',a+.42,a+1.24],['dLog3',a+1.05,b]],.16,0)
    const m=tallies[i]
    if(m&&stable>.001)mark(m[0],1658,ys[i],60,t,m[1],m[1]+.61,main?stable:1)
    if(main)check(x-65,y,t,i===1?2550.02:2551.18,G,clear)
   })
 }
 const joint=1-E(t,2555.64,2558.97)
 scope(joint,()=>{
   ink('M 1710 154 q 27 0 27 29 v 54 q 0 26 23 33 q -23 4 -23 36 v 56 q 0 24 -27 24',
       G,4.1,ramp(t,2553.65,2554.49))
   check(1807,269,t,2554.59)
 })
 if(shift>.001)scope(clear,()=>proof(t,tighten))
 if(release>.002){
  // Place the two actual quantities side by side, retaining their colours.
  for(let yy of [407,423])along(1311,yy,1361,yy,E(t,2648.45,2649.45),W,4.4)
  mark('ni',1280,247,74,t,2646.66,2648.81)
 }
}
function proof(t,h){
 const l=919
 const r1=row(t,l,122-49*h,56,[
  ['ni',2556.49,2557.76],['nq',2557.33,2558.13],['dHX',2557.88,2559.37],
  ['dSub',2558.87,2559.46],['dHXY',2559.39,2561.34]],.205,0)
 const r2=row(t,l,433-141*h,56,[
  ['ni',2581.07,2582.23],['nq',2581.67,2582.57],['dHY',2582.14,2583.74],
  ['dSub',2583.09,2584.01],['dHYX',2583.82,2585.45]],.205,0)
 underline(r1[2],t,2561.87,2563.74,2565.67,V,4,18)
 underline(r1[4],t,2565.43,2567.65,2572.37,Y)
 underline(r2[2],t,2584.01,2585.63,2596.98,G)
 underline(r2[4],t,2598.11,2601.13,2606.41,T)
}
function left(t){
 const caseA=win(t,2607.05,2614.58,1.11)
 const caseC=win(t,2615.91,2622.71,1.23)
 const caseB=win(t,2623.77,2635.36,1.72)
 const dim=win(t,2565.81,2574.97,2.05)*.72
 const move=E(t,2557.55,2565.44)
 const sc=.84-.12*move
 const upper=E(t,2584.47,2588.98)
 B.diagram(t,442,447-48*move-46*upper,sc,{exclude:dim,trace:[caseA,caseC,caseB,caseB]})
 B.prior(t,442,98-19*upper,69)
 const a=1-E(t,2554.12,2556.79)
 scope(a,()=>row(t,442,799,68,['ni','dQ'],.24))
 B.solution(t,505,733,.86,win(t,2564.98,2582.46,2.33))
 if(upper>.001)scope(upper,()=>{
   const matching=[caseA,caseB,caseC]
   for(let i=0;i<3;i++){
     const x=442+(i-1)*250
     const w=matching[i]
     const fade=1-.74*(Math.max(...matching)-w)
     scope(fade,()=>{
      mark('da'+i,x,635,58)
      D.pair(i,x,758-10*w,.61+.05*w)
     })
   }
   // Colour is the observation. On the right, each term keeps its
   // original place, even though the lecturer compares a, c, b.
   const hint=win(t,2592.97,2598.59,1.47)
   scope(hint,()=>{
     for(let j=0;j<2;j++){
       const y=353+(j-.5)*299.52
       mark('dHlf',741,y,59,t,2594.21+.49*j,2595.65+.49*j)
     }
   })
 })
}
function brace(t,l,r,y,a,b,col){
 const mid=(l+r)/2
 ink('M '+l+' '+y+' q 3 15 66 15 H '+(mid-34)+' q 27 0 34 19 q 6 -19 34 -19 H '+(r-66)+' q 63 0 66 -15',
     col,3.8,ramp(t,a,b))
}
function expand(t){
 const s=61,x=1345,y=581
 const q=row(t,x,y,s,[
  ['dThird',2606.23,2607.74],['dTimes',2607.81,2608.56],['d0T',2611.59,2612.54],['dPlus',2614.25,2615.09],
  ['dThird',2623.21,2624.95],['dBhf',2629.54,2633.69,1,.10],
  ['dPlus',2629.16,2629.76],['dThird',2615.02,2616.48],['dTimes',2616.38,2616.94],['d0T',2619.59,2620.87]],.136)
 brace(t,q[0].l,q[9].r,y+85,2636.41,2637.85,T)
 const k=layout(919,292,56,['ni','nq','dHY','dSub','dHYX'],.205,0)[4]
 brace(t,k.l-4,k.r+4,345,2635.08,2636.22,T)
 row(t,x,y+198,62,[['dThird',2637.91,2638.93],['dTimes',2638.84,2639.27],
    ['d1T',2639.24,2639.81],['nq',2639.86,2640.44],['dThird',2640.28,2641.81]],.20)
}
function draw(t){
 if(t<2491.48)question(t)
 else left(t)
 if(t>=2487.92)ballots(t)
 if(t>=2606.01)scope(1-E(t,2641.83,2643.33),()=>expand(t))
}
module.exports={init,draw,left,ballots}
