// The two things Monte Carlo is not asked to do, p. 24, board p. 29.
// The count 2^364 is the earlier operation budget. It is not the typical set.
const {W,K,C,Y,G,V,R,c,M,mix,E,ramp,win,clamp,letters,scope,ink,along,fly,slant,line,
       mark,at,row,layout,paint,underline,move,geom,load,disk,stroke}=require('./ink.cjs')
const graph=require('./a-plot.cjs')
const estimate=require('./b-estimate.cjs')
const tasks=require('./b-tasks.cjs')
const {magnet}=require('./b-lattice.cjs')
const {box,P,Q,phi,axis,trace,mode}=require('./density.cjs')
const {extend}=require('./extend.cjs')
async function init(){
 await estimate.init()
 await graph.init()
 // Load only the atoms of the preceding last frame.
 await load({
  dP:['P',R],dPs:[M`P^*`,R],dPx:[M`P(\mathbf x)`,R],dZ:['Z',Y],dX:[M`\mathbf x`,R],dEq:'=',
  bXr:[M`\mathbf x^{(r)}`,R],bSim:M`\sim`,bPhi:[M`\Phi`,V],bPhiX:[M`\phi(\mathbf x)`,V],bSum:[M`\sum_{\mathbf x}`,W],
  bDef:M`\equiv`,mOpen:M`\bigl\langle`,mCloseP:M`\bigr\rangle_P`,
  mStates:[M`2^{1000}`,Y],mNstates:[M`2^N`,Y],mLt:M`\ll`,b364:[M`2^{364}`,G],
  cMu1:[M`\mu_1`,C],cMu2:[M`\mu_2`,Y],cTemp:[M`T`,C],
  c12:[M`12`,C],c12000:[M`12{,}000`,C],
  cEnergy:[M`E(\mathbf x)`,W],cExposure:[M`e^{-\beta E(\mathbf x)}`,R],
  cProp:M`\propto`,cClass1:['1',C],cClass2:['2',Y],dMu0:[M`\boldsymbol\mu`,C],dCc:[M`\mathbf c`,G]
 })
}
const left={align:'left'}
function prior(t){
 if(t<1661.17){estimate.end(t);return}
 const x=E(t,1661.17,1664.31),d=E(t,1666.73,1669.21)
 scope(1-E(t,1661.28,1663.45),()=>{
   c.save();c.beginPath();c.rect(0,375,1920,515);c.clip();estimate.end(t);c.restore()
 })
 scope(1-d,()=>{
   const y=132-19*x,h=156-16*x
   letters('Problem 1',558,y,57,C)
   letters('Problem 2',558,y+h,57,G)
   tasks.first(t,1157,y,64)
   tasks.second(t,1157,y+h,62)
   fly([[720,y],[879,y],[879,y+h],[720,y+h]],1,Y,4.4,19)
 })
}
function peak(t){
 const grow=E(t,1667.68,1670.72),swap=E(t,1681.09,1684.22)
 const x=mix(1241,1292,grow),y=mix(794,707,grow)
 scope(1-swap,()=>{
   const m=box(x,y,787+86*grow,346+104*grow)
   axis(m,E(t,1663.35,1664.93))
   trace(m,P,R,ramp(t,1664.07,1667.3),7.5)
   const X=m.X(mode),Y0=m.Y(P(mode)),u=E(t,1665.79,1667.44)
   along(X,Y0+2,X,m.y,u,Y,3.6)
   disk(X,Y0,8.4*u,Y)
   mark('dX',X,y+46,58,t,1666.44,1667.76)
   mark('dPx',m.X(1.73),m.Y(2.41),63,t,1665.22,1667.52)
 })
 scope(1-E(t,1691.78,1692.98),()=>{
 const leftX=465,centerY=546-196*grow
 letters('We’re',288,centerY,57,W,t,1664.11,1664.62)
 letters('not',414,centerY,58,R,t,1664.37,1664.84)
 letters('trying to find',634,centerY,57,W,t,1664.58,1665.35)
 letters('the most probable state',leftX,centerY+95,62,R,t,1665.18,1667.47)
 slant(414,centerY+47,77,t,1667.57,1668.7,R,1-E(t,1677.43,1679.39),5.5)
 const eq=row(t,leftX,636,61,[['dPx',1669.54,1670.69],['cProp',1670.45,1670.94],
   ['cExposure',1670.74,1673.18]],.21)
 underline(eq[2],t,1672.88,1673.79,1677.03,Y)
 letters('temperature',343,786,54,W,t,1689.93,1691.37)
 mark('cTemp',552,785,63,t,1691.06,1692.19)
 })
 scope(swap,()=>{
   magnet(t,x,426,41,{yaw:mix(.19,.58,E(t,1681.26,1692.15)),pitch:-.37,
     build:ramp(t,1680.94,1683.48),constant:false})
   letters('ground state',x,784,58,Y,t,1686.77,1688.57)
   slant(x,832,300,t,1688.21,1689.63,Y,1-E(t,1691.26,1692.17))
 })

}
function mixture(t){
 const x=960,y=685
 const m=box(x,y,1340,429,1,[-3.4,3.4])

 const bell=(z,v)=>Math.exp(-.5*((z-v)/.92)**2)
 const q=[-.997,.997],colors=[C,Y],times=[1704.18,1705.91]
 const hdr=1-E(t,1738.61,1739.52)
 letters('the most probable assignment',x,117,63,R,t,1698.18,1701,hdr)
 slant(x,176,792,t,1700.54,1701.75,R,1-E(t,1709.44,1711.91))
 // Return to the actual four groups before moving to the separate two-mean sketch.
 scope(1-E(t,1701.06,1703.77),()=>{
    graph.plot(t,531,507,572,ramp(t,1692.85,1695.94))
    const u=E(t,1695.82,1697.68)
    mark('dCc',1326-96*u,482,104,t,1694.26,1695.87)
    mark('dMu0',1424,482,104,t,1695.94,1697.64)
 })
 axis(m,E(t,1702.87,1704.35),W,3.7)
 for(let i=0;i<2;i++){
   const center=q[i],col=colors[i],a=times[i],b=1711.77+i*1.76,X=m.X(center)
   const f=z=>bell(z,center)
   trace(m,f,col,ramp(t,a,a+2.22),7.6)
   along(X,m.Y(1.07),X,y+12,E(t,b,b+.86),col,3.9)
   mark('cMu'+(i+1),X,y+75,64,t,b+.46,b+1.75)
 }
 along(x,m.Y(bell(0,q[1]))-16,x,y+14,E(t,1715.79,1716.57),W,5)
 // His hand shades the entire right class. Retain the other bell across it.
 const reveal=E(t,1728.03,1731.14)
 scope(1-reveal,()=>{
   for(let i=0;i<21;i++){
    const u=(i+.5)*.154,l=m.X(u),r=m.X(u+.095)
    const a=1716.63+.126*i
    along(l,y-10,r,m.Y(bell(u+.095,q[1]))+9,E(t,a,a+.38),Y,4.1,.8)
   }
   for(let i=0;i<2;i++){
    const cx=x+(i?1:-1)*483,st=i?1717.79:1719.81
    letters('class',cx-26,783,52,colors[i],t,st,st+.88)
    mark('cClass'+(i+1),cx+51,784,56,t,st+.51,st+1.34)
   }
 })
 // Emphasize the tails themselves instead of adding fictitious observations.
 for(const i of [0,1]){
   const s=i?1:-1
   const u=E(t,1730.92+i*.53,1733.94+i*.77)
   if(u<.001)continue
   const xl=x+s*390,xr=x
   c.beginPath();c.moveTo(x,y)
   for(let j=0;j<=66;j++){
      const z=s*1.87*j*u/66
      c.lineTo(m.X(z),m.Y(bell(z,q[1-i])))
   }
   c.lineTo(m.X(s*1.87*u),y);c.closePath()
   scope(.57,()=>{c.fillStyle=colors[1-i];c.fill()})
 }
 scope(1-E(t,1723.23,1724.91),()=>{
   const u=win(t,1721.19,1724.21,.78)
   slant(960,180,455,t,1721.6,1722.64,Y,u)
 })
 slant(782,164,123,t,1723.24,1724.69,Y,1-E(t,1727.79,1729.04))
 letters('either way',x,803,57,G,t,1733.91,1736.42)
 fly([[794,803],[671,802],[708,725],[747,731]],E(t,1734.31,1735.41),G,4,16)
 fly([[1126,803],[1249,802],[1212,725],[1173,731]],E(t,1735.22,1736.3),G,4,16)
}
function counts(t){
 const r=E(t,1757.92,1759.57),q=E(t,1768.3,1773.53)
 const x=960
 scope(1-E(t,1767.88,1769.84),()=>{
   letters('We’re not trying to find',x-305,137,56,W,t,1739.47,1740.76)
   letters('the most probable state',x+279,137,56,R,t,1740.36,1742.03)
   letters('We’re not trying to visit',x-282,253,56,W,t,1742.38,1745.21)
   letters('all',x+53,253,58,R,t,1745.19,1745.98)
   letters('typical',x+185,253,56,W,t,1758.33,1759.83)
   letters('states',x+192+167*r,253,56,W,t,1745.84,1747.29)
   slant(x+53,304,69,t,1756.47,1757.55,R,1-E(t,1764.77,1766.36))
 })
 scope(E(t,1747.64,1750.38)*(1-q),()=>{
   magnet(t,521,601,28,{yaw:mix(.58,.2,E(t,1747.2,1759.82)),pitch:-.4})
   const l=layout(1228,602,89,[['b364',1751.72,1753.78],['mLt',1753.51,1754.62],['mStates',1748.09,1750.02]],.38)
   paint(t,[l[0],l[1],{...l[2],x:mix(1232,l[2].x,E(t,1750.93,1753.74))}])
   letters('operations',l[0].x,730,53,G,t,1752.59,1754.42)
   letters('states',mix(1232,l[2].x,E(t,1750.93,1753.74)),730,53,Y,t,1749.71,1751.15)
 })
}
function dozen(t){
 scope(1-E(t,1804.9,1806.72),()=>{
 letters('Problem 1',527,141,60,C,t,1769.86,1772.04)
 tasks.first(t,1183,141,74,1770.76)
 const sample=layout(970,337,76,[['eL',1774.86,1775.43],'bXr','eFull',['bSim',1777.81,1778.53,1,.35],['dPx',1778.41,1779.69,1,.23]],.14)
 paint(t,[sample[0],sample[3],sample[4]])
 extend(t,{...sample[1],k:'dX',a:1775.24,b:1776.13},'bXr',1775.93,1777.31)
 extend(t,{...sample[2],k:'eClose',a:1777.14,b:1777.73},'eFull',1777.49,1778.48)
 })
 const y=504
 scope(E(t,1779.51,1780.76),()=>{
    const u=E(t,1787.24,1788.56)
    row(t,960-u*156,y,68,[['eR',1779.61,1780.18],['dEq',1779.96,1780.41],['c12',1780.24,1780.98]],.24)
    letters('or',1012,y,54,W,t,1788.07,1788.67)
    mark('c12000',1202,y,68,t,1788.16,1789.65)
    slant(960+18*u,y+59,207+390*u,t,1784.31,1785.66,C,1-E(t,1791.33,1793.63))
    slant(979,y+56,608,t,1800.08,1802.62,C,1-E(t,1804.79,1805.86))
 })
 const h=E(t,1780.89,1783.85)
 scope(h,()=>{
   estimate.equation(t,627,734,1780.86)
   estimate.average(1608,1250,734)
 })
}
function draw(t){
 if(t<1672)prior(t)
 if(t>=1663&&t<1696)scope(1-E(t,1692.12,1694.86),()=>peak(t))
 if(t>=1692.72&&t<1742)scope(1-E(t,1738.51,1741.19),()=>mixture(t))
 if(t>1739.3&&t<1772.8)counts(t)
 if(t>=1769.81&&t<1808.8)scope(1-E(t,1806.11,1808.69),()=>dozen(t))
}
module.exports={init,draw}
