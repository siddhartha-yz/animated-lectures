const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
const A=require('./d-wells.cjs'),D=require('./d-pitch.cjs'),last=require('./c.cjs')
async function init(){await last.init();await A.init();await D.init()}
function comparison(t){
 const m=E(t,2161.04,2166.23),n=E(t,2196.84,2201.3)
 const b=A.beta(t)
 const x=mix(1430,1320,m)-553*n,y=mix(421,373,m)+16*n,size=560-125*m-125*n
 const left=mix(608,280,n)
 const close=E(t,2150.42,2153.07)
 if(close<1){
  const f=(x,y)=>[1430+560*(x-.5),421-560*(y-.5)]
  scope(1-close,()=>{
   A.levels(2,f,1.3)
   A.minima(2,f,t,1)
   line(1150,701,1710,701,C,3.4)
   line(1150,701,1150,141,V,3.4)
   line(1710,701,1710,141,B,3.4)
   line(1150,141,1710,141,B,3.4)
   dot('dAxis1',1430,761,62);dot('dAxis2',1083,421,62)
  })
 }
 D.square(t,x,y,size,2,false)
 if(t<2166.77)A.displays(t,2,{angle:.68,left:1-E(t,2160.22,2165.45),right:0})
 const levels=E(t,2172.13,2174.32)*(1-E(t,2185.99,2190.17))
 D.square(t,left,y,435-125*n,b,true,{levels,spot:1})
 if(t>2171.71&&t<2184.91)scope(win(t,2171.71,2184.91,1.71),()=>{
  A.value(t,left-92,y+308,b,53,0)
  A.minima(b,(x,q)=>[left+(x-.5)*435,y+(.5-q)*435],t,1)
 })
 D.pitch(t,1394,431,.92,{showStar:false})
}
function bifurcate(t){
 const b=A.beta(t),turn=E(t,2244.83,2249.65)
 const v=E(t,2290.65,2292.48)
 // The old right-hand surface settles into a plan view beside the fork.
 const x=mix(1430,465,turn),y=mix(421,399,turn)
 const f=(u,q)=>[x+(u-.5)*560,y+(.5-q)*560]
 scope(1,()=>{
  for(let [u,v] of [[0,1],[1,0]]){
   line(...f(0,0),...f(u,v),u?C:V,3.3)
   line(...f(1,1),...f(u,v),B,3.3)
  }
  A.levels(b,f,1.31);A.minima(b,f,t,1)
  dot('dAxis1',x,y+337,56)
  dot('dAxis2',x-338,y,56)
  if(t>2246.75)scope(E(t,2246.75,2248.11),()=>A.value(t,x-88,y+418,b,57,0))
 })
 if(t>=2247.35)scope(E(t,2247.35,2249.16),()=>{
  const r=D.pitch(t,1382,443,1.012,{b:v?b:null,reveal:v,em:win(t,2277.53,2282.44,1.37)})
  for(let i=0;i<2;i++){
    const h=win(t,2286.7+i*.87,2290.86,.61),s=i?1:-1
    const q=A.best(2)
    ring(r.X(2),r.Yq(.5-s*(q-.5)),26,Y,4.85,h)
  }
 })
}
function draw(t){
 if(t<2085.56)scope(1-E(t,2084.16,2085.28),()=>last.draw(2083.11))
 if(t<2149.77)scope(E(t,2084.33,2085.24),()=>{
  A.displays(t,A.beta(t),{open:E(t,2125.73,2132.46),angle:.52+.16*E(t,2098.17,2118.39)})
 })
 if(t>=2149.77&&t<2213.19)scope(1-E(t,2212.34,2213.33),()=>comparison(t))
 if(t>2212.52&&t<2247.06)scope(E(t,2212.52,2213.45),()=>{
  A.displays(t,A.beta(t),{open:1,angle:.68-.16*E(t,2224.45,2229.21),right:t<2244.83?1:0,left:1-E(t,2244.87,2247.02)})
 })
 if(t>=2244.83)scope(1-E(t,2319.55,2320.52),()=>bifurcate(t))
}
module.exports={init,draw}
