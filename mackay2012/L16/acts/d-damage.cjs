// p.40 contains two different scales. 13% is the speaker's rough column,
// 0.15 the console argument; both remain where they actually appeared.
const {c,W,C,T,Y,G,V,R,B,E,scope,win,pulse,mix,ramp,clamp,rgb,along,fly,ink,slant,mark,row,letters,
  load,M,local,disk,ring,box}=require('./ink.cjs')
const {mem,col,pixels,pt,dot,diff,silver}=require('./pixels.cjs')
const {runs,keys,fraction,result,compare,describe}=require('./d-live.cjs')
const {image,name,tick,cross}=require('./c-live.cjs')
const {table}=require('./c-table.cjs')
const {clause}=require('./script.cjs')
const {panel}=require('./d-matrix.cjs')
const record=[
 [2296.72,2298.36,2299.79,2301.69],
 [2325.09,2325.64,2326.48,2327.82],
 [2331.37,2332.01,2333.36,2334.69],
 [2367.31,2368.38,2369.86,2372.48],
 [2395.53,2396.04,2396.74,2398.29],
 [2401.53,2402.2,2403.1,2404.24],
 [2455.31,2455.92,2456.44,2458.16],
 [2469.94,2470.42,2470.98,2472.47],
 [2482.18,2482.81,2483.4,2484.53]]
const entries=[
 [366,[2319.47,2320.07,2320.81],[2318.51,2329.73,2336.51],[0,0,0]],
 [548,[2386.53,2387.02,2387.49],[2389.34,2399.46,2405.74],[1,0,0]],
 [772,[2446.11,2446.58,2447.04],[2465.17,2475.52,2486.81],[2,-1,1]]
]
function board(t){
 if(t<2291.27)return
 const h=E(t,2293.11,2294.76)
 scope(h,()=>{
   c.save();c.translate(149,0);c.scale(.58,.666)
   table(1807.39)
   c.restore()
   along(263.26,252.4,263.26,863,h,W,2.97)
   const pen='M 658 21 C 641 12 580 13 578 25 L 576 625 Q 612 628 662 626 L 665 42 Q 667 24 658 21'
   // The pointing gesture at 2305 precedes the outline by several seconds.
   const p=win(t,2305.89,2311.24,.81)
   const x=mix(342,622,E(t,2306.41,2309.44))
   scope(p,()=>along(x,268,x,303,1,Y,4.35,1,14))
   ink(pen,Y,3.07,ramp(t,2310.33,2312.41))
   for(let d=1;d<=3;d++){
    const [y,lab,marks,wiggle]=entries[d-1]
    if(d===1&&t>=2294.8)fraction(t,124,y,36,d,-1,0)
    if(d===2)fraction(t,124,y,36,d,2360.93,2363.86)
    if(d===3)fraction(t,124,y,36,d,2442.51,2445.82)
    for(let j=0;j<3;j++){
     const v=y+(j-1)*53
     name(t,j,218,v,41,lab[j],lab[j]+.47)
     result(t,wiggle[j]>0?608:621,v,.765,marks[j],wiggle[j]>=0,Math.max(wiggle[j],0))
    }
   }
   // This single tick was conjectured on the board and never simulated.
   result(t,451,366,.817,2339.1,true,0,silver)
   const light=win(t,2344.13,2348.97,.73)
   scope(light,()=>{
    along(676,310,1025,310,E(t,2344.14,2346.3),silver,3.94,1,16)
   })
   edge(t)
 })
}
function edge(t){
 // Qualitative boundary with the later alternative branch kept visible.
 const head='M 991 87 q -5 10 0 16 q 4 6 -1 11 l -2 35 q 3 31 -1 67 Q 981 240 959 270 '+
      'Q 915 317 887 387 Q 874 421 828 426 Q 795 428 748 482 Q 681 549 647 596 L 613 635'
 const old='M 613 635 Q 569 678 501 717 C 416 761 354 757 269 781'
 const neo='M 609 639 Q 551 690 460 689 Q 342 687 267 671'
 const a=win(t,2432.89,2436.27,1.04)
 ink(head,G,4.45+1.96*a,E(t,2416.63,2424.71))
 ink(old,G,4.45+1.96*a,E(t,2424.62,2428.96),1-.52*E(t,2496.41,2498.35))
 ink(neo,G,4.75,E(t,2496.63,2498.1))
 const focus=win(t,2452.09,2455.4,.77)
 if(focus>.01)along(697,693,697,769,E(t,2452.16,2454.49),silver,3.72,focus,16)
}
function flash(t,i,j){
 if(i===3&&j===4)return win(t,2376.37,2382.2,.96)+win(t,2391.83,2395.61,1.13)
 if(i===6&&(j===7||j===12))return win(t,2459.49+(j===12?.67:0),2466.11,.57)
 if(i===8&&j===1)return win(t,2484.36,2488.17,.79)
 return 0
}
const place=[1344,1561,1788]
function test(t,g){
 const k=g*3,alpha=win(t,...[[2294.31,2348.97],[2366.32,2413.87],[2445.61,2492.1]][g],1.17)
 if(!alpha)return
 scope(alpha,()=>{
  const label=record[k]
  const [a,b]=g===0?[2303.36,2305.82]:[label[1],label[2]+.4]
  describe(t,1542,69,43,runs[k],a,b)
  for(let j=0;j<3;j++){
   const i=k+j,q=runs[i],r=record[i],y=245+244*j
   const show=g===2?[2446.58,2450.23,2451.07][j]:g===0&&j===0?2295.54:r[0]-.1
   const s=32.25
   compare(t,q,r,place,y,s,{clean:ramp(t,show,show+(g===2?.96:.75)),light:m=>flash(t,i,m)})
  }
  const first=win(t,2312.31,2318.51,1.04)
  if(!g&&first){
   fly([[1842,133],[1779,49],[1720,91],[1739,135]],E(t,2312.53,2315.61),C,4.45,17,first)
  }
 })
}
function draw(t){
 if(t>=2294.8){
   letters('corrupt',122,153,38,T)
   letters('weights',122,202,38,T)
 }
 board(t)
 for(let i=0;i<3;i++)test(t,i)
 const cameo=win(t,2349,2355.84,.89)
 scope(cameo,()=>{
   for(let i=0;i<2;i++){
     const x=1411+259*i,y=467
     const a=i===0?2350.19:2352.12
     image(t,6+i,x,y,39,a,a+.94)
     name(t,6+i,x,y+165,55,a+.41,a+1.08)
     mark('lcQm',x,y-187,55,t,a+.81,a+1.6)
   }
 })
 const size=.586
 panel(t,3,2,2355.72,2358.12,2360.95,2366.86,1546,408,size)
 panel(t,3,3,2436.52,2438.71,2439.08,2446.41,1546,408,size)
 // Let the plot occupy most of the frame while the old and new boundaries
 // are compared. This transform is also used when he turns back to add M.
}
function frame(t){
 const big=win(t,2413.85,2436.53,1.85)+win(t,2492.07,2521.81,1.87)
 const active=1-E(t,2521.29,2526.28)
 scope(active,()=>local(307*big,0,1,()=>draw(t)))
}
module.exports={frame}
