const start=require('./c-open.cjs'),live=require('./c-live.cjs'),board=require('./c-table.cjs')
const {trial}=require('./c-trial.cjs'),late=require('./c-late.cjs')
const compare=require('./c-compare.cjs')
const weights=require('./b-weights.cjs')
async function init(){
 await weights.init();await live.init();await board.init()
}
function draw(t){
 if(t<1414)start.open(t)
 board.table(t)
 trial(t)
 compare.draw(t)
 late.draw(t)
}
module.exports={init,draw}
