// Diagram on the course slide, L14 p. 2. Same geometry as the revised L01.
const {c,K,mix,E,scope,ring,disk,box,stroke,local,smooth,G:green,T:teal,C:aqua,B:sky,V:lav,R:red,Y:gold}=require('./board.cjs')
const TAU=Math.PI*2
function poly(fn,n,col,w,a=1,progress=1){
 if(a<.001||progress<=0)return
 c.beginPath();c.moveTo(...fn(0))
 for(let i=1;i<=Math.ceil(n*progress);i++)c.lineTo(...fn(Math.min(i/n,progress)))
 stroke(col,w,a)
}
// A bipartite tree in a Poincaré disc, developed intrinsically from a single edge.
// (z+w)/(1+conjugate(z)w) transports the local drawing frame at each vertex.
function step([x,y,theta],r){
 const u=r*Math.cos(theta),v=r*Math.sin(theta),a=1+x*u+y*v,b=x*v-y*u,h=a*a+b*b
 return [((x+u)*a+(y+v)*b)/h,((y+v)*a-(x+u)*b)/h,theta-2*Math.atan2(b,a)]
}
// Reveal the actual geodesics of the disc. Arrival at each vertex draws its
// outline from the incoming tangent before the two child edges depart.
function tree(t){
 const zoom=E(t,14,26)-E(t,28,35),q=step([0,0,-.09+.27*zoom],.34*zoom)
 const levels=[green,teal,aqua,sky,lav,red,gold,green,aqua]
 const u=t-3.5,arrive=[.38,1.74,2.96,4.02,4.93,5.72,6.39,6.96,7.46]
 function stem(frame,l,sq,lag){
  const [x,y,th]=frame,at=arrive[l]+lag
  const rad=(1-x*x-y*y)*(sq?33:46)
  if(rad<1.7)return
  const col=levels[l],w=Math.min(6,1.5+rad*.116),dt=(arrive[l+1]||8.06)-arrive[l]
  const p=smooth(u,at,at+.66*dt)
  if(l<8&&u>at+dt*.47){
   for(let sign of [-1,1]){
    const a=[x,y,th+sign*TAU/6],dest=step(a,.48)
    const delay=lag+(sign<0?.028:.083)
    // Endpoints are covered by the node interiors. The head reaches the
    // near edge of the next shape slightly before the mathematical centre.
    const v=smooth(u,arrive[l]+delay+.49*dt,arrive[l+1]+delay+.15*dt)
    poly(h=>{const [j,k]=step(a,.48*h);return [342*j,342*k]},8,levels[l+1],Math.max(1.45,5-l*.7),1,v)
    stem(dest,l+1,!sq,delay)
   }
  }
  local(x*342,y*342,1,()=>{
   const r=rad
   if(!sq){
    disk(0,0,r,K)
    if(p>0)ring(0,0,r,col,w,1,p,p<1?Math.PI:-Math.PI/2)
   }else{
    box(-r,-r,2*r,2*r,K)
    if(p>=1){c.strokeStyle=col;c.lineWidth=w;c.strokeRect(-r,-r,2*r,2*r)}
    else if(p>0){
     const pts=[[-r,0],[-r,r],[r,r],[r,-r],[-r,-r],[-r,0]]
     c.beginPath();c.moveTo(-r,0)
     let d=8*r*p
     for(let j=1;j<pts.length&&d>0;j++){
      const [a,b]=pts[j-1],[f,g]=pts[j],len=Math.hypot(f-a,g-b)
      c.lineTo(mix(a,f,Math.min(1,d/len)),mix(b,g,Math.min(1,d/len)));d-=len
     }
     stroke(col,w)
    }
   }
  },th)
 }
 const a=step([q[0],q[1],q[2]+Math.PI],.2557),b=step(q,.2557)
 const edge=smooth(u,0,.54)
 if(edge>0)poly(z=>{const [x,y]=step(q,.5114*(z-.5)*edge);return [342*x,342*y]},24,green,6)
 stem(a,0,true,.02);stem(b,0,false,0)
}

module.exports=tree
