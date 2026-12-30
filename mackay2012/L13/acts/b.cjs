const S=require('./ink.cjs'),T=require('./b-toy.cjs'),Q=require('./b-questions.cjs'),V=require('./b-variance.cjs'),R=require('./b-run.cjs'),H=require('./b-hist.cjs')
async function init(){await S.init({...T.data,...Q.data,...V.data,...R.data,...H.data})}
function draw(t){
 if(t<988.3)T.toy(t)
 if(t>=985.15&&t<1291)Q.questions(t)
 if(t>1287&&t<1452.55)V.board(t)
 if(t>1451&&t<1551)R.draw(t)
 if(t>1549)H.hist(t)
}
module.exports={init,draw}
