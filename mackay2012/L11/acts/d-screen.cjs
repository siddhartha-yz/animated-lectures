const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S

const {scale,point,cols,unit,cv}=require('./c-screen.cjs')
const {data}=require('./b-data.cjs')
const runs=require('./d-data.cjs')
const lerp2=(m,n,z)=>m.map(([x,y],i)=>[mix(x,n[i][0],z),mix(y,n[i][1],z)])
function state(t,j){
 const run=runs[j],{frames:f}=run
 let h=f.findLastIndex(p=>p[0]<=t)
 if(h<0)return {j,idx:-1,series:run.data,born:0,m:[],sd:[],z:[],old:[],smooth:0,out:0}
 const [a,m,s,z]=f[h]
 const [,prev,w,old]=f[Math.max(0,h-1)]
 const dur=h+1<f.length?Math.min(.16,.94*(f[h+1][0]-a)):.15
 const v=smooth(t,a,a+dur)
 const broken=j===8&&h===f.length-1
 return {j,idx:h,series:run.data,born:E(t,f[0][0],f[0][0]+(j===20?.16:.295)),m:lerp2(prev,m,v),sd:lerp2(w,s,v),z,old,smooth:v,out:broken?E(t,2811.56,2811.68):0}
}
function marker(k,x,y,q,r){
 if(k===4)ring(x,y,r,cols[4],3.3,1,q)
 else if(k===6)disk(x,y,r*q,cols[6])
 else point(k,x,y,q,r)
}
function plot(F,opt={}){
 const {m,sd,z,old,born,out,smooth:v,series}=F
 const gr=data[series],r=series===2?7.6:8.5
 const visible=opt.seen??1
 const u=opt.widen||0
 const left=136-218.4*u
 if(!opt.noAxes){
   scale(1113.71)
   if(u){
    line(left,777,136,777,W,3.8)
    scope(E(u,.664,.85),()=>{line(-9.6,777,-9.6,788,W,2.7);at('dneg',-9.6,821,36)})
   }
 }
 const inside=(x,y)=>x>=left&&x<=864&&y>=49&&y<=777
 scope(visible*born*(1-out),()=>{
  c.beginPath();c.rect(left+1,49,863-left,726);c.clip()
  for(let i=0;i<m.length;i++){
   const [x,y]=cv(m[i]),[a,b]=sd[i].map(a=>a*unit),col=cols[i]
   if(a<.1||b<.1)continue
   c.beginPath();c.ellipse(x,y,a,b,0,0,2*Math.PI*born);stroke(col,3.9)
   if(a>17)line(x+15,y,x+15+(a-15)*born,y,col,2.7,born)
  }
 })
 for(const [i,p] of gr.entries()){
  const [x,y]=cv(p);if(!inside(x,y))continue
  const q=opt.intro==null?1:E(opt.intro,i*.011,i*.011+.6)
  const f=old[i]===z[i]?1:v
  const alpha=x<136?E(u,(136-x)/218.4,Math.min(1,(136-x)/218.4+.14)):1
  const vis=visible*born
  if(vis<1)scope((1-vis)*alpha,()=>marker(undefined,x,y,q,r))
  if(f<1)scope((1-f)*vis*alpha,()=>marker(old[i],x,y,q,r))
  scope(f*vis*alpha,()=>marker(z[i],x,y,q,r))
 }
 scope(visible*born,()=>{
  for(const [i,p] of m.entries()){
   const [x,y]=cv(p)
   if(!inside(x,y))continue
   const r=sd[i][0]>.39?16.38:12.8
   ring(x,y,r,cols[i],4.2,1,born);disk(x,y,8.9,'#000000');ring(x,y,6.3,W,3.3,1,born)
  }
 })
}
function locate(t){return Math.max(0,runs.findLastIndex(f=>f.frames[0][0]<=t))}
function scene(t,opts={}){
 const j=opts.run??locate(t),F=state(t,j)
 plot(F,opts)
 return F
}
module.exports={scene,plot,locate,runs,state,marker,cv,cols}
