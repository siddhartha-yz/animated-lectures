// The second set of weights is read from a file in the lecture.
// Reproduce the printed integer values and the recorded states separately.
const {c,W,C,T,Y,G,V,R,B,K,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,box,disk,along,fly,
       curve,ring,line,local,letters,ink,hand,slant,M,beam,stroke,layout,paint,move,pulse}=require('./ink.cjs')
const {mem,col,pixels,pt,dot,diff,silver}=require('./pixels.cjs')
const {measured,sweep,inputs,x2,y}=require('./e-recall.cjs')
const {opposite}=require('./c-live.cjs')
const {w,keys,describe}=require('./d-live.cjs')
const {key,sig}=require('./d-matrix.cjs')
const {trained}=require('./e-projection.cjs')
const {equation}=require('./b-hebb.cjs')
const {clause}=require('./script.cjs')
const stable=[
 [3219.93,3222.12],[3222.29,3223.38],[3223.62,3224.84],
 [3224.98,3226.15],[3226.34,3227.37],[3227.44,3228.24]
]
const noise=[
 [3263.57,3264.08,3265.27,3267.86],[3272.82,3273.01,3273.42,3274.28],
 [3274.44,3274.73,3275.14,3276.02],[3276.17,3276.44,3276.91,3277.71],
 [3277.89,3278.15,3278.71,3280.41],[3280.81,3281.07,3281.43,3282.42],
]
const again=[3287.1,3288.35,3288.72,3289.08,3289.82,3290.49]
const yOf=y
const xp=1114, xm=1446, xq=1774, ss=20.21
function pan(t){return E(t,3293.98,3297.11)}
function left(t){
 const enter=E(t,3203.44,3205.98)
 const exit=1-E(t,3245.84,3247.79)+E(t,3264.71,3266.29)
 const alpha=enter*exit
 const point=E(t,3259.87,3262.53)
 const zoom=E(t,3291.84,3293.87)
 if(alpha<=0)return
 const approx=win(t,3228.73,3230.83,.8)+win(t,3236.58,3239.33,.82)
 const scan=win(t,3215.01,3218.71,.631)
 scope(alpha*(1-zoom),()=>local(538,434-73*point,.971-.182*point,()=>{
   const q=E(t,3205.01,3207.5)
   for(let h of [-1,1])ink('M '+(h*443)+' -398 h '+(h*22)+' v 796 h '+(-h*22),W,4.02,q)
   c.translate(-960,-445)
   const offset=24*ramp(t,3215.51,3218.46)
   for(let i=0;i<25;i++)for(let j=0;j<25;j++){
    const delay=(i*.67+j*.33)/24
    const a=3205.53+delay*4.87,b=a+1.01
    if(t<a)continue
    const x=960+(j-12)*36.45,y=445+(i-12)*30.71
    if(i===j){disk(x,y,3.53*E(t,a,b),silver);continue}
    const val=trained[i][j],was=w(i,j,6)
    const light=scan*clamp(1.59-Math.abs(i-offset))
    const change=val!==was?approx:0
    if(light>.01)box(x-18.3,y-14.82,36.8,29.74,Y,.214*light)
    const a1=1-.622*approx*(val===was)
    mark(key(val),x,y,24.2+1.55*Math.max(change,light),t,a,b,a1)
   }
 }))
 if(t>3260)describe(t,538,791,54,measured[12],3264.31,3266.87,1-zoom)
}
function clean(t){
 const slide=1-E(t,3245.74,3247.97)
 if(t<3204.09)inputs(t)
 else if(t<3297.11)for(let j=0;j<6;j++){
    const hi=win(t,3211.97+j*.476,3212.86+j*.476,.411)
    const label=win(t,3214.93,3218.75,.584),off=(t-3215.51)/2.95*24
    const blink=i=>label*clamp(1.618-Math.abs(i-off))
    const focus=(i,h)=>rgb(h,W,blink(i))
    const visit=(i,x,y,full,h)=>{if(!full&&blink(i)>.001)dot(x,y,ss,h,1+1.25*blink(i))}
    const quiet=j===0?1:1-E(t,3292.63,3294.09)
    const x=mix(xp,485,pan(t)),v=mix(y(j),438,pan(t))
    pixels(mem[j],x,v,ss+1.97*hi+28.5*pan(t),col[j],{focus,visit,alpha:quiet})
 }
 if(t>=3211&&t<3263.51)scope(slide,()=>{
  for(let j=0;j<6;j++){
    const [a,b]=stable[j],v=y(j)
    if(t<=a)continue
    const k=E(t,a,a+.26*(b-a))
    const h=win(t,3238.57+j*.352,3239.49+j*.352,.402)
    along(xp+83,v,xq-87,v,E(t,a,a+.51*(b-a)),rgb(silver,G,h),3.74+1.6*h,1,16)
    scope(k,()=>sweep(t,measured[6+j],xq,v,ss,a+(b-a)*.21,b))
  }
 })
}
function hear(t){
 if(t<3246.44||t>3264.73)return
 const alpha=1-E(t,3263.36,3264.71)
 scope(alpha,()=>{
   letters('Hebb rule',529,141,64,Y,t,3247.89,3249.84)
   const q=923.11+37.44*E(t,3248.73,3252.98)
   equation(q,531,373,.976)
   const a=E(t,3253.37,3255.86)
   const measure=1-E(t,3262.66,3263.55)
   for(let i=0;i<2;i++)mark(i?'hbOut1':'hbOut0',1394+236*i,36,43,t,3251.31+.55*i,3252.45+.55*i,measure)
   for(let j=0;j<6;j++){
    const a=3252.49+j*.44
    const p=E(t,a,a+.93)
    const v=yOf(j)
    along(1197,v,1294,v,p,silver,3.65,measure,14)
    const q=mem[j][0]===mem[j][1]
    const active=q?win(t,3257.33,3261.84,.872):win(t,3261.67,3263.68,.654)
    for(let i=0;i<2;i++){
      const key=mem[j][i]==='1'?'eePlus':'eeMinus'
      mark(key,1394+236*i,v,53+3.88*active,t,a+.46+i*.213,a+1.21+i*.219,measure)
    }
    along(1452,v,1571,v,active,q?G:R,4.92,measure)
   }
   const pos=[243,813],y=683
   const corr=win(t,3257.18,3261.88,.931),neg=E(t,3261.62,3263.47)
   const h=corr*.459
   const u=rgb(C,V,neg)
   const pulse=E(t,3260.74,3261.68)*(1-E(t,3262.25,3263.6))
   fly([[pos[0]+77,y-30],[381,y-67],[682,y-67],[pos[1]-77,y-30]],
      E(t,3255.28,3256.99),rgb(W,Y,corr),4.51+7*pulse,19+7*pulse)
   for(let i=0;i<2;i++){
      const g=i===0?C:u
      const fill=.117+h+.364*(i===0?E(t,3259.88,3260.71):pulse)
      disk(pos[i],y,67,g,fill*a)
      ring(pos[i],y,69,g,4.74,a,a)
      mark(i?'hbJ':'hbX',pos[i],811,57,t,3254.79+i*.36,3255.84+i*.36)
   }
   mark(sig(1),529,728,58,t,3261.13,3261.91,1-E(t,3261.97,3262.45))
   mark(sig(-1),529,728,58,t,3262.39,3263.11)
 })
}
function recorded(t,q,clock,alpha){
 const [a,h,k,b]=clock
 if(t<a||alpha<.001)return
 const j=q.j,v=y(j)
 const u=E(t,a,h),flip=E(t,h,k)
 const shade=i=>q.f.includes(i)?flip:0
 const start=E(t,k,mix(k,b,.217))
 scope(alpha,()=>{
   const focus=(i,col)=>rgb(col,R,shade(i))
   pixels(q.src,xm,v,ss,col[j],{p:u,target:q.initial,blend:flip,focus,
     visit:(i,x,y,f,z)=>{if(!f&&shade(i)>.001)dot(x,y,ss,z,1+.657*shade(i))}})
   along(xp+86,v,xm-86,v,u,silver,3.55,1,16)
   along(xm+85,v,xq-87,v,E(t,k,mix(k,b,.35)),W,3.64,1,16)
   scope(start,()=>sweep(t,q,xq,v,ss,k,b))
   if(j===3&&q.anti===5)mark('eeBar',1601,v-39,40,t,3277.36,3277.87)
 })
}
function tests(t){
 if(t<3263.51)return
 for(let j=0;j<6;j++){
   const l=again[j],end=E(t,l-.166,l+.081)
   const off=1-E(t,3292.63,3294.09)
   recorded(t,measured[12+j],noise[j],(1-end)*off)
   if(end>.001){
    const width=j===0?1.24:j===1||j===2?.653:.72
    recorded(t,measured[18+j],[l,l+.16*width,l+.38*width,l+width],end*off)
   }
 }
}
function draw(t){
 if(t<3203.34||t>=3297.11)return
 left(t)
 if(t>=3204.09)clean(t)
 hear(t)
 tests(t)
}
module.exports={draw,pan}
