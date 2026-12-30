// Ruler on pp.58–59. The last board starts with the same Gibbs trajectory
// as p.22. No simulated point is added to suggest what counts as success.
const S=require('./ink.cjs'),A=require('./a-gibbs.cjs'),J=require('./c-strip.cjs'),V=require('./c-scale.cjs')
const {W,K,Y,G,C,O,R,c,mark,scope,letters,slant,along,hand,E,win,mix,disk,row,ring,line,stroke,clamp,curve,tip,slip,ink}=S
const data={...A.data,...J.data,...V.data}
const {axis,ll,LL,arrowAt}=V
function cross(t,x,y,a){
 for(let j of [0,1]){
   const k=j?1:-1
   along(x-14,y+14*k,x+14,y-14*k,E(t,a+.19*j,a+.19*j+.21),R,4.83)
 }
}
function chalk(t){
 for(let i=0;i<7;i++)cross(t,ll+57+52*i,322,2343.52+.52*i)
 row(t,1502,401,67,[['jEps',2348.08,2348.97],['gt',2348.91,2349.57],['jSmall',2349.64,2350.53]],.21)
 letters('Bad news',1502,490,58,R,t,2351.96,2354.72)
 const focus=win(t,2356.16,2364.58,.86)
 slant(LL,279,81,t,2359.56,2362.09,O,focus)
 if(t<2384.06)return
 letters('feasible',1114,321,54,W,t,2384.17,2387.46)
 letters('sensible',1114,404,54,W,t,2387.53,2390.22)
 letters('values',1114,481,54,W,t,2390.27,2393.47)
 // His diffuse shading to the left contrasts with the narrow region at ℓ.
 const a=E(t,2393.62,2396.81)
 if(a>.001){
   ink('M955 295 Q999 263 1042 276 T1147 274 T1257 277 L1234 310 L1259 350 L1245 386 L1263 430 L1242 475 L1260 521 L1175 521 L1129 542 L1071 526 L1020 532 Q968 500 988 467 L959 431 L983 388 L968 344 L991 311',G,3.58,a)
 }
 for(let j=0;j<7;j++){
    const x=ll+5.6*(j-3)
    const a=2399.38+.57*j
    const y=j%2?528:275
    along(x-4,y,x+4,803-y,E(t,a,a+.45),Y,3.71)
 }
}
function ruler(t){
 const f=E(t,2476.88,2485.39)
 const x=506+897*f,y=150+7*f
 scope(E(t,2337.35,2341.16),()=>slip(x,y,1,()=>{
   axis(t)
   chalk(t)
   scope(1-E(t,2430.61,2436.19),()=>{
       mark('star',1777,664,58,t,2338.05,2341.24)
       ring(1777,664,43,W,3.65,1,E(t,2339.43,2341.71))
   })
   for(let i=0;i<7;i++){
     const u=win(t,2366.82+.61*i,2368.07+.61*i,.47)
     slant(ll+57+52*i,353,35,t,2366.83+.61*i,2367.27+.61*i,R,u,3.51)
   }
   const p=win(t,2403.28,2418.81,1.44)
   if(p>.001)arrowAt(ll,150,p)
   // The lower bound on the number of steps used his T (not time t).
   scope(1-E(t,2473.15,2476.97),()=>{
      J.bound(t,1405,712,1.07,[2337.86,2338.31,2338.69,2339.26,2339.83,2340.20,2340.82,2341.29,2341.76])
      slant(1483,825,178,t,2357.76,2359.04,Y,win(t,2357.71,2362.25,.89))
      slant(1221,785,86,t,2473.19,2474.08,W,win(t,2473.12,2476.85,.96))
   })
 },1403,150))
}
function optimum(t){
 scope(1-E(t,2472.21,2478.49),()=>{
   hand('optimal',1414,106,.97,t,2426.81,2429.65,Y)
   row(t,1414,256,92,[['jEps',2429.77,2430.57],['approx',2430.71,2431.46],['jSmall',2431.51,2432.41]],.23)
   letters('& resulting',1414,398,57,W,t,2436.16,2441.12)
   letters('optimal acceptance',1414,506,60,W,t,2449.32,2455.39)
   letters('probability',1414,598,60,W,t,2455.42,2458.90)
   row(t,1414,759,94,[['approx',2458.98,2459.94],['jHalf',2459.95,2461.88]],.26)
   slant(1470,864,85,t,2462.09,2463.13,Y,win(t,2462.08,2466.21,.67))
 })
}
function encounter(t){
 if(t<2481.21)return
 const u=clamp((t-2481.35)/8.37)
 A.walk(668.21+u*17.01)
 // His hand sweeps up the long direction twice, without adding samples.
 const f=win(t,2493.20,2514.21,1.45)
 if(f>.001){
    const v=E(t,2493.86,2498.26)
    const q=E(t,2505.91,2510.68)
    const x=408+73*q,y=413-75*q
    along(x,y,x+128+121*v,y-133-127*v,v,Y,5.75,f,21)
 }
 scope(win(t,2493.16,2515.22,1.15),()=>hand('persist',353,235,.82,t,2493.56,2495.38,Y))
 const w=E(t,2513.52,2515.91)
 if(w>0){
   const p=E(t,2524.97,2527.49),v=E(t,2530.94,2532.27),r=E(t,2542.73,2546.46)
   const x=ll+314*p-494*v+180*r
   arrowAt(x,157,w)
   const big=win(t,2524.29,2531.21,.92),tiny=win(t,2530.72,2536.18,.82)
   if(big>.001)scope(big,()=>{
     mark('jLeft',1327,723,86);mark('jRight',1477,723,86)
     mark('jSmall',1402,673,76);mark('jEps',1402,775,82)
     along(1365,723,1439,723,1,W,4.23)
     mark('jGamma',1519,637,54)
   })
   if(tiny>.001)scope(tiny,()=>{
      J.bound(t,1405,717,1.09,[2161.54,2162.32,2163.38,2163.84,2164.72,2165.02,2165.94,2166.73,2167.58])
      slant(1612,664,37,t,2533.19,2534.02,Y,tiny)
   })
   const p0=(w*(1-E(t,2522.78,2524.31)))+E(t,2540.91,2544.65)
   row(t,1402-91*E(t,2540.59,2544.76),718,95,[['jEps',2515.94,2516.71,p0],['approx',2516.72,2517.35,p0],['jSmall',2517.42,2518.46,p0]],.23)
   scope(win(t,2541.24,2554.61,1.47),()=>hand('self tuning',1642,718,.68,t,2541.68,2544.73,Y))
 }
}
function scene(t){
 if(t<2340.2)return ruler(t)
 ruler(t)
 if(t>2426.71&&t<2478.6)optimum(t)
 if(t>=2481.21)encounter(t)
}
module.exports={scene,data}
