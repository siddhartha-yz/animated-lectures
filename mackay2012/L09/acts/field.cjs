// Reproject the likelihood in (mu, log10 sigma, L) or (mu,log10 sigma,log10 L).
// Every rendered height and contour is evaluated analytically, including the
// N=1 singularity. Clip the mesh against the plot limits, never its values.
const S=require('./ink.cjs'),A=require('./gauss.cjs')
const {c,W,Y,G,C,B,O,R,T,V,E,mix,scope,along,line,mark,label,disk}=S
const pi=Math.PI,log=Math.log10
const Lmax=A.L5(1,.445)
const levels=[[.107,.161,.225,.32,.48,.74],[.001,.005,.012,.022,.033,.043]]
function distance2(n,s,h) {
 return -2*s*s*(Math.log(Math.sqrt(2*pi)*s)+Math.log(h)/n)-(n===5?.445**2:0)
}
const contours=new Map()
function contour(n,h,minS=0,count=188){
 // Solve the two branches for mu at each sigma, and sample more densely
 // where they turn back. The N=1 contour approaches (x_1,0) without including it.
 const key=[n,h,minS,count].join('|')
 if(contours.has(key))return contours.get(key)
 const cut=(l,r)=>{
   for(let k=0;k<55;k++){
     let mid=(l+r)/2
     if(distance2(n,mid,h)>0)r=mid
     else l=mid
   }
   return (l+r)/2
 }
 const lo=n===5?Math.max(minS,cut(1e-7,.445)):Math.max(1e-10,minS)
 const hi=n===5?cut(64,.445):1/(Math.sqrt(2*pi)*h)
 let out=[]
 for(let i=0;i<=count;i++){
    const a=2*pi*i/count,s=lo+(hi-lo)*(.5-.5*Math.cos(a))
    const d=Math.sqrt(Math.max(0,distance2(n,s,h)))
    out.push([1+(i<count/2?d:-d),s])
 }
 contours.set(key,out)
 return out
}
function frame({cx=1370,cy=566,sx=305,sy=101,sz=364,theta=.73,
 mu=6,lo=-2,high=.8,floor=0,logL=false,n=1}={}){
 const co=Math.cos(theta),si=Math.sin(theta)
 function p(u,v,z=0){return [cx+(co*u+si*v)*sx,cy+(si*u-co*v)*sy-z*sz]}
 const dep=(u,v)=>si*u-co*v
 const point=(m,s,z=0)=>p(m/mu,2*(log(s)-lo)/(1-lo)-1,z)
 const value=(m,s)=>n===1?A.L1(m,s):A.L5(m,s)
 const at=(m,s)=>point(m,s,(logL?(6+log(value(m,s)))/4.7:value(m,s)/high))
 return {cx,cy,sx,sy,sz,theta,mu,lo,high,floor,logL,n,co,si,p,dep,point,value,at}
}
function ref(t,f,progress=1,detail=1){
 const {mu,lo,high,floor,logL,si,co,p,dep,sz}=f
 const signA=si>=0?1:-1,signB=co>=0?-1:1,sideA=co>=0?-1:1,sideB=si>=0?-1:1
 const P=(u,v,z=-floor)=>p(u,v,z)
 // Front edges are the two scales. Their tick labels recede smoothly at
 // glancing incidence. The height scale is always on the left.
 const a=P(-1,signB),b=P(1,signB),d=P(signA,-1),e=P(signA,1)
 const corners=[[-1,-1],[1,-1],[1,1],[-1,1]]
 const axes=E(progress,.06,.64)
 for(let i=0;i<4;i++){
    let [u,v]=corners[i],next=corners[(i+1)%4]
    const from=P(u,v),to=P(...next)
    const stick=.29*detail*(1-E(dep(u,v),-.8,.8))
    along(...from,...to,E(progress,.13,.72),'#C4DDEE',2.2,.59)
    along(...from,...P(u,v,1),axes,'#AAC5DD',2.1,stick)
 }
 along(...a,...b,E(progress,.02,.59),C,3.9,.98)
 along(...d,...e,E(progress,.12,.74),Y,3.9,.99)
 const zbase=p(sideA,sideB,0),ztop=p(sideA,sideB,1)
 along(...zbase,...ztop,axes,W,3.2,.94)
 if(floor>0)along(...zbase,...P(sideA,sideB),axes,W,2.1,.50)
 let vals=logL?[-6,-5,-4,-3,-2]:(f.n===5?[0,.01,.02,.03,.04,.05]:high>.91?[0,.4,.8,1.2]:[0,.2,.4,.6,.8])
 for(let [i,z] of vals.entries()){
    if(!logL&&z>high+.00001)continue
    const q=logL?(z+6)/4.7:z/high
    const [x,y]=p(sideA,sideB,q)
    const alpha=E(progress,.52+i*.03,.81+i*.03)
    line(x-12,y,x,y,W,2.6,alpha)
    if(logL)mark('logTick'+(-z),x-64,y,35,t,-1,0,alpha)
    else label(String(z),x-26,y,35,W,alpha,{align:'right'})
 }
 const opA=E(Math.abs(co),.23,.62)
 const opB=E(Math.abs(si),.23,.62)
 // At a common corner, send the two numeric labels away from one another.
 const sa=E(progress,.5,.98)*opA,sb=E(progress,.5,.98)*opB
 let xa=(b[0]+a[0])*.5,ya=(a[1]+b[1])*.5
 let xb=(d[0]+e[0])*.5,yb=(d[1]+e[1])*.5
 for(let i=-mu;i<=mu;i+=mu/3){
    let [x,y]=P(i/mu,signB)
    line(x,y,x,y+9,C,2.9,sa)
    if(i===signA*mu)x-=Math.sign(si)*signB*-27
    const f=i===0||Math.abs(i)===mu?sa:sa*E(Math.abs(co),.50,.73)
    label(String(i).replace('-','−'),x,y+37,32,W,f)
 }
 for(let i of [-2,-1,0,1]){
    if(i<lo)continue
    let v=2*(i-lo)/(1-lo)-1
    let [x,y]=P(signA,v)
    line(x,y,x,y+9,Y,2.9,sb)
    if(v===signB)x+=Math.sign(co)*signA*36
    label(['0.01','0.1','1','10'][i+2],x,y+37,31,W,sb)
 }
 mark('mu',xa,ya+90,55,t,-1,0,sa)
 mark('sigma',xb,yb+90,55,t,-1,0,sb)
}
function penpath(points,color,width,alpha=1,u=1,fill=0){
 if(alpha<.001||u<.001)return
 c.beginPath()
 let end=(points.length-1)*u
 for(let i=0;i<=Math.floor(end);i++){
   c[i?'lineTo':'moveTo'](...points[i])
 }
 if(end%1>0&&points[Math.ceil(end)]){
   let a=points[Math.floor(end)],b=points[Math.ceil(end)]
   c.lineTo(mix(a[0],b[0],end%1),mix(a[1],b[1],end%1))
 }
 if(fill>0&&u>=.999)scope(fill*alpha,()=>{c.fillStyle=color;c.fill()})
 S.stroke(color,width,alpha)
}
function floorMap(f,a=1,show=1,Wactive=0){
 const list=levels[f.n===1?0:1],col=f.n===1?O:G
 if(a<=.001)return
 for(let [i,z] of list.entries()){
    let points=contour(f.n,z,10**f.lo).map(([m,s])=>f.point(m,s,-f.floor))
    let k=i/(list.length-1)
    penpath(points,S.rgb(col,W,.07+.45*k),2.7+1.6*Wactive,a*(.79+.21*k),E(show,i*.08,.6+i*.08),.055*Wactive)
 }
}
const fieldCache=new Map()
function mesh(f){
 const {n,mu,lo,high,logL}=f
 const key=[n,mu,lo,high,logL].join('|')
 if(fieldCache.has(key))return fieldCache.get(key)
 const nx=60,ny=40
 // Extra grid lines near x=1 resolve the single-point spike. Do not
 // change the locations of the ordinary mu ticks or the two physical scales.
 const xs=Array.from({length:nx+1},(_,i)=>mix(-mu,mu,i/nx))
 if(n===1)for(let w of [.019,.043,.079,.13])xs.push(1-w,1+w)
 else if(!logL)for(let w of [.05,.1,.15,.26,.34,.45])xs.push(1-w,1+w)
 xs.sort((a,b)=>a-b)
 const ys=Array.from({length:ny+1},(_,i)=>mix(lo,1,i/ny))
 if(n===1)ys.push(log(.34))
 if(!logL&&n===5)ys.push(log(.445),log(.405),log(.49),log(.53))
 ys.sort((a,b)=>a-b)
 const grid=ys.map((j,b)=>xs.map((m,d)=>{
    const s=10**j,l=-n*(Math.log(s*Math.sqrt(2*pi))+.5*((m-1)**2+(n===5?.445**2:0))/s**2)
    const y=logL?(l/Math.LN10+6)/4.7:Math.exp(l)/high
    return [m/mu,2*(j-lo)/(1-lo)-1,y]
 }))
 const gradient=n===1?['#27190B','#66350E','#BA5A13','#FFBC34','#FFEC78']:['#062B27','#046059','#15865F','#48D985','#C0F47C']
 const steel=n===1?'#F9AD3B':'#38DEA2'
 function shade(z){
   z=Math.max(0,Math.min(.999,z))*(gradient.length-1)
   return S.rgb(gradient[Math.floor(z)],gradient[Math.ceil(z)],z%1)
 }
 function clip(poly,top){
   let out=[]
   const bound=top?1:0,side=top?1:-1
   let p=poly.at(-1)
   for(let q of poly){
     const inp=(p[2]-bound)*side<=0,inq=(q[2]-bound)*side<=0
     if(inp!==inq){
       let z=(bound-p[2])/(q[2]-p[2])
       out.push([mix(p[0],q[0],z),mix(p[1],q[1],z),bound])
     }
     if(inq)out.push(q)
     p=q
   }
   return out
 }
 const faces=[]
 for(let j=0;j<grid.length-1;j++){
   for(let i=0;i<xs.length-1;i++){
      let q=[grid[j][i],grid[j][i+1],grid[j+1][i+1],grid[j+1][i]]
      const u=.5*(q[0][0]+q[2][0]),v=.5*(q[0][1]+q[2][1])
      if(n===1&&ys[j]<log(.34)-.0001)continue
      if(logL)q=clip(q,false)
      if(q.length<3)continue
      q=clip(q,true)
      if(q.length<3)continue
      const z=q.reduce((x,b)=>x+b[2],0)/q.length
      const z0=logL?z:Math.sqrt(z)
      const edge=S.rgb(steel,W,z0*.70)
      const bold=i%2===0||j%2===0
      faces.push({u,v,z,q,fill:shade(z0*.88),line:edge,weight:bold?1.68:1.09,
        alpha:(bold?.43:.27)*Math.min(1,.15+24*(xs[i+1]-xs[i])**2+6*z0)+.30*z0})
   }
 }
 fieldCache.set(key,faces)
 return faces
}
function surface(f,alpha=1,cut=0,wire=1){
 if(alpha<=.001)return
 const faces=mesh(f),{p,dep}=f
 // A height field over a regular base. Sorting by base depth also reproduces
 // occlusion on the steep flanks while the camera travels through all quadrants.
 const limit=cut>0?2*(Math.log10(cut)-f.lo)/(1-f.lo)-1:-2
 let order=faces.map((v,i)=>[dep(v.u,v.v),i]);order.sort((a,b)=>a[0]-b[0])
 scope(alpha,()=>{
    const base=c.globalAlpha
    for(const [,i] of order){
       let v=faces[i]
       let q=v.q
       if(cut>0&&q[0][1]<limit){
         if(q[2][1]<=limit)continue
         const a=q[0][0],b=q[1][0]
         q=[[a,limit,f.value(a*f.mu,cut)/f.high],[b,limit,f.value(b*f.mu,cut)/f.high],q[2],q[3]]
       }
       c.beginPath()
       for(let j=0;j<q.length;j++)c[j?'lineTo':'moveTo'](...p(...q[j]))
       c.closePath()
       c.fillStyle=v.fill;c.globalAlpha=base*(f.logL?.98:.63+.36*Math.sqrt(v.z));c.fill()
       c.strokeStyle=v.line;c.lineWidth=v.weight;c.globalAlpha=base*v.alpha;c.stroke()
    }
 })
 // Below the last fully visible section, each flank of the N=1 surface
 // goes out through the top of the plot. Draw the two banks, not a flat lid.
 if(wire>0&&f.n===1){
    const width=(s,z)=>Math.sqrt(Math.max(0,distance2(1,s,z*f.high)))
    const lo=Math.log(.01),hi=Math.log(.34)
    for(let i=0;i<17;i++){
      const s=Math.exp(mix(lo,hi,(i+1)/17))
      const y=Math.min(1,A.L1(1,s)/f.high)
      for(let sign of [-1,1]){
        let seq=Array.from({length:42},(_,k)=>{
          const z=y*(.00001+.99999*(k/41)**2)
          return f.point(1+sign*width(s,z),s,z)
        })
        penpath(seq,O,2.1,alpha*wire*.66)
      }
    }
    for(let i of [.05,.25,.48,.72,.96]){
      for(let sign of [-1,1]){
        let seq=Array.from({length:66},(_,j)=>{
           const s=Math.exp(mix(lo,hi,j/65))
           return f.point(1+sign*width(s,i),s,i)
        })
        penpath(seq,Y,1.86,alpha*wire*.55)
      }
    }
 }
}
const data={}
for(let z=2;z<=6;z++)data['logTick'+z]=['10^{-'+z+'}',W]
module.exports={frame,ref,levels,contour,Lmax,data,floorMap,penpath,surface}
