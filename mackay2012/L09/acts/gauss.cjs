// Cambridge 09. The stars have no numerical labels. Recover the plot geometry
// from the five line centres in the 720-pixel frame at 1574 s (x=384.5, 394.5,
// 411, 428, 438; the axis spans 99..633, -6..6). Centre and scale constrained
// by the displayed mean 1, RMS displacement 0.445 at 1976 s, not extra digits
// of measured data. These inferred coordinates must not be printed as data.
const S=require('./ink.cjs')
const {W,C,Y,R,G,V,O,B,T,c,mix,E,win,scope,mark,local,slip,ink,letters,along,slant,line,row,layout,paint,label,disk}=S
const inner=Math.sqrt(5*.445*.445/2-.6*.6)
const samples=[.4,1-inner,1,1+inner,1.6]
const pdf=(x,m,s)=>Math.exp(-.5*((x-m)/s)**2)/(s*Math.sqrt(2*Math.PI))
const L1=(m,s,x=1)=>pdf(x,m,s)
const L5=(m,s)=>Math.exp(-2.5*(.445**2+(m-1)**2)/s**2)/(s*Math.sqrt(2*Math.PI))**5
const mixed=[[3,1.6],[2,.5],[1,1.2],[0,.8],[-1,1.5],[-2,.7],[-3,2]]
const shift=[-3,-2,-1,0,1,2].map(m=>[m,1])
const spread=[2,1.7,1.4,1.1,.8,.67,.5].map(s=>[-2,s])
const colors=[R,O,Y,G,T,B,V]
const data={
 mu:['\\mu',C],sigma:['\\sigma',Y],x:['x',W],xn:['x_n',G],n:['n',C],Npop:['N',G],
 ppl:['P(x_n\\mid\\mu,\\sigma)',G],normal:'\\frac{1}{\\sqrt{2\\pi\\sigma^2}}',
 a2:['2',W],e:'e',pmu:['\\mu,\\sigma',C],count:['N=5',G],gSigma:['\\sigma=1',Y],gMu:['\\mu=-2',C],
 xmn:'x-\\mu',square:'{}^2',twoSig:'2\\sigma^2',geN:'n=1,\\ldots,N',setX:['\\{x_n\\}_{n=1}^{N}',G],given:['\\{x_n\\}',G],
}
function axis(t,{cx=758,y=762,ux=100,uy=840,age=-10,s=1,numbers=1,axisColor=W,subY=0,max=.8}) {
 const left=cx-6*ux,v=E(t,age,age+1.65),d=E(t,age+.14,age+1.68)
 along(left,y,left+12*ux+30*s,y,v,axisColor,3.4*s,1,14*s)
 along(left,y,left,y-uy*max-29*s,d,axisColor,3.4*s,1,14*s)
 scope(numbers,()=>{
  for(let i=-6;i<=6;i+=2){
   let x=cx+i*ux,z=E(t,age+.95+.095*i,age+1.7+.095*i)
   along(x,y,x,y+10*s,z,axisColor,3*s)
   label(String(i).replace('-','−'),x,y+47*s,38*s,axisColor,z)
  }
  for(let i=1;i<=Math.round(max/.2);i++){
    let x=y-uy*i*.2,z=E(t,age+.6+.19*i,age+1.23+.19*i)
    along(left,x,left-10*s,x,z,axisColor,3*s)
    label((i*.2).toFixed(1),left-50*s,x,38*s,axisColor,z)
  }
 })
 mark('x',left+12*ux+72*s,y,56*s,t,age+1.59,age+2.08,1-subY)
 mark('xn',left+12*ux+79*s,y,56*s,t,age+1.59,age+2.08,subY)
}
function density(m,s,col,{cx=758,y=762,ux=100,uy=840,width=5.2,progress=1,alpha=1,start=-6,end=6,fill=0}={}){
 if(alpha<.002||progress<.002)return
 const stop=mix(start,end,progress)
 c.beginPath()
 const n=Math.ceil(Math.max(48,(stop-start)*17))
 for(let j=0;j<=n;j++){
   const x=mix(start,stop,j/n)
   c[j?'lineTo':'moveTo'](cx+x*ux,y-pdf(x,m,s)*uy)
 }
 S.stroke(col,width,alpha)
 if(fill>0)scope(fill*alpha,()=>{
   c.lineTo(cx+stop*ux,y);c.lineTo(cx+start*ux,y)
   c.closePath();c.fillStyle=col;c.fill()
 })
}
function key(t,settings,age,alpha=1,{highlight=0,spread=92}={}){
 scope(alpha,()=>{
   const x=1634
   mark('mu',x-84,120,63,t,age,age+.75)
   mark('sigma',x+86,120,63,t,age+.62,age+1.38)
   for(const [i,[m,s]] of settings.entries()){
    const y=224+i*spread,v=E(t,age+.75+i*.41,age+1.51+i*.41)
    const co=colors[i],str=String(m).replace('-','−')
    label(str,x-84,y,47,co,v)
    label(String(s),x+86,y,47,co,v)
    if(highlight){
      const h=highlight[i]||0
      line(x-112,y+41,x+123,y+41,co,4,h)
    }
   }
 })
}
function star(x,y,s,col,alpha=1){
 if(s<.01||alpha<.001)return
 scope(alpha,()=>{
  for(let k=0;k<4;k++){
    let a=Math.PI*k/4
    const w=s*Math.cos(a),h=s*Math.sin(a)
    line(x-w,y-h,x+w,y+h,col,s*.279)
  }
 })
}
function points(t,o={},a=1377.76){
 const {cx=758,y=762,ux=100,uy=840}=o
 const level=y-.725*uy
 const focus=win(t,1380.44,1384.03)
 const sweep=E(t,1383.19,1386.49)*E(t,1390.68,1388.12)
 for(const [i,x] of samples.entries()){
   const v=E(t,a+.21*i,a+.21*i+.29)
   const xx=cx+x*ux
   if(focus>0){
     along(xx,y+2,xx,level,E(t,1380.32+.22*i,1381.36+.22*i),C,2.75,focus*.89)
     disk(xx,y,6.6,G,focus)
   }
   star(xx,level,10.9*v,C)
 }
 const v=E(t,1375.71,1377.65)
 for(let k of [-1,1]){
   along(cx-6*ux,level+k*21,cx+6*ux,level+k*21,v,C,2.1,.69+.30*sweep)
 }
}
function profile(t){
 const age=829.42
 const k=E(t,864.24,868.43),z=E(t,885.23,889.63)
 const focus=mixed.map((_,i)=>win(t,845.01+i*1.9,848+i*1.9))
 scope(1-E(t,893.72,895.49),()=>{
  slip(960+396*z,440,.999-.26*z,()=>{
   axis(t,{age})
   for(const [i,[m,s]] of mixed.entries()){
     const j=[4,6,3,0,2,5,1][i],progress=E(t,831.84+j*1.26,835.31+j*1.26)
     const color=colors[i],v=focus[i]
     density(m,s,color,{progress,width:5.2+2.4*v,alpha:1-.38*k*(i!==3)})
   }
   key(t,mixed,834.18,(1-k)*(1-E(t,885.23,887.37)),{highlight:focus})
   scope(k*(1-E(t,885.23,887.37)),()=>{
      letters('Mean',1615,275,56,W,t,869.38,870.59)
      mark('mu',1615,363,78,t,870.74,871.58)
      letters('Standard',1615,504,47,W,t,870.84,871.72)
      letters('deviation',1615,558,47,W,t,871.36,872.11)
      mark('sigma',1615,640,78,t,871.97,872.67)
      const y0=762-pdf(0,0,.8)*840,y1=762-pdf(.8,0,.8)*840
      along(758,762,758,y0,E(t,869.7,871.13),C,3.4)
      mark('mu',758,y0-68,65,t,870.49,871.64)
      along(758,y1,838,y1,E(t,871.58,872.39),Y,4.3,1,15)
      mark('sigma',798,y1+56,60,t,872.20,873.02)
   })
  })
 })
}
module.exports={samples,L1,L5,pdf,mixed,spread,shift,colors,data,axis,density,key,star,points,profile}
