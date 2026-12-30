'use strict'
const world=require('./b-world.cjs'),recap=require('./b-recap.cjs')
const emma=require('./b-emma.cjs')
const dasher=require('./b-dasher.cjs'),coin=require('./b-coin.cjs')
const pin=require('./b-pin.cjs')
const end=require('./b-random.cjs')
async function init(){await world.init()}
function draw(t){
 if(t<823.49)world.scope(1-world.E(t,820.67,823.49),()=>recap.draw(t))
 if(t>821.65&&t<1045.82)world.scope(1-world.E(t,1042.27,1045.77),()=>emma.draw(t))
 if(t>1044.4&&t<1115.01)world.scope(1-world.E(t,1111.65,1113.49),()=>dasher.draw(t))
 if(t>1112.18&&t<1217.43)world.scope(1-world.E(t,1213.11,1217.42),()=>coin.draw(t))
 if(t>1214.61&&t<1453.06)world.scope(1-world.E(t,1447.82,1452.34),()=>pin.draw(t))
 if(t>1447.43)end.draw(t)
}
module.exports={init,draw}
