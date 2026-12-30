'use strict'
const S=require('./b-pen.cjs'),end=require('./b-end.cjs')
const {W,E,scope,local,c,smooth,ink,disk,ring,mix,line,swipe,put,write,win,label,trace,A,G,B,L,Y,O,T,R,digits,say,brace,aqua,gold}=S
// Nominal p and N, actual displayed prefix, suffix and the intervening ellipsis on slide 31.
const example='000001001000100.00010'
const stubs=[
 ...Array.from({length:8},(_,i)=>'0000000000.'+i.toString(2).padStart(5,'0')),
 null,'0010000001.01000',null,
 '1111111111.11101','1111111111.11110','1111111111.11111'
]
async function init(){
 await end.init()
 await S.ready({N:['N',G],thousand:['1000',G],power:['2^N',G],ask:['2^{(\\cdots)}',L],p1:['p_1',Y],
 f:['f',Y],tenth:['0.1',Y],nines:['99\\%',L],nine:['900',A],hund:['100',Y],
 x1:['x_1',A],x2:['x_2',A],xN:['x_N',A],xx:['\\mathbf x',A]})
}
// Coin face geometry follows the two sides of the bent coin from Lecture 2.
function coin(x,y,radius,side=0){
 const co=Math.cos(side*Math.PI),u=Math.abs(co),v=Math.abs(Math.sin(side*Math.PI))
 const front=co>=0,main=front?aqua:gold,dark=front?'#0A293D':'#3C2411'
 local(x,y,radius/100,()=>{
  // Rim width remains visible edge-on.
  const edge=11*v
  for(let j=0;j<3;j++)local(0,edge*(1-j),1,()=>{
   c.scale(1,Math.max(.03,u))
   disk(0,0,99,j===2?dark:main)
  })
  c.translate(0,-edge)
  if(u<.03)return
  c.scale(1,u)
  ring(0,0,96,main,6)
  ring(0,0,77,main,2.7)
  for(let j=0;j<60;j++){
   const a=2*Math.PI*j/60
   const r=j%5===0?81:84
   line(r*Math.sin(a),r*Math.cos(a),90*Math.sin(a),90*Math.cos(a),main,2.3)
  }
  label(front?'T':'H',0,8,116,main,1,{weight:600})
 })
}

