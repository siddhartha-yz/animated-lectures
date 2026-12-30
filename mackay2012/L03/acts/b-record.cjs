'use strict'
const S=require('./b-pen.cjs'),evt=require('./b-data.cjs')
const {W,E,scope,local,c,K,smooth,ink,disk,ring,mix,line,swipe,put,write,win,box,label,trace,stroke,poly,fill,A,G,B,L,Y,O,T,R,frac,digits,say,brace}=S
const shown=(v,places)=> (Math.floor((v+1e-11)*10**places)/10**places).toFixed(places)
async function init(){await S.init()}
function first(t,j){
 const x=1357,s=87
 const d=j?63:64
 const a=j?955.37:839.77
 for(let i=0;i<2;i++){
  const y=210+236*i,v=a+i*.34
  write(t,x-243,y,s,['P','lp',i?'nn':'yy','rp',['eq',-2,-1,1,.25]].map((p,k)=>[typeof p==='string'?p:p[0],v+k*.113,v+.38+k*.113]),.099)
  frac(t,x+88,y,s,'d'+(i?d-1:1),'d'+d,v+.67,v+1.39)
  say(i?'no':'yes',x+313,y,57,i?G:R,t,v+.84,v+1.54)
 }
 label('Entropy',x-184,664,56,W,E(t,a+1.15,a+1.72))
 put(j?'od2':'odds',x+133,664,62,t,a+1.37,a+2.16)
}
function totalLabel(t,e,x,y,s=1,u=-2){
 label('Information learnt',x-139*s,y,55*s,W,E(t,u,u+1.4))
 digits(e?shown(e.total,6):'0.000000',x+251*s,y,61*s,'z',t,u,u+1.48)
}
function chalk(t,j){
 const x=1365,num=j?'d62':'d63',den=j?'d63':'d64'
 const t0=j?969.22:882.49
 write(t,x-112,215,86,[['P',t0,t0+1.11],['lp',t0+1.06,t0+1.42],[j?'r2':'r1',j?970.33:885.68,j?971.23:887.5],
  ['eq',j?971.22:887.52,j?971.66:888.23],['nn',j?971.66:888.26,j?972.28:889.03],['rp',j?972.24:889.15,j?972.68:889.49],['eq',j?972.74:889.87,j?973.52:890.63,1,.24]],.054)
 frac(t,x+243,215,85,num,den,j?973.56:890.86,j?976.69:893.65)
 const a=j?976.88:893.85
 if(!j)write(t,x-400,485,72,[['h',a,a+1.08],['lp',894.94,895.52],['r1',895.61,896.74],['eq',896.82,897.34],['nn',897.38,898.13],['rp',898.15,898.43]],.037,0)
 else put('h',x-118,485,90,t,a,a+.86)
 write(t,x+47,485,79,[['eq',j?977.93:898.67,j?978.46:899.19],['log',j?978.53:899.24,j?980.08:901.49]],.22)
 frac(t,x+259,485,82,den,num,j?980.1:901.75,j?982.38:904.52)
 const w=j?985.57:909.94
 put('app',x-135,710,81,t,w,w+.83)
 if(!j)put('low',x+78,710,77,t,912.48,916.27)
 else {
  // Preserve the lecturer’s slip, then wipe just the suffix and write the corrected two digits.
  digits('0.0',x+5,710,74,'s',t,986.37,987.59)
  digits('45',x+109,710,74,'s',t,987.84,989.07)
  const clear=E(t,989.89,990.82)
  if(clear)box(x+63,668,101*clear,84,K)
  digits('23',x+109,710,74,'s',t,992.37,994.32)
 }
 const hit=win(t,942.34,950,.38)
 if(!j&&hit)swipe(x+78,762,225,Y,smooth(t,946.53,947.84),hit)
}
function record(t,e){
 const y=203,x=1347,focus=e.hit?'yy':'nn'
 // P, h and the right-hand total all refer to the very same shot.
 write(t,x-194,y,71,['P','lp',focus,'rp',['eq',-1,0,1,.16]],.067)
 frac(t,x+10,y,65,'d'+e.num,'d'+e.den)
 write(t,x+173,y,56,['app'])
 digits(shown(e.num/e.den,4),x+320,y,53,'s')
 write(t,x-190,400,72,['h','lp',focus,'rp',['eq',-1,0,1,.18]],.068)
 digits(shown(e.h,4),x+87,400,71,'s')
 label('bits',x+288,400,56,W)
 totalLabel(t,e,x,596)
 const k=E(t,1032.43,1033.61)*(1-E(t,1044.35,1045.12))
 scope(k,()=>{
  write(t,x-215,755,57,['P','lp','yy','rp','eq','d0'],.084)
  write(t,x+192,755,57,['P','lp','nn','rp','eq','d1'],.084)
 })
}
function cumulative(t,e,yOffset=0){
 // Only straight segments between ACTUAL observations. A repeated question produces a plateau.
 const start=E(t,1026.74,1028.29),v=E(t,1133.25,1134.63)
 if(start<=0||!e)return
 const domain=33+13*v,range=1+5*v
 const x0=1012,y0=795+yOffset,w=691,h=198
 scope(start,()=>{
  const X=i=>x0+w*(i+1)/domain,F=val=>y0-h*val/range
  trace(x0,y0,x0+w+35,y0,W,1,3.1,13)
  trace(x0,y0,x0,y0-h-25,W,1,3.1,13)
  label('bits',x0-56,y0-h,33,T)
  label('shots',x0+w+43,y0+40,35,W)
  c.beginPath();c.moveTo(x0,y0)
  for(const q of evt.events){
   if(q.at>t)break
   c.lineTo(X(q.i),F(q.total))
  }
  stroke(Y,3.6)
  for(const q of evt.events){
   if(q.at>t)break
   disk(X(q.i),F(q.total),q.dup||q.hit?6:3.8,q.dup?A:q.hit?R:Y)
  }
 })
}
function live(t){
 const e=evt.last(t),h=win(t,1032.22,1044.72,.56)
 if(!e)return
 const x=1363
 const clear=win(t,1032.11,1041.42,.63)
 totalLabel(t,e,x,131,.98)
 scope(1-clear,()=>{
 write(t,x-285,313,61,['P','lp',e.hit?'yy':'nn','rp','eq'],.06)
 frac(t,x-111,313,58,'d'+e.num,'d'+e.den)
 write(t,x+97,313,59,['h','eq'],.15)
 digits(shown(e.h,4),x+298,313,57,'s')
 })
 scope(h,()=>{
  write(t,x-207,478,54,['P','lp','yy','rp','eq','d0'],.084)
  write(t,x+190,478,54,['P','lp','nn','rp','eq','d1'],.084)
 })
 cumulative(t,e)
}
function draw(t){
 if(t>=830.46&&t<840.93)scope(1-E(t,837.86,840.02),()=>totalLabel(t,null,1354,412,1.03,830.43))
 if(t>=839&&t<866.76)scope(1-E(t,866.13,866.71),()=>first(t,0))
 if(t>=866.38&&t<883.12)scope(win(t,866.41,883.12,.96),()=>record(t,evt.last(t)))
 if(t>882.3&&t<955.29)scope(1-E(t,951.81,955.21),()=>chalk(t,0))
 if(t>=955.27&&t<966.48)scope(1-E(t,965.92,966.44),()=>first(t,1))
 if(t>=966.28&&t<969.81)scope(win(t,966.28,969.81,.7),()=>record(t,evt.last(t)))
 if(t>=969.18&&t<999.49)scope(1-E(t,996.93,999.41),()=>chalk(t,1))
 if(t>=999.29&&t<1006.61)scope(win(t,999.29,1006.61,1.54),()=>record(t,evt.last(t)))
 if(t>=1023.48&&t<1058.73)scope(win(t,1023.49,1058.73,1.31),()=>live(t))
 if(t>=1133.19&&t<1149.49)scope(win(t,1133.95,1148.83,1.05),()=>live(t))
}
module.exports={init,draw,first,live}
