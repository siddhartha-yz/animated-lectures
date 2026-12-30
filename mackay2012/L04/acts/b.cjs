'use strict'
const S=require('./b-ink.cjs'),prev=require('./a-tail.cjs'),first=require('./b-first.cjs'),four=require('./b-four.cjs'),six=require('./b-six.cjs')
async function init(){await prev.init();await S.init()}
function opening(t){
 const {c,E,win,scope,G,Y,swipe}=S
 if(t<=937.12)return prev.tail(937)
 for(let i=0;i<2;i++){
  c.save()
  c.beginPath();c.rect(955*i,0,955+10*i,890);c.clip()
  prev.tail(937,1-(i?E(t,937.28,938.59):E(t,954.13,957.26)))
  c.restore()
 }
 const p=win(t,945.31,949.88,.71)
 if(p)swipe(470,392,473,G,p,p)
 const q=win(t,949.56,953.33,.64)
 if(q)swipe(479,747,466,Y,q,q)
 prev.ensemble(937,1390,450,.926,win(t,938.49,962.29,1.82))
}
function draw(t){
 if(t<962.29)opening(t)
 if(t>957.23&&t<1167.31)S.scope(S.E(t,957.24,959.39),()=>first.draw(t))
 if(t>1157.22&&t<1445.21)four.draw(t)
 if(t>1425.24&&t<1710.35)six.draw(t)
 if(t>=1710.35&&t<1844.76)require('./b-seven.cjs').draw(t)
 if(t>=1844.76)require('./b-end.cjs').end(t)
}
module.exports={init,draw}
