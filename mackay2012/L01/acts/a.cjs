const {scope,E}=require('./a-ink.cjs')
const a=require('./a-intro.cjs'),b=require('./a-channels.cjs')
const s=require('./a-signal.cjs')
const d=require('./a-system.cjs')
const e=require('./a-binary.cjs')
const f=require('./a-binomial.cjs')
async function init(){await a.init();await b.init();await s.init();await d.init();await e.init();await f.init()}
function draw(t){
 if(t<83.51)scope(1-E(t,81.95,83.51),()=>a.intro(t))
 if(t>=80.93&&t<241.7)scope(1-E(t,237.47,241.7),()=>b.channels(t))
 if(t>=235.49&&t<360.79)scope(1-E(t,358.34,360.79),()=>s.signal(t))
 if(t>=355&&t<441)scope(1-E(t,436.53,440.83),()=>s.solve(t))
 if(t>=437&&t<591.03)scope(1-E(t,589.53,591.03),()=>d.system(t))
 if(t>=575.21&&t<776.57)e.binary(t)
 if(t>=760.8)f.binomial(t)
}
module.exports={init,draw}
