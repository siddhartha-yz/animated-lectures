'use strict'
// Numerical fields used by slides 66–76. Eight values displayed by
// Octave at 4295 s. The terminal rounds its output to five decimals.
// Re-evaluating its two models recovers the published evidence ratio.
const {c,E,mix,scope,math,load,at,label,line,rule,disk,stroke,rgb,C,Y,O,R,W,G}=require('./chalk.cjs')
const J=require('./e-mesh.cjs'),D=require('./e-decay.cjs')
const xs=[1.66908,1.19737,.56112,1.69145,5.36910,2.64178,3.66333,1.42707]
const fourth=D.field(xs),single=D.single(xs)
if(Math.abs(fourth.evidence/single.evidence-.27736)>.000005||
   Math.abs(fourth.ml[0]-2.1017)>.00005||fourth.ml[0]!==fourth.ml[1]||
   Math.abs(fourth.posterior[0]-.01368)>.00002)throw Error('Check Octave values at 4295 s')
const hot=['#3B77EC','#419FFF','#28D2FF','#27F4ED','#31FFC7','#72FA93','#CFEB5F','#FFE54D','#FFBA39','#FF8246','#FF574F','#FF7A86']
const thresholds=[.033,.074,.15,.225,.305,.385,.47,.55,.64,.72,.805,.895]
const normal=i=>(2*i/31-1)*J.lim/10
// Intersect the very lattice edges used by e-mesh with horizontal
// planes. A saddle is resolved towards the centre value. The silhouette
// therefore never changes into a hand-placed ellipse on the way overhead.
function cut(f,z){
 const segs=[]
 for(let j=0;j<31;j++)for(let i=0;i<31;i++){
  const k=j*32+i
  const q=[f.z[k],f.z[k+1],f.z[k+33],f.z[k+32]]
  const v=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]]
  const crosses=[]
  for(let a=0;a<4;a++){
   const b=(a+1)%4
   if((q[a]>z)===(q[b]>z))continue
   const s=(z-q[a])/(q[b]-q[a])
   crosses.push([normal(mix(v[a][0],v[b][0],s)),normal(mix(v[a][1],v[b][1],s))])
  }
  if(crosses.length===4){
   if((D.sum(q)*.25>z)===(q[0]>z))segs.push([crosses[0],crosses[1]],[crosses[2],crosses[3]])
   else segs.push([crosses[0],crosses[3]],[crosses[1],crosses[2]])
  }else if(crosses.length===2)segs.push(crosses)
 }
 // Join the endpoints once, allowing a continuous pen along each ring.
 const paths=[],same=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])<1e-8
 while(segs.length){
   const run=segs.pop()
   while(segs.length){
    let found=false
    for(let k=0;k<segs.length;k++){
      const [a,b]=segs[k]
      if(same(a,run[0]))run.unshift(b)
      else if(same(b,run[0]))run.unshift(a)
      else if(same(a,run.at(-1)))run.push(b)
      else if(same(b,run.at(-1)))run.push(a)
      else continue
      segs.splice(k,1);found=true;break
    }
    if(!found)break
   }
   paths.push(run)
 }
 return paths
}
function levels(f){
 return thresholds.map((z,k)=>({z,col:hot[k],curves:cut(f,f.peak*z)}))
}
const sheets=new Map([D.third,fourth].map(q=>[q,levels(q)]))
function contours(p,f,m,opt={}){
 if(m<.001)return
 const {limit=f.peak,alpha=1,width=3.84}=opt
 for(const [i,L] of sheets.get(f).entries()){
   const u=E(m,i*.035,.58+.035*i)
   if(u<.001)continue
   c.beginPath()
   for(const row of L.curves){
    const z=L.z*f.peak/limit
    c.moveTo(...p(...row[0],z))
    const size=u*(row.length-1)
    for(let j=1;j<=size;j++)c.lineTo(...p(...row[j],z))
    if(size<row.length-1){
     const a=Math.floor(size),q=row[a],r=row[a+1]
     c.lineTo(...p(mix(q[0],r[0],size-a),mix(q[1],r[1],size-a),z))
    }
   }
   stroke(L.col,width,Math.min(1,u*7)*alpha)
 }
}
function overhead(p,ink=1){
 if(ink<=.001)return
 scope(ink,()=>{
   J.edge(p,{width:3.31})
   for(let j=-4;j<=4;j+=2){
    const [x,y]=p(j/10,-.5),[u,v]=p(-.5,j/10)
    line(x,y,x,y-10,W,2.5)
    line(u,v,u+10,v,W,2.5)
    if(j%4===0){
     label(j,x,y+32,30,W)
     label(j,u-18,v,30,W,1,{align:'right'})
    }
   }
   const x=p(0,-.5),y=p(-.5,0)
   at('em.x',x[0],x[1]+83,47)
   c.save();c.translate(y[0]-88,y[1]);c.rotate(-Math.PI/2);c.translate(-900,-430);at('em.y',900,430,47);c.restore()
 })
}
// Looking across the two peaks changes the depth order of the strips.
// Reflect both the mesh and camera about the same vertical plane, to
// keep lambda one increasing to the right even in the second quadrant.
const reversed=new Map([D.third,fourth].map(f=>[f,{peak:f.peak,z:Float64Array.from(f.z,(_,i)=>f.z[i^31])}]))
function turned(p,f,opt){
 if(p.angle>=0||!reversed.has(f))return J.mesh(p,f,opt)
 const cam=J.camera({x:p.x,y:p.y,w:p.w,h:p.h,z:p.z,theta:-p.angle})
 c.save()
 c.translate(2*p.x,0);c.scale(-1,1)
 J.mesh(cam,reversed.get(f),opt)
 c.restore()
}
function pairAxes(t,p,axis,opt){
 if(p.angle>=.34)return J.axes(t,p,axis,opt)
 const u=E(p.angle,-.31,.34)
 const {alpha=1,zmax,exp}=opt
 scope(alpha,()=>{
   const off=-.135
   const x=p(-.5,-.5,off),y=p(.5,-.5,off)
   const branch=p(-.5,.5,off),end=p(.5,.5,off)
   line(...x,...y,W,2.9)
   line(...x,...branch,W,2.9,1-u)
   line(...y,...end,W,2.9,u)
   const root=p(-.5,.5-u,off),top=p(-.5,.5-u,1)
   line(...root,...top,W,2.87)
   at('em.ten'+exp,top[0]-3-108*E(136-top[1],0,57),Math.max(56,top[1]-49),35)
   for(const n of [0,zmax*.5,zmax]){
     const [x,y]=p(-.5,.5-u,n/zmax)
     line(x-9,y,x,y,W,2.47)
     label(n,x-20,y,32,W,1,{align:'right'})
   }
   for(const k of [-5,0,5]){
     const [a,b]=p(k/10,-.5,off)
     line(a,b,a,b+9,W,2.45);label(k,a,b+35,32,W)
     if(k===-5)continue
     for(const s of [-1,1]){
      const [l,r]=p(.5*s,k/10,off),vis=s===1?E(u,.7,1):1-E(u,0,.25)
      line(l,r,l+7*s,r+7,W,2.47,vis)
      label(k,l+20*s,r+28,32,W,vis)
     }
   }
   const [a,b]=p(.014,-.5,off)
   at('em.x',a,b+96,47)
   for(const s of [-1,1]){
    const vis=s===1?E(u,.62,1):1-E(u,0,.37)
    const [x,y]=p(.5*s,-.021,off)
    at('em.y',x+80*s,y+91,47,1,-1,0,vis)
   }
 })
}
function project(t,p,f,axis,q,zmax,exp,colour=0,entry=1){
 if(entry<=0)return
 const max=zmax*10**exp
 const tilt=E(q,.09,.45)
 const hidden=1-E(q,.32,.94)
 if(hidden>.001){
  pairAxes(t,p,axis,{zmax,exp,alpha:1-tilt,text:33,size:47})
  scope(hidden,()=>turned(p,f,{max,spectrum:colour,lift:entry,width:1.51}))
 }
 const ink=E(q,.44,1)
 overhead(p,ink)
 contours(p,f,E(q,.13,.9),{limit:max,width:3.92})
}
module.exports={fourth,single,normal,cut,contours,overhead,project,turned}