function string(t,seq,x,y,s,a,b){
 const len=seq.length,step=.615*s
 let u=x-(len+.94)*step/2
 for(let i=0;i<len;i++){
  const g=seq[i],w=step*(g==='.'?1.94:1)
  const start=mix(a,b,i/len)
  put(g==='.'?'dots':g==='0'?'s0':'z1',u+w*.5,y,s,t,start,start+(b-a)/len+.105)
  u+=w
 }
}
function catalogue(t){
 const q=E(t,1278.1,1282.35)
 const x=1096+407*q,y=442
 const r=1-.09*q
 {
  for(let i=0;i<stubs.length;i++){
   const a=1274.66+i*.176,yy=y+57*(i-6.5)*r
   if(stubs[i])string(t,stubs[i],x,yy,51*r,a,a+.51)
   else for(let j=-1;j<=1;j++)disk(x,yy+11*j,3.4,W,E(t,a,a+.41))
  }
  const k=smooth(t,1277.36,1278.56)
  if(k)local(x-299*r,y,r,()=>brace(0,0,782*k,35,G,k),Math.PI/2)
  put('power',x-417*r,y,75*r,t,1277.67,1278.83)
 }
 scope(1-E(t,1306,1310.3),()=>say('£1 each',x,838,49,L,t,1294.52,1296.4))
}
function model(t){
 const exit=E(t,1308.46,1310.97),small=E(t,1273.68,1276.74)
 const chalk=E(t,1346.81,1349.18),shift=E(t,1310.55,1312.26)
 const x=451+509*chalk,y=155-60*shift+284*chalk
 if(t<1313.3)scope(1-exit,()=>{
  const r=E(t,1277.97,1281.09),u=E(t,1285.82,1289.92)
  const base=436-281*r
  const k=E(t,1269.84,1271.68)
  const side=E(t,1271.65,1273.81)*3+E(t,1280,1283.43)*2
  if(k)coin(877-525*small-158*r,base,Math.max(.01,k)*(185-61*small-36*r),side)
  if(u)coin(755,base,88*u,1+E(t,1286.75,1290.53)*3)
  scope(u,()=>{
   say('rare heads',194,295,48,Y,t,1289.12,1290.05)
   say('common tails',755,295,48,A,t,1290.08,1291.57)
  })
  write(t,468,420,69,[['xx',1279.85,1280.49],['eq',1280.52,1280.93],['x1',1280.99,1281.52],['x2',1281.53,1282.03],['dots',1282.09,1282.41],['xN',1282.41,1283.22]],.14)
  string(t,example,536,555,55,1291.57,1293.28)
  say('e.g.',101,555,37,G,t,1291.42,1291.89)
  scope(1-E(t,1303.28,1306.33),()=>{
    say('Ticket',251,740,57,W,t,1298.61,1299.57)
    put('xx',368,740,54,t,1299.57,1300.23)
    trace(427,740,514,740,L,smooth(t,1300.43,1301.29),4,16)
    say('£1,000,000,000',729,740,59,L,t,1301.2,1302.65)
  })
 })
 const d=1-E(t,1357.12,1360.25)
 scope(d,()=>{
  const s=63+5*shift+14*chalk
  const dx=187*E(t,1309.98,1311.43)*(1-E(t,1347.58,1349.18))
  write(t,x-dx,y-95*chalk,s,[['N',1283.9,1284.5],['eq',1284.53,1285.02],['thousand',1285.05,1286.43]],.143)
  const cy=y+100-100*shift+65*chalk
  const j=E(t,1347.09,1348.16)
  // On the blackboard the lecturer uses f for p1.
  write(t,x+dx+42,cy,s,[['eq',1287.23,1287.92],['tenth',1287.96,1289.05]],.143)
  put('p1',x+dx-100,cy,s,t,1286.43,1287.19,1-j)
  put('f',x+dx-128,cy,s,t,1348.19,1349.05)
 })
}
function questions(t){
 const q=E(t,1347.25,1349.27)
 scope(1-E(t,1371.17,1374.69),()=>{
  scope(1-E(t,1345.9,1346.77),()=>say('If you buy one ticket,',486,249,65,W,t,1312.17,1315.34))
  scope(E(t,1348.08,1349.41),()=>label('If you buy one ticket,',960,137,80,W))
  say('which will you buy?',486+474*q,342+367*q,70+13*q,A,t,1318.26,1320.63)
 })
 scope(1-E(t,1345.87,1347.33),()=>{
  const s=E(t,1310.77,1313.84)
  put('nines',252,744-241*s,72,t,1306.97,1308.27)
  say('chance of winning',594,744-241*s,60,W,t,1307.84,1309.38)
  say('at lowest possible cost',486,580,49,W,t,1324.71,1326.25)
  say('Which tickets?',486,675,64,A,t,1326.37,1327.69)
  const q=E(t,1330.1,1332.12)
  say('How many tickets?',486-109*q,776,64,A,t,1327.77,1329.31)
  put('ask',811,768,81,t,1332.66,1334.22)
 })
}
function options(t){
 // No text for the discussion cut: retain the lecturer’s questions.
 const k=E(t,1390.19,1393.29),p=E(t,1406.45,1409.17)
 scope(1-p,()=>{
  const x=960-543*k,y=287-90*k
  const s=1-.23*k
  say('the all-zeros ticket',x,y,81*s,A,t,1361.96,1370.54)
  say('one with',x,506-17*k,66*s,W,t,1381.72,1384.19)
  {
   const y=627-49*k
   put('nine',x+-303*s,y,80*s,t,1384.37,1386.47)
   say('zeros',x+-130*s,y,69*s,A,t,1386.53,1387.97)
   say('&',x+-3*s,y,69*s,W,t,1387.98,1388.55)
   put('hund',x+123*s,y,80*s,t,1388.57,1389.88)
   say('ones',x+292*s,y,69*s,Y,t,1389.9,1391.35)
  }
 })
 end.ticket(0,1404-444*p,197,1,t)
 if(t>=1409.31){
  end.ticket(1,960,438,1,t)
  end.ticket(2,960,719,1,t)
 }
}
function draw(t){
 if(t<1348.84)scope(1-E(t,1345.94,1348.11),()=>catalogue(t))
 if(t<1360.18)model(t)
 if(t>1306.93&&t<1374.73)questions(t)
 if(t>=1361.84)options(t)
}
module.exports={init,draw}
