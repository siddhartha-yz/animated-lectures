'use strict'
// pp.122–125. Keep the two percepts intact for the class. The only
// hint is the teacher's real pointer to the ear at 5048–5050.
const prev=require('./f-applications.cjs')
const F=require('./f-regression.cjs')
const M=require('./f-maps.cjs')
const H=require('./e-langevin.cjs')
const N=require('./d-network.cjs')
const D=require('./d-functions.cjs')
const Target=require('./d-regression.cjs')
const P=require('./b-surface.cjs')
const Brain=require('./a-brain.cjs')
const Recall=require('./a-memory.cjs')
const regions=require('./f-smudges.cjs')
const {c,E,win,mix,clamp,local,Path2D,shape,face,box,scope,rule,stroke,disk,ring,letters,at,arrowPath,enter,underline,ink,C,G,L,Y,O,W}=require('./ink.cjs')

function silhouettes(){
 const path=new Path2D()
 for(const xy of regions){
  const n=xy.length
  path.moveTo(.77*xy[0]+.23*xy[2],.77*xy[1]+.23*xy[3])
  for(let j=0;j<n;j+=2){
    const x=xy[j],y=xy[j+1],X=xy[(j+2)%n],Y0=xy[(j+3)%n]
    path.lineTo(.23*x+.77*X,.23*y+.77*Y0)
    const xx=xy[(j+4)%n],yy=xy[(j+5)%n]
    path.quadraticCurveTo(X,Y0,.77*X+.23*xx,.77*Y0+.23*yy)
  }
  path.closePath()
 }
 return path
}
const hex=[[207,214],[444,77],[673,211],[673,507],[432,642],[208,512]]
function rosette(){
 const border=new Path2D('M'+hex.map(v=>v.join(' ')).join('L')+'Z')
 const shape=new Path2D()
 // Three superimposed square lattices. Fit a common origin and
 // pitch using the centres on p.124, then clip the union once.
 for(let k=0;k<3;k++){
   const theta=k*Math.PI/6
   const C=Math.cos(theta),S=Math.sin(theta)
   for(let i=-29;i<=29;i++)for(let j=-29;j<=29;j++){
     const X=i*C-j*S,Y=i*S+j*C
     const x=435.59+10.82*X+.009*Y,y=356.85+.018*X+10.825*Y
     if(x<203||x>677||y<72||y>645)continue
     if(Math.abs(y-358)+.58*Math.abs(x-440)>300)continue
     shape.moveTo(x+1.702,y)
     shape.arc(x,y,1.702,0,2*Math.PI)
     shape.closePath()
   }
 }
 return {border,shape}
}
let dog,field
async function init(){
 await prev.init()
 await P.init()
 await Recall.init()
 if(!dog)dog=silhouettes()
 if(!field)field=rosette()
}
function reminders(t){
 const u=E(t,4974.07,4975.46)
 M.gaussian(t,{x:960-418*u,y:422,s:663-54*u,add:1,clean:true,zoom:1})
 if(u>.001)scope(u,()=>local(1379,431,.94,()=>{
   c.translate(-1534,-433)
   c.beginPath();c.rect(1252,42,562,805);c.clip()
   H.proposals(4101)
 }))
}
function neural(t){
 const v=E(t,4981.41,4984.01)
 const q=E(t,4991.44,4994.05)
 const hide=E(t,5001.88,5007.73)
 const toward=E(t,5017.43,5020.23)

 const w=1-E(t,4984.83,4986.92)
 const scale=.824-.065*q
 const x=537-454*toward
 if(toward<1)scope(1-toward,()=>{c.beginPath();c.rect(48,0,1824,886);c.clip();local(x,433,scale,()=>{
   c.translate(-655,-436)
   D.chart.grid(t)
   scope(1-hide,()=>F.family(t,D.chart,{mean:q,std:E(t,4993.05,4995.56),grid:false,marks:false,cursor:false}))
   for(let i=0;i<5;i++)Target.target(t,D.chart,i,-2,1.15)
 })})
 if(w>.001)scope(w,()=>local(1423,426,.673,()=>{
   c.translate(-960,-448)
   const r=.844*(1-v)
   const f=P.camera(960,461,1,r)
   P.coordinates(t,f,1,r)
   P.mesh(t,f,P.B0)
   P.levels(t,f,P.B0)
 }))
 const a=1-E(t,4996.51,5000.87)
 if(a>.001)scope(a,()=>N.fan(t,{x:1434,y:443,s:1.187,start:4986.34,span:4.13}))
 // No Gaussian-process curves were presented. Withdraw the twelve
 // sampled neural nets before he names the other family of models.
 letters('Gaussian processes',1426,428,71,Y,t,5008.39,5011.19,(1-E(t,5016.37,5018.11)))
 underline(t,1426,488,542,5012.99,5014.78,Y,4.49,win(t,5012.76,5016.41,1.12))
 if(toward>.001)Brain.brain(t,1438-478*toward,426,866,5017.97,5021.68)
}
const waypoints=[
 [5047.60,41,502],[5047.68,129,388],[5047.76,189,351],[5047.84,231,340],[5048.08,232,340],
 [5048.24,301,315],[5048.40,305,310],[5048.55,316,286],[5048.71,328,278],[5048.88,337,260],
 [5049.12,338,252],[5049.44,341,249],[5050.72,342,249],[5050.8,342,326],[5050.96,349,395],[5051.12,357,425]
]
function pointer(t){
 const u=win(t,5047.79,5050.95,.178)
 if(!u)return
 for(let k=1;k<waypoints.length;k++){
  const [a,x,y]=waypoints[k-1],[b,X,Y0]=waypoints[k]
  if(t>b)continue
  const p=clamp((t-a)/(b-a))
  // Map the arrow *tip*, not the centre of its white interior.
  const tx=2.9+(mix(x,X,p)-4.12-183)*444/353
  const ty=1.7+(mix(y,Y0,p)-6.72-92)*353/306
  local(tx,ty,.554,()=>shape('M0 0L5 28L12 20L25 21Z',Y,'#151B26',2.02,1,u))
  break
 }
}
const paper='#F3F7FB',soot='#030407'
function animal(t){
 local(960,442,2.154,()=>{
   c.translate(-225.5,-179)
   box(-6,-6,463,370,paper)
   c.fillStyle=soot
   c.fill(dog,'evenodd')
   pointer(t)
 })
}
function dots(t){
 local(960,438,1.432,()=>{
   c.translate(-440,-359)
   c.fillStyle=paper;c.fill(field.border)
   c.clip(field.border)
   c.fillStyle=soot;c.fill(field.shape)
 })
}
function experiment(t){
 // The second pattern is seen as a whole. Successively drawing its
 // hidden lattices would give away the very perception being tested.
 if(t<5059.97)return animal(t)
 enter(t,5059.97,5061.38,animal,dots,1)
}
function memory(t){
 const p=E(t,5085.31,5087.02)
 const y=367-83*p
 Recall.iris(t,659,y,181,5081.19,5084.01)
 letters('Shaken,',661,y+258,76,W,t,5082.67,5084.21)
 letters('not…',661,y+339,76,W,t,5084.24,5085.46)
 Recall.iris(t,1258,y,162,5082.49,5084.86,true)
 at('a.049',1258,y+284,119,t,5085.12,5087.09)
 letters('Content-addressable memory',960,773,72,C,t,5085.96,5089.32)
 underline(t,681,842,565,5090.26,5092.65,C,4.05,win(t,5090.18,5093.28,.71))
}
function draw(t){
 if(t<4972.43)return prev.draw(t)
 if(t<4976.58)return enter(t,4972.43,4973.79,prev.draw,reminders,-1)
 if(t<5026.02)return enter(t,4976.58,4978.24,reminders,neural,-1)
 if(t<5081.02)return enter(t,5026.02,5027.61,neural,experiment,1)
 enter(t,5081.02,5082.86,experiment,memory,1)
}
module.exports={init,draw,memory,animal,dots}
