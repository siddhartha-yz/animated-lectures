// MacKay L03. The lecturer's normal sketch, a two-sigma estimate only.
// The true CDF of a binomial is not the shaded area.
'use strict'
const {c,W,C,Y,G,R,V,B,E,mix,scope,win,ink,line,brace,load,mark,row,along,label}=require('./cInk.cjs')
const {say,local,poly,trace}=require('./a-pen.cjs')
const cx=960,dx=190,base=518,H=400
const X=s=>cx+s*dx,Yc=s=>base-H*Math.exp(-.5*s*s)
function ruler(t){
 const f=1-E(t,2057.61,2059.93)
 const prog=E(t,2032.18,2034.93)
 const glide=E(t,2059.77,2061.48),y=base+116*(1-glide)
 const fade=1-E(t,2063.91,2065.61)
 along(mix(453,185,glide),y,1749,y,prog,W,3.4,1,14)
 mark('r',1803,y,62,t,2034.87,2035.14)
 scope(f,()=>{
  along(171,y,421,y,E(t,2041.29,2042.27),W,3)
  for(const x of [428,446])along(x+7,y-19,x-7,y+19,E(t,2041.34,2042.29),W,4)
 })
 for(const [x,k,a] of [[cx,'mean',2035.62],[X(-2),'low',2038.51],[X(2),'close',2039.51],[171,'z',2042.17]]){
   const a1=x===171?f:fade
   along(x,y-12,x,y+15,E(t,a-.27,a+.16),W,4,a1)
   mark(k,x,y+72,59,t,a,a+.76,a1)
  }
 scope(f,()=>{
  let u=E(t,2036.32,2038.64)
  for(let b of [-1,1]){
   let x=X(b*2)
   along(cx+b*7,y-114,x,y-114,u,G,4,1,17)
   mark('twenty',X(b),y-178,66,t,2037.35,2038.31)
   along(x,y-92,x,y-26,E(t,2038,2038.57),G,3)
   along(cx,y,x,y,u,G,9)
  }
  along(422,y,170,y,E(t,2046.02,2047.58),C,9)
  along(X(-2),y,453,y,E(t,2045.35,2046.02),C,9)
  let v=E(t,2049.67,2052.68)
  along(173,y+154,X(2),y+154,v,Y,4.7,1,17)
  along(X(2),y+129,X(2),y+177,E(t,2052.37,2052.85),Y,5)
  row(t,cx,351,63,[['approx',2031.03,2031.51],['left95',2031.53,2032.69]],.21)
 })
}
function shade(t,a,b,l,r,col,opacity=.31,cross=false){
 const v=E(t,a,b)
 if(v<.001)return
 const end=mix(l,r,v)
 c.save()
 c.beginPath();c.moveTo(X(l),base)
 let n=160
 for(let i=0;i<=n;i++){
  let z=mix(l,end,i/n)
  c.lineTo(X(z),Yc(z))
 }
 c.lineTo(X(end),base);c.closePath()
 c.clip()
 scope(opacity,()=>{c.fillStyle=col;c.fill()})
 let slope=cross?-1:1
 for(let j=-370;j<=370+dx*(r-l);j+=cross?16:29){
  line(X(l)+j,base,X(l)+j+332*slope,base-H,col,cross?2.4:3,.83)
 }
 c.restore()
}
function curve(t){
 let u=E(t,2113.53,2115.2)
 scope(1-E(t,2115.17,2116.67),()=>{
  local(960,495+116*u,1-.45*u,()=>{
   c.translate(-960,-495)
   shade(t,2069.14,2071.46,-2,2,G)
   shade(t,2077.4,2080.06,-4,-2,C,.44)
   shade(t,2084.9,2087.42,-4,-2,C,.17,true)
   poly(p=>{let z=-4+p*8;return[X(z),Yc(z)]},244,W,5,1,E(t,2061.23,2062.48))
   if(t>=2065.62){
    along(185,base,1749,base,1,W,3.4,1,14)
    mark('r',1803,base,62)
   }
   for(let [k,a] of [[0,2062.79],[1,2063.32],[-1,2063.69],[2,2064.14],[-2,2064.68]]){
    along(X(k),base+10,X(k),Yc(k)-26,E(t,a,a+.41),k===0?Y:W,k===0?4:3)
   }
   let answer=E(t,2096.13,2098.43)
   scope(1-answer,()=>{
    for(let i=0;i<2;i++){
     const a=i?2067.59:2065.86,y=i?669:580,s=i+1
     along(cx,y,X(s),y,E(t,a,a+.67),Y,4,1,15)
     mark(i?'sigs':'sigma',X(s)+95,y,57,t,a+.67,a+1.51)
    }
   })
   along(1358,162,1195,375,E(t,2073.93,2074.64),G,4,1,16)
   row(t,1526,129,70,[['approx',2074.59,2075.1],['left95',2075.14,2076.82]],.17)
   let p=E(t,2080.17,2081.14)
   if(p)brace(X(-3),545,374*p,41,C,p)
   row(t,X(-3),643,59,[['approx',2088.04,2088.61],['left25',2088.67,2090.53]],.2)
   let q=E(t,2090.94,2092.77)
   if(q)brace(X(-1),718,1140*q,48,Y,q)
   row(t,X(-1),826,68,[['approx',2092.42,2092.91],['left97',2092.96,2094.75]],.17)
   for(let [j,k,a] of [[0,'mean',2097.08],[2,'close',2099.81]]){
    mark(k,X(j),592,62,t,a,a+.81)
   }
   const h=E(t,2106.36,2108.44)
   along(X(2)+72,592,X(2)+138,592,h,Y,4,1,17)
   mark('pct',X(2)+247,592,62,t,2104.85,2105.78)
   const z=win(t,2109.13,2113.74,.51)
   along(cx,662,X(2),662,E(t,2109.21,2111.32),G,4,z,17)
   mark('twenty',X(1),616,60,1,-1,0,z)
  })
 })
}
module.exports={ruler,curve}
