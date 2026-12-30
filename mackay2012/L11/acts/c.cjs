const first=require('./c-read.cjs')
const tail=require('./c-tail.cjs')
const demo=require("./c-demo.cjs")
const weights=require("./c-weight.cjs")
async function init(){await first.init();await weights.init();await demo.init()}
function draw(t){if(t<1773)first.draw(t);if(t>1769&&t<1844.9)tail.draw(t); if(t>1841&&t<2059.97)weights.draw(t); if(t>=2059.97)demo.draw(t)}
module.exports={init,draw}
