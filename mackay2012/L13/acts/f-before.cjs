// The width problem, 4067–4186. Continue from the points and cross
// section of e; reuse the *same* leapfrog steps and proposal as before.
const S=require('./ink.cjs')
const A=require('./e-order.cjs'),D=require('./density.cjs'),B=require('./d-basin.cjs'),P=require('./d-plot.cjs')
const {W,K,C,G,Y,V,O,R,c,letters,E,scope,along,mark,mix,slip,slant,ink,line,win,disk,hand}=S
const data={...A.data,fWidth:['\\text{width}',G],fP:['P^*(x)',R],fStep:['\\epsilon',Y],fX:['x_t',V],fNext:['x_{t+1}',Y],fBig:['P^*(x_t)',R]}
function hmc(t,x,y=437,s=512){
 const view=P.frame(x,y,s,2,2,1)
 const p=E(t,4093.03,4094.91)
 P.contour(view,p,P.burn,5)
 const at=B.point(0),k=10*clamped((t-4094.29)/4.32)
 P.square(view(at),P.mag,20,p)
 B.track(view,k,4.13,'#FFAC46')
 for(let i=1;i<=Math.ceil(k);i++)P.square(view(B.point(i)),P.mag,18,clamped(4*(k-i+.25)))
 mark('fStep',1553,760,70,t,4096.36,4097.41)
}
const clamped=S.clamp
function stride(t,m,col=G){
 const p=E(t,4082.46,4085.38),d=.72+.78*E(t,4087.91,4090.97)
 D.trace(m,z=>D.Q(z,d),col,p,5.86)
 const y=m.y+54,l=m.X(-d),r=m.X(d)
 const a=E(t,4085.16,4086.45)
 for(let x of [l,r])along(x,y-18,x,y+18,a,col,4)
 along(l,y,r,y,a,col,4.73)
 letters('width',m.x,y+69,52,col,t,4086.03,4087.46)
}
function section(t){
 if(t<4079.3){
   const early=1-E(t,4076.27,4079.96)
   scope(early,()=>slip(706,440,.676,()=>A.graph(t)))
   scope(1-E(t,4070.93,4074.87),()=>A.bugs(t))
 }
 const show=E(t,4077.15,4078.60)
 const leave=E(t,4090.82,4094.12)
 const shift=E(t,4098.78,4100.66)
 const close=E(t,4122.69,4127.56)
 const centre=mix(mix(960,513,leave),671,close)
 const m=D.box(centre,mix(642,694,close),mix(1169,811,leave)+274*close,mix(460,422,leave)+120*close)
 if(show>0)scope(show,()=>{
   D.axis(m,E(t,4077.29,4079.31))
   D.trace(m,D.P,R,E(t,4078.08,4082.17),6.7)
   scope(1-shift,()=>{
     stride(t,m)
     letters('Metropolis',centre,110,62,C,t,4080.21,4081.95)
   })
   const v=1-close
   if(t>=4100)scope(v,()=>{
      letters('Gibbs sampling',centre,110,62,C,t,4100.66,4102.27)
      letters('conditional distribution',centre,760,56,W,t,4109.63,4112.14)
      const u=win(t,4117.39,4121.89,.45)
      mark('fBig',720,296,57,t,4118.68,4120.15,u)
      const x=m.X(-.9),y=m.Y(D.P(-.9))
      along(x,m.y,x,y,E(t,4118.34,4119.51),V,4.61,u)
      disk(x,y,10.8,R,u)
      mark('Q',763,277,97,t,4113.55,4115.93,1-E(t,4116.96,4118.18))
   })
 })
 if(t>=4091.7&&t<4128){
   scope(1-shift,()=>{
     letters('Hamiltonian Monte Carlo',1424,110,57,C,t,4093.21,4095.56)
     hmc(t,1424,441,509)
     letters('step size',1383,754,52,Y,t,4096.04,4097.76)
   })
   scope(E(t,4100.38,4102.92)*(1-close),()=>{
      slip(1437,432,.573,()=>A.graph(3897.1),709,409)
      const a=win(t,4109.18,4114.45,1.61)
      along(1106,408,1743,408,E(t,4109.19,4111.59),Y,5.5,a)
   })
 }
 if(t>=4123.44){
   const x=m.X(-.9),y=m.Y(D.P(-.9))
   const s=E(t,4124.8,4127.35)
   along(x,m.y,x,y,s,V,5.6)
   mark('fP',852,211,63,t,4127.77,4129.65)
   mark('fX',x,m.y+65,60,t,4128.31,4130.26)
   const u=win(t,4123.76,4147.98,2.58)
   scope(u,()=>{
     const a=1307,b=1677
     along(a,513,b,513,E(t,4128.62,4131.16),G,5.42,1,22)
     letters('step size',a*.5+b*.5,407,69,G,t,4126.33,4128.33)
     mark('Q',b+62,510,78,t,4130.01,4131.24)
   })
 }
}
function names(t){
 const x=1494
 letters('Slice sampling',x,224,78,C,t,4148.34,4153.17)
 slant(x,295,506,t,4153.27,4153.88,C,1,4.2)
 letters('Radford Neal',x,424,65,W,t,4154.16,4158.86)
 letters('John Skilling',x,555,65,W,t,4159.21,4164.28)
 const p=win(t,4168.85,4181.13,1.32)
 if(p>0)scope(p,()=>{
   const k=E(t,4177.61,4178.86)
   hand('simple',x+90*k,729,1.06,t,4168.86,4170.65,Y)
   hand('too',x-158,729,.96,t,4177.68,4178.66,Y)
 })
}
function scene(t){
 const a=E(t,4180.8,4186.83)
 if(t>=4148)scope(1-a,()=>names(t))
 section(t)
}
module.exports={data,scene,names}
