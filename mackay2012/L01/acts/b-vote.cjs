'use strict'
const {c,W,A,Y,G,R,L,K,E,scope,mix,pulse,win,ready,wr,put,label,say,local,line,ray,brace,disk,ring,ink,smile,hand,swipe,frame}=require('./b-pen.cjs')
// These are the lecture's five bits, not the seven bits in book figure 1.8.
const source='01101',tx=source.split('').map(b=>b.repeat(3)).join(''),noise='000100000101000'
const rx=Array.from(tx,(b,i)=>b^noise[i]).join('')
const count=v=>Array.from(v,Number).reduce((a,b)=>a+b,0)
const groups=rx.match(/.../g),vote=v=>+(count(v)>1)
const dec=groups.map(vote).join('')
const lines=Array.from({length:8},(_,i)=>i.toString(2).padStart(3,'0'))
const called=[1768.74,1769.78,1771.08,1772.39,1773.73]
const tbits=[1569.59,1570.18,1570.74,1571.56,1571.82,1572.08,1572.76,1573.04,1573.32,1573.94,1574.26,1574.66,1575.50,1575.88,1577.27]
const nbits=[1596.16,1596.58,1598.01,1598.92,1599.56,1600.21,1601.45,1601.91,1602.32,1603.58,1603.94,1604.42,1604.93,1605.40,1605.84]
const rbits=[1618.18,1618.63,1619.09,1620.62,1621.17,1621.58,1622.68,1623.04,1623.36,1624.27,1624.73,1625.06,1625.83,1626.19,1626.53]
async function init(){
 if(rx!=='000011111101111'||dec!=='01111'||source[1]!==dec[1]||source[3]===dec[3])throw Error('bit sequence')
 await ready({
  plus:'\\oplus',eq:'=',n2:['2',Y],g0:['0',G],g1:['1',G],r0:['0',R],r1:['1',R],N:['N',Y],
  dots:'\\vdots',frac0:['\\tfrac{0}{3}',A],frac2:['\\tfrac{2}{3}',A],frac3:['\\tfrac{3}{3}',A]
 })
}
const key=z=>+z?'one':'zero'
function geom(t){
 const compact=E(t,1628.24,1633.01)-E(t,1775.21,1779.48)
 const z=E(t,1581.88,1586.49),h=E(t,1611.51,1615.69)
 return {
   sym:165-65*compact,e:263-88*compact,
   x:i=>mix(461+314*i,305+207*i,compact),
   s:97-28*compact,d:75-24*compact,
   ys:157+33*(1-z)-28*h,yt:324+128*(1-z)-40*h,yn:584-139*h,yr:607,
   yhat:776, compact
 }
}
function blocks(t,g){
 const {x,s,d,sym,e,ys,yt,yn,yr,yhat}=g
 const keep=i=>1-E(t,1819.61+i*.33,1820.17+i*.33)
 function header(k,y,a,b){
  if(k==='s'){
   const into=E(t,1558.9,1561.6)
   put('s',mix(250,sym,into),mix(85,y,into),mix(70,s*.97,into))
  }else
  wr(k,sym,y,s*.97,t,a,b)
  wr('eq',e,y+(k==='sh'?9:0),s*.87,t,b-.07,b+.46)
 }
 scope(keep(-1),()=>{
 header('s',ys,1560.18,1561.18)
 header('t',yt,1567.20,1568.42)
 header('n',yn,1582.3,1583.42)
 header('r',yr,1613.01,1614.06)
 header('sh',yhat-9,1768.05,1768.81)
 })
 const flash=win(t,1640.57,1644.75,.46)
 const scan=win(t,1614.97,1618.05,.56)
 const flip=win(t,1598.76,1601.7,.47)
 const show=win(t,1768.26,1775.14,.46)
 for(let i=0;i<5;i++)scope(keep(i),()=>{
   const hit=i===1
   let X=x(i),a=[1563.87,1564.28,1564.55,1564.9,1565.35][i]
   let u=win(t,tbits[i*3]-.42,tbits[i*3+2]+.57,.28)
   wr(key(source[i]),X,ys,s,t,a,a+.34)
   if(u)swipe(X,ys+s*.51,s*.69,A,1,u)
   if(show){
    let f=win(t,called[i]-.35,called[i]+1.04,.33)
    if(f)frame(X,yr,2*d+s*.83,s*.98,Y,1,f,3.2)
   }
   const q=E(t,1693.08+i*.51,1693.75+i*.51)
   if(q)brace(X,yr+s*.59,d*2.7,21,A,q)
   for(let j=0;j<3;j++){
    let b=i*3+j,z=noise[b],xx=X+d*(j-1)
    wr(key(tx[b]),xx,yt,s,t,tbits[b],tbits[b]+(tx[b]==='1'?.235:.364))
    wr(z==='1'?'y1':'zero',xx,yn,s,t,nbits[b],nbits[b]+(z==='1'?.29:.36))
    const u=win(t,1620.02,1622.24,.36)
    if(z==='1'){
     const m=Math.max(scan,hit?Math.max(flash,u,flip):0)
     if(m)frame(xx,yn,s*.78,s*.99,Y,1,m,3.2)
     if(flash&&hit){put('y1',xx,yt,s,flash);put('r0',xx,yr,s,flash)}
    }
    wr(key(rx[b]),xx,yr,s,t,rbits[b],rbits[b]+.32)
    if(z==='1'){
     const on=E(t,rbits[b]+.3,rbits[b]+.64)
     const showError=1-E(t,1643.69,1646.44)+(hit?E(t,1782.35,1783.4):E(t,1797.86,1798.92))
     if(on&&showError)put('r'+rx[b],xx,yr,s,on*showError)
    }
   }
   wr('g'+dec[i],X,yhat,s,t,called[i],called[i]+.49)
 })
 if(t>1782.05){
  scope(keep(1),()=>{
  const xx=x(1)
  // The two votes for one are circled, not the whole triple.
  c.beginPath()
  c.ellipse(xx+d*.5,yr-2,81,54,0,-Math.PI/2,-Math.PI/2+Math.PI*2*E(t,1785.25,1786.42))
  c.strokeStyle=G;c.lineWidth=4.3;c.stroke()
  ring(xx,yhat,57,G,4.6,1,E(t,1786.28,1787.35))
  ring(xx,ys,59,G,4.6,1,E(t,1788.04,1788.91))
  local(xx,ys,1,()=>ink('M43 37 C121 85 158 42 158 159 L158 521 Q158 618 58 641',G,4,E(t,1788.75,1790.58)))
  smile(xx+98,826,.61,true,E(t,1790.67,1791.89))
  })
  scope(keep(3),()=>{
  const z=x(3)
  for(let a of [-d,d])swipe(z+a,yn+50,71,R,E(t,1797.92+(a>0?.44:0),1798.77+(a>0?.46:0)))
  ring(z,yhat,57,R,4.5,1,E(t,1800.36,1801.65))
  smile(z+101,826,.63,false,E(t,1803.64,1804.93))
  })
  for(let j of [0,2,4])swipe(x(j),yhat+56,73,G,E(t,1812.4+j*.22,1813.27+j*.22),keep(j))
 }
}
function mean(t,g){
 const a=win(t,1694.17,1710.25,.68)
 scope(a,()=>{
  groups.forEach((v,i)=>{
   const x=g.x(i),y=799,n=count(v)
   const f=E(t,1694.56+i*.09,1695.67+i*.1),z=E(t,1696.34,1698.26)
   const cx=x-64+n*(128/3)
   wr('frac'+n,x,727,46,t,1694.28+i*.11,1695.68+i*.1)
   line(x-64,y,x+64,y,W,2.9,f)
   for(let j=0;j<4;j++)line(x-64+j*128/3,y-7,x-64+j*128/3,y+7,W,2.9,f)
   dotOn()
   function dotOn(){
    disk(cx,y,10,A,f)
    const lo=x+(n<2?-64:64)
    if(z)line(lo,y,cx,y,G,5,z)
    disk(lo,y,10,G,z)
    wr('zero',x-64,y+38,39,t,1696.74,1697.61)
    wr('one',x+64,y+38,39,t,1696.03,1696.91)
   }
  })
 })
 const k=win(t,1716.39,1737.26,.62)
 if(k)scope(k,()=>{
  const x=g.x(1),y=776
  wr('N',x-65,y,63,t,1718.87,1719.55)
  wr('eq',x,y,54,t,1719.8,1720.62)
  wr('three',x+62,y,61,t,1720.64,1721.37)
 })
}
function xor(t){
 const m=E(t,1644.22,1648.41)
 const on=1-E(t,1659.15,1663.78)
 if(!on)return
 scope(on,()=>{
  const y=379+338*m
  const x=1537
  wr('r',x-161,y,74,t,1632.21,1632.87)
  wr('eq',x-82,y,67,t,1632.88,1633.29)
  wr('t',x-4,y,74,t,1633.33,1633.86)
  wr('plus',x+76,y,67,t,1634.2,1634.99)
  wr('n',x+166,y,74,t,1635.25,1636.23)
  hand('modulo',x-31,y+101,.79,t,1637.39,1639.95,Y)
  wr('n2',x+149,y+106,60,t,1639.96,1640.69)
 })
}
function headings(t){
 const rise=E(t,1699.79,1707.67)
 const y=411-226*rise
 const cap=263-184*rise
 say('Decoder',1537,cap,67,W,t,1647.94,1651.46)
 wr('r',1370,y,83,t,1652.28,1653.66)
 ray(1444,y,1630,y,E(t,1655.63,1656.88),W,4.1)
 wr('sh',1716,y-9,83,t,1656.91,1658.62)
 const q=1-E(t,1735.79,1738.06)
 if(q)scope(q,()=>{
  say('Best of',1485,401,63,W,t,1707.73,1714.43)
  wr('N',1651,401,74,t,1714.65,1715.91)
  say('Best of',1485,544,63,W,t,1725.76,1727.93)
  wr('three',1651,544,71,t,1728.05,1729.22)
  say('Majority vote',1539,699,64,G,t,1730.13,1733.25)
  say('decoder',1539,793,57,G,t,1733.36,1735.59)
 })
}
function decoder(t){
 const fill=E(t,1758.91,1760.64)
 const selected=[0,1,6,7]
 const times=[1738.18,1740.92,1744.21,1750.93]
 const outputs=[1740.01,1742.57,1748.38,1752.87]
 const focus=groups.map((v,i)=>[v,win(t,called[i]-.32,called[i]+1.04,.29)])
 for(let j=0;j<8;j++){
  const row=lines[j],order=selected.indexOf(j),extra=order<0
  const y=extra?283+74*j:mix([314,440,641,765][order],283+74*j,fill)
  const a=extra?1760.08+.21*(j-2):times[order]
  const b=extra?a+.75:outputs[order]
  if(t<a)continue
  const v=extra?fill:1
  const size=extra?58:mix(75,58,fill)
  const x=1370,z=1716
  const correct=E(t,1747.08,1747.45)
  if(extra&&fill<.78)continue
  scope(v,()=>{
   const g=extra?.155:.265
   for(let m=0;m<3;m++){
    const h=a+m*g
    wr(key(row[m]),x+(m-1)*size*.81,y,size,t,h,h+g+.12)
   }
   const start=extra?a+.38:[1739.33,1741.92,1745.64,1752.04][order]
   ray(1477,y,1628,y,E(t,start,start+(extra?.42:.52)),W,3.5,1,13)
   if(j===1){
    wr('one',z,y,size,t,b,b+.39,1-correct)
    wr('g0',z,y,size,t,1747.63,1748.21)
   }else wr('g'+vote(row),z,y,size,t,b,b+.45)
   const hi=focus.reduce((a,[k,p])=>k===row?Math.max(a,p):a,0)
   if(hi)frame(1541,y,517,65,Y,1,hi,3.5)
  })
 }
 wr('dots',1370,538,47,t,1743.26,1743.74,1-E(t,1758.85,1759.43))
}
function draw(t){
 const g=geom(t)
 blocks(t,g)
 if(t>1632&&t<1664)xor(t)
 if(t>1647&&t<1778)scope(1-E(t,1774.54,1776.02),()=>{
  headings(t)
  if(t>1738)decoder(t)
 })
 if(t>1694&&t<1738)mean(t,g)
}
module.exports={init,draw}
