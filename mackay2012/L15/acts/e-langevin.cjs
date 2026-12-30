'use strict'
// L15, slide 89. Points, angular changes and aspect ratio of the thin
// orbit are read off the original plot. The three local proposals below
// are the diagrams on the slide, sharing a common displacement scale.
const Q=require('./e-prediction.cjs')
const A=require('./e-extrapolation.cjs')
const net=require('./d-network.cjs')
const {c,mix,E,ramp,win,scope,local,at,letters,rule,line,arrow,disk,ring,stroke,ink,load,math,enter,underline,under,arrowPath,C,W,G,O,Y,B,R,L}=require('./ink.cjs')
async function init(){
 await Q.init()
 await load({
   'cf.-1.5':'-1.5','cf.-1':'-1',
   'el.target':[math`P^*(\mathbf{x})`,R],
   'el.Q':math`Q(\mathbf{x};\mathbf{x}^{(1)})`,
   'el.x':math`\mathbf{x}^{(1)}`,
   'el.d':[math`-\eta\mathbf{g}`,C],
   'el.eps':[math`\epsilon`,Y],
 })
}
const trail=[
 [713,73],[731,108],[772,169],[791,207],
 [766,193],[713,147],[676,118],[682,142],
 [722,199],[751,248],[738,248],[689,204],
 [642,166],[637,175],[708,282],[708,294],
 [665,260],[614,214],[598,208]
]
function orbit(t){
 local(1443,422,2.116,()=>{
   c.translate(-712,-155)
   const a=4045.79
   rule(t,565,297,565,16,a,a+1.54,W,1.44)
   rule(t,565,297,860,297,a+.39,a+1.73,W,1.44)
   for(let i=0;i<=6;i++){
    const x=565+i*295/6
    const b=a+1.11+.11*i
    rule(t,x,297,x,292,b,b+.25,W,1.16)
    at('cf.'+(-2+i*.5),x,311,16.9,t,b,b+.67)
   }
   for(let i=0;i<=5;i++){
    const y=297-281*i/5
    const b=a+1.02+.12*i
    rule(t,565,y,570,y,b,b+.29,W,1.19)
    at('cf.'+(-1.5+i*.5),539,y,16.5,t,b,b+.67)
   }
   c.beginPath()
   c.ellipse(762,129,149.17,4.25,-.851,.017,.017+6.28319*E(t,4047.27,4050.59))
   stroke(Y,1.69,E(t,4047.27,4047.84))
   rule(t,713,16,713,66,4061.18,4062.73,O,1.86,1,7.1)
   for(let i=0;i<trail.length;i++){
    const a=4062.66+(i<4?.79*i:2.37+.438*(i-3))
    const [x,y]=trail[i]
    if(i)rule(t,...trail[i-1],x,y,a-(i<4?.79:.438),a,O,1.99)
    const v=E(t,a-.032,a+.36)
    if(v<=0)continue
    if(i===trail.length-1){ring(x,y,3.26*v,Y,1.73);continue}
    for(const n of [-1,1])line(x-2.34*v,y-n*2.34*v,x+2.34*v,y+n*2.34*v,'#FF84B7',1.59)
   }
 })
}
function revisit(t){
 const k=E(t,4028.58,4032.47),u=E(t,4025.41,4027.89)
 const x=960-386*k
 if(u<1){
  c.save();c.beginPath();c.rect(50,400,1820,480);c.clip()
  scope(1-u,()=>Q.methods(t))
  c.restore()
 }
 Q.query(t,x,99+146*k,86-27*k)
 const {a,fn}=Q.avg(t,x,308+119*k,79-24*k,{mark:1-E(t,4053.91,4055.37),line:0})
 const s=E(t,4059.02,4061.9)
 letters('Monte Carlo',x+155*s,672-48*k,76-19*k,C,t,4027.08,4029.22)
 letters('Hamiltonian',393,624,57,L,t,4060.32,4062.19)
 underline(t,x,535,fn.at(-1).r-a[0].l,4054.98,4057.49,Y,4.18,win(t,4054.83,4059.64,.72))
 if(t>=4032&&t<4046.04)scope(win(t,4032.16,4045.69,1.45),()=>{
   net.fan(t,{x:1453,y:415,s:1.15,start:4032.21,span:2.58})
 })
 if(t>4045.18)orbit(t)
}
function ellipse(x,y,rx,ry,v,u=1){
 if(v<.001)return
 c.beginPath()
 c.ellipse(x,y,rx,ry,-Math.PI/4,-.2,-.2+6.28319*v)
 stroke(R,3.82,u)
}
function dashed(cx,cy,p){
 if(p<.001)return
 c.save();c.setLineDash([8.5,7.16])
 ring(cx,cy,58,Y,3.35,1,p)
 c.restore()
}
function proposals(t){
 const h1=win(t,4083.47,4087.77,.87)+win(t,4089.48,4092.03,.57)
 const h2=win(t,4087.04,4089.49,.47)+win(t,4091.67,4095.67,.85)
 const next=E(t,4095.39,4097.52)
 const g=1.96
 const centers=[381,962,1534]
 for(let i=0;i<3;i++){
   const ox=centers[i],oy=402-44*next
   const a=4072.33+.23*i
   const x=ox-73*g,y=oy+1.6
   const u=E(t,a+.95,a+2.01)
   const d=i?E(t,i===1?4076.3:4078.71,i===1?4078.04:4080.4):0
   const xx=x+17*g*d,yy=y+13*g*d
   ellipse(ox,oy,g*191,g*19,E(t,a,a+1.47))
   ellipse(ox,oy,g*116,g*10.1,E(t,a+.66,a+1.96))
   if(i!==1){
     const start=i===0?4075.51:4080.31
     const s=E(t,start,start+(i?1.15:1.58))
     dashed(xx,yy,s)
     const edges=i===0?[[-.67,-.742],[1,0],[0,1]]:[[-.44,-.898],[.995,-.1],[-.33,.945]]
     // In both diagrams the proposal arrows start from the
     // current point. Only the right proposal changes its centre.
     for(const [j,[dx,dy]] of edges.entries()){
        const q=start+.69+.297*j
        rule(t,x,y,xx+58*dx,yy+58*dy,q,q+.688,Y,3.83+(i===2?2.43*h2:0),1,12.61)
     }
   }
   if(i){
     const delta=i===1?h1:h2
     if(d>0){
      arrow(x,y,xx,yy,C,4.23+delta*2.56,Math.min(1,d*5),11.51+delta*2.3)
      disk(xx,yy,2.8,C,d)
     }
   }
   if(u>0)disk(x,y,8.17*u,W)
   const caption=['Dumb Metropolis','Gradient descent','Langevin'][i]
   letters(caption,centers[i],750-46*next,53,[W,C,Y][i],t,4074.36+.198*i,4077.34+.16*i)
   if(i===0){
     at('el.target',ox+31,132-26*next,45,t,4074.13,4075.79)
     at('el.Q',x-24,y-181,43,t,4076.32,4079.01)
     at('el.eps',x-28,y-96,44,t,4076.64,4077.56)
     at('el.x',x+71,y-82,40,t,4075.71,4076.94)
   }
   if(i===1)at('el.d',x-76,y+41,47,t,4077.2,4079.09)
   if(i===1)underline(t,centers[i],793-46*next,397,4083.4,4084.64,C,4.14,h1)
   if(i===2)underline(t,centers[i],793-46*next,216,4087.3,4088.63,Y,4.14,h2)
 }
 letters('accept / reject',centers[2],812,48,G,t,4096.24,4099.15)
}
function demo(t){A.panel(t,988,469,.979,undefined,{marks:true})}
function draw(t){
 if(t<4025.41)return Q.draw(t)
 if(t<4104.87)return enter(t,4071.89,4073.35,revisit,proposals)
 return enter(t,4104.87,4107.87,proposals,demo,-1)
}
module.exports={init,draw,demo,proposals}
