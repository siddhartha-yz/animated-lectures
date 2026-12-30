const A=require('./d-four.cjs'),B=require('./d-ternary.cjs'),V=require('./d-vote.cjs'),O=require('./d-optimal.cjs'),H=require('./d-task.cjs')
async function init(){await A.init();await B.init();await V.init();await O.init();await H.init()}
function draw(t){
 if(t<2298)A.draw(t)
 if(t>2293.23&&t<2486.32)B.draw(t)
 if(t>=2486.32&&t<2651.7)V.draw(t)
 if(t>=2651.7&&t<2733.2)O.draw(t)
 if(t>=2733.2)H.draw(t)
}
module.exports={init,draw}
