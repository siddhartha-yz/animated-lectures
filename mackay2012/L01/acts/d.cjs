const encoder=require('./dEncode.cjs')
const two=require('./dDouble.cjs')
const limit=require('./dLimit.cjs')
const drives=require('./dDrive.cjs')
const ending=require('./dEnd.cjs')
const plots=require('./dPlot.cjs'),pilot=require('./pilot.cjs')
const {E,scope}=require('./cInk.cjs')
async function init(){await plots.init();await pilot.init();await encoder.init();await two.init();await limit.init();await ending.init()}
function draw(t){
 if(t<2848)scope(1-E(t,2840.82,2843.42),()=>plots.begin(t))
 if(t>2825&&t<3076.5)encoder.draw(t)
 if(t>=3076.5&&t<=3245.46)pilot.draw(t-3068)
 if(t>3245.46&&t<3324.5)two.draw(t)
 if(t>3322.69&&t<3387.44)scope(E(t,3322.69,3324.42),()=>plots.performance(t))
 if(t>=3387.44&&t<3524.17)limit.draw(t)
 if(t>=3524.17&&t<3599.36)drives.draw(t)
 if(t>=3595.46)ending.draw(t)
}
module.exports={init,draw}
