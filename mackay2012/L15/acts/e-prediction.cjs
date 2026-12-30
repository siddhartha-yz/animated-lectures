'use strict'
const B0=require('./e-bayes.cjs')
const A=require('./e-extrapolation.cjs')
const food=require('./c-produce.cjs')
const {c,E,mix,ramp,clamp,win,scope,local,math,load,at,row,layout,paint,letters,rule,rect,underline,under,line,arrow,arrowPath,ink,enter,stroke,disk,graph,wrap,G,Y,O,C,L,B,R,W}=require('./ink.cjs')
async function init(){
 await B0.init()
 await load({
   'ep.P':'P','ep.mid':math`\bigm|`,'ep.del':math`\mid`,
   'ep.t':[math`t_{N+1}`,L],'ep.x':[math`x_{N+1}`,C],
   'ep.1':['1',L],'ep.data':[math`\{\mathrm{Data}\}`,G],
   'ep.dots':math`\ldots`,'ep.d':math`\mathrm{d}`,'ep.int':math`\int`,
   'ep.posterior':[math`P(\underline{w}\mid\mathrm{Data})`,R],
   'ep.sig':['y',Y],'ep.w':[math`\underline w`,O],
   'ep.sample':[math`\underline w^{(r)}`,O],
   'ep.sem':';','ep.delta':math`\delta`
 })
}
function title(t,x,y,f=1){
 local(x,y,f,()=>{
   c.translate(-960,-201)
   letters('Inference',736,130,84,C,t,3900.83,3903.66)
   arrowPath(t,[[790,196],[798,239],[832,258],[894,257]],3903.8,3904.61,W,4.04,16)
   letters('Prediction',1134,255,85,Y,t,3904.66,3908.42)
 })
}
function query(t,x=960,y=370,s=82){
 return row(t,x,y,s,[
   ['ep.P',3912.33,3913.18],['cl.L',3913.19,3914.09,.076],
   ['ep.t',3914.03,3916.74,.045],['cl.eq',3916.74,3917.43,.192],
   ['ep.1',3917.41,3917.97,.195],['ep.mid',3917.97,3918.52,.262],
   ['ep.x',3918.53,3921.34,.237],['cl.comma',3933.83,3934.54,.051],
   ['ep.data',3934.68,3937.97,.173],['cl.comma',3938,3938.62,.043],
   ['ep.dots',3938.54,3939.59,.171],['cl.R',3939.56,3940.56,.078]
 ])
}
function sigmoid(t,x,y,s,mode='weight'){
 const sample=mode==='sample'
 return row(t,x,y,s,sample?[
  ['ep.sig',4218.39,4219.47],['cl.L',4219.5,4220.02,.037],
  ['ep.x',4220.02,4221.85,.05],['ep.sem',4221.91,4222.45,.09],
  ['ep.sample',4222.82,4224.82,.169],['cl.R',4224.81,4225.42,.039]
 ]:[
  ['ep.sig',3960.07,3961.56],['cl.L',3961.58,3962.55,.037],
  ['ep.x',3962.57,3965.24,.05],['ep.sem',3965.24,3965.81,.09],
  ['ep.w',3965.84,3967.21,.164],['cl.R',3967.21,3968.34,.039]
 ])
}
function avg(t,x=960,y=622,s=79,opt={}){
 const {mark=0,line=1,focus=false}=opt
 const u=s/79
 const a=row(t,x-230*u,y,s,[
   ['cl.eq',3951.34,3952.48],['ep.int',3952.88,3954.21,.273],
   ['ep.d',3954.19,3954.78,.185],['ep.w',3954.81,3955.52,.031],
   ['ep.posterior',3955.82,3959.24,.511]
 ])
 const fn=sigmoid(t,x+380*u,y,s)
 if(line>0)underline(t,(a[0].l+fn.at(-1).r)/2,y+121*u,fn.at(-1).r-a[0].l,3969.28,3970.58,W,4.3*u,line)
 if(focus){
  underline(t,(fn[0].l+fn.at(-1).r)/2,y+76*u,fn.at(-1).r-fn[0].l,3977.65,3979.33,Y,4.38*u,win(t,3977.57,3980.84,.48))
  under(t,a[4],3979.82,3981.91,R,.836,win(t,3979.68,3984.25,.52))
 }
 if(mark>0)oval(a[4].x,y,a[4].w*.55,83*u,R,mark,4.31*u)
 return {a,fn}
}
function oval(x,y,rx,ry,col,p,sw=4.77){
 if(p<=.001)return
 c.beginPath()
 c.ellipse(x,y,rx,ry,-.012,-1.75,-1.75+6.35*p)
 stroke(col,sw)
}
function next(t){
 const u=E(t,3894.07,3900.74)
 const leave=E(t,3907.73,3911.63)
 const sample=win(t,3922.95,3935.91,2.33)
 if(leave<1)scope(1-leave,()=>{
   local(960-481*u,440,1-.542*u,()=>{
     c.translate(-960,-440)
     B0.gaussian(t)
   })
 })
 if(t>3900.78){
   title(t,1413-453*leave-436*sample,439-286*leave,.947-.214*leave)
 }
 if(t>3912.06){
   const move=E(t,3931.85,3935.28)
   const q=query(t,1056-304*sample-96*move,422+28*sample-44*move,86-16*sample)
   if(sample>.001){
     scope(E(sample,.52,.95),()=>A.panel(t,1414,452,.814,undefined,{legend:false,marks:true,h1:win(t,3926.4,3927.51,.228),h2:win(t,3927.21,3928.17,.239)}))
     scope(1-E(t,3933.9,3935.29),()=>{
       food.potato(E(t,3929.56,3930.83),246,660,.706)
       food.carrot(E(t,3930.68,3931.69),447,652,.767)
       food.raisin(E(t,3931.45,3932.67),633,648,.793)
       food.pebble(E(t,3932.28,3933.5),819,655,.784)
     })
   }
 }
}
function methods(t){
 const n=E(t,3983.78,3987.17)
 const merge=E(t,3999.79,4003.62)
 if(n<.35)scope(1-E(n,0,.35),()=>title(t,960,153,.733))
 query(t,960,378-231*n-48*merge,86)
 const y=622-259*n-55*merge
 const mark=E(t,4008.87,4010.76)
 avg(t,960,y,79,{mark,line:1-merge,focus:true})
 if(n>.001&&merge<1){
   scope(1-merge,()=>{
    letters('Monte Carlo methods',961,561,62,C,t,3987.93,3989.86)
    letters('Variational methods',961,671,62,G,t,3989.92,3991.95)
    letters('Laplace’s method',961,781,62,L,t,3996.99,3998.66)
   })
 }
 if(t>4010.53)link(t)
}
function link(t){
 const u=E(t,4010.76,4013.82)
 if(u<.001)return
 scope(u,()=>{
   const p=B0.posterior(t,959,574,68,{revisit:true})
   oval(430,574,219,76,R,E(t,4014.26,4015.86),4.1)
   arrowPath(t,[[859,393],[784,461],[502,420],[443,495]],4011.14,4014.01,R,4.09,16)
   underline(t,841,596,190,4017.07,4018.71,L,4.74,win(t,4017.03,4019.84,.42))
 })
 if(t>4018.5){
   const v=E(t,4018.52,4020)
   scope(v,()=>{
    const p=B0.objective(t,960,772,75)
    wrap(t,960,772,p.at(-1).r-p[0].l+77,129,4019.23,4022.49,L)
   })
 }
}
function draw(t){
 if(t<=3894.07)return B0.draw(t)
 if(t<=3951.28)return next(t)
 methods(t)
}
module.exports={init,draw,query,sigmoid,avg,title,oval,methods}
