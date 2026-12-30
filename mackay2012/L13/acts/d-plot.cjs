const S=require('./ink.cjs'),M=require('./d-marks.cjs')
const {c,W,K,G,C,Y,V,O,B,R,E,win,scope,letters,mark,along,clamp,mix,disk,ring,line,stroke,slip,slant,hand}=S
const {measure}=M
const data={dHalf:'1.5',dTwo:'2'}
const mag='#F469E2',blue='#52DFFA',burn='#FF884C',tick=['gLow','gNegHalf','zero','gHalf','one','dHalf','dTwo']
function square(p,col,size=18,u=1,width=3.96,alpha=1){
 if(u<=.001)return
 const [x,y]=p,h=size/2
 scope(alpha,()=>{
   c.beginPath();c.moveTo(x-h,y+h)
   c.lineTo(x-h,y+h-size*clamp(4*u))
   if(u>.25)c.lineTo(x-h+size*clamp(4*u-1),y-h)
   if(u>.5)c.lineTo(x+h,y-h+size*clamp(4*u-2))
   if(u>.75)c.lineTo(x+h-size*clamp(4*u-3),y+h)
   stroke(col,width)
 })
}
function star(p,u=1,size=18){
 const [x,y]=p
 if(u<.001)return
 disk(x,y,.48*size,K,clamp(u*4))
 for(let j=0;j<4;j++){
    const r=j*Math.PI/4,dx=Math.cos(r)*size,dy=Math.sin(r)*size
    along(x-dx,y-dy,x+dx,y+dy,clamp(3.2*u-.64*j),Y,4.6)
 }
}
function path(f,pts,u,col=burn,w=4,a=1){
 if(u<=.001||pts.length<2)return
 c.beginPath();c.moveTo(...f(pts[0]))
 let v=clamp(u)*(pts.length-1)
 for(let i=1;i<=v;i++)c.lineTo(...f(pts[i]))
 if(v%1){
    let j=Math.floor(v)
    c.lineTo(...f(pts[j].map((x,d)=>mix(x,pts[j+1][d],v-j))))
 }
 stroke(col,w,a)
}
// Axis limits are the changing limits in the live demonstration. Markers
// always keep the same state-space coordinates when those limits move.
function frame(x=960,y=430,s=724,w=2.2,h=w,l=1.1){
 const X=x-s/2,Y=y+s/2,k=s/w,m=s/h
 const f=([a,b])=>[X+k*(a+l),Y-m*(b+l)]
 return Object.assign(f,{x,y,s,w,h,l,X,Y,k,m})
}
function axes(f,p=1,alpha=1){
 const {X,Y,s,w,h,l}=f
 along(X,Y,X+s,Y,clamp(p*1.36),W,3.3,alpha)
 along(X,Y,X,Y-s,clamp(p*1.24),W,3.3,alpha)
 for(let i=0;i<tick.length;i++){
   const z=-1+.5*i
   const a=clamp((p-.21-.072*i)/.21)*alpha
   const [x,y]=f([z,z])
   if(z<=w-l+.06){
     const v=clamp(16*(w-l-z)+1)*a
     along(x,Y,x,Y+11,1,W,3,v)
     mark(tick[i],x,Y+45,38,1,0,1,v)
   }
   if(z<=h-l+.06){
     const v=clamp(16*(h-l-z)+1)*a
     along(X,y,X-11,y,1,W,3,v)
     mark(tick[i],X-53,y,38,1,0,1,v)
   }
 }
}
// Contour read from the projection. At x=0 the two branches are about
// 20.6 source pixels apart (first graph, 162.6 px per vertical unit).
const oval=Array.from({length:241},(_,j)=>{
 const u=Math.PI*j/120,r=.0316*Math.sin(u),q=.9995*Math.cos(u)
 return [q+r,q-r]
})
function contour(f,p=1,col=burn,width=4.35){path(f,oval,p,col,width)}
function pointer(f,pt,u=1,alpha=1,y0=null){
 const [x,y]=f(pt)
 along(x,y0===null?Math.max(59,y-161):y0,x,y-23,u,W,4.2,alpha,16)
}
const initial=M.first.map(z=>measure(z));initial[0]=[-.5,.5]
const bl=M.blue.map(([a,...p])=>[a,p.map(z=>measure(z))])
const usual=M.usual.map(([a,...p])=>[a,p.map(z=>measure(z))])
const base=M.base.map(z=>measure(z))
function interpol(items,v){
 let j=Math.floor(v),p=items[Math.min(items.length-1,j)]
 if(v%1<.0001||j===items.length-1)return p
 return p.map((z,i)=>mix(z,items[j+1][i],v-j))
}
function progress(t,bpm,d=.17){
 let v=0
 for(let a of bpm)v+=E(t,a,a+d)
 return v
}
function blueTrace(t,f,first=true,r=1){
 // The initial eight visible centres give seven edges. The other batches are
 // unordered sets of overlaid marks in the recording, revealed as groups.
 const pts=first?initial:base
 let n=first?progress(t,[2658.93,2659.13,2659.34,2659.54,2659.75,2659.95,2660.17],.186):E(t,3346.11,3346.72)
 const p=first?E(t,2644.84,2645.46):E(t,3345.27,3346.04)
 path(f,pts,n/(pts.length-1),'#FF9E54',3.3*r)
 for(let j=0;j<=n+.999;j++)square(f(pts[j]),blue,19*r,j?clamp(2.15*(n-j+.48)):p,3.64*r)
 const groups=first?bl:usual
 for(let j=0;j<groups.length;j++){
   const [a,points]=groups[j]
   if(t<a)break
   const u=E(t,a,a+.49)
   for(let q of points)square(f(q),blue,16.45*r,u,2.79*r)
 }
 if(first){
   const a=win(t,2650.08,2662.67,1.21),pt=f(interpol(pts,n))
   if(a>0){
     for(let h=1;h<=2;h++)ring(...pt,21.2*h*r,G,h===1?3.48:2.4,a,E(t,2650.08+.4*h,2651.19+.68*h))
   }
 }else{
   // A white pointer from above identifies the start even as the upper
   // edges of the cloud of cyan boxes approach it.
   pointer(f,pts[0],E(t,3345.26,3345.96),1,f([pts[0][0],-.5])[1])
 }
}
function second(t,f=frame(517,430,704)){
 axes(f);contour(f);blueTrace(t,f,false)
}
module.exports={M,data,mag,blue,burn,square,star,path,frame,axes,contour,oval,pointer,initial,interpol,progress,blueTrace,second}
