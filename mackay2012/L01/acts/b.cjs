'use strict'
// All clocks are absolute Cambridge lecture seconds.
const {scope,E}=require('./b-pen.cjs')
const drive=require('./b-drive.cjs'),budget=require('./b-budget.cjs')
const codes=require('./b-codes.cjs'),pic=require('./b-picture.cjs'),vote=require('./b-vote.cjs')
async function init(){
 for(const m of [drive,budget,codes,pic,vote])await m.init()
}
function draw(t){
 if(t<1161)return drive.draw(t)
 if(t<1351.65)return budget.draw(t)
 if(t<1535.4)return codes.draw(t)
 if(t<1562.31)pic.begin(t)
 if(t>=1558.9&&t<1821.95)vote.draw(t)
 if(t>=1819.75)pic.end(t)
}
module.exports={init,draw,end:pic.end}
