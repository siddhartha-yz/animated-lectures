const D=require('./d-dyadic.cjs')
const P=require('./d-partition.cjs')
const K=require('./d-sketch.cjs')
const Z=require('./d-zoom.cjs')
const U=require('./d-adaptive.cjs')
const F=require('./d-english.cjs')
async function init(){await D.init();await P.init();await Z.init()}
const {E,slip}=require('./ink.cjs')
function draw(t){
  D.draw(t)
  P.draw(t)
  if(t>=2575.31&&t<2645.88){
     const q=E(t,2641.35,2644.23)
     slip(960+469*q,440,1-.51*q,()=>K.draw(t))
  }
  Z.draw(t)
  if(t>2914.31){const q=E(t,2914.42,2917.45);slip(960,439+229*q,1-.49*q,()=>U.draw(t))}else U.draw(t)
  F.draw(t)
}
module.exports={init,draw}
