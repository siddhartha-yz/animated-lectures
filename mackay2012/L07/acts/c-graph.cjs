// pp.36–41. A point is placed with MacKay's chalk, and only later does
// the sketch grow around it. Geometry is evaluated at full precision.
const {W,c,K,Y,C,V,G,T,E,M,mix,win,pulse,ramp,mark,at,load,geom,row,layout,paint,move,along,box,
       scope,slant,ink,hand,letters,underline,fly,arc,local,line,disk,arrow,tip}=require('./ink.cjs')
const R=require('./b-reverse.cjs'),H=require('./b-mutual.cjs')
const N=require('./a-network.cjs')
const entropy=p=>p<=0||p>=1?0:-p*Math.log2(p)-(1-p)*Math.log2(1-p)
const mi=p=>entropy(.1+.8*p)-entropy(.1), max=mi(.5)
async function init(){
 await N.init();await H.init();await R.init()
 // Minimal set of carry-over chalk from the last frame of b.
 await load({bsum:'\\sum',bu1:['0.18',G],bu0:['0.82',G],btimes:M`\times`,bplus:'+',
  bf:['0.1',Y],bx1:['P(x=1)',V],bv1:['0.1',V],
  cx0:['P(x=0)',V],c0:['0',V],c1:['1',V],ch:[M`\tfrac12`,V],cI0:['0',Y],cp:['P',V],
  cCap:['C(Q)',C],cOpt:[M`P_X^\star`,V],cMax:M`\max`,cIn:['P_X',V],
  cBSC:[M`\mathrm{BSC}`,C],cOptVal:[M`\left(\tfrac12,\tfrac12\right)`,V]
 })
}
function adopt(t){
 const blend=E(t,1627.84,1630.27)
 // Freeze the old comparison until “what have we done?”.
 c.save()
 c.beginPath();c.rect(0,0,1920,749);c.rect(700,749,1220,141);c.clip()
 scope(1-blend,()=>R.draw(1627.5));c.restore()
 const smooth=E(t,1633.93,1638.39),m=E(t,1630.37,1634.37)
 scope(1-E(t,1717.49,1719.93),()=>{
  const p=layout(405,805,60,['ni','nq','b21'],.2)
  H.result(t,mix(404,p[1].x+60+(.778/2+.36+1.778/2)*30,smooth),805,60,1468.02)
  mark('ni',p[0].x-32*smooth,805,60,t,1636.73,1639.95)
  slant(404,855,291,t,1621.14,1622.84,Y,1-m)
 })
}
function left(t){
 if(t<1720)adopt(t)
 const p1=E(t,1727.69,1730.67),all=E(t,1731.73,1733.97)
 const z=E(t,1719.21,1722.39)*(1-all)
 const a=mix(1,.26,z*p1),b=mix(1,.26,z*(1-p1))
 scope(1-E(t,1751.36,1755.33),()=>{
  N.signal(t,397,354,.91,{
   keys:[[1629.17,1629.86],[1629.62,1630.3],[1629.37,1630.01],[1629.92,1630.59]],
   strokes:[[1629.58,1630.41],[1630.13,1631.31],[1630.34,1631.55],[1630.01,1630.92]],
   rates:[[1630.62,1631.76],[1631.21,1632.32],[1631.47,1632.57],[1631.05,1632.21]],
   lettersAt:[[1632.21,1633.07],[1632.71,1633.54]],alpha:[a,a,b,b],nodesAlpha:[a,1,b,1]})
  row(t,397,76,54,[['nf',1632.85,1633.71],['nq',1633.68,1634.16],['bf',1634.08,1635.19]],.21)
  const l=E(t,1639.82,1643.32)
  const q=1-E(t,1716.61,1719.83)
  const slots=layout(397,653,56,['bx1','nq','bv1'],.21)
  mark('cp',mix(397,slots[0].l+18,l),653,56,t,1632.84,1633.72,1-E(t,1642.18,1643.67))
  paint(t,slots.map(({k,x,y,size},i)=>({k,x,y,size,a:[1643.58,1653.74,1658.24][i],b:[1647.34,1654.95,1659.39][i],u:i?q:1})))
  if(t>1718){
   const copy=1-E(t,1738.99,1741.86)
   mark('nq',slots[1].x,653,56,t,1719.88,1720.89)
   mark('c0',slots[2].x,653,56,t,1720.21,1721.07,1-E(t,1726.18,1727.34))
   mark('c1',slots[2].x,653,56,t,1727.31,1728.29,1-E(t,1740.05,1741.14))
   mark('ch',slots[2].x,653,56,t,1741.47,1742.44)
   scope(copy,()=>row(t,397,804,61,[['ni',1722.57,1724.21],['nq',1724.13,1724.85],['cI0',1724.83,1725.54]],.25))
  }
 })
}
function strokeFn(fn,p,q,at,colour,width=5.3,opacity=1){
 if(q-p<.00001||opacity<.001)return
 const n=Math.ceil(550*(q-p))
 scope(opacity,()=>{
  c.beginPath()
  for(let i=0;i<=n;i++){
   const a=mix(p,q,i/n),[x,y]=at(a,fn(a))
   if(!i)c.moveTo(x,y);else c.lineTo(x,y)
  }
  c.strokeStyle=colour;c.lineWidth=width;c.stroke()
 })
}
function coords(t){
 const k=E(t,1753.46,1762.42)
 const x=mix(951,245,k),y=mix(673,663,k),w=mix(735,628,k),rise=mix(448,407,k)
 const at=(a,b)=>[x+w*a,y-b/max*rise]
 return {x,y,w,rise,at}
}
function ticks(t,x,y,w){
 const h=1-E(t,1753.68,1757.57),tx=x+w-60
 // The horizontal axis was labelled at 1645; it is missing after the
 // camera comes back. MacKay notices and writes it again at 1772.
 mark('bx1',tx,y+148,52,t,1646.17,1650.06,h)
 mark('bx1',tx,y+148,52,t,1772.08,1774.26)
 for(let [i,start,end,k] of [[5,1650.42,1652.99,'ch'],[1,1660.82,1662.98,'bv1'],[10,1675.05,1676.4,'c1'],[0,1681.24,1682.31,'c0']]){
  const m=x+w*i/10
  along(m,y-10,m,y+12,E(t,start,start+.48),V,3.3)
  mark(k,m+(i?0:-18),y+59,i===1?43:49,t,start+.39,end)
 }
 let j=0
 for(let i of [9,8,7,6,4,3,2]){
  const q=x+w*i/10
  along(q,y-6,q,y+6,E(t,1686.14+j*.102,1686.39+j*.102),V,3)
  j++
 }
}
function axes(t){
 const {x,y,w,rise,at}=coords(t),jx=x+w/2,yt=y-rise
 // Vertical stroke down, horizontal stroke right, then the upward head.
 along(x,y-rise-108,x,y+26,E(t,1637.11,1638.01),W,3.4)
 along(x-26,y,x+w+113,y,E(t,1638.05,1639.48),W,3.4,1,21)
 along(x,y-rise-88,x,y-rise-116,E(t,1639.66,1640.24),W,3.5,1,21)
 mark('ni',x+14,y-rise-172,56,t,1640.32,1643.02)
 ticks(t,x,y,w)
 const [px,py]=at(.1,mi(.1)),dot=E(t,1670.85,1671.53)
 const witness=1-.2*E(t,1752.89,1757.31)
 disk(px,py,8.9*dot,Y,dot*witness)
 mark('b21',x-74,py,47,t,1671.51,1673.28)
 along(x-9,py,px-13,py,E(t,1672.95,1674.25),Y,2.6,.68)
 letters('Complete the curve',jx,y-rise+29,51,W,t,1694.24,1696.78,1-E(t,1713.32,1716.21))
 // The two end pieces first, then the arch. No anticipatory graph.
 const p=.133*E(t,1717.97,1720.48),q=1-.12*E(t,1727.91,1729.95)
 const bridge=E(t,1735.74,1740.71)
 strokeFn(mi,0,p+(q-p)*bridge,at,Y)
 strokeFn(mi,q,1,at,Y)

 const guides=1-E(t,1780.81,1783.27)
 along(jx,yt-31,jx,y-2,E(t,1743.42,1745.11),V,3.8,guides)
 along(x+1,yt,jx+22,yt,E(t,1746.04,1747.46),C,3.8,guides)
 const h=E(t,1745.35,1746.53)*guides
 disk(jx,yt,8.5*h,C,h)
}
function hunt(t){
 if(t<1782.27)return
 const {x,y,w,rise,at}=coords(t)
 const q=E(t,1782.39,1787.21),loc=mix(q,.5,E(t,1787.21,1789.59)),u=E(t,1782.31,1783.13)
 const [px,py]=at(loc,mi(loc))
 along(px,y-1,px,py,u,V,3.9)
 along(x,py,px,py,u,C,3.9)
 if(u>.015)disk(px,py,9.75*u,C,u)
 mark('cCap',x-102,py+6,51,t,1811.72,1813.38)
 slant(px,y+121,75,t,1824.28,1826.89,V,1-E(t,1831.02,1833.36))
}
function definition(t){
 scope(1-E(t,1777.86,1780.31),()=>{
  hand('definition',1408,406,.85,t,1763.37,1766.47,T,5.95)
  slant(1408,468,385,t,1766.61,1767.29,T)
 })
 // At “hunt around” the vertical coordinate on the curve is coupled
 // directly to the two lengths in the input distribution at right.
 if(t>=1779.07&&t<1799.62){
  const pos=E(t,1782.39,1787.21),q=mix(pos,.5,E(t,1787.21,1789.59))
  scope(1-E(t,1797.23,1799.62),()=>{
   const x=1479,y=396,z=1.04
   N.signal(t,x,y,z,{
    keys:[[1779.72,1780.43],[1780.34,1780.93],[1780.04,1780.77],[1780.69,1781.37]],
    strokes:[[1780.11,1781.02],[1780.75,1781.91],[1780.98,1782.21],[1780.55,1781.42]],
    rates:[[1781.21,1782.41],[1782.05,1782.77],[1782.11,1782.92],[1781.83,1782.83]],
    pick:[1-q,1-q,q,q]
   })
   const rt=x-278*z,w=142
   for(let i=0;i<2;i++){
    const yy=y+(2*i-1)*161*z,v=i?q:1-q
    const a=E(t,1780.26+i*.56,1781.74+i*.52)
    mark(i?'bx1':'cx0',rt-w*.5,yy-59,44,t,1779.26+i*.47,1780.81+i*.47)
    along(rt-w,yy,rt,yy,a,V,2)
    if(v>.001)along(rt-w*v,yy,rt,yy,a,V,12)
   }
   row(t,x,791,60,[['nf',1781.46,1782.26],['nq',1782.24,1782.86],['bf',1782.83,1783.73]],.26)
  })
 }
 const y=359,s=65
 letters('Capacity of a channel',1419,192,66,W,t,1799.65,1808.78)
 const p=row(t,1420,y,s,[['cCap',1810.06,1813.69],['nq',1813.82,1814.43],['cMax',1814.52,1815.79],['ni',1818.67,1822.6]],.21)
 mark('cIn',p[2].x,y+58,45,t,1815.84,1817.76)
 mark('cOpt',1150,554,51,t,1823.61,1826.29)
 letters('optimal input distribution',1465,554,49,V,t,1826.49,1830.78,1,{maxWidth:510})
 row(t,1418,684,55,[['cBSC',1838.38,1841.21],['nf',1842.19,1843.61,1,.85],['nq',1843.72,1844.54],['bf',1844.74,1846.82]],.24)
 const slots=row(t,1418,803,52,[['cOpt',1850.07,1854.96],['nq',1856.86,1857.75],['cOptVal',1857.84,1861.22]],.26)
 underline(slots[2],t,1861.5,1862.56,1865.56,V,3.6,26)
}
function draw(t){
 if(t<1627.84){R.draw(1627.5);return}
 if(t<1755.4)left(t)
 axes(t)
 if(t>1763.25)definition(t)
 hunt(t)
}
module.exports={init,draw,entropy,mi,strokeFn,coords,axes,hunt,definition}
