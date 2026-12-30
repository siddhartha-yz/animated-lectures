// Cambridge 2012, L01; absolute seconds [1843,2807).
const bayes=require('./cBayes.cjs'),decision=require('./cDecision.cjs')
const forward=require('./cForward.cjs'), rate=require('./cRate.cjs')
async function init(){
 await decision.init() // includes Bayes, likelihood and shared labels
 await forward.init()
 await rate.init()
}
function draw(t){
 if(t<2123.8)bayes.draw(t)
 if(t>=2079&&t<2439)decision.draw(t)
 if(t>=2429.6&&t<2643.42)forward.draw(t)
 if(t>=2597.38)rate.draw(t)
}
module.exports={init,draw}
