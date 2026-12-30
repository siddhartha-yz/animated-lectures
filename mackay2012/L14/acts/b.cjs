const m=[require('./b-energy.cjs'),require('./b-problem.cjs'),require('./b-slices.cjs'),require('./b-approx.cjs')]
async function init(){for(const p of m)await p.init()}
function draw(t){
 if(t>=739.1&&t<895.94)m[0].draw(t)
 if(t>=891.5&&t<970.16)m[1].draw(t)
 if(t>=959&&t<1093.5)m[2].draw(t)
 if(t>=1085&&t<1316.75)m[3].draw(t)
}
module.exports={init,draw}
