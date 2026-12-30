const I=require('./b-input.cjs'),P=require('./b-infer.cjs'),H=require('./b-mutual.cjs'),R=require('./b-reverse.cjs')
async function init(){await I.init();await P.init();await H.init();await R.init()}
function draw(t){if(t<933.62)I.draw(t);else if(t<1224.57)P.draw(t);else if(t<1485.33)H.draw(t);else R.draw(t)}
module.exports={init,draw}
