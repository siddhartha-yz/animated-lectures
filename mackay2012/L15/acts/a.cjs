'use strict'
const {enter}=require('./ink.cjs')
const P=require('./a-photos.cjs')
const S=require('./a-stats.cjs')
const A=require('./a-parallel.cjs')
const Q=require('./a-guess.cjs')
const B=require('./a-brain.cjs'),M=require('./a-memory.cjs')
async function init(){await B.init();await M.init();await P.init();await S.init();await A.init()}
function draw(t){
 if(t<=81.51)return B.draw(t)
 if(t<84.39)return enter(t,81.51,84.39,B.draw,M.draw)
 if(t<162.13)return M.draw(t)
 if(t<165.02)return enter(t,162.13,165.02,M.draw,Q.draw)
 if(t<380)return enter(t,249.48,255.63,Q.draw,P.draw)
 return enter(t,700.97,704.94,S.draw,A.draw,1)
}
module.exports={init,draw}
