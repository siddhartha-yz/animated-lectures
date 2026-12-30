'use strict'
const board=require('./d-board.cjs'),ideal=require('./d-ideal.cjs')
const expand=require('./d-expand.cjs'),bound=require('./d-bound.cjs')
const opt=require('./d-opt.cjs'),tree=require('./d-tree.cjs'),close=require('./d-close.cjs')
async function init(){
 await board.init();await ideal.init();await opt.init();await tree.init();await close.init()
}
function draw(t){
 if(t<2725.01)ideal.draw(t)
 else if(t<2830.77)expand.draw(t)
 else if(t<2965)bound.draw(t)
 else if(t<3325.56){
   if(t<3196)opt.draw(t)
   if(t>3175)tree.draw(t)
 }else close.draw(t)
}
module.exports={init,draw}
