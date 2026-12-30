'use strict'
const comm=require('./d-communication.cjs')
const fn=require('./d-functions.cjs')
const fit=require('./d-regression.cjs')
const {enter}=require('./ink.cjs')
async function init(){await comm.init();await fn.init();await fit.init()}
function draw(t){enter(t,2813.73,2815.8,comm.draw,fit.draw,1)}
module.exports={init,draw}
