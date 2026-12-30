const {ring:mintRing,disk:mintDisk,line:mintLine}=require('../../core/stage.cjs')
const {letters:inkTitle}=require('../../core/letters.cjs')
// Reprise of lecture 3. The two visible tails of the example file are excerpts,
// not 1,000 independently invented tosses.
const {c,W,K,win,E,mix,scope,book,key,load,say,hand,ink,mark,row,label,trace,local,line,aqua,gold,green,lav,smooth}=require('./a-pen.cjs')
const {createCanvas}=require('@napi-rs/canvas')
const {coin,init:coinInit,bits}=require('./a-coin.cjs')
let planes
async function init(){
 await coinInit()
 await load({
  r4:['4',aqua],rn:['N',aqua],req:'=',r1000:['1000',aqua],rp:['p_1',gold],rtenth:['0.1',gold],
  rh:['h(x\\!=\\!a_i)',green],rlog:'\\log_2',rinv:['\\frac{1}{P(x\\!=\\!a_i)}',gold],
  rH:['H(X)',lav],rsum:'\\sum_x',rP:['P(x)',gold],riPx:['\\frac1{P(x)}',gold],
  rx:['\\mathbf{x}',aqua],rseq:['x_1\\,x_2\\,\\cdots\\,x_N',aqua],rap:'\\approx',rnh:['NH(X)',lav],
  rnum:['2^{NH(X)}',lav],rnew:['2^{-NH(X)}',gold],r10:['10\\%',gold],rone:['1',gold],
  rT:['|T|',green],rpx:['P(\\mathbf{x})',gold]
 })
 if(planes)return
 planes=[0,1].map(digit=>{
  const out=createCanvas(1800,490),g=out.getContext('2d')
  const b=book.get(key('fc'+digit)),w=b.w*40,h=b.h*40
  for(let i=0;i<10;i++)for(let j=0;j<60;j++)if(+bits[i][j]===digit)g.drawImage(b.plane,15+j*30-w/2,24.5+i*49-h/2,w,h)
  return out
 })
}
function file(t,x,y,s,a=1,b=1,part=1){
 if(part<=.0001)return
 local(x,y,s,()=>{
  if(part<1){const u=part*10,n=Math.floor(u);for(let j=0;j<=n;j++)scope(j<n?1:u-n,()=>{for(let i=0;i<2;i++)scope(i?b:a,()=>c.drawImage(planes[i],0,49*j,1800,49,-900,-245+49*j,1800,49))});return}
  scope(a,()=>c.drawImage(planes[0],-900,-245))
  scope(b,()=>c.drawImage(planes[1],-900,-245))
 })
}
function drawIntro(t){
 const p=E(t,10.88,16.27),q=E(t,15.5,19.08),turn=E(t,7.45,11.02)
 scope(1-E(t,6.95,9.49),()=>{
  inkTitle('David MacKay',816,213,54,aqua,t,3.0,4.1298,1,{align:'left'})
  inkTitle('Lecture',816,321,55,W,t,3.3497,4.4795,1,{align:'left'})
  mark('r4',1032,321,62,t,4.1567,4.7485)
  inkTitle('Entropy and',816,453,84,green,t,3.7263,5.0444,1,{align:'left'})
  inkTitle('Data Compression (III)',816,565,84,green,t,4.1567,5.69,1,{align:'left'})
 })
 scope(1-E(t,13.71,15.04),()=>{
  say('Source coding',1233,331,82,green,t,9.58,11.77)
  say('Data compression',1233,495,70,W,t,11.81,13.78)
 })
 scope(1-E(t,36.82,38.75),()=>{
  if(t<5.65)mint(t,3,5.65,440,409,215)
  else coin(440+38*p,409-109*Math.sin(Math.PI*turn)+280*p,215-101*p,2*turn+E(t,24.22,26.67))
  const h=win(t,22.43,29.3,1.8)
  file(t,1011-51*q,278+11*q,.89,1-.5*h,1,smooth(t,14.36,19.92)*(1-E(t,32.07,35.47)))
  row(t,921,689,75,[['rn',17.35,17.97],['req',18,18.36],['r1000',18.43,19.53]],.18)
  row(t,1443,689,75,[['rp',25.11,25.88],['req',25.94,26.39],['rtenth',26.51,27.25]],.18)
 })
}
function claims(t){
 const pack=E(t,53.58,56.66),lift=E(t,63.91,68.2),s=1-.12*pack-.195*lift
 const v=333-114*pack-65*lift
 scope(1-E(t,84.39,87),()=>{
  local(960-960*s,v-315*s,s,()=>{
   row(t,960,315,102,[['rh',35.8,37.79],['req',38.13,38.87],['rlog',39.07,40.63],['rinv',41.47,43.98]],.23)
   line(449,418,449+360*smooth(t,44.12,45.89),418,green,4,win(t,43.94,50.19,.54))
  })
  scope(1-E(t,53.41,55.26),()=>say('ideal message length',960,598,71,green,t,49.33,53.38))
  row(t,960,613-188*lift,87-12*lift,[['rH',56.55,57.31],['req',57.38,57.88],['rsum',57.98,58.56],['rP',58.48,59.52],['rlog',59.29,60.15],['riPx',60.28,62.81]],.19)
 })
 const y=705-530*E(t,85.82,88.96)
 scope(1-E(t,93.21,95.52),()=>{
  scope(1-E(t,70.17,71.54),()=>say('Source coding theorem',960,y,72,W,t,66.97,70.46))
  row(t,646,y,73,[['rseq',71.52,73.78]])
  trace(938,y,1081,y,W,E(t,77.55,79.27),4.6,21)
  row(t,1349,y,72,[['rap',79.54,80.18],['rnh',80.39,82.18]],.17)
  say('bits',1616,y,56,W,t,81.91,82.56)
 })
}
function typical(t){
 // The lecturer moves from N tosses to a whole string. The same T is counted and then named.
 const p=E(t,91.09,95.52),q=E(t,115.67,119.72)
 const x=960-638*p+638*q,y=405+271*p-496*q
 scope(1-E(t,161.76,164.22),()=>{
  say('typical set',x,y,86,green,t,88.49,90.08)
  const start=x-249
  line(start,y+69,start+513*smooth(t,89.87,90.59),y+69,green,3.7,smooth(t,89.76,90.17))
 })
 scope(win(t,95.12,116.72,1.18),()=>{
  file(t,960,292,.9,1-.49*win(t,99.38,115.89,1.33),1,smooth(t,95.12,97.74))
  coin(811,681,95,2*E(t,96.45,98.48)+E(t,105.45,107.45))
  row(t,1292,680,84,[['rp',107.31,107.93],['req',108,108.58],['r10',108.63,109.61]],.19)
 })
 const z=E(t,163.84,168.96)
 const v=369-182*z
 row(t,960,v,89,[['rx',121.59,122.58],['req',123.1,123.54],['rseq',124.86,128.21]],.18)
 const dx=558*E(t,141.97,144.13)
 scope(1-E(t,163.27,166.78),()=>{
  row(t,960-dx*.93,575,78,[['rT',131.4,132.54],['rap',136.04,137.04],['rnum',137.19,140.49]],.18)
  trace(824,575,1089,575,green,smooth(t,144.25,146.42),4,22)
  say('names',1419,575,65,W,t,144.86,146.64,1-E(t,148.84,150.44))
  row(t,1338,575,76,[['rnh',150.61,153.3]])
  say('bits',1556,575,61,W,t,152.76,153.48)
  row(t,960,775,75,[['rpx',153.69,154.94],['rap',155.34,156.42],['rnew',157.53,159.98]],.22)
 })
}
function draw(t){
 if(t<38.75)drawIntro(t)
 if(t>35&&t<96.12)claims(t)
 if(t>87&&t<173)scope(1-E(t,170.4,172.76),()=>typical(t))
}
module.exports={init,file,draw}

function mint(t,a,b,x,y,r){
 const e=(i,j)=>smooth(t,a+(b-a)*i,a+(b-a)*j),u=e(0,.66),v=e(.12,.76)
 local(x,y,r/100,()=>{
  mintDisk(0,0,99,'#0A293D',e(.16,.87))
  if(u>0)mintRing(0,0,96,aqua,6,1,u)
  if(v>0)mintRing(0,0,77,aqua,2.7,1,v,Math.PI/2)
  for(let j=0;j<60;j++){
   const m=(-j+60)%60,edge=e(.16+.68*m/60,.29+.68*m/60)
   if(!edge)continue
   const ang=2*Math.PI*j/60,d=j%5===0?81:84
   mintLine(90*Math.sin(ang),90*Math.cos(ang),mix(90,d,edge)*Math.sin(ang),mix(90,d,edge)*Math.cos(ang),aqua,2.3)
  }
  inkTitle('T',0,8,116,aqua,t,a+(b-a)*.28,b,1,{weight:600})
 })
}
