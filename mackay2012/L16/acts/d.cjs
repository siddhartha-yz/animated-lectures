const C=require('./c.cjs'),start=require('./d-open.cjs'),live=require('./d-live.cjs')
const growth=require('./d-growth.cjs'),trials=require('./d-trials.cjs')
const matrix=require('./d-matrix.cjs'),damage=require('./d-damage.cjs')
async function init(){await C.init();await live.init();await matrix.init();await growth.init()}
function draw(t){
 if(t<2254.8)start.draw(t)
 if(t>2254.07&&t<2294.8)matrix.damage(t)
 if(t>2291.27&&t<2526.31)damage.frame(t)
 if(t>=2520.43)growth.frame(t)
 if(t>=2590.35)matrix.m(t)
 if(t>=2938.22)matrix.x(t)
 if(t>=2660)trials.draw(t)
}
module.exports={init,draw}
