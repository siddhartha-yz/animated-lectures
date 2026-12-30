// MacKay III pp.46–47. The upper limit, and hence the exponent, are his approximations.
'use strict'
const {c,W,C,Y,R,V,G,B,E,win,mix,scope,ink,load,mark,at,row,along,line,slant,box}=require('./cInk.cjs')
const {say}=require('./a-pen.cjs')
const proof=require('./d-proof.cjs')
const {coin}=require('./a-coin.cjs')
const T=String.raw
async function init(){
 await load({
   dN:['N',C],dF:['f',Y],dfN:['fN',C],drad:[T`f(1-f)N`,Y],
   dsig:['2.3',Y],cor0:[T`\sqrt{N}`,Y],cor1:[T`\,\times\,\cdots`,Y],
   p530:[T`2^{530}`,G],ticketCost:['1',Y],dnum:['1000',C],df1:['0.1',Y]
 })
}
// Draw a soft, irregularly receding wipe, following the passes with the eraser.
// Even during the pause leave the 99% target on the board.
function wipe(t,a,b,fn){
 if(t>=b)return
 if(t<=a)return fn()
 let p=(t-a)/(b-a),x=1945-1990*p
 c.save();c.beginPath();c.moveTo(0,0);c.lineTo(x,0)
 for(let i=0;i<92;i++)c.lineTo(x+8*Math.sin(i*.7+4.4*t)+12*Math.sin(.13*i-7.2*t),10*i)
 c.lineTo(0,930);c.closePath();c.clip();fn();c.restore()
}
function outer(t){
 if(t<2505.08)wipe(t,2496.97,2504.81,()=>{
   // Shift the two estimates down while he refers to the length and the bias.
   const b=E(t,2476.41,2480.77)
   c.save();c.translate(960,432+126*b);c.scale(1-.183*b,1-.183*b);c.translate(-960,-432)
   proof.draw(2476)
   c.restore()
 })
 const r=E(t,2494.04,2496.39)
 scope(1-E(t,2497.34,2501.82),()=>{
   const n=E(t,2482.6,2484.02)
   mark('dN',694,132,70,t,2480.42,2481.66)
   mark('eq',808,132,68,t,2482.52,2483.1)
   mark('dnum',959,132,68,t,2483.07,2485.1)
   mark('dF',1206,132,71,t,2485.11,2485.79)
   mark('eq',1286,132,68,t,2485.77,2486.29)
   mark('df1',1399,132,68,t,2486.26,2487.05)
 })
}
function eq(t){
 const h=E(t,2534.34,2537.58),q=E(t,2568.35,2572.05),x=960,y=mix(453,327,h)
 let s=1-h*.138
 // First chalk noises after the wipe are the repeated objective and the word "buy".
 const goal=E(t,2490.44,2493.22),left=E(t,2501.69,2504.60)
 const v=1-E(t,2535.16,2538.35)
 if(goal>0)scope(v,()=>{
  mark('p99',mix(262,844,left),mix(132,145,left),82,t,2491.25,2493.41)
  say('chance',mix(464,1113,left),145,63,W,t,2492.29,2494.1,1)
  say('buy',206,454,71,W,t,2507.67,2510.22)
 })
 scope(1-E(t,2568.2,2571.83),()=>{
  c.save();c.translate(x,y);c.scale(s,s);c.translate(-x,-y)
  row(t,560,y,85,[['one',2513.41,2513.96],['plus',2514.03,2514.51],['dots',2514.58,2515.43],['plus',2515.59,2516.01]],.23)
  const a=E(t,2516.14,2517.54),r=E(t,2520.24,2524.63)
  const left=1106-190*r,right=1324+372*r
  ink('M '+(left+48)+' '+(y-148)+' c -75 54 -75 227 0 298',W,5,a)
  ink('M '+(right-48)+' '+(y-148)+' c 75 54 75 227 0 298',W,5,E(t,2517.23,2518.47))
  mark('dN',(left+right)/2,y-65,83,t,2518.32,2519.62)
  const m=E(t,2522.85,2525)
  mark('dfN',mix((left+right)/2,1052,m),y+69,69,t,2520.24,2521.65)
  mark('plus',1166,y+69,63,t,2523.93,2524.78)
  const atRoot=y+67
  ink('M 1312 '+(atRoot+4)+' l 13 -7 l 20 40 l 24 -84 h 228',Y,4,E(t,2524.94,2526.39))
  mark('drad',1485,atRoot+4,58,t,2526.27,2529.78)
  mark('dsig',1250,y+69,54,t,2530.46,2532.73)
  c.restore()
 })
 const y0=mix(723,434,q),expY=y0-86
 // Explicitly read "+ sqrt(N) x ..." as an exponent; the fine dots are his finite-N remainder.
 const z=E(t,2548.85,2552.91)
 let a=mix(565,396,z),b=a+113
 scope(1,()=>{
  if(t<2601.21){at('approx',a,y0,96,t,2537.67,2538.88)
  at('pwr3',b,y0,124,t,2539.24,2540.63)}
  scope(1-E(t,2601.67,2603.65),()=>{
  row(t,b+53,expY,71,[
   ['lectureN',2541.21,2542.55],['lambda',2543.05,2545.25],['dOpen',2545.38,2546.17],['dF',2546.53,2547.65],['dShut',2547.64,2548.11],
   ['plus',2549.65,2551.92],['cor0',2551.88,2554.64],['cor1',2554.72,2556.92]],.075,0)
  slant(956,y0+112,1130,t,2564.05,2564.65,G,1,3.5)
  slant(944,y0+129,1078,t,2564.83,2565.51,G,1,3.4)
  })
 })
}
function cost(t){
 const p=E(t,2581.77,2584.77),u=E(t,2595.25,2599.64)
 scope(1-u,()=>{
   say('lowest possible cost',960,140,73,Y,t,2569.13,2572.83)
   slant(960,216,593,t,2574.66,2576.49,Y,1,3.5)
   if(p>0){
    c.save();c.translate(657-109*E(t,2590.26,2592.53),725)
    ink('M -198 -62 h396 v33 c-25 8 -25 52 0 59 v32 h-396 v-32 c25 -8 25 -52 0 -59 z',C,4,p)
    c.restore()
    say('£',636-109*E(t,2590.26,2592.53),724,69,Y,t,2582.94,2583.77)
    mark('ticketCost',680-109*E(t,2590.26,2592.53),724,69,t,2583.64,2584.36)
   }
   mark('p99',1317,724,84,t,2591.45,2593.31)

 })
}
function number(t,alpha=1){
 const p=E(t,2626.18,2631.23)
 scope(alpha,()=>{
  const x=mix(797,564,p),y=mix(439,135,p),s=mix(135,81,p)
  const g=E(t,2601.89,2604.15)
  at('approx',mix(396,x-212+83*p,g),mix(434,y,g),mix(96,s*.8,g),t,-1,0)
  at('pwr3',mix(509,x-78+29*p,g),mix(434,y,g),mix(124,s,g),t,-1,0)
  mark('r530',x+50-15*p,y-s*.47,s*.61,t,2603.32,2605.36)
  say('tickets',x+409-152*p,y,s*.77,G,t,2605.56,2607.14)
  slant(x+84,y+s*.93,615-248*p,t,2612.41,2615.85,G,win(t,2612.41,2625.87,1.13))
 })
}
function draw(t){
 if(t<2505.18)outer(t)
 if(t<2604.75)eq(t)
 if(t>=2569)cost(t)
 if(t>=2601.21)number(t)
}
module.exports={init,draw,number,wipe}
