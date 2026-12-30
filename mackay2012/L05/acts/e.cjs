const P=require('./e-proof.cjs')
const C=require('./e-cost.cjs')
const M=require('./e-model.cjs')
const D=require('./e-dasher.cjs')
const Q=require('./e-question.cjs')
async function init(){await P.init();await C.init();await D.init();await Q.init()}
function draw(t){P.draw(t);C.draw(t);M.draw(t);D.draw(t);Q.draw(t)}
module.exports={init,draw}
