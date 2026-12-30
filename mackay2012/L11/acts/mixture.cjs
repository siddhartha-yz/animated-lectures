'use strict'
// pp.52–71. These examples use an untruncated exponential. The previous
// [1,20] window and its normalising constant no longer enter the plots.
// Four marker abscissae read from p.52. The second row is digitised, not
// printed source data: p.57 counts, overlaid marks, t=3572 wide view and
// the t=3577 peak set the locations and the overall scale to plot accuracy.
// Never annotate individual coordinates as exact values in these two sets.
const sets=[
 [.2,.9,1.1,1.5],
 [.004,.004,.056,.082,.082,.134,.186,.186,.212,.238,.251,.433,.433,.835,.056,
  1.01,1.069,1.095,1.251,1.562,2.095,2.147,2.614,3.472,3.562,3.588,3.9,4.705,5.186,11.744],
 // Exact values and order from p.71, including the leading 0.64.
 [.64,.016,.100,.050,3.09,2.14,.200,7.10]
]
// The ordinate of a drawn marker is jitter, not a measured quantity.
// Give the coincident marks a small separation normal to the baseline.
const jitters=[
 [21,1.5,15,39],
 [7,2,14,18,9,1.5,16.5,11,8.5,1.5,19,11.5,0,6.5,5,6,4.5,13,14,6.5,3.5,9,17.5,13,5.5,7,15.5,5.5,16.5,15.5],
 [19.5,21,5,2.5,12.5,28,23,20.5]
]
const sum=xs=>xs.reduce((z,x)=>z+x,0)
const density=(x,l)=>l<=0?0:Math.exp(-x/l)/l
const likelihood=xs=>{
 const n=xs.length,s=sum(xs)
 return n===0?l=>1:l=>l<=0?0:Math.exp(-s/l-n*Math.log(l))
}
const logs=n=>Array.from({length:n},(_,i)=>10**(-2+4*i/(n-1)))
const log32=logs(32),log390=logs(390)
function single(xs){
 const f=likelihood(xs),ys=log390.map(f)
 const peak=Math.max(...ys),ml=log390[ys.indexOf(peak)]
 return {xs,f,peak,ml,evidence:sum(ys)/log390.length}
}
const fitted=sets.map(single)
const flags=k=>k.toString(2).padStart(8,'0').split('').map(Number)
// A 32 by 32 discrete likelihood field. Code 11111111 depends only on
// lambda one (p.64, t=3778 correction); 00000000 only on lambda two.
// The normalisation is carried across all 256 planes, never separately.
function field(xs){
 const data=[],all=new Float64Array(1024),labelMass=[]
 for(let k=0;k<256;k++){
  const bits=flags(k)
  const a=xs.filter((x,j)=>bits[j]===1),b=xs.filter((x,j)=>bits[j]===0)
  const f=likelihood(a),g=likelihood(b)
  const u=log32.map(f),v=log32.map(g),z=new Float64Array(1024)
  let peak=0,mass=0
  for(let j=0;j<32;j++)for(let i=0;i<32;i++){
   const p=j*32+i,h=u[i]*v[j]
   z[p]=h
   if(h>peak)peak=h
   all[p]+=h/256
   mass+=h
  }
  labelMass.push(mass)
  data.push({bits,k,a,b,f,g,u,v,z,peak,mass})
 }
 const total=sum(labelMass),posterior=labelMass.map(m=>m/total)
 const peak=Math.max(...all),arg=all.indexOf(peak)
 const a=log32[arg%32],b=log32[Math.floor(arg/32)]
 const ml=[Math.min(a,b),Math.max(a,b)]
 // Optional continuous evaluation for drawing contours on a finer mesh.
 const f=(u,v)=>xs.reduce((p,x)=>p*(density(x,u)+density(x,v))/2,1)
 return {xs,data,all,z:all,peak,posterior,ml,evidence:total/(256*1024),f}
}
const third=field(sets[2])
if(Math.abs(third.evidence-1.3994e-5)>1e-9||Math.abs(fitted[2].evidence-5.4555e-7)>1e-11||
 Math.abs(third.ml[0]-.080025)>.000001||Math.abs(third.ml[1]-2.8289)>.00005||
 third.posterior[114]<.218||Math.abs(third.posterior[114]-third.posterior[141])>1e-9)throw Error('p.71 calibration')
module.exports={sum,sets,jitters,log32,log390,flags,density,likelihood,fitted,single,field,third}
