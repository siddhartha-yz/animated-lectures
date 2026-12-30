// End of p.62. Keep the map, trace the feedback circuit again as he speaks.
const {c,W,C,T,Y,G,V,R,B,K,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,box,disk,along,fly,
       curve,ring,line,local,letters,ink,hand,slant,M,beam,stroke,layout,paint,move,pulse}=require('./ink.cjs')
const colleges=require('./f-colleges.cjs'),wire=require('./b-wiring.cjs')
async function init(){await colleges.init()}
function wipe(x,y,width,height,a){
 scope(a,()=>{
  c.beginPath();c.rect(x,y,width,height);c.clip()
  colleges.draw(4700.8)
 })
}
function transition(t){
 if(t>4719.66)return
 const lower=1-E(t,4702.36,4705.08)
 wipe(0,0,912,886,lower)
 wipe(912,0,1008,886,1-E(t,4710.02,4712.81))
 const u=1-E(t,4714.47,4716.42)
 if(t>4704.72)scope(u,()=>local(486,449,.884,()=>{
   wire.race(716.84+47.82*ramp(t,4704.79,4711.72))
 }))
}
// The word he repeats after the room goes quiet. Join it in a single hand.
function hubbub(t,x,y){
 const hue=Y,a=4748.53,exit=1-E(t,4752.89,4754.31)
 if(t<=a||exit<=0)return
 const p=win(t,4751.48,4753.01,.35)
 scope(exit,()=>local(x,y,.909+.042*p,()=>{
  c.transform(1,0,-.068,1,0,0)
  hand('hu',-107,0,.91,t,a,a+.535,hue,5.81)
  const b=(x,start)=>local(x,-40,.907,()=>{
   ink('M9 53 C35 14 22 -25 13 32 C5 61 4 76 13 76 Q35 77 41 51 C44 29 25 29 11 64 M41 52 Q50 59 55 48',hue,5.61,E(t,start,start+.334))
  })
  b(-56,a+.483);b(-4,a+.754)
  hand('u',67,.34,.91,t,a+1.014,a+1.283,hue,5.78)
  b(91,a+1.269)
  slant(-1,61,294,t,4751.41,4752.68,Y,p,4.2)
 }))
}
function prompt(t,q){
 if(t<4711.61||t>4851)return
 const rise=E(t,4713.33,4717.92)
 const x=mix(1412,960,rise),y=mix(421,149,rise)
 const size=81
 letters('What is this?',x,y,size,W,t,4712.07,4715.46,1-E(t,4766.73,4769.19))
 if(t>=4747.98&&t<=4754.4)hubbub(t,960,758)
}
module.exports={init,transition,prompt}
