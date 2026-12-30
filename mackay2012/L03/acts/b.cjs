'use strict'
const sea=require('./b-sea.cjs'),records=require('./b-record.cjs')
const sum=require('./b-sum.cjs'),tickets=require('./b-lottery.cjs')
async function init(){await sea.init();await tickets.init()}
function draw(t){
 if(t<1192.81){sea.draw(t);records.draw(t)}
 sum.draw(t)
 if(t>1269)tickets.draw(t)
}
module.exports={init,draw,end:require('./b-end.cjs').end}
