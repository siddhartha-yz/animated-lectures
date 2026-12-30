// Lecture 4 / a. All times are absolute source seconds. The final tableau is shared with b.
const intro=require('./a-review.cjs')
const lottery=require('./a-lottery.cjs')
const lang=require('./a-language.cjs')
const def=require('./a-code.cjs')
const end=require('./a-tail.cjs')
async function init(){
 for(const scene of [intro,lottery,lang,def,end])await scene.init()
}
function draw(t){
 if(t<173)intro.draw(t)
 if(t>166&&t<302)lottery.draw(t)
 if(t>=297&&t<435)lang.draw(t)
 if(t>=404&&t<696)def.draw(t)
 if(t>=676)end.tail(t)
}
module.exports={init,draw}
