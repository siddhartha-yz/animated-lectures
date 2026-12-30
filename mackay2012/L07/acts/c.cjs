const F=require('./c-graph.cjs'),P=require('./c-proof.cjs'),D=require('./c-rate.cjs')
async function init(){await F.init();await P.init();await D.init()}
function draw(t){if(t<1867.91)F.draw(t);else if(t<2044.64)P.draw(t);else D.draw(t)}
module.exports={init,draw}
