const S=require('./ink.cjs'),A=require('./g-first.cjs'),B=require('./g-walk.cjs'),D=require('./g-run.cjs'),P=require('./g-cubes.cjs'),L=require('./g-break.cjs')
async function init(){await S.init({...A.data,...B.data,...D.data,...L.data})}
function draw(t){
 if(t<5053.37)A.opening(t)
 if(t>5016.18&&t<5288.21){
   S.scope(1-S.E(t,5285.86,5288.14),()=>{
    A.axes(t)
    if(t>5062.33&&t<5076.73)A.stage(t)
    if(t>=5076.55)B.scene(t)
   })
 }
 if(t>5286.19&&t<5448.18)S.scope(1-S.E(t,5446.06,5448.11),()=>D.scene(t))
 if(t>=5447.11&&t<5510.27)P.intro(t)
 if(t>=5510.27&&t<5634.16)L.scene(t)
 if(t>=5634.16)require('./g-ice.cjs').scene(t)
}
module.exports={init,draw}
