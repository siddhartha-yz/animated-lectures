'use strict'
const D=require('./d.cjs')
const M=require('./e-rows.cjs')
const A=require('./e-mean.cjs')
const R=require('./e-rate.cjs')
const U=require('./e-union.cjs')
const Z=require('./e-end.cjs')
async function init(){await D.init();await M.init();await A.init();await R.init();await U.init();await Z.init()}
function draw(t){if(t<3389.81)M.rows(t);else if(t<3509.59)A.sum(t);else if(t<3645)R.proof(t);else if(t<3899.18)U.draw(t);else Z.draw(t)}
module.exports={init,draw}
