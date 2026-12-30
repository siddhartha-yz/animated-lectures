'use strict'
const S=require('./b-pen.cjs')
const {W,scope,E,mix,mark,row,hp,frac,say,swipe,trace,label,ink,smooth,win,brace,G,Y,A,L,B,T}=S
const graph=require('./b-graph.cjs')
const joint=require('./b-joint.cjs')
async function init(){await S.init()}

function turn(t){
 const shift=E(t,1141.26,1152.18)
 scope(1-E(t,1133.84,1139.97),()=>joint.joint(t))
 scope(1-E(t,1166.26,1170.33),()=>graph.curve(t,1104+32*shift,681-31*shift,.815-.067*shift))
 const q=E(t,1139.7,1144.61),go=E(t,1168.92,1175.24)
 // As he wipes the old board, return from the two-variable law to one information content.
 const xx=492+468*go,yy=444+137*go,d=1+.12*go
 scope(q,()=>{
   hp(t,xx-290*d,yy,92*d,'x')
   row(t,xx-122*d,yy,88*d,['eq'])
   row(t,xx+42*d,yy,88*d,['log'])
   frac(t,xx+278*d,yy,88*d,2.37,['P','l','x','r'],-2,-1)
   // Keep his marking of a definition without a separate page title.
   swipe(xx-290*d,yy+86*d,195*d,B,smooth(t,1155.91,1156.25),win(t,1155.72,1168.67,.33))
 })
}
function prose(t){
 const u=E(t,1194.7,1199.33)
 const y=193-31*u,m=1-.06*u
 // This uncommon order is intentional: “the average” appears on line two before ENTROPY above it.
 say('the',960-541*m,y+155*m,73*m,W,t,1170.45,1171.57)
 say('average',960-350*m,y+155*m,74*m,Y,t,1171.65,1174.04)
 say('The',960-480*m,y,76*m,W,t,1174.1,1175.19)
 say('ENTROPY',960-168*m,y,82*m,B,t,1175.2,1178.54)
 say('of an ensemble is',960+359*m,y,74*m,W,t,1178.63,1186.56)
 say('Shannon information content',960+268*m,y+155*m,65*m,W,t,1186.74,1195.76)
}
function entropy(t,x=960,y=609,s=94){
 // Formula 2.35. Sum index and probability factor finish before the two strokes of the log.
 const xx=u=>x+u*s
 row(t,xx(-4.56),y,s,[['H',1197.79,1198.53],['l',1198.61,1199.02],['X',1199.14,1200.01],['r',1200.08,1200.68]],.056)
 row(t,xx(-2.72),y,s,[['eq',1201.37,1202.23]])
 row(t,xx(-1.23),y,s,[['sum',1202.43,1205.14]])
 row(t,xx(.77),y,s,[['P',1205.23,1205.7],['l',1205.78,1206.29],['x',1206.3,1206.89],['r',1206.91,1207.32]],.034)
 row(t,xx(3.02),y,s,[['log',1207.6,1209.29]])
 frac(t,xx(5.4),y,s,2.35,['P','l','x','r'],1209.43,1213.28)
 say('bits',xx(7.87),y,s*.67,W,t,1213.86,1216.14)
}
function draw(t){
 if(t<1199.1)scope(1-E(t,1194.18,1197.85),()=>turn(t))
 if(t>1170)scope(1-E(t,1240.07,1243.61),()=>prose(t))
 if(t>1197.6){
  const q=E(t,1238.93,1244.67)
  scope(1-E(t,1243.92,1247.1),()=>{
   entropy(t,834,600+191*q,98-30*q)
  })
 }
}
module.exports={init,draw,entropy}
