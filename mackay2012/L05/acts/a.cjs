const A=require('./a-symbol.cjs'),H=require('./a-huffman.cjs')
const M=require('./a-market.cjs')
const D=require('./a-coin.cjs')
async function init(){await A.init();await H.init();await M.init();await D.init()}
function draw(t){
 if(t<116)A.recap(t)
 if(t>=116&&t<324.84)H.draw(t)
 if(t>=318.11&&t<463.5)M.draw(t)
 if(t>=463.5)D.draw(t)
}
module.exports={init,draw}
