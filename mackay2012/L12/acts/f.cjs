const theory=require('./f-gibbs.cjs')
const chain=require('./f-chain.cjs')
const mix=require('./f-mix.cjs')
const close=require('./f-close.cjs')
const {scope,E}=require('./ink.cjs')
async function init(){await theory.init();await chain.init();await mix.init();await close.init()}
function draw(t){
 if(t<4282.81)theory.draw(t)
 if(t>4281.49&&t<4522)chain.draw(t)
 if(t>4499.39&&t<4834.08)scope(1-E(t,4831.46,4834.06),()=>mix.draw(t))
 if(t>4824.13)close.draw(t)
}
module.exports={init,draw}
