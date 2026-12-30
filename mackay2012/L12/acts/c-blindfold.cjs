// A probe has access to evaluations at x, not to the whole red curve.
// pp. 25–27. Never flash estimated numerical answers for Z or P(x).
const {W,C,G,Y,V,R,T,B,K,c,scope,load,mark,M,row,layout,paint,move,at,E,win,mix,clamp,slant,letters,geom,
    ramp,pulse,ink,hand,fly,line,along,disk,local,stroke,ring,tip,underline}=require('./ink.cjs')
const {extend}=require('./extend.cjs')
const chart=require('./c-chart.cjs')
const {box,P,Q,phi,trace,axis,stem}=require('./density.cjs')
const {marks}=require('./c-samples.cjs')
const {magnet}=require('./b-lattice.cjs')
const left={align:'left'}
async function init(){
 await chart.init()
 await load({
  cZ:['Z',Y],cUnknown:[M`\text{?}`,Y],cEq:'=',cInt:M`\int`,cDx:M`\mathrm{d}x`,cX:['x',Y],
  cAr:[M`\mapsto`,W],cPhi:[M`\phi`,C],cPstar:[M`P^*`,R],cP:[M`P`,R],
  cReal:[M`x\in\mathbb R`,C],mStates:[M`2^{1000}`,Y],mNstates:[M`2^N`,Y]
 })
}
function methods(t){
 const k=E(t,1817.79,1821.45)
 scope(1-E(t,1815.76,1818.71),()=>{
   function branch(y,t0,title,labels,col){
     const x=174,base=131
     letters(title,base,y,51,col,t,t0,t0+2.2,1,left)
     const n=labels.length
     ink('M '+x+' '+(y+51)+' v '+(n*85-72)+' q 0 18 25 18 h 45',col,4,ramp(t,t0+.75,t0+1.22+n*.7))
     for(let i=0;i<n;i++){
       const yy=y+83+85*i,a=t0+1.45+.81*i
       if(i<n-1)along(x,yy,x+73,yy,E(t,a-.28,a+.42),col,4)
       letters(labels[i],x+95,yy,51,W,t,a,a+1.7,1,left)
     }
   }
   branch(159,1806.56,'Simple Monte Carlo methods',['Importance sampling','Rejection sampling'],C)
   branch(475,1810.12,'Markov-chain Monte Carlo methods',['Metropolis method','Gibbs sampling'],G)
 })
 const z=E(t,1829.12,1834.27),clear=E(t,1832.19,1837.01)
 const m=box(mix(1428,997,k),mix(659,742,k)+14*z,mix(710,1256,k)+211*z,mix(375,501,k)+62*z)
 axis(m,E(t,1808.49,1810.48),W,3)
 if(t>=1832.03)chart.scale(t,m,{v:1832.02,u:1842.21,hasX:false,baselineOn:false})
 trace(m,P,R,ramp(t,1809.73,1813.91),7.6,1-clear)
 trace(m,phi,C,ramp(t,1812.79,1816.08),6.2,1-clear)
 trace(m,u=>Q(u),G,ramp(t,1820.77,1823.72),7.2,1-clear)
 scope(1-z,()=>{
   hand('friends',1013,267,.93,t,1822.77,1825.33,G,5.2)
   fly([[1010,328],[1021,364],[1037,329],[1032,392]],E(t,1824.38,1826.34),G,4,17)
   mark('qQ',1325,364,83,t,1827.26,1829.26)
 })
}
const full=()=>box(997,756,1467,563)
function normalizing(t,m){
 const x=1401,y=428,z=E(t,1859.96,1862.05)
 const p=layout(x,y,59,[['cZ',1857.52,1859.52],['cEq',1859.77,1860.95],
    ['cInt',1860.58,1861.92],['pLab',1861.35,1863.19],['cDx',1863.05,1864.63]],.24)
 const top=E(t,1865.94,1868.64)
 scope(1-E(t,1871.48,1873.17),()=>{
   paint(t,p.map(q=>({...q,y:q.y-119*top})))
   // Normalized density below the integral.
   at('pNo',1295,511,57,t,1868.29,1869.94)
   at('cEq',1409,511,57,t,1869.02,1869.89)
   at('pLab',1532,452,57,t,1868.52,1869.83)
   along(1448,511,1616,511,E(t,1869.49,1869.96),W,3.8)
   mark('cZ',1532,564,60,t,1869.75,1870.48)
   slant(1532,608,57,t,1870.72,1871.79,Y)
 })
 const start=E(t,1860.45,1863.86),end=E(t,1867.12,1869.65)
 if(start>end){
    c.beginPath()
    c.moveTo(m.X(-5+10*end),m.y)
    for(let j=0;j<=158;j++){
      const z=-5+10*mix(end,start,j/158)
      c.lineTo(m.X(z),m.Y(P(z)))
    }
    c.lineTo(m.X(-5+10*start),m.y);c.closePath()
    scope(.51,()=>{c.fillStyle=R;c.fill()})
    trace(m,P,R,1,7.6)
    along(m.X(-5),m.y,m.X(5),m.y,E(t,1863.61,1865.97),Y,5.6,win(t,1863.55,1867.62,.43))
 }
}
// On a common axis, show the single result of querying the hidden function.
// x's for the kicks are among the yellow abscissas later seen on p.28.
function probe(t,m,u,p,show=1,star=true){
 const {X,Y:f,y}=m,x=X(u),end=f(P(u))
 const move=clamp(p)
 if(show<.001)return
 scope(show,()=>{
   const color=C
   const floor=y-12
   disk(x,floor,8.6,Y)
   along(x,floor-1,x,end,move,R,5.2)
   disk(x,end,9.5*move,R)
   const side=-1
   mark('cX',x+38*side,floor-20,58)
   if(star)mark('pLab',x+(u>=2?-125:125),end-(t<1882?82:6),62,move,.2,1)
   else if(move>0){
     const q={k:'pNo',x:x+133,y:end-5,size:62,a:1940.32,b:1942.77}
     extend(t,q,'pLab',1942.83,1944.37)
   }
 })
}
function path(t,values){
 let x=values[0]
 for(let i=1;i<values.length;i++){
   const [to,a,b]=values[i]
   x=mix(x,to,E(t,a,b))
 }
 return x
}
function sampling(t,m){
 const {X,Y:y}=m
 const x=path(t,[2,[0,1873.29,1875.37],[-2,1888.41,1890.42],[2,1894.74,1896.49],[0,1898.3,1900.25]])
 const p=win(t,1876.33,1881.34,1.16)+win(t,1890.47,1895.04,.94)+win(t,1896.39,1898.46,.69)+win(t,1900.22,1906.88,1.04)
 const a=win(t,1872.59,1907.54,.82)
 probe(t,m,x,p,a)
 if(t>1882.51&&t<1907.36){
   const p=layout(964,96,64,[['cX',1886.24,1887.84],['cAr',1888.13,1889.37],['pLab',1892.08,1894.13]],.35)
   paint(t,p)
 }
}
function kicks(t,m){
 const x1=marks[1].x,x2=marks.find(d=>d.x> -2&&d.x< -1.4).x
 const x=path(t,[0,[x1,1936.18,1937.51],[x2,1944.79,1946.53]])
 const a=win(t,1932.7,1967.82,.88)
 const p=win(t,1940.02,1944.96,1.16)+win(t,1946.72,1967.66,1.08)
 probe(t,m,x,p,a,t>1944.96)
 // The lecturer calls these moves 'kicks'. Only their direction is visible in flight.
 const runs=[[0,x1,1936.03,1937.5],[x1,x2,1944.65,1946.4]]
 for(const [x,z,b,d] of runs){
   const u=E(t,b,d),top=m.y-58
   fly([[m.X(x),top],[m.X(x),top-160],[m.X(z),top-160],[m.X(z),top]],u,Y,4.4,18,win(t,b,d+.49,.33))
 }
 scope(win(t,1930.66,1953.86,.63),()=>letters('random numbers',954,92,60,Y,t,1931.36,1933.78))
 scope(win(t,1953.57,1967.19,1.16),()=>{
   letters('Problem 1',727,108,58,C,t,1953.73,1955.21)
   letters('Problem 2',1192,108,58,G,t,1955.18,1956.97)
 })
}
function real(t){
 const m=full()
 const blind=win(t,1880.75,1908.98,2.87)+win(t,1930.91,1968.56,2.4)
 const usePhi=win(t,1907.46,1976.92,2.49)
 // The baseline is the same one as in the preceding display.
 chart.scale(t,m,{v:1832.02,u:1842.21,sy:1,hasX:false,baselineOn:false})
 axis(m)
 mark('xLab',m.X(5)+54,m.y-2,50,t,1842.03,1844.01)
 const a=1-blind
 if(a>.001){
   trace(m,P,R,ramp(t,1847.06,1853.76),7.6,a)
   scope(a,()=>{
     mark('pLab',1514,100,65,t,1851.38,1854.44)
     slant(1514,154,177,t,1855.52,1856.45,R,1-E(t,1858.19,1859.6))
     trace(m,phi,C,ramp(t,1910.05,1915.93),5.8,usePhi)
     mark('phiLab',1300,100,65,t,1907.57,1910.55,usePhi)
   })
 }
 if(t>=1857.48&&t<1873.22)normalizing(t,m)
 if(t>=1872.51&&t<=1907.69)scope(1-E(t,1906.01,1907.33),()=>sampling(t,m))
 if(t>=1930.63&&t<1968.64)kicks(t,m)
 scope(1-E(t,1977.23,1978.78),()=>mark('cReal',588,100,62,t,1973.15,1976.65))
}
function discrete(t){
 // Keep the moving y scale and zero tick outside both the lattice and its superscripts.
 const slide=win(t,1978.31,1993.18,1.67),show=win(t,1980.07,1991.39,1.02)
 const m=box(997+279*slide,756-37*slide,1467-590*slide,563-113*slide)
 const blind=win(t,1993.12,2009.12,1.6)
 const clear=E(t,2014.83,2017.78)
 chart.scale(t,m)
 if(t<1980)mark('cReal',588,100,62,t,1973.15,1976.65,1-E(t,1977.23,1978.78))
 scope(1-blind,()=>{
   mark('pLab',1514,100,65)
   const n=50
   for(let i=0;i<=n;i++){
     const x=-5+10*i/n,h=P(x)
     const a=E(t,1977.11+2*i/n,1979.21+2*i/n)*(1-clear)
     if(h>.003&&a>.001)stem(m,x,h,R,a,4.2,1,5.1)
   }
   // Reveal the stems as the continuous trace retreats.
   trace(m,P,R,1,7.6,1-E(t,1979.89,1981.65)+clear,.9*E(t,1978.55,1980.99)*(1-clear))
   trace(m,phi,C,ramp(t,2015.04,2018.43),5.8)
   mark('phiLab',1300,100,65,t,2015.31,2017.51)
 })
 scope(show,()=>{
  magnet(t,451,426,32,{yaw:mix(.12,.51,E(t,1980.37,1992.03)),pitch:-.37})
  row(t,451,763,66,[['mNstates',1985.18,1986.86],['cEq',1986.83,1987.48],['mStates',1987.39,1989.45]],.26)
 })
 if(blind>.001){
   const x=t<1999.01?-2:2
   const p=win(t,1996.83,1998.66,.63)+win(t,1999.35,2008.17,.75)
   const k=win(t,1994.46,2008.52,.87)
   if(t<1998.65||t>1999.42)probe(t,m,x,p,k)
   else{
      const a=1-E(t,1998.41,1998.92),b=E(t,1999.01,1999.53)
      probe(t,m,-2,p,a);probe(t,m,2,p,b)
   }
   // All available positions remain discrete even when their heights are hidden.
   for(let i=0;i<=50;i++)disk(m.X(-5+.2*i),m.y,3.8,C,blind)
   scope(blind,()=>row(t,964,96,64,[['cX',1994.81,1996.12],['cAr',1995.95,1997.17],['pLab',1996.92,1998.36]],.35))
 }
}
function draw(t){
 if(t<1837.02)methods(t)
 if(t>=1837.02&&t<1977.08)real(t)
 else if(t>=1977.08&&t<2019)discrete(t)
}
module.exports={init,draw,full,discrete}
