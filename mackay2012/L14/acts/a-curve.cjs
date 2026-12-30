const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
// Shared red distribution. Calibrated on the original MacKay L12 p.4
// projection, carried through L12 `importance sampling and `Metropolis.
// This curve only illustrates the mechanism. No fitted value is certified optimal.
const logp=x=>.06935544+x*(-.32446686+x*(.39692139+x*(.00154272-.07959048*x)))
const target=x=>Math.exp(logp(x))
let m=-1.75
for(let i=0;i<5;i++)m-=(-.32446686+m*(.79384278+m*(.00462816-.31836192*m)))/(.79384278+m*(.00925632-.95508576*m))
const prec=-(.79384278+m*(.00925632-.95508576*m))
const laplace=x=>target(m)*Math.exp(-.5*prec*(x-m)**2)
let area=0
for(let i=-10000;i<10000;i++)area+=target((i+.5)/1000)/1000
const normal=(mu,s)=>x=>area/(s*Math.sqrt(2*Math.PI))*Math.exp(-.5*((x-mu)/s)**2)
function bandwidth(X,y,w,h,l=-5,r=5,top=3.6){
 return {X:x=>X+w*((x-l)/(r-l)-.5),Y:p=>y-h*p/top,l,r,y,w,h}
}
function trace(f,z,col,p=1,u=1,w=6,from=0){
 if(p-from<=.0001||u<.001)return
 const {X,Y,l,r}=z
 const n=Math.max(2,Math.ceil(253*(p-from)))
 c.beginPath()
 for(let j=0;j<=n;j++){
  const xx=mix(l,r,mix(from,p,j/n))
  if(!j)c.moveTo(X(xx),Y(f(xx)));else c.lineTo(X(xx),Y(f(xx)))
 }
 stroke(col,w,u*Math.min(1,(p-from)*15))
}
function axis(t,z,a,b,u=1,col=W){
 rule(t,z.X(z.l),z.y,z.X(z.r)+12,z.y,a,b,col,3.2,u,14)
}
module.exports={target,laplace,normal,bandwidth,trace,axis}
