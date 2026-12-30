const history=require('./h-history.cjs')
const rate=require('./h-rate.cjs')
const density=require('./h-density.cjs')
const stream=require('./h-stream.cjs')
const performance=require('./h-performance.cjs')
const close=require('./h-close.cjs')
async function init(){await history.init();await rate.init();await density.init();await stream.init();await performance.init();await close.init()}
function draw(t){
 if(t<5491.51)history.draw(t)
 rate.draw(t)
 density.draw(t)
 stream.draw(t)
 performance.draw(t)
 close.draw(t)
}
module.exports={init,draw}
