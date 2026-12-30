'use strict'
const {c,E,mix,win,pulse,scope,stroke,letters,label,math,at,row,layout,load,line,rule,curve,tip,underline,hand,ink,ring,disk,box,rgb,C,Y,G,W,L,O,B,T,R}=require('./chalk.cjs')
const M=require('./window.cjs'),D=require('./a-density.cjs'),Q=require('./b-cdf.cjs')
async function init(){
 await load({
 'm.bar':[math`\bar x`,C],'m.μ':[math`\hat\mu`,Y],
 'm.sum':math`\sum`,'m.sumN':math`\sum_{n=1}^{N}`,
 'm.x':['x_n',C],'m.N':'N','m.n1':'n=1','m.=':'=','m.(':'(','m.)':')','m.-':'-','m.a':['a',Y],
 'm.X':[math`\langle x\rangle`,O],'m.zero':'0',
 'm.λ':[math`\lambda`,Y],'m.p':[math`P(x\mid\lambda)`,G],
 'm.inf':[math`b\to\infty`,Y],'m.none':[math`x\geq 0`,C]
 })
}
function sampleMean(t,x,y,s,ts,shift=0,explicit=true){
 // Sum, then the fraction bar and denominator. The optional subtraction
 // is written around the x_n that was already there.
 const [sumA,sumB,xA,xB,barA,barB,nA,nB,subA=0,subB=1]=ts
 const k=explicit?'m.sumN':'m.sum',dy=explicit?1.66:1.12
 const spread=shift*.55
 const xx=x+(.83-spread)*s
 const late=sumA>1171&&sumA<1172, yy=y-s*(late?mix(1.12,1.69,E(t,1189.62,1191.8)):dy)
 const sx=x-(.71+shift*.98)*s
 at(late?'m.sum':k,sx,yy,s,t,sumA,sumB)
 if(late){
  at('m.N',sx,yy-1.12*s,.66*s,t,1190.03,1190.92)
  at('m.n1',sx,yy+1.16*s,.61*s,t,1191.87,1193.38)
 }
 at('m.x',xx,yy,s,t,xA,xB)
 if(shift>.001){
  at('m.(',xx-.84*s,yy,s,t,subA,subA+.58,shift)
  at('m.-',xx+1.16*s,yy,s,t,subA+.53,subA+1.24,shift)
  at('m.a',xx+1.99*s,yy,s,t,subA+1.22,subB-.48,shift)
  at('m.)',xx+2.56*s,yy,s,t,subB-.5,subB,shift)
 }
 const h=(1.58+shift*1.19)*s
 rule(t,x-h,y,x+h,y,barA,barB,W,3.45)
 at('m.N',x,y+.88*s,s,t,nA,nB)
}
function gaussian(t){
 Q.number(t,'b6',145,132,1144.89,1146.53)
 letters('Gaussian',546,196,53,W,t,1146.77,1148.97)
 const x=206,y=624,w=645,h=305
 M.axes(t,[x,y,w+53,h+52],1146.83,1148.47)
 M.trace(t,x,w,u=>y-h*Math.exp(-24*(u-.5)**2),1147.9,1150.16,G,5)
 rule(t,x+w*.5,y,x+w*.5,y-h,1157.37,1159.6,Y,3.4)
 at('m.bar',x+w*.5,y+67,70,t,1157.66,1159.14)
}
function estimate(t){
 const r=E(t,1166.49,1171.56),x=1340,y=mix(352,301,r)
 const s=69-10*r
 sampleMean(t,x+133,y,s,[1149.2,1151.4,1151.4,1152.76,1152.93,1153.64,1153.7,1155.3])
 at('m.bar',x-122,y,77,t,1156.45,1158.82)
 at('m.=',x-9,y,63,t,1158.74,1159.41)
 const p=1-E(t,1166.93,1171.16)
 scope(p,()=>{
  const q=[[x-146,603],[x-130,545],[x-111,473],[x-121,y+64]]
  curve(q,Y,3.5,1,E(t,1159.67,1162.08));tip(q,Y,15,E(t,1161.75,1162.17))
  at('m.μ',x-145,687,74,t,1162.14,1163.25)
  at('m.=',x-47,687,64,t,1163.4,1164.12)
  at('m.bar',x+60,687,74,t,1164.08,1165.31)
 })
 if(t>=1171.11){
  const z=E(t,1183.16,1185.23)
  sampleMean(t,x+55,668,52,[1171.37,1172.26,1172.26,1173.14,1173.26,1173.75,1173.8,1174.71,1183.5,1187.37],z)
 }
}
// E[X] on [a,b], in units of b-a above a.
function fraction(s){return s<=0?0:s-1/Math.expm1(1/s)}
const x=188,w=652
function left(t){
 const tr=E(t,1200.44,1203.46)
 const clear=E(t,1220.19,1223.84),origin=E(t,1236.56,1238.39)
 const restore=E(t,1255.49,1259.5)
 const y=250,h=145,strip=[x,y,w,h]
 scope(1-E(t,1199.63,1201.31),()=>{
  M.strip(t,strip,1168.44,2.12)
  M.dots(t,strip,1168.63,2.82,C,2.73)
  at('win.a',x,456,57,t,1177.26,1180.13)
  at('win.b',x+w,456,57,t,1178.71,1180.69)
  rule(t,x,y-46,x,y+h+31,1176.7,1178.84,Y,4.25)
  underline(t,x,508,53,1180.7,1181.87,Y,3.35,1-E(t,1183.42,1185.43))
  // Each segment measures from the left edge to an actual observation.
  for(let [i,a] of [24,71,109,168,216,246,264,288].entries()){
   const j=M.marks[a],z=x+j[0]*w,y0=y+h*(.5+.72*j[1])
   const vy=539+i*35
   const u=E(t,1195.37+i*.32,1196.36+i*.32)
   if(u<=0)continue
   disk(z,y0,5.6,Y,u)
   line(x,vy,mix(x,z,u),vy,L,3.6,u)
   disk(mix(x,z,u),vy,5.57,C,u)
   line(x,vy-7,x,vy+7,Y,3,u)
  }
 })
 if(tr<=0)return
 scope(E(t,1201.05,1202.97),()=>{
  const y=652,h=458
  const u=E(t,1203.56,1216.48)*(1-E(t,1217.74,1221.13))
  const k=3.02*(1-u)+.0017
  const stretch=clear*(1-restore)
  const x0=x,right=x0+w+464*stretch
  const level=z=>y-136*k*Math.exp(-k*z)/-Math.expm1(-k)
  M.axes(t,[x0,y,w+65,h+63],1200.97,1202.46)
  at('win.a',x0,y+64,53,t,-1,0,1-origin*(1-restore))
  at('m.zero',x0,y+64,53,t,-1,0,origin*(1-restore))
  at('win.b',right,y+64,52,t,-1,0,1-E(stretch,.04,.2))
  at('m.p',564,126,64)
   // Quantiles divide the exact truncated exponential into equal masses.
  // They are not additional observations or an extrapolation of the data.
  const mass=1-stretch
  if(mass>.001){
   const v=p=>-Math.log1p(p*Math.expm1(-k))/k
   for(let j=0;j<16;j++){
    const l=v(j/16),r=v((j+1)/16)
    c.save();c.beginPath();c.moveTo(x+w*l,y)
    for(let z=0;z<=18;z++){
     const a=mix(l,r,z/18)
     c.lineTo(x+w*a,level(a))
    }
    c.lineTo(x+w*r,y);c.closePath()
    c.fillStyle=G;c.globalAlpha*=mass*(j%2?.14:.34);c.fill();c.restore()
   }
  }
  const clip=1+.08*stretch
  M.trace(t,x,w*clip,z=>level(z*clip),1200.82,1203.16,G,5.1)
  rule(t,x+w,level(1),x+w,y,1201.3,1202.91,G,3.2,mass)
  const mx0=fraction(1/k)
  const mx=x+w*mix(mx0,1/k,stretch)
  const my=level((mx-x)/w)
  const p=1-E(t,1219.3,1222.17)+E(t,1241.18,1243.52)
  line(mx,my,mx,y,O,4,p)
  at('m.X',mx,y+72,61,t,1202.47,1203.63,p)
  M.bracket(t,x,y+138,w/2,1209.07,1211.23,L,1-E(t,1216.36,1218.09))
  if(t>=1221){
   at('m.inf',632,329,53,t,1221.08,1223.77,1-E(t,1230.4,1232.82))
   at('m.none',632,329,55,t,1237.09,1238.85,1-restore)
  }
 })
}
function noWindow(t){
 at('m.p',1145,355,57,t,1231.45,1234.96)
 at('m.=',1340,355,56,t,1234.97,1235.42)
 D.exp(t,1530,307,63,1235.5,1237.24)
 rule(t,1414,355,1646,355,1238.09,1238.97,W,3.7)
 at('pdf.z',1530,414,62,t,1239.07,1240.36)
 row(t,1377,616,72,[['m.X',1244.52,1245.66],['m.=',1245.73,1246.26],['m.λ',1246.42,1247.37]],.25)
}
function draw(t){
 if(t<1170)scope(1-E(t,1166.63,1169.01),()=>gaussian(t))
 if(t>=1149&&t<=1229)scope(1-E(t,1221.52,1228.52),()=>estimate(t))
 if(t>1168)left(t)
 if(t>=1231&&t<1259)scope(1-E(t,1253.64,1257.62),()=>noWindow(t))
}
module.exports={init,draw,left,sampleMean,fraction}
