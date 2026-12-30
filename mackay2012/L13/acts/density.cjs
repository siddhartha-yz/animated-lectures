// L13, p.14 and 16. Same demonstration as L12. Use L12 p.4 calibrated interpolation.
// Log-quartic interpolation of the plotted red line, not a numerical integration target.
// Calibrated on the undistorted plot, p.4 (x,y)=(709+33.25*x, 283.7-43.67*y).
const {c,scope,stroke,mix,clamp,E,line,along,W,C,R,G,V,Y,ring,disk}=require('./ink.cjs')
const logP=x=>.06935544+x*(-.32446686+x*(.39692139+x*(.00154272-.07959048*x)))
const P=x=>Math.exp(logP(x)), Q=(x,s=3)=>2*Math.exp(-.5*x*x/(s*s)), phi=x=>1+x/5
function box(x,y,width,height,top=3,bounds=[-5,5]){
 const [a,b]=bounds,X=v=>x+width*((v-a)/(b-a)-.5),Y=v=>y-height*v/top
 return {x,y,a,b,top,width,height,X,Y}
}
function trace(m,f,col=R,end=1,w=6,alpha=1,start=0){
 if(end<=start+.0001||alpha<.001)return
 const {X,Y,a,b}=m, left=mix(a,b,start),right=mix(a,b,end)
 const count=Math.max(3,Math.ceil(244*(end-start)))
 c.beginPath()
 c.moveTo(X(left),Y(f(left)))
 for(let i=1;i<=count;i++){
   const v=mix(left,right,i/count)
   c.lineTo(X(v),Y(f(v)))
 }
 stroke(col,w,alpha*clamp((end-start)*14))
}
function axis(m,p=1,col=W,w=3,alpha=1){
 const {a,b,X,y}=m
 along(X(a)-2,y,X(b)+24,y,p,col,w,alpha,15)
}
module.exports={P,Q,phi,box,trace,axis}
