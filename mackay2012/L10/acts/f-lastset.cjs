'use strict'
// Last data set at 4214–4310. Values are read from the t vector on
// screen at 4295. The fitted lambdas on that terminal are both 2.1017.
// The source describes the possibility of resolving a split at higher
// magnification. Retain the spoken remark, and do not manufacture a split.
const {c,E,win,clamp,mix,scope,math,load,at,row,rule,line,disk,stroke,letters,label,ink,rgb,curve,tip,underline,under,C,G,Y,R,W,L,T,B,O}=require('./chalk.cjs')
const D=require('./e-decay.cjs'),J=require('./e-mesh.cjs'),M=require('./window.cjs')
const I=require('./f-evidence.cjs'),Q=require('./f-fit.cjs'),H=require('./f-contours.cjs'),S=require('./e-sheets.cjs'),B0=require('./f-labels.cjs')
const {cond}=require('./d-prior.cjs'),{pan}=require('./c-sum.cjs')
const {fourth,single}=H
const counts=Array.from({length:6},(_,k)=>fourth.xs.filter(x=>Math.floor(x)===k).length)
async function init(){
 let dict={
   'fv.lastp1':['0.78287',B],'fv.lastf1':[math`78\%`,B],
   'fv.lastp2':['0.21713',G],'fv.lastf2':[math`22\%`,G],
   'fs.r':['0.27736',G],
   'fs.low':[math`<1`,G],
   'fs.question':['?',W],
   'fs.xk':[math`\{x\}`,C],
   'fs.two':[math`(\lambda_1,\lambda_2)`,Y]
 }
 fourth.xs.forEach((v,i)=>dict['fs.x'+i]=[v.toFixed(5),C])
 await load(dict)
}
function gallery(t){
 const p=I.sample(t),q=E(t,4218.91,4219.88)
 if(t>=4216.09&&t<4219.17)at('ec.N8',960,320,72,t,4216.86,4218.51,1-E(t,4218.37,4219.17))
 if(t<4218.47)return
 const w=mix(1227,555,p.fit),x=mix(355,1082,p.fit)
 const y=mix(495,417,p.fit),h=mix(343,211,p.fit)
 const log=E(t,4221.36,4223.33),alpha=1-.216*p.fit
 const X=v=>x+w*mix(v/10,Math.log10(v/.01)/4,log),Y1=v=>y-v*h/5e-7
 M.axes(t,[x,y,w+36,h+29],4218.47,4219.41)
 at('em.ten-7',x-8,y-h-64*alpha,39*alpha,t,4218.86,4219.72)
 at('el.like',x+w*.5,y-h-73*alpha,52*alpha,t,4218.91,4220.5)
 at('el.L',x+w+80*alpha,y+25*alpha,51*alpha,t,4219.16,4219.91)
 for(const k of [1,2,3,4,5]){
   const Y0=Y1(k*1e-7)
   line(x-8,Y0,x+6,Y0,W,2.48,q)
   label(k,x-17,Y0,36*alpha,W,q,{align:'right'})
 }
 for(const [vs,u] of [[[0,2,4,6,8,10],1-E(log,.11,.39)],[[.01,.1,1,10,100],E(log,.63,1)]]){
   if(u<.001)continue
   for(const v of vs){
     const xx=v===0?x:X(v)
     if(xx>x+w+8)continue
     line(xx,y-7,xx,y+9,W,2.49,u*q)
     label(v,xx,y+44*alpha,36*alpha,W,u*q)
   }
 }
 const prog=E(t,4219.13,4220.96)
 if(prog>.001){
   c.save();c.beginPath();c.rect(x-2,y-h-8,w+5,h+14);c.clip()
   c.beginPath()
   for(let j=0;j<390&&j<=prog*389;j++){
     const v=D.log390[j]
     if(!j)c.moveTo(x,y)
     c.lineTo(X(v),Y1(single.f(v)))
   }
   stroke(Y,5.89*alpha)
   c.restore()
 }
 const rise=E(t,4223.18,4224.43)
 const xx=X(single.ml),yy=Y1(single.peak)
 disk(xx,yy,8.59*rise,G)
 rule(t,xx,yy+2,xx,y,4223.28,4224.21,G,3.38,rise)
 at('el.max',xx+53,yy+26,49*alpha,t,4223.4,4224.7)
 if(t<4224.07)return
 const r=E(t,4224.06,4224.92)
 const Y0=v=>p.y-v*1002
 rule(t,p.x,p.y,p.x,p.y-536,4224.12,4224.88,W,3.61,1,15)
 at('el.fit',521,104,54,t,4224.26,4225.23)
 for(const k of [.1,.2,.3,.4,.5]){
   const yy=Y0(k)
   line(p.x-8,yy,p.x+7,yy,W,2.66,r)
   label(k,p.x-22,yy,37,W,r,{align:'right'})
 }
 for(let j=0;j<6;j++){
  const n=counts[j],a=4225.12+j*.098
  if(n)M.bar(t,p.X(j),p.y,p.X(j+1)-p.X(j),p.y-Y0(n/8),a,a+.88,'#408BFF',.353,3.74)
 }
 M.trace(t,p.x,p.w,u=>Y0(D.density(u*p.lim,single.ml)),4224.27,4225.7,G,5.97)
}
function shown(t){
 const moments=[[4227.19,0],[4228,7],[4230,25],[4233,93],[4236,195],[4238.72,255]]
 for(let i=1;i<moments.length;i++){
   const [a,k]=moments[i-1],[b,m]=moments[i]
   if(t<b)return Math.max(0,Math.floor(mix(k,m,(t-a)/(b-a))))
 }
 return 255
}
// Accumulate real layers, starting at the all-ones ridge. No geometry
// is interpolated between assignments. Each partial field is the mean
// over exactly the subset that has already entered the stack.
const partial=[]
{
 const sum=new Float64Array(1024)
 for(let n=1;n<=256;n++){
   const f=fourth.data[256-n]
   for(let i=0;i<1024;i++)sum[i]+=f.z[i]
   const z=Float64Array.from(sum,v=>v/n)
   partial.push({z,peak:Math.max(...z)})
 }
}
function scan(t){
 const k=shown(t),f=fourth.data[k]
 const a=E(t,4239.34,4241.36),u=1-E(t,4239.41,4240.73)
 const p=J.camera({x:mix(1187,1032,a),y:mix(531,524,a),w:mix(835,971,a),h:mix(247,256,a),z:mix(313,335,a),theta:.531})
 if(u>.001){
   at('es.f',1182,78,57,t,4226.76,4228.11,u)
   at('es.k',293,219,57,t,4226.78,4227.85,u)
   S.bits(t,f.bits,293,320,68,4227.07,.51,1,{opacity:u})
 }
 const v=E(t,4240.02,4241.08)
 if(v<1){
   const field=v>0?partial[Math.floor(v*256)]:f
   const max=mix(field.peak*1.096,5e-7,v)
   const m=E(t,4226.57,4227.46)
   J.axes(t,p,4226.33,{zmax:5,exp:0,zticks:[],size:47})
   J.mesh(p,field,{max,width:1.53,progress:m,lift:m})
 }else J.mesh(p,fourth,{max:5e-7,width:1.51})
 if(v>.001){
   if(v===1)J.axes(t,p,4226.33,{zmax:5,exp:-7,size:47})
   cond(t,1010,77,61,'set | L1 , L2',4240.47,4242.61)
 }
}
function marginal(t){
 const v=E(t,4247.22,4250.04),r=E(t,4251.84,4255.1)
 const p=J.camera({x:mix(1032,1227,r),y:mix(524,398,r),w:mix(971,690,r),h:mix(256+13*v,690,r),
       z:mix(335+25*v,0,r),theta:(.531-1.16*v)*(1-r)})
 cond(t,mix(1010,431,r),mix(77,213,r),61,'set | L1 , L2',0,1)
 const zoom=win(t,4255.14,4274.87,4.68)
 if(zoom<.001)return H.project(t,p,fourth,4240.08,r,5,-7,v)
 const z=1+zoom*1.31
 const shift=.07428*zoom
 const cam=J.camera({x:p.x-shift*(z-1)*690,y:p.y+shift*(z-1)*690,w:690*z,h:690*z,z:0,theta:0})
 const a=p(-.5,.5),b=p(.5,-.5)
 J.edge(p,{width:3.29})
 c.save();c.beginPath();c.rect(...a,690,690);c.clip()
 H.contours(cam,fourth,1,{width:3.92})
 const focus=win(t,4266.82,4273.12,.98)
 if(focus>.001){
  c.setLineDash([12.8,11.7])
  line(...cam(-.5,-.5),...cam(.5,.5),W,3.78,focus)
 }
 c.restore()
 for(let k=-4;k<=4;k++){
  const [x,y]=cam(k/10,k/10)
  const u=E(x,a[0]+6,a[0]+34)*(1-E(x,b[0]-34,b[0]-6))
  if(u<.001)continue
  const ink=k%2===0?1:E(zoom,.29,.92)
  const lab=k%4===0?1:!ink?0:E(zoom,.66,1)
  line(x,b[1]-10,x,b[1],W,2.5,ink*u)
  line(a[0],y,a[0]+10,y,W,2.5,ink*u)
  label(k,x,b[1]+32,30,W,u*lab)
  label(k,a[0]-18,y,30,W,u*lab,{align:'right'})
 }
 at('em.x',p.x,b[1]+83,47)
 c.save();c.translate(a[0]-88,p.y);c.rotate(-Math.PI/2);c.translate(-900,-430);at('em.y',900,430,47);c.restore()
}
function fourthOdds(t){
 const shrink=E(t,4304.15,4308.74)
 for(let i=0;i<8;i++){
   const a=4288.72+i*.24
   at('fs.x'+i,960+211*(i-3.5),78,42,t,a,a+.95,1-shrink)
 }
 const y=286-75*shrink
 for(let j=0;j<2;j++){
  const a=4289.13+1.38*j
  cond(t,616,y-76+152*j,64,'set | H',a,a+1.77,{index:2-j,add:a+1.31,stop:a+1.97})
 }
 rule(t,389,y,843,y,4290.06,4291.14,W,3.98)
 row(t,1187,y,73,[['cb.eq',4291.42,4292.33],['fs.r',4292.91,4294.77],['fs.low',4295.57,4296.76]],.17)
 I.bars(t,true)
}
function draw(t){
 if(t<4226.37)return gallery(t)
 if(t<4228.12)return pan(E(t,4226.37,4228.12),()=>gallery(t),()=>scan(t))
 if(t<4241.47)return scan(t)
 if(t<4275.77)return marginal(t)
 if(t<4277.94)return pan(E(t,4275.77,4277.94),()=>marginal(t),()=>B0.draw(t,true))
 if(t<4283.65)return B0.draw(t,true)
 if(t<4285.29)return pan(E(t,4283.65,4285.29),()=>B0.draw(t,true),()=>Q.draw(t,true))
 if(t<4288.36)return Q.draw(t,true)
 if(t<4290.98)return pan(E(t,4288.36,4290.98),()=>Q.draw(t,true),()=>fourthOdds(t))
 fourthOdds(t)
}
module.exports={init,draw,gallery,scan,marginal,fourthOdds}
