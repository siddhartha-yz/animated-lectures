const S=require('./ink.cjs'),P=require('./d-before.cjs'),J=require('./d-joint.cjs'),L=require('./d-loop.cjs'),B=require('./d-basin.cjs'),R=require('./d-runs.cjs')
async function init(){await S.init({...P.data,...J.data,...L.data})}
function draw(t){
 if(t<2728.37)P.scene(t)
 if(t>=2727&&t<2991.3)J.scene(t)
 if(t>=2976.7&&t<3108.1)L.scene(t)
 if(t>3103.4&&t<3195)B.scene(t)
 if(t>=3195)R.scene(t)
}
module.exports={init,draw}
