// pp.2,82. Put the alternating three-way / four-way branches in a disk.
// Construct each edge in the local chart at its parent and transport both
// branches and contours. A new branch starts exactly at the edge of its parent.
const {c,local,scope,E,mix,clamp,stroke,ramp,rgb,ink,letters,mark,load,W,G,Y,B,T,R,C,V,slant}=require('./ink.cjs')
const {cos,sin,atan2,PI}=Math,tau=2*PI
const {Path2D}=require('@napi-rs/canvas')
const polar=(a,r)=>[r*cos(a),r*sin(a)]
function add([x,y],[u,v]){
 const d=1+x*u+y*v,f=x*v-y*u,k=d*d+f*f
 return [((x+u)*d+(y+v)*f)/k,((y+v)*d-(x+u)*f)/k]
}
const angle=(pt,z)=>{const [x,y]=add([-pt[0],-pt[1]],z);return atan2(y,x)}
const scale=384,δ=.588
const radius=i=>i%2?.147:.226
const seq=[]
const point=([x,y])=>' '+(x*scale).toFixed(3)+' '+(y*scale).toFixed(3)
function sprout(o,depth,theta,jitter,src){
 const r=radius(depth),s=r*(1-o[0]**2-o[1]**2)*scale
 if(s<1.87||depth>8)return
 const square=depth%2===1,K=square?4:3
 const path=Array.from({length:square?41:53},(_,j)=>{
   if(!square)return add(o,polar(theta+j*tau/52,r))
   const k=j%40,u=k/10|0,a=theta+tau*u/4
   const [x,y]=polar(a,r),[h,v]=polar(a+PI/2,((k%10)/5-1)*r)
   return add(o,[x+h,y+v])
 })
 const arrival=.23+jitter+depth
 const con=[]
 if(src){
  const incoming=angle(src,o)
  const x=radius(depth-1),y=(δ-r)/(1-δ*r)
  for(let j=0;j<=12;j++)con.push(add(src,polar(incoming,mix(x,y,j/12))))
 }
 const code=q=>{const d='M'+q.map(point).join(' L');return {d,path:new Path2D(d)}}
 seq.push({body:code(path),con:src?code(con):null,d:depth,arrival,
   width:Math.min(5.1,1.9+Math.sqrt(s)*.37,s*.91),
   col:[G,G,C,C,B,V,R,'#FE789D','#FE789D'][depth]})
 for(let i=src?1:0;i<K;i++){
   const z=add(o,polar(theta+i*tau/K,δ))
   sprout(z,depth+1,angle(z,o),jitter+.176*i,o)
 }
}
sprout([.238,-.175],0,2.958,0,null)
function trace(q,col,w,p){
 if(p<1)return ink(q.d,col,w,p)
 c.lineWidth=w;c.strokeStyle=col;c.stroke(q.path)
}
function disc(u,x,y,r,turn=0,a=1){
 scope(a,()=>local(x,y,r/scale,()=>{
  c.rotate(turn)
  for(let {body,con,d,arrival,width:w,col} of seq){
   if(u<=arrival-.59)continue
   const p=ramp(u,arrival-.59,arrival+.035)
   if(con&&p>0)trace(con,col,w*.88,p)
   const q=ramp(u,arrival,arrival+(d?.74:1.17))
   if(q>0)trace(body,col,w,q)
  }
 }))
}
async function init(){await load({first:['16',Y]})}
function draw(t){
 const intro=1-E(t,12.77,14.72),arc=E(t,41.65,49.3)
 const p=E(t,51.18,53.36),m=E(t,55.44,60.42),f=E(t,79,82.45)
 const growth=t<7.21?.29+(t-1)*.711:4.71+5.78*E(t,7.21,23.98)
 disc(growth,mix(468,440,1-intro),428,355+16*arc,(arc-.5)*.19,1-E(t,56.25,60.1))
 const l={align:'left'}
 letters('David MacKay',947,230,66,C,t,1.01,3.6,intro,l)
 letters('Lecture',947,338,59,W,t,2.33,4.19,intro,l)
 mark('first',1194,336,64,t,3.67,4.8,intro)
 letters('Neural Networks, part II',943,mix(486,222,E(t,14.16,17.72)),79,G,t,4.01,7.86,1-E(t,53.72,56.4),l)
 slant(1351,548,800,t,8.3,10.44,Y,1-E(t,12.77,14.46),4.2)
 letters('Content-addressable memories',mix(940,819,m),mix(357,212,m)-12*f,62,rgb(W,R,p*(1-m)),t,17.46,21.99,1-f,l)
 letters('State-of-the-art',940,505,62,rgb(Y,R,p),t,33.59,35.96,1-m,l)
 letters('error-correcting codes',940,590,66,rgb(Y,R,p),t,35.17,38.62,1-m,l)
 const q=1-E(t,50.07,51.73)
 letters('Noisy-channel coding',944,753,52,C,t,44.63,47.4,q,l)
 slant(1184,801,480,t,47.41,49.6,C,q,3.36)
}
module.exports={init,disc,draw}
