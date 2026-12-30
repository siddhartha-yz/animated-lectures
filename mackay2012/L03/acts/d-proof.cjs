// Factorials and binary entropy, MacKay pp. 1–2 (1.1), (1.13), (1.15–16).
'use strict'
const {c,W,C,G,Y,V,B,R,E,win,mix,scope,ink,row,slant,along,line,layout,load,move,paint,mark,at,label,stroke,box}=require('./cInk.cjs')
const {say,local}=require('./a-pen.cjs')
const series=require('./d-series.cjs')
const T=String.raw
async function init(){
 await series.init()
 await load({
  lectureN:['N',Y],dHH:['H',V],dOpen:'(',dShut:')',d01:['0.1',C],d09:['0.9',G],comma:',',
  r470:['470',C],r530:['530',G],r800:[T`800\text{-ish}`,Y],r500:[T`500\text{-ish}`,Y],
  pred:['2',Y],nf:[T`N!`,C],nrf:[T`(N-r)!`,C],rf:[T`r!`,G],
  lg:T`\log_2`,lambda:[T`H_2`,V],ratio:[T`r/N`,G],
  title1:[T`\mathrm{p.}\,1`,Y],prob:T`P(r\mid f,N)`,middle:[T`f^{\,r}(1-f)^{N-r}`,G]
 })
}
function working(t){
 if(t<2321.67)return
 const p=E(t,2339.84,2342.24),erase=E(t,2383.61,2386.91)
 scope(1-erase,()=>{
  let glow=win(t,2379.41,2385.61,.75)
  const x=mix(587,529,p),y=mix(789,727,p)
  at('approx',x-141,y,79,t,2324.45,2325.36)
  at('pred',x-49,y,79,t,2325.37,2327.76)
  mark('r800',x+86,y-50,48,t,2327.81,2330.20)
  along(x-177,y+14,x+216,y-74,E(t,2364.71,2365.67),R,5.7)
  if(glow>0)scope(glow,()=>{
   at('approx',1000,736,71,t,2379.49,2380.39)
   at('pred',1082,736,71,t,2380.11,2380.82)
   mark('r500',1216,685,52,t,2380.36,2381.97)
   mark('question',1371,711,66,t,2382.11,2382.84)
  })
 })
}
function ratio(t){
 if(t<2342.48)return
 const n=E(t,2407.86,2411.93),toRule=E(t,2426.07,2430.51)
 const x=mix(1364,1259,toRule),y=mix(552,471,toRule)
 const f=1-E(t,2459.69,2463.97)
 scope(f,()=>{
  // Keep the changing fraction in place. The new log and the new approximation
  // enter only after the original factorial division has been read back.
  const u=E(t,2435.24,2438.45)
  {const fx=mix(x,729,u),fy=mix(y,735,u),m=mix(1,.91,u)
   at('nf',fx,fy-76*m,70*m,t,2346.94,2348.31)
   along(fx-195*m,fy,fx+195*m,fy,E(t,2348.59,2349.62),W,4.4)
   row(t,fx,fy+78*m,69*m,[['nrf',2350.15,2353.48],['rf',2353.58,2354.92]],.19)
  }
  // Reference on page 1, before he reads the approximation on the following page.
  const show=win(t,2411.93,2430.72,2.12)
  if(show>0)scope(show,()=>{
    mark('title1',960,660,58,t,2414.45,2416.61)
    say('The binomial distribution',960,772,66,W,t,2419.45,2423.14)
  })
  const swap=win(t,2425.98,2435.29,1.34)
  if(swap>0)scope(swap,()=>{
   row(t,960,738,69,[['prob',2426.52,2427.68],['eq',2427.69,2428.11],['coeff',2428.12,2430.66],['middle',2430.75,2432.94]],.22)
  })
  at('lg',422,735,74,t,2437.71,2439.73)
  row(t,981,735,78,[
   ['approx',2441.28,2442.31],['lectureN',2442.44,2443.72],['lambda',2444.23,2445.99],
   ['dOpen',2445.90,2446.36],['ratio',2446.41,2447.69],['dShut',2447.62,2448.31]
  ],.1,0)
  ink('M 307 602 Q 323 594 380 594 H 1518 Q 1554 594 1555 617 V 856 L 302 856 L 302 597',Y,3.8,E(t,2449.96,2453.47))
 })
}
function draw(t){
 series.draw(t);working(t);ratio(t)
}
module.exports={init,draw}
