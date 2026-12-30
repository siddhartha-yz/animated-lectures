'use strict'
const circ=require('./b-circuits.cjs')
const demo=require('./b-demo.cjs')
const cls=require('./b-class.cjs')
const weight=require('./b-weight.cjs')
const {enter}=require('./ink.cjs')
async function init(){await circ.init();await weight.init();await cls.init();await demo.init()}
function draw(t){
 if(t>=1274)return enter(t,1388.73,1395.45,cls.draw,demo.draw,1)
 return enter(t,1083.74,1088.73,circ.draw,weight.draw)
}
module.exports={init,draw}
