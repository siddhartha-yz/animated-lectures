'use strict'
const circ=require('./b-circuits.cjs')
const weight=require('./b-weight.cjs')
const demo=require('./b-demo.cjs')
const loss=require('./c-loss.cjs')
const food=require('./c-produce.cjs')
const fit=require('./c-fit.cjs')
const grad=require('./c-gradient.cjs')
const curves=require('./c-curves.cjs')
const decay=require('./c-decay.cjs')
const {enter,E,scope,c,local}=require('./ink.cjs')
async function init(){await circ.init();await weight.init();await demo.init();await loss.init();await fit.init();await grad.init();await decay.init()}
function previous(t){enter(t,1982.73,1988.36,loss.draw,food.produce,1)}
function learning(t){
 const p=E(t,2063.21,2066.27)
 if(p<=0)return previous(t)
 if(p>=1)return grad.draw(t)
 c.save();c.beginPath();c.rect(48,0,1824,884);c.clip()
 c.save();c.translate(-868*p,0);scope(1-E(p,.21,.74),()=>previous(t));c.restore()
 c.save();c.translate(617*(1-p),0);scope(E(p,.03,.46),()=>grad.draw(t));c.restore()
 c.restore()
}
function iterations(t){enter(t,2188.67,2191.38,learning,curves.draw,1)}
function draw(t){enter(t,2300.79,2305.28,iterations,decay.draw,-1)}
module.exports={init,draw}
