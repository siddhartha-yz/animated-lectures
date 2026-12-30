'use strict'
const recall=require('./c-recall.cjs'),board=require('./c-board.cjs')
const curves=require('./c-slices.cjs'),sum=require('./c-sum.cjs'),compare=require('./c-compare.cjs')
async function init(){await recall.init();await compare.init()}
function draw(t){
 if(t<1605.54)recall.draw(t)
 if(t>=1603&&t<1747.55)board.draw(t)
 if(t>=1745.02&&t<1992.45)curves.draw(t)
 if(t>=1992.45&&t<2104.01)sum.draw(t)
 if(t>=2104.01)compare.draw(t)
}
module.exports={init,draw}
