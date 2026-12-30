const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
// L09 and L12: five measured points; posterior in (mu, log sigma).
// Here the lectured diagram uses sigma^2 as ordinate. The projected program
// switches back to the logarithmic sigma axis. Contours by inversion, no warping.
const s0=.445,s1=s0*Math.sqrt(5/4),sd=s1/Math.sqrt(5)
const values=[.4,1-Math.sqrt(2.5*s0*s0-.36),1,1+Math.sqrt(2.5*s0*s0-.36),1.6]
const levels=[.131,.421,.834,1.503]
const loss=(r,n=5)=>n*(Math.log(r)+.5*(1/(r*r)-1))
const inv=new Map()
function intercept(level,n=5){
 const key=''+level+'/'+n
 if(inv.has(key))return inv.get(key)
 const p=[.05,5].map(a=>{
  let z=1
  for(let j=0;j<38;j++){
    const r=(a+z)/2
    if(loss(r,n)>level)a=r
    else z=r
  }
  return (a+z)/2
 })
 if(inv.size<3500)inv.set(key,p)
 return p
}
function outer(f,col,width,alpha=1,prog=1,n=150,beg=0){
 if(alpha<.0001||prog<=beg)return
 c.beginPath()
 for(let i=0;i<=n;i++){
  const p=f(mix(beg,prog,i/n))
  if(i===0)c.moveTo(...p)
  else c.lineTo(...p)
 }
 stroke(col,width,alpha*Math.min(1,(prog-beg)*18))
}
function ringCurve(z,unit,x0=1,mode=s0,width=0,power=5){
 const [a,b]=intercept(unit,power)
 return u=>{
   const r=a+(b-a)*(.5-.5*Math.cos(2*Math.PI*u)),s=mode*r
   const dx=(width||s/Math.sqrt(5))*Math.sqrt(2*Math.max(0,unit-loss(r,power)))
   return [z.X(x0+(u<.5?dx:-dx)),z.Y(s)]
 }
}
function red(t,z,a,sep=.59,d=1.6,w=5,alpha=1){
 levels.forEach((h,j)=>outer(ringCurve(z,h),R,w*(1-j*.055),alpha,E(t,a+j*sep,a+j*sep+d)))
}
const stages=[
 // Film positions from the changes at 1186.36, 1187.96, 1195.32, ...
 {m:.1,s:1,w:.1,n:37,h:[.144,.41,.81,1.5]},
 {m:1,s:1,w:1/Math.sqrt(5),n:37,h:[.014,.225,.51,.93,1.625]},
 {m:1,s:Math.sqrt(s0**2+.2),w:1/Math.sqrt(5),n:5,h:[.18,.583,1.26]},
 {m:1,s:Math.sqrt(s0**2+.2),w:Math.sqrt((s0**2+.2)/5),n:5,h:[.14,.41,.81,1.56]},
 {m:1,s:Math.sqrt(s0**2+(s0**2+.2)/5),w:Math.sqrt((s0**2+.2)/5),n:5,h:[.078,.26,.519,.92,1.58]},
 {m:1,s:Math.sqrt(s0**2+(s0**2+.2)/5),w:Math.sqrt((s0**2+(s0**2+.2)/5)/5),n:5,h:[.105,.305,.6,1.04,1.7]},
 {m:1,s:s1,w:sd,n:5,h:[.12,.36,.635,1.066,1.8]}
]
const transitions=[[1187.62,1188.81],[1194.94,1196.23],[1202.49,1204.04],[1221.65,1222.18],[1222.23,1222.91],[1223.16,1224.3]]
function params(t){
 let k=0
 while(k<transitions.length&&t>transitions[k][1])k++
 const A=stages[k],B=stages[k+1]||A,v=B===A?0:E(t,...transitions[k])
 const n=Math.max(A.h.length,B.h.length),h=[],alpha=[]
 for(let i=0;i<n;i++){
   const ai=i+A.h.length-n,bi=i+B.h.length-n
   h.push(mix(A.h[ai]||.001,B.h[bi]||.001,v))
   alpha.push(ai<0?v:bi<0?1-v:1)
 }
 return {m:mix(A.m,B.m,v),s:mix(A.s,B.s,v),w:mix(A.w,B.w,v),n:mix(A.n,B.n,v),h,alpha}
}
function green(t,z,w=4){
 if(t<1186.29)return
 const p=params(t)
 c.save();c.beginPath();c.rect(z.X(0),0,z.X(2)-z.X(0),890);c.clip()
 p.h.forEach((h,i)=>outer(ringCurve(z,h,p.m,p.s,p.w,p.n),G,w,p.alpha[i],E(t,1186.29+i*.086,1186.89+i*.086)))
 c.restore()
}
function graph(x,y,w,h){
 const X=m=>x+m*w/2,Y=s=>y-h*(Math.log10(s)+1)/1.25
 return {X,Y,x,y,w,h}
}
function grid(t,z,a,sz=48){
 const {X,Y,x,y,w,h}=z
 rule(t,x,y,x+w+10,y,a,a+1.35,W,3.4,1,13)
 rule(t,x,y,x,y-h-10,a+.15,a+1.47,W,3.4,1,13)
 for(let i=0;i<=4;i++){
  const u=i/2,xx=X(u),k=E(t,a+.84+i*.1,a+1.67+i*.1)
  line(xx,y-6,xx,y+6,W,2.5,k)
  label(String(u),xx,y+37,sz*.79,W,k)
 }
 for(let i=1;i<=11;i++){
  const s=i===11?1.5:i/10,yy=Y(s),k=E(t,a+.85+.1*i,a+1.62+.1*i)
  line(x-(i===1||i===10?8:4),yy,x+6,yy,W,2.5,k)
  if(i===1||i===10)label(String(s),x-22,yy,sz*.79,W,k,{align:'right'})
 }
 dot('bmu',X(1),y+84,sz,t,a+.68,a+1.59)
 dot('bsigma',x-56,y-h*.62,sz,t,a+.85,a+1.77)
}
function arrows(t,z,a,w=3.6){
 for(let j=0;j<2;j++){
  const y=z.Y(j?s1:s0)
  rule(t,z.X(2),y,z.X(1),y,a+j*.44,a+.94+j*.44,j?G:R,w,1,w*3.61)
 }
}
module.exports={red,green,graph,grid,arrows,outer,ringCurve,params,stages,s0,s1,sd,values,loss,levels}
