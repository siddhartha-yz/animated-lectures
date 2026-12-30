// MacKay L04 35:10. Squeeze a pair of fingers of a water-filled glove.
// The continuous silhouette illustrates the qualitative analogy only.
'use strict'
const S=require('./b-ink.cjs')
const {c,ink,line,label,trace,scope,local,mix,E,win,say,stroke,swipe,rect,fill,box,bits,words,A,B,G,Y,R,W,T,L}=S
const trade=require('./cTrade.cjs')
function picture(t,x,y){
 const show=E(t,2110.42,2112.97)
 const breathe=E(t,2113.72,2117.35)-.7*E(t,2126.91,2130.48)+.7*E(t,2145.17,2148.39)
 const ux=breathe
 const u=ux
 const tick=win(t,2113.21,2118.27,.56)+win(t,2144.67,2148.78,.51)
 const a=-296+136*u,b=-336+119*u,d=-272-55*u,e=-177-67*u
 const h=14*u
 const outer=[
  'M -121 287',
  'C -126 226 -163 224 -196 185',
  'Q -227 150 -254 86',
  'L '+(-345-32*u)+' '+(-21-15*u),
  'C '+(-390-39*u)+' '+(-75-18*u)+' '+(-333-37*u)+' '+(-134-33*u)+' '+(-280-25*u)+' '+(-87-22*u),
  'L -214 -29 C -190 -10 -179 -31 -183 -65',
  'L '+(-206+h)+' '+(a+47),
  'C '+(-211+h)+' '+(a-12)+' '+(-129-h)+' '+(a-21)+' '+(-120-h*.7)+' '+(a+44),
  'L -107 -94 Q -101 -64 -88 -94',
  'L '+(-83+h)+' '+(b+44),
  'C '+(-82+h)+' '+(b-17)+' '+(0-h)+' '+(b-21)+' '+(1-h)+' '+(b+35),
  'L 6 -93 Q 12 -66 25 -94',
  'L '+(42-h*.52)+' '+(d+43),
  'C '+(48-h*.71)+' '+(d-21)+' '+(132+h*.75)+' '+(d-11)+' '+(128+h*.47)+' '+(d+40),
  'L 120 -64 Q 123 -37 141 -67',
  'L '+(163+h*.39)+' '+(e+34),
  'C '+(171+h*.56)+' '+(e-13-h)+' '+(252+2*h)+' '+(e-7-h)+' '+(245+1.8*h)+' '+(e+57),
  'L '+(217+13*u)+' 53 C '+(212+11*u)+' 151 139 193 141 287 Z'
 ].join(' ')
 local(x,y,.92,()=>{
  fill(outer,'#1275AC',show)
  // A single translucent waterline follows the squeeze. The oscillation
  // is damped after each short impulse rather than looping on a held pose.
  if(show>.001){
   const {Path2D}=require('@napi-rs/canvas')
   const response=at=>{const age=Math.max(t-at,0);return 24*Math.sin(age*6)*Math.exp(-1.25*age)}
   const wave=response(2114.72)-response(2116.27)+response(2128.18)+response(2146.19)
   const level=-86-22*u
   const surf='M -422 '+(level-wave)+' C -216 '+(level+65+wave*2)+' 109 '+(level-50-wave*2)+' 309 '+(level+12+wave)
   c.save();c.clip(new Path2D(outer))
   fill(surf+' L 313 331 L -429 331 Z','#17A6CC',.82*show)
   ink(surf,'#7CE7FC',3.6,show)
   c.restore()
  }
  ink(outer,A,5.2,show)
  const p=E(t,2111.84,2113.14)
  ink('M -138 292 Q -142 276 -123 274 L145 274 Q159 274 157 292 Q157 306 141 306 L-123 306 Q-140 305 -138 292',A,5.2,p)
  ink('M -119 290 L 134 290',B,6,p)
  scope(show,()=>{
   // A water-coloured curved seam at the base of each changing digit.
   ink('M -170 113 C -97 131 -42 149 34 135 Q 107 118 150 60',A,4.3,p)
   ink('M -169 144 Q -114 168 -62 167',A,3.2,p)
   for(let [xx,z] of [[-162,a],[-43,b]]){
    trace(xx,z-72,xx,z-18,Y,tick,5.2,22)
   }
   for(let [xx,z] of [[89,d],[212+h,e]]){
    let v=win(t,2115.72,2118.62)+win(t,2146.17,2149.31)
    trace(xx,z-14,xx,z-70,G,v,5.1,21)
   }
  })
 })
}
function draw(t){
 const drift=E(t,2139.91,2144.54)
 const held=1-E(t,2161.84,2165.14)
 const show=E(t,2090.21,2092.39)
 scope(1-E(drift,0,.53),()=>{
  c.translate(471*E(t,2087.05,2091.41)*(1-E(t,2108.51,2111.81)),0)
  trade.compare(t)
  S.put('len',124,716,64,t,2091.01,2091.7)
  for(let j=0;j<4;j++){
   let xx=302+j*175
   S.put('l2',xx,716,70,t,2091.2+j*.27,2091.69+j*.27)
   if(j===1)continue
   let hi=(j===0?win(t,2093.07,2099.46,.59):0)
   swipe(xx,309,76,A,E(t,2095.28,2095.93),hi)
   swipe(xx,153,76,Y,E(t,2096.83,2097.58),hi)
   let a=[2105.49,0,2107.02,2107.7][j]
   const p=E(t,a,a+.91)
   const keep=1-E(t,2127.8,2132.45)
   trace(xx,544,xx,436,j===0?Y:G,p,4.5,16,keep)
   swipe(xx,760,71,A,E(t,2102.1+j*.45,2102.68+j*.45),win(t,2101.7,2105.83,.32))
  }
  say('Uniquely decodable',473,832,56,A,t,2124.57,2127.52)
 })
 scope(held,()=>{
  // Make space as he erases the board, then let the fingers open.
  const step=E(t,2158.55,2163.39)
  picture(t,mix(1443,1017,drift)+556*step,475)
 })
}
module.exports={draw}
