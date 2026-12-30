const location=require('./e-location.cjs')
const rule=require('./e-rule.cjs')
const trial=require('./e-trial.cjs')
async function init(){await location.init();await rule.init();await trial.init()}
function draw(t){
 if(t<3534.89)location.draw(t)
 if(t>3527.47&&t<3847.65)rule.draw(t)
 if(t>=3843.68)trial.draw(t)
}
module.exports={init,draw}
