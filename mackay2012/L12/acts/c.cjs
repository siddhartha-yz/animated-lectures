const goal=require('./c-no.cjs')
const example=require('./c-blindfold.cjs')
const experiment=require('./c-uniform.cjs')
const weight=require('./c-weight.cjs')
const proof=require('./c-why.cjs')
const {scope,E}=require('./ink.cjs')
async function init(){
  await goal.init();await example.init();await experiment.init();await proof.init()
}
function draw(t){
 if(t<1808.73)goal.draw(t)
 if(t>=1806.18&&t<2018.16)example.draw(t)
 if(t>=2018.16&&t<2085.06)experiment.draw(t)
 if(t>=2081.21&&t<2269.4)scope(E(t,2081.21,2083.44),()=>weight.draw(t))
 if(t>=2269.4)proof.end(t)
}
module.exports={init,draw}
