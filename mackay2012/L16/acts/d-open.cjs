// L16, 2115–2255. The student's interruption comes before any damage.
// Retain the five images and the state-space sketch from the previous shot.
const {c,W,C,T,Y,G,V,R,E,scope,win,pulse,mix,ramp,clamp,rgb,along,fly,ink,slant,mark,row,letters}=require('./ink.cjs')
const {mem,col,pixels,pt,dot,diff,silver}=require('./pixels.cjs')
const {hue,patterns,trials,name,image,sweep,paintImage}=require('./c-live.cjs')
const {clause}=require('./script.cjs')
const {equation}=require('./b-hebb.cjs')
const {state}=require('./c-state.cjs')
const {map}=require('./c-late.cjs')
function fixed(t){
 const q=E(t,2131.14,2135.87)
 const lift=E(t,2152.71,2156.53)
 const shrink=E(t,2160.88,2164.83)
 const drop=1-E(t,2188.33,2192.14)
 const daze=win(t,2121.94,2128.81,1.17)
 const old=1-E(t,2159.96,2164.67)
 scope(old,()=>{
  state(2115,1355,442,.874)
  // The lecturer has just recalled the double basin at J and anti-J.
  // No value is changed while he is still posing the next challenge.
  const x=1355+.874*(1042-960),y=442+.874*(378-445)
  const p=E(t,2158.42,2160.05)
  fly([[x-16,y+14],[x-69,y+65],[x+59,y+61],[x+16,y+15]],p,V,4.61,18)
 })
 const x0=441+147*shrink
 for(let i=0;i<5;i++){
   const j=i<3?i:i+3
   const hot=i===3?win(t,2153.49,2161.52,.59):0
   const dy=i<3?daze*12*Math.sin((t-2121.87)*2.4-.61*i):0
   const solo=E(t,2188.87,2192.43)*(1-E(t,2193.78,2197.16))
   const x=i<3?x0+(i-1)*(254+79*shrink):i===3?298+143*lift+118*shrink+401*solo:603+43*lift
   const y=i<3?235-54*shrink+dy:576+63*q-58*lift+26*shrink-187*solo
   const size=i<3?38-5*shrink:38+9*hot+3*q+19*solo
   const show=i===4?1-lift:1
   const alpha=show*(i===3?1-E(t,2209.64,2214.88):drop)
   if(alpha<.001)continue
   image(t,j,x,y,size,-1,0,{alpha})
   name(t,j,x,y+166-19*shrink+24*hot+52*solo,60,-1,0,alpha)
   if(i===3){
     const dx=x-122-53*solo
     const a=E(t,2148.89,2151.54)
     fly([[dx-24,y+21],[dx-108,y+77],[dx-117,y-116],[dx-20,y-67]],a,V,4.81,19,alpha)
   }
 }
 letters('false memories',447,463,50,W,t,2132.53,2134.82,1-E(t,2152.49,2155.29))
 const p=win(t,2138.79,2143.05,.8)
 slant(448,502,321,t,2139.81,2141.34,V,p)
 if(t<2160.92)return
 // Replay the actual three-bit corruption of C (1510.6), independently
 // of the question about arbitrary inputs. No random example is generated.
 const tr=trials[8]
 scope(drop,()=>{
  const alpha=E(t,2164.84,2167.27)
  const px=1154,tx=1588,y=182
  const k=E(t,2167.13,2168.78)
  along(1013,y,1045,y,E(t,2166.28,2167.27),G,4.13,1,14)
  const paint=(i,h,b)=>tr.f.includes(i)?rgb(h,R,k):h
  pixels(mem[2],px,y,33,G,{alpha,target:tr.initial,blend:i=>E(t,2167.05+tr.f.indexOf(i)*.33,2167.83+tr.f.indexOf(i)*.33),
     focus:paint,visit:(i,u,v,b,h)=>{if(!b&&tr.f.includes(i))dot(u,v,33,h,1.43*k)}})
  const z=E(t,2169.18,2170.05)
  along(1276,y,1455,y,z,W,4.53,1,21)
  scope(z,()=>sweep(t,tr,tx,y,33,2169.67,2171.43))
  name(t,2,tx,329,60,2171.44,2172.48)
  letters('random inputs',1058,585,54,W,t,2176.83,2179.13)
  along(1262,585,1416,585,E(t,2179.18,2180.28),W,4.52,1,21)
  letters('correct memory',1623,585,52,G,t,2180.43,2183.37)
  // MacKay explicitly says the second arrow was never part of the rule.
  along(1305,632,1374,539,E(t,2183.55,2184.96),R,6.05)
 })
}
function fantasies(t){
 const ex=E(t,2214.13,2217.52)
 const late=E(t,2217.67,2220.5)
 const finish=1-E(t,2227.58,2229.86)
 const x=618,xx=1309
 scope(finish,()=>{
  const rename=1-E(t,2213.93,2216.24)
  letters('fantasies',x,221,72,V,t,2194.29,2197.15,rename)
  letters('reality',xx,221,72,C,t,2200.12,2201.62,rename)
  const u=E(t,2198.39,2201.42)
  scope(rename,()=>{
   c.setLineDash([13,9])
   along(x+188,221,xx-147,221,u,W,3.82,1,19)
  })
  const p=win(t,2206.94,2213.84,1.12)
  slant(x,277,276,t,2208.34,2210.96,V,p,5)
  for(let i=0;i<3;i++){
   const active=E(t,2200.41+i*.61,2202.36+i*.61)*+(t<2227.58)
   image(t,i,xx+212*(i-1)-691*ex,607-130*ex,32+4*ex,-1,0,{alpha:active})
  }
  letters('reality',x,237,69,C,t,2214.96,2217.61)
  letters('dreaming phase',xx,237,64,V,t,2217.69,2220.16)
  // Only the phrase the lecturer uses is carried across this diagram.
  // No numerical statistics, target distribution or new sample is posited.
  fly([[765,238],[894,141],[946,155],[1032,233]],late,W,4.42,18)
  letters('statistics',xx,478,66,V,t,2220.6,2222.78,1)
  const dr=E(t,2222.97,2225.06)
  const up=E(t,2223.69,2225.71)
  letters('statistics',x,727,66,C,t,2223.64,2225.75)
  fly([[xx-31,553],[1251,714],[1027,737],[x+188,729]],dr,W,4.74,21)
  slant(x,787,282,t,2225.07,2226.35,T,up,4.93)
 })
}
function learn(t){
 const temp=E(t,2236.19,2238.35)
 const gone=1-E(t,2250.69,2252.33)
 const x=473,y=447
 const q=E(t,2251.79,2254.8)
 scope(E(t,2234.6,2235.74),()=>equation(962,x,662-452*q,.829))
 scope(gone,()=>{
  for(let i=0;i<3;i++){
   const a=[2233.41,2233.94,2234.33][i],b=[2235.49,2235.72,2235.97][i]
   const call=win(t,a,a+.56,.158),sound=win(t,b,b+.305,.13)
   const X=x+268*(i-1)
   const tr=E(t,2229.31+i*.08,2232.93+i*.08)
   image(t,i,mix(618+(i-1)*212,X,tr),mix(477,245,tr),36+3*tr+3*call,-1,0,
      {focus:(k,h,b)=>rgb(h,W,.537*sound+.392*call)})
   name(t,i,X,406,58,2232.17+i*.34,2233.05+i*.36)
   slant(X,454,127,t,a,a+.33,col[i],1-E(t,2235.86,2236.94))
  }

  state(2115,1369,419,.846,temp)
  letters('false memories',1361,834,51,W,t,2238.55,2240.54,1-E(t,2241.94,2243.35))
  letters('spurious states',1361,834,51,V,t,2242.46,2244.5,1-E(t,2245.74,2246.66))
  letters('false memories',1361,834,51,W,t,2246.24,2248.49)
 })
}
function draw(t){
 if(t<2214.88)fixed(t)
 if(t>2194.27&&t<2230.31)fantasies(t)
 if(t>=2227.58)learn(t)
}
module.exports={draw}
