const {E,win,ramp,scope,letters,slant,mark,paint,move,layout,C,W,Y,R,G,V}=require('./ink.cjs')
const p=require('./g-law.cjs')
const open=require('./g-open.cjs')
const net=require('./g-factor.cjs')
const even=require('./g-even.cjs')
const bias=require('./g-bias.cjs')
const channel=require('./g-channel.cjs')
const bayes=require('./g-bayes.cjs')
const resume=require('./g-resume.cjs')
async function init(){
 await p.init();await open.init();await net.init();await bias.init();await channel.init();await resume.init()
}
const max=(...xs)=>Math.max(0,...xs)
function prior(t){
 const raised=E(t,4767.7,4774.08)
 open.transition(t)
 open.prompt(t,raised)
 let read=p.groups.map((g,k)=>win(t,4755.35+3.53*k,4759.29+3.53*k,1.36))
 const flash=Array.from({length:7},(_,i)=>{
   const j=[1,2,3,7].indexOf(i+1)
   return j<0?0:win(t,4735.12+j*2.74,4738.13+j*2.74,.973)
 })
 const beta=win(t,4860.29,4863.74,.648)+win(t,4880.13,4882.08,.569)
 const pm=win(t,4872.64,4875.26,.646)
 const h=E(t,4848.23,4851.33)
 const lower=E(t,4857.48,4865.58)
 const stop=1-E(t,4888.98,4893.59)
 const clear=E(t,4862.65,4863.63)
 scope(stop,()=>p.conditions(t,960+412*raised,534-78*raised+42*h+116*lower,
       66-2*raised,{pm,flash,beta,hideVec:clear}))
 for(let i of [1,2,3,5])flash[i-1]=max(flash[i-1],net.emphasis(t,i))
 read=read.map((v,j)=>max(v,net.highlighted(t,j)))
 const eq=p.law(t,0,960,390-244*raised,1647-180*raised,{start:4716.49,end:4723.67,read,flash,beta})
 even.match(t,eq);even.mass(t)
 return eq
}
function draw(t){
 if(t>=5236.07)resume.draw(t)
 if(t>=5236.412)return
 if(t>=5070.87){scope(1-E(t,5235.91,5236.412),()=>bayes.draw(t));return}
 if(t>=4960.42){even.mass(t);bias.draw(t);return}
 prior(t)
 if(t>=4774.76){
  const shrink=E(t,4923.85,4928.4)
  net.graph(t,476,583-46*shrink,.968-.10*shrink)
 }
}
module.exports={init,draw}
