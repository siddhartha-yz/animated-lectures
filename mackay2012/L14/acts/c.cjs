const m=[require('./c-law.cjs'),require('./c-spin.cjs'),require('./c-mean.cjs'),require('./c-update.cjs'),require('./c-pair.cjs'),require('./c-joint.cjs')]
async function init(){for(const p of m)await p.init()}
function draw(t){
 if(t>=1316.66&&t<1412.52)m[0].draw(t)
 if(t>=1405.1&&t<1573.12)m[1].draw(t)
 if(t>=1567.35&&t<1686)m[2].draw(t)
 if(t>=1680&&t<1861)m[3].draw(t)
 if(t>=1851&&t<1956.2)m[4].draw(t)
 if(t>=1952.33&&t<2083.25)m[5].draw(t)
}
module.exports={init,draw}
