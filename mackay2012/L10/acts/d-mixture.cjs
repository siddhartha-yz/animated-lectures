'use strict'
// p.44. Keep his order: reserve the slots for weights, add the two
// exponential terms first, then insert the weights and finally the cases.
// The finite-window sketch is reproduced as chalked, not evaluated.
const {c,E,win,mix,scope,math,load,layout,paint,row,at,under,rule,underline,line,disk,stroke,letters,label,hand,curve,tip,ink,rgb,C,T,G,Y,W,R,L,V,B,O,wrap}=require('./chalk.cjs')
const P=require('./d-prior.cjs'),S=require('./c-sum.cjs')
async function init(){
 await P.init()
 await load({
  'dm.zero':'0','dm.a':'a','dm.plus':'+','dm.one':'1',
  'dm.range':[math`x\in(a,b)`,C],
  'dm.pos':[math`\pi_i>0`,T],'dm.half':[math`\frac12`,Y],
  'dm.H1':[math`H_1`,L],'dm.H2':[math`H_2`,L],
  'dm.L1':[math`\lambda_1`,Y],'dm.L2':[math`\lambda_2`,O],
  'dm.to':math`\longrightarrow`,
 })
}
function term(t,j,x,y,s){
 const u=j===1
 const [a,b,d,e,f,g,h,k,pi,pend]=u?[2780.71,2781.54,2782.23,2783.36,2783.86,2785.27,2786.19,2787.95,2795.86,2796.87]:[2790.58,2791.4,2792.23,2792.69,2792.96,2793.84,2794.54,2795.31,2797.66,2799.38]
 at('cb.e',x-s*.92,y-.84*s,s*1.27,t,a,b)
 at('cb.-',x-s*.135,y-1.52*s,.79*s,t,b,d)
 at('cb.x',x+s*.816,y-2.06*s,.812*s,t,d,e)
 rule(t,x+.21*s,y-1.53*s,x+1.43*s,y-1.53*s,e,f,W,3.27)
 at('dm.L'+j,x+s*.825,y-1.007*s,s*.728,t,f,g)
 rule(t,x-1.51*s,y,x+1.64*s,y,g,h,W,3.98)
 at('dm.L'+j,x,y+.868*s,s*.99,t,h,k)
 at('dh.pi'+j,x-2.21*s,y,s,t,pi,pend)
 const w=u?win(t,2850.23,2853.14,.53):win(t,2852.98,2855.63,.36)
 underline(t,x-2.21*s,y+s*.78,1.09*s,2849.96,2850.83,u?Y:O,4.55,w)
}
function model(t){
 const u=win(t,2767.56,2769.34,.41)+win(t,2832.79,2835.56,.48)+win(t,2861.73,2866.22,.66)
 const w=win(t,2769.19,2772.29,.56)+win(t,2835.19,2838.27,.57)
 const shift=E(t,2774.36,2779.19)
 const p=P.cond(t,mix(960,690,shift),mix(413,156,shift),mix(101,78,shift),'x | L1 , L2 , pi1 , pi2 , H',2750.76,2773.25,{
    index:2,subAt:2771.95,subEnd:2772.92,
    detail:[[2750.19,2752.04],[2754.23,2755.69],[2755.87,2756.82],[2757.36,2758.36],[2758.48,2758.68],[2758.67,2759.53],[2759.6,2759.79],[2762.25,2763.63],[2763.67,2763.92],[2763.96,2765.12],[2765.13,2765.44],[2760.29,2761.59],[2772.45,2773.41]]})
 for(const j of [0,1]){
  under(t,p[3+j*2],2767.44+j*.08,2768.31+j*.11,j?O:Y,.746,u)
  under(t,p[7+j*2],2769.15+j*.17,2770.29+j*.13,j?O:Y,.746,w)
 }
 at('cb.eq',222,480,79,t,2779.17,2780.34)
 term(t,1,660,483,78)
 at('dm.plus',866,480,75,t,2789.86,2790.65)
 term(t,2,1157,483,78)
 const a0=1-E(t,2822.42,2823.77)
 scope(a0,()=>row(t,1524,153,63,[['dm.a',2805.65,2806.49],['cb.eq',2806.42,2807.17],['dm.zero',2807.15,2807.77]],.13,.5))
 rule(t,1428,186,1627,117,2821.97,2822.67,R,4.31,a0)
 ink('M 438 307 C 380 362 374 514 439 626',W,4.21,E(t,2812.31,2813.81))
 ink('M 1336 307 C 1396 385 1393 541 1336 626',W,4.21,E(t,2814.76,2816.28))
 at('dm.range',1619,483,63,t,2819.88,2825.34)
 ink('M 360 279 C 306 284 330 511 300 517 C 330 520 305 749 361 754',W,4.79,E(t,2827.42,2829.56))
 at('dm.zero',613,701,81,t,2826.92,2827.57)
 letters('otherwise',1624,699,65,W,t,2828.9,2831.24)
 const a=2837.69
 const s=49
 row(t,1545,85,s,[['dh.pi1',a,2838.47],['dm.plus',2838.5,2839.04],['dh.pi2',2839.04,2839.79],['cb.eq',2839.78,2840.27],['dm.one',2840.24,2840.83]],.12)
 at('dm.pos',1545,170,s,t,2840.94,2842.66)
 row(t,1545,278,57,[['dh.pi1',2845.39,2846.34],['cb.eq',2846.41,2847.05],['dm.half',2847.06,2848.62]],.15)
 wrap(t,1545,278,226,129,2854.43,2856.18,Y,1,3.85)
}
function counts(t){
 const v=1-E(t,2871.99,2874.21)
 if(v>.001)scope(v,()=>{
  row(t,610,819,57,[['dm.H1',2866.23,2866.86],['dm.to',2866.76,2867.26],['cb.λ',2867.21,2867.59]],.32)
  row(t,1254,819,57,[['dm.H2',2867.64,2868.01],['dm.to',2868.04,2868.46],['dh.L1',2868.41,2868.91],['dh.comma',2868.89,2869.05,0],['dh.L2',2869.02,2869.58,.08]],.32)
 })
}
function board(t){
 const shift=E(t,2864.55,2867.93)
 c.save();c.translate(960,420-shift*35);c.scale(1-.145*shift,1-.145*shift);c.translate(-960,-420)
 model(t)
 c.restore()
 counts(t)
}
function draw(t){
 if(t<2749.74)return P.draw(t)
 if(t<2752.41)return S.pan(E(t,2749.74,2752.41),()=>P.prior(t),()=>board(t))
 board(t)
}
module.exports={init,draw,board,counts}
