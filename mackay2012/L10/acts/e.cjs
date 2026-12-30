'use strict'
const {E}=require('./chalk.cjs')
const {pan}=require('./c-sum.cjs')
const A=require('./e-colours.cjs'),B=require('./e-sheets.cjs'),S=require('./e-stack.cjs'),Q=require('./e-labs.cjs')
async function init(){await A.init();await S.init();await Q.init()}
function draw(t){
 if(t<3383.8)return A.draw(t)
 if(t<3476.41)return S.board(t)
 if(t<3479.91)return pan(E(t,3476.41,3479.91),()=>S.board(t),()=>Q.draw(t))
 if(t<3699.55)return Q.draw(t)
 if(t<3702.51)return pan(E(t,3699.55,3702.51),()=>Q.draw(t),()=>B.surface(t))
 if(t<3794.13)return B.surface(t)
 if(t<3798.02)return pan(E(t,3794.13,3798.02),()=>B.surface(t),()=>S.board(t))
 S.board(t)
}
module.exports={init,draw}
