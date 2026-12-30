'use strict'
// Lecture 2 slides 19–21 and MacKay's replacement recording after the fault.
// Initial illustrated 2 v 2, then TWO separate polls (guaranteed bound and first strategy).
const S=require('./b-pen.cjs')
const {W,E,mix,arc,label,say,scope,mark,row,win,smooth,local,trace,ink,line,swipe,hand,brace,G,Y,A,T,R,L,B}=S
const {scale,ball,pans,end}=require('./b-scale.cjs')
const {entropy}=require('./b-entropy.cjs')
async function init(){await S.init()}
const clock=[1321.62,1325.46,1327.31,1329.47,1331.04,1332.83,1334.81,1339.19,1341.38,1347.52,1353.54]
const votes={7:[2,1337.48,1338.29],5:[3,1343.34,1344.05],4:[1,1348.04,1348.92],3:[3,1354.53,1355.62]}
function poll(t){
 const a=E(t,1299.19,1302.8)
 const hide=E(t,1366.82,1371.89)
 scope(a*(1-hide),()=>{
  label('My method needs',430,84,59,W)
  label('at most',249,172,59,Y)
  label('weighings',607,172,59,W)
  swipe(249,212,193,Y,smooth(t,1303.92,1304.65))
  swipe(411,194,74,W,1)
  label('People',614,274,48,Y,E(t,1337.2,1338.41))
  const y=i=>270+56*i
  let k=0
  for(let i=1;i<clock.length;i++)k+=E(t,clock[i]-.36,clock[i]+.21)
  // Only the numbers down to 5 were on the board before the class raised hands.
  for(let i=0;i<11;i++){
   const n=13-i, yy=y(i),a=n===4?1347.34:n===3?1353.47:1299.64
   const highlight=E(t,1319.17,1321.61)*(1-E(t,1353.35,1354.5))*Math.max(0,1-Math.abs(k-i))
   mark('n'+n,401,yy,49+8*highlight,t,a,a+(n>4?.87:.65))
   if(votes[n]){
    const [v,u,b]=votes[n]
    mark('v'+v,614,yy,51,t,u,b)
   }
  }
  const show=win(t,1309.65,1318.71,.47),live=win(t,1320.19,1356.28,.44)*(1-win(t,1344.19,1347.85,.32)-win(t,1349.99,1353.88,.32))
  const yy=y(show?6:k)
  if(show||live)trace(242,yy,340,yy,Y,1,4,18,show+live)
 })
}
function premise(t){
 const q=E(t,1297.71,1302.04),x=960+373*q
 const pick=E(t,1272.73,1276.24),expand=E(t,1280.93,1282.39)
 const move=E(t,1249.06,1252.74)-pick+expand
 const u=E(t,1242.64,1245.41)
 const y=347+126*q-45*(pick-expand),s=.84-.18*q
 const angle=.135*(E(t,1252.59,1254.31)-E(t,1271.94,1273.77)+E(t,1282.32,1284.13)-E(t,1298.06,1299.66))
 const alpha=1-E(t,1272.08,1274.62)+E(t,1281.02,1282.62)
 scope(alpha*u,()=>scale(x,y,s,angle))
 const ends=pans(x,y,s,angle)
 for(let i=0;i<12;i++){
   const d=i<6?-1:1,j=d<0?i:11-i
   const restore=E(t,1273.31,1276.29)-E(t,1280.14,1282.95)
   const a=[x+d*mix(786-98*j,665-119*j,restore),mix(531,382,restore)]
   const r=mix(43,45*s,move)
   const tray=ends[d<0?0:1]
   const dx=d*s*(j===0?57:-57)
   const target=j<2?[tray[0]+dx,tray[1]-r-3*s]:[x+d*(696-101*(j-2))*s,y+s*(230+302*angle)]
   const [px,py]=arc(a,target,move,j<2?-103:0)
   // Bring the pair around the outside of the pan, not up through it.
   if(j<2){
    const f=E(move,0,.37),g=E(move,.21,.70),h=E(move,.64,1)
    const ox=x+d*(804-95*j)
    const xx=mix(mix(a[0],ox,f),target[0],h)
    const yy=mix(a[1],target[1],g)-(57+45*j)*Math.sin(Math.PI*h)
    const vv=E(t,1242.41+(d<0?j:5-j)*.22,1243.37+(d<0?j:5-j)*.22)
    if(vv)ball(xx,yy,r*vv)
    continue
   }
   const size=E(t,1242.41+(d<0?j:5-j)*.22,1243.37+(d<0?j:5-j)*.22)
   if(size)ball(px,py,r*size)
 }
 // The original “Study problem” cut occupies only a few seconds. Leave this actual problem in place.
 const k=E(t,1275.08,1276.54)-E(t,1280.1,1281.17)
 scope(1-E(t,1297.84,1300.88),()=>{
  scope(k,()=>{
   brace(960,297,1419,-43,T)
   mark('n12',960,180,91,t,1275.08,1276.48)
  })
  const join=win(t,1277.69,1281.88,.79)
  say('Which ball?',590,676-102*k,70,W,t,1245.54,1247.22)
  say('Heavier or lighter?',1258,676-102*k,70,Y,t,1247.35,1249.22)
  swipe(1258,735-102*k,529,Y,smooth(t,1278.78,1279.86),join)
  say('As few weighings as possible',960,800,66,T,t,1250.12,1255.92)
  swipe(960,860,833,T,smooth(t,1281.61,1284.21),win(t,1281.57,1286.69,.41))
 })
}
const strat=[
 [6,1376.66,1378.53,1381.22,1],
 [5,1384.35,1385.92,1387.17,0],
 [4,1389.86,1391.6,1393.12,20],
 [3,1396.29,1397.83,1399.45,1],
 [2,1401.01,1402.14,1408.47,0],
 [1,1404.02,1406.33,1408.83,0]
]
function table(t){
 const rise=E(t,1371.33,1374.83)
 const close=E(t,1441.69,1444.97)
 scope(rise*(1-close),()=>{
  label('First weighing',223,138,47,W)
  label('On table',503,138,47,T)
  label('People',727,138,47,Y)
  for(const [i,[n,p,q,b,v]] of strat.entries()){
   const y=244+i*105
   const hi=win(t,p-.28,(strat[i+1]||[0,1410])[1]+.08,.48)+(i===0?E(t,1440.35,1442.95):0)
   const d=E(t,p-.15,p+.63)
   label('v',234,y,53,W,d)
   mark('n'+n,156,y,68,t,p-.14,p+.42)
   mark('n'+n,312,y,68,t,p+.26,p+.88)
   mark('n'+(12-2*n),507,y,65,t,q,q+.78)
   mark('v'+v,727,y,65,t,b,b+.83)
   if(hi)trace(74,y,112,y,A,1,4,14,hi)
  }
 })
}
// Given n balls per side, give each ball its own address from inside out.
// The outer ball can leave without crossing the others. At six, IDs match b-scale.end.
function state(i,n,x,y,s,theta){
 const side=i<6?-1:1,j=i<6?5-i:i-6
 const tray=pans(x,y,s,theta)[side<0?0:1]
 const r=n===6?28:n===5?33:n===4?40:45
 const u=n===6?61:n===5?71:n===4?86:n===3?103:114
 if(j<n)return [tray[0]+side*u*s*(j-(n-1)/2),tray[1]-(r+3)*s,r*s]
 const gap=n>=2?101:85
 return [x+side*(696-gap*(j-n))*s,y+230*s,(n===1?37:45)*s]
}
function strategy(t){
 const top=E(t,1408.66,1412.45),last=E(t,1443.5,1446.75)
 const s=.66-.14*top+.48*last,x=1333-373*last,y=473-201*top+176*last
 scale(x,y,s,0)
 // Six possible choices. During the question about Shannon the last configuration is still on the board.
 const rise=(a,start,d)=>Array.from({length:6-a},(_,j)=>[a+j,a+j+1,start+j*d,start+(j+1)*d])
 const steps=[...rise(2,1374.2,1.02),[6,5,1384.21,1386.57],[5,4,1389.38,1392.36],[4,3,1395.92,1398.69],[3,2,1400.83,1403.49],[2,1,1404.03,1407.21],...rise(1,1439.84,.95)]
 let [a,b,u,v]=steps.filter(m=>m[2]<=t).at(-1)||steps[0]
 const main=E(t,u,v)
 for(let i=0;i<12;i++){
   const d=i<6?-1:1,j=i<6?5-i:i-6
   let w=main
   const leave=j>=Math.min(a,b)&&j<Math.max(a,b)
   const [xa,ya,ra]=state(i,a,x,y,s,0),[xb,yb,rb]=state(i,b,x,y,s,0)
   let xx=mix(xa,xb,w),yy=mix(ya,yb,w)
   if(leave){
    const path=a>b?main:1-main
    const tray=a>b?[xa,ya]:[xb,yb],table=a>b?[xb,yb]:[xa,ya]
    const outer=x+d*767*s
    const f=E(path,0,.36),g=E(path,.3,.76),h=E(path,.71,1)
    xx=mix(mix(tray[0],outer,f),table[0],h)
    yy=mix(tray[1],table[1],g)-s*(78+13*(5-j))*Math.sin(Math.PI*f)
   }
   ball(xx,yy,mix(ra,rb,w))
 }
}

