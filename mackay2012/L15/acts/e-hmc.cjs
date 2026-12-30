'use strict'
const Z=require('./e-weights.cjs')
const Q=require('./e-prediction.cjs')
const {c,mix,E,ramp,win,scope,local,at,letters,rule,line,arrow,disk,ring,stroke,ink,load,math,enter,row,underline,under,arrowPath,C,W,G,O,Y,B,R,L}=require('./ink.cjs')
async function init(){
 await Z.init()
 await load({
  'eh.approx':math`\simeq`, 'eh.n':math`\frac{1}{R}`,
  'eh.sum':math`\sum`, 'eh.r':['R',O],
  'eh.one':[math`r=1`,O], 'eh.sim':math`\sim`, 'eh.P':['P',R]
 })
}
function estimate(t){
 const k=E(t,4204.28,4207.51)
 const x=1392-735*k
 const y=432-191*k
 const a=E(t,4197.84,4199.44)
 if(t<4204.66)scope(1-E(t,4203.17,4204.66),()=>Z.zoom(t))
 if(a>.001)scope(a,()=>{
   Q.query(t,x,y-111,54+7*k)
   const {a,fn}=Q.avg(t,x,y+77,52+7*k,{mark:1-E(t,4202.76,4205.87),line:0})
   underline(t,(fn.at(-1).r+fn[0].l)/2,y+146,fn.at(-1).r-fn[0].l,4199.62,4201.23,Y,4.5,win(t,4199.45,4204.09,.67))
 })
 if(k>.86)scope(E(k,.86,1),()=>Z.diagram(t,1522,224,.718))
 const s=88
 const X=532,y0=652
 const u=E(t,4224.97,4228.05)
 const row0=row(t,X,y0,s,[
   ['eh.approx',4211.23,4211.94],['eh.n',4212.14,4214.23,.46],['eh.sum',4214.84,4216.23,.394]
 ])
 const end=row0[2]
 at('eh.one',end.x,y0+114,63,t,4216.18,4217.23)
 at('eh.r',end.x,y0-117,63,t,4217.11,4217.88)
 const fn=Q.sigmoid(t,1044,y0,s,'sample')
 const r=fn[4]
 if(u>.001){
  const pp=row(t,r.x+96,496,64,[
   ['ep.sample',4226.81,4228.59],['eh.sim',4228.54,4229.31,.26],['eh.P',4229.16,4230.69,.287]
  ])
  rule(t,r.x,537,r.x,576,4225.58,4226.89,O,4.4,1,14.88)
  letters('through',1548,499,53,W,t,4230.83,4233.07)
  letters('HMC',1751,499,58,C,t,4233.45,4235.88)
 }
 underline(t,(row0[1].l+end.r)/2,836,end.r-row0[1].l+11,4238.73,4240.36,O,4.08,win(t,4238.68,4242.79,.89))
}
function draw(t){
 if(t<4195.83)return Z.draw(t)
 estimate(t)
}
module.exports={init,draw,estimate}
