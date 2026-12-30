const metric=require('./d-metric.cjs')
const questions=require('./d-questions.cjs')
const forms=require('./d-forms.cjs'),axes=require('./d-axes.cjs')
async function init(){await forms.init();await axes.init();await questions.init()}
function draw(t){if(t<2770)forms.draw(t);if(t>2765&&t<3116.49)axes.draw(t);if(t>=3116.49&&t<3294.1)questions.draw(t);if(t>3289.04)metric.draw(t)}
module.exports={init,draw}
