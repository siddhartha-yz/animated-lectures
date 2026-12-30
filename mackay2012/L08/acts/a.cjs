const opening=require('./a-start.cjs'),tw=require('./a-type.cjs'),rt=require('./a-rate.cjs'),ext=require('./a-ext.cjs')
async function init(){for(const s of [opening,tw,rt,ext])await s.init()}
function draw(t){
 if(t<102.4)opening.draw(t)
 if(t>=99.8&&t<420.6)tw.draw(t)
 if(t>=400&&t<520.5)rt.draw(t)
 if(t>514.8)ext.draw(t)
}
module.exports={init,draw}
