'use strict'
// L10 pp.2,4,14–15. The horizontal marks are observations; the ordinate
// in the little strip is just the vertical jitter of the lecture slide.
const {c,E,mix,math,scope,stroke,load,at,rule,line,box,ink,arrow,G,C,W,Y,O,L}=require('./chalk.cjs')
const {marks,bins,wide}=require('./decays.cjs')
const init=()=>load({
 'win.x':['x',C],'win.xn':['x_n',C],'win.1':'1','win.20':'20','win.a':['a',Y],'win.b':['b',Y],
 'win.λ':[math`\lambda`,Y],'win.Δ':[math`\Delta x`,L]
})
const xaxis=([x,y,w,h])=>x+w
function strip(t,[x,y,w,h],start,d=1.8,col=W,u=1){
 if(t<=start)return
 const p=E(t,start,start+d)
 c.beginPath()
 const l=w+h
 for(let k=0;k<2;k++){
  const a=k?x+w:x,b=k?y+h:y,sgn=k?-1:1
  c.moveTo(a,b)
  c.lineTo(a+sgn*Math.min(p*l,w),b)
  if(p*l>w)c.lineTo(a+sgn*w,b+sgn*(p*l-w))
 }
 stroke(col,3.1,u)
}
function dots(t,[x,y,w,h],start,d=2,col=C,r=2.8,u=1){
 if(t<start||u<.001)return
 // Coprime stride solely for pen order. Do not redraw points in x-order.
 const span=Math.min(.55,d*.36)
 c.beginPath()
 for(let i=0;i<marks.length;i++){
  const a=start+(d-span)*(137*i%marks.length)/marks.length
  if(t<=a)continue
  const [v,j]=marks[i]
  const x0=x+v*w,y0=y+h/2+j*h*.72,q=r*E(t,a,a+span)
  c.moveTo(x0,y0-q*.56);c.lineTo(x0,y0+q*.56)
 }
 stroke(col,r*1.76,u)
}
function cross(t,x,y,r,a,b,col=C,u=1){
 const d=b-a
 rule(t,x-r,y-r,x+r,y+r,a,a+d*.52,col,4.5,u)
 rule(t,x-r,y+r,x+r,y-r,a+d*.49,b,col,4.5,u)
}
function trace(t,x,w,f,a,b,col=Y,width=5,u=1){
 if(t<=a||u<.001)return
 const p=E(t,a,b),n=160
 c.beginPath();c.moveTo(x,f(0))
 for(let i=1;i<=n;i++){const v=i*p/n;c.lineTo(x+v*w,f(v))}
 stroke(col,width,u)
}
function axes(t,[x,y,w,h],a,b,col=W,head=13){
 const m=(a+b)/2
 rule(t,x,y+6,x,y-h,a,m,col,3.3,1,head)
 rule(t,x-6,y,x+w,y,m,b,col,3.3,1,head)
}
function bar(t,x,y,w,h,a,b,col=C,fill=.3,sw=3.2){
 const p=E(t,a,b)
 if(p<.001||h<.01)return
 const len=h*2+w,q=p*len
 box(x,y-h,w,h,col,p*fill)
 c.beginPath();c.moveTo(x,y)
 c.lineTo(x,y-Math.min(q,h))
 if(q>h)c.lineTo(x+Math.min(w,q-h),y-h)
 if(q>h+w)c.lineTo(x+w,y-h+q-h-w)
 stroke(col,sw)
}
function bracket(t,x,y,w,a,b,col=L,u=1,h=9){
 const v=E(t,a,b)
 if(v<.001||u<.001)return
 line(x,y,x+w*v,y,col,3.1,u)
 line(x,y-h,x,y+h,col,3.3,u*v)
 line(x+w,y-h,x+w,y+h,col,3.3,u*v)
}
function shade(t,[x,y,w,h],u0,u1,a,b,col=L,alpha=.29,p=1){
 const q=E(t,a,b)*p
 if(q<.001)return
 const l=x+u0*w,r=x+u1*w
 box(l,y,(r-l)*q,h,col,alpha)
 line(l,y,l,y+h*q,col,2.6,q)
 line(r,y,r,y+h*q,col,2.6,q)
}
module.exports={init,marks,bins,wide,strip,dots,cross,trace,axes,bar,bracket,shade}
