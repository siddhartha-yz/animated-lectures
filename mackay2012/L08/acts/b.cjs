const th=require('./b-theorem.cjs'),v=require('./b-circles.cjs'),m=require('./b-matrix.cjs'),s=require('./b-syndrome.cjs')
async function init(){for(const f of [th,v,m,s])await f.init()}
function draw(t){
 if(t<1112.5)th.draw(t)
 if(t>=1106&&t<1255)v.draw(t)
 if(t>=1246&&t<1409)m.draw(t)
 if(t>=1402)s.draw(t)
}
module.exports={init,draw}
