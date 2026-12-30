'use strict'
// p.30 gnuplot, in the actual coordinates of pp.32, 34–37.
// These same functions drive sections, hatching, samples and the product.
// expm1 makes the wide-tail limit well behaved.
const {c,scope,E,mix,math,load,at,rule,line,stroke,disk,label,rgb,letters,ink,under,G,C,W,B,Y,L,V,T,O,R}=require('./chalk.cjs')
const M=require('./window.cjs')
const lambda=[2,5,10],data=[3,5,12]
const hues=[R,O,Y],points=[C,'#509CFF','#D381FF']
const density=(x,l,a=1,b=20)=>x<a||x>b||l<=0?0:Math.exp(-(x-a)/l)/(-l*Math.expm1(-(b-a)/l))
const product=(l,xs=data)=>xs.reduce((q,x)=>q*density(x,l),1)
function peak(avg){
 if(avg>=10.5)return Infinity
 let l=.000001,r=1e5
 for(let i=0;i<75;i++){
  const m=(l+r)/2
  if(1+m-19/Math.expm1(19/m)<avg)l=m
  else r=m
 }
 return (l+r)/2
}
const maxima=data.map(peak),mode=peak((3+5+12)/3)
async function init(){
 await M.init()
 const D={
  'cp.P':math`P(x\mid\lambda)`,'cp.L':math`P(\{x\}\mid\lambda,H)`,
  'cp.1':['1',W],'cp.λ2':[math`\lambda=2`,Y],
  'cp.int':[math`\int_a^b P(x\mid\lambda)\,\mathrm{d}x=1`,W],
  'cp.lambda':[math`\lambda`,Y],
  'cp.product':[math`P(\{x\}\mid\lambda)`,T],
  'cp.3,5,12':[math`\{3,\,5,\,12\}`,C],
  'cp.stripe':[math`\lambda\simeq 2`,Y],
  'cp.peak':[math`\lambda\approx 2`,C]
 }
 for(let j=0;j<3;j++){
  D['cp.pred'+j]=[math`P(x\mid\lambda=`+lambda[j]+')',hues[j]]
  D['cp.like'+j]=[math`P(x=`+data[j]+math`\mid\lambda)`,points[j]]
  D['cp.x'+j]=['x='+data[j],points[j]]
  D['cp.λ'+j+'label']=[math`\lambda=`+lambda[j],hues[j]]
  D['cp.p'+j]=['P('+data[j]+math`\mid\lambda)`,points[j]]
  D['cp.n'+j]=[''+data[j],points[j]]
  D['cp.v'+j]=[''+lambda[j],hues[j]]
 }
 D['cp.flat']=[math`P(x\mid\lambda=10)`,G]
 await load(D)
}
const interp=(from,to,u)=>from.map((x,j)=>mix(x,to[j],u))
const FRAME=[222,734,1116,548],TWO=[201,637,632,347],OTHER=[1096,637,638,347]
function geometry(rect,kind,options={}){
 const [x,y,w,h]=rect,log=options.log??(kind!=='pred')
 const xmin=options.xmin??(kind==='pred'?1:log?.3:0)
 const xmax=options.xmax??(kind==='pred'?20:log?140:20)
 const max=options.max??(kind==='pred'?.5:kind==='like'?.2:.00035)
 const map=v=>log?Math.log(v/xmin)/Math.log(xmax/xmin):(v-xmin)/(xmax-xmin)
 const val=u=>log?xmin*Math.pow(xmax/xmin,u):mix(xmin,xmax,u)
 const X=v=>x+w*map(v),Y=z=>y-h*z/max
 return {x,y,w,h,log,xmin,xmax,max,kind,map,val,X,Y,small:w<810}
}
function axes(t,p,a,d=1.35,opts={}){
 const {x,y,w,h,kind,map,val,log,xmin,xmax,max,X,Y:yy,small}=p
 const s=opts.text??(small?31:36)
 const tail=opts.tail??Math.max(40,w*.049)
 const h0=opts.h0??27
 M.axes(t,[x,y,w+tail,h+h0],a,a+d,W,13)
 const u=E(t,a+d*.58,a+d*1.47)*(opts.ticks??1)
 const v=opts.letters??1
 if(u>.001){
  const xticks=opts.xticks??(kind==='pred'?[1,5,10,15,20]:log?[1,10,100]:[0,5,10,15,20])
  for(const k of xticks){
   if(k<xmin||k>xmax)continue
   line(X(k),y-7,X(k),y+8,W,2.62,u)
   label(k,X(k),y+s*1.17,s,W,u)
  }
  const yticks=opts.yticks??(kind==='pred'?(small?[.1,.3,.5]:[.1,.2,.3,.4,.5]):kind==='like'?(small?[.1,.2]:[.05,.1,.15,.2]):[.0001,.0002,.0003])
  for(const k of yticks){
   if(k>max)continue
   line(x-7,yy(k),x+6,yy(k),W,2.54,u)
   label(String(k),x-19,yy(k),s,W,u,{align:'right'})
  }
  if(log&&opts.minors!==false){
   for(let i=-2;i<=2;i++)for(let j=2;j<10;j++){
    const z=j*10**i;if(z<xmin||z>xmax)continue
    line(X(z),y,X(z),y-6,W,1.72,u*.85)
   }
  }
 }
 at(kind==='pred'?'win.x':'win.λ',x+w+tail+15,y+s*.97,opts.size??(small?45:51),t,opts.write??a+d,opts.end??a+d*1.52,v)
}
function point(t,p,x,z,a,b,col,r=7,u=1){
 const v=E(t,a,b)
 if(v>.001&&u>.001)disk(p.X(x),p.Y(z),r*v,col,u)
}
function graph(t,p,f,a,b,col,width=5,u=1){
 if(t<=a||u<.001)return
 const q=E(t,a,b),n=Math.max(120,Math.ceil(p.w*q/4.5))
 c.beginPath()
 for(let k=0;k<=n;k++){
  const v=k*q/n,x=p.x+p.w*v,y=p.Y(f(p.val(v)))
  if(!k)c.moveTo(x,y)
  else c.lineTo(x,y)
 }
 stroke(col,width,u)
}
function graphSeries(t,p,begin,dt,span,options={}){
 const {colors=p.kind==='pred'?hues:points,alpha=[1,1,1],widths=[5,5,5]}=options
 for(let j=0;j<3;j++){
  const a=Array.isArray(begin)?begin[j]:begin+j*dt
  if(t<=a||alpha[j]<.001)continue
  const f=p.kind==='pred'?x=>density(x,lambda[j]):l=>density(data[j],l)
  graph(t,p,f,a,a+(Array.isArray(span)?span[j]:span),colors[j],widths[j],alpha[j])
 }
}
function guide(t,p,value,a,b,col,u=1,w=3.52,h=1){
 rule(t,p.X(value),p.y,p.X(value),p.y-h*p.h,a,b,col,w,u)
}
function legend(t,kind,x,y,s,a,dt=1.27,options={}){
 const alpha=options.alpha??[1,1,1],dist=options.dist??s*2.09,d=options.d??1.76
 for(let j=0;j<3;j++){
  const A=Array.isArray(a)?a[j]:a+j*dt
  const id=options.ids?.[j]??('cp.'+kind+j)
  at(id,x,y+j*dist,s,t,A,A+d,alpha[j])
 }
}
function shade(t,p,j,a,b,col,alpha=.25,opts={}){
 // Clip the crosshatching to the analytic density. In particular, the
 // steep curve never goes negative as it does in the hurried chalk sketch.
 const depth=E(t,a,b)
 if(depth<.001)return
 const {x,y,w,h,X,Y}=p
 const m=Y(density(1,lambda[j]))
 c.save();c.beginPath();c.moveTo(X(1),y)
 for(let k=0;k<=210;k++){
  const v=1+19*k/210
  c.lineTo(X(v),Y(density(v,lambda[j])))
 }
 c.lineTo(X(20),y);c.closePath();c.clip()
 scope(depth*alpha,()=>{c.fillStyle=col;c.fillRect(x,y-h-2,w,h+4)})
 const step=opts.step??29
 c.beginPath()
 for(let l=-h;l<=w+h;l+=step){
  const u=E(depth,Math.max(0,.83*l/w),Math.max(0,.83*l/w)+.16)
  if(u<.001)continue
  const dir=opts.reverse?1:-1
  c.moveTo(x+l,y);c.lineTo(x+l+(y-m)*.54*u*dir,y-(y-m)*u)
 }
 stroke(col,2.55,.74)
 c.restore()
}
function strip(t,x,y,w,h,a,dt=1.04,opts={}){
 M.strip(t,[x,y,w,h],a,dt)
 const alphas=opts.alpha??[1,1,1]
 const s=opts.size??42
 for(let j=0;j<3;j++){
  const z=x+(data[j]-1)/19*w
  const begin=opts.times?.[j]??(a+.3*dt+j*.41)
  M.cross(t,z,y+h*.5,opts.radius??9,begin,begin+.57,points[j],alphas[j])
  if(opts.values!==false)at('cp.n'+j,z,y-s*.97,s,t,begin+.14,begin+.79,alphas[j])
 }
 const u=opts.ends??1
 at('cg.a1',x+17,y+h+51,s,t,a,a+1.2,u)
 at('cg.b20',x+w-25,y+h+51,s,t,a+.25,a+1.69,u)
}
module.exports={init,geometry,axes,point,graph,graphSeries,guide,legend,shade,strip,lambda,hues,data,points,maxima,mode,density,product,peak,interp,FRAME,TWO,OTHER}
