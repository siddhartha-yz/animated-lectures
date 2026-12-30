'use strict'
// Projection and chalk, pp.97–107. A single probability integral
// stays at the top while the lecturer exchanges the middle factor.
const M=require('./f-maps.cjs')
const S=require('./f-samples.cjs')
const T=require('./f-series.cjs')
const A=require('./e-extrapolation.cjs')
const Q=require('./e-prediction.cjs')
const Z=require('./e-weights.cjs')
const H=require('./e-hmc.cjs')
const {c,E,mix,ramp,win,scope,local,letters,math,load,at,row,layout,paint,enter,arrowPath,underline,under,rule,stroke,ink,W,R,C,Y,O,G,L}=require('./ink.cjs')
async function init(){
 await M.init()
 await load({
   'fm.star':[math`\underline w^*`,O],
   'fm.delta':[math`\delta`,R],'fm.minus':'-',
   'fm.x':['x',C],'fm.Q':['Q',G],'fm.theta':[math`\theta`,L]
 })
}
function lhs(t,x,y,s){
 Q.query(t,x,y,s)
 const {a}=Q.avg(t,x,y+2.61*s,s*.938,{line:1-E(t,4329.17,4331.41)})
 const u=win(t,4351.18,4355.64,.87)+win(t,4391.91,4396.18,.86)
 if(u>.001)under(t,a[4],-1,0,R,.816,u)
}
function product(t,x,y,s,laplace){
 const a=laplace?4395.19:4336.26
 const v=laplace?4396.37:4337.49
 const d=laplace?4397.49:4338.77
 const f=laplace?4408.33:4345.13
 const g=laplace?4411.75:4348.69
 const mid=laplace?[
  ['fm.Q',4398.64,4400.71,.499],['cl.L',4400.68,4401.64,.037],
  ['ep.w',4401.63,4403.89,.061],['ep.del',4403.88,4404.89,.198],
  ['fm.theta',4405.15,4406.52,.187],['cl.R',4406.49,4407.68,.044]
 ]:[
  ['fm.delta',4340.19,4341.23,.401],['cl.L',4341.19,4341.66,.03],
  ['ep.w',4341.64,4342.31,.039],['fm.minus',4342.27,4342.81,.17],
  ['fm.star',4342.77,4344.01,.163],['cl.R',4344.01,4344.53,.044],
  ['eg.times',4345.07,4345.44,.271]
 ]
 const z=(g-f)/6
 return row(t,x,y,s,[
   ['eh.approx',a,a+.84],['ep.int',v,d,.349],['ep.d',d,d+.46,.182],['ep.w',d+.45,d+1.06,.032],
   ...mid,
   ['ep.sig',f+.53,f+z+.47,.316],['cl.L',f+z+.46,f+z*2+.32,.04],
   ['fm.x',f+z*2+.31,f+z*3+.21,.042],['ep.sem',f+z*3+.2,f+z*4,.067],
   ['ep.w',f+z*4,f+z*5,.166],['cl.R',f+z*5,g,.047]
 ])
}
function delta(t){
 const s=win(t,4356.48,4360.96,1.53)
 const u=E(t,4330.65,4333.16)
 local(960-375*s,443,1-.321*s,()=>{
  c.translate(-960,-443)
  lhs(t,960,302-159*u,84)
  arrowPath(t,[[395,428],[283,482],[282,665],[394,639]],4333.14,4335.79,W,4.18,16.3)
  const p=product(t,960,639,83,false)
  const v=E(t,4353.04,4355.63)
  Q.oval((p[4].l+p[9].r)/2,639,(p[9].r-p[4].l)/2+23,89,R,v,4.5)
 })
 if(s>.001)scope(E(s,.63,1),()=>{
  A.panel(t,1487,436,.842,undefined,{legend:false,marks:true,h1:win(t,4357.42,4359.85,.45),h2:win(t,4359.14,4360.41,.38)})
 })
}
function laplace(t){
 const k=E(t,4389.84,4393.81)
 const a=E(t,4413.91,4417.62)
 if(a<.999){
  local(960,441-187*k-730*a,1-.48*k,()=>{
    c.translate(-960,-441)
    H.estimate(t)
  })
 }
 const q=product(t,959,668-89*a,95,true)
 const center=(q[4].l+q[9].r)/2
 const u=win(t,4417.38,4420.21,.53)
 under(t,q[4],4417.74,4418.79,G,.819,u)
 // This is the lecturer's arrow down to Q. The later, longer
 // arrow starts at Laplace and *ends* at the word Normal.
 arrowPath(t,[[center+46,351],[center+45,390],[center+3,414],[center,476]],4419.09,4420.22,G,4.31,17.8)
 letters('e.g.',center-55,272,68,W,t,4420.39,4421.42)
 letters('Normal',center+138,272,72,G,t,4421.38,4424.14)
 const b=win(t,4424.55,4429.65,.651)+win(t,4441.49,4446.5,.51)
 underline(t,(q[1].l+q.at(-1).r)/2,728,q.at(-1).r-q[1].l,4424.84,4427.83,W,4.4,b)
 letters('Laplace’s',1511,168,79,L,t,4434.16,4437.31)
 letters('method',1659,276,76,L,t,4437.24,4439.34)
 ink('M1559 332 C1474 419 1310 431 1285 259 C1261 84 1163 103 1075 190',L,4.47,E(t,4439.29,4441.39))
 rule(t,1094,152,1074,192,4441.34,4441.64,L,4.27)
 rule(t,1074,192,1116,179,4441.58,4441.92,L,4.27)
}
function run(t){
 if(t<4325.86)return S.draw(t)
 if(t<4360.26)return enter(t,4325.86,4328.91,S.input,delta)
 if(t<4386.29)return enter(t,4360.26,4361.94,delta,M.compare,1)
 if(t<4448.1)return enter(t,4386.29,4388.74,M.compare,laplace,1)
 if(t<4459.67)return enter(t,4448.1,4449.58,laplace,M.flip)
 if(t<4487.54)return enter(t,4459.67,4461.1,M.flip,T.objective,1)
 if(t<4491.46)return enter(t,4487.54,4488.94,T.objective,M.flip)
 if(t<4533.61)return enter(t,4491.46,4492.91,M.flip,M.gaussian,1)
 enter(t,4533.61,4535,M.gaussian,M.compare,1)
}
module.exports={init,draw:run,delta,laplace}
