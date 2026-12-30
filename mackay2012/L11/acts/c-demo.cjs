const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S

const {plane,four,point,cols,runs,state,cv,unit}=require('./c-screen.cjs')
const {pair}=require('./c-tail.cjs')
const {gaussian,spherical}=require('./c-read.cjs')
const left={align:'left'}
async function init(){
 await load({cd9:['9',R],cOne:'1',cUp:[math`\uparrow`,C],cDown:[math`\downarrow`,C],
  cTwo:[math`2`,C], cGiven:[math`\bigm|`,W], cLK:[math`P`,G]})
}
const right=1397
function kcard(t,x,y,j,a,b,size=76){
 row(t,x,y,size,[['bK',a,a+(b-a)*.38],['beq',a+(b-a)*.36,a+(b-a)*.63],[j,a+(b-a)*.62,b]],.22)
}
function beta(t,x,y,s=1){
 local(x,y,s,()=>{
  at('cbeta',-95,0,84)
  at('beq',-11,0,84)
  at('cOne',92,-58,69,t,2105.18,2105.99)
  rule(t,39,0,149,0,2105.88,2106.65,W,4.1)
  at('csig2',93,56,67,t,2106.53,2108.73)
 })
}
function meaning(t){
 const x=1441-44*E(t,2065.69,2068.97)
 const y=425+74*E(t,2065.69,2068.97)+124*E(t,2081.83,2086.35)
 const q=E(t,2101.97,2104.49)
 const ex=layout(x,y,84,'cbeta beq cask',.26)
 const pos=E(t,2111.76,2116.17)
 const up=E(t,2120,2122.64)
 const size=mix(1,.79,up)
 const guide=mix(right,1561,up)
 const base=mix(mix(y,524,pos),113,up)
 if(q<1){
   paint(t,[{...ex[0],x:mix(ex[0].x,x-95,q)},{...ex[1],x:mix(ex[1].x,x-11,q)},{...ex[2],u:1-q}])
 }else beta(t,guide,base,size)
 kcard(t,mix(right,1136,up),mix(173+79*pos,113,up),'bn4',2066.79,2071.58,mix(76,68,up))
 scope(1-E(t,2109.42,2113.38),()=>{
  const down=E(t,2090.77,2093.11)
  const a=layout(right,375,74,[['bd',2083.25,2085.23],['beq',2086.1,2087.19],['cnum',2087.1,2090.14]],.25)
  for(const [i,p] of a.entries()){
   const y=p.y-(i===1?0:down*69)
   paint(t,[{...p,y,x:p.x+[-47,2,25][i]*down}])
   if(i!==1){
    const w=(i===0?110:p.w+28)
    const x=p.x+(i===0?-47:25)
    rule(t,x-w/2,p.y,x+w/2,p.y,2091.9+i*.47,2092.64+i*.64,W,3.9)
    at('csig2',x,p.y+66,68,t,2092.59+i*.59,2093.76+i*1.02)
   }
  }
 })
}
// Keep the synchrony of the keystrokes. Do not flicker between states as
// the slide show speeds up; the data itself carries the faster updates.
function cycle(t){
 const a=win(t,2121.34,2129.86,1.02)+win(t,2146.42,2172.22,1.62)
 scope(a,()=>{
  const u=t<2131?E(t,2124.69,2125.01)*(1-E(t,2125.99,2126.27)):0
  const v=t>=2146?runs.manual.findLastIndex(r=>t>=r[0]):0
  const step=t<2146?u:(v<=0?0:v%2?0:1)
  let q=step
  if(t>=2146&&v>0)q=mix(1-step,step,E(t,runs.manual[v][0],runs.manual[v][0]+.37))
  const fade=1-E(t,2162.12,2164.96)
  letters('Assign',1139,438,81,G,t,2123.61,2124.3)
  letters('Update',1612,438,81,C,t,2124.22,2124.91)
  ink('M 1167 346 C 1230 239 1541 239 1592 339',W,3.9,E(t,2124.39,2125.18))
  rule(t,1570,324,1592,339,2125,2125.18,W,4.3,1,20)
  ink('M 1592 546 C 1541 639 1230 639 1167 546',W,3.9,E(t,2125.12,2126.05))
  rule(t,1188,561,1167,546,2125.89,2126.11,W,4.3,1,20)
  underline(t,1140,503,224,2126.18,2126.83,Y,4.7,(1-q)*fade)
  underline(t,1610,503,278,2147.76,2148.37,Y,4.7,q*fade)
 })
}
function basins(t,k,f){
 const a=win(t,2170.42,2194.13,1.4)+win(t,2199.62,2206.44,1.03)
 if(!a||f.m.length!==4)return
 scope(a,()=>{
   const then=k==='manual'?2172.17:2199.61
   const u=E(t,then+1.8,then+3.51)
   const order=[0,1,2,3].sort((i,j)=>f.m[i][0]-f.m[j][0])
   const hit=win(t,2176.34,2184.67,1.34)
   for(const [n,i] of order.entries()){
     const col=cols[i]
     const x=1093+n*191
     const v=E(t,then+n*.21,then+.85+n*.21)
     ring(x,308,23,col,5,1,v)
     if(n%2)continue
     const d=x+95
     for(const j of [0,1]){
       const s=x+191*j
       ink('M '+s+' 352 Q '+s+' 467 '+d+' 512',cols[order[n+j]],4.5,u)
       ring(d,553,36,cols[order[n+j]],6.1,u,u*.5,Math.PI*(.5+j))
     }
     disk(d,553,6.7,W,u)
   }
   at('cask',1380,709,91,t,2181.73,2183.3,win(t,2181.55,2192.41,1.4))
   underline(t,1561,211,221,2189.8,2191.39,Y,4,win(t,2189.31,2193.91,1.21))
 })
}
function menus(t){
 function op(str,y,a,b,col=T,size=55){letters(str,1394,y,size,col,t,a,b,1,{maxWidth:837})}
 scope(win(t,2218.58,2235.74,1.37),()=>{
  op('K means clustering',216,2218.76,2220.21,W,66)
  op('[6]   engage/disengage variance varying demo',371,2220.28,2223.35,Y)
  op('[1]   select data points',493,2223.81,2225.19,C,50)
  op('error:  print:  no format specified',665,2226.19,2227.49,R,50)
  op('octave:1>',780,2228.21,2229.42,W,46)
 })
 scope(win(t,2291.72,2305.43,1.01),()=>{
  op('K means clustering',244,2291.71,2293.32,W,64)
  op('[6]   engage/disengage variance varying demo',416,2295.84,2298.12,Y)
  op('[2]   view data points',537,2301.67,2302.89,C,52)
  op('[3]   run K means',647,2303.03,2303.96,G,52)
 })
 scope(win(t,2309.26,2324.72,1.48),()=>{
  op('octave',245,2310.9,2312.36,W,69)
  op('[6]   engage/disengage variance varying demo',390,2314.53,2317.23,Y)
  op('variance updating has been disabled',539,2317.67,2318.96,C,48)
  op('initiating changing variance sequence',631,2318.92,2320.21,G,48)
 })
}
function wrong(t){
 // The lecturer reverses ‘large beta’, then immediately corrects himself.
 // Do not actually change the variance of the projected rings during this.
 const u=E(t,2257.92,2260.54)
 const alpha=win(t,2241.45,2285.64,1.54)
 scope(alpha,()=>{
   const x=1395,y=451
   at('cbeta',x-32,y+96,78,t,2242.71,2244.32)
   at('csig',x-32,y-85,78,t,2260.19,2261.04)
   const h=1-E(t,2257.69,2259.16)
   scope(h,()=>{
    at('cUp',x+43,y+96,72,t,2245.66,2246.98,1-E(t,2248.86,2249.58))
    at('cDown',x+43,y+96,72,t,2249.48,2250.72,1-E(t,2253.94,2254.97))
    at('cUp',x+43,y+96,72,t,2254.91,2256.33)
    at('cask',x+161,y+96,76,t,2256.68,2257.96)
   })
   const z=E(t,2266.38,2268)
   at('cUp',x+43,y-85,72,t,2260.65,2261.79,1-z)
   at('cDown',x+43,y+96,72,t,2262.26,2263.48,1-z)
   at('cDown',x+43,y-85,72,t,2266.85,2268.41)
   at('cUp',x+43,y+96,72,t,2268.1,2269.72)
   letters('Assign',1181,739,65,G,t,2277.09,2279.86)
   at('cto',1388,740,60,t,2278.91,2280.16)
   letters('Update',1597,739,65,C,t,2279.93,2281.77)
 })
 at('cask',1389,421,106,t,2285.92,2287.56,win(t,2285.42,2293.22,1.38))
}


