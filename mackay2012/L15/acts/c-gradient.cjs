'use strict'
// pp. 47–49 and `39.3, eqs. 39.11–39.13. Blackboard 49 omits
// one sign. With e=t−y the gradient is −Σex, the step is −ηg.
const {c,E,mix,scope,win,local,math,load,at,dot,row,layout,paint,slide,rule,under,underline,letters,arrowPath,ink,stroke,curve,line,disk,arrow,enter,G,Y,O,C,L,B,R,W}=require('./ink.cjs')
const demo=require('./b-demo.cjs')
const sea='#67EDC0'
async function init(){
 await load({
 'cg.d':math`\partial`,
 'cg.g':[math`\underline{g}`,C],
 'cg.dW':math`\Delta`,
 'cg.eta':[math`\eta`,Y],
 'cg.n1':['n',L],'cg.n2':['n',Y],
 'cg.book':[math`(39.12)`,'#D4D8F2'],
 'cg.xn':[math`(n)`,C]
 })
}
function gradient(t,x,y,s=86){
  const u=s/86
  const r=row(t,x-57*u,y,s,[['cg.g',2073.17,2074.11],['cl.eq',2074.28,2074.97]],.261)
  const X=r[1].x+142*u
  row(t,X,y-51*u,s*.845,[['cg.d',2075.07,2075.57],['cl.G',2075.58,2076.16]],.053)
  rule(t,X-79*u,y,X+79*u,y,2076.01,2076.43,W,4.48*u)
  row(t,X,y+51*u,s*.845,[['cg.d',2076.47,2076.97],['cl.w',2076.99,2077.82]],.041)
  under(t,r[0],2080.08,2080.87,C,.892,win(t,2079.37,2083.21,.69))
  return r
}
function rate(t,x,y,s=97){
 const r=row(t,x,y,s,[
  ['cg.dW',2099.81,2101.08],['cl.w',2101.08,2102.54,.055],
  ['cl.eq',2102.86,2103.69,.274],['cl.min',2103.79,2104.23,.249],
  ['cg.eta',2106.36,2107.29,.142],['cg.g',2104.42,2105.55,.139]
 ])
 const d=s/97
 const hot=win(t,2112.51,2116.14,.82)
 const j=r[4]
 under(t,j,2113.02,2114.01,Y,.57,hot)
 rule(t,j.x,y+157*d,j.x,y+67*d,2114.74,2116.88,Y,4.48*d,1,15.26*d)
 letters('“learning rate”',j.x,y+216*d,67*d,Y,t,2117.02,2122.68)
 const interval=win(t,2105.51,2110.61,.82)
 under(t,r[5],2105.79,2106.94,C,.886,interval)
 return r
}
function sum(t,x,y,s=94){
 const f=s/94
 const r=row(t,x,y,s,[
  ['cg.g',2129.21,2130.83],['cl.eq',2131.01,2131.99,.224],
  ['cl.min',2132.58,2133.05,.208],['cl.sum',2133.06,2134.42,.092],
  ['cl.L',2136.31,2136.72,.203],['cl.t',2136.68,2137.18,.074],
  ['cl.min',2137.25,2137.67,.51],['cl.say',2137.74,2138.27,.155],
  ['cl.R',2138.38,2138.74,.397],['cl.x',2138.98,2139.38,.114]
 ])
 const last=r[9].r+37*f
 at('cl.n',r[3].x,y+94*f,s*.64,t,2134.49,2135.31)
 at('cg.xn',last,y-50*f,s*.568,t,2139.27,2140.12)
 at('cg.n1',r[5].r+16*f,y+35*f,s*.601,t,2140.83,2141.48)
 at('cg.n2',r[7].r+11*f,y+35*f,s*.601,t,2140.19,2140.76)
 at('cg.book',last+154*f,y+2*f,39*f,t,2141.32,2142.72)
 const xx=(r[4].l+r[8].r)/2
 const yy=y+67*f
 const half=(r[8].l-r[4].r)/2+8*f
 local(xx,yy,f,()=>{
   const a=half/f
   ink('M'+(-a)+' 0 Q'+(-a+2)+' 15 '+(-a+20)+' 16 L-22 16 Q-4 16 0 29 Q4 16 22 16 L'+(a-20)+' 16 Q'+(a-2)+' 16 '+a+' 0',W,3.94,E(t,2142.08,2143.79))
 })
 letters('error',xx,yy+68*f,59*f,L,t,2143.88,2146.06)
 const inp=win(t,2146.5,2148.52,.392)+win(t,2149.68,2152.1,.472)+win(t,2155.69,2157.78,.44)
 const err=win(t,2152.05,2156.12,.47)
 const total=win(t,2157.67,2160.18,.461)
 underline(t,r[9].x+29*f,y+71*f,114*f,2146.61,2147.46,C,4.28*f,inp)
 underline(t,xx,yy+104*f,137*f,2152.13,2152.97,L,4.13*f,err)
 underline(t,r[3].x,y+134*f,128*f,2157.66,2158.56,C,4.41*f,total)
 underline(t,r[7].x+11*f,y-59*f,87*f,2152.69,2153.46,Y,4.21*f,win(t,2152.58,2154.13,.4))
 underline(t,r[5].x+14*f,y-61*f,77*f,2153.68,2154.37,L,4.21*f,win(t,2153.63,2155.17,.34))
 return r
}
function terms(t){
 letters('“backpropagation”',1392,787,73,C,t,2162.14,2169.93)
 letters('differentiation',595,787,73,W,t,2170.01,2177.14)
 rule(t,960,787,879,787,2177.16,2178.19,W,4.67,1,18)
 rule(t,960,787,1048,787,2178.1,2179.11,W,4.67,1,18)
}
function draw(t){
 const q=E(t,2079.32,2086.57)
 const k=E(t,2124.02,2129.32)
 const x=989-504*q-89*k
 const y=657-34*q-67*k
 const s=1.017-.092*q-.139*k
 scope(E(t,2062.95,2064.32),()=>demo.neuron(t,x,y,s))
 const a=win(t,2149.71,2152.07,.483)
 const b=win(t,2152.83,2154.35,.321)
 for(const [i,j] of [[1141,376],[1141,597],[1771,477]]){
   let xx=x+(i-1458)*s
   const yy=y+(j-475+52)*s
   underline(t,xx,yy,86*s,i===1771?2152.77:2149.81,i===1771?2153.32:2150.52,i===1771?Y:C,4.16,i===1771?b:a)
 }
 const v=E(t,2072.47,2077.04)
 const X=x+12
 const Y0=104-26*q+138*(1-q)*(1-v)
 letters('Gradient',X-86,Y0,73-4*q,W,t,2065.26,2068.18)
 letters('of',X+120,Y0,69-4*q,W,t,2068.42,2069.14)
 at('cl.G',X+207,Y0,86-6*q,t,2069.65,2070.78)
 if(v>.001)gradient(t,X,262-30*q,88-17*q)
 if(t>=2085){
   letters('Gradient',1267,88,75,C,t,2086.36,2089.64)
   letters('descent',1542,88,75,C,t,2089.71,2092.65)
   rate(t,1369-41*k,245-47*k,99-22*k)
 }
 if(t>2128.84)sum(t,1220,516,91)
 if(t>2161.92)terms(t)
}
module.exports={init,draw,gradient,rate,sum,terms}
