// The first blackboard, the three-entry codebook and the computation of L.
// Marking intervals follow the actual chalk, including silent strokes.
const {c,smooth,E,win,scope,mix,local,load,trace,say,label,mark,row,hand,ink,line,W,aqua,green,gold,lav}=require('./a-pen.cjs')
async function init(){
 await load({
  mX:['x',aqua],mC:['c(x)',green],mIn:'\\in',mSet:'\\{0,1\\}',mPlus:'{}^{+}',mSq:'{}^{2}',
  mL:'\\{',mR:'\\}',mComma:',',mEq:'=',m1:['1',gold],m0:['0',aqua],
  mx1:['x_1',aqua],mx2:['x_2',aqua],mx3:['x_3',aqua],mxn:['x_N',aqua],me:'\\cdots',
  mc1:['c(x_1)',green],mc2:['c(x_2)',green],mc3:['c(x_3)',green],mcn:['c(x_N)',green],
  mA:['a',aqua],mB:['b',aqua],mCh:['c',aqua],moC:['C',green],moX:['X',aqua],
  mlen:['L(C,X)',green],ms:'\\sum_i',mpi:['p_i',gold],mli:['\\ell_i',green],mlenop:'\\operatorname{length}',mca:['c(a_i)',aqua],mop:'(',mcl:')'
 })
}
function map(t){
 const slide=E(t,425.7,432.31),lift=E(t,446.9,451.46)
 const S=1.05-.15*lift
 const y=257-118*lift
 scope(1-E(t,501.62,505.13),()=>local(960-960*S-204*slide,y-250*S,S,()=>{
  hand('map',411,250,.97,t,406.77,408.32,gold)
  say('from',628,250,69,W,t,412.51,413.95)
  say('symbol',886,250,69,W,t,409.81,412.5)
  row(t,1065,250,100,[['mX',413.97,414.7]])
  trace(1147,250,1341,250,W,smooth(t,415.6,416.65),5,24)
  row(t,1517,250,100,[['mC',417.87,420.11]])
  say('a binary string',1517,403,58,green,t,422.41,427.57)
  row(t,1682,250,85,[['mIn',432.82,434.88]],.1)
 }))
 // The superscript is written independently, after the ordinary binary set.
 scope(1-E(t,501.62,505.13),()=>{
  const x=960+772*S-204*slide
  if(t>435.17){
   row(t,x,y,85*S,[['mSet',435.17,438.72],['mPlus',440.51,441.68]],.01,0)
  }
 })
 scope(1-E(t,470.55,474.58),()=>{
  const seq=[['mSet',451.32,454.94],['mSq',455.11,455.58,1,.03],['mEq',456.45,457.24,1,.34],['mL',458.04,459.03]]
  for(let i=0;i<4;i++){
   let a=[459.93,461,462.02,463.19][i]
   seq.push(['m'+(i>>1),a,a+.38],['m'+(i&1),a+.42,a+.77,1,.03])
   if(i<3)seq.push(['mComma',a+.8,a+.91,1,.04])
  }
  seq.push(['mR',464.16,464.82])
  row(t,960,594,92,seq,.18)
 })
}
function concatenate(t){
 const u=E(t,501.69,507.7),s=1-.32*u
 scope(1-E(t,511.95,515.81),()=>local(960-960*s+296*u,550-550*s-282*u,s,()=>{
  say('we encode',479,489,65,W,t,475.35,479.41)
  say('as',479,685,65,W,t,490.65,492.23)
  let inp=[],out=[]
  for(let i=0;i<5;i++){
   let n='123en'[i]
   const a=[480.41,481.87,483.01,484.03,484.72][i],b=[489.42,493.39,495.32,497.01,498.24][i]
   inp.push([n==='e'?'me':'mx'+n,a,a+(i===3?.63:1)])
   out.push([n==='e'?'me':'mc'+n,b,b+(i===3?.82:1.52)])
  }
  row(t,1130,489,85,inp,.46)
  row(t,1130,685,75,out,.225-.166*E(t,500.07,501.29))
 }))
}
const code=['1','010','1011'],letter=['mA','mB','mCh']
function tiny(t){
 const u=E(t,512.45,518.2),q=E(t,541.65,548.27)
 const k=1-.18*q
 local(960-960*k,457-457*k+134*q,k,()=>{
  const x=503+272*u
  for(let i=0;i<3;i++){
   const a=[508.56,509.31,510][i],b=[513.57,515.99,518.51][i],y=129+i*152
   const h=i===0?win(t,526.98,527.71,.2):i===2?win(t,524.92,527.27,.2):win(t,527.55,531.31,.21)
   row(t,x,y,87,[ [letter[i],a,a+.71] ])
   trace(x+73,y,x+170,y,W,E(t,b-.56,b+.13),3.3,17)
   for(let j=0;j<code[i].length;j++){
    const p=b+j*.402
    mark('m'+code[i][j],x+244+54*j,y,86,t,p,p+.41)
   }
   line(x+211,y+57,x+244+54*(code[i].length-.5),y+57,green,4,h)
  }
  const j=E(t,532.18,535.07)
  const digits='10111010010'
  for(let i=0;i<4;i++){
   const w=[2,0,1,1][i]
   row(t,289+57*i,686,90,[[letter[w],521.5+.37*i,521.98+.37*i]])
  }
  trace(561,687,704,687,green,E(t,523.8,524.68),5,21)
  for(let i=0;i<11;i++){
   let n=i<4?0:i===4?1:i<8?2:3
   const p=[525.01,525.52,526.02,526.51,527.02,527.61,528.02,528.35,528.87,529.54,530.25][i]
   let x=808+71*i+39*n*(1-j)
   mark('m'+digits[i],x,686,95,t,p,p+.41)
  }
 })
}
function questions(t){
 const slide=E(t,611.59,616.42)
 scope(1-E(t,609.24,611.94),()=>{
  hand('theory',338,142,.94,t,547.69,550.31,gold)
  ink('M164 221 Q281 212 504 218',gold,4,smooth(t,550.48,551.14))
  say('How well might a symbol code perform?',960,318,72,W,t,559.12,573.61)
 })
 scope(1-E(t,624.91,630.58),()=>{
  const v=493-412*slide
  say('Practical',324,v,68,aqua,t,582.09,588.17)
  line(159,v+52,159+325*smooth(t,588.03,588.92),v+52,aqua,4,smooth(t,588,588.3))
  say('How to make',511,v+177,75,W,t,589.43,593.13)
  hand('optimal',929,v+175,.93,t,593.25,596.07,green)
  say('symbol codes?',1401,v+177,75,W,t,596.08,602.37)
  line(750,v+250,750+347*smooth(t,602.61,603.4),v+250,green,4,smooth(t,602.6,602.78))
 })
}
function length(t){
 const rise=E(t,631.2,639.35)
 const u=E(t,678.3,685.67)
 const s=1-.41*u
 local(960-960*s,440-440*s+228*u,s,()=>{
  scope(1-E(t,679.19,684.23),()=>{
   let y=513-333*rise
   say('Expected length',513,y,73,W,t,617.26,623.47)
   say('of a code',935,y,73,W,t,623.84,627.06)
   row(t,1133,y,83,[['moC',627.77,628.73]])
   say('for an ensemble',1452,y,65,W,t,629.27,633.31)
   row(t,1740,y,83,[['moX',633.59,634.14]])
  })
  row(t,960,426,115,[['mlen',641.06,643.53],['mEq',643.67,644.09],['ms',644.38,647.49],['mpi',649.06,650.74],['mli',651.77,653.9]],.28)
  row(t,1101,709,71,[['mli',654.51,655.67],['mEq',655.71,656.55],['mlenop',656.59,659.99],['mop',660.07,660.39],['mca',660.5,664.98],['mcl',665,665.38]],.12)
 })
}
function draw(t){
 if(t<505.13)map(t)
 if(t>=475&&t<517.21)concatenate(t)
 if(t>508&&t<558.73)scope(1-E(t,552,558.73),()=>tiny(t))
 if(t>=547.35&&t<630.58)questions(t)
 if(t>617&&t<696)scope(1-E(t,691.4,696),()=>length(t))
}
module.exports={init,draw}
