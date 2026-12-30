// MacKay 09, pp.47–48,54,57. Keep the same marginal term once above
// and once below the bar. Both chalk arrows point to the same integral.
const S=require('./ink.cjs')
const {W,C,Y,R,G,V,O,B,T,c,mix,E,win,scope,mark,local,slip,ink,letters,along,slant,line,row,layout,paint,under,disk}=S
const data={
 pMu:['P(\\mu)',O],pSigma:['P(\\sigma)',O],
 mOpen:['P(',C],mBar:['\\mid',C],mX:['\\{x\\}_{1}^{N}',C],mCom:[',',C],mRight:[')',C],
 nLike:['P(\\{x\\}\\mid\\mu,\\sigma)',G],
 dHead:['P(\\{x\\}\\mid',V],dTail:[')',V],dSig:['\\sigma',V],dMu:['\\mu',V],
 mLike:['P(\\{x\\}\\mid\\sigma)',V],
 sOpen:['P(',Y],sBar:['\\mid',Y],sX:['\\{x\\},',Y],sH:['H',R],sRight:[')',Y],
 dEv:['P(\\{x\\}\\mid H)',R],im:'\\int',imD:['\\mathrm{d}\\mu',C],
 deltaM:['\\Delta\\mu',O],delta0:['\\Delta\\mu^0',O],
}
function arrow(q,col,a,b,t,alpha=1,sz=4.2){
 const p=E(t,a,b)
 S.curve(q,col,sz,alpha,p)
 S.tip(q,col,18,E(p,.97,1)*alpha,p)
}
function top(t,u,z=0){
 // The blank space left for the posterior becomes a full equation in place.
 const step=E(t,2269.40,2273.89)
 const lift=E(t,2301.05,2306.70)
 const mid=E(t,2331.03,2335.51)
 const y=422-8*lift-171*mid-65*u
 const sz=86-4*lift-5*mid-6*u
 const split=1.28*sz
 const left=[['mOpen',2251.32,2256.86],['mu',2259.19,2261.17],['mBar',2261.33,2262.03,1,.11],
   ['mX',2265.56,2270.91,1,.12],['mCom',2267.18,2267.66,1,.01],['sigma',2267.68,2268.57,1,.09],['mRight',2271.28,2272.53]]
 const right=[['nLike',2274.84,2280.60],['pMu',2280.79,2284.55,1,.28]]
 const width=layout(0,0,sz,left,.015,0).at(-1).r,wt=layout(0,0,sz,right,.015,0).at(-1).r
 const gap=1.74*sz
 const x0=960-(width+gap+wt)*.5
 const cx=x0+width+gap+wt*.5
 const lx=mix(690,x0,step)
 const ls=row(t,lx,y,sz,left,.015,0)
 mark('eq',x0+width+gap*.49,y,sz,t,2273.03,2273.79)
 const r=row(t,cx,y-split,sz,right,.015)
 along(cx-wt/2-18,y,cx+wt/2+18,y,E(t,2284.60,2285.78),W,4.3)
 const fixed=E(t,2291.47,2292.61)
 const den=row(t,cx,y+split,sz,[['dHead',2285.85,2289.73],['dSig',2292.44,2293.98],['dTail',2293.94,2294.94]],.015)
 S.at('dMu',den[1].x,den[1].y,sz,t,2289.82,2290.74,1-fixed)
 letters('Inference 1',ls[0].l+14,y-split-4,51,C,t,2296.12,2300.63,1,{align:'left'})
 prior(t,r[1])
 under(r[0],t,2324.48,2328.28,G,.71)
 under(ls[5],t,2328.12,2330.84,Y,.67)
 const b0=den[0].l,b1=den.at(-1).r,dw=b1-b0
 for(let [a,b] of [[2330.64,2333.76],[2343.24,2345.65],[2347.10,2352.48],[2355.24,2356.61],[2359.97,2365.84],[2416.12,2420.80]]){
    slant((b0+b1)/2,y+split+sz*.69,dw+20,t,a,a+.85,V,win(t,a,b))
 }
 under(ls[1],t,2353.07,2355.33,C)
 under(ls[1],t,2363.22,2365.75,C)
 return {cx,y,sz,split,ls,r,den}
}
function prior(t,q){
 const a=win(t,2306.51,2331.36,2.16)
 if(a<=0)return
 const x=1372,y=125
 scope(a,()=>{
   under(q,t,2307.05,2311.37,O)
   mark('one',x-366,y-69,50,t,2310.19,2310.78)
   along(x-441,y-20,x-289,y-20,E(t,2310.92,2311.29),W,3.7)
   mark('delta0',x-366,y+34,60,t,2311.24,2312.80)
   along(x-149,y-51,x-149,y,E(t,2313.38,2313.76),O,4.3)
   along(x-149,y-51,x+365,y-51,E(t,2313.59,2314.92),O,4.3)
   along(x+365,y-51,x+365,y,E(t,2314.87,2315.53),O,4.3)
   along(x-235,y,x+439,y,E(t,2315.09,2316.33),W,3.5)
   along(x-284,y-29,x-219,y-29,E(t,2316.98,2317.43),W,3.3,1,14)
   along(x-197,y-22,x-197,y-52,E(t,2317.74,2318.44),W,3.1,1,12)
   along(x-197,y-22,x-197,y,E(t,2318.24,2318.81),W,3.1,1,11)
   along(x+109,y+33,x-149,y+33,E(t,2319.67,2320.34),O,3.4,1,14)
   along(x+109,y+33,x+365,y+33,E(t,2320.05,2320.85),O,3.4,1,14)
   mark('deltaM',x+109,y+73,46,t,2320.86,2322.55)
 })
}
function integral(t,cx,y,sz){
 const terms=[['im',2334.15,2334.97],['imD',2335.03,2336.39],['nLike',2337.11,2340.35],['pMu',2340.72,2342.67]]
 return row(t,cx,y,sz,terms,.16)
}
function lower(t){
 const sz=72,y=687,split=1.29*sz
 const left=[['sOpen',2376.11,2378.09],['sigma',2378.01,2379.15],['sBar',2379.31,2379.81,1,.1],['sX',2379.86,2382.15,1,.11],['sH',2382.18,2383.46,1,.05],['sRight',2383.53,2384.45]]
 const right=[['mLike',2387.42,2390.56],['pSigma',2390.68,2392.67,1,.48]]
 const width=layout(0,0,sz,left,.015,0).at(-1).r,wt=layout(0,0,sz,right,0,0).at(-1).r
 const gap=sz*1.74
 const x0=960-(width+gap+wt)*.5,cx=x0+width+gap+wt*.5
 const l=row(t,x0,y,sz,left,.015,0)
 letters('Inference 2',l[0].l+14,y-split-18,51,Y,t,2370.85,2375.53,1,{align:'left'})
 mark('eq',x0+width+gap*.49,y,sz,t,2385.37,2386.47)
 const r=row(t,cx,y-split,sz,right,.015)
 along(cx-wt/2-18,y,cx+wt/2+18,y,E(t,2392.42,2393.47),W,4.3)
 const den=row(t,cx,y+split,sz,[['dEv',2393.69,2398.41]])
 under(den[0],t,2396.07,2399.83,R)
 return {l,r,den,sz,cx,y}
}
function marked(t,q,r,p){
 // The frame on p.48 encloses the first factor, never the prior.
 const z=r[0],cy=z.y,x0=z.l-16,x1=z.r+16,y0=cy-54,y1=cy+54
 const a=E(t,2402.72,2405.36)
 const path='M '+x0+' '+cy+' Q '+(x0-9)+' '+y0+' '+(x0+27)+' '+y0+
   ' L '+(x1-26)+' '+(y0-2)+' Q '+(x1+9)+' '+y0+' '+x1+' '+cy+
   ' Q '+(x1+4)+' '+y1+' '+(x1-23)+' '+y1+' L '+(x0+33)+' '+(y1+2)+
   ' Q '+(x0-3)+' '+y1+' '+x0+' '+(cy-21)
 ink(path,V,3.8,a,.94)
 arrow([[x0+46,y0+4],[x0-181,y0-4],[p[0].x-113,p[0].y+83],[p[0].l-14,p[0].y+41]],V,2406.10,2407.66,t)
 const h=win(t,2420.25,2424.15)
 slant(z.x,y1+12,z.w+30,t,2420.37,2421.36,V,h)
}
function twoSteps(t,opt={}){
 const u=E(t,2366.78,2371.27)
 const v=E(t,2433.80,2436.61)
 const n=1-v
 let q
 scope(n,()=>{q=top(t,u)})
 const y=mix(618,431,u),sz=mix(80,68,u),cx=mix(1070,1168,u)
 const p=layout(cx,y,sz,['im','imD','nLike','pMu'],.16)
 if(t>2331.33&&n>.001){
    const a=q.den[0]
    arrow([[a.l-30,a.y+10],[a.l-225,a.y+10],[p[0].x-200,p[0].y+31],[p[0].l-20,p[0].y]],V,2331.96,2333.89,t,n*(1-E(t,2433.83,2434.95)))
 }
 const slide=E(t,2434.74,2437.26)
 scope(1-E(t,2437.60,2439.01),()=>integral(t,cx-725*slide,y,sz-8*slide))
 scope(n,()=>{
    const rows=p
    if(t>=2370.32){
       const bottom=lower(t)
       scope(1-E(t,2433.83,2434.95),()=>marked(t,q,bottom.r,p))
    }
    for(let [i,a,b,col] of [[1,2424.11,2427.74,C],[2,2427.11,2429.32,G],[3,2428.75,2432.59,O]]){
      under(rows[i],t,a,b,col,i===0?1.24:.72)
    }
 })
}
module.exports={data,twoSteps,top,lower,integral,marked,arrow}
