// MacKay III, ticket sum and the zoom at the left end of the binomial coefficients.
// Expression on slides 41–43. The curve is proportional to C(1000,r), NOT to P_f(r).
'use strict'
const {c,W,C,G,Y,V,B,R,E,win,mix,scope,ink,row,slant,along,line,layout,load,move,paint,mark,at,label,stroke,box}=require('./cInk.cjs')
const {say,local}=require('./a-pen.cjs')
const tally=require('./cCount.cjs')
const T=String.raw
const key=['one','plus','mille','plus','choose2','plus','dots','plus','choose100','plus','choose101','plus','dots','plus','choose120','plus','choose121','plus','choose122','plus','choose123']
const choose=key.map((_,i)=>i===8?C:G)
async function init(){
 await tally.init()
 await load({limit120:[T`P(r\leq 120)`,C],limit123:[T`P(r\leq 123)`,G],
    p97:[T`97\%`,C],p99:[T`99\%`,G],sigma:[T`2.3\,\sigma`,Y],
    coeff:[T`\binom{N}{r}`,C],axisn:'N',peak:[T`N/2`,Y],
    bracketL:[T`\leq`,W],x118:['118',W],x121:['121',G],x122:['122',G],
    tail123:['123',G],pwr2:['2',C],pwr3:['2',G]})
}
// Keep the open question from the original chalkboard, then let a proof replace it.
function complete(t,y=435){
 const compact=E(t,2212.63,2214.83),rise=E(t,2259.74,2262.98)
 const A=tally.terms(2212.6),B=layout(960,mix(y,139,rise),42.7,key,.185)
 for(let i=0;i<B.length;i++){
  const p=B[i],j=i<10?i:i>11&&i<15?i-2:-1
  if(j>=0)paint(t,[move(A[j],p,compact)])
  else{
   const n=i<12?i-10:i-13
   const start=2213.95+n*.252
   at(p.k,p.x,p.y,p.size,t,start,start+((i%2)? .28:.68))
  }
 }
 return B
}
function range(t,x,y,k,a){
 const f=E(t,2227.3,2229.19)
 const lay=layout(x,y,61,[k===0?'limit120':'limit123','approx',k===0?'p97':'p99'],.40)
 scope(a,()=>{let base=k===0?2218.95:2227.65
  paint(t,lay.map((p,i)=>({...p,a:base+[0,3.10,3.57][i],b:base+[1.94,3.51,4.55][i]})))
 })
}
function intro(t){
 const e=E(t,2216.2,2218.22),b=E(t,2227.32,2229.33),u=E(t,2237.34,2239.04)
 const A=complete(t)
 tally.top(t,1-e)
 tally.guess(t,960,737,85,1-E(t,2259.43,2262.4))
 scope(1-u,()=>{
   range(t,mix(960,530,b),168,0,1)
   along(832,168,1079,168,E(t,2228.41,2229.52),Y,4,1,22)
   range(t,1374,168,1,1)
   let x=A[14].r+13
   let p=E(t,2219.17,2222.1),k=E(t,2228.67,2231.65)
   along(A[0].l,540,x,540,p,C,4)
   along(x,540,A.at(-1).r,540,k,G,4)
   let v=mix(x,A.at(-1).r,k)
   along(v,538,v,519,p,Y,4)
   mark('sigma',1572,636,66,t,2233.91,2235.76)
 })
 scope(win(t,2239.42,2245.17,1.22),()=>{
  const a=E(t,2239.46,2241.76)
  along(A[0].l,552,A.at(-1).r,552,a,W,3.3)
 })
 const hi=Math.max(win(t,2248.83,2251.13,.61),E(t,2259.63,2260.79))
 const p=A.at(-1)
 if(hi>0)slant(p.x,p.y+94,p.w+8,t,2248.75,2249.52,Y,hi,5)
}
// Compute in log space; normalize each view by its own visible maximum.
// Only the magnified rightmost six coefficients are appreciable on the second scale.
const ln=[0]
for(let r=1;r<=1000;r++)ln.push(ln.at(-1)+Math.log((1001-r)/r))
const ordinates=ln.map(v=>Math.exp(v-ln[500]))
function ridge(t){
 const q=E(t,2286.79,2289.57),w=mix(1370,910,q),x=mix(319,154,q)
 const y=736,H=395,xx=i=>x+w*i/1000
 const high=E(t,2270.02,2272.31),low=E(t,2274,2275.89)
 // Rise starts on the word "zoosh"; the far slope follows later.
 const grow=E(t,2269.65,2271.19)*451+high*49+low*500
 mark('coeff',x+146,399,79,t,2262.38,2265.75)
 along(x-16,y,x+w+39,y,E(t,2266.65,2269.84),W,3.3,1,19)
 mark('r',x+w+74,y,58,t,2267.74,2268.63)
 mark('r0',x,y+64,53,t,2268.53,2269.17)
 mark('axisn',x+w,y+64,53,t,2269.27,2270.14)
 if(grow>.1){
  // Visible support of a sum of discrete coefficients on the classroom's linear graph.
  const cap=Math.min(1000,Math.ceil(grow))
  c.beginPath();c.moveTo(x,y)
  for(let r=0;r<=cap;r++)c.lineTo(xx(r),y-H*ordinates[r])
  c.lineTo(xx(cap),y);c.closePath()
  c.fillStyle='#084F72';c.fill()
  c.beginPath()
  for(let r=0;r<=cap;r++){const px=xx(r),py=y-H*ordinates[r];r?c.lineTo(px,py):c.moveTo(px,py)}
  stroke(C,4.5)
 }
 const p=E(t,2275.63,2277.09)
 if(p>0){
   c.save();c.setLineDash([10,11]);along(xx(500),y+6,xx(500),y-H,p,Y,3.4);c.restore()
 }
 mark('peak',xx(500),y+64,54,t,2276.27,2277.73)
 const k=E(t,2279,2281.14)
 along(x,y,xx(123),y,k,G,9)
 along(xx(123),y,xx(123),y-66,k,G,4)
 const a=xx(123)
 mark('tail123',a,y-114,48,t,2281.12,2282.13)
 if(q>0){
  const l=1237,r=1771,base=738,top=347
  const u=E(t,2288.13,2289.85)
  c.save();c.setLineDash([6,11])
  along(a+6,y-31,l-15,base-22,u,G,2.6,.78)
  c.restore()
  // Magnification diagram. Match the final chalk trace before resolving the discrete bars.
  const atR=i=>l+((r-l)*(i-118))/5
  along(l-28,base,r+50,base,u,W,3,1,15)
  let v=E(t,2289.05,2290.64),bar=E(t,2290.66,2291.79)
  for(let j=118;j<=123;j++){
   let h=(base-top)*Math.exp(ln[j]-ln[123])*E(v,(j-118)*.12,(j-118)*.12+.38)
   let X=atR(j)
   if(h>0) box(X-17,base-h,34,h,j===123?G:C,bar)
   along(X,base,X,base+10,u,W,2.5)
  }
  if(v>0){
   c.beginPath()
   for(let j=0;j<=140;j++){
    const z=118+5*j*v/140
    const iy=Math.floor(z)
    const logP=mix(ln[iy],ln[iy+1],z-iy)
    const xx=atR(z),yy=base-(base-top)*Math.exp(logP-ln[123])
    j?c.lineTo(xx,yy):c.moveTo(xx,yy)
   }
   stroke(G,4,1-bar)
  }
  for(const [k,j] of [['x118',118],['r120',120],['tail123',123]])mark(k,atR(j),base+57,43,t,2289.74+(j-118)*.21,2290.23+(j-118)*.21)
  along(r-100,top+15,r-33,top+15,E(t,2291,2291.78),Y,4,1,17)
 }
}
function focus(t){
 const A=layout(960,139,42.7,key,.185),s=E(t,2293.69,2295.64),b=E(t,2293.03,2294.49)
 const re=E(t,2310.99,2313.16),pair=E(t,2462.43,2465.12)
 for(const i of [8,20]){
   const p=A[i],L=i===8,x=L?517:1403
   // Bring the terms down from the sum; retain the other term, but set it aside while estimating C(1000,100).
   const moveIn=E(t,L?2294.03:2301.29,L?2295.85:2303.59),slide=re*(1-pair)
   const y=mix(p.y,202,moveIn)-slide*(L?0:47)
   const pos={...p,x:mix(p.x,x,moveIn)+slide*(L?0:142),y,size:mix(p.size,87,moveIn)-slide*(L?0:27)}
   paint(t,[pos])
   const pen=L?2295.48:2303.1
   const X=pos.x,y0=y+pos.size*1.74
   const alpha=L?1:1-slide
   scope(alpha,()=>{
    along(X,y0,X,L?455-58*slide:455,E(t,pen,pen+.95),choose[i],4.4,1,20)
    const start=L?2298.09:2304.37
    const shift=L?E(t,2339.94,2342.09)*(1-E(t,2462.61,2464.95)):0
    const size=mix(98,83,shift),y1=mix(591,527,shift)
    const pw=L?'pwr2':'pwr3'
    let y2=y1-45
    if(L&&t>2383.31){
     const expand=E(t,2383.31,2386.04)*(1-E(t,2462.21,2464.5))
     const xs=mix(X-64,228,expand)
     at('approx',xs,y1,size,t,start,start+.56)
     at(pw,xs+size*1.13,y1,size,t,start+.51,start+1.51)
     const p=E(t,2390.25,2391.35)
     if(expand>0)scope(expand,()=>row(t,xs+155,y2-14,53,[
      ['lectureN',2391.27,2392.88],['dHH',2393.07,2394.46],['dOpen',2394.36,2395.12],['d01',2397.23,2398.77],['comma',2398.84,2399.22],['d09',2399.33,2400.64],['dShut',2400.65,2401.25]],.03,0))
     if(expand<1)mark('r470',xs+size*1.98,y2-1,57,t,2467.24,2468.35,1-expand)
     if(t>2461&&t<2468)mark('question',xs+size*1.90,y2-7,57,t,2461.94,2464.02,(1-expand)*(1-E(t,2466.69,2467.51)))
     if(expand>0)scope(1-p,()=>mark('question',xs+size*1.90,y2-8,55,t,2383.70,2385))
    }else{
     const ap=E(t,2469.33,2471.65)
     at('approx',X-64,y1,size,t,start,start+.56)
     at(pw,X-64+size*1.13,y1,size,t,start+.51,start+1.51)
     mark('question',X-64+size*1.84,y2-6,57,t,start+1.72,start+2.64,L?1:1-ap)
     if(!L)mark('r530',X-64+size*1.98,y2-1,57,t,2471.75,2474.61)
    }
   })
 }
 for(let j=0;j<A.length;j++)if(j!==8&&j!==20){
   const p=A[j]
   let opacity=1-s
   if(j>=13&&j<=19)opacity=1-E(t,2294.25,2296.32)
   if(j===13)opacity=1-s
   if(j===14)opacity*=1-E(t,2295.74,2297.18)
   if(j===15)opacity*=1-E(t,2295.74,2297.18)
   paint(t,[{...p,u:opacity}])
 }
}
function draw(t){
 if(t<2263.05)intro(t)
 else if(t<2293.04)complete(t)
 if(t>=2262&&t<2294.93)scope(1-E(t,2293.04,2294.87),()=>ridge(t))
 if(t>=2293.04)focus(t)
}
module.exports={init,draw,focus,complete,ridge}
