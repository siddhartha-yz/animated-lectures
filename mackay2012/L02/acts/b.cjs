'use strict'
const info=require('./b-info.cjs')
const joint=require('./b-joint.cjs')
const ent=require('./b-entropy.cjs')
const poll=require('./b-poll.cjs')
async function init(){await info.init()}
function draw(t){
 if(t<1035.03)info.draw(t)
 if(t>=996&&t<1128.84)joint.draw(t)
 if(t>=1128.84&&t<1247.12)ent.draw(t)
 if(t>=1242.39)poll.draw(t)
}
module.exports={init,draw,end:poll.end}
