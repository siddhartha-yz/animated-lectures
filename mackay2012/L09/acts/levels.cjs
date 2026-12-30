// MacKay 09, pp.39, 42, 46–47. The board uses unnumbered LINEAR axes.
// Keep the same observations as the projection and do the inverse level-set
// calculation directly in those coordinates. No guessed contour control points.
const S=require('./ink.cjs'),A=require('./gauss.cjs'),F=require('./field.cjs'),Z=require('./spikes.cjs')
const {W,C,Y,R,G,V,O,B,T,c,mix,E,win,scope,mark,local,slip,ink,letters,along,slant,line,row,layout,paint,under,disk}=S
const data={nOne:['N=1',O],joint:['P(\\{x_n\\}\\mid\\mu,\\sigma)',G],
 pairML:['(\\mu,\\sigma)_{\\mathrm{ML}}',Y],muML:['\\mu_{\\mathrm{ML}}',C],xbar:['\\bar{x}',G],def:'\\equiv',total:'\\sum',bot:'n=1',top:'N',
 sdN:['\\sigma_N',Y],sdN1:['\\sigma_{N-1}',W],sdR:['\\sigma_N',R],sdO:['\\sigma',O]}
function oneFrame(t,next=false){
 if(t<1757.33||t>=1786.01)return
 const f=Z.panel(1758.22,1,1)
 const a=E(t,1757.73,1761.86),b=E(t,1762.10,1771.77)
 scope(a*(1-E(t,1778.20,1785.71)),()=>{
   // Leave the footprint in view while he wipes the board. It tilts to
   // the horizontal and is rescaled from log sigma to linear sigma.
   for(let [i,h] of F.levels[0].entries()){
     let strong=(i===1||i===3)
     const pts=F.contour(1,h,.01).map(([m,s])=>{
       const [x,y]=f.point(m,s,-f.floor)
       return [mix(x,469+(m-1)*134,b),mix(y,702-185*s,b)]
     })
     F.penpath(pts,S.rgb(O,Y,i/6),3.3+b*1.2,strong?1:1-b)
   }
 })
}
function chalkOne(t,opt={}){
 const {cx=1305,cy=755,sx=204,sy=230,w=486,drawN=false}=opt
 const h=win(t,1788.39,1797.03)
 const a=1774.18
 along(cx-w-35,cy,cx+w,cy,E(t,a,1775.65),C,4.3,1,20)
 mark('mu',cx+w-84,cy+66,73,t,1775.59,1776.41)
 along(cx-w,cy+42,cx-w,107,E(t,1776.48,1777.37),Y,4.4,1,20)
 mark('sigma',cx-w-59,159,74,t,1777.40,1778.07)
 for(let [i,h] of [.32,.161].entries()){
    let p=E(t,i?1784.55:1781.12,i?1787.47:1783.28)
    const pts=F.contour(1,h).map(([x,s])=>[cx+sx*(x-1),cy-sy*s])
    F.penpath(pts,[Y,O][i],4.9,1,p,.06*E(p,.81,1))
 }
 if(drawN)mark('nOne',cx,100,66,t,1910.17,1912.08)
 if(!drawN){
   const k=win(t,1797.06,1810.72,1.37)
   scope(k,()=>{
      letters('likelihood function',455,341,60,W,t,1797.26,1799.33)
      mark('ppl',455,471,79,t,1799.10,1801.27)
      slant(456,551,396,t,1801.86,1802.98,G,win(t,1801.57,1806.49))
   })
   scope(h,()=>{
      const s=mix(.36,.049,E(t,1789.16,1794.70))
      disk(cx,cy-sy*s,7,W)
      along(cx-275,cy-88,cx-30,cy-12,E(t,1791.35,1793.37),G,4.1,1,20)
   })
 }
}
function side(t) {
 const u=E(t,1789.62,1797.94)
 oneFrame(t)
 if(t>=1774)chalkOne(t,{cx:1305+26*u,sx:204-13*u,w:490-19*u})
}
function scale5(t){
 const a=E(t,1937.16,1941.29)
 const cx=mix(1321,624,a),cy=mix(732,731,a)
 const sx=mix(333,494,a),sy=mix(394,509,a)
 const w=mix(374,460,a)
 return {cx,cy,sx,sy,w,a}
}
function board(t){
 const {cx,cy,sx,sy,w,a}=scale5(t)
 const mx=cx-w,px=cx+w,py=cy-.445*sy
 if(a<1)scope(1-E(t,1936.88,1938.91),()=>chalkOne(t,{cx:485,cy:732,sx:163,sy:196,w:338,drawN:true}))
 // His second axes start one board to the right. On returning to the
 // slide at 1926 they are already present behind the projected surface.
 mark('count',cx,95,67,t,1912.58,1914.74)
 along(mx,cy+38,mx,143,E(t,1915.17,1916.78),Y,4.2,1,18)
 mark('sigma',mx-64,185,68,t,1966.14,1967.93)
 along(mx-36,cy,px,cy,E(t,1916.34,1917.60),C,4.2,1,19)
 mark('mu',px-68,cy+68,68,t,1968.18,1969.56)
 const tx=mix(cx,1456,a),ty=mix(211,195,a)
 mark('joint',tx,ty,mix(61,73,a),t,1918.19,1922.37)
 for(let [i,h] of [.043,.022,.005].entries()){
   let p=E(t,[1926.23,1927.22,1928.32][i],[1927.12,1928.27,1929.94][i])
   const pts=F.contour(5,h).map(([x,s])=>[cx+sx*(x-1),cy-sy*s])
   F.penpath(pts,[Y,T,G][i],4.9,1,p,.072*E(p,.9,1))
 }
 const v=E(t,1947.14,1948.26)
 disk(cx,py,9.7*v,Y)
 // Marker and the ML label are deliberately staggered around the aside
 // about special status. There are intervening pauses in the chalk.
 along(cx+39,py-26,1167,387,E(t,1948.25,1949.80),W,3.4,.78*(1-E(t,2142.2,2146.36)))
 mark('pairML',1442,382,77,t,1950.16,1959.64)
 slant(1442,448,375,t,1961.63,1963.38,Y,win(t,1961.14,1966.04))
 if(t>2030.33)mean(t,{cx,cy,sx,sy,w,a,px,py,mx})
}
function mean(t,{cx,cy,sx,sy,w,a,px,py,mx}){
 const k=E(t,2032.27,2034.13)
 along(mx,py,cx-33,py,k,W,3.6,.78)
 along(cx,py+22,cx,cy+66,E(t,2036.52,2037.82),R,3.5,.90)
 const peek=win(t,2043.21,2054.31,1.22)
 if(peek>0){
    let s=.445+.51*E(t,2043.48,2047.05)-.683*E(t,2047.63,2051.83)+.173*E(t,2051.83,2053.28)
    let y=cy-s*sy
    along(mx+30,y,px-26,y,1,W,3.3,peek*.82)
    along(cx,y,cx,cy,1,R,3.9,peek)
    disk(cx,y,10.6,Y,peek)
 }
 const v=E(t,2053.84,2055.16),eq=1450-112*v,y=668
 const q=row(t,eq,y,66,[['muML',2037.38,2039.51],['eq',2040.42,2041.35],['xbar',2041.94,2043.03]],.16)
 slant(q[2].x,y+55,q[2].w+25,t,2052.36,2053.43,G,win(t,2052.13,2055.52))
 mark('def',1510,y,59,t,2054.65,2055.70)
 mark('total',1642,y-79,60,t,2055.72,2056.42)
 mark('bot',1642,y-27,33,t,2056.46,2057.62)
 mark('top',1642,y-143,37,t,2057.64,2058.28)
 mark('xn',1746,y-76,57,t,2058.34,2059.35)
 along(1578,y,1813,y,E(t,2059.35,2059.87),W,3.6)
 mark('top',1695,y+79,62,t,2059.92,2060.60)
 slant(eq,y+81,312,t,2061.43,2062.72,C,win(t,2061.42,2063.57))
 slant(1456,258,556,t,2066.96,2067.97,G,win(t,2066.56,2073.77))
 slant(1442,450,375,t,2084.24,2086.27,Y,win(t,2084.23,2090.14))
 if(t>2091.34)sigma(t,{cx,cy,sx,sy,px,py,mx})
}
function sigma(t,{cx,cy,sx,sy,px,py,mx}){
 // The two calculator legends are the only things added. No invented
 // key functions, alternative formula, sample values or rounding claims.
 let u=E(t,2100.67,2103.55),v=E(t,2115.49,2117.93)
 const xx=1010-u*22-887*v,yy=271+v*(py-271)-Math.sin(Math.PI*v)*184
 mark('sdN',xx,yy,67,t,2096.85,2099.42,1-E(t,2115.60,2116.54))
 mark('sdN1',1160,271,59,t,2108.20,2109.90,1-E(t,2110.81,2112.92))
 ink('M 1452 328 C 1400 272 1172 259 1071 268',Y,3.2,E(t,2094.64,2097.17),1-E(t,2100.54,2101.79))
 slant(988,326,112,t,2114.71,2115.34,Y,win(t,2114.48,2116.17))
 mark('sdN',99,py,57,t,2117.24,2118.53)
 if(t>2120)shift(t,{cx,cy,sx,sy,px,py,mx})
}
function shift(t,{cx,cy,sx,sy,px,py,mx}){
 const d=.247,xx=cx+d*sx
 // Linear vertical coordinate here, unlike the earlier log-sigma plots.
 // Solve for the width of the actual outer contour rather than widening
 // an ellipse, and use the conditional maximum at the displaced mean.
 const h=win(t,2126.93,2133.16,1.34)
 if(h>0){
    let a=E(t,2127.39,2130.18),s=mix(.287,.634,a)
    const width=sx*Math.sqrt(Math.max(0,-2*s*s*(Math.log(s*Math.sqrt(2*Math.PI))+Math.log(.005)/5)-.445**2))
    const y=cy-sy*s
    for(let sign of [-1,1]){
      along(cx,y,cx+sign*width,y,1,W,4.4,h,17)
      disk(cx+sign*width,y,7,W,h)
    }
 }
 const born=E(t,2147.09,2149.12)
 along(xx,162,xx,cy+22,born,O,4.2,.98)
 const level=cy-sy*Math.sqrt(.445**2+d**2)
 const v=win(t,2161.68,2172.98,.90)
 const prev=E(t,2167.99,2170.74)
 const xorigin=mix(xx,cx,prev)
 for(let [i,x] of A.samples.entries()){
   const z=cx+sx*(x-1)
   const b=E(t,2158.61+i*.35,2159.12+i*.35)
   along(z,cy-14,z,cy+13,b,G,4.2)
   if(v>0){
      const y=cy+44+i*19
      const p=E(t,2161.53+i*.45,2162.53+i*.45)
      along(xorigin,y,z,y,p,G,4.2,v)
      disk(z,y,4.6,G,p*v)
   }
 }
 const q=E(t,2170.96,2175.30)
 if(q>0){
   const y=mix(py,level,q)
   disk(xx,y,9.8,O)
   const k=E(t,2183.20,2187.84)
   along(mx,y,xx-17,y,1,O,3.3,.83*q)
   along(xx+116,py+34,xx+116,level-20,k,O,4.3,win(t,2183.33,2191.84),17)
   slant(96,py+49,72,t,2190.90,2192.48,Y,win(t,2190.47,2194.84))
 }
}
module.exports={board,side,data}
