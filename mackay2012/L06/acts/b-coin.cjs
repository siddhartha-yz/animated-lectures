'use strict'
const S=require('./b-world.cjs')
const {E,mix,win,scope,ink,dot,letters,row,paint,layout,slide,rule,underline,under,c,grad,stroke,line,box,W,C,V,G,Y,R,O,B,K}=S
// A thin minted disc rotating about its vertical axis. The faces are the
// two symbols on the board; no separately sampled toss is displayed.
function coin(x,y,s,angle,face=true){
 const cos=Math.cos(angle),sin=Math.sin(angle)
 const sign=cos<0?-1:1,depth=10*Math.abs(sin)
 const tilt=-.21
 const col=sign>0?C:Y
 const a=Math.abs(cos)
 c.save();c.translate(x,y);c.rotate(tilt);c.scale(s,s)
 function ellipse(u,sz,col,w){
  c.beginPath();c.ellipse(u,0,Math.max(.2,sz*a),sz,0,0,Math.PI*2)
  if(w)stroke(col,w)
  else {c.fillStyle=col;c.fill()}
 }
 if(depth>.1){
   const m=Math.sign(sin)*sign
   ellipse(-m*depth,184,'#182A3D',0)
   ellipse(-m*depth,184,col,4)
   for(let j=-17;j<=17;j++){
    const h=j*10.19
    const p=Math.sqrt(184**2-h**2)*a
    line(-m*(p+depth),h,-m*(p-depth),h,col,2.5,.9)
   }
   c.translate(depth*m,0)
 }
 ellipse(0,184,grad(-143,-157,137,160,sign>0?'#103F50':'#543D06','#04090D'),0)
 ellipse(0,184,col,5)
 if(a>.12){
  ellipse(0,161,col,2.3)
  for(let j=0;j<48;j++){
   const t=j*Math.PI/24
   line(171*a*Math.cos(t),171*Math.sin(t),178*a*Math.cos(t),178*Math.sin(t),col,2,.78)
  }
  if(face){c.scale(a,1);c.translate(-960,-425);dot(sign>0?'ab0':'ab1',960,425,246)}
 }
 c.restore()
}
function givens(t,x,y,s,restore=false){
 const r=row(t,x,y,s,[['prA',restore?-2:1120.84,restore?-1:1122.22],
  ['eq',restore?-2:1122.43,restore?-1:1123.23],['small',restore?-2:1123.52,restore?-1:1125.91]],.22)
 const q=row(t,x,y+s*1.59,s,[['prB',restore?-2:1126.37,restore?-1:1127.78],
  ['eq',restore?-2:1127.82,restore?-1:1128.51],['large',restore?-2:1128.51,restore?-1:1129.88]],.22)
 return [r,q]
}
function bits(t,x,y,s,a,b,first=0,opacity=1,bend=0){
 for(let i=0;i<32;i++){
   const xx=x+(i-15.5)*s+jump(i),lo=a+(b-a)*i/32
   const z=E(t,lo,lo+.45)
   const alfa=opacity*(i===0?1:1-.67*first)
   const h=s*1.66
   const col=i===0?S.rgb(O,G,first):O
   box(xx-s*.39,y-h*z*.50,s*.78,h*z,col,.92*alfa)
   function jump(i){return i>0?bend:0}
 }
}
function procedure(t){
 const x=1312
 const y=187
 const a=win(t,1134.54,1160.17,1.12)
 if(a>0)scope(a,()=>{
   letters('random bits',x,348,76,W,t,1134.85,1137.44)
   dot('qm',x,191,117,t,1138.09,1140.76)
   rule(t,x,432,x,539,1141.20,1143.07,G,5,1,21)
   dot('n10',x,643,89,t,1143.01,1145.74,1-E(t,1147.62,1149.14))
   dot('N',x,643,99,t,1147.69,1149.66)
   letters('tosses',x,768,57,W,t,1144.63,1146.15)
 })
 const u=win(t,1154.25,1162.36,1.08)
 if(u>0)rule(t,1124,410,1468,410,1155.39,1158.82,G,4,u)
 const r=E(t,1169.76,1173.18)
 row(t,x,mix(372,447,r),96,[['u',1161.42,1163.08],['range',1164.48,1169.80]],.16)
 if(t<1170)return
 const w=116
 bits(t,x,y,25,1170.19,1174.49)
 row(t,x-207,312,79,[['n32',1171.26,1172.83]])
 letters('bits per real number',x+94,312,57,W,t,1172.73,1176.38)
 const cnd=row(t,1161,656,97,[['u',1183.37,1184.57],['lt',1184.68,1185.68],['prA',1185.68,1187.32]],.21)
 rule(t,1341,656,1483,656,1187.53,1188.63,C,4.9,1,20)
 dot('ab0',1566,656,106,t,1188.67,1189.72)
 letters('otherwise',1164,800,61,W,t,1189.67,1190.44)
 rule(t,1341,798,1483,798,1190.02,1190.77,Y,4.9,1,20)
 dot('ab1',1566,798,99,t,1190.59,1191.44)
 underline(t,x,242,791,1192.02,1195.75,O,4.3,win(t,1192.02,1198.32,.63))
}
function draw(t){
 const move=E(t,1117.39,1121.99)
 const x=mix(958,435,move),bottom=E(t,1120.85,1125.95)
 const comeback=E(t,1197.75,1200.59)
 const p=E(t,1113.22,1117.12)+E(t,1126.23,1129.55)
 scope(1-comeback,()=>{
  scope(E(t,1112.18,1114.24),()=>coin(x,mix(412,594,bottom),mix(1.12,.86,bottom),p*Math.PI+Math.PI))
  givens(t,435,141,95)
  if(t>1134.46)procedure(t)
 })
 scope(E(t,1198.01,1200.59),()=>{
  letters('Can we do better?',501,325,75,W,t,1198.51,1199.83)
  letters('Do we care?',1382,325,75,W,t,1199.81,1200.97)
  letters('Yes',501,528,94,G,t,1201.68,1202.72)
  letters('Maybe',1382,528,94,V,t,1202.64,1204.11)
  letters('arithmetic coding',867,758,67,C,t,1206.68,1209.05)
  ink('M509 609 Q 507 766 594 757',C,4.3,E(t,1205.66,1207.49))
 })
}
module.exports={draw,coin,givens,bits}
