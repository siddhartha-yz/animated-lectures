const m=[require('./d-show.cjs'),require('./d-true.cjs'),require('./d-many.cjs'),require('./d-names.cjs'),require('./d-love.cjs')]
async function init(){for(const p of m)await p.init()}
function draw(t){
 if(t>=2083.14&&t<2325.01)m[0].draw(t)
 if(t>=2317.1&&t<2461.4)m[1].draw(t)
 if(t>=2456&&t<2558.33)m[2].draw(t)
 if(t>=2550.1&&t<2668.87)m[3].draw(t)
 if(t>=2661.37&&t<2790.56)m[4].draw(t)
}
module.exports={init,draw}
