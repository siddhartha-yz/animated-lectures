const intro=require('./a-disc.cjs')
const task=require('./a-task.cjs')
const board=require('./a-circuit.cjs')
async function init(){await intro.init();await task.init();await board.init()}
function draw(t){
 if(t<82.5)intro.draw(t)
 if(t>=58.6&&t<257.68)task.draw(t)
 if(t>=257.68)board.draw(t)
}
module.exports={init,draw}
