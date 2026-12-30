const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
const F=require('./b-field.cjs')
async function init(){
 await load({cuP:[math`q_{+1}`,G],cuM:[math`q_{-1}`,G],cuNeg:math`(-1)`,cuL:math`(1-`,cuOne:'1',cuTwo:'2',
   cuBias:[math`a_m`,Y],cuX:[math`\bar x_n`,V],cuLpar:math`\Bigl(`,cuRpar:math`\Bigr)`,
   cuB:[math`\beta`,Y],cuN:[math`N`,Y],cuExP:[math`\propto e^{a_n}`,C],cuExM:[math`\propto e^{-a_n}`,V],
   cuRange:[math`[-1,+1]`,W],cuMinus:math`-1`,cuPlus:math`+1`,cuX1:[math`\bar x_1`,V],cuXD:[math`\bar x_N`,V],
   cuXMid:[math`\bar x_n`,V],cuJ1:[math`J_{m1}`,Y],cuJD:[math`J_{mN}`,Y],cuXM:[math`\bar x_m`,C],cuEll:math`\vdots`
 })
}
function steps(t){
 const g=E(t,1737.32,1743.68),q=E(t,1730.53,1735.13)
 scope(1-g,()=>{
  const x=426,y=534,h=352
  const m=E(t,1717.69,1726.69),p=.653-.385*m+.438*E(t,1726.77,1730.75)
  rule(t,133,y,703,y,1682.21,1683.06,W,3.3)
  rule(t,x,y+66,x,205,1683.24,1684.39,W,3.4)
  const lo=x-184,hi=x+184
  for(let i of [1,0]){
   const z=i?hi:lo
   rule(t,z,y-8,z,y+11,1684.44+.66*i,1685.13+.66*i,W,3.7)
   dot(i?'cup':'cdown',z,y+59,58,t,1685.36+.94*i,1686.39+1.17*i)
   const a=i?1688.17:1692.49,yy=y-h*(i?p:1-p)
   rule(t,z,y,z,yy,a,a+1.22,G,5.2)
   disk(z,yy,7.4,G,E(t,a+1.11,a+1.46))
   dot(i?'cuP':'cuM',z,yy-65,63,t,a+1.02,a+2.82)
  }
  const ax=853
  const v=row(t,ax,250,82,[['cxb',1697.83,1701.29],['aEq',1701.39,1702.47,.32],['cuP',1702.32,1704.24,.26],['cplus',1705.62,1706.46,.27],['cuNeg',1706.52,1707.67,.21],['cuM',1707.79,1709.72,.16]],.1,0)
  const a=v[1].l
  const r=row(t,a,462,82,[['aEq',1717.21,1718.09],['csmallq',1718.35,1720.03,.22],['cmi',1720.99,1722.09,.23],['cuL',1722.13,1723.9,.17],['csmallq',1724.05,1724.85,.1],['ctright',1724.89,1725.52,.02]],.14,0)
  const b=row(t,a,673,82,[['aEq',1725.39,1726.31],['cuTwo',1726.3,1726.96,.27],['csmallq',1726.81,1727.62,.042],['cmi',1727.86,1728.33,.15],['cuOne',1728.28,1728.96,.17]],.12,0)
  const l=b[1].l,end=b.at(-1).r
  underline(t,(l+end)/2,745,end-l,1729.19,1730.75,Y)
  ink('M '+(end+56)+' 746 C 1580 739 1750 724 1810 591 Q 1886 219 1650 143 C 1465 85 887 94 817 164 Q 706 317 773 612 Q 803 782 1040 774',C,3.5,q)
 })
}
function parameter(t){
 const k=E(t,1745.15,1750.46),h=1-E(t,1753.78,1756.71)
 const x=960,y=420+31*k
 scope(h,()=>{
  const r=row(t,x,y,111,[['cinput',1741.02,1741.96],['csmallq',1742.01,1742.67,1.86],['cXbar',1742.73,1743.91,1.86]],.12)
  for(let j=0;j<2;j++){
    const l=r[j].r+32,v=r[j+1].l-32,w=j*.26
    rule(t,l,y-12,v,y-12,1743.75+w,1744.81+w,W,3.9,1,15)
    rule(t,v,y+14,l,y+14,1744.63+w,1745.96+w,W,3.9,1,15)
  }
  dot('cuN',960,601,88,t,1749.56,1751.24)
  letters('degrees of freedom',960,692,68,W,t,1751.56,1754.06)
 })
}
function update(t,y=154,x=960,s=73){
 const r=row(t,x,y,s,[['cuBias',1754.43,1755.78],['aEq',1755.51,1756.08,.23],['cuB',1755.81,1756.81,.27],
  ['cuLpar',1756.06,1756.82,.05],['cgs',1756.49,1757.62,.07],['cJ',1757.02,1758.23,.12],
  ['cuX',1757.85,1759.02,.18],['cplus',1758.43,1759.1,.24],['chm',1758.95,1760.34,.22],['cuRpar',1759.56,1760.7,.05]
 ],.1)
 const a=row(t,x,y+183,s,[['cuX',1757.35,1758.62],['aEq',1758.25,1759.51,.3],['cTan',1758.83,1760.41,.24],['ctleft',1759.82,1760.41,.074],['ca',1760.12,1761.19,.04],['ctright',1760.72,1761.57,.07]],.1)
 return [r,a]
}
function neighbours(t,again=false){
 const k=again?1828.85:1763.45
 const [l,r]=again?[1827.6,1848.52]:[1761.53,1784.67]
 const p=(t-l)/(r-l)
 if(p<0||p>1)return
 const j=win(t,l,r,2.39),x=632,y=619,xm=1308
 scope(j,()=>{
  ring(xm,y,71,C,4,1,E(t,k+.08,k+1.65))
  dot('cuXM',xm,y,64,t,k+.78,k+2.36)
  for(let i of [0,1,2]){
   const yi=463+i*150
   const h=[-1,0,1][i],u=k+.97+i*.58,
   s=again?1.91:1
   ring(x,yi,49,V,3.45,1,E(t,u-1.06,u+.72))
   dot(['cuX1','cuXMid','cuXD'][i],x,yi,49,t,u-.64,u+1.22)
   const x1=x+54,y1=yi-h*15,x2=xm-78,y2=y+h*21
   rule(t,x1,y1,x2,y2,u+.01,u+1.95,Y,3.3,.9,16)
   const k0=(again?1830.57:1777.63)+.376*i,g=E(t,k0,k0+1.74)
   const xx=mix(877,1206,g),yy=mix(yi-.36*h*150,y+18*h,g)-42+99*i/2*(g*.46)
   dot(['cuJ1','cJ','cuJD'][i],877,yi-.32*h*150-42,48,t,u+.9,u+2.42,1-g)
   if(g>0&&g<1)rule(t,x1,y1,x2,y2,k0,k0+1.52,W,4,Math.sin(g*Math.PI),14)
  }
  for(let yy of [538,688])dot('cuEll',x,yy,29,t,k+2.01,k+3.33)
  const h=win(t,again?1836.25:1774.53,again?1847.35:1778.55,1.4)
  rule(t,1424,y+80,1424,y-80,k,k+1.21,C,5,h,20)
  dot('cuPlus',1489,540,43,t,-1,0,h)
  dot('cuMinus',1489,699,43,t,-1,0,h)
 })
}
function response(t){
 if(t<1780.77||t>=1829.02)return
 const k=E(t,1781.16,1785.36),r=E(t,1786.85,1791.86),out=E(t,1821.48,1828.69)
 const a=1.78-3.36*E(t,1787.79,1794.22)+2.37*E(t,1794.29,1802.78)
 const x=938-r*392,y=610,w=301,h=157
 scope(k*(1-out),()=>{
  rule(t,x-w-21,y,x+w+18,y,1781.98,1784.69,W,3.4,1,14)
  rule(t,x,y+h+26,x,y-h-13,1782.56,1784.81,W,3.4,1,14)
  dot('ca',x+w+46,y+46,55,t,1783.19,1784.83)
  dot('cuX',x-55,y-h-9,53,t,1783.23,1785.22)
  F.outer(q=>[x+w*(2*q-1),y-h*Math.tanh((q*2-1)*3)],V,5.7,1,E(t,1784.46,1787.29))
  const m=x+w*a/3,yy=y-h*Math.tanh(a),g=E(t,1786.84,1788.76)
  line(m,y,m,yy,Y,3.4,g)
  line(x,yy,m,yy,C,3.4,g)
  disk(m,yy,8,Y,g)
  const scale=E(t,1791.53,1795.14)
  scope(scale,()=>{
   const q=(Math.tanh(a)+1)/2
   let sx=1354
   line(sx-222,736,sx+222,736,W,3.2)
   for(let i of [0,1]){
    const X=sx+(i?118:-118),yy=736-238*(i?q:1-q)
    line(X,736,X,yy,G,5.2)
    disk(X,yy,8,G)
    dot(i?'cup':'cdown',X,785,53)
    dot(i?'cuExP':'cuExM',X,yy-52,53,t,i?1795.59:1797.06,i?1796.94:1798.62,1-E(t,1803.17,1806.84))
    dot(i?'cuP':'cuM',X,yy-52,61,t,1806.85,1808.61)
   }
  })
 })
}
function draw(t){
 if(t<1743.91)steps(t)
 if(t>1734.9&&t<1756.76)parameter(t)
 if(t>=1754){
  const g=E(t,1811.62,1817.46),j=E(t,1824.17,1829.1)
  const end=E(t,1853.25,1855.56)
  scope(1-end,()=>{
   const [a,b]=update(t)
   under(t,a[0],1763.94,1765.73,Y,.88,1-E(t,1768.53,1770.69))
   under(t,a[6],1766.17,1768.41,V,.83,1-E(t,1771.16,1774.11))
   under(t,b[2],1784.92,1786.83,V,.79,1-E(t,1789.32,1791.32))
   const l=a[4].l,r=a[8].r
   underline(t,(l+r)/2,257,r-l,1829.03,1832.17,Y,4.34,1-E(t,1834.64,1838.28))
   underline(t,(b[0].l+b[4].r)/2,404,b[4].r-b[0].l,1834.12,1839.49,V,4.36,1-E(t,1841.48,1844.24))
   neighbours(t);response(t);neighbours(t,true)
  })
 }
}
module.exports={init,draw,update}
