const tasks=require('./b-tasks.cjs')
const magnet=require('./b-magnet.cjs')
const physics=require('./b-physics.cjs')
const estimate=require('./b-estimate.cjs')
async function init(){await tasks.init();await magnet.init();await physics.init();await estimate.init()}
function draw(t){
 if(t<1078)tasks.draw(t)
 else if(t<=1309.34)magnet.draw(t)
 else if(t<1517)physics.draw(t)
 else estimate.draw(t)
}
module.exports={init,draw}
