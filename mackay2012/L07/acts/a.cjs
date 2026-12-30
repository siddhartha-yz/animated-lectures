const network=require('./a-network.cjs')
const bayes=require('./a-bayes.cjs')
const info=require('./a-information.cjs')
const channels=require('./a-channels.cjs')
const tail=require('./a-tail.cjs')
async function init(){
 for (let part of [network,bayes,info,channels,tail])await part.init()
}
function draw(t){if(t<372)bayes.draw(t);if(t>359)info.draw(t);if(t>525)channels.draw(t);if(t>696)tail.draw(t)}
module.exports={init,draw}
