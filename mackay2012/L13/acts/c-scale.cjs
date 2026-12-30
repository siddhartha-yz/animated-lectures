// p.51–57, right half of the board. Keep ε yellow (as in the preceding
// walk), distinguish ℓ (the narrow directions) from the long scale L.
const S=require('./ink.cjs'),P=require('./c-pancake.cjs'),{bound}=require('./c-strip.cjs')
const {W,K,Y,G,C,O,R,V,c,mark,scope,letters,slant,along,hand,E,win,mix,disk,row,ring,line,stroke,clamp,curve,tip,slip,ink}=S
const data={
 jMuch:'\\gg',jHalf:'\\tfrac{1}{2}'
}
function dimensions(t){
 const vacate=win(t,2140.48,2226.16,3.82),retire=E(t,2262.41,2266.93)
 const lift=E(t,2098.41,2105.81)
 const back=E(t,2218.46,2224.19)
 if(vacate>=.999||retire>=.999)return
 scope((1-vacate)*(1-retire),()=>{
    const y=204-49*lift+34*back,dy=246-66*lift+62*back
    const prime=1-E(t,2098.64,2103.21)
    const offer=win(t,2059.47,2062.42,.68)
    scope(offer,()=>hand('good',1429,88,.96,t,2059.95,2061.19,C))
    mark('jGamma',1121,y,87,t,2052.71,2053.88)
    letters('dimensions',1447,y,65,W,t,2053.98,2057.43)
    mark('jSmall',1742,y,82,t,2064.34,2065.44)
    const p=row(t,1121,y+dy,76,[['jK',2070.17,2070.96],['minus',2071.01,2071.34],['jGamma',2071.37,2072.13]],.14)
    letters('dimensions',1447,y+dy,65,W,t,2072.60,2076.08)
    mark('jL',1742,y+dy,78,t,2076.28,2077.19)
    // His hand singles out K, then γ and K−γ in turn.
    letters('well determined',1447,y+86,49,C,t,2061.72,2063.92,prime+back)
    letters('poorly determined',1447,y+dy+86,49,O,t,2077.41,2079.97,prime+back)
    for(let [a,b,k] of [[2057.37,2059.44,0],[2064.18,2066.35,0],[2080.08,2084.45,2],[2084.45,2089.49,1],[2089.63,2092.77,0],[2092.79,2101.04,0],[2231.21,2233.56,0],[2233.57,2235.55,2],[2235.55,2238.84,0]]){
       if(t<a||t>b)continue
       const x=k===2?p[0].x:1121
       const u=win(t,a,b,.46)
       slant(x,y+(k?dy:0)+63,k===1?213:75,t,a,a+.57,k===2?V:k===1?O:C,u)
    }
    scope(win(t,2081.68,2091.28,1.04),()=>{
       row(t,1413,716,76,[['jDim',2081.71,2082.29],['jDimX',2082.20,2082.95,1,.06],['eq',2082.91,2083.28],['jK',2083.35,2084.11]],.16)
    })
    scope(win(t,2092.74,2102.55,1.18),()=>{
       letters('effective number of parameters',1417,690,56,C,t,2092.83,2095.36)
       letters('degrees of freedom',1417,776,52,W,t,2095.41,2097.61)
    })
 })
}
// One common ruler, with both ticks and the chalk arrow above it.
// Its local centre is (1403,150), so the whole ruler can move to the
// left when his 2nd criterion appears, without changing the old ticks.
const ll=1288,LL=1624
function axis(t){
 along(974,150,1826,150,E(t,2107.22,2108.65),W,4.1,1,18)
 mark('jEps',1789,224,73,t,2108.86,2109.75)
 for(let [x,s,key,col] of [[LL,2109.91,'jL',O],[ll,2112.04,'jSmall',C]]){
    along(x,133,x,167,E(t,s,s+.29),col,4.23)
    mark(key,x,224,69,t,s+.32,s+1.26)
 }
 if(t>=2206.50){
   const p=E(t,2206.59,2209.11)
   if(p>.002){
      const X=z=>1153+469*z,Z=z=>65+6*Math.sin(z*Math.PI*11)
      c.beginPath()
      for(let j=0;j<=110;j++)c.lineTo(X(j*p/110),Z(j*p/110))
      stroke(Y,4)
      if(p>.91)along(1622,65,1645,65,E(p,.91,1),Y,3.99,1,19)
   }
 }
}
function arrowAt(x,y,a=1){
 along(x,y-47,x,y-11,1,Y,4.54,a,16)
}
function ruler(t){
 const rise=E(t,2143.54,2149.26),hide=E(t,2216.74,2221.26)
 if(hide>.999)return
 const y=626-476*rise
 scope(1-hide,()=>slip(1403,y,1,()=>{
   axis(t)
   letters('step size',1403,48,56,W,t,2103.07,2105.42,1-E(t,2110.10,2113.74))
   const a=win(t,2113.41,2143.51,.89)
   if(a>.001){
      const x=ll-135*E(t,2115.36,2116.87)-59*E(t,2120.22,2122.86)+174*E(t,2124.25,2127.33)+326*E(t,2129.03,2131.71)-428*E(t,2135.38,2138.04)+210*E(t,2138.82,2141.23)
      arrowAt(x,150,a)
   }
   slant(LL,281,73,t,2213.99,2214.91,O,win(t,2213.97,2218.78,.74))
 },1403,150))
}
const chalk=[2161.54,2162.32,2163.38,2163.84,2164.72,2165.02,2165.94,2166.73,2167.58]
function lower(t){
 const upper=E(t,2215.67,2220.99)
 const visibility=1-E(t,2263.35,2266.36)
 if(visibility<=0)return
 const q=win(t,2150.71,2162.09,1.49)
 if(q>.001)scope(q,()=>{
    letters('typical distance',1274,486,57,W,t,2150.82,2153.74)
    mark('jPro',1550,486,70,t,2155.23,2156.32)
    mark('jRoot',1687,486,79,t,2156.39,2158.31)
 })
 scope(visibility,()=>{
    const xp=1577-169*upper,yp=466+238*upper
    bound(t,xp,yp,1.08-.089*upper,chalk)
    scope(1-E(t,2215.03,2217.53),()=>{
       letters('need',1178,421,62,W,t,2169.37,2174.40)
       letters('at least',1178,514,62,W,t,2174.47,2178.47)
       letters('steps to get a',1406,669,58,W,t,2181.00,2185.73)
       letters('fresh independent sample',1406,761,58,W,t,2185.84,2191.69)
       mark('star',1796,652,63,t,2202.49,2203.51)
       ring(1796,652,43,W,3.8,1,E(t,2203.43,2204.45))
       slant(1657,581,84,t,2196.23,2197.13,Y,win(t,2196.14,2198.60))
       slant(1657,581,136,t,2198.69,2199.88,O,win(t,2198.66,2201.91))
    })
 })
}
function ratio(t){
 letters('if',1130,112,72,W,t,2266.74,2267.51)
 row(t,1385,112,87,[['jEps',2267.62,2268.46],['jMuch',2268.51,2269.19],['jSmall',2269.24,2270.14]],.21)
 letters('Prob of',1195,303,57,W,t,2270.40,2273.86)
 letters('accepted move',1195,391,57,W,t,2273.88,2278.07)
 mark('eq',1476,347,72,t,2278.17,2278.76)
 const x=1654
 mark('jSmall',x-17,277,88,t,2291.21,2292.16)
 mark('jGamma',x+25,243,59,t,2292.17,2293.02)
 along(x-74,347,x+73,347,E(t,2293.49,2294.32),W,4.39)
 mark('jEps',x-17,421,92,t,2307.12,2307.86)
 mark('jGamma',x+25,395,59,t,2307.85,2308.60)
 slant(x+25,282,52,t,2301.91,2302.72,C,win(t,2301.87,2306.58,1))
 if(t<2316.61)return
 // Split the quotient into copies of ℓ and ε. Move the two exponents
 // into a single superscript outside the new pair of parentheses.
 const y=665
 mark('eq',1476,y,73,t,2316.61,2317.36)
 mark('jLeft',x-72,y,93,t,2317.39,2317.98)
 const lift=E(t,2317.28,2318.86)
 if(lift>0){
   const dx=4*lift*(1-lift)*169
   mark('jSmall',x-17+17*lift+dx,mix(277,y-56,E(lift,.09,.99)),88,t,2317.31,2318.19,E(lift,.12,.29))
 }
 along(x-44,y,x+44,y,E(t,2318.67,2319.07),W,4.43)
 const down=E(t,2317.57,2318.71)
 if(down>.001)mark('jEps',x-17+17*down,mix(421,y+56,down),92,t,2317.55,2318.39,E(down,.09,.25))
 mark('jRight',x+73,y,93,t,2319.18,2319.69)
 for(let j=0;j<=1;j++){
   const u=E(t,2319.06+j*.23,2320.63)
   if(u>.001&&!(j&&u>=1)){
      mark('jGamma',mix(x+25,x+119,u)+4*u*(1-u)*(119-j*35),mix(j?395:243,y-101,u),59,t,2319.03+j*.22,2320.17,Math.min(1,u*5)*(j?1-u:1))
   }
 }
 slant(x,y-13,58,t,2321.85,2322.60,C,win(t,2321.83,2323.38,.41),3.76)
 slant(x,y+103,58,t,2323.58,2324.30,Y,win(t,2323.54,2325.22,.49),3.76)
 slant(x+125,y-57,52,t,2325.40,2326.17,C,win(t,2325.34,2331.47,.65))
 slant(x,y+137,194,t,2371.77,2373.62,Y,win(t,2371.68,2382.86,.85))
 slant(x+125,y-57,52,t,2374.84,2375.61,C,win(t,2374.73,2379.86,.65))
}
function board(t){
 if(t<2340)scope(1-E(t,2333.55,2337.67),()=>P.plate(t))
 if(t>2052.61&&t<2267.16)dimensions(t)
 if(t>2102.94&&t<2221.67)ruler(t)
 if(t>2149.92&&t<2266.63)lower(t)
 if(t>2266.65&&t<2427.12)scope(1-E(t,2421.02,2427.09),()=>ratio(t))
}
module.exports={board,data,axis,arrowAt,ratio,ll,LL}
