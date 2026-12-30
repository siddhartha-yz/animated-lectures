'use strict'
const table=require('./a-table.cjs'),open=require('./a-open.cjs')
const guess=require('./a-guess.cjs')
const match=require('./a-match.cjs')
const bucket=require('./a-bucket.cjs')
async function init(){await table.init()}
function draw(t){if(t<221.66)open.draw(t);else if(t<389.12)guess.draw(t);else if(t<511.94)match.draw(t);else bucket.draw(t)}
module.exports={init,draw}
