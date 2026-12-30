'use strict'
// pp.37,39,40. The lower curve survives the change of scale. Every point
// is transformed using its own decay length, not an affine stretch.
const {c,E,win,mix,scope,math,load,at,row,under,rule,underline,line,disk,stroke,letters,curve,tip,rgb,C,T,G,Y,W,R,L,V,B,O}=require('./chalk.cjs')
const Q=require('./c-plots.cjs'), S=require('./c-sum.cjs'), I=require('./c-slices.cjs'), A=require('./c-code.cjs'), M=require('./window.cjs')
const {mode,product,axes,geometry,graph,point,guide}=Q
async function init(){
 await S.init()
 await load({
  'dp.λ?':[math`\lambda\,?`,Y],
  'dp.mass':['200',C],'dp.pm':[math`\pm 100`,C],'dp.g':[math`\mathrm{g}`,W],
  'dp.x':['x',C],'dp.mu':[math`\mu`,Y],'dp.sig':[math`\sigma`,G],
  'dp.logσ':[math`\log\sigma`,G],'dp.logλ':[math`\log\lambda`,Y],
  'dp.label':[math`P(\{x\}\mid\lambda,H)`,B],
  'dp.fit':[math`\mathcal{L}`,B],'dp.?':['?',Y],
 })
}
const lo=[233,741,831,275],wide=[248,700,1396,492]
// This bracket marks the local width, without claiming credible bounds.
const u0=19/mode
const sd=1/Math.sqrt(3*(1-u0*u0*Math.exp(u0)/(Math.expm1(u0)**2)))
function answer(t){
 const u=E(t,2273.26,2277.26),v=E(t,2284.26,2287.99)
 const vanish=1-E(t,2271.93,2274.77)
 scope(vanish,()=>{
   I.right(t)
   for(let j=0;j<3;j++)A.statement(t,j,1471,469+113*j,j===2?39:42,2248.27+j*1.66,2250.46+j*1.55,.5)
 })
 const narrow=win(t,2291.21,2307.93,2.12)
 const rect=Q.interp(lo,Q.interp(wide,[244,663,833,479],narrow),u)
 const p=geometry(rect,'product')
 const alpha=win(t,2287.46,2305.59,.86)
 axes(t,p,0,1.21,{text:31+4*u})
 graph(t,p,product,0,1,rgb(T,B,u),5.81)
 guide(t,p,mode,0,1,rgb(T,B,u),1-alpha*.76,2.9,product(mode)/p.max)
 point(t,p,mode,product(mode),0,1,rgb(T,B,u),7.3)
 const z=p.Y(product(mode))
 const knee=p.X(mode)
 const yr=z-76
 at('dp.λ?',knee,mix(z-71,yr-4,u),55+8*u,t,2273.72,2274.96,1-E(t,2285.41,2287.62)+win(t,2305.58,2312.34,1.15))
 if(t>2286){
   const w=p.w*sd/Math.log(p.xmax/p.xmin)
   M.bracket(t,knee-w*v,yr,2*w*v,2287.46,2289.17,C,alpha,14)
   rule(t,knee,yr-14,knee,yr+14,2287.46,2288.09,C,3.57,alpha)
 }
 if(t>=2291.67&&t<2308.01)scope(narrow,()=>{
   const x=1484,y=503
   rule(t,x-279,y,x+279,y,2293.36,2295.92,W,3.77)
   const m=win(t,2300.74,2307.89,.91)
   for(const i of [-1,0,1]){
    const k=i===0?2299.89:2300.96
    rule(t,x+191*i,y-13,x+191*i,y+13,k,k+.48,i?C:W,3.6)
   }
   M.bracket(t,x-191,y,382,2300.94,2301.9,C,1,13)
   disk(x,y,8.9*E(t,2300,2300.68),W)
   at('dp.mass',x-36-112*m,371,75,t,2299.93,2300.67)
   at('dp.pm',x+40,371,75,t,2300.95,2301.81)
   at('dp.g',x+87+111*m,371,72,t,2300.37,2300.93)
 })
 if(t>2310){
  const v=win(t,2311.73,2318.32,.82)
  const a=[[knee-142,z-118],[knee-130,z-51],[knee-60,z-51],[knee-12,z-11]]
  curve(a,Y,3.72,v,E(t,2312.07,2313.14));tip(a,Y,15,v*E(t,2312.96,2313.3))
 }
}
// For a fixed likelihood level, the two branches in the (mu, log sigma)
// plane satisfy |mu−x| = sigma sqrt(2 log(sigma_top / sigma)).
function singular(t){
 const l=480,x=1013,b=721,z=140,h=119,w=352
 const q=E(t,2323.02,2326.15)
 const single=1-E(t,2323.1,2324.53)
 disk(x,b,(9.4+9.6*single)*E(t,2320.67,2321.67),C)
 at('dp.x',x,b+77,60+56*single,t,2321.33,2322.19)
 if(q>0){
  c.beginPath()
  for(let k=0;k<=220;k++){
   const v=2.237*(1-2*q*k/220)
   const a=x+w*Math.SQRT2*Math.exp(-v*v)*v
   const y=z+h*v*v
   if(k)c.lineTo(a,y);else c.moveTo(a,y)
  }
  stroke(T,5.66)
 }
 rule(t,l-43,b,1536,b,2327.05,2328.53,W,3.67,1,15)
 at('dp.mu',1552,b+59,64,t,2328.64,2329.56)
 rule(t,l,b+50,l,83,2329.65,2330.69,W,3.67,1,15)
 at('dp.logσ',341,191,58,t,2330.78,2332.12)
 const v=win(t,2332.39,2342.89,.97)
 if(v>.001){
   const a=[[1233,518],[1217,611],[1153,633],[1039,692]]
   curve(a,Y,3.82,v,E(t,2332.85,2334.12));tip(a,Y,16,v*E(t,2333.86,2334.13))
 }
}
// A second-order fit in the displayed coordinate at the likelihood peak.
// The line is a local approximation only, not a normalised posterior.
function fit(t){
 const code=win(t,2368.21,2405.17,2.29)
 const rect=Q.interp(wide,[241,699,772,485],code)
 const p=geometry(rect,'product')
 const {x,y,w,h,Y:yy}=p,peak=product(mode)
 const morph=E(t,2411.36,2414.68),labelTime=E(t,2406.41,2408.73)
 const X=l=>mix(p.X(l),x+w*l/p.xmax,morph)
 const z=yy(peak),knee=X(mode)
 const u=win(t,2355.2,2364.91,1.21)+win(t,2376.46,2384.08,1.1)
 const f=win(t,2365.49,2420.86,1.73)
 const sh=win(t,2403.68,2416.65,.92)
 axes(t,p,1,1,{xticks:[],minors:false,letters:0})
 at('dp.label',x+w/2,107,53,t,2349.59,2351.57)
 at('win.λ',x+w+68,y+38,54,t,-1,0)
 at('dp.logλ',x+w*.51,y+133,50,t,2407.12,2408.76,1-E(t,2411.42,2412.61))
 underline(t,x+w*.51,y+80,w*.56,2404.91,2406.68,Y,3.4,sh)
 function tick(k,a,size=35){
  line(X(k),y-6,X(k),y+8,W,2.58,a)
  letters(String(k),X(k),y+39,size,W,t,0,1,a)
 }
 for(const k of [1,10])tick(k,1-E(t,2411.54,2413.52))
 tick(100,1)
 for(const k of [0,20,40,60,80,120])tick(k,E(t,2412.98,2414.96))
 if(morph<.9999){
   for(let i=-1;i<=1;i++)for(let j=2;j<=9;j++){
    const l=j*10**i;if(l<.3)continue
    line(X(l),y,X(l),y-6,W,1.8,(1-morph)*.83)
   }
 }
 function trace(fn,q,col,width,alpha){
  if(q<.001||alpha<.001)return
  c.beginPath()
  for(let j=0;j<=360;j++){
   const l=p.val(q*j/360)
   if(!j)c.moveTo(X(l),yy(fn(l)));else c.lineTo(X(l),yy(fn(l)))
  }
  stroke(col,width,alpha)
 }
 const normal=l=>peak*Math.exp(-.5*Math.pow(mix(Math.log(l/mode),(l-mode)/mode,morph)/sd,2))
 trace(product,E(t,2348.05,2350.73),B,6,1)
 if(f>.001)trace(normal,E(t,2365.51,2369.05),L,4.21,f)
 if(u>.001){
  const a=t<2365?2355.36:2376.88
  const width=w*sd/Math.log(p.xmax/p.xmin)
  rule(t,knee,y,knee,z,a,a+1.52,W,2.84,u)
  disk(knee,z,7.94*u,B)
  const ly=yy(peak*Math.exp(-.5))
  const when=t<2365?2357.25:2377.43
  if(t<2365)M.bracket(t,knee-width,z-44,width*2,when,2359.63,C,u,12)
  else {
   M.bracket(t,knee,ly,width,when,2378.71,C,u,13)
   at('dp.mu',knee,z-51,44,t,a,a+.76,u)
   at('dp.sig',knee+width/2,ly+47,45,t,2377.93,2379.07,u)
  }
 }
 if(code>.001)scope(win(t,2370.73,2402.93,1.84),()=>{
   A.statement(t,2,1460,241,42,2371.27,2374.44,.5)
   const arrow=[[1261,307],[1264,389],[1327,434],[1385,435]]
   curve(arrow,W,3.25,1,E(t,2385.29,2386.94));tip(arrow,W,13,E(t,2386.71,2387.15))
   letters('approx',1247,524,57,W,t,2386.74,2388.9)
   letters('the likelihood',1512,524,57,B,t,2388.77,2392.92)
   letters('by a Gaussian',1437,614,58,L,t,2393.31,2395.96)
   at('dp.?',1663,614,62,t,2396.18,2397.4)
   underline(t,1662,658,42,2397.58,2398.26,Y)
 })
}
function draw(t){
 if(t<2320.1)return answer(t)
 if(t<2322.62){scope(1-E(t,2320.89,2322.62),()=>answer(t));singular(t);return}
 if(t<2345.81)return singular(t)
 if(t<2348.09)return S.pan(E(t,2345.81,2348.09),()=>singular(t),()=>fit(t))
 fit(t)
}
module.exports={init,draw,fit}
