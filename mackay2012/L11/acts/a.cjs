const A=require('./a-open.cjs')
const B=require('./a-exp.cjs')
const F=require('./a-gate.cjs')
const C=require('./a-curves.cjs')
const U=require('./a-spectrum.cjs')
const H=require('./a-plot.cjs')
const V=require('./a-veg.cjs')
async function init(){for(const m of [A,B,F,C,U,H,V])await m.init()}
function draw(t){
  if(t>=2.25&&t<85.60)A.draw(t)
  if(t>=80.53&&t<158.55)B.draw(t)
  if(t>=154.46&&t<373.29)F.draw(t)
  if(t>=369.10&&t<560.76)C.draw(t)
  if(t>=557.22&&t<619.03)U.draw(t)
  if(t>=615.53&&t<676.38)H.draw(t)
  if(t>=666.5&&t<737.61)V.draw(t)
}
module.exports={init,draw}
