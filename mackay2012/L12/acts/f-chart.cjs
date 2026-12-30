// L12 pp.56–62. Coordinates are the two physical quantities in the experiment.
// The log ordinate, likelihood mesh and level sets use the same sigma mapping.
const {c,W,C,B,Y,V,R,G,K,load,mark,M,line,along,scope,mix,E,ramp,clamp,stroke,letters,rgb}=require('./ink.cjs')
const {asterisk}=require('./c-chart.cjs')
const tau=Math.PI*2
const five=[.30,.77,1.02,1.31,1.6]
const thirteen=[-.27,-.01,.10,.31,.706,1.07,1.16,1.20,1.25,1.30,1.33,1.37,1.65]
const U=s=>Math.log10(s/.18),S=u=>.18*10**u
const ticks=[-.5,0,.5,1,1.5,2,2.5]
function density(xs){
 const n=xs.length,mean=xs.reduce((l,r)=>l+r,0)/n
 const ss=xs.reduce((v,x)=>v+(x-mean)**2,0),h=n===5?0:.03
 const log=(m,s)=>-(ss+n*(m-mean)**2+h)/(2*s*s)-h*m*m/2-(n+h)*Math.log(s)
 const top=s=>n*mean/(n+h*s*s)
 const sd=Math.sqrt((ss+h)/(n+h)),peak=Math.exp(log(top(sd),sd))
 const mesh=[]
 for(let j=0;j<=23;j++){
   let u=j*.1/Math.LN10,s=S(u)
   let band=[]
   for(let i=0;i<=60;i++)band.push([i/60,u,Math.exp(log(-.5+i*.05,s))/peak])
   mesh.push(band)
 }
 function loop(z){
   const height=u=>log(top(S(u)),S(u))-Math.log(z)
   const root=v=>{
     let a=U(sd),b=v
     for(let i=0;i<40;i++){
       const m=(a+b)/2
       if(height(m)>0)a=m;else b=m
     }
     return (a+b)/2
   }
   const lo=root(0),hi=root(1),points=[]
   for(let i=0;i<=172;i++){
     const a=tau*i/172,u=lo+(hi-lo)*(.5+.5*Math.cos(a)),s=S(u)
     const dx=Math.sqrt(Math.max(0,2*height(u)/(n/(s*s)+h)))
     points.push([(top(s)+(i<86?1:-1)*dx+.5)/3,u,0])
   }
   return points
 }
 const loops=(n===5?[1,2,3,4]:[.2,.4,.6,.8,1]).map(loop)
 return {mesh,loops}
}
const small=density(five),large=density(thirteen)
async function init(){
 const k={fMu:[M`\mu`,C],fSig:[M`\sigma`,V],fGa:[M`\Gamma`,V],fNormal:[M`\mathcal N`,C],fN:['N',C],fx:['x',W]}
 ticks.forEach((x,i)=>{k['fTick'+i]=String(x)})
 await load(k)
}
// Orthographic camera. The two axes become the flat contour plot as the view
// rises. The wire surface itself is not made into a second set of data points.
function camera(flat=1,compact=0,angle=0){
 const s=1-.24*compact,u=1-flat
 const dx=mix(1368,s*(915+angle*127),u),dy=mix(0,s*(139-angle*67),u)
 const vx=mix(0,s*(462-angle*127),u),vy=mix(-455,-s*(218+angle*61),u)
 const cx=mix(939,681,compact),cy=mix(284,378+compact*56,u)
 const dz=(259-15*compact)*u
 const point=(a,b,z=0)=>[cx+(a-.5)*dx+(b-.5)*vx,cy+(a-.5)*dy+(b-.5)*vy-dz*z]
 const at=(mu,sigma)=>point((mu+.5)/3,U(sigma))
 return {point,at,flat,compact}
}
function frame(cam,p=1,opt={}){
 const {point,flat,compact}=cam
 const {ticksOn=1,base=1,grow=0}=opt
 const origin=point(0,0),u=point(1,0),v=point(0,1)
 along(...origin,...point(1.034,0),E(p,0,.83),W,3.75,base,15)
 along(...origin,...point(0,1.049),E(p,.11,.9),W,3.75,base,15)
 const s=54-6*compact
 mark('fMu',u[0]+86-19*compact,u[1]+1,s,p,.49,.95)
 mark('fSig',v[0]-54,v[1]+1,s,p,.59,.997)
 scope(ticksOn,()=>{
   for(let i=0;i<7;i++){
     const [x,y]=point(i/6,0)
     along(x,y,x,y+11,E(p,i*.08+.05,i*.08+.32),W,2.5)
     mark('fTick'+i,x,y+39,33.4-3*compact,p,.12+.09*i,.39+.09*i)
   }
   for(let s of [.2,.3,.4,.5,.6,.7,.8,.9,1]){
     const [x,y]=point(0,U(s))
     along(x,y,x-(s===1?15:8),y,E(p,.29+.24*U(s),.68+.23*U(s)),W,2.65)
     if(s===1)mark('fTick3',x-39,y,33.4-3*compact,p,.58,.95)
   }
 })
}
function wire(cam,model,p=1,alpha=1,rise=1){
 if(alpha<.001||p<.001)return
 const {point,compact}=cam
 const {mesh}=model
 const bands=mesh.map(row=>row.map(([q,u,z])=>point(q,u,z*rise)))
 const edges=clamp(p)*23
 scope(alpha,()=>{
   c.save()
   c.lineWidth=1.98-.25*compact
   c.fillStyle=K
   // Far-to-near strips hide the back of a peak. Draw only the new risers.
   for(let j=Math.min(23,Math.ceil(edges));j>=0;j--){
     const row=bands[j],back=bands[j+1]
     const r=clamp(edges-j+1)
     c.strokeStyle=rgb(C,'#55AFFC',.45*j/23)
     if(back&&j<edges-.001){
       c.beginPath()
       c.moveTo(...row[0])
       for(let i=1;i<=60;i++)c.lineTo(...row[i])
       for(let i=60;i>=0;i--)c.lineTo(...back[i])
       c.closePath()
       c.fill()
       c.beginPath()
       for(let i=0;i<=60;i++){c.moveTo(...row[i]);c.lineTo(...back[i])}
       c.stroke()
     }
     c.beginPath()
     c.moveTo(...row[0])
     for(let i=1;i<=60*r;i++)c.lineTo(...row[i])
     c.stroke()
   }
   c.restore()
 })
}
function contours(cam,model,p=1,col=R,width=4.55){
 if(p<.001)return
 const n=model.loops.length
 model.loops.forEach((ring,j)=>{
   const end=clamp((n+.45)*p-j)
   if(end<.001)return
   c.beginPath()
   c.moveTo(...cam.point(...ring[0]))
   for(let i=1;i<=172*end;i++)c.lineTo(...cam.point(...ring[i]))
   stroke(col,width,clamp(end*12))
 })
}
const bell=(x,m,s)=>Math.exp(-.5*((x-m)/s)**2)/s
function coords(x=255,y=794,w=1368){
 return {x,w,y,X:v=>x+w*(v+.5)/3}
}
function graph(a,p=1,withTick=0){
 const {x,X,y,w}=a
 along(x,y,x+w+36,y,p,W,3.5,1,16)
 mark('fx',x+w+79,y,49,p,.55,.99)
 if(withTick>0)scope(withTick,()=>{
   for(let i=0;i<7;i++){
     const u=x+w*i/6
     along(u,y,u,y+12,p,W,2.6)
     mark('fTick'+i,u,y+41,35,p,.17+.08*i,.45+.08*i)
   }
 })
}
function stars(a,data,opt={}){
 const {x,X,y}=a
 const {dy=50,r=data.length===5?13:8,col=C,p=1,u=1,width=data.length===5?4:3.1}=opt
 scope(u,()=>{
   data.forEach((v,j)=>asterisk(X(v),y+dy,r,col,E(p,j*.65/data.length,.32+j*.65/data.length),width))
 })
}
function series(a,fun,col,width,p=1,start=-.5,end=2.5,count=260){
 if(p<=0)return
 const {X,y}=a
 c.beginPath()
 for(let j=0;j<=count;j++){
   const v=mix(start,end,p*j/count)
   if(j===0)c.moveTo(X(v),y-fun(v))
   else c.lineTo(X(v),y-fun(v))
 }
 stroke(col,width,clamp(p*8))
}
function gaussian(a,mu,sigma,col=Y,k=49.8,p=1,f=1,width=5,emph=0){
 const {X,y}=a
 const h=k/sigma
 const l=y-h*Math.exp(-.5)
 const left=X(Math.max(-.5,mu-sigma)),right=X(Math.min(2.5,mu+sigma))
 along(X(mu),y,X(mu),y-h,f,col,2.28+emph*2.1,.71+.29*emph)
 along(left,l,right,l,f,col,2.28+emph*2.1,.71+.29*emph)
 series(a,x=>k*bell(x,mu,sigma),col,width,p)
}
module.exports={init,camera,frame,wire,contours,graph,stars,coords,gaussian,series,five,thirteen,small,large,U,S,bell}
