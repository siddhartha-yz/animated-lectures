'use strict'
const S=require('./d-kit.cjs'),intro=require('./d-intro.cjs'),grid=require('./d-grid.cjs'),strips=require('./d-strips.cjs')
const conditional=require('./d-conditional.cjs')
const average=require('./d-average.cjs')
const finish=require('./d-finish.cjs')
const {E,scope}=S
async function init(){await S.init();await intro.init()}
function draw(t){
 if(t<2555.42)intro.draw(t)
 if(t>2553.41&&t<2750.54)scope(1-E(t,2745.98,2750.38),()=>grid.example(t))
 if(t>2667.64&&t<2784.20)strips.marginal(t)
 if(t>2750.67&&t<2835.27)scope(1-E(t,2830.44,2832.77),()=>strips.first(t))
 if(t>2810.29&&t<3076.71)scope(1-E(t,3073.20,3076.66),()=>conditional.draw(t))
 if(t>2978.37&&t<3098.49)scope(1-E(t,3094.78,3098.49),()=>average.draw(t))
 if(t>3090.14)scope(E(t,3090.21,3093.96),()=>finish.draw(t))
}
module.exports={init,draw}
