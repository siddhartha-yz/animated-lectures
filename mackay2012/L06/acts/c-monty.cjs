'use strict'
const S=require('./c-kit.cjs'),D=require('./c-doors.cjs')
const {caps,options}=require('./c-votes.cjs')
const {E,mix,win,scope,letters,dot,row,rule,underline,ink,wrap,card,pair,trio,brace,C,W,G,R,V,Y,O,T,B,c,hand,box,line,ring,tip,curve,disk}=S
function ticket(t){
 // The prize is named orally: a National Rail pass. It never moves into
 // one particular door; no assumption about where it was hidden is made.
 const v=E(t,2281.57,2284.61)
 const a=E(t,2269.34,2272.33)
 if(a<=0||v>=1)return
 scope(1-v,()=>{
  c.translate(960,153);c.scale(1-v*.24,1-v*.24)
  const rail='M-315 -92 L313 -92 Q323 -92 323 -82 L323 -24 C286 -20 286 20 323 24 L323 81 Q323 91 313 91 L-314 91 Q-324 91 -324 81 L-324 24 C-287 20 -287 -20 -324 -24 L-324 -82 Q-324 -92 -315 -92 Z'
  ink(rail,Y,4.3,a)
  letters('National Rail',-80,2,65,Y,t,2272.31,2273.53)
  letters('pass',211,2,54,Y,t,2273.41,2274.37)
  for(let i=-3;i<=3;i++)rule(t,117,i*25-7,117,i*25+5,2271.25+(i+3)*.09,2271.66+(i+3)*.09,Y,2.8)
  rule(t,-290,-63,292,-63,2271.43,2272.58,O,2.3)
  rule(t,-290,62,292,62,2271.52,2272.78,O,2.3)
 })
 for(let j=-1;j<=1;j++){
  const x=960+j*523
  rule(t,960+j*241,263,x,335,2275.03+.27*j,2276.95+.19*j,Y,3.8,1-v,17)
 }
}
function three(t){
 const ticketIn=win(t,2268.52,2288.08,2.96)
 const lower=E(t,2349.30,2352.74)
 const recall=E(t,2417.86,2423.03)
 const next=E(t,2455.96,2459.11)
 const x=mix(960,553,recall)-48*next
 const y=mix(460+111*ticketIn,189,lower)-60*recall+114*next
 const s=mix(1.42-.22*ticketIn,.89,lower)-.30*recall+.31*next
 const gap=mix(523,443,lower)-180*recall+20*next

 const first=win(t,2288.64,2331.29,1.43)
 const second=E(t,2337.30,2338.84)
 const open=win(t,2301.65,2332.14,2.42)+E(t,2345.12,2347.45)
 const empty=win(t,2303.08,2330.40,1.74)+E(t,2347.05,2349.26)
 const active=[
  win(t,2286.04,2291.84,1.04)+win(t,2296.84,2299.04,.64)+win(t,2308.35,2309.63,.36)+win(t,2312.10,2313.62,.39)+win(t,2318.45,2319.60,.29)+win(t,2325.71,2326.65,.31)+win(t,2352.29,2355.59,.53)+win(t,2375.26,2376.66,.48)+win(t,2386.39,2388.24,.54)+win(t,2397.19,2398.92,.53),
  win(t,2293.90,2296.80,.81)+win(t,2309.62,2310.65,.31)+win(t,2313.64,2315.86,.54)+win(t,2319.52,2321.45,.41)+win(t,2326.67,2327.82,.32)+win(t,2342.13,2343.21,.33)+win(t,2355.65,2358.23,.64)+win(t,2376.71,2378.21,.44)+win(t,2384.17,2386.42,.49)+win(t,2399.02,2401,.46),
  win(t,2293.90,2296.80,.81)+win(t,2304.31,2306.49,.72)+win(t,2342.82,2344.74,.46)+win(t,2347.10,2349.61,.74)+win(t,2380.32,2382.64,.64)
 ]
 for(let i=0;i<3;i++){
   const a=[2262.96,2261.35,2264.09][i]
   const p=E(t,a,a+2.29)
   D.door(i+1,x+(i-1)*gap,y,s,{p,chosen:i===0?first+second:0,open:i===2?open:0,empty:i===2?empty:0,
    focus:active[i],colour:[C,Y,T][i]})
 }
 if(t>2269.11&&t<2285)ticket(t)
 if(t>=2318.32&&t<2333.08){
  const a=win(t,2318.33,2332.64,1.13)
  scope(a,()=>{
   letters('stick',437,805,70,C,t,2318.55,2319.65)
   letters('switch',960,805,70,Y,t,2319.45,2320.67)
   underline(t,437,863,154,2325.69,2326.23,C,3.7,win(t,2325.69,2329.59,.74))
   underline(t,960,863,196,2326.68,2327.54,Y,3.7,win(t,2326.68,2329.59,.74))
  })
 }
 if(t>2421.75){
   const u=E(t,2421.75,2423.56)
   scope(u,()=>{
     trio(t,129+114*next,109+10*next,1396,270)
   })
 }
}
function closing(t){
 const x=960
 const z=E(t,2467.91,2473.18)

 scope(1-z,()=>{
   letters('memorising',x,569,78,W,t,2457.58,2459.31)
   rule(t,741,607,1178,526,2458.94,2459.70,R,4.5)
   hand('understanding',x,746,1.32,t,2459.47,2461.43,G)
   underline(t,x,862,802,2461.29,2462.70,G,4.1)
 })

 letters('probability theory',x,626,98,T,t,2474.35,2477.59)
 underline(t,x,735,786,2478.15,2480.64,T,4.8)
}
function draw(t){
 three(t)
 if(t>2351.81&&t<2457.67)options(t)
 if(t>2456.47)closing(t)
}
module.exports={init:D.init,draw}
