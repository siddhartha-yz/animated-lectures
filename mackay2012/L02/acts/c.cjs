// MacKay, Lecture 2. Original video time, 1449.00–2204.80 s.
'use strict'
const branch=require('./cBranch.cjs')
const first=require('./cFirst.cjs')
const second=require('./cSecond.cjs')
const {scheme,sign}=require('./cBalance.cjs')
async function init(){await first.init();await second.init()}
function draw(t){
 if(t<1717.28)first.draw(t)
 else if(t<1912.03)branch.draw(t)
 else second.draw(t)
}
module.exports={init,draw,end:second.end,rowAt:second.rowAt,scheme,sign}
