const end=require('./a-tail.cjs'),game=require('./a-game.cjs')
const intro=require('./a-recap.cjs')
const info=require('./a-information.cjs')
const {scope,E}=require('./a-pen.cjs')
async function init(){await intro.init();await info.init();await end.init();await game.init()}
function draw(t){if(t<258)intro.recap(t)
 if(t>241&&t<519.46)scope(1-E(t,514.62,519.45),()=>game.play(t))
 if(t>489&&t<652.21)info.summary(t)
 if(t>648)end.tail(t)}
module.exports={init,draw}
