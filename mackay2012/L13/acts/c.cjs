const S=require('./ink.cjs'),M=require('./c-steps.cjs'),D=require('./c-chain.cjs'),J=require('./c-strip.cjs'),P=require('./c-scale.cjs'),F=require('./c-goals.cjs')
async function init(){await S.init({...M.data,...D.data,...J.data,...P.data,...F.data})}
function draw(t){
 if(t<1685.78)M.scene(t)
 if(t>1682.11&&t<1958)D.scene(t)
 if(t>1954.23&&t<2034)J.strip(t)
 if(t>2031.85&&t<2427.2)P.board(t)
 if(t>2337.28)F.scene(t)
}
module.exports={init,draw}
