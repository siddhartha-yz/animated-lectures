// 37:31 to the handoff from inverse to forward probability.
const {W,C,G,Y,V,scope,E,win,mix,load,mark,at,row,layout,paint,along,slant,ink,hand,line,arrow,label,brace}=require('./cInk.cjs')
const {bitRow,tableHeader}=require('./cBayes.cjs')
const likelihood=require('./cLikelihood.cjs')
async function init(){
 await likelihood.init()
 await load({
   half:['\\tfrac12',V],stay2:['(1-f)^2',G],
   result:['P(s=1\\mid\\boldsymbol r=011)',G],
   percent:['90\\%',G],
   cmp1:['P(s=1\\mid\\boldsymbol r)',G],
   cmp0:'P(s=0\\mid\\boldsymbol r)',
   again:['P(s\\mid\\boldsymbol r=111)',G],
   dec1:['\\hat s=1',G],
   best:'\\text{best guess}',
   tx0:'000',tx1:'111',recv:'011'
 })
}
function priors(t){
 const m=E(t,2273.6,2277.11)
 const y=mix(415,281,m),s=mix(86,69,m)
 const a=E(t,2248.94,2251.62)*(1-E(t,2273.62,2276.78))
 scope(a,()=>{
    mark('post',650,688,84)
    mark('eq',872,688,78)
    const p=row(t,1191,619,78,['like','prior'],.16)
    line(953,688,1429,688,W,4)
    mark('marg',1191,756,78)
    slant(650,751,298,t,2258,2259.36,G,win(t,2257.81,2261.41,.4))
    // Highlight only the role being named, without adding a premature numerical value.
    if(t>=2254.27)slant(p[1].x,668,p[1].w,t,2254.52,2255.72,V,1-E(t,2257.11,2257.91))
 })
 for(let j=0;j<2;j++){
   const a=j?2268.68:2263.84
   row(t,508+904*j,y,s,[['p'+j,a,a+2.23],['eq',a+2.24,a+2.77],['half',a+2.81,a+4.07]],.22)
 }
}
function computation(t){
 const up=E(t,2305.38,2308.82)
 const y=539-95*up,F=1285
 const size=85
 // Exact order on the board at 38:26: s=0 is the FIRST term underneath.
 const numerator=row(t,F,y-81,size,[['stay2',2283.06,2285.36],['flip',2285.51,2286.36],['half',2286.45,2287.48]],.054)
 const denominator=row(t,F,y+88,size,[['stay',2288.96,2291.38],['f2',2291.4,2292.75],['half',2292.82,2293.94],
  ['plus',2294.20,2295.25,1,.24],['flip',2295.36,2296.73,1,.24],['stay2',2296.8,2299.31],['half',2299.36,2300.75]],.052)
 const x1=denominator[0].l-10,x2=denominator.at(-1).r+10
 along(x1,y,x2,y,E(t,2287.59,2288.72),W,5.2)
 // All three terms share the half. Then take out one f and one (1-f)
 // from EVERY product, preserving the surviving powers and the two alternatives.
 const cancel=(m,t0,part=false)=>{
    let x=part?m.r-24:m.x,cy=m.y-(part?42:0)
    let w=part?21:Math.min(49,m.w*.46),h=part?26:49
    along(x-w,cy+h,x+w,cy-h,E(t,t0,t0+.45),W,3.8,.95)
 }
 if(t>2307){
   for(const [i,m] of [numerator[2],denominator[2],denominator[6]].entries())cancel(m,2307.25+.12*i)
   cancel(numerator[1],2308.19);cancel(denominator[1],2308.34,true);cancel(denominator[4],2308.53)
   cancel(numerator[0],2309.12,true);cancel(denominator[0],2309.3);cancel(denominator[5],2309.48,true)
 }
 // His "simplify this lot": keep the residual terms under their source, in order.
 const yy=732
 mark('eq',741,yy,79,t,2310.02,2310.29)
 at('gr',1076,yy-59,66,t,2310.24,2311.09)
 along(827,yy,1325,yy,E(t,2311.04,2311.36),W,4.2)
 row(t,1076,yy+66,64,[['flip',2311.24,2311.66],['plus',2311.56,2311.95],['stay',2311.92,2312.98]],.22)
 slant(1076,853,368,t,2313.15,2314.06,C,win(t,2313.09,2315.61,.32))
}
function result(t){
 const up=E(t,2305.38,2308.82)
 const settle=E(t,2318.83,2322.73),h=E(t,2361.32,2364.99)
 const u=E(t,2318.58,2321.09)
 const x=mix(377,1258,settle),y=mix(539-95*up,303,settle)-148*h
 mark('result',x,y,mix(78,91,settle),t,2277.47,2282.17)
 mark('eq',741,539-95*up,84,t,2282.22,2282.83,1-E(t,2317.79,2319.29))
 const ex=mix(1437,1024,u),ey=mix(732,523,u)-213*h
 mark('eq',ex,ey,83,t,2314.48,2315.23)
 mark('gr',ex+219,ey,91,t,2315.45,2317.37)
 const read=win(t,2328.32,2336.33,.36)
 if(read>0){
   slant(x-161,y+76,222,t,2330.26,2332.31,G,1-E(t,2332.69,2333.57))
   slant(x+179,y+76,264,t,2332.91,2335.67,C,read)
 }
 const pct=win(t,2337.12,2342.85,.63)
 slant(ex+219,ey+78,223,t,2336.42,2337.85,G,pct)
 mark('eq',ex+464,ey,76,t,2337.46,2338.20)
 mark('percent',ex+654,ey,79,t,2338.06,2339.4)
}
function decodingTable(t){
 const x=422,q=E(t,2342.95,2344.33)
 tableHeader(t,x,mix(226,95,q),.97,2319.89)
 for(let j=0;j<8;j++){
   const d=j===3
   const a=d?2325.54:2344.03+.37*j
   const f=Math.max(j===3?win(t,2339.58,2343.87,.46):0,
     j===0||j===7?win(t,j?2353.22:2351.96,2360.22,.51):0,
     j===7?win(t,2400.03,2408.41,.44):0)
   if(d){
     // He writes 011 first; his projected decision follows AFTER the probability.
     for(let i=0;i<3;i++){
        const xx=x-(190-72*i)*.97
        mark('w'+(i>0?1:0),xx,453,80.51,t,a+i*.29,a+i*.29+.44)
        if(i>0&&f>0)mark('y1',xx,453,80.51,t,a,a+.1,f)
     }
     along(x+12*.97,453,x+81*.97,453,E(t,2326.62,2327.18),W,3.3,1,11.64)
     mark('g1',x+156*.97,453,81.48,t,2341.74,2342.61)
     slant(x-15,496,413,t,2327.32,2328.61,G,1-E(t,2397.81,2399.45))
   }else{
     bitRow(t,j,x,195+j*86,.97,a,f)
   }
 }
}
function compare(t){
 const hide=1-E(t,2397.58,2399.18)
 scope(hide,()=>{
   const p=row(t,1230,505,78,[['cmp1',2365.47,2371.19],['bigger',2371.21,2372.34],['cmp0',2372.4,2377.56]],.22)
   slant(p[0].x,568,p[0].w,t,2377.96,2378.96,G,win(t,2377.88,2382.64,.46))
   slant(p[2].x,568,p[2].w,t,2380.06,2381.18,W,win(t,2379.98,2382.68,.46))
   const u=E(t,2389.95,2391.43)
   mark('dec1',mix(1070,905,u),710,88,t,2383.96,2385.92)
   mark('best',1361,710,61,t,2386.05,2388.66,1-E(t,2389.05,2389.91))
   // One differing bit for 111, versus two for 000, using the same received row.
   if(u>0)scope(u,()=>{
      for(let j=0;j<2;j++){
         const y=656+j*131
         for(let i=0;i<3;i++){
            const b=+(i>0),match=b===j
            mark('w'+j,1179+58*i,y,67)
            mark((match?'g':'y')+b,1532+58*i,y,67)
            if(!match)slant(1532+58*i,y+36,39,t,2391.72+.23*i,2392.3+.23*i,Y)
         }
         along(1351,y,1463,y,E(t,2390.36,2391.32),W,3.1,1,12)
      }
   })
 })
 // MacKay leaves 111 to the class: no guessed answer or premature number here.
 mark('again',1246,646,91,t,2400.5,2404.92)
 slant(1246,716,578,t,2405.12,2406.53,G,win(t,2405.03,2408.66,.58))
}
function draw(t){
 if(t>=2079&&t<2307.79)scope(1-E(t,2305.17,2307.71),()=>likelihood.draw(t))
 if(t>=2248&&t<2307.79)scope(1-E(t,2305.17,2307.71),()=>priors(t))
 if(t>=2282.9&&t<2319.38)scope(1-E(t,2317.87,2319.34),()=>computation(t))
 if(t>=2277.41&&t<2417.12)scope(1-E(t,2414.29,2417.10),()=>result(t))
 if(t>=2319.81&&t<2411.19)scope(1-E(t,2408.98,2411.18),()=>decodingTable(t))
 if(t>=2365.44&&t<2414.08)scope(1-E(t,2411.06,2414.06),()=>compare(t))
 // The inversion direction stays visible through his actual board wipe at 40:20.
 if(t>=2409.85&&t<2438.92)scope(1-E(t,2435.54,2438.9),()=>{
    const center=503
    mark('inference',center,275,85,t,2411.26,2414.13)
    mark('post',center,453,127,t,2413.6,2415.94)
    row(t,center,626,64,[['inverse',2415.99,2417.45],['prb',2417.48,2419.12]],.29)
    // He clears the old Bayes calculation across the top and then the sum
    // rule beneath. Let those parts of the board go with the two passes.
    scope(E(t,2417.10,2418.61)*(1-E(t,2419.82,2422.42)),()=>{
      mark('eq',855,453,89)
      row(t,1263,369,100,['like','prior'],.18)
      line(958,453,1568,453,W,5)
      at('marg',1263,535,98)
    })
    scope(E(t,2417.29,2418.84)*(1-E(t,2422.16,2424.79)),()=>{
      row(t,1293,724,47,['marg','eq','l0','p0','plus','l1','p1'],.13)
    })
 })
}
module.exports={init,draw}
