const B=require('./b-board.cjs'),X=require('./b-context.cjs')
async function init(){await B.init();await X.init()}
function draw(t){
 if(t<626.58)B.opening(t)
 if(t>=607&&t<880)B.game(t)
 if(t>=880)X.draw(t)
}
module.exports={init,draw}
