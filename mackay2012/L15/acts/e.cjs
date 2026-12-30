'use strict'
const groups=require('./e-hmc.cjs')
async function init(){await groups.init()}
function draw(t){groups.draw(t)}
module.exports={init,draw}
