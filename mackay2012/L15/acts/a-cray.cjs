'use strict'
// Cutaway annular chassis with individual blades. Top-down projection
// follows the photograph on p.12. Depth sorting keeps the two rails of
// each exposed pack occluded by its nearer side through the camera turn.
const {c,E,mix,ramp,shape,face,local,stroke,line,ring,disk,scope,rgb,win,C,G,W,L,B,Y}=require('./ink.cjs')
const cos=Math.cos,sin=Math.sin
function cray(t,x,y,w,a=349.56,b=356.82){
 const f=ramp(t,a,b)
 if(f<.001)return
 const z=E(t,350.14,357.53)
 const rot=E(t,356.64,365.84)
 const angle=-Math.PI/2-.63+.54*z+.129*rot
 const depth=.411-.103*rot+.122*(1-z)
 const point=(a,r,h=0)=>[r*cos(a),r*sin(a)*depth+44-h]
 const n=15
 const l=angle+.48,r=angle+2*Math.PI-.48
 const planes=Array.from({length:n},(_,j)=>{
  const a=l+(r-l)*j/n,b=l+(r-l)*(j+1)/n
  return {j,a,b,v:(a+b)/2}
 })
 const order=planes.slice().sort((x,y)=>sin(x.v)-sin(y.v))
 local(x,y,w/466,()=>{
  const base=E(f,0,.36)
  const radius=206
  const R=103
  const ringShape=(a,b,r,z,h,col,edge,w,p)=>face([point(a,r,z),point(b,r,z),point(b,r,h),point(a,r,h)],col,edge,w,p)
  const sector=(a,b,r,z,h,col,edge,w,p)=>face([point(a,r,h),point(b,r,h),point(b,z,h),point(a,z,h)],col,edge,w,p)
  const side=(a,r,z,h0,h1,col,outline,sz,p)=>face([point(a,r,h0),point(a,r,h1),point(a,z,h1),point(a,z,h0)],col,outline,sz,p)
  if(base>.001){
   for(const {j,a,b,v} of order){
    const tone=rgb('#302E66','#5053AA',.52+.36*cos(v+.85))
    const up=E(f,.009*j,.25+.009*j)
    ringShape(a,b,radius,-119,-61,tone,'#6859BE',1.75,up)
    sector(a,b,radius,R,-61,'#5865B7','#8575C4',1.56,up)
   }
  }
  // A gap at the rear of the annulus and vertical modules visible
  // through it. Their narrow blue faces sit above the central opening.
  const tower=E(f,.125,.58)
  const top=133
  if(tower>.001){
   for(let i=-1;i<=1;i++){
    const a=angle+i*.42-.095,b=angle+i*.42+.095
    const q=E(f,.17+.037*(i+1),.598+.037*(i+1))
    side(a,185,236,-60,top+160*q,'#272D5A','#4368ED',1.9,q)
    ringShape(a,b,185,-61,top+157*q,'#1A347D','#508AFF',2,q)
    line(...point(a,184,-49),...point(a,184,top+151*q),C,2.3,q)
    sector(a,b,187,234,top+157*q,'#2C62C6','#57C8F5',1.92,q)
   }
  }
  const shutter=(j,index)=>E(f,.175+.024*j+.033*index,.544+.023*j+.031*index)
  for(const {j,a,b,v} of order){
   const step=b-a,q=shutter(j,0),u=shutter(j,1),h=mix(-61,top,q)
   if(q<.003)continue
   const roof=E(f,.47+.019*j,.728+.019*j)
   const endL=point(a,204,h),endR=point(b,204,h)
   const col=rgb('#25336F','#334E9C',.56+.44*cos(v))
   side(a,204,R,-61,h,'#122552','#396AE1',1.17,q)
   ringShape(a,b,204,-61,h,col,'#355AB7',1.82,q)
   if(u>.001){
    const p1=a+step*.16,p2=a+step*.84,mh=mix(-61,top,u)
    ringShape(p1,p2,205,-47,mh-9,'#101A41','#5688D9',1.78,u)
    for(let i of [.28,.71]){
     const aa=a+step*i
     line(...point(aa,207,-41),...point(aa,207,mh-14),'#20B6F4',3.72,u)
     line(...point(aa+.008,208,-38),...point(aa+.008,208,mh-13),'#AEF6FA',1.11,u)
    }
    for(let i=0;i<12;i++){
     const hh=-35+(mh+9)*i/12
     line(...point(a+step*.36,207,hh),...point(a+step*.62,207,hh),i%5===1?'#82E5F2':'#6377BA',1.36,u)
    }
   }
  }
  for(const {j,a,b,v} of order){
   const p=E(f,.47+.019*j,.728+.019*j)
   if(p<.001)continue
   const h=top+9
   const bright=rgb('#478AFF','#91E9F8',.58+.392*cos(v-.4))
   ringShape(a,b,radius,top,h,'#2669BE','#77C9F5',1.5,p)
   sector(a,b,radius,R,h,bright,'#406AC9',1.82,p)
   sector(a+.019,b-.021,radius-15,R+12,h,'#5CAFF4','#A7F4FF',1.46,p)
   sector(a,b,R,R-12,h,'#59DCF7','#6EE4F9',1.1,p)
  }
 })
}
module.exports={cray}
