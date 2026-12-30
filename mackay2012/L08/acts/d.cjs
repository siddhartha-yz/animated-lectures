'use strict'
const S=require('./board.cjs'),C=require('./c.cjs'),F=require('./d-event.cjs'),R0=require('./d-slip.cjs'),D=require('./d-graph.cjs')
const A=require('./d-average.cjs')
const H=require("./d-parity.cjs")
async function init(){await C.init();await F.init();await D.init();await A.init();await H.init()}
function draw(t){
 if(t<2491.25)F.continuity(t)
 if(t>2486.69&&t<2719.25){
  F.event(t)
  R0.slips(t)
  if(t>2547)F.graphTitle(t)
  if(t>2649)D.graph(t)
 }
 if(t>=2719.25&&t<2875.9)D.bound(t)
 if(t>=2875.9&&t<3025.36)A.firstStage(t)
 if(t>=3025.36&&t<3086.21)A.probability(t)
 if(t>=3086.21)H.exercise(t)
}
module.exports={draw,init}
