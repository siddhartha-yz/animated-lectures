'use strict'
const {E,c,scope}=require('./chalk.cjs'),{pan}=require('./c-sum.cjs')
const E0=require('./e.cjs'),A=require('./f-marginal.cjs'),B=require('./f-labels.cjs')
const C=require('./f-fit.cjs'),I=require('./f-evidence.cjs')
const W=require('./f-compare.cjs'),Z=require('./f-lastset.cjs')
const G=require('./f-return.cjs'),R=require('./f-reply.cjs')
async function init(){await E0.init();await A.init();await B.init();await C.init();await I.init();await W.init();await Z.init()}
function draw(t){
 if(t<3913.22)return A.draw(t)
 if(t<3915.58)return pan(E(t,3913.22,3915.58),()=>A.draw(t),()=>B.draw(t))
 if(t<3962.97)return B.draw(t)
 if(t<3965.16)return pan(E(t,3962.97,3965.16),()=>B.draw(t),()=>C.draw(t))
 if(t<4002.61)return C.draw(t)
 if(t<4004.6){
   scope(1-E(t,4002.61,4003.7),()=>{
    c.beginPath();c.rect(0,0,1920,725);c.clip()
    C.draw(t)
   })
   return I.sample(t,true)
 }
 if(t<4007.73)return I.sample(t,true)
 if(t<4010.86)return pan(E(t,4007.73,4010.86),()=>I.sample(t,true),()=>I.link(t))
 if(t<4024.16)I.link(t)
 if(t>4023.13&&t<4082.07)I.values(t)
 if(t<4079.03)return
 const odds=()=>{I.ratio(t);I.prior(t);I.bars(t)}
 if(t<4154.7)return odds()
 if(t<4157.91)return pan(E(t,4154.7,4157.91),odds,()=>W.compare(t))
 if(t<4207.37)return W.compare(t)
 if(t<4210.7)return pan(E(t,4207.37,4210.7),()=>W.compare(t),()=>Z.draw(t))
 if(t<4311.03)return Z.draw(t)
 if(t<4314.42)return pan(E(t,4311.03,4314.42),()=>Z.draw(t),()=>G.draw(t))
 if(t<4421.44)return G.draw(t)
 if(t<4424.77)return pan(E(t,4421.44,4424.77),()=>G.draw(t),()=>R.draw(t))
 R.draw(t)
}
module.exports={init,draw}
