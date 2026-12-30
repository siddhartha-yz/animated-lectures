'use strict'
const theorem=require('./d-theorem.cjs')
const names=require('./d-names.cjs')
const bag=require('./d-bag.cjs')
const proof=require('./d-proof.cjs')
const general=require('./d-general.cjs')
async function init(){await proof.init();await general.init();await bag.init();await theorem.init()}
function draw(t){if(t<2476.37)proof.draw(t);else if(t<2625.02)general.draw(t);else if(t<2851.07)names.draw(t);else theorem.draw(t)}
module.exports={init,draw}
