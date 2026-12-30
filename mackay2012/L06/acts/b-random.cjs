'use strict'
// Closing evidence: the label and quantities shown on MacKay's own CD,
// PDF pp.22–23. Plain lettering rather than the institution's logo.
const S=require('./b-world.cjs'),{bits,givens}=require('./b-coin.cjs')
const {E,mix,scope,letters,dot,row,ink,c,rule,underline,under,win,line,ring,disk,arc,W,K,C,Y,G,V,B,T,R,P,O,pulse}=S
function disc(t,x,y,s){
 const a=E(t,1469.07,1472.22)
 if(a<=0)return
 const shrink=E(t,1512.08,1515.04)
 c.save();c.translate(x,y+137*shrink);c.scale(s*(1-shrink*.38),s*(1-shrink*.38))
 const turn=E(t,1469.18,1473.37)
 // A recordable annulus appears from outside in. Only the narrow diffraction
 // bands move with the angle as the physical disc tilts into view.
 c.scale(.31+.69*turn,1)
 ring(0,0,326,C,4,1,a,-2.59)
 const z=E(t,1469.78,1473.35)
 if(z>0){
  ring(0,0,202,'#244661',232,.97,z)
  const n=96
  for(let k=0;k<Math.floor(z*n);k++){
   const angle=2*Math.PI*k/n
   const phase=Math.cos(2.9*angle+1.58*turn)
   const col=phase<0?S.rgb(V,B,-phase):S.rgb(P,T,phase)
   ring(0,0,299,col,36,.85,1.01/n,angle)
   ring(0,0,103,col,17,.58,1.01/n,angle)
  }
  ring(0,0,322,C,2.7,.95,z)
  ring(0,0,270,C,3,.9,z)
  ring(0,0,76,C,4,.95,z)
  ring(0,0,57,W,2.6,.77,z)
  ring(0,0,43,C,22,.28,z)
  ring(0,0,30,W,3,.9,z)
 }
 letters('THE MARSAGLIA',0,-209,29,W,t,1472.60,1474.78)
 letters('RANDOM NUMBER',0,-170,37,W,t,1474.39,1475.88)
 letters('CD-ROM',0,-133,30,W,t,1475.48,1477.84)
 letters('Florida State',0,141,42,W,t,1487.09,1488.96)
 letters('University',0,187,42,W,t,1488.15,1489.63)
 c.restore()
}
function evidence(t){
 const x=960
 const onto=E(t,1467.99,1471.85)
 const intro=E(t,1446.66,1454.56)
 const z=1-onto
 if(z>0)scope(z,()=>{
  bits(t,960,365,42,1448.25,1454.54,0,1,0)
  letters('random bits',x,579,82,W,t,1453.21,1457.29)
  underline(t,x,657,443,1457.49,1458.95,Y,4.3,win(t,1457.49,1462.03,.83))
  rule(t,299,274,1622,274,1463.12,1467.35,G,4.3)
  for(let j=0;j<=32;j+=8)rule(t,299+41.34*j,251,299+41.34*j,299,1463.31+j*.108,1464.38+j*.109,G,3.1)
 })
 if(t>1469.07){
  const v=E(t,1472.35,1476.00)
  disc(t,mix(960,495,v),444,1.07)
  const X=1326
  letters('5 billion random bits',X,194,69,Y,t,1476.12,1479.62)
  // 60 files in the online directory. Grouping into six rows is only geometry.
  for(let i=0;i<60;i++){
   const dx=(i%10-4.5)*57,dy=Math.floor(i/10)*24
   const start=1478.52+i*.034
   rule(t,X+dx-20,313+dy,X+dx+20,313+dy,start,start+.37,C,9)
  }
  letters('60 files',X,523,56,W,t,1481.11,1482.51)
  letters('10 megabytes each',X,606,55,W,t,1482.29,1484.59)
  underline(t,X,670,443,1486.08,1487.41,C,4.3,win(t,1486.08,1492.39,.77))
  letters('National Science Foundation',X,767,49,G,t,1496.20,1501.16)
  underline(t,X,823,612,1501.14,1504.39,G,4.3,win(t,1501.14,1508.51,.78))
 }
}
function precision(t){
 const enter=E(t,1515.32,1517.81)
 const u=E(t,1546.01,1548.94),v=E(t,1555.90,1559.78)
 const x=983,y=452
 const ready=E(t,1591.33,1593.72)
 scope(enter,()=>{
  const q=givens(t,mix(540,477,v),160,100,true)
  scope(E(t,1516.77,1518.93),()=>row(t,1345,227,105,'u range',.15))
  const shift=E(t,1556.17,1559.67)
  scope(1-v,()=>{
   bits(t,960,476,47,1521.32,1526.91,u,1,53*u)
   row(t,831,676,92,[['n32',1525.42,1526.59]])
   letters('bits',963,676,68,W,t,1526.36,1527.79)
   under(t,q[0][2],1526.00,1526.81,C,.67,win(t,1526.00,1533.68,1.2))
   under(t,q[1][2],1527.54,1528.81,Y,.67,win(t,1527.54,1533.68,1.2))
   const half=win(t,1537.60,1541.73,.63)
   underline(t,1345,318,441,1538.55,1540.66,G,4.5,half)
   const low=win(t,1540.95,1546.44,.7)
   row(t,1239,675,91,[['ab0',1541.01,1542.52]],.16)
   row(t,1475,675,91,[['ab1',1542.45,1544.68]],.16)
   letters('or',1358,675,61,W,t,1541.98,1543.56)
   rule(t,232,546,232,620,1546.74,1548.69,G,4,1,19)
   letters('first bit',232,691,57,G,t,1547.08,1548.95)
   if(t>1549.27)rule(t,317,538,1771,405,1549.36,1552.52,R,4.8)
   underline(t,232,752,190,1552.75,1554.13,G,3.7)
  })
  if(v>0){
    const back=E(t,1589.57,1591.90)
    scope(1-back,()=>{
     const hot=win(t,1561.92,1566.67,.76)
     under(t,q[0][2],1561.95,1563.76,C,.62,hot)
     const xx=912
     dot('m',xx,491,103,t,1571.51,1573.33)
     rule(t,xx-133,578,xx+133,578,1573.18,1573.95,W,5.7)
     dot('m32',xx,682,106,t,1573.89,1576.28)
     dot('neq',xx+278,578,115,t,1578.18,1579.59)
     dot('cent',xx+505,578,115,t,1563.24,1565.63)
     letters('within',407,451,53,W,t,1581.24,1582.33,win(t,1581.24,1588.93,.59))
     dot('least',409,595,97,t,1581.38,1583.32,win(t,1581.36,1588.93,.59))
     underline(t,409,769,263,1583.28,1585.28,O,4,win(t,1583.26,1588.63,.73))
    })
    scope(back,()=>{
      bits(t,960,512,47,1589.35,1593.61,ready,1,54*ready)
      const q=row(t,981,744,94,[['n32',1590.34,1592.16],['gt',1594.16,1595.42],['h2',1598.71,1600.55]],.29)
      under(t,q[2],1600.48,1601.62,V,.77)
    })
  }
 })
}
function draw(t){
 if(t<1518.66)scope(1-E(t,1513.76,1517.01),()=>evidence(t))
 if(t>1514.08)precision(t)
}
module.exports={draw}
