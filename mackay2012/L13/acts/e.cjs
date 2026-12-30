const S=require('./ink.cjs'),A=require('./a-gibbs.cjs'),P=require('./d-plot.cjs'),J=require('./c-strip.cjs'),B=require('./e-first.cjs'),C=require('./e-pair.cjs'),T=require('./e-series.cjs'),O=require('./e-order.cjs')
async function init(){await S.init({...A.data,...P.data,...J.data,...B.data,...C.data,...T.data,...O.data})}
function draw(t){
 if(t<3648.4)B.scene(t)
 if(t>3639.4&&t<3763.39)C.scene(t)
 if(t>=3763.39&&t<3873.61)T.scene(t)
 if(t>3851.96)O.scene(t)
}
module.exports={init,draw}
