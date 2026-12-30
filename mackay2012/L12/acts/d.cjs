const importance=require('./d-importance.cjs')
const comp=require('./d-compare.cjs')
const board=require('./d-board.cjs')
const reject=require('./d-rejection.cjs')
const close=require('./d-close.cjs')
async function init(){await importance.init();await comp.init();await board.init();await reject.init();await close.init()}
function draw(t){
  if(t<2509.82)importance.draw(t)
  else if(t<2705.8)comp.draw(t)
  else if(t<2889.9)board.draw(t)
  else if(t<3090.96)reject.draw(t)
  else close.draw(t)
}
module.exports={init,draw}
