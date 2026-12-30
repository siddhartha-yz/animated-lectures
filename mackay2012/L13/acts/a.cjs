const S=require('./ink.cjs'),O=require('./a-open.cjs'),B=require('./a-board.cjs'),M=require('./a-spin.cjs'),D=require('./a-demo.cjs'),X=require('./a-metropolis.cjs'),G=require('./a-gibbs.cjs')
async function init(){await S.init({...O.data,...B.data,...M.data,...D.data,...X.data,...G.data})}
function draw(t){
 if(t<81.0)O.open(t)
 if(t>=78&&t<=188)B.first(t)
 if(t>=140&&t<230)B.tasks(t)
 if(t>222&&t<405.5)M.spin(t)
 if(t>=403.4&&t<524)D.demo(t)
 if(t>=522.5&&t<670)X.metro(t)
 if(t>614)G.gibbs(t)
 if(t>614)G.bridge(t)
}
module.exports={init,draw}
