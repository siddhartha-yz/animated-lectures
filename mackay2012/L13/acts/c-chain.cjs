// The plotted probabilities are exact powers of the 21x21 transition
// matrix. Long jumps are interpolated through like-parity times; this
// avoids a strobe when 25 successive steps are shown in half a second.
const S=require('./ink.cjs'),{both}=require('./c-steps.cjs')
const {W,K,Y,G,C,O,R,V,c,mark,scope,box,letters,label,slant,along,hand,E,win,mix,disk,row,ring,line,stroke,clamp,curve,tip}=S
const data={
 dT:['t=',W],d10:['x_0=10',Y],d17:['x_0=17',C],
 d9:['9',Y],d11:['11',Y],d12:'12',d16:['16',C],d18:['18',C],d21:['21',R],
 dB10:['10',Y],dB17:['17',C]
}
for(let k of [1,3,4,5,6,10])for(let j of [0,1])data['dc'+j+'_'+k]=[String(k),j?C:Y]
const times=[
 [1707.05,1708.19,1],[1717.99,1719.17,2],[1721.28,1722.28,3],[1732.95,1734.86,4],
 [1756.14,1757.34,5],[1764.18,1765.05,6],[1765.80,1766.60,7],
 [1771.30,1772.66,25],[1798.52,1799.88,50],
 // MacKay asks for the next step explicitly, even though the projection
 // has paused at 50 here. Compute and show that step while he describes it.
 [1816.42,1818.53,51],[1831.08,1832.08,75],[1833.91,1834.91,100],
 [1876.78,1877.61,125],[1878.18,1879.06,150],[1879.19,1880.08,175],[1880.39,1881.30,200],
 [1891.35,1892.15,225],[1904.71,1905.63,250],[1910.56,1911.39,275],[1911.55,1912.29,300],
 [1912.59,1913.39,325],[1913.57,1914.34,350],[1914.60,1915.34,375],[1916.65,1917.59,400],
 [1930.11,1930.86,425],[1931.09,1931.86,450],[1932.07,1932.87,475],[1933.31,1934.09,500]
]
function step(t){
 let last=0
 for(let [a,b,m] of times){
   if(t<=a)break
   if(t<b){
     let u=E(t,a,b)
     let l=last,h=m
     if(m-last>1){
       const odd=(m-last)&1
       if(odd&&u>.7){
          l=m-1;h=m;u=E(u,.7,1)
       }else{
          const w=clamp(u/(odd?.7:1))*(m-last-odd)/2
          l=last+2*Math.floor(w)
          h=Math.min(m-odd,l+2)
          u=w%1
       }
     }
     return {k:u>.5?h:l,d:both.map(table=>table[l].map((p,i)=>mix(p,table[h][i],u)))}
   }
   last=m
 }
 return {k:last,d:both.map(table=>table[last])}
}
const x=j=>226+73*j,base=757
function geometry(t){
 const r=E(t,1717.96,1719.26),q=E(t,1771.84,1772.75)
 const high=1-.4*r-.4*q
 const z=v=>base-589*v/high
 return {r,q,z,high}
}
function axes(t,{r,q,z,high}){
 const u=E(t,1682.13,1684.50)
 const fly=E(t,1681.28,1685.78)
 const anchor=mix(119,188,fly),floor=mix(798,base,E(t,1683.14,1684.67))
 along(anchor,floor,mix(1061,1798,fly),floor,u,W,3.57,1,15)
 along(anchor,floor,anchor,126,E(t,1683.57,1685.63),W,3.54,1,16)
 const l=E(t,1684.52,1686.11)
 for(let j=0;j<=20;j++)along(x(j),base,x(j),base+(j%5?7:13),l,W,j%5?1.91:3.33)
 if(t>=1685.78)for(let j=0;j<=20;j+=5)mark(j?'h'+j:'zero',x(j),813,42)
 for(let j=0;j<=20;j++){
   const v=j*.05
   const m=j%4===0?1:j%2===0?r:q
   // `high` equals a tick exactly before and after rescaling.
   const alpha=high>=v-1e-8?l*m:l*m*E(high,v-.04,v)
   if(alpha<.001)continue
   const z0=z(v)
   along(188,z0,174,z0,1,W,3.04,alpha)
   label(String(Number(v.toFixed(2))),144,z0,39,W,alpha,{align:'right'})
 }
}
function legend(t,k){
 mark('dT',347,64,65,t,1685.54,1686.34)
 letters(String(k),415,65,63,W,t,1686.19,1687.31,1,{align:'left'})
 for(let j=0;j<2;j++){
    const a=1686.80+.92*j,col=j?C:Y,px=j?1472:1032
    mark(j?'d17':'d10',px,64,60,t,a,a+1.02)
    along(px+115,64,px+227,64,E(t,a+.53,a+1.39),col,5.6)
    for(let [s,e] of j?[[1691.5,1694.0],[1701.95,1705.51],[1802.91,1806.46],[1867.96,1876.61]]:[[1689.56,1691.43],[1698.36,1701.68],[1777.72,1785.4],[1806.78,1810.68],[1844.91,1848.29],[1849.65,1851.81],[1864.83,1866.83]])
      if(t>=s&&t<=e)slant(px,112,193,t,s,s+.51,col,win(t,s,e,.42))
 }
}
function lineGraph(t,j,k,p,z){
 const a=1684.53+j*.66
 const draw=E(t,a,a+2.94)
 if(draw<.001)return
 const co=j?C:Y
 const thick=E(t,1907.36,1921.12)
 const sz=j?5.01-2.18*thick:5.32-.43*thick
 c.beginPath();c.moveTo(x(0),base)
 for(let i=0;i<=20;i++){
    const xx=x(i),yy=z(p[i]*draw)
    c.lineTo(xx,yy)
 }
 stroke(co,sz,draw)
 const dot=(1-E(t,1882.84,1886.68))*draw
 if(dot>.001)for(let i=0;i<=20;i++){
   if(p[i]<1e-7)continue
   const xx=x(i),yy=z(p[i]*draw)
   disk(xx,yy,(k<8?7.4:5.15)*dot,co)
 }
}
function focus(t,{k,d},z){
 function point(a,b,j,id,col,offset=-48,size=43){
   const v=win(t,a,b,Math.min(.48,(b-a)*.35)),p=d[j][id]
   if(v<=0)return
   const yy=z(p)
   if(p>0)disk(x(id),yy,11.2*v,col)
   if(offset!==null){
     const key='d'+([10,17].includes(id)?'B':'')+id
     const below=offset>=0
     mark(key,x(id),below?base+offset:yy+offset,size,t,a,a+.43,v)
   }
 }
 for(let [a,b,j,id] of [[1689.58,1691.71,0,10],[1691.56,1693.91,1,17],[1698.2,1701.51,0,10],[1701.95,1704.78,1,17]]){
    point(a,b,j,id,j?C:Y,null,42)
 }
 for(let [a,b,j,ids] of [[1709.66,1712.45,0,[9,11]],[1712.04,1714.75,1,[16,18]]]){
   for(let id of ids)point(a,b,j,id,j?C:Y)
 }
 if(t>1772&&t<1911){
   for(let [a,b,odd] of [[1787.0,1791.85,1],[1792.22,1796.63,0],[1824.64,1827.09,1],[1856.26,1858.82,0],[1858.63,1862.09,1],[1902.23,1904.92,1],[1905.53,1908.80,0]]){
     const v=win(t,a,b,.47)
     if(v>0)for(let i=odd;i<=20;i+=2){
       const u=win(t,a+i*.024,b,.43)
       if(u>.001){
          const yy=z(d[0][i])
          disk(x(i),yy,9.89*u,Y)
          along(x(i),base-3,x(i),yy,1,Y,2.77,u*.85)
       }
     }
   }
   for(let [a,b,j,id] of [[1812.93,1816.47,0,9],[1814.36,1816.56,0,11],[1819.87,1822.40,0,9],[1820.93,1822.75,0,11],[1822.48,1824.58,0,10]]){
     point(a,b,j,id,j?C:Y,id===10?null:(k===50?57:-52),46)
   }
   for(let [a,b,j,id] of [[1804.56,1806.50,1,19],[1808.11,1810.91,0,10],[1810.10,1811.52,0,0],[1810.11,1811.53,0,20],[1829.35,1831.05,0,0],[1829.31,1831.06,0,20],[1873.94,1876.74,1,0]]){
     point(a,b,j,id,j?C:Y,null)
   }
   const v=win(t,1872.82,1877.29,.69)
   if(v>0){
      const p=E(t,1873.66,1874.88)
      along(x(0),z(d[1][0])-11,x(0),z(1/21),p,R,3.71,v,13)
      along(x(0)-13,z(1/21),x(20)+18,z(1/21),E(t,1872.79,1874.54),R,2.82,v)
   }
 }
}
function pascal(t,state,z){
 const {k,d}=state
 const visit=win(t,1724.3,1733.30,.68)+win(t,1735.05,1756.74,.67)+win(t,1757.31,1764.36,.69)
 letters('Pascal’s triangle',561,228,51,W,t,1730.75,1732.05,win(t,1730.75,1764.20))
 if(visit<=0)return
 const arr=k===3?[1,3,3,1]:k===4?[1,4,6,4,1]:[1,5,10,10,5,1]
 const delay=k===3?[1726.34,1726.95,1727.30,1727.66]:k===4?[1736.18,1736.89,1737.33,1737.63,1737.97]:[1757.51,1757.76,1758.01,1758.26,1758.51,1758.76]
 scope(visit,()=>{
   if(k===3||k===4)for(let l=0;l<arr.length;l++){
     const j=10-k+2*l,a=delay[l]
     mark('dc0_'+arr[l],x(j),z(d[0][j])-47,46,t,a,a+.39)
   }
   if(k===4){
     for(let l=0;l<5;l++){
       const a=[1741.33,1741.86,1742.32,1742.65,1743.65][l]
       const j=[13,15,17,19,20][l]
       const over=l===4?1-E(t,1744.27,1746.31):0
       mark('dc1_'+arr[l],x(j+over),z(d[1][j])-48-57*over,46,t,a,a+.48)
     }
     const outside=win(t,1743.50,1751.10,.58)
     if(outside>0)scope(outside,()=>{
       const z1=z(1/16)
       mark('d21',x(21),813,42,t,1747.22,1747.99)
       along(x(21)-1,z1-30,x(20)+12,z1-30,E(t,1744.17,1745.73),C,3.85,1,12)
       for(let v of [-1,1])along(x(21)-17,z1-18*v,x(21)+17,z1+18*v,E(t,1748.31,1749.19),R,4.59)
     })
   }
   if(k===5){
     const b=win(t,1759.83,1763.84,.68)
     if(b>0)slant(x(19),847,173,t,1759.85,1760.49,C,b)
   }
 })
}
function scene(t){
 const g=geometry(t),st=step(t)
 const fade=1-E(t,1954.11,1957.87)
 scope(fade,()=>{
   axes(t,g);legend(t,st.k)
   for(let j=0;j<2;j++)lineGraph(t,j,st.k,st.d[j],g.z)
   focus(t,st,g.z)
   if(t>1724.14&&t<1764.55)pascal(t,st,g.z)
   if(t>1942.06)along(x(0),g.z(1/21),x(20),g.z(1/21),E(t,1942.04,1944.76),R,3.6)
 })
}
module.exports={data,scene,step,geometry}
