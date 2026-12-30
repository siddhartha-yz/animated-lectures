const D=require('./d.cjs'),recall=require('./e-recall.cjs')
const trained=require('./e-trained.cjs')
const states=require('./e-states.cjs')
const spin=require('./e-spin.cjs')
const boltz=require('./e-boltz.cjs')
const cap=require('./e-capacity.cjs')
async function init(){await D.init();await recall.init();await spin.init();await boltz.init();await cap.init()}
function draw(t){
 if(t<3125.81)recall.six(t)
 if(t>=3122.91&&t<3204.09)recall.train(t)
 if(t>=3203.34)trained.draw(t)
 if(t>=3296.81)states.draw(t)
 if(t>=3353.17)spin.draw(t)
 if(t>=3439.48)boltz.machine(t)
 if(t>=3567.16&&t<3655.99)boltz.draw(t)
 if(t>=3653.21)cap.draw(t)
}
module.exports={init,draw}
