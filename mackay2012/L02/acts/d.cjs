'use strict'
const task=require('./d-work.cjs')
const lot=require('./d-lottery.cjs')
const doubt=require('./d-relevance.cjs')
const board=require('./d-board.cjs')
const {cake}=require('./d-cake.cjs')
const change=require('./d-reweigh.cjs')
async function init(){await board.init();await change.init();await lot.init();await task.init()}
function draw(t){
 if(t<2387.56)board.maxima(t)
 else if(t<2450.44)cake(t)
 else if(t<2541.34)change.table(t)
 else if(t<2594.36)change.duel(t)
 else if(t<2801.61)doubt.draw(t)
 else if(t<2911.41)lot.wheels(t)
 else if(t<2976.43)lot.assignment(t)
 else task.work(t)
}
module.exports={init,draw}
