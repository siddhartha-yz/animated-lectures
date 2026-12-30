const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
// Keep the first two rows in sight until he says “the third equation”.
// The changed quantities in the second equality are means, marked with bars.
const A=require('./c-law.cjs')
async function init(){
 await load({
  cfA:[math`\beta\widetilde F(\mathbf a)`,C],cEB:[math`E(\mathbf x;\mathbf J)`,R],
  cqxa:[math`Q(\mathbf x;\mathbf a)`,G],cqinv:[math`\frac1{Q(\mathbf x;\mathbf a)}`,G],
  cQln:[math`\ln`,G],cXbm:[math`\bar x_m`,C],cXbn:[math`\bar x_n`,V],cOpen:[math`\Bigl(`,R],cClose:[math`\Bigr)`,R],
  cH:[math`H_2^{(e)}(q_n)`,G],chq:[math`H_2^{(e)}`,G],csumq:[math`\sum_n`,G],
  cprob:[math`q_n`,G],cequal:'=',cplus:'+',cmi:'-',cvar:[math`\mathbf{a}`,Y],
  cTip:[math`Q_n(x_n;a_n)`,G],cTan:math`\tanh`,ctleft:'(',ctright:')',ccpar:',',
  csmallq:[math`q`,G],cXbar:[math`\bar x`,C],cup:[math`+1`,C],cdown:[math`-1`,V],cinput:[math`a`,Y],
  cxb:[math`\bar{x}_n`,V],cresult:math`\Rightarrow`,cgs:math`\sum_n`
 })
}
function part(u,v,q,r,x=0){return [u,v,q,r,x]}
function renderTop(t,y1,y2,k){
 const u=E(t,1570.58,1572.83)
 scope(u*(1-k),()=>{
  paint(t,A.energy(t,960,y1,62,-90))
  if(t<1573.12)return
  const r=A.qlamp(t,868,y2,67,-90)
  underline(t,r[0].x,y2+60,r[0].w,1572.35,1574.12,G,4.1,1-E(t,1576.29,1578.49))
 })
}
function raw(t,x,y,size){
 const u=layout(x,y,size,[
  ['cfA',1577.44,1580.74],['aEq',1578.88,1580.98,.24],['cb',1579.44,1580.99,.2],
  ['csp',1579.97,1581.04,.11],['cqxa',1580.22,1581.42,.09],['cEB',1580.83,1582.46,.12],
  ['cmi',1581.13,1581.94,.28],['csumqX',1581.52,1582.46,.24],['cqxa',1581.86,1583.18,.08],
  ['cQln',1582.27,1583.57,.12],['cqinv',1582.75,1584.46,.17]
 ],.13)
 return u
}
function evaluated(t,x,y,s,live=true){
 const arr=layout(x,y,s,[['aEq',1601.49,1602.31],['cb',1602.37,1603.61,.27],['cOpen',1602.58,1604.08,.06],
 ['cmi',1603.36,1604.24,.09],['chalf',1603.65,1604.98,.055],['csum',1604.39,1606.26,.096],
 ['cJ',1614.31,1616.58,.084],['cXbm',1617.2,1619.22,.148],['cXbn',1619.56,1621.67,.158],
 ['cmi',1605.27,1605.93,.23],['csn',1605.43,1606.74,.18],['ch',1606.08,1607.21,.14],
 ['cXbn',1606.94,1608.45,.095],['cClose',1603,1604.34,.015],['cmi',1602.44,1603.01,.19],
 ['csumq',1602.88,1604.34,.16],['cH',1603.51,1605.74,.065]],.1)
 paint(t,arr)
 if(live){
  const r=arr
  const k=win(t,1603.66,1610.37,1.67)
  underline(t,(r[2].l+r[13].r)/2,y+s*1.44,r[13].r-r[2].l,1603.71,1605.75,R,4.3,k)
  const l=r[7].l,h=r[8].r
  underline(t,(l+h)/2,y+.85*s,h-l,1621.67,1623.41,G,4.7,1-E(t,1626.3,1628.8))
  under(t,r[7],1629.62,1631.69,C,.83,1-E(t,1634.61,1636.92))
  for(let i of [8,12])under(t,r[i],1630.64,1632.48,V,.83,1-E(t,1634.61,1636.92))
  under(t,r[5],1637.29,1639.3,Y,1.38,1-E(t,1642.16,1645.46))
  under(t,r[6],1639.44,1641.12,Y,.91,1-E(t,1642.67,1645.77))
  underline(t,r[16].x+s*1.31,y+.82*s,s*1.07,1667.61,1669.39,G,4.6,1-E(t,1674,1675.97))
  under(t,r[8],1674.13,1675.07,V,.86,1-E(t,1678.35,1680.84))
 }
 return arr
}
function relation(t){
 const a=E(t,1646.78,1651.73),b=E(t,1651.85,1656.14)
 const x=710-229*b
 const r=row(t,x,619,80,[['ctheta',1649.04,1651.32],['aEq',1651.41,1652.27,.22],['cvar',1653.52,1655.51,.23]],.12)
 const z=layout(1173,619,79,[['ca',1655.83,1657.93],['cresult',1660.68,1662.03,.47],['cprob',1662.34,1664.23,.44],['cresult',1664.64,1665.64,.42],['cxb',1665.26,1667.27,.45]],.15)
 paint(t,z)
 under(t,z[2],1668.29,1669.51,G,.77,1-E(t,1673.67,1675.82))
 under(t,z[4],1674.31,1676.31,V,.77,1-E(t,1678.91,1680.91))
}
function draw(t){
 const a=E(t,1597.86,1602.88),u=E(t,1644.28,1648.63)
 const leave=E(t,1680.17,1685.64)
 scope(1-leave,()=>{
  frame(960+313*E(t,1678.62,1682.33),440-66*leave,1-.43*E(t,1678.62,1682.33),()=>{
   renderTop(t,149-45*a,368-86*a,E(t,1596.74,1600.06))
   const y=642-410*a-88*u
   const d=raw(t,960,y,64)
   paint(t,d)
   const l=d[7].l,r=d[10].r
   underline(t,(r+l)*.5,y+97,r-l,1584.88,1587.64,G,4.42,1-E(t,1590.79,1592.96))
   under(t,d[5],1591.4,1593.62,R,.8,1-E(t,1599.89,1602.87))
   under(t,d[4],1598.89,1600.32,G,.8,1-E(t,1601.78,1603.45))
   if(t>1601.07){
    const z=evaluated(t,960,573-189*u,65)
    if(t>1647)relation(t)
   }
  })
 })
}
async function ready(){await init();await load({csumqX:[math`\sum_{\mathbf x}`,G]})}
module.exports={init:ready,draw,evaluated,raw}
