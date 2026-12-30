'use strict'
const S=require('./chalk.cjs')
const {Path2D}=require('@napi-rs/canvas')
const {c,E,mix,rule,stroke,scope,curve,tip,ring,win,ink,line,letters,W,C}=S
const clamp=p=>Math.max(0,Math.min(1,p))
const ramp=(t,a,b)=>clamp((t-a)/(b-a))
function local(x,y,s,f,angle=0){
 if(s<.0001)return
 c.save();c.translate(x,y);c.scale(s,s);if(angle)c.rotate(angle)
 f()
 c.restore()
}
function pan(q,f,g,side=0){
 c.save();c.beginPath();c.rect(48,0,1824,884);c.clip()
 const x=side*1840,y=side?0:891
 if(q<1){c.save();c.translate(-x*q,-y*q);f();c.restore()}
 if(q>0){c.save();c.translate(x*(1-q),y*(1-q));g();c.restore()}
 c.restore()
}
function enter(t,a,b,f,g,side=0){
 if(t<=a)return f(t)
 if(t>=b)return g(t)
 pan(E(t,a,b),()=>f(t),()=>g(t),side)
}
function arrowPath(t,path,a,b,col=W,width=4,head=14,alpha=1){
 const p=E(t,a,b)
 curve(path,col,width,alpha,p)
 tip(path,col,head,alpha*E(p,.01,.25),p)
}
function rect(t,x,y,w,h,a,b,col=W,sz=3.5,alpha=1){
 const p=E(t,a,b)
 if(p<.001||alpha<.001)return
 const a1=p*(w+h)
 c.beginPath()
 for(let i=0;i<=1;i++){
  const s=1-2*i
  const X=x+i*w,Y=y+i*h
  c.moveTo(X,Y)
  c.lineTo(X+s*Math.min(a1,w),Y)
  if(a1>w)c.lineTo(X+s*w,Y+s*(a1-w))
 }
 stroke(col,sz,alpha)
}
// Draw an outline before laying flat pigment into it. Single contours
// share no global clipping state and never change the line cap.
function shape(d,fill,col,width=3,p=1,u=1){
 if(u<=.001||p<=.001)return
 const path=new Path2D(d)
 scope(u,()=>{
  if(fill&&p>.19)scope(E(p,.19,1),()=>{c.fillStyle=fill;c.fill(path)})
  if(col&&width>0){
   c.lineJoin=c.lineCap='round';c.lineWidth=width;c.strokeStyle=col
   c.stroke(p>=.99999?path:path.trim(0,p,false))
  }
 })
}
function face(vertices,fill,col,width=3.1,p=1,u=1){
 shape('M'+vertices.map(v=>v.join(' ')).join('L')+'Z',fill,col,width,p,u)
}
function axes(t,x,y,w,h,a,b,opt={}){
 const {col=W,head=13,sw=3.27,alpha=1}=opt
 rule(t,x,y+5,x,y-h,a,mix(a,b,.57),col,sw,alpha,head)
 rule(t,x-5,y,x+w,mix(y,y,1),mix(a,b,.36),b,col,sw,alpha,head)
}
function graph(t,x,w,f,a,b,col=C,width=4.87,alpha=1,n=161){
 const p=E(t,a,b)
 if(p<.001||alpha<.001)return
 c.beginPath();c.moveTo(x,f(0))
 for(let i=1;i<=n;i++){const k=p*i/n;c.lineTo(x+k*w,f(k))}
 stroke(col,width,alpha)
}
module.exports={...S,Path2D,clamp,ramp,local,pan,enter,arrowPath,rect,shape,face,axes,graph}
