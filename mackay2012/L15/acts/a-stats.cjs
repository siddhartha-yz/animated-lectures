'use strict'
// pp.13–18, originals at 383, 394, 401, 418, 435, 465, 482, 501,
// 532, 543, 554, 573, 586, 594, 650 and 662. Keep the two columns
// fixed. The exponent on the first bottom-left "10" comes much later.
const {c,E,win,scope,local,mix,shape,math,load,at,dot,row,rule,arrowPath,ring,line,disk,ink,hand,letters,underline,Y,C,G,B,O,R,L,W}=require('./ink.cjs')
const {together}=require('./a-photos.cjs')
const sky='#78DBFF',mauve='#BEACFF'
async function init(){
 const d={
  'as.approx':math`\simeq`,'as.10':['10',C],'as.13':['13',C],
  'as.1':['1',G],'as.2':['2',G],'as.4':['4',G],
  'as.10ms':[math`10\,\mathrm{ms}`,Y],'as.1000':[math`1000\,\mathrm{MHz}`,Y],
  'as.1000up':[math`\sim 10^3`,L],
  'as.32':['32',O],'as.times':math`\times`,'as.dash':'-',
  'as.qu':'?'
 }
 for(const k of [6,10,11,14,15,16,19])d['as.t'+k]=[math`10^{`+k+'}',[11,14].includes(k)?C:k===16?G:O]
 await load(d)
}
function fixed(t){
 together(t)
 letters('Pigeon',725,116,72,C,t,382.31,384.04)
 letters('Cray',1486,116,72,O,t,384.09,386.04)
 letters('Hardware',185,293,51,W,t,386.38,389.08)
 // His count on the board is the power of ten for the *whole*
 // population; keep the estimate per neuron distinct from that.
 at('as.t11',493,247,65,t,392.12,393.42)
 letters('neurons',718,248,54,sky,t,393.42,395.35)
 const extra=win(t,396.48,402.15,1.33)
 at('as.1000up',463,448,58,t,397.07,398.65,extra)
 letters('synapses per neuron',782,448,49,L,t,396.58,398.26,extra)
 at('as.t14',493,345,65,t,400.06,401.34)
 letters('synapses',718,345,54,sky,t,401.42,403.73)
 underline(t,718,386,199,404.53,405.55,C,3.47,win(t,404.53,409.03,1.14))
 underline(t,718,289,191,403.1,404.24,C,3.47,win(t,403.1,409.03,1.14))
 at('as.t10',1172,247,65,t,414.26,416.39)
 letters('bits of memory',1450,247,52,W,t,418.36,423.36)
 at('as.1',1690,247,52,t,426.18,426.91)
 letters('Gig',1750,247,46,G,t,426.88,429.91)
 underline(t,1716,286,133,429.45,430.76,G,3.5)
 letters('CPU',1179,345,53,W,t,434.57,437.39)
 at('as.approx',1303,345,55,t,437.83,438.63)
 at('as.t6',1427,345,65,t,438.88,440.33)
 letters('devices',1638,345,52,W,t,440.56,442.89)
 for(let j=0;j<2;j++){
  const b=446.14+j*.47
  underline(t,493,290+j*100,143,b,b+1.07,C,3.4,win(t,b,450.7,.63))
 }
 letters('Clock rate',174,475,49,W,t,454.25,457.53)
 at('as.1000',1321,479,66,t,460.42,465.93)
 at('as.10ms',510,476,63,t,539.61,540.72)
 letters('clock time',769,476,51,W,t,540.72,543.6)
 const elapsed=win(t,543.61,548.55,.61)
 underline(t,510,520,177,543.85,545.42,Y,3.58,elapsed)
}
function right(t){
 at('as.t15',1126,595,62,t,469.22,471.48)
 at('as.dash',1236,595,54,t,471.68,472.21)
 at('as.t19',1340,595,62,t,472.35,474.16)
 letters('device operations',1619,578,45,W,t,474.21,479.07)
 letters('per second',1620,632,43,W,t,479.13,481.86)
 at('as.t16',1132,730,62,t,490.93,493.4)
 letters('flops / second',1367,731,49,G,t,493.71,498.3)
 const sel=win(t,505.16,517.99,.8)
 rule(t,977,593,1052,593,505.74,507.23,W,3.6,1,14)
 rule(t,977,729,1052,729,513.77,515.38,W,3.6,1,14)
 underline(t,1249,647,383,506.04,508.17,O,3.12,sel*(1-E(t,512.6,514.94)))
 underline(t,1294,775,493,514.21,516.61,G,3.12,sel)
 const alpha=1-E(t,629.64,635.95)
 scope(alpha,()=>{
  rule(t,1572,731,1535,731,518.11,518.77,W,3.76,1,12)
  letters('today’s top',1714,706,40,L,t,519.38,523.26)
  letters('supercomputer',1714,761,41,L,t,523.34,529.31)
 })
}
function left(t){
 // 550.0: the "10" is already on the board; he breaks off to mention
 // rapid synapses before coming back to put in the exponent 13.
 at('as.10',473,598,61,t,548.71,549.7)
 at('as.13',528,566,42,t,562.29,563.4)
 letters('operations',742,573,49,W,t,563.95,567.34)
 letters('per second',746,628,45,W,t,567.34,569.87)
 const a=[[418,238],[332,282],[345,535],[428,588]]
 arrowPath(t,a,570.17,572.83,C,3.51,15.7)
 at('as.t16',491,732,65,t,575.07,577.15)
 letters('operations',744,710,49,W,t,577.31,579.24)
 letters('per second',745,764,45,W,t,579.41,582.77)
 const b=[[405,233],[297,391],[305,604],[417,734]]
 const shift=E(t,588.27,591.42)
 // He first points the second arrow at the same source and then wipes
 // it. Reanchor the upper end, leaving the calculation where it is.
 scope(1-shift,()=>arrowPath(t,b,582.82,586.34,C,3.16,15))
 const g=[[416,345],[258,389],[306,696],[417,734]]
 arrowPath(t,g,589.16,592.84,G,3.63,15.2)
 const cue=win(t,601.49,617.35,1.92)
 underline(t,606,804,449,606.04,608.38,G,4,cue)
 underline(t,1298,786,471,603.06,605.64,G,4,cue)
 ink('M 1812 598 Q 1817 621 1823 619 Q 1833 577 1859 506',Y,4.1,E(t,600.39,602.13),win(t,600.39,634.8,1.29))
}
function word(t){
 const fade=1-E(t,641.33,646.54)
 const end=win(t,661.45,673.29,1.11)
 letters('word size',971,819-37*E(t,627,632.43),67,Y,t,624.99,628.98,fade)
 // The chalk arrow goes back to the unit "flops".
 arrowPath(t,[[1455,740],[1443,681],[1338,659],[1277,663]],645.63,647.62,O,3.71,15.4)
 const line0=777
 for(let j=0;j<2;j++){
   const a=j===0?639.64:642.82
   const x=1269+275*j
   at('as.32',x,line0,68,t,a,a+1.23)
   letters('bit',x+80,line0,50,O,t,a+1.09,a+1.77)
 }
 at('as.times',1452,line0,62,t,641.68,642.66)
 at('as.qu',1731,line0,65,t,645.12,646.69)
 arrowPath(t,[[568,719],[587,714],[611,696],[609,668]],653.21,654.23,G,3.33,14)
 at('as.2',439,line0,68,t,654.14,654.84)
 letters('or',507,line0,51,W,t,654.84,655.58)
 at('as.4',575,line0,68,t,655.61,656.34)
 letters('bits',665,line0,54,G,t,656.56,658.08)
 underline(t,556,837,339,661.22,662.86,G,3.45,end)
 underline(t,1454,839,572,676.87,679.91,O,4.06,win(t,676.87,686.37,1.81))
 underline(t,580,439,164,662.15,663.82,Y,3.38,end)
}
function draw(t){
 const down=E(t,623.39,632.43)
 // Keep the same horizontal mapping for his pen arrows under both
 // calculations. Only the upper board is scaled, about the centre.
 local(960,0,1-.158*down,()=>{
  c.translate(-960,0)
  fixed(t)
  if(t>469.22)right(t)
  if(t>546)left(t)
 })
 if(t>624.54)word(t)
}
module.exports={init,draw,fixed,right,left,word}
