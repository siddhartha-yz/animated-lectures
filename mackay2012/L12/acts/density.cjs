// Lecture 12, pp. 4, 26, 34, 37. Reconstructed ordinate functions for drawing only.
// Log-quartic interpolation of the plotted red line, not a numerical integration target.
// Calibrated on the undistorted plot, p.4 (x,y)=(709+33.25*x, 283.7-43.67*y).
const {c,scope,stroke,mix,clamp,E,line,along,W,C,R,G,V,Y,ring,disk}=require('./ink.cjs')
const logP=x=>.06935544+x*(-.32446686+x*(.39692139+x*(.00154272-.07959048*x)))
const P=x=>Math.exp(logP(x)), Q=(x,s=3)=>2*Math.exp(-.5*x*x/(s*s)), phi=x=>1+x/5
let mode=-1.75
for(let i=0;i<5;i++)mode-=(-.32446686+mode*(.79384278+mode*(.00462816-.31836192*mode)))/(.79384278+mode*(.00925632-.95508576*mode))
const precision=-(.79384278+mode*(.00925632-.95508576*mode))
const laplace=x=>P(mode)*Math.exp(-.5*precision*(x-mode)**2)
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
function stem(m,u,v,col,p=1,width=2.7,alpha=1,r=5.8){
 const {X,Y}=m
 const x=X(u),y=Y(v*p)
 along(x,Y(0),x,y,1,col,width,alpha*clamp(p*7))
 disk(x,y,r*clamp(p*6),col,alpha)
}
// 19 accepted marks in the lower plot, p.4, in increasing x order.
// No extra Monte Carlo draws; near -2.6 the two adjacent dots just touch.
const accepted=[
 [605.5,577.5],[609,584.5],[610.8,586.1],[615.3,519.5],[626,563.5],[639,551],[641.5,526],[643.5,539.5],[646.5,482.5],[648.5,479],[652.5,490],[662,563.5],[663.7,557.5],[674,579],[698,581.5],[704,585],[710,572.5],[726.3,547.5],[731.5,565.5]
].map(([x,y])=>[(x-683.5)/28.4,(590.3-y)/48.9])
module.exports={P,Q,phi,laplace,mode,precision,box,trace,axis,stem,accepted}
