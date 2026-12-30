const m=[require('./a-open.cjs'),require('./a-idea.cjs'),require('./a-kl.cjs'),require('./a-example.cjs'),require('./a-objective.cjs')]
async function init(){for(const p of m)await p.init()}
function draw(t){
 if(t>=5.4&&t<81.5)m[0].draw(t)
 if(t>=78.05&&t<214.4)m[1].draw(t)
 if(t>=207.35&&t<362)m[2].draw(t)
 if(t>=358&&t<545.57)m[3].draw(t)
 if(t>=540.5&&t<739.2)m[4].draw(t)
}
module.exports={init,draw}
