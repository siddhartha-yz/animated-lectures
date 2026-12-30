'use strict'
const prev=require('./b-end.cjs'),market=require('./cMarket.cjs'),length=require('./cLength.cjs'),trade=require('./cTrade.cjs')
const glove=require('./cGlove.cjs')
async function init(){await prev.init();await market.init();await length.init();await trade.init()}
function draw(t){
 if(t<1919)trade.intro(t)
 if(t<2019.74)trade.rank(t)
 if(t>=1986.41&&t<2165.15)glove.draw(t)
 if(t>=2160&&t<2243.76)length.draw(t)
 if(t>=2241.45)market.draw(t)
}
module.exports={init,draw}
