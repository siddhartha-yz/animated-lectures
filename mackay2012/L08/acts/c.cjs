const S=require('./board.cjs')
const M=require('./b-matrix.cjs'),B=require('./b-syndrome.cjs'),K=require('./c-tickets.cjs'),D=require('./c-method.cjs'),P=require('./c-scale.cjs'),A=require('./c-average.cjs'),F=require('./c-decode.cjs'),Q=require('./c-failure.cjs')
async function init(){for(const mod of [M,B,K,D,P,A,F,Q])await mod.init()}
function draw(t){
 if(t<1750.8)K.first(t)
 if(t>1747&&t<1821)D.approach(t)
 if(t>1818.22&&t<1936)S.scope(1-S.E(t,1929.56,1933.43),()=>P.scaleScene(t))
 if(t>1896&&t<2012.3)A.draw(t)
 if(t>2009.4&&t<2116.3)F.intro(t)
 if(t>2112&&t<2202.3)S.scope(1-S.E(t,2198.7,2202.27),()=>F.encode(t))
 if(t>2178)Q.draw(t)
}
module.exports={init,draw}
