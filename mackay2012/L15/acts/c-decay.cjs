'use strict'
const {c,E,mix,scope,win,local,math,load,at,row,layout,paint,letters,label,rule,rect,underline,under,line,stroke,clamp,disk,ring,enter,arrowPath,G,Y,O,C,L,B,R,W}=require('./ink.cjs')
const F=require('./c-fit.cjs')
const loss=require('./c-loss.cjs')
const A=require('./c-curves.cjs')
const calm='#67EDC0'
async function init(){
 await load({
   'cd.M':['M',L],'cd.E':['E',Y],'cd.W':['W',Y],
   'cd.a':[math`\alpha`,C],'cd.K':'K','cd.from':'k=1',
   'cd.w':[math`w_k^2`,O],'cd.half':math`\frac12`,
   'cd.g':[math`\frac{\partial G}{\partial\underline{w}}`,calm],
   'cd.m':[math`\frac{\partial M}{\partial\underline{w}}`,L]
 })
}
function wipeBoard(t){
 const r=E(t,2304.66,2311.72)
 if(r>=1)return
 c.save()
 // MacKay wipes right to left. Only “Learning” survives.
 c.beginPath();c.rect(48,154,1824*(1-r),713);c.clip()
 loss.pair(1802.76,1040,344)
 loss.goal(1807.4)
 c.restore()
}
function heading(t){
 loss.heading(t,495,115,88)
 letters('with',845,115,77,W,t,2311.97,2314.49)
 letters('regularization',1228,115,82,C,t,2314.68,2319.66)
 letters('or',932,242,67,W,t,2320.31,2321.46)
 letters('“weight decay”',1268,242,76,Y,t,2325.69,2334.19)
}
function objective(t,x,y,s=95,details=true){
 const step=s/95
 const data=[
  ['cd.M',2343.04,2343.92],['cl.L',2343.97,2344.29,.038],
  ['cl.w',2344.31,2344.96,.057],['cl.R',2344.98,2345.24,.041],['cl.eq',2345.32,2346.16,.252],
  ['cl.G',2338.69,2340.16,.233],['cl.L',2340.23,2340.72,.038],
  ['cl.w',2340.74,2341.77,.057],['cl.R',2341.81,2342.41,.041],
  ['cl.plus',2346.96,2348.17,.249],['cd.a',2349.44,2350.45,.243],
  ['cd.E',2350.98,2351.91,.185],['cl.L',2352,2352.47,.679],
  ['cl.w',2352.51,2353.22,.057],['cl.R',2353.27,2353.86,.041]
 ]
 const gap=E(t,2361.88,2363.18)
 data[12][3]=.062+.617*gap
 const r=row(t,x-.3085*s*(1-gap),y,s,data)
 at('cd.W',r[11].r+27*step,y+38*step,s*.572,t,2362.46,2363.07)
 const a=win(t,2355.81,2358.52,.66)
 const b=win(t,2359.78,2362.91,.78)
 if(a>0)underline(t,(r[5].l+r[8].r)/2,y+63*step,r[8].r-r[5].l,2355.94,2357.32,calm,4.32*step,a)
 if(b>0)underline(t,(r[10].l+r[14].r)/2,y+67*step,r[14].r-r[10].l,2359.79,2361.08,Y,4.62*step,b)
 return r
}
function definition(t,x,y,s=87){
 const d=s/87
 const r=row(t,x,y,s,[
  ['cd.E',2362.87,2363.43],
  ['cl.L',2364.11,2364.29,.678],['cl.w',2364.31,2364.94,.056],['cl.R',2365.01,2365.32,.04],
  ['cl.eq',2365.67,2366.5,.214],['cd.half',2366.68,2368.29,.207],
  ['cl.sum',2368.34,2369.54,.242],['cd.w',2369.73,2371.44,.141]
 ])
 at('cd.W',r[0].r+24*d,y+35*d,s*.584,t,2363.55,2364.02)
 const top=r[6]
 at('cd.K',top.x,y-88*d,s*.58,t,2372.46,2373.38)
 at('cd.from',top.x,y+96*d,s*.58,t,2371.38,2372.47)
 return r
}
function wording(t,r,q){
 const ax=r[10].x,ay=r[10].y
 const y=ay+85
 arrowPath(t,[[638,670],[782,573],[956,468],[ax-8,y-29]],2387.81,2389.8,C,4.12,16.56)
 letters('regularization constant',618,719,55,C,t,2390.05,2398.07)
 const ex=q[0].x
 arrowPath(t,[[ex+102,745],[ex+81,717],[ex+62,710],[ex+39,685]],2398.48,2399.87,Y,4.16,14.66)
 letters('regularizer',ex+240,765,58,Y,t,2399.87,2403.53)
 arrowPath(t,[[367,813],[66,742],[252,491],[ax-35,y-50]],2403.93,2406.16,C,4.22,15.76)
 letters('“weight decay rate”',658,815,59,C,t,2406.28,2412.47)
}
function board(t){
 const shrink=E(t,2359.62,2365.94)
 const yy=459-108*shrink
 const r=objective(t,942,yy,97-9*shrink)
 scope(1-E(t,2385.52,2391.52),()=>heading(t))
 const down=E(t,2384.33,2390.33)
 const q=definition(t,1194+91*down,676-77*down,87-6*down)
 if(t>2386.16)wording(t,r,q)
 if(t>2383.09)under(t,r[10],2383.35,2384.32,C,.608,win(t,2383.13,2387.21,.934))
}
function firstGraph(t){
 const small=win(t,2377.18,2403.55,4.56)
 const remove=E(t,2413.34,2418.01)
 const q=1-.343*small
 local(960-451*small,450+69*small-252*remove,q,()=>{
   c.translate(-960,-450)
   if(remove<1)scope(1-remove,()=>board(t))
   if(remove>0)scope(remove,()=>objective(t,942,351,88))
 })
 if(small>.001){
  scope(E(t,2379.47,2381.49)*(1-E(t,2399.55,2401.38)),()=>{
    local(1402,451,.687,()=>{
     c.translate(-1139,-453)
     A.traceTime(t,{penalty:1,n:A.exponent(2380.41,2384.35,t),a:2379.79,first:true})
    })
  })
 }
 if(remove>.001)derivative(t)
}
function derivative(t){
 // The two terms of the gradient, then the two terms in the downhill
 // direction. No equality to the full step: η was set earlier.
 const p=E(t,2424.61,2425.02)
 const r=row(t,978,494,90,[
  ['cl.min',2424.61,2425.02,.04],
  ['cd.m',2417.31,2419.42,.083],
  ['cl.eq',2419.64,2420.38,.25],
  ['cl.min',2424.61,2425.02,.22],
  ['cd.g',2420.41,2421.94,.074],
  ['cl.plus',2421.98,2422.37,.248,1-p],
  ['cd.a',2422.39,2423.05,.221],['cl.w',2423.09,2424.19,.101]
 ])
 at('cl.min',r[5].x,r[5].y,r[5].s,t,2424.61,2425.02,p)
 underline(t,(r[5].l+r[7].r)/2,583,r[7].r-r[5].l,2426.93,2428.71,C,4.86,win(t,2426.79,2431.41,.78))
}
function charts(t){
 const k=E(t,2449.61,2451.03)
 A.change(k,()=>A.traceTime(t,{penalty:1,n:A.exponent(2431.79,2438.92,t),a:2430.94,compare:E(t,2443.73,2444.82)}),
  ()=>A.tracePhase(t,{penalty:1,n:A.exponent(2450.71,2457.33,t),a:2450.08}))
}
function final(t){
 const p=E(t,2471.58,2474.92)
 const skew=1+.089*(1-E(t,2478.24,2482.55))
 A.focusData(t,{n:40000,tell:false,penalty:p,ratio:skew,cursor:true})
 if(p<1){
   scope(1-E(p,0,.445),()=>{
    at('cf.none',686,55,55,t,2464.94,2465.91)
    A.count(t,1088,55,1,40000)
   })
 }
 if(p>0)scope(E(p,.457,.862),()=>at('cf.penalty',960,55,58,t,2473.23,2474.51))
}
function analysis(t){
 if(t<2464.17)return charts(t)
 if(t<2465.76)return A.change(E(t,2464.17,2465.76),()=>charts(t),()=>final(t))
 final(t)
}
function draw(t){
 if(t<2311.82)wipeBoard(t)
 enter(t,2429.41,2432.97,firstGraph,analysis,1)
}
module.exports={draw,init,objective,definition,final,charts}
