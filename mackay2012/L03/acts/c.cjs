'use strict'
const tickets=require('./cTickets.cjs'),cutoff=require('./cCutoff.cjs')
const count=require('./cCount.cjs'),normal=require('./cNormal.cjs')
async function init(){await tickets.init();await count.init();await cutoff.init()}
function draw(t){
 if(t<1516.9)tickets.program(t)
 else if(t<1843.08)tickets.recap(t)
 else{
  if(t<2061.24)cutoff.stats(t)
  if(t>2028&&t<2065.62)normal.ruler(t)
  if(t>2060.99&&t<2116.67)normal.curve(t)
  if(t>2114.47)count.draw(t)
 }
}
module.exports={init,draw,end:count.end}