// Same top-to-bottom order as the board and c's sign convention, laid out here from left to right.
function first(t){
 const alpha=1-E(t,1439.29,1442.58)
 scope(alpha,()=>{
   const y=538,x=1333
   for(let j=0;j<3;j++){
    const xx=x+(j-1)*325,p=smooth(t,1412.18+.48*j,1413.59+.48*j)
    const col=[A,Y,'#FD8BAF'][j],d=(j-1)*23
    if(p){
     trace(x+(j-1)*93,430,xx,479,col,p,3.7,14)
     local(xx,y,1.15,()=>{
       const z=smooth(t,1413.52+.42*j,1414.65+.42*j)
       const trays='M-98 '+(d-24)+' q2 13 8 13 h46 q7 0 8 -13 M36 '+(-d-24)+' q2 13 8 13 h46 q7 0 8 -13'
       ink(trays,W,4,z)
       ink('M-67 '+(d-11)+' v20 L67 '+(9-d)+' v-20',col,5,z)
     })
    }
   }
   scope(E(t,1418.41,1422.49),()=>{
    brace(x,610,850,41,B)
    entropy(t,1258,756,59)
   })
   swipe(986,822,136,B,smooth(t,1427.95,1429.86),win(t,1427.68,1433.81,.33))
 })
}
function draw(t){
 if(t<1303)premise(t)
 if(t>=1299.16&&t<1372)poll(t)
 if(t>=1303&&t<1446.75)strategy(t)
 if(t>1371.31&&t<1445)table(t)
 if(t>1412.12&&t<1442.64)first(t)
 if(t>=1446.75)end()
}
module.exports={init,draw,premise,poll,table,strategy,end}
