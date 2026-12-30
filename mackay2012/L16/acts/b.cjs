const pre=require('./b-hebb.cjs'),last=require('./b-weights.cjs')
async function init(){await last.init()}
function draw(t){if(t<1103.33)pre.draw(t);else last.draw(t)}
module.exports={init,draw}
