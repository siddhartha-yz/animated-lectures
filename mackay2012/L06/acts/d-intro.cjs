'use strict'
const S=require('./d-kit.cjs'),monty=require('./c-monty.cjs'),{everything}=require('./c-joint.cjs')
const {E,mix,win,scope,letters,dot,row,rule,under,underline,layout,paint,slide,at,channel,trio,W,Y,R,T,G,C,B,V,O,c}=S
async function init(){await monty.init()}
function draw(t){
 if(t<2491.22){
  for(let k=0;k<2;k++)scope(1-E(t,2485.15+k*1.71,2487.30+k*1.93),()=>{
   c.beginPath();c.rect(0,406*k,1920,k?480:406);c.clip();monty.draw(2484.21)
  })
 }
 if(t<2486.53)return
 const toLeft=E(t,2495.21,2499.78)
 const x=mix(960,539,toLeft),y=mix(376,414,toLeft)
 const abandon=E(t,2539.51,2542.73)
 scope(1-abandon,()=>channel(t,x,y,mix(1.16,.91,toLeft)))
 if(t<2496.19)return
 const yes=E(t,2513.14,2517.59)
 const m=E(t,2532.11,2535.81),n=E(t,2540.31,2544.37)
 const result=layout(960,418,107,'dxy eq dpx dyx',.21)
 const cond=layout(1423,mix(275,222,m),113,[['dyx',2497.75,2500.29]])[0]
 const joint=layout(1423,mix(602,505,m),108,[['dxy',2505.66,2507.95]])[0]
 const h=E(t,2553.88,2556.16)
 const current=slide(cond,result[3],n)
 scope(1-h,()=>{
  paint(t,[current])
  under(t,current,2508.71,2510.64,O,.73,win(t,2508.65,2514.29,1.29))
  under(t,current,2545.08,2547.96,O,.73,win(t,2544.98,2550.37,1.16))
  const neg=1-E(t,2511.94,2513.62)
  rule(t,1211,650,1647,552,2507.56,2509.33,R,5.8,neg)
  const take=slide(joint,result[0],n)
  paint(t,[take])
  under(t,take,2517.36,2519.86,G,.69,win(t,2517.26,2526.42,1.18))
  const back=win(t,2513.34,2533.31,1.45)
  everything(1971.55+(t-2514.65)*1.34,1424,767,1.26,back)
  letters('information measures',1424,710,61,T,t,2535.51,2538.48,1-abandon)
  rule(t,1424,577,1424,647,2536.91,2538.09,T,3.8,1-abandon,18)
  let a=result[1],b=result[2]
  at('eq',a.x,a.y,a.s,t,2543.88,2544.93)
  at('dpx',b.x,b.y,b.s,t,2548.76,2550.74)
  under(t,b,2550.48,2551.74,C,.71,1-E(t,2551.88,2552.98))
 })
}
module.exports={init,draw}
