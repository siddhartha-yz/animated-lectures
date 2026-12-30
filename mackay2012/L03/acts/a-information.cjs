const {E,smooth,scope,mix,local,c,load,mark,row,say,ink,trace,line,label,win,brace,disk,box,W,green,gold,aqua,lav,red,teal,rgb}=require('./a-pen.cjs')
const {names,isPrime,answers}=require('./a-game.cjs')
async function init(){
 await load({
  hci:['h(c_i)',green],probCI:['\\dfrac1{P(c_i)}',aqua],halfCI:['\\tfrac12',gold],prCI:'P(c_i)',
  ciHead:['c(',teal],close:[')',teal],cx:['c(x)',teal],dots:'\\ldots',pcs:['P',gold],halves:['\\tfrac12',green],
  over:'>',ex1:['1',green],ex6:['6',green],cref:['c(42)',aqua]
 })
}
function board(t){
 const focus=E(t,516.92,519.9)
 const x=716+179*focus,y=343-185*focus
 row(t,x,y,91,[
  ['hci',489.68,494.54],['ans',503.06,504.26],['baseTwo',504.32,506.78],['probCI',506.93,511.35],
  ['ans',511.91,512.27],['baseTwo',512.39,513.82],['n2',513.89,514.46],['ans',514.62,515.13],['ex1',515.21,515.88]
 ],.16)
 say('bit',x+652,y,74,green,t,515.99,517.17)
 // The probability belongs to either answer, conditional on the previous replies.
 scope(win(t,496.86,512.06,1.13),()=>{
  row(t,751,617,75,[['prCI',496.88,497.62],['ans',497.53,497.94],['halfCI',497.95,499.23]],.22)
 })
 say('Total',333,361,61,W,t,522.54,523.86)
 say('Shannon',547,361,61,W,t,524,526.18)
 say('Info',763,361,61,W,t,526.19,527.48)
 say('content',950,361,61,W,t,527.52,529.58)
 say('gained',1163,361,61,W,t,531.74,534.4)
 mark('ans',1345,361,63,t,534.45,535.18)
 mark('ex6',1450,361,75,t,535.27,536.09)
 say('bits',1557,361,65,green,t,536.14,537.67)
 say('The string',383,567,63,W,t,542.79,545.48)
 row(t,748,567,73,[['c1',545.49,546.49],['dots',546.55,547.07],['c6',547.14,548.43]],.13)
 say('is',938,567,61,W,t,551.76,552.99)
 say('an encoding of',1208,567,61,W,t,553,558.7)
 mark('xx',1467,567,70,t,558.83,559.58)
 mark('cx',747,748,73,t,561.34,563.74)
}
function show42(t){
 const p=E(t,593.68,599.4)
 const lift=E(t,649.35,652.2)
 const x=1210+154*p,y=mix(748-107*p,129,lift)
 const start=568.17
 mark('cref',mix(x-178,785,lift),y,70+6*lift,t,start,570.08)
 mark('ans',mix(x-34,911,lift),y,65,t,570.09,570.64)
 for(const [i,d] of [...answers].entries()){
  const a=570.67+i*.485
  mark('bit'+d,mix(x+39+48*i,985+53*i,lift),y,68+7*lift,t,a,a+.55)
 }
}
function split(t){
 const primes=E(t,603.56,606.94)-E(t,607.91,610.44)+E(t,619.65,623.66)
 const xx=441,y=437
 const big=E(t,627.82,631.58)
 // Interpolation changes which positions are highlighted, never the values in these cells.
 for(const n of names){
  const even=n>=32
  const high=mix(+even,+isPrime(n),primes)
  const x=xx+91*(n%8-3.5),v=y+(Math.floor(n/8)-3.5)*84+(even?16:-16)*(1-primes)
  const col=rgb(aqua,gold,high)
  const a=596.74+.023*n
  const show=E(t,a,a+1.34)
  const w=(1-high)*big
  box(x-39,v-33,78,66,col,show*(.25+.17*w),8)
  mark('n'+n,x,v,55,t,a,a+.74,1-big*high*.61)
 }
 const u=E(t,598.01,600.19)
 scope(u,()=>{
  const q=primes
  for(let j=0;j<2;j++){
   const a=j?1-q:q
   const x=1364,y=j?173:265
   scope(a,()=>{
    if(j)row(t,x,y,72,['xx','geq','n32','what'],.12)
    else label('Is it a prime number?',x,y+22,68,W)
   })
  }
  const x=1364,w=638,s=18/64,div=w*(.5+(s-.5)*q),y0=414
  box(x-w/2,y0-30,w,60,aqua,1,0)
  box(x-w/2,y0-30,div,60,gold,1,0)
  line(x,y0-50,x,y0+50,W,5)
  mark('halfCI',x,y0+104,63,t,608.2,609.5,1-E(t,628,631))
  scope(big,()=>{
   row(t,x+93,y0+104,63,['over','halves'],.18)
   ink('M1257 460 L1257 471 L1683 471 L1683 460',aqua,4,smooth(t,629.44,631.61))
  })
 })
}
function summary(t){
 if(t<597.64)scope(1-E(t,592.6,597.63),()=>board(t))
 if(t<652.2)show42(t)
 if(t>596.56)scope(1-E(t,646.75,649.47),()=>split(t))
}
module.exports={init,summary}
