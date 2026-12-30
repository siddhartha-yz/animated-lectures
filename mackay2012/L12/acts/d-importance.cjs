// pp.28,31-34: keep the estimator and the abscissa through the spoken change
// of sampler. No inference from the measured yellow positions to the ordinate.
const {W,C,G,Y,V,R,T,B,K,c,scope,load,mark,M,row,layout,paint,move,at,E,win,mix,clamp,slant,letters,geom,
       ramp,pulse,ink,hand,fly,line,along,disk,local,stroke,underline}=require('./ink.cjs')
const {P,Q,phi,box,trace,axis,stem}=require('./density.cjs')
const {brief,stars}=require('./d-samples.cjs')
const chart=require('./c-chart.cjs')
const weight=require('./c-weight.cjs')
const why=require('./c-why.cjs')
async function init(){
 await weight.init()
 await why.init()
 await load({
  dR12:[M`12`,Y],dR12k:[M`12{,}000`,Y],dR50:[M`50`,Y],dR50k:[M`50{,}000`,Y],
  dRinf:[M`\infty`,Y],dArrow:M`\longrightarrow`,dEq:'=',dWide:M`\gg`,
  dExpect:[M`\langle\phi\rangle_P`,C],dIssue:[M`x\sim P`,R],dWrong:[M`x\sim Q`,G],dProblem:[M`\Phi`,V],
  dXphi:[M`\phi(x)`,C],dReal:[M`P^*(x)`,R],dP:[M`P`,R]
 })
}
function fill(m,f,col,a,p=1,l=m.a,r=m.b,low=x=>0){
 if(a<.001||p<.001)return
 const end=mix(l,r,p)
 scope(a,()=>{
   c.beginPath()
   for(let i=0;i<=208;i++){
     const u=mix(l,end,i/208)
     if(i===0)c.moveTo(m.X(u),m.Y(f(u)))
     else c.lineTo(m.X(u),m.Y(f(u)))
   }
   for(let i=208;i>=0;i--){
     const u=mix(l,end,i/208)
     c.lineTo(m.X(u),m.Y(low(u)))
   }
   c.closePath();c.fillStyle=col;c.fill()
 })
}
function project(t,m,j,p){
 const {dots,bands}=stars[j], y=m.y+26,r=Math.min(11,m.width/91)
 scope(p,()=>{
   for(let [a,b,l,h] of bands){
     const u=E(t,a,b)
     if(u<.001)continue
     const x=m.X(l),w=m.X(h)-x
     // Overlap at the same physical resolution as the original projection.
     along(x+w*.5*(1-u),y,x+w*.5*(1+u),y,1,Y,1.49*r,.87*u)
   }
   for(let [time,x] of dots){
     chart.asterisk(m.X(x),y,r,Y,E(t,time-.018,time+(j?.087:.19)),3.1)
   }
 })
}
function entry(t){
 const u=E(t,2339.11,2342.86)
 if(t>2366.12)return
 scope(1-E(t,2338.25,2339.38),()=>why.draw(t))
 scope(1-E(t,2363.43,2365.07),()=>{
   const e=weight.estimator(t,1035-491*u,219+178*u,52+6*u)
   slant(e.xh,e.y+66,89,t,2345.51,2347.04,V,1-E(t,2348.14,2349.2))
   letters('uniform',457,714,57,G,t,2358.59,2360.82,1-E(t,2361.86,2363.14))
   mark('wQ',237,715,58,t,2358.17,2358.89,1-E(t,2361.86,2363.14))
   mark('dEq',302,715,57,t,2358.74,2359.17,1-E(t,2361.86,2363.14))
   slant(e.x,e.y+22,e.b-e.l,t,2361.25,2362.64,Y,1-E(t,2362.86,2363.89))
 })
}
function decision(t){
 const emerge=win(t,2423.72,2450.92,1.48)
 if(emerge>.001)scope(emerge,()=>{
    const e=weight.estimator(t,535,375,58)
    along(e.k.x-e.k.edge,e.k.y,e.k.x+e.k.edge,e.k.y,E(t,2424.71,2427.45),Y,5.6,1-E(t,2428.48,2429.44))
    slant(e.xs,e.yu+85,89,t,2431.25,2432.85,Y,1-E(t,2434.13,2435.21))
    const seq=[['wR',2431.37,2432.9],['dArrow',2432.71,2434.55],['dRinf',2434.5,2436.21]]
    scope(1-E(t,2437.48,2439),()=>row(t,449,715,67,seq,.26))
 })
 const act=win(t,2449.96,2474.07,1.13)
 if(act>.001)scope(act,()=>{
    const n=E(t,2456.68,2458.25)
    const q=mix(377,216,n)
    scope(1-E(t,2466.34,2468.4),()=>{
      row(t,318,q,59,[['wR',2451.01,2452.48],['dEq',2452.39,2452.94],['dR12',2452.86,2453.75]],.23,1)
      letters('or',391,q,49,W,t,2453.72,2454.41)
      mark('dR12k',578,q,62,t,2454.26,2455.47)
      letters('Problem 1',277,430,50,C,t,2456.51,2458.39)
      mark('dArrow',475,430,54,t,2460.18,2461.19)
      letters('Problem 2',672,430,50,G,t,2459.96,2461.85)
      mark('dIssue',272,550,58,t,2461.82,2464.43)
      mark('dProblem',663,550,60,t,2460.32,2461.99)
    })
    const k=E(t,2467.21,2469.67)
    mark('dWrong',278+158*k,711-302*k,61,t,2464.67,2466.24)
    slant(436,466,181,t,2470.12,2471.21,G,1-E(t,2472.03,2472.83))
    mark('wR',441,605,75,t,2469.74,2471.16)
 })
}
function narrow(t,m){
 const shade=win(t,2403.79,2416.76,1.45)+win(t,2443.75,2450.48,1.56)+win(t,2473.14,2482.41,1.65)
 fill(m,P,R,.41*shade,E(t,2404.07,2406.23),-3.45,-.92)
 const x=m.X(-3.45),b=m.X(-.92)
 const h=m.y+27
 slant((x+b)*.5,h,b-x,t,2406.53,2408.62,Y,win(t,2406.47,2414.45,.75),3.1)
 if(t<2416.18||t>=2443.97)return
 const a=win(t,2416.93,2442.81,.81),v=E(t,2417.32,2419.85)
 const u=mix(.31,-.72,v),l=m.X(u),p=P(u),f=phi(u),red=m.Y(p),cyan=m.Y(f)
 scope(a,()=>{
    chart.asterisk(l,h,12,Y,1,3.52)
    const d=E(t,2420.07,2421.95)
    along(l,m.y,l,red,d,W,2.65)
    disk(l,cyan,7.7*E(t,2421.78,2422.83),C)
    mark('dXphi',l-95,cyan,52,t,2422.11,2423.29)
    disk(l,red,7.7*E(t,2422.93,2424.33),R)
    mark('dReal',l+94,red,52,t,2423.23,2424.76)
 })
}
function trial(t){
 const st=E(t,2364.33,2367.6),open=1-st
 const side=win(t,2415.74,2477.26,2.99)
 const tall=win(t,2416.95,2475.26,2.13)
 const X=997+381*open+352*side,w=1456-738*open-681*side
 const m=box(X,750-34*tall,w,321+202*tall)
 const j=t<2365.94?0:t<2391.19?1:t<2483.08?2:3
 const pen=[
   .02*E(t,2342.73,2344.11)+.98*ramp(t,2349.21,2355.12),
   (.02*ramp(t,2374.96,2374.99)+.06*ramp(t,2375,2375.18)+.92*ramp(t,2375.18,2375.84)),
   (.02*ramp(t,2393.44,2393.49)+.06*ramp(t,2393.49,2393.68)+.92*ramp(t,2393.68,2394.25)),
   (.02*ramp(t,2486.48,2486.56)+.04*ramp(t,2486.56,2486.68)+.94*ramp(t,2486.68,2487.34))
 ][j]
 const wipe=[1-E(t,2363.68,2365.57),1-E(t,2390.56,2391.17),1-E(t,2482.32,2483.07),1][j]
 const u=box(X,295,w,216,3,[0,50])
 const emphasis=win(t,2379.03,2387.63,1.18)+win(t,2393.94,2397.3,.97)
 scope(1-win(t,2415.18,2476.88,1.54),()=>{
   chart.estimates(t,u,brief[j],{a:2341.58,b:2343.46,p:pen,xLabel:false,name:false,alpha:wipe})
   letters('number of samples',u.X(19),93,40,W,t,2348.02,2350.44)
   mark('eLab',u.X(44),107,57,t,2345.79,2347.23)
   slant(u.X(44),160,72,t,2346.65,2347.83,V,win(t,2346.49,2349.46,.77)+emphasis)
   scope(win(t,2380.99,2387.64,.81),()=>row(t,u.X(36),115,47,
     [['dExpect',2381.43,2384.11]],.2))
   if(t>2409.33&&t<2416.59){
     const y=u.Y(brief[2].at(-1)),x=u.X(50)
     along(x-51,y-74,x-6,y-11,E(t,2409.76,2411.17),V,4.2,1-E(t,2414.37,2415.74),16)
   }
   scope(win(t,2495.7,2508.67,1.08),()=>{
     row(t,u.X(33),106,47,[['wR',2497.41,2498.68],['dArrow',2498.48,2499.83],['dRinf',2499.78,2501.67]],.18)
   })
 })
 const blind=win(t,2415.63,2444.79,1.68)
 const sigma=mix(mix(1,1/3,E(t,2390.88,2393.37)),3,E(t,2483.22,2485.94))
 const a=1-blind
 chart.scale(t,m,{v:2341.28,u:2343.76,step:1,yOffset:68,ySize:37})
 scope(a,()=>{
   trace(m,P,R,ramp(t,2341.76,2344.56),7)
   trace(m,phi,C,ramp(t,2342.73,2345.61),5.2)
   trace(m,x=>Q(x,sigma),G,ramp(t,2365.41,2369.64),6.35)
   mark('pLab',m.X(.49),m.Y(2.99),49,t,2343.46,2345.51)
   mark('phiLab',m.X(2.35),m.Y(2.99),49,t,2344.16,2345.91)
   mark('qSLab',m.X(4.09),m.Y(2.99),49,t,2365.15,2368.22)
   project(t,m,j,wipe)
 })
 if(t>2399.1&&t<2483.12)narrow(t,m)
 if(t>2415.02&&t<2475)decision(t)
}
function draw(t){
 entry(t)
 if(t>=2340.9)trial(t)
}
module.exports={init,draw,fill,project}
