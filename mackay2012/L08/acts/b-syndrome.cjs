// L08 pp.22–27, 1404–1673. Even the abandoned second digit at 1472 s is
// taken from the board. The only example is MacKay's flip of transmitted bit 2.
const S=require('./board.cjs'),{mat,bracket,braces}=require('./b-matrix.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win}=S
async function init(){
 await load({sy2:['2',R],syR:['R',C],syC:['C',G],sye:[math`\epsilon`,Y],sylt:'<',syb:[math`P(\text{block error})`,W],syar:math`\longrightarrow`,syneg:['-',C]})
}
function received(t,x,y,s){
 return row(t,x,y,s,[['Hr',1405.04,1406.86],['heq',1407.35,1408.32],['Ht',1408.43,1409.07],['hplus',1409.08,1409.58],['Hn',1409.6,1410.16],['hmod',1410.66,1415.63,.55]],.16)
}
function exampleStart(t){
 const right=E(t,1429.24,1433.87)
 const x=627-33*right
 const rebuild=E(t,1462.03,1466.14)
 const q=E(t,1415.26,1420.61)
 const sy=E(t,1422,1425.46)
 const top=438-235*q-62*right
 scope(1-rebuild,()=>{
   received(t,x,top,77-10*q)
   letters('syndrome',x,363,70,V,t,1416.23,1419.99,1-E(t,1427.33,1429.76))
   const v=row(t,x,492-196*right,79,[['Hz',1422.95,1424.38],['heq',1422.37,1423.14],['Hmat',1419.75,1421.03],['Hr',1421.18,1422.38]],.13)
   const xx=v[1].x-v[1].w*.5
   row(t,xx,439,78,[['heq',1442.87,1443.55],['Hmat',1443.61,1444.69],['hopen',1444.94,1445.23],['Ht',1445.24,1446],['hplus',1446,1446.54],['Hn',1446.56,1447.27],['hclose',1447.28,1447.64]],.08,0)
   const z=row(t,xx,577,78,[['heq',1447.69,1447.96],['Hmat',1447.97,1448.32],['Ht',1448.33,1448.68],['hplus',1448.69,1449.12],['Hmat',1449.13,1449.54],['Hn',1449.55,1450.22]],.097,0)
   const u=E(t,1452.18,1457.19)
   rule(t,z[1].l-6,617,z[2].r+6,535,1456.75,1457.78,Y,4)
   row(t,xx,726,78,[['heq',1450.78,1451.26],['Hmat',1451.51,1452.25],['Hn',1452.26,1452.93]],.116,0)
   scope(1-right,()=>{
     row(t,1442,688,71,[['Hmat',1408.31,1409.33],['Ht',1409.26,1410.19],['heq',1410.2,1410.88],['zeroB',1410.93,1411.72]],.14)
   })
   scope(right,()=>{

     row(t,1436,530,75,[['Hmat',1453.27,1454.02],['Ht',1454.05,1454.68],['heq',1455.16,1455.73],['zeroB',1455.74,1456.97]],.17)
   })
 })
}
function example(t){
 const st=E(t,1463.14,1467.19), fix=E(t,1472.92,1474.19)
 const turn=E(t,1479.77,1485.69)
 const align=E(t,1492.55,1496.78)
 const crop=E(t,1517.38,1521.91)
 const xb=951+249*turn
 const yT=321-185*turn,yr=534-13*turn
 scope(1-crop,()=>{

  // The professor first calls the received vector the transmission,
  // then corrects himself. Let the 1 leave the upper row when he says sorry.
  const u=E(t,1472.82,1477.08),v=E(t,1476.54,1477.54)
  dot('Ht',534+249*turn,yT,76,t,1466.15,1466.88)
  dot('heq',624+249*turn,yT,67,t,1466.89,1467.28)
  for(let i=0;i<7;i++){
   const xx=xb-227+71*i+(i>=4?28:0)
   const start=[1467.53,1468.18,1469.12,1469.71,1470.25,1470.72,1474.81][i]
   dot('h0',xx,yT,72,t,i===1?1473.17:start,i===1?1474.12:start+.61)
   if(i===1)dot('f1',xx,yT,72,t,start,start+.6,1-fix)
  }
  const x0=534+218*turn,y0=mix(yr,531,turn)
  dot('Hr',x0,y0,74,t,1475.45,1476.09,1-E(t,1480.03,1481.09))
  dot('heq',x0+90,y0,69,t,1476.11,1476.59,1-E(t,1480.03,1481.09))
  for(let i=0;i<7;i++){
   const tx=mix(951-227+71*i+(i>=4?28:0),1170,turn)
   const ty=mix(534,(i-3)*80+529,turn)
   const a=[1476.45,1476.96,1477.41,1477.8,1478.43,1478.92,1479.35][i]
   dot(i===1?'f1':'h0',tx,ty,72-11*turn,t,a,a+.49)
  }
  bracket(t,1119,246,810,1,1483.75,1485.54,T)
  bracket(t,1221,246,810,-1,1484.16,1485.79,T)
  const match=Math.max(win(t,1493.05,1498.18,1.43),win(t,1504,1517.82,1.36))
  scope(E(t,1483.28,1485.5),()=>mat(t,609,527,1.16,1,1,match))
  const sym=1-E(t,1482.11,1483.03)
  dot('Hmat',380,535,79,t,1480.12,1481.74,sym)
  dot('heq',1313,527,75,t,1486.37,1487.21)
  const out=1523
  bracket(t,out-64,370,684,1,1487.14,1489.74,V)
  bracket(t,out+64,370,684,-1,1489.78,1491.11,V)
  for(let j=0;j<3;j++){
   const a=[1487.28,1487.83,1488.52][j]
   const y=527+(j-1)*108
   dot(j===2?'hz0':'hzt',out,y,75,t,a,a+.61)
  }
  row(t,1728,526,69,[['heq',1490.2,1491.72],['Hz',1491.74,1492.6]],.17)
  const target=E(t,1492.94,1496.28),scan=win(t,1498.73,1505.33,.72)
  const xs=609-94*1.16*2
  if(scan)for(let i=0;i<7;i++){
   const f=win(t,1499.31+i*.64,1500.76+i*.64,.61)*scan
   S.wrap(t,609+(i-3)*94*1.16,527,97,332,-1,0,T,f,3.2)
  }
  S.wrap(t,xs,527,97,339,1493.3,1495.64,V,match)
  S.wrap(t,out,527,171,348,1495.17,1496.89,V,match)
  rule(t,xs,337,xs,249,1493.76,1495.63,V,3.6,match,14)
  dot('sy2',xs,196,72,t,1495.16,1496.53,match)
 })
}
function decode(t){
 const shrink=E(t,1563.1,1576.91)
 const x=916-421*shrink
 const fade=1-E(t,1574.71,1579.34)
 scope(fade,()=>{
  received(t,x,200,69)
  row(t,x,371,80,[['Hz',1529.67,1530.24],['heq',1528.84,1529.6],['Hmat',1527.64,1528.72],['Hr',1526.14,1527.54],['heq',1530.71,1531.78],['Hmat',1531.78,1533.42],['Hn',1533.42,1534.27]],.139)
  dot('hQ',x+362,370,71,t,1534.46,1536.39,1-E(t,1542.14,1546.21))
  letters('NP-complete',x,615,73,Y,t,1537,1539.55,1-E(t,1540.03,1543.19))
  const v=row(t,x,564,80,[['Hz',1543,1543.91],['hhup',1544.47,1545.53],['Hnh',1546.41,1548.39]],.19)
  letters('syndrome decoder',x,696,65,V,t,1549.36,1551.38)
  letters('smallest weight',x,783,62,O,t,1554.06,1558.26)
 })
 scope(shrink,()=>{
  const q=E(t,1565.28,1572.61)
  const sc=1-.41*q
  const drift=E(t,1576.53,1582.49)
  local(mix(1420,604,drift),mix(412,351,drift),sc,()=>mat(t,0,0,1,1))
 })
}
function large(t){
 const rise=E(t,1576.53,1582.49)
 const xo=mix(1420,604,rise),y=mix(412,351,rise)
 const w=mix(412,751,rise),h=mix(178,418,rise)
 const at=xo-w/2,rt=xo+w/2,top=y-h/2,bot=y+h/2
 dot('Hmat',at-94,y,83,t,1575.34,1576.82)
 bracket(t,at,top,bot,1,1576.71,1578.52,W,5,32)
 bracket(t,rt,top,bot,-1,1578.17,1580.06,W,5,32)
 const z=E(t,1581,1584.12)
 rule(t,at,top-54,xo-63,top-54,1580.62,1581.84,V,3)
 rule(t,xo-68,top-54,at,top-54,1581.39,1582.17,V,3,1,15)
 dot('hNo',xo,top-54,65,t,1581.8,1583.89)
 rule(t,xo+63,top-54,rt,top-54,1583.86,1584.97,V,3,1,15)
 dot('hMo',rt+77,y,62,t,1585.16,1586.6)
 rule(t,rt+77,y-60,rt+77,top,1585.67,1586.75,Y,3,1,15)
 rule(t,rt+77,y+60,rt+77,bot,1586.93,1588.17,Y,3,1,15)
 braces(t,mix(at,rt,.275),bot+28,w*.55,44,1593.97,1596.48,T)
 const p=row(t,564,bot+171,74,[['hKo',1596.48,1597.24],['heq',1597.3,1597.78],['hNo',1597.79,1598.51],['hNeg',1598.58,1598.98],['hMo',1599.01,1600.18]],.14)
 // A duplicated constraint has no second independent contribution.
 const sample=win(t,1614.92,1624.66,.84)
 if(sample>0)scope(sample,()=>{
  const q=E(t,1619.34,1621.49)
  for(let i=0;i<2;i++){
   const v=304+93*i*(1-q)
   rule(t,at+31,v,rt-36,v,1615.12+1.34*i,1616.33+1.31*i,Y,5.2)
  }
 })
 const right=E(t,1639.92,1646.71)
 const ux=1461,vy=345-171*right
 row(t,ux,vy,86,[['hRate',1605.45,1606.42],['heq',1606.51,1607.9],['hfrac',1607.94,1610.94]],.18)
 const f=win(t,1621.76,1633.61,1.39)
 letters('independent constraints',ux,539,60,W,t,1622.25,1625.92,f)
 row(t,ux,575+72*right,77,[['Hz',1636.71,1637.75],['hhup',1637.75,1638.54],['Hnh',1638.85,1640.15]],.22)
 row(t,ux,341,63,[['syb',1644.64,1646.36],['sylt',1646.37,1646.86],['sye',1646.88,1647.45]],.18)
 row(t,ux,459,73,[['syR',1647.75,1648.68],['sylt',1648.69,1649.4],['syC',1649.42,1650.98]],.19)
 letters('linear code',xo,y,82,G,t,1651.12,1653.76)
 underline(t,at-92,y+74,94,1656.34,1658.43,G,4,1-E(t,1661.22,1664.25))
 underline(t,xo,top-12,75,1666.46,1667.36,V,4)
 underline(t,rt+77,y+42,76,1667.19,1668.55,Y,4)
}
function draw(t){
 if(t>=1402.6&&t<1434.13){
  const a=E(t,1403.48,1409.74)
  scope(1-E(t,1428.26,1432.66),()=>mat(t,mix(1276,1442,a),mix(337,396,a),mix(1.024,1,a),1))
 }
 if(t>1431.24&&t<1481.44){
  const q=E(t,1464.67,1467.9),off=1-E(t,1479.67,1481.41)
  letters('flip bit',mix(1403,851,q),mix(230,135,q),76,W,t,1431.67,1434.19,off)
  dot('sy2',mix(1575,1018,q),mix(230,135,q),80,t,1434.52,1436.5,off)
 }
 if(t<1466.2)scope(E(t,1404.26,1406.17),()=>exampleStart(t))
 if(t>1462.24&&t<1521.95)example(t)
 if(t>1517.57&&t<1579.4)scope(win(t,1518.61,1579.35,3.3),()=>decode(t))
 if(t>1573.75)large(t)
}
module.exports={init,draw,decode,large}
