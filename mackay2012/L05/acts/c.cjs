const T=require('./c-twins.cjs')
const O=require('./c-oracle.cjs')
const U=require('./c-counts.cjs')
const B=require('./b-board.cjs'),F=require('./c-forecast.cjs')
async function init(){await B.init();await F.init();await U.init();await O.init()}
function draw(t){if(t<1417.59)F.draw(t);if(t>=1414.78&&t<1639.71)U.draw(t);if(t>=1636.94&&t<1869.26)T.draw(t);if(t>=1867.55)O.draw(t)}
module.exports={init,draw}
