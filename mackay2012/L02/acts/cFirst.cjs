// Six first weighings. Keep the identity of each of the 12 balls, including the
// pairs set aside on the table. The entropy entries follow the board's precision.
'use strict'
const {W,Y,C,G,V,R,mix,E,win,pulse,scope,ink,hand,label,along,line,box,load,row,layout,at,paint,move,mark}=require('./cInk.cjs')
const {sign,HUES,tilt}=require('./cBalance.cjs')
const {scale,ball,pans}=require('./b-scale.cjs')
const T=String.raw
async function init(){
 let list={
  sh:['H',Y],equal:'=',ap:T`\approx`,one:['1',G],bit:T`\mathrm{bit}`,bits:T`\mathrm{bits}`,
  sP:['P',Y],z:['0',C],half:[T`\tfrac{1}{2}`,Y],halfr:[T`\tfrac{1}{2}`,HUES[2]],
  six_a:[T`\tfrac{1}{2}`,C],six_b:['0',Y],
  five_a:[T`\tfrac{5}{12}`,C],five_b:[T`\tfrac{1}{6}`,Y],five_c:[T`\tfrac{5}{12}`,HUES[2]],
  raw2:[T`\tfrac{2}{12}`,Y],raw4:[T`\tfrac{4}{12}`,Y],
  four_a:[T`\tfrac{4}{12}`,C],four_b:[T`\tfrac{1}{3}`,Y],four_c:[T`\tfrac{4}{12}`,HUES[2]],
  three_a:[T`\tfrac{1}{4}`,C],three_c:[T`\tfrac{1}{4}`,HUES[2]],
  left5:T`\tfrac{10}{12}`,left4:T`\tfrac{8}{12}`,plus:'+',
  log3:T`\log_2 3`,double:[T`\tfrac{1}{2}\times 2`,C],single:[T`\tfrac{1}{2}\times 1`,Y],
  // The number of balls left on the table in the lecturer's examples.
  tab2:['2',Y],tab4:['4',Y],tab6:['6',Y]
 }
 for(let n=1;n<=6;n++)list['case'+n]=[n+'\\,\\mathrm{v}\\,'+n,C]
 for(let n=1;n<=5;n++)list['result'+n]=[['','0.82','1.25','1.5','1.58','1.48'][n],G]
 await load(list)
}
// Pivot, scale, caption. During the initial move the chalk alphabet opens at right.
function geom(t){
 let a=E(t,1454.35,1459.12),b=E(t,1493.6,1498.72),d=E(t,1672.13,1675.08),e=E(t,1711.19,1716.07)
 const v=(u,w,x,y,z)=>mix(mix(mix(mix(u,w,a),x,b),y,d),z,e)
 return {x:v(960,558,461,611,960),y:v(448,426,358,425,467),s:v(1,.67,.485,.64,.965),cy:v(99,112,115,111,91),b,e}
}
const transfers=[
 [6,5,1509.43,1512.96],
 [5,4,1589.49,1593.48],
 [4,3,1640.04,1643.62],
 [3,2,1674.46,1677.4],
 [2,1,1680.18,1682.92],
 [1,2,1700.91,1703.01],
 [2,3,1703.01,1705.18],
 [3,4,1705.18,1707.41]
]
function weighing(t){
 let n=6
 for(let [u,v,a,b] of transfers){
  if(t<a)break
  if(t<=b)return {n:Math.max(u,v),r:u>v?(t-a)/(b-a):1-(t-a)/(b-a)}
  n=v
 }
 return {n,r:0}
}
function spot(n,i){
 const r=n===6?28:n===5?33.8:42.26
 return [524+(i-(n-1)/2)*(n===6?61:r*2.18),-182-r-(n===6?3:4.4),r]
}
const desk=i=>[(5.5-i)*92.55,368,42.26]
function place(n,i,r){
 if(i>=n)return desk(i)
 let q=spot(n,i)
 if(!r)return q
 if(i<n-1){
  const a=spot(n-1,i)
  return q.map((v,k)=>mix(v,a[k],E(r,.17,.58)))
 }
 // Carry the outer ball over its pan rim, off the arm and down to the
 // next vacant place on the table. Reverse the same route for the choice.
 const end=desk(i),rise=E(r,0,.2),across=E(r,.11,.37),fall=E(r,.29,.76),home=E(r,.68,1)
 return [mix(mix(q[0],778,across),end[0],home),mix(mix(q[1],-334,rise),end[1],fall),mix(q[2],end[2],across)]
}
function instrument(t){
 const {x,y,s,e}=geom(t),{n,r}=weighing(t)
 const theta=tilt*E(t,1713.56,1716.99)
 scale(x,y,s,theta)
 for(let d of [-1,1])for(let i=0;i<6;i++){
  let [u,v,R]=place(n,i,r)
  if(i<4&&theta){u+=524*(Math.cos(theta)-1);v+=d*524*Math.sin(theta)}
  ball(x+d*u*s,y+v*s,R*s)
 }
 const num=(6-n)+E(r,.35,.83)
 if(num>0){
  let w=(92.55*num+18)*s
  line(x-w,y+421*s,x+w,y+421*s,'#8BBCED',4,E(num,0,.6))
 }
}
function captions(t){
 let {x,cy}=geom(t)
 const items=[[6,1457.12,1459.04,1505.43],[5,1511.14,1513.12,1589.24],[4,1591.52,1593.75,1639.41],[3,1641.92,1643.82,1674.52],[2,1676.18,1677.61,1680.08],[1,1681.69,1683.04,1700.99],[4,1706.82,1708.1,1712.87]]
 for(let [n,a,b,d] of items){
  mark('case'+n,x,cy,85,t,a,b,1-E(t,d-.65,d))
 }
 for(let [n,a,b]of [[2,1524.88,1589.39],[4,1595.22,1639.47],[6,1643.31,1672.36]]){
  scope(win(t,a,b,.5),()=>{
    mark('tab'+n,x-106,628,49,t,a,a+.57)
    label('on the table',x+27,628,42,W,E(t,a+.49,a+(n===2?2.8:1.31)))
  })
 }
}
function probabilities(t){
 const {b}=geom(t)
 const fade=1-E(t,1671.43,1673.28)
 scope(fade,()=>{
  const sx=mix(1270,962,b),px=mix(1644,1176,b),spread=mix(246,239,b)
  mark('sP',px,69,55,t,1481.36,1482.27)
  for(let i=0;i<3;i++){
   const y=433+(i-1)*spread,hue=HUES[i]
   const times=[[1460.1,1463],[1463.26,1465.84],[1466.07,1469.23]][i]
   const focus=Math.max(...[
    [[1460.6,1463.8],[1565.11,1567.12],[1619.14,1620.5],[1628.29,1630.41],[1655.83,1657.4]],
    [[1463.6,1465.8],[1516.02,1557.74],[1598.7,1616.48],[1630.13,1631.16],[1645.46,1655.52]],
    [[1466.55,1469.91],[1567.05,1569.05],[1620.5,1622.1],[1630.85,1632.19],[1657.09,1658.23]]
   ][i].map(([a,b])=>win(t,a,b,.4)))
   sign(sx,y,mix(249,177,b),i,E(t,...times),focus)
   function result(k,a,d,end,prob,extra){
    const alpha=1-E(t,end-.86,end)
    if(alpha<=0||t<=a)return
    scope(alpha,()=>{
     const s=mix(78,58,b)
     const x=extra?px-50*E(t,extra[1]-.61,extra[1]+.04):px
     mark(k,x,y,s,t,a,d)
     if(extra)row(t,px+41,y,s,[['equal',extra[1],extra[1]+.38],[extra[0],extra[1]+.4,extra[2]]],.04)
     // A common probability scale; the rising and falling outcomes move
     // symmetrically. Zero is always written, never shown as a missing fraction.
     const u=E(t,d-.21,d+.72)
     if(u<=0)return
     let xL=sx-mix(116,83,b),span=mix(446,354,b)
     line(xL,y+88,xL+span*u,y+88,'#335471',5)
     if(prob)line(xL,y+88,xL+span*u*prob,y+88,hue,12)
    })
   }
   result(['six_a','six_b','halfr'][i],[1477.11,1478.66,1479.4][i],[1478.54,1479.17,1480.82][i],1508.27,[.5,0,.5][i])
   result(['five_a','five_b','five_c'][i],[1565.33,1535.21,1567.06][i],[1566.94,1537.14,1568.94][i],1590.27,[5/12,1/6,5/12][i],i===1?['raw2',1554.08,1555.97]:null)
   result(['four_a','four_b','four_c'][i],[1619.24,1609.31,1620.59][i],[1620.46,1610.58,1621.93][i],1640.49,1/3,i===1?['raw4',1610.88,1612.36]:null)
   result(['three_a','half','three_c'][i],[1655.62,1654.38,1656.83][i],[1656.78,1655.35,1658.26][i],1673.34,[.25,.5,.25][i])
  }
 })
}


