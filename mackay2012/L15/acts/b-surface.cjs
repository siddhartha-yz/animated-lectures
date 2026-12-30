'use strict'
// The surfaces, level sets and normal use the SAME function on [0,10]².
// p.32 and p.36 are not interchangeable. Projected weights below are
// clocked to the 25fps classroom program, then interpolated for 60fps.
const {c,E,mix,win,scope,arc,curve,box,rule,stroke,arrow,ring,line,disk,at,math,load,row,layout,paint,local,underline,clamp,G,Y,O,C,L,R,B,W}=require('./ink.cjs')
const {unit}=require('./b-circuits.cjs')
const {fy,graphA}=require('./b-weight.cjs')
const periwinkle='#C695FF',scarlet='#FF5053',ice='#8AFFE1'
const B0=[-15,2,1]
const raw=[
 [1476.36,-14],[1477.4,-15],[1478.4,-16],[1479.44,-15],[1480.44,-14],[1481.48,-15],[1482.48,-16],
 [1490.96,-15],[1491.96,-15,2,1.2],[1492.96,-15],[1494,-15,2,.8],[1495,-15],[1496,-15,2,1.2],[1497.04,-15],[1498.04,-15,2,.8],
 [1516.32,-15],[1517.32,-15,1.5],[1518.32,-15],[1519.36,-15,2.5],[1520.36,-15],[1521.4,-15,1.5],[1522.4,-15],[1523.44,-15,2.5],[1527.71,-15],
 [1614.04,-14],[1615.04,-15],[1616.04,-16],[1617,-15],[1618,-14],[1619,-15],[1620.04,-16],[1621,-15],
 [1626.8,-15,2,1.5],[1627.8,-15],[1628.8,-15,2,.5],[1629.8,-15],[1630.76,-15,2,1.5],[1631.76,-15],[1632.76,-15,2,.5],[1633.76,-15],
 [1639.52,-15,1.5],[1640.48,-15],[1641.52,-15,2.5],[1642.52,-15],[1643.52,-15,1.5],[1644.52,-15],[1645.52,-15,2.5],[1646.52,-15],
 // No movement during the question, the study interval or the student's answer.
 // He holds his hands close together for “it just becomes steeper”.
 [1701.96,-30,4,2,1.24],[1706.16,-15,2,1,1.41],[1707.16,-30,4,2],[1708.16,-15],[1709.16,-7.5,1,.5],[1710.2,-15],[1711.2,-30,4,2],[1712.2,-15]
]
function weights(t){
 let prev=B0
 for(const [at,a,b=2,d=1,dur=.664] of raw){
  if(t<at-dur*.5)break
  const now=[a,b,d]
  if(t<=at+dur*.5){
   const u=E(t,at-dur*.5,at+dur*.5)
   return now.map((v,i)=>mix(prev[i],v,u))
  }
  prev=now
 }
 return prev
}
const sigmoid=a=>1/(1+Math.exp(-a))
function act(w,i,j){return w[0]+w[1]*i+w[2]*j}
// A clipping interval in x2, increasing from the lower edge.
function contour(w,a){
 const [b,p,q]=w
 if(!(p>0&&q>0))throw Error('This projection assumes two positive input weights')
 const l=Math.max(0,(a-b-10*p)/q)
 const h=Math.min(10,(a-b)/q)
 if(h<=l+1e-12)return null
 return [[(a-b-q*l)/p,l],[(a-b-q*h)/p,h]]
}
async function init(){
 const d={
  'bs.value':[math`y(x_1,x_2;\underline{w})`,C],'bs.input':[math`(1)`,O],
  'bs.half':['0.5',scarlet],'bs.red':['0',scarlet],
  'bs.z0':'0','bs.z1':'1','bs.z2':'2','bs.z4':'4','bs.z6':'6','bs.z8':'8','bs.z10':'10',
  'bs.z0.25':'0.25','bs.z0.5':'0.5','bs.z0.75':'0.75',
  'bs.dx':['2',C],'bs.dy':['1',C],
  'bs.log':[math`\frac1{1+e^{-a}}`,C],
  'bs.comma':',','bs.colon':':'
 }
 for(let i=0;i<=9;i++)d['bs.n'+i]=[String(i),Y]
 d['bs.n.']=['.',Y];d['bs.n-']=['-',Y]
 await load(d)
}
function decimals(t,w,i,x,y,s,a,b){
 const value=w[i].toFixed(1)
 const src=[...value].map((v,j)=>['bs.n'+v,mix(a,b,j/value.length),mix(a,b,(j+1.6)/(value.length+.6))])
 row(t,x,y,s,src,.012)
}
function title(t,w=B0,opt={}){
 const {x=960,y=57,s=59,alpha=1,prose=1}=opt
 if(alpha<.001)return
 const hot=win(t,1407.19,1413.42,.7)
 const order=[1457.75,1458.71,1459.12]
 const active=[win(t,1475.17,1487.36,.8)+win(t,1611.73,1618.59,.8),
  win(t,1508.08,1520.92,.8)+win(t,1634.23,1641.88,.8),win(t,1492.97,1506.59,.73)+win(t,1622.68,1631.88,.8)]
 // Geometry of the changing values is reserved at fixed width, keeping
 // the other two weights stationary even when the bias loses a digit.
 scope(alpha,()=>{
   const x0=x+164*prose
   at('bs.value',x0-646,y,s,t,1398.86,1402.45,prose)
   const q=row(t,x0-238,y,s,[
    ['bw.l',1402.39,1402.9],['bw.w0',1402.88,1403.27,.03],
    ['bs.comma',1403.26,1403.44,.007],['bw.w1',1403.43,1403.94,.16],
    ['bs.comma',1403.92,1404.12,.007],['bw.w2',1404.08,1404.66,.16],['bw.r',1404.64,1404.82,.012]
   ])
   const eq=x0-8
   at('bw.eq',eq,y,s,t,1404.76,1405.24)
   at('bw.l',x0+67,y,s,t,1405.18,1405.51)
   at('bs.comma',x0+253,y,s,t,1405.79,1405.93)
   at('bs.comma',x0+366,y,s,t,1406.24,1406.44)
   at('bw.r',x0+484,y,s,t,1406.83,1407.13)
   for(let i=0;i<3;i++){
     const xp=x0+[165,311,426][i]
     const a=[1405.3,1405.91,1406.38][i]
     decimals(t,w,i,xp,y,s,a,a+(i===0?.64:.42))
     if(t<1415)underline(t,q[1+i*2].x,y+47,77,1408.27+.37*i,1409.21+.37*i,O,3.84,hot)
     else{
      const p=win(t,order[i]-.13,order[i]+.86,.27)
      const h=active[i]||p||(i===0?0:win(t,1593.31+.57*(i-1),1598.05,.624))||win(t,1652.33,1658.13,.721)||win(t,1682.85,1686,.671)
      if(h>.001){
       underline(t,q[1+i*2].x,y+44,77,1455.26,1456.09,O,3.8,h)
       underline(t,xp,y+44,i?89:161,1455.26,1456.09,Y,3.8,h)
      }
     }
   }
 })
}
function camera(x=960,y=477,unit=1,m=0,stretch=1){
 const rad=Math.PI/180
 const az=30*rad*(1-m),el=(22.5+67.5*m)*rad
 const sa=Math.sin(az),ca=Math.cos(az),se=Math.sin(el),ce=Math.cos(el)
 const width=mix(794,667,m)
 const tall=358*unit
 // Fit the same box during the continuous rotation into a plan view.
 const fit=Math.min(1,(671-358*ce)/(width*se*(sa+ca)))
 const S=width*fit*unit/10
 return function atPoint(i,j,z=0){
  const X=i-5,H=j-5
  return [x+S*stretch*(X*ca-H*sa),y-S*se*(X*sa+H*ca)-tall*ce*(z-.5)]
 }
}
function direction(t,v,X,Y,a,b,col){
 const d=E(t,a,b)
 if(d<=.001)return
 rule(t,X,Y,...v,a,b,col,4.77,1,13.78)
}
function coordinates(t,project,unit=1,m=0,opt={}){
 const {start=1390.42,end=1398.37}=opt
 const p=project
 const z=E(m,.17,.93)
 const h=1-E(m,.18,.58)
 const a=start,b=end,span=b-a
 const axis=E(t,a,a+span*.47)
 if(axis<.001)return
 const origin=p(0,0)
 for(let k=0;k<2;k++){
  const end= k===0?p(10,0):p(0,10)
  const rear=p(10,10)
  rule(t,...origin,...end,a+.22*k,a+span*.28+.3*k,W,2.76)
  rule(t,...end,...rear,a+span*.24,a+span*.52,W,2.49)
  if(h>.001)rule(t,...end,...(k===0?p(10,0,1):p(0,10,1)),a+span*.23,a+span*.48,W,2.59,h)
  for(let i=0;i<6;i++){
   const v=2*i
   const [x,y]=k===0?p(v,0):p(0,v)
   const dx=unit*(k===0?mix(15,0,m):mix(-18,-36,m))
   const dy=unit*(k===0?mix(31,35,m):mix(27,0,m))
   const start=a+span*(.15+.046*i)
   const e=start+span*.139
   if(i>0&&i<5)rule(t,x,y,x-dx*.294,y-dy*.294,start,e,W,2.4)
   if(i>0||k===0)at('bs.z'+v,x+dx*(i===5?1.28:1),y+dy,35,t,start,e)
  }
 }
 const zaxis=[0,10]
 if(h>.001){
  rule(t,...p(10,10),...p(10,10,1),a+span*.36,a+span*.67,W,2.48,h)
  for(let i=1;i<=4;i++){
    const [x,y]=p(...zaxis,i/4)
    const dx=i%2?59:i===4?32:48
    const e=a+span*(.334+.056*i)
    rule(t,x,y,x+11,y,e,e+.55,W,2.23,h)
    at('bs.z'+(i/4),x-dx,y,35,t,e,e+.92,h)
  }
 }
 const xy1=p(mix(7.2,9.13,z),0),xy2=p(0,mix(6.7,9.13,z))
 at('bn.x1',xy1[0]+unit*mix(42,12,z),xy1[1]+unit*mix(74,72,z),52,t,a+span*.42,a+span*.61)
 at('bn.x2',xy2[0]-unit*mix(68,91,z),xy2[1]+unit*mix(49,0,z),52,t,a+span*.52,a+span*.74)
}
function paintBand(p,w,rng,k,progress){
 const a=clamp((progress-k/37)*9)
 if(a<=0)return
 const [s,t]=rng
 const pts=[]
 function add(v){if(v&&v.every(n=>n>=0&&n<=10))pts.push(v)}
 for(const l of [s,t]){
  const q=contour(w,l)
  if(q)pts.push(...q)
 }
 for(const v of [[0,0],[0,10],[10,0],[10,10]]){
  const b=act(w,...v)
  if(b>=s-1e-8&&b<=t+1e-8)add(v)
 }
 if(pts.length<3)return
 const cx=pts.reduce((v,q)=>v+q[0],0)/pts.length
 const cy=pts.reduce((v,q)=>v+q[1],0)/pts.length
 pts.sort((q,r)=>Math.atan2(q[1]-cy,q[0]-cx)-Math.atan2(r[1]-cy,r[0]-cx))
 const tone=sigmoid((s+t)/2)
 const col=rgb(tone<.5?'#0B2755':'#0C5775',tone<.5?'#0C5775':'#127466',tone<.5?tone*2:2*tone-1)
 c.beginPath()
 for(const [i,v] of pts.entries()){
  const q=p(...v,sigmoid(act(w,...v)))
  if(i===0)c.moveTo(...q);else c.lineTo(...q)
 }
 c.closePath()
 scope(a,()=>{c.fillStyle=col;c.fill();stroke(col,1.17)})
}
function rgb(a,b,h){
 const f=[1,3,5].map(j=>Math.round(mix(parseInt(a.slice(j,j+2),16),parseInt(b.slice(j,j+2),16),h)))
 return 'rgb('+f.join(',')+')'
}
const intervals=[-120,-9,-6,-4.5,...Array.from({length:25},(_,k)=>-4+k/3),4.5,6,9,120]
function mesh(t,p,w,opt={}){
 const {progress=1,fill=1,alpha=1,unit=1}=opt
 if(progress<=.001||alpha<=.001)return
 if(fill>0)scope(fill,()=>{
  for(let i=0;i+1<intervals.length;i++)paintBand(p,w,[intervals[i],intervals[i+1]],i,progress)
 })
 const n=68
 for(let k=0;k<2;k++)for(let h=0;h<=10;h++){
  const d=clamp((progress-.038*h-.183*k)/.437)
  if(d<=.001)continue
  const pt=u=>{
   const x=k===0?u:h,y=k===0?h:u
   return p(x,y,sigmoid(act(w,x,y)))
  }
  c.beginPath();c.moveTo(...pt(0))
  for(let i=1;i<=n;i++)c.lineTo(...pt(i*10*d/n))
  const col=k===0?'#65E2F0':'#8BF6CC'
  stroke(col,(h===0||h===10?3.47:2.62)*Math.max(.77,unit),alpha)
 }
}
function levels(t,p,w,opt={}){
 const {progress=1,extra=1,alpha=1,unit=1}=opt
 const show=win(t,1553.42,1555.94,.421),both=win(t,1555.99,1560.15,.69)
 for(const [i,a] of [0,-1,1,-2,2,-3,3].entries()){
   const points=contour(w,a)
   if(!points)continue
   const [x1,x2]=points.map(v=>p(...v,sigmoid(a)))
   const col=[scarlet,periwinkle,periwinkle,'#48BCFF','#FFD25A','#4091FF','#FFAA52'][i]
   const size=i===0?5.95+show*3.2+win(t,1691.16,1703.42,.91)*2.25:i<3?4.55+both*3.46:3.79
   const start=.026*i
   const u=E(progress,start,start+.829)
   const h=i>=3?extra:1
   if(h<.001||u<=.001)continue
   const x=x1[0]+u*(x2[0]-x1[0]),y=x1[1]+u*(x2[1]-x1[1])
   line(...x1,x,y,col,size*unit,alpha*h)
 }
}
function normal(t,p,w,opt={}){
 const {u=1,col=W,unit=1}=opt
 if(u<.001)return
 const [b,f,g]=w,d=-b/(f+g)
 const tail=p(d-f,d-g),head=p(d+f,d+g),center=p(d,d)
 const tip=[mix(tail[0],head[0],u),mix(tail[1],head[1],u)]
 // The whole arrow runs from c-w to c+w. The two components of
 // the upper half are exactly w₁, w₂ in input-axis units.
 arrow(...tail,...tip,col,4.62*unit,1,14.86*unit)
 return {d,tail,head,center,f,g}
}
module.exports={init,B0,weights,act,sigmoid,contour,title,camera,coordinates,mesh,levels,normal,scarlet,periwinkle}
