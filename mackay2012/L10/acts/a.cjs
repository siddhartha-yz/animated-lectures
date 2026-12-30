'use strict'
const {scope,E}=require('./chalk.cjs')
const choice=require('./a-choice.cjs')
const fit=require('./a-fit.cjs')
const density=require('./a-density.cjs')
const log=require('./a-log.cjs')
async function init(){await choice.init();await fit.init();await density.init()}
function draw(t){
 if(t<349)choice.draw(t)
 if(t>295&&t<479)scope(1-E(t,474.71,477.83),()=>fit.draw(t))
 if(t>=475.4)density.draw(t)
 if(t>=626)log.draw(t)
}
module.exports={init,draw}
