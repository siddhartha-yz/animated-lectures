const S=require('./ink.cjs'),A=require('./h-start.cjs'),H=require('./h-squares.cjs'),B=require('./h-thermo.cjs'),R=require('./h-rc.cjs'),C=require('./h-recap.cjs'),L=require('./h-lake.cjs'),Q=require('./h-ask.cjs')
async function init(){await S.init({...H.data,...B.data,...R.data,...C.data,...L.data,...Q.data})}
function draw(t){if(t<5921.65)A.scene(t)
 else if(t<6002.16)S.scope(1-S.E(t,5999.48,6001.61),()=>B.scene(t))
 if(t>6000&&t<6131.69)S.scope(1-S.E(t,6129.33,6131.69),()=>R.scene(t))
 if(t>=6130.39&&t<6195.78)S.scope(1-S.E(t,6193.49,6195.78),()=>C.scene(t))
 if(t>6193.41&&t<6307.36)S.scope(1-S.E(t,6305.12,6307.36),()=>L.scene(t))
 if(t>6306.10&&t<6321.41)C.returnToSlide(t)
 if(t>=6319.42)Q.scene(t)
}
module.exports={init,draw}
