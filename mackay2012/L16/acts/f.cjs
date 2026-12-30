const road=require('./f-road.cjs'),board=require('./f-board.cjs')
const tour=require('./f-tour.cjs')
const matrix=require('./f-matrix.cjs')
const colleges=require('./f-colleges.cjs')
async function init(){await road.init();await board.init();await matrix.init();await colleges.init()}
function draw(t){
 if(t<=4079.21)board.draw(t)
 if(t>=4052.68&&t<4275.96)tour.draw(t)
 if(t>3846.4&&t<4641.1)matrix.draw(t)
 if(t>4638.24)colleges.draw(t)
}
module.exports={init,draw}
