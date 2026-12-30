const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
const F=require('./b-field.cjs')
async function init(){
 await load({
  bQ:[math`Q(\mu,\sigma^2)`,G],bQm:[math`Q_\mu(\mu)`,G],bQs:[math`Q_\sigma(\sigma^2)`,G],
  bFt:[math`\widetilde F`,C],bNS:[math`\mathcal N`,C],
  bS0:[math`\sigma_N`,R],bS1:[math`\sigma_{N-1}`,G],
  bT:[math`t`,R],bPmu:[math`P(\mu\mid \{x\})`,R],bQmr:[math`Q_\mu(\mu)`,G]
 })
}
function decomp(t){
 const a=E(t,1090.24,1094.55)
 const p=E(t,1149.35,1156.17),j=E(t,1228.54,1235.61)
 const x=960+p*449,y=782-610*a
 const s=89-21*p
 const r=layout(x,y,s,[['bpost',1086.34,1088.31],['bmu',1088.18,1089.07,.045],['bsep',1089.14,1089.42,.03],['bvar',1089.61,1090.38,.12],['bcond',1090.73,1091.24,.2],['bxx',1091.11,1092.73,.2],['bclose',1092.66,1093.33,.04]],.16)
 scope(1-E(t,1227.76,1231.74),()=>{
  paint(t,r)
  at('aApp',x,297,s*.86,t,1093.85,1094.67)
 })
 const gap=E(t,1101.91,1106.79)
 const u=layout(960,462,86,['bQ'])
 const v=layout(x,452-322*j,88-22*p,[
 ['bQ',1094.43,1097.54],['aEq',1105.37,1106.37,.25],['bQm',1106.77,1110.57,.26],['bQs',1110.93,1115.17,.27]
 ],.15)
 const [q,eq,m,o]=v
 const pos=slide(q,u[0],1-gap)
 paint(t,[pos,eq,m,o])
 if(t>1098&&t<1105)under(t,pos,1099.69,1101.24,G,.8,1-E(t,1101.54,1104.2))
 for(let [entry,start,end,col] of [
  [m,1109.81,1112.8,C],[o,1112.82,1116.8,Y],
  [m,1170.86,1174.11,C],[o,1174.18,1176.8,Y],
  [m,1179.52,1189.33,C],[o,1190.29,1197.28,Y],
  [m,1197.28,1204.31,C],[o,1204.32,1206.81,Y],
  [m,1216.64,1219.3,C],[o,1219.3,1221.84,Y],
  [m,1224.56,1229.01,C],[o,1229.61,1232.72,Y],
  [m,1235.24,1249.11,C],[o,1250.02,1258.86,Y],
 ])if(t>start&&t<end)under(t,entry,start,start+.85,col,.8,1-E(t,end-.59,end))
 const yF=693-57*p
 scope(1-j,()=>{
  at('bFt',x,yF,95-18*p,t,1119.16,1122.65)
  rule(t,x+74,yF-37,x+74,yF+36,1122.62,1124.44,C,4.63,1,18)
  underline(t,x-4,yF+82,148,1212.61,1215.66,C,4,1-E(t,1222.81,1224.67))
 })
}
function movement(t,z){
 F.grid(t,z,1151.31,50)
 F.red(t,z,1152.44,.45,2.18,4.55)
 F.green(t,z,4.29)
 F.arrows(t,z,1225.5,4.22)
}
function density(d,k){
 // The three curves have the same area. The last is the t density obtained by
 // eliminating log sigma under the prior previously used in the course.
 if(k===3)return 3/(4*F.s0)*(1+(d/F.s0)**2)**-2.5
 const sd=k===0?F.s0/Math.sqrt(5):F.sd
 return Math.exp(-.5*(d/sd)**2)/(Math.sqrt(2*Math.PI)*sd)
}
function profiles(t,z){
 if(t<1233)return
 const wx=1410,dx=462,x=m=>wx+dx*(m-1),y=539
 const g=E(t,1275.62,1283.11)
 const mean=t>=1238?E(t,1238.22,1240.74):0
 rule(t,1048,y,1782,y,1233.81,1236.32,W,3.5,1,16)
 dot('bmu',1793,y+47,55,t,1236.14,1237.23)
 const plot=(k,col,p,a,w=5.2)=>F.outer(r=>{
   const v=.22+1.56*r
   return [x(v),y-145*density(v-1,k)]
 },col,w,a,p)
 const tint=1-E(t,1276.72,1280.93)
 scope(tint,()=>{
  rule(t,z.X(.42),z.Y(F.s0),z.X(1.62),z.Y(F.s0),1244.27,1246.32,C,4.51,1-E(t,1248.96,1251.33))
  plot(0,R,E(t,1244.91,1247.72),1)
  scope(win(t,1249.75,1274.91,2.67),()=>{
   const yy=726
   rule(t,1048,yy,1777,yy,1250.31,1252.51,W,3.5,1,15)
   dot('bsigma',1802,yy+48,57,t,1252.32,1253.21)
   const X=s=>1120+650*s
   for(let j=0;j<2;j++){
    const s=j?F.s1:F.s0,tm=j?1255.76:1253.49,col=j?G:R
    F.outer(r=>{
     const v=.1+.887*r
     return [X(v),yy-96*Math.exp(-F.loss(v/s))]
    },col,4.2,.99,E(t,tm,tm+1.41))
    rule(t,X(s),yy-96,X(s),yy+14,tm+.81,tm+1.73,col,2.42)
    const xx=X(s)+(j?74:-62)
    rule(t,X(s),yy+14,xx,yy+39,tm+1.44,tm+2.06,col,2.78)
    dot(j?'bS1':'bS0',xx,yy+77,50,t,tm+1.54,tm+2.17)
   }
  })
 })
 const blend=win(t,1283.55,1297.44,3.14)
 if(blend>0){
  for(let j=0;j<7;j++){
   const s=.29+.07*j,sd=s/Math.sqrt(5)
   const a=1283.22+.27*j
   F.outer(r=>{
    const v=.22+1.56*r
    return [x(v),y-112*Math.exp(-.5*((v-1)/sd)**2)/(Math.sqrt(2*Math.PI)*sd)]
   },j%2?C:V,2.1,.73*blend,E(t,a,a+1.31))
   rule(t,z.X(.39),z.Y(s),z.X(1.61),z.Y(s),a,a+.88,j%2?C:V,2.6,blend)
  }
 }
 if(g>0){
   plot(3,R,E(t,1281.21,1283.94),.98)
   letters('Student',1364,716,57,R,t,1281.96,1284.31)
   dot('bT',1483,715,59,t,1284,1284.65)
   const w=E(t,1299.63,1304.51)
   const radius=F.sd*dx
   for(let k of [-1,1]){
    rule(t,wx,y-142,wx+k*radius,y-142,1302.91,1305.19,Y,3.8,w,13)
   }
 }
 plot(1,G,E(t,1235.94,1238.85),1)
 if(mean>0){
   c.save();c.setLineDash([9,11])
   rule(t,wx,220,wx,y+18,1238.24,1240.28,C,3.51)
   c.restore()
   dot('bxi',wx,y+52,54,t,1239.43,1240.99)
 }
}
function draw(t){
 const x=195,z=F.graph(x,738,704,648)
 decomp(t)
 if(t>=1151.3){
   movement(t,z)
   profiles(t,z)
 }
}
module.exports={init,draw,density}
