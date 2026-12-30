'use strict'
// 32×32 lattice on two log-lambda axes, in the order printed on p.63.
// Projection is orthographic. The mesh is a graph of a function and
// the view may turn in the first quadrant. Paint in depth order, pairing
// the rising front with the falling back, not a billboard or an image.
const {c,E,mix,scope,math,load,at,label,rule,line,stroke,rgb,C,T,W,Y,O,L,R}=require('./board.cjs')
const lim=Math.log(100)
async function init(){
 const dic={
   'em.x':[math`\log\lambda_1`,Y],'em.y':[math`\log\lambda_2`,O],
   'em.log1':[math`\log\lambda_1`,W],'em.log2':[math`\log\lambda_2`,W],
 }
 for(let e=-7;e<=-1;e++)dic['em.ten'+e]=[math`\times 10^{`+e+'}',W]
 await load(dic)
}
function camera(o={}){
 const {x=1088,y=530,w=833,h=239,z=286,theta=.54}=o
 const u=Math.cos(theta),v=Math.sin(theta)
 const p=(a,b,t=0)=>[x+w*(u*a+v*b),y+h*(v*a-u*b)-z*t]
 p.x=x;p.y=y;p.w=w;p.h=h;p.z=z;p.angle=theta
 return p
}
const cold=['#103E72','#1C5699','#3471C5','#26BCCD','#21D192','#F2DD36','#FF8B2A','#FE4852']
const hot=['#67B6F9','#43B5FA','#5CE1FC','#3DEBC9','#85F9A5','#FFF789','#FFE187','#FF9E98']
const floor=['#0C3064','#10427D','#14518D','#12629A','#1174A5','#1285AB','#1696AE','#1CABB1']
function gradient(palette,z){
 const s=(palette.length-1)*Math.min(.9999,Math.max(0,z)),j=Math.floor(s)
 return rgb(palette[j],palette[j+1],s-j)
}
const lut=[[],[]]
for(let q=0;q<2;q++)for(let i=0;i<96;i++)for(let j=0;j<32;j++){
 const h=i/95,u=j/31
 const front=rgb(gradient(floor,.95*u),rgb('#BD4020','#FFAA1C',u),Math.min(1,h*2.48))
 const mesh=rgb('#51BDE7','#FFF389',Math.min(1,.08+3.9*h))
 const colour=rgb(gradient(cold,Math.sqrt(h)),gradient(hot,Math.sqrt(h)),.34*u)
 lut[q].push([rgb(front,colour,q),rgb(mesh,gradient(hot,Math.sqrt(h)),q)])
}
function mesh(p,field,opt={}){
 const {progress=1,lift=1,max=field.peak,spectrum=0,width=1.36,span=lim/10,
       ustep=1,paint=true,border=true,origin=0,clear=false}=opt
 if(progress<=0)return
 const z=field.z,n=31
 const X=new Float64Array(1024),Y0=new Float64Array(1024),heights=new Float64Array(1024)
 let bound=0
 for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
  const k=j*32+i
  heights[k]=z[k]/max
  const v=p((2*i/n-1)*span,(2*j/n-1)*span,origin+heights[k]*lift)
  X[k]=v[0];Y0[k]=v[1]
  bound=Math.max(bound,heights[k])
 }
 const threshold=(n*2-1)*progress
 const a=Math.cos(p.angle),b=Math.sin(p.angle)
 const size=p.z*n/(2*span*Math.max(1,p.w))
 const degree=1-E(p.h/p.w,.55,.96)
 c.save()
 c.lineCap='round';c.lineJoin='round';c.lineWidth=width
 for(let j=n-1;j>=0;j--)for(let i=0;i<n;i++){
  if(i+n-1-j>=threshold)continue
  const k=j*32+i,q=k+1,r=k+33,s=k+32
  const h0=heights[k],h1=heights[q],h2=heights[r],h3=heights[s]
  const height=(h0+h1+h2+h3)*.25
  const du=size*lift*(h1-h0+h2-h3)*.5
  const dv=size*lift*(h3-h0+h2-h1)*.5
  const light=(.36+(.38-du*.62+dv*.43)/Math.sqrt(1+du*du+dv*dv))
  const back=(-du*b+dv*a)*degree+p.h/p.w<0
  const at=Math.min(95,Math.round(height*95))*32+Math.min(31,Math.max(0,Math.round(light*31)))
  let [fill,edge]=lut[spectrum>.999?1:0][at]
  if(spectrum>0&&spectrum<.999){fill=rgb(fill,lut[1][at][0],spectrum);edge=rgb(edge,lut[1][at][1],spectrum)}
  if(back&&spectrum<.001){fill='#168B77';edge='#73FBC2'}
  c.beginPath()
  c.moveTo(X[k],Y0[k]);c.lineTo(X[q],Y0[q]);c.lineTo(X[r],Y0[r]);c.lineTo(X[s],Y0[s]);c.closePath()
  if(paint){
   c.fillStyle=clear?'#000000':fill
   c.fill()
  }
  if(width>0){
   c.strokeStyle=edge
   if(ustep===1)c.stroke()
   else{
    c.beginPath()
    if(j%ustep===0){c.moveTo(X[k],Y0[k]);c.lineTo(X[q],Y0[q])}
    if(i%ustep===0){c.moveTo(X[k],Y0[k]);c.lineTo(X[s],Y0[s])}
    c.stroke()
   }
  }
 }
 if(border&&progress>=.999){
  const front=idx=>{
   c.beginPath()
   for(let i=0;i<=n;i++){
    const k=idx(i)
    if(i)c.lineTo(X[k],Y0[k]);else c.moveTo(X[k],Y0[k])
   }
   c.strokeStyle=spectrum>.5?'#95C6FF':'#79E5E4';c.lineWidth=Math.max(1.85,width)
   c.stroke()
  }
  front(i=>i)
  front(i=>i*32+31)
 }
 c.restore()
 return {p,X,Y:Y0,heights,bound}
}
function section(p,data,which=1,opt={}){
 const {h=1,normal=0,col=which===1?Y:O,offset=0,alpha=1,width=4.1,
      span=lim/10,progress=1}=opt
 const max=Math.max(...data)
 if(max<=0||alpha<=0||progress<=0)return
 c.beginPath()
 for(let i=0;i<32;i++){
  const s=(2*i/31-1)*span,z=data[i]/max*h+offset
  const [x,y]=which===1?p(s,normal,z):p(normal,s,z)
  if(i)c.lineTo(x,y);else c.moveTo(x,y)
  if(i>=progress*31)break
 }
 stroke(col,width,alpha)
}
function edge(p,opt={}){
 const {progress=1,col=W,width=3.46,level=0}=opt
 if(progress<=0)return
 const f=progress*4
 const v=[p(-.5,.5,level),p(.5,.5,level),p(.5,-.5,level),p(-.5,-.5,level),p(-.5,.5,level)]
 c.beginPath()
 c.moveTo(...v[0])
 for(let i=0;i<4;i++)if(i<f)c.lineTo(mix(v[i][0],v[i+1][0],Math.min(1,f-i)),mix(v[i][1],v[i+1][1],Math.min(1,f-i)))
 stroke(col,width)
}
// For the full graph only. Small-multiple views draw their own labels.
// Ticks are in natural logs, not the 0.01, 1, 100 labels of the 1D plot.
function axes(t,p,start=0,opt={}){
 const {duration=.94,offset=-.135,xticks=[-5,0,5],yticks=xticks,zmax=4,exp=-5,
    zticks=[0,zmax*.5,zmax],text=32,size=46,letters=true,alpha=1}=opt
 if(t<start||alpha<.001)return
 const a=p(-.5,-.5,offset),b=p(.5,-.5,offset),d=p(.5,.5,offset),top=p(-.5,-.5,1)
 const u=E(t,start+duration*.29,start+duration)
 scope(alpha,()=>{
  rule(t,...a,...b,start,start+duration*.63,W,2.9)
  rule(t,...b,...d,start+duration*.35,start+duration,W,2.9)
  rule(t,...a,...top,start,start+duration*.78,W,2.82)
  for(const k of xticks){
   const [x,y]=p(k/10,-.5,offset)
   line(x,y,x-4,y+9,W,2.5,u);label(k,x-14,y+text*.98,text,W,u)
  }
  for(const k of yticks){
   if(k===-5)continue
   const [x,y]=p(.5,k/10,offset)
   line(x,y,x+8,y+8,W,2.5,u);label(k,x+23,y+text*.77,text,W,u)
  }
  for(const k of zticks){
   const [x,y]=p(-.5,-.5,k/zmax)
   line(x-9,y,x,y,W,2.5,u);label(+k.toFixed(2),x-20,y,text,W,u,{align:'right'})
  }
  if(exp)at('em.ten'+exp,Math.max(150,top[0]-6),top[1]-47,size*.77,t,start+duration*.49,start+duration*1.36)
  if(letters){
   const x=p(.02,-.5,offset),y=p(.5,.032,offset)
   at('em.x',x[0]-1.1*text,x[1]+text*3.02,size,t,start+duration*.64,start+duration*1.56)
   at('em.y',y[0]+text*2.14,y[1]+text*2.96,size,t,start+duration,start+duration*1.82)
  }
 })
}
module.exports={init,lim,camera,mesh,section,axes,edge}
