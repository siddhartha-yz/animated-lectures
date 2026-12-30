const tools=require('./a-tools.cjs')
const cluster=require('./a-cluster.cjs')
const scribes=require('./a-scribes.cjs')
const bayes=require('./a-bayes.cjs')
const game=require('./a-game.cjs')
const {scope,E}=require('./ink.cjs')
async function init(){await tools.init();await game.init()}
function draw(t){
 if(t<156)tools.draw(t)
 if(t>=153&&t<378)cluster.draw(t)
 if(t>=312&&t<367)scribes.draw(t)
 if(t>=378&&t<444.36)bayes.names(t)
 if(t>=444.36&&t<569){
   const m=bayes.main(t)
   if(t<466)bayes.product(t,m)
   scope(1-E(t,568.81,575.64),()=>bayes.logarithm(t,m))
 }
 if(t>=569){
   scope(1-E(t,568.81,575.64),()=>bayes.logarithm(t,bayes.main(t,{alpha:0})))
   game.draw(t)
 }
}
module.exports={init,draw}
