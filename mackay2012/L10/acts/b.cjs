'use strict'
const {scope,E}=require('./chalk.cjs')
const hist=require('./b-hist.cjs')
const C=require('./b-cdf.cjs')
const mean=require('./b-mean.cjs')
const inverse=require('./b-inverse.cjs')
async function init(){await hist.init();await C.init();await mean.init();await inverse.init()}
function draw(t){
 if(t<923)scope(1-E(t,920.28,921.51),()=>hist.draw(t))
 if(t>=920&&t<957)C.two(t)
 if(t>=951&&t<1027.2)scope(1-E(t,1022.75,1024.66),()=>C.possibilities(t))
 if(t>=1022.25&&t<1147.16)scope(1-E(t,1145.81,1147.16),()=>C.drawCDF(t))
 if(t>=1144.78&&t<1281)mean.draw(t)
 if(t>=1258.88)inverse.draw(t)
}
module.exports={init,draw}