// A separate radius is a magnifying view of the *same* shared sigma.
// Deliberately leave this off when the executable is fitting variances.
function radius(t,f){
 if(!f.sigma.length)return
 const r=unit*f.sigma[0],x=1395,y=519
 const e=E(t,2326.65,2329.38)
 const u=E(t,2404.42,2409.67)
 const q=mix(1,.85,u)
 scope(win(t,2325.57,2413.73,2.84),()=>frame(x,mix(y,465,u),q,()=>{
   ring(x,y,r,T,5.4,1,e)
   disk(x,y,6.3,W,e)
   rule(t,x,y,x+r,y,2329.14,2331.82,Y,4)
   rule(t,x+r,y-12,x+r,y+12,2331.43,2332.42,Y,3.7)
   at('csig',x+r+52,y,68,t,2335.97,2337.46)
 },x,y))
}
function value(t){
 const z=E(t,2217.91,2219.48),r=E(t,2206.71,2207.38)
 scope((1-z)+win(t,2234.77,2292.51,1.61)+win(t,2303.41,2309.82,1.05)+E(t,2322.18,2325.39),()=>{
   if(t<2221){
    const p=layout(1136,113,68,'bK beq bn4',.22)
    paint(t,[...p.slice(0,2),{...p[2],u:1-r}])
    at('cd9',p[2].x,p[2].y,68,t,2207.21,2208.28)
    underline(t,p[2].x,178,62,2213.16,2213.86,R,4.1,win(t,2212.69,2218.51,.87))
   }else kcard(t,1136,113,'bn4',2237.79,2239.48,68)
   beta(t,1561,113,.79)
 })
}
function second(t){
 const k=t<2194.64?'manual':t<2207.28?'again':t<2239.4?'nine':t<2304.96?'wrong':t<2323.92?'retry':t<2379.64?'first':'second'
 const change={manual:[2192.98,2194.63],again:[2205.87,2207.27],nine:[2225.57,2228.09],wrong:[2292.64,2295.52],retry:[2308.55,2310.59],first:[2374.76,2378.91],second:[2424.33,2429.86]}
 const f=plane(t,k,1-E(t,...change[k]))
 if(t<=2122.64)meaning(t);else value(t)
 if(t>2121.25&&t<2172.31){cycle(t);four(t)}
 if(t>2170&&t<2206.6)basins(t,k,f)
 if(t>2218&&t<2325){menus(t);wrong(t)}
 if(t>2325&&t<2415.42)radius(t,f)
 if(t>=2405.97){
  letters('spherical',1271,279,57,T,t,2408.52,2410.04)
  letters('Gaussians',1540,279,57,W,t,2409.39,2411.22)
  const y=mix(610,467,E(t,2412.21,2415.67))
  letters('all same',1340,y,68,W,t,2411.01,2412.27)
  at('csig',1520,y,78,t,2411.81,2412.71)
  at('cpri',1389,652,66,t,2414.97,2418.54)
  underline(t,1391,726,430,2419.06,2421.86,G,4.1,win(t,2418.66,2425.71,1.4))
 }
}
// Recover the blackboard argument rather than changing the lecturer's
// pronunciation to match it. The hypothesis sigma stays fixed inside max.
function marginal(t){
 const u=E(t,2479.63,2485.98)
 const first=layout(952,527,80,[['cpost',2476.25,2477.39],['bl',2477.31,2477.88],['cks',2477.87,2478.71],['bc',2478.59,2479.02],['cms',2478.96,2480.18],['ccond',2478,2479.67],['cdat',2478.75,2480.75],['br',2479.74,2481.13]],.105)
 const next=layout(952,527,80,[['cpost'],['bl'],['cdat'],['ccond'],['cms'],['bc'],['csig',2488,2491.14],['br']],.115)
 const w=E(t,2481.23,2485.75)
 const leave=E(t,2496.48,2500.55)
 scope(1-E(t,2501.56,2504.5),()=>frame(960+458*leave,440,1-.38*leave,()=>{
  const a=E(t,2469.44,2474.51)
  const m=E(t,2474.5,2477.45)
  const y=mix(655,184,a)
  const b=E(t,2485.04,2488.34)
  row(t,960-225*a,y,125-44*a,[['csig',2460.02,2462.44],['cask',2465.19,2467.84]],.27)
  at('cto',943,y,79,t,2470.41,2472.14)
  at('cms',1141,y,81,t,2472.94,2475.48)
  letters('MAP',960,330,64,Y,t,2475.77,2477.3,1-w)
  letters('maximum marginal likelihood',960,330,69,G,t,2484.95,2488.46)
  // Move the two halves past each other on opposite sides of the bar.
  for(const [i,j] of [0,1,null,null,4,3,2,7].entries()){
    if(j==null){paint(t,[{...first[i],u:1-E(t,2481.67,2483.39)}]);continue}
    const p=slide(first[i],next[j],w)
    if(i===6)p.y+=Math.sin(w*Math.PI)*166
    if(i===5)p.u=1-win(t,2481.05,2485.94,1.19)
    paint(t,[p])
  }
  paint(t,[{...next[5],u:w},next[6]])
  under(t,next[4],2488.51,2491.03,R,.94,1-E(t,2494.69,2496.17))
  under(t,next[6],2492.14,2493.34,Y,.96,1-E(t,2496.65,2497.86))
 }))
}
function lozenge(t){
 plane(t,'lozenge')
 kcard(t,1394,218,'bn2',2517.11,2521.46,79)
 const x=1391,y=539
 const v=E(t,2540.47,2543.85)
 const r=148,z=E(t,2532.98,2535.88)
 scope(1-E(t,2532.22,2535.74),()=>{
  hand('soft',1165,495,1.09,t,2517.52,2519.29,C)
  at('bK',1362,495,93,t,2519.25,2520.1)
  letters('means',1564,495,91,W,t,2519.79,2521.03)
 })
 if(z){
   const rx=r*(1-v*.52),ry=r*(1+v*.48)
   c.beginPath();c.ellipse(x,y,rx,ry,0,-Math.PI*.5,Math.PI*(2*z-.5));stroke(G,5)
   disk(x,y,6.5,W,z)
   rule(t,x,y,x+rx,y,2535.44,2537.41,Y,4.1,1,14.6)
   rule(t,x,y,x,y-ry,2537.86,2540.28,C,4.1,1,14.6)
 }
}
function draw(t){
 const f=E(t,2425.68,2430.6)
 const h=E(t,2456.44,2461.17)
 if(t<2430.6)scope(1-f,()=>second(t))
 if(t>=2425.68&&t<2472.7)scope(f*(1-E(t,2467.86,2470.98)),()=>frame(960,mix(440,262,h),mix(.87,1,f)*(1-.43*h),()=>pair(t,true)))
 if(t>2457&&t<2504.6)marginal(t)
 // When the board moves off camera we see the result of the previous run
 // before the new data set is selected.
 if(t>2496.99&&t<2515.62){
  const a=win(t,2498.57,2514.13,2.12)
  scope(a,()=>frame(mix(489,500,E(t,2509.75,2514.29)),418,1,()=>plane(2400.98,'second'),500,418))
 }
 if(t>2512.36)lozenge(t)
}
module.exports={init,draw,lozenge}
