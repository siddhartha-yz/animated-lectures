'use strict'
const {c,E,mix,win,scope,local,line,box,rule,stroke,arrow,arrowPath,disk,ring,at,math,load,row,layout,paint,underline,under,letters,clamp,G,Y,O,C,L,R,B,W}=require('./ink.cjs')
const P=require('./b-surface.cjs')
const {unit}=require('./b-circuits.cjs')
const {fy,graphA}=require('./b-weight.cjs')
async function init(){
 await P.init()
 await load({'bd.y':['y',Y],'bd.eq0':[math`a=0`,G],'bd.half':[math`0.5`,P.scarlet]})
}
function neuron(t,x=1465,y=461,z=1){
 const X=1451,Y0=477
 local(x,y,z,()=>{
   c.translate(-1458,-475)
   letters('Single',1222,215,61,G,t,1418.98,1421.32)
   letters('neuron',1222,298,62,G,t,1421.61,1425.37)
   unit(t,X,Y0,53,G,1427.56,1428.82,6.4)
   rule(t,1203,402,1400,456,1428.64,1429.59,W,4.6)
   rule(t,1203,578,1400,497,1429.56,1430.35,W,4.6)
   rule(t,1506,Y0,1715,Y0,1430.36,1431.55,W,4.8,1,16.4)
   at('bd.y',1771,Y0,71,t,1431.52,1432.48)
   at('bn.x1',1141,376,70,t,1432.43,1433.71)
   at('bn.x2',1141,597,70,t,1433.77,1434.92)
   rule(t,1434,425,1397,324,1435.91,1436.51,W,4.67)
   at('bs.input',1378,259,65,t,1436.52,1437.91)
   at('bw.w0',1509,337,60,t,1438.08,1439.42)
   at('bw.w1',1327,483,59,t,1442.78,1443.97)
   at('bw.w2',1352,578,59,t,1444.01,1445.14)
 })
}
function logistic(t){
 if(t<1460.52||t>1476.23)return
 const a=win(t,1460.52,1474.59,1.28)
 scope(a,()=>{
   fy(t,267,396,81,1461.44,1463.7)
   at('bw.eq',436,396,79,t,1463.17,1463.89)
   at('bs.log',661,396,81,t,1463.37,1465.93)
   graphA(t,0,505,704,1462.4,1466.37)
   letters('“logistic”',447,218,72,Y,t,1468.11,1471.47)
   arrowPath(t,[[603,215],[656,212],[703,217],[688,268]],1471.45,1472.84,Y,4.1,14)
 })
}
function mark(t,p,w){
 if(t<1496.35||t>1508.11)return
 const f=win(t,1496.35,1508.11,1.5)
 const a=-w[0]/w[1]
 const base=p(a,0,0),head=p(a,0,.5)
 scope(f,()=>{
  for(let i=0;i<10;i++){
   const v=mix(head[1],base[1],i/10)
   const h=mix(head[1],base[1],(i+.46)/10)
   line(head[0],v,head[0],h,W,3.63)
  }
  disk(...head,8.16,W)
  disk(...base,5.98,W)
 })
}
function component(t,p,vec){
 const {head,center,f,g,d}=vec
 const F=win(t,1564.37,1572.93,.93)+win(t,1601.71,1606.18,.76)
 if(F>0){
  const r=.465/Math.hypot(f,g)
  const a=p(d+r*f,d+r*g),b=p(d+r*(f-g),d+r*(g+f)),c=p(d-r*g,d+r*f)
  rule(t,...a,...b,1564.58,1565.73,W,3.71,F)
  rule(t,...b,...c,1565.75,1566.76,W,3.71,F)
 }
 const h=win(t,1581.08,1587.54,.87)
 if(h>0)scope(h,()=>{
   const a=p(d+f,d)
   rule(t,...center,...a,1581.45,1582.87,C,4.15)
   rule(t,...a,...head,1583.29,1584.57,C,4.15)
   at('bs.dx',a[0]-47,a[1]+45,51,t,1582.58,1583.34)
   at('bs.dy',a[0]+32,a[1]-44,51,t,1583.91,1584.71)
 })
}
function leftLabels(t){
 const show=win(t,1553.65,1559.99,.64)
 if(show>0){
  at('bd.half',1194,529,54,t,1553.77,1554.96,show)
  rule(t,1141,544,1035,593,1554.21,1555.18,P.scarlet,3.84,show,14.11)
 }
}
function exercise(t,p,w,h){
 if(t<1553)return
 if(t<1560)leftLabels(t)
 if(t>1561&&t<=1606.24)component(t,p,h)
 if(t>1574&&t<1598.31){
   const x1=win(t,1574.84,1577.31,.43)+win(t,1591.29,1598.26,.633)
   const x2=win(t,1577.05,1579.31,.42)+win(t,1592.02,1598.26,.637)
   if(x1>0)rule(t,...p(0,0),...p(10,0),1574.84,1576.69,C,4.8,x1)
   if(x2>0)rule(t,...p(0,0),...p(0,10),1577.05,1578.34,C,4.8,x2)
 }
 if(t>=1711.52){
  const q=win(t,1714.92,1726.15,1.65)
  const point=p(5.9,3.2)
  at('bd.eq0',point[0]+162,point[1]-77,63,t,1715.48,1717.1,q)
  rule(t,point[0]+89,point[1]-50,point[0]+8,point[1]-8,1717.37,1719.67,G,3.7,q,15)
 }
}
function plot(t,w,opt={}){
 const {m=0,ratio=1,vector=false,full=false,exerciseEnabled=true,scale=1}=opt
 const p=P.camera(960,mix(472,459,m),1,m,ratio)
 const begin=E(t,1390.31,1394.82)
 const lift=E(t,1393.14,1400.67)
 if(begin<.001)return
 P.coordinates(t,p,1,m)
 const grid=1-E(m,.61,.963)
 if(grid>0)P.mesh(t,p,w,{progress:lift,fill:1-E(m,.14,.64),alpha:grid})
 P.levels(t,p,w,{progress:E(t,1397.47,1402.65),extra:1-E(m,.48,.94),unit:1})
 if(vector){
   const h=P.normal(t,p,w,{u:E(m,.69,1)})
   if(h&&exerciseEnabled)exercise(t,p,w,h)
 }
 if(t<1510)mark(t,p,w)
}
function surface(t){
 const small=win(t,1414.58,1450.34,4.31)
 const other=win(t,1458.58,1476.4,2.31)
 const w=P.weights(t)
 const q=E(t,1524.18,1533.53)
 const sq=win(t,1529.21,1545.38,5.92)
 const h=E(t,1526.45,1531.06)
 P.title(t,w,{prose:1-h})
 const x=960-398*small+382*other,y=461+18*small+21*other
 local(x,y,1-.196*small-.179*other,()=>{
  c.translate(-960,-461)
  plot(t,w,{m:q,ratio:1+.242*sq,vector:q>.37})
 })
 if(t>=1418.4&&t<1449.24)scope(1-E(t,1445.34,1447.47),()=>neuron(t))
 logistic(t)
}
function doubled(t){
 const q=win(t,1652.77,1706.13,4.91)
 const w=P.weights(t)
 P.title(t,w,{prose:0})
 local(960-471*q,461+7*q,1-.139*q,()=>{
  c.translate(-960,-461)
  plot(t,w,{m:1,vector:true})
 })
 if(q>0){
   const s=E(t,1654.31,1658.16)*(1-E(t,1703.04,1705.17))
   if(s<=.001)return
   c.save();c.beginPath();c.rect(48,0,1824,884);c.clip()
   local(1446+889*(1-s),475,.809,()=>{
      c.translate(-960,-446)
      plot(t,w,{m:0,vector:false})
   });c.restore()
 }
}
function draw(t){if(t<1652.77)return surface(t);return doubled(t)}
module.exports={init,draw,plot,neuron,doubled,component,exercise}