function derivation(t){
 for(let [n,a,b,c,d,e] of [[5,1561.68,1563.14,1565.28,1567.05,1571.35],[4,1617.38,1618.61,1619.23,1620.61,1624.73]]){
  const prefix=n===5?'five':'four'
  scope(win(t,a,e,.58),()=>row(t,461,762,69,[
   ['left'+n,a,b],['equal',b,b+.41],[prefix+'_a',c,d-.26],['plus',d-.24,d+.08],[prefix+'_c',d+.09,d+1.4]
  ],.21))
 }
 scope(win(t,1625.84,1639.58,.56),()=>row(t,461,762,61,[
  ['sh',1625.85,1626.54],['equal',1626.67,1627.42],['log3',1631.02,1634.1],
  ['ap',1634.25,1634.83],['result4',1634.95,1636.37],['bits',1636.4,1637.99]
 ],.165))
 scope(win(t,1658.35,1672.31,.48),()=>row(t,461,762,51,[
  ['sh',1658.37,1659.12],['equal',1659.26,1660.52],['double',1661.24,1663.41],
  ['plus',1663.53,1663.96],['single',1663.97,1665.59],['equal',1665.87,1666.54],
  ['result3',1666.78,1668.62],['bits',1668.73,1670.14]
 ],.147))
}
function chart(t){
 let chosen=E(t,1700.34,1702.3)
 const timing=[
  [1496.9,1498.95,1485.43,1491.63],
  [1506.51,1508.24,1575.54,1580.29],
  [1623.15,1625.21,1636.62,1638.24],
  [1640.21,1641.96,1668.82,1670.61],
  [1674.4,1676.02,1676.36,1679.58],
  [1680.25,1681.72,1681.81,1684.59]
 ]
 scope(1-E(t,1710.63,1712.85),()=>{
  for(let j=0;j<6;j++){
   const [a,b,u,v]=timing[j],n=6-j,cy=104+130*j
   mark('case'+n,1420,cy,55,t,a,b)
   if(j===0){
    // Move the first computed entropy around (not through) the probability column.
    let p=E(t,1493.67,1496.43),q=E(t,1496.56,1499.5)
    row(t,mix(558,1694,p),mix(822,cy,q),mix(78,48,p),[
     ['sh',1484.35,1486.3],['equal',1486.34,1487.53],['one',1488.47,1489.16],['bit',1489.35,1491.3]
    ],.19)
   }else{
    let D=v-u
    row(t,1694,cy,48,[['sh',u,u+.21*D],[j===3?'equal':'ap',u+.22*D,u+.34*D],
     ['result'+n,u+.35*D,u+.72*D],['bits',u+.74*D,v]],.14)
   }
   const size=[n/12,1-n/6,n/12].reduce((h,p)=>p?h-p*Math.log2(p):h,0)
   const p=j===0?E(t,1500.46,1503.54):E(t,v-.33,v+.86)
   if(p>0){
    line(1366,cy+52,1366+465*p,cy+52,'#284A70',4)
    line(1366,cy+52,1366+465*size/Math.log2(3)*p,cy+52,'#61B5FF',11)
    if(j===2&&chosen)line(1366,cy+52,1831,cy+52,Y,13,chosen)
   }
  }
  ink('M 1467 331 C 1428 305 1350 320 1342 353 C 1332 410 1431 419 1472 391 C 1514 361 1471 321 1446 318',Y,5,E(t,1701.18,1702.97))
 })
}
function draw(t){
 instrument(t)
 captions(t)
 probabilities(t)
 derivation(t)
 chart(t)
}
module.exports={init,draw}
