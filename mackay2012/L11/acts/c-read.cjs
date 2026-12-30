const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S

const prev=require('./b.cjs')
const {graph,scale,cv}=require('./b-cluster.cjs')
const left={align:'left'}
const quiet='#B9D4ED'
async function init(){
 await prev.init()
 await load({c10:['10',Y],c0:['0',Y],csig:[math`\sigma`,Y],csig2:[math`\sigma^2`,Y],cep:'e',
  c2:'2',cnum:[math`\tfrac12\left\|\mathbf m^{(k)}-\mathbf x^{(n)}\right\|^2`,V],cpar:[math`\left\|\mathbf m^{(k)}-\mathbf x^{(n)}\right\|^2`,V],
  cpri:[math`\pi_1=\pi_2=\cdots=\pi_K`,G],ckn:[math`k_n`,G],cks:[math`\{k_n\}`,G],cms:[math`\{\mathbf m_k\}`,R],cstar:['*',Y],
  cpost:[math`P`,W],ccond:math`\,\bigm|\,`,cdat:[math`\{\mathbf x^{(n)}\}`,C],cam1:[math`m_1`,C],cam2:[math`m_2`,O]})
}
function contrast(t){
 if(t<1517.74)return prev.last(t)
 const go=E(t,1517.74,1521.25)
 const u=E(t,1547.38,1551.25)
 const a=win(t,1519.46,1527.65,1.48)
 scope(1-u,()=>frame(mix(960,504,go),413,1,()=>{
  scale(t);graph(t,15)
  rule(t,136,777,864,777,1519.46,1520.91,Y,5.2,a)
  rule(t,136,777,136,49,1520.53,1522.23,Y,5.2,a)
  at('c0',136,821,36,t,1522.37,1523.21,a)
  at('c10',864,821,36,t,1523.13,1524.27,a)
  at('c10',93,49,36,t,1523.14,1524.29,a)
 },500,413))
 const side=E(t,1550.19,1555.21),keep=1-E(t,1566.05,1568.95)
 scope(keep,()=>frame(mix(1432,509,side),433,1,()=>{
  rule(t,1130,741,1130,96,1526.4,1528.88,W,3.7,1,15)
  rule(t,1089,701,1792,701,1529.74,1531.84,W,3.7,1,15)
  // The lecturer moves the two 0 and 10 ticks to the centres of the long narrow lobes.
  for(const j of [0,1]){
   const x=1213+j*459,p=j?1534.19:1532.19
   const q=E(t,p,p+2.25)
   local(x,409,1,()=>{
    const col=j?O:C
    c.beginPath();c.ellipse(0,0,31,261,.036,-Math.PI/2,Math.PI*(-.5+2*q));stroke(col,5,q)
    c.beginPath();c.ellipse(0,0,19,239,.035,-Math.PI/2,Math.PI*(-.5+2*E(t,p+.82,p+2.51)));stroke(col,2.2,.69)
   })
   const k=j?'bn10':'bn0'
   const a=1536.3+j*.8
   rule(t,x,701,x,714,a,a+.35,W,3)
   at(k,x,761,49,t,a,a+.95)
   rule(t,1130,670-j*522,1118,670-j*522,a+1.48,a+1.88,W,3)
   at(k,1069,670-j*522,49,t,a+1.49,a+2.34)
  }
 },1432,433))
}
function bell(t,a,b,x,y,s,col){
 const p=E(t,a,b)
 if(!p)return
 c.beginPath()
 for(let j=0;j<=150;j++){
  const z=(j/150*p-.5)*6.4
  const u=x+z*s,v=y-1.92*s*Math.exp(-.5*z*z)
  if(j===0)c.moveTo(u,v);else c.lineTo(u,v)
 }
 stroke(col,5)
}
function gaussian(t){
 const u=E(t,1567.01,1570.71)
 const q=E(t,1566.09,1572.12)
 const down=E(t,1586.48,1593.11)
 const x=mix(1342,960,u)
 const y=mix(339,153,down)
 scope(1-E(t,1583,1587.69),()=>{
   row(t,x,y,66,[['bd',1565.84,1566.94],['bl',1566.58,1566.95],['bmk',1566.77,1567.35],['bc',1567.16,1567.47],['bx',1567.23,1567.99],['br',1567.75,1568.14],['beq',1568.04,1568.7],['cnum',1568.52,1570.49]],.115)
 })
 const Y0=mix(612,249,down)
 const X0=588
 rule(t,X0-263,Y0+84,X0+280,Y0+84,1570.17,1571.78,W,3.3)
 bell(t,1570.7,1572.81,X0,Y0+84,82.4,C)
 rule(t,X0+20,Y0+20,X0+92,Y0+20,1572.71,1573.8,Y,4,1,16)
 at('cep',977,Y0,108,t,1572.19,1573.1)
 at('bmin',1060,Y0-79,52,t,1573.16,1573.67)
 const num=layout(1380,Y0-127,46,[['bhalf',1573.46,1574.44],['cpar',1574.38,1576.6]],.12)
 paint(t,num)
 rule(t,1112,Y0-60,1648,Y0-60,1576.02,1576.93,W,3.25)
 at('csig2',1380,Y0-19,51,t,1576.74,1578.33)
 const ring1=win(t,1578.34,1588.88,1.28)
 under(t,num[0],1578.51,1579.31,Y,.95,ring1)
 local(1380,Y0-127,1,()=>{
   c.beginPath();c.ellipse(0,0,280,66,-.01,-1.7,2*Math.PI*E(t,1580.69,1582.9)-1.7);stroke(V,3.5,ring1)
 })
}
function spherical(t){
 const q=E(t,1590.1,1592.8)
 at('bK',448,472,73,t,1592.16,1594.56)
 letters('Gaussians',677,472,74,W,t,1594.4,1601.41)
 const u=E(t,1618.4,1620.38)
 letters('spherical',628,373,57,T,t,1621.54,1625.71)
 letters('all same',575,605,68,W,t,1604.53,1608.37)
 at('csig',759,605,81,t,1608.36,1610.45)
 rule(t,815,594,1339,274,1608.75,1611.09,Y,3.7,1,17)
 at('cpri',644,747,66,t,1630.17,1636.77)
 // Each radius is the same length, even as the direction changes.
 const x=1387,y=599,r=181
 const cut=E(t,1611.4,1613.87)
 ring(x,y,r,T,4.8,1,cut)
 for(const [i,a] of [-.09,-1.58,-.76].entries()){
  local(x,y,1,()=>{
   rule(t,0,0,r-1,0,1613.76+i*.98,1614.71+i*.99,Y,3.7,1,16)
  },a)
 }
 disk(x,y,5.9,W,cut)
 at('csig',1488,624,57,t,1615.25,1616.35)
 at('csig',1350,507,57,t,1615.72,1616.86)
}
function assign(t){
 const a=E(t,1641.33,1646.43),b=E(t,1666.84,1669.97)
 const x=mix(960,505,a),z=mix(1,.54,a)
 scope(1-b,()=>frame(x,435,z,()=>{gaussian(t);spherical(t)}))
 // Revisit the live first dataset. Retain its first assignment and update separately.
 const p=clamp((t-1653.89)/2.29),q=clamp((t-1660.36)/3.12)
 const sec=p<1?1033.44+.77*p:q<.02?1046:1113.4+.76*q
 scope(a*(1-E(t,1675.2,1679.29)),()=>frame(1387,419,.905,()=>{
  scale(t);graph(sec,0,E(t,1651.17,1654.97))
 },500,413))
}
function posterior(t){
 const shrink=E(t,1730.04,1735.27),out=E(t,1769.41,1772.14)
 const X=mix(958,1405,shrink)
 const ss=mix(1,.56,shrink)
 const q=E(t,1714.52,1717.55)
 const a=E(t,1685.35,1690.91)
 scope(1-out,()=>frame(X,435,ss,()=>{
  const py=mix(294,177,a)+139*(1-E(t,1678.1,1681.53))
  at('bK',505,py,84,t,1674.95,1676.59)
  letters('means',693,py,83,W,t,1676.32,1679.31)
  rule(t,865,py,1013,py,1679.12,1680.93,W,4.8,1,21)
  letters('MAP',1170,py,98,Y,t,1680.25,1683.07)
  at('cstar',1323,py-50,64,t,1756.02,1756.96)
  scope(1-q,()=>{
   letters('adjusts',602,411,68,W,t,1688.21,1693.12)
   at('ckn',894,411,88,t,1698.55,1701.93)
   letters('and',1080,411,64,W,t,1706.13,1708.53)
   at('cms',1309,411,88,t,1708.86,1713.4)
  })
  const ar=[['cpost',1719.12,1720.48],['bl',1720,1720.79],['cks',1723.1,1725.68],['bc',1725.49,1725.9],['cms',1726.17,1729.02],['ccond',1723.46,1724.42],['cdat',1724.23,1726.93],['br',1726.71,1727.32]]
  const end=layout(963,604,86,ar,.125)
  letters('maximise',960,mix(621,430,E(t,1716.1,1718.65)),65,V,t,1714.19,1717.83)
  paint(t,end)
  underline(t,1170,246,236,1756.26,1758.4,Y,4,win(t,1756.26,1765.4,1.42))
  underline(t,end[6].x,694,end[6].w,1759.48,1761.08,C,4,win(t,1759.4,1766.49,1.41))
 }))
 scope(shrink*(1-out),()=>frame(504,437,.525,()=>{
  gaussian(1640);spherical(1640)
  for(const [j,y] of [373,605,747].entries()){
   const a=1751.84+j*.85
   rule(t,273,y,368,y,a,a+.94,Y,5.8,win(t,a,1757.84,1.21),24)
  }
 }))
}
function draw(t){
 if(t<1570.3)contrast(t)
 if(t>=1565.83&&t<1639.56){gaussian(t);spherical(t)}
 if(t>=1639.56&&t<1679.3)assign(t)
 if(t>=1674.81)posterior(t)
}
module.exports={init,draw,gaussian,spherical,posterior,bell}
