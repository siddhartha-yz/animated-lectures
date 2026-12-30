// MacKay 2012, L03. Number of tickets on each line and their sum, 2112–2212.60.
'use strict'
const {c,W,C,Y,G,R,V,B,E,mix,scope,win,ink,line,brace,load,layout,move,paint,row,mark,along,label}=require('./cInk.cjs')
const {say}=require('./a-pen.cjs')
const T=String.raw
async function init(){
 let g={
   one:['1',G],mille:['1000',G],dots:T`\cdots`,plus:'+',eq:'=',
   question:['?',Y],guess:[T`2^{100}`,V],approx:T`\approx`,
   limit:[T`r_{\max}`,Y],r:['r',Y],close:['120',Y],
   mean:['100',G],zero:['0',C],bit1:['1',Y]
 }
 for(let k of [0,1,2,100,101,120,121,122,123]) {
  g['r'+k]=[String(k),Y]
  g['choose'+k]=['\\binom{1000}{'+k+'}',k===100?C:G]
 }
 await load(g)
}
const step=(k,t)=>E(t,k,k+1.21)
// A partial answer, never an asserted equality. Parent d can reuse independently.
function guess(t=2212.6,x=960,y=737,size=85,alpha=1){
 scope(alpha,()=>{
  row(t,x,y,size,[
    ['approx',2185.04,2185.7],['guess',2185.74,2187.42],['question',2187.54,2188.75],['question',2192.17,2193.13]
  ],.25)
  const p=E(t,2193.3,2195)
  if(p) {
   c.save();c.translate(x,y);c.scale(size/85,size/85)
   ink('M120 -85 Q235 -93 235 -45 L235 52 Q235 83 192 81 L-192 81 Q-237 83 -237 40 L-237 -47 Q-237 -88 -185 -86 L176 -85',Y,4,p)
   c.restore()
  }
 })
}
function terms(t=2212.6,x=960,y=435,size=61,limit=120){
 const z=limit==null?120:limit
 const more=E(t,2173.96,2176.44)
 const A=layout(x,y,size,[
  ['one',2126.2,2126.95],['plus',2168.42,2169.03],['mille',2131.75,2133.57],['plus',2169.38,2170.22],
  ['choose2',2137.74,2141.39],['plus',2170.64,2171.37],['dots',2145.38,2146.47],['plus',2172.26,2173.3],['choose120',2152.51,2158.51]
 ],.29)
 const B=layout(x,y,size,[
  ['one',2126.2,2126.95],['plus',2168.42,2169.03],['mille',2131.75,2133.57],['plus',2169.38,2170.22],
  ['choose2',2137.74,2141.39],['plus',2170.64,2171.37],['dots',2145.38,2146.47],
  ['plus',2179.23,2179.96],['choose100',2176.03,2179.21],['plus',2180.26,2180.99],['dots',2181.02,2182.48],
  ['plus',2172.26,2173.3],['choose'+z,2152.51,2158.51,limit==null?0:1]
 ],.29)
 let out=B.map((slot,i)=>i>=7&&i<=10?slot:move(A[i>=11?i-4:i],slot,more))
 out[12]={...out[12],k:'choose'+z,u:limit==null?0:1}
 return out
}
function sum(t=2212.6,x=960,y=435,size=61,alpha=1,limit=120){
 const p=terms(t,x,y,size,limit)
 scope(alpha,()=>paint(t,p))
 return p
}
function top(t=2212.6,alpha=1){
 scope(alpha,()=>{
  say('Number of tickets bought',960,149,68,W,t,2160.85,2166.14)
  mark('eq',960,276,72,t,2166.4,2167.12)
 })
}
function end(t=2212.6){top(t);sum(t);guess(t)}
const xs=[281,688,1095,1350,1623],keys=['r0','r1','r2','dots','close']
function guide(t){
 const tall=E(t,2159.52,2162.17),view=1-tall
 scope(view,()=>{
   mark('r',125,212,72,t,2114.47,2114.95)
   for(let i=0;i<5;i++)mark(keys[i],xs[i],212,68,t,2115.14+.4*i,2115.64+.4*i)
   along(93,290,1815,290,E(t,2115.04,2117.5),B,3)
 })
 const r=terms(t)
 const ts=[[2124.3,2127.3],[2127.31,2135.1],[2135.2,2144.86],[2145.12,2147.2],[2146.68,2159.27]]
 const pieces=[0,2,4,6,12]
 let u=E(t,2158.78,2162.25)
 for(let j=0;j<5;j++){
  const p=r[pieces[j]],x=mix(xs[j],p.x,u),y=mix(510,p.y,u)
  paint(t,[{...p,x,y,size:mix(83,p.size,u)}])
  const [a,b]=ts[j],f=win(t,a,b,.42)
  along(xs[j],330,x,377,E(t,a,a+.57),Y,4.2,f,16)
 }
 const read=[2169.03,2169.66,2170.28,2171.81,2172.55,2173.97]
 if(t>=2168.42){
  paint(t,r.filter((p,i)=>!pieces.includes(i)))
  for(let i=0;i<5;i++){
   const v=win(t,read[i]-.15,read[i+1]+.16,.19),slot=r[pieces[i]]
   along(slot.l,543,slot.r,543,v,C,4,v)
  }
 }
 const g=win(t,2177,2185.32,.83)
 scope(g,()=>{
  const slot=r[8]
  along(slot.x,580,slot.x,535,E(t,2177,2178.22),C,4.6,1,18)
  row(t,slot.x,645,58,[['r',2177.46,2178.02],['eq',2178.15,2178.51],['mean',2178.54,2179.54]],.22)
 })
 top(t);guess(t)
}
function draw(t){if(t<2195.1)guide(t);else end(t)}
module.exports={init,draw,top,guess,terms,sum,end}
