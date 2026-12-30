// L09 pp.37–45. The index changes are read from the labels of the projection,
// not inferred from the words "toddle". All sticks already planted stay put.
const S=require('./ink.cjs'),A=require('./gauss.cjs'),F=require('./field.cjs')
const {W,C,Y,R,G,V,O,B,T,c,mix,E,win,scope,mark,local,slip,ink,letters,along,slant,line,row,layout,paint,under,disk}=S
const sweeps1=[
 [1.2,O,[1691.88,1693.31,1694.01,1694.44,1694.72,1695.08,1695.59]],
 [.6,B,[1716.25,1717.34,1717.93,1718.93,1719.44,1719.98,1720.49]],
 [.34,V,[1727.50,1727.88,1728.15,1728.57,1731.35,1732.01,1732.48]]
]
const sweeps5=[
 [1.2,O,[1833.97,1837.05,1837.96,1838.73,1839.32,1839.73,1840.05]],
 [.86,G,[1840.86,1843.73,1844.18,1844.51,1845.17,1845.52,1846.52]],
 [.6,B,[1847.25,1861.88,1862.20,1862.57,1862.91,1863.49,1864.53]],
 [.5,V,[1870.58,1872.02,1873.02,1873.37,1874.44,1874.76,1875.77]],
 [.246,R,[1876.48,1881.28,1881.61,1881.93,1886.32,1890.67,1892.79]]
]
const data={mEq:['\\mu=',C],sEq:['\\sigma=',Y],mlest:['(\\mu,\\sigma)_{\\mathrm{ML}}',Y]}
for(let n of [-3,-2,-1,0,1,2,3])data['m'+n]=[String(n),C]
for(let n of [1.2,.86,.6,.5,.445,.34,.246])data['s'+n]=[String(n),Y]
const epochs=[1675.22,1810.73]
function state(t,n,atPeak=false) {
 let groups=n===1?sweeps1:sweeps5
 let current={m:1,s:1.2,col:O,start:epochs[n===1?0:1],items:[]}
 function add(m,s,col,start){
   if(t<start)return
   const q={m,s,col,start}
   current.items.push(q)
   const mixin=E(t,start,start+.24)
   current.m=mix(current.m,m,mixin)
   current.s=mix(current.s,s,mixin)
   current.pick=q
   current.col=col;current.start=start
 }
 add(1,1.2,O,current.start)
 for(let [s,col,hits] of groups)for(let [i,t] of hits.entries())add(i-3,s,col,t)
 if(atPeak)add(1,.445,G,1971.63)
 return current
}
function panel(t,n,big=0,spin=false){
 const p=n===1?E(t,1726.48,1727.50):0
 const high=n===1?.8+.4*p:.05
 if(spin)return F.frame({cx:998,cy:496,sx:488,sy:97,sz:314,theta:.73+2*Math.PI*orbit(t),mu:3,lo:-1.58,high:.05,logL:true,floor:.40,n:5})
 return F.frame({
    cx:mix(1364,981,big),cy:mix(573,447,big),sx:mix(296,487,big),sy:mix(99,94,big),
    sz:mix(369,262,big),floor:.69*big,high,n,theta:mix(.78,.68,big)})
}
function orbit(t){
 // One turn, 2009–2019, with a gentle speed ramp at each end.
 let v=S.clamp((t-2009.28)/10.24),r=.10
 return v<r?v*v/(2*r*(1-r)):v>1-r?1-(1-v)**2/(2*r*(1-r)):(v-r/2)/(1-r)
}
function plotXY(t,n,a=0){
 const up=n===5?win(t,1848.20,1862.16,1.71):0
 const p=n===1?E(t,1726.48,1727.50):(t>1960?.20:E(t,1875.92,1877.25))
 return {cx:455,y:573-109*up,ux:49,uy:(369-86*up)/(.8+(.4+(n===5?.6:0))*p),
    s:.92,max:.8+(.4+(n===5?.6:0))*p}
}
function axisX(t,n,chart){
 const {cx,y,ux,uy,max}=chart
 const h=uy*max
 const x0=cx-6*ux,x1=cx+6*ux
 const age=n===5?1809.51:1644.11
 along(x0,y,x1+18,y,E(t,age,age+1.61),W,3.4,1,15)
 along(x0,y,x0,y-h-13,E(t,age+.18,age+1.57),W,3.4,1,15)
 mark('x',x1+60,y,51,t,age+1.22,age+1.81)
 for(let i=-6;i<=6;i+=2){
    const x=cx+i*ux,d=E(t,age+1.2+i*.085,age+1.91+i*.085)
    line(x,y,x,y+10,W,2.5,d)
    S.label(String(i).replace('-','−'),x,y+41,34,W,d)
 }
 const old=E(max,.801,1.13)
 for(let i=1;i<=10;i++){
    let value=i*.2
    if(value>max+.001)break
    const alpha=E(t,age+i*.12,age+.6+i*.12)*(i%2===1?1-old:1)
    const yy=y-value*uy
    line(x0-9,yy,x0,yy,W,2.4,alpha)
    S.label(value.toFixed(1),x0-46,yy,34,W,alpha)
 }
}
function left(t,n,st,atPeak,initial=0){
 const chart=plotXY(t,n),{cx,y,ux,uy,max}=chart
 axisX(t,n,chart)
 const arr=n===1?[1]:A.samples
 const a=atPeak?1971.63:epochs[n===1?0:1]
 const u=E(t,a,a+1.25)
 const selected=st.pick
 if(selected){
   let {m,s}=selected
   const q=row(t,cx,96,59,[['mEq',a,a+.60],['m'+m,a+.39,a+.98],['sEq',a+.78,a+1.23,1,.64],['s'+s,a+1.24,a+1.78]],.093)
   under(q[1],t,1676.72,1678.38,C)
   under(q[3],t,1677.91,1679.42,Y)
 }
 const from=E(t,a+.12,a+1.65)
 if(n===1&&t<1676.94)scope(1-from,()=>{
    for(let [i,[m,s]] of A.mixed.entries())A.density(m,s,A.colors[i],{...chart,alpha:1-.39*(i!==2),width:4.2})
 })
 const color=st.col===O?Y:st.col
 if(u>0)A.density(st.m,st.s,color,{...chart,progress:u,width:5.1,fill:.083})
 for(let [i,x] of arr.entries()){
    const xx=cx+x*ux,yh=y-uy*A.pdf(x,st.m,st.s)
    const col=st.col===R?'#F381FD':atPeak?Y:st.col
    const j=win(t,1823.01+i*.40,1824.15+i*.40,.38)
    along(xx,y,xx,y-max*uy-4,E(t,n===1?1649.88:1811.85+i*.21,n===1?1652.31:1813.5+i*.21),C,2.6,.79)
    along(xx,y,xx,yh,from,col,4.3,u)
    A.star(xx,yh,(n===1?13:8.4+j*3.4)*E(t,a+1.32+i*.1,a+1.98+i*.1),col)
 }
 return chart
}
function highlight(t,f,st,n){
 const m=1,s=1.2,z=f.value(m,s)
 if(n===1&&t<1676.11){
    // Gestured path in the hypothesis plane, followed by the actual scan.
    const a=win(t,1667.71,1675.94,.69)
    for(let i=0;i<3;i++){
       const x=1668.70+i*1.72,w=sweeps1[i][0]
       along(...f.point(-3,w),...f.point(3,w),E(t,x,x+1.80),sweeps1[i][1],3.4,a*.92,15)
    }
 }
 if(n===1&&t>1681.04&&t<1688.32){
   const x=E(t,1681.47,1686.46),p=f.point(m,s),q=[455+49,573]
   const dx=mix(p[0],q[0],x),dy=mix(p[1],q[1],x)
   const g=win(t,1681.04,1688.32,1.08)
   line(dx,dy,dx,dy-z*f.sz/f.high,O,5.7,g)
   A.star(dx,dy-z*f.sz/f.high,14,O,g)
 }
 if(n===1&&t>1705.35&&t<1716.79){
    const q=win(t,1705.35,1716.79,1.22)
    const pts=Array.from({length:151},(_,i)=>f.at(-4+i*.06,1.2))
    F.penpath(pts,O,4.8,q,E(t,1706.43,1709.69))
    const p=f.point(1,1.2,A.L1(1,1.2)*Math.exp(-.5)/f.high),z=f.point(2.2,1.2,A.L1(1,1.2)*Math.exp(-.5)/f.high)
    along(...p,...z,E(t,1710.46,1712.15),W,3.9,q,14)
 }
 if(n===5&&t>=1848.12&&t<1862.35){
   // Each observation contributes a Gaussian factor, this time as a function
   // of the candidate mean. Same sigma, different centres; no normalisation.
   scope(win(t,1848.68,1862.35,1.32),()=>{
     along(160,802,737,802,E(t,1849.13,1850.15),W,3.4,1,16)
     mark('mu',792,802,57,t,1849.96,1850.85)
     for(let [i,x] of A.samples.entries()){
       const p=E(t,1850.73+i*.80,1852.36+i*.80)
       const col=[R,O,Y,G,B][i]
       A.density(x,.6,col,{cx:328,y:802,ux:120,uy:274,width:3.9,start:-1.4,end:3.36,progress:p})
       const X=328+x*120
       along(X,802,X,802-A.pdf(x,x,.6)*274,E(t,1855.41+i*.21,1855.94+i*.21),col,2.8,.83)
     }
   })
   const q=win(t,1856.95,1862.19,1.17)
   const pts=Array.from({length:151},(_,i)=>f.at(-1.25+i*.03,.6))
   F.penpath(pts,B,4.5,q,E(t,1857.37,1859.56))
 }
 if(n===5&&t>1891.12&&t<1902.49){
   const u=win(t,1891.12,1902.42,1.17)
   for(let s of [.246,.5]){
     const a=s===.246?1891.90:1896.60
     const pts=Array.from({length:121},(_,i)=>f.at(-1.4+i*.04,s))
     F.penpath(pts,s===.246?R:V,4.8,u,E(t,a,a+1.72))
   }
   scope(u,()=>S.hand('mr purple',457,726,.92,t,1898.74,1900.31,V))
 }
}
function sticks(t,n,f,st,atPeak){
 const list=[...st.items].sort((a,b)=>f.dep(a.m/f.mu,log6(a.s))-f.dep(b.m/f.mu,log6(b.s)))
 function log6(s){return 2*(Math.log10(s)+2)/3-1}
 for(let q of list){
   const v=(q.start===1675.22?E(t,1679.43,1681.45):q.start===1810.73?E(t,1827.81,1830.59):E(t,q.start,q.start+.28))
   if(!v)continue
   const a=f.point(q.m,q.s),b=f.at(q.m,q.s)
   const active=Math.max(q===st.pick?1:0,q.start===1675.22?win(t,1679.82,1689):0)
   let color=q.col
   let w=3.8+active*2.0
   const xx=b[0],yy=mix(a[1],b[1],v)
   // A zero-sized likelihood keeps a point on the floor. Do not raise it
   // artificially to make a tiny product look bigger.
   if(a[1]-b[1]<1.1)disk(xx,a[1],1.15,v<1?'#555555':color,v)
   else{
      line(...a,xx,yy,color,w)
      if(active)disk(xx,yy,4.9*active,W,v)
   }
 }
}
function demo(t,n,atPeak=false){
 let s=state(t,n,atPeak)
 const grow=atPeak?0:n===1?E(t,1734.83,1739.52):E(t,1904.30,1907.89)
 const shade=atPeak?0:n===1?E(t,1737.51,1741.39):E(t,1905.23,1908.19)
 const f=panel(t,n,grow)
 const intro=atPeak?E(t,1971.15,1973.93):E(t,n===1?1652.32:1810.36,n===1?1657.13:1814.57)
 // Clear the density panel before the left edge of the 3D plot travels
 // across its tick labels. The scan and the camera keep their original times.
 const densityAlpha=atPeak?intro:1-(n===1?E(t,1733.81,1734.83):E(t,1903.26,1904.30))
 if(densityAlpha>.001)scope(densityAlpha,()=>{
    left(t,n,s,atPeak)
    if(t<1666.11&&!atPeak&&n===1)mark('ppl',455,738,64,t,1660.84,1665.22,1-E(t,1665.22,1666.11))
    if(atPeak)mark('mlest',455,730,65,t,1973.56,1975.96)
 })
 F.ref(t,f,intro)
 if(!atPeak)highlight(t,f,s,n)
 scope((1-E(shade,.1,.86))*(atPeak?intro:1),()=>sticks(t,n,f,s,atPeak))
 if(shade>0){
   F.floorMap(f,shade,shade)
   const slice=1.2-.86*E(t,1749.66,1755.52)
   const cut=n===1?win(t,1742.12,1756.80,1.6):0
   F.surface(f,shade,n===1?mix(.34,slice,cut):0,1-cut)
   if(n===1&&t>1743.11){
     const s=slice
     const pts=Array.from({length:235},(_,i)=>f.at(-6+i*12/234,s))
     F.penpath(pts,Y,5.8,win(t,1743.11,1756.63),E(t,1744.03,1747.39))
   }
 }
}
function spin(t){
 const f=panel(t,5,1,true)
 F.ref(t,f)
 F.floorMap(f,1,1,win(t,2016.06,2019.60))
 F.surface(f)
}
module.exports={demo,spin,plotXY,panel,state,data}
