const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
// Both visible sheets on p20 are views of p36. Coupling J=1, zero field.
// A grid in the two Bernoulli probabilities, not in their natural parameters.
const entropic=p=>p<=0?0:p*Math.log(p)
function free(u,v,beta){
 return -beta*(2*u-1)*(2*v-1)+entropic(u)+entropic(1-u)+entropic(v)+entropic(1-v)
}
// Orthographic view from the q1=0,q2=0 corner. Cells back-to-front.
function camera(cx,cy,size,angle=.515,tilt=.49,z=.96,floor=-1.8,roof=1.4){
 const co=Math.cos(angle),si=Math.sin(angle),ct=Math.cos(tilt),st=Math.sin(tilt)
 const proj=(u,v,F)=>{
   const X=u-.5,Y=v-.5
   return [cx+size*(X*co-Y*si),cy-size*((X*si+Y*co)*st+z*ct*((F-floor)/(roof-floor)-.5))]
 }
 return {proj,cx,cy,size,angle,tilt,z,floor,roof}
}
function axis(t,p,a,front=false,width=2,col=B,alpha=.8){
 const {proj,floor,roof}=p
 const lines=front?[[[0,0,0],[1,0,0]],[[0,0,0],[0,1,0]]]:[
 [[0,0,0],[0,0,1]],[[1,0,0],[1,0,1]],[[0,1,0],[0,1,1]],[[1,1,0],[1,1,1]],
 [[0,1,0],[1,1,0]],[[1,0,0],[1,1,0]],[[0,0,1],[1,0,1]],[[0,0,1],[0,1,1]],[[0,1,1],[1,1,1]],[[1,0,1],[1,1,1]]]
 const pt=([x,y,h])=>proj(x,y,h?roof:floor)
 for(let i=0;i<lines.length;i++){
  const b=a+i*.058
  rule(t,...pt(lines[i][0]),...pt(lines[i][1]),b,b+.91,col,width,alpha)
 }
}
function mesh(p,beta=1.4,n=23,pen=1.7,progress=1,sunken=0){
 if(progress<=0)return
 const {proj,floor,roof}=p
 const q=Array.from({length:n+1},(_,i)=>i/n)
 const rows=q.map(u=>q.map(v=>{
   const h=free(u,v,beta)
   const z=(h-floor)/(roof-floor)
   const k=E(progress,.58*(1-(u+v)/2),.42+.58*(1-(u+v)/2))
   return {u,v,h,z,k,pt:proj(u,v,mix(floor,h,k*(1-sunken)))}
 }))
 c.save()
 for(let i=n-1;i>=0;i--)for(let j=n-1;j>=0;j--){
  const f=[rows[i][j],rows[i+1][j],rows[i+1][j+1],rows[i][j+1]]
  if(f[2].k<.001)continue
  c.beginPath();c.moveTo(...f[0].pt);for(let k=1;k<4;k++)c.lineTo(...f[k].pt);c.closePath()
  const u=clamp(f[2].k*4)
  scope(u,()=>{
   c.fillStyle='#000000';c.fill()
   c.strokeStyle=rgb('#FFF574','#FE982F',clamp((f[1].z+f[3].z)*.56));c.lineWidth=pen;c.stroke()
  })
 }
 c.restore()
}
module.exports={camera,free,mesh,axis}
