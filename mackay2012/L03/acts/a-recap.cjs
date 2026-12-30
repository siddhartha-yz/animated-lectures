const {ring:mintRing,disk:mintDisk,line:mintLine}=require('../../core/stage.cjs')
const {letters:inkTitle}=require('../../core/letters.cjs')
const {c,K,W,E,mix,scope,local,load,mark,row,say,ink,trace,line,label,win,brace,disk,box,gold,aqua,green,teal,lav,key,book,smooth}=require('./a-pen.cjs')
const {bits,coin,init:initCoin}=require('./a-coin.cjs')
const {ball,scale,pans}=require('./a-scale.cjs')
const {createCanvas}=require('@napi-rs/canvas')
let file
async function init(){
 await initCoin()
 await load({
  title3:['3',aqua],hxx:['h(x)',green],hxai:['h(x\\!=\\!a_i)',green],invPx:['\\dfrac1{P(x)}',aqua],
  invPai:['\\dfrac1{P(x\\!=\\!a_i)}',aqua],entropy:['H(X)',green],sum:'\\sum_x',Px:['P(x)',aqua],
  N:['N',gold],p0:['p_0',aqua],p1:['p_1',gold],nine:['0.9',aqua],ten:['0.1',gold],
  thousand:['1000',gold],pow:['2^N',green],pct:['99\\%',gold],ticket1:['1',gold],
  triple:['3',gold],part8:['8',W],w12:['12',W],w4:['4',green],w3:['3',green],w2:['2',green],
  vdot:'\\vdots',million:['1{,}000{,}000{,}000',green],ask:['?',gold]
 })
 if(file)return
 file=createCanvas(1440,850)
 const g=file.getContext('2d')
 for(const [i,b] of [...bits.join('')].entries()){
  const glyph=book.get(key('fc'+b)),w=33*glyph.w,h=33*glyph.h
  g.drawImage(glyph.plane,12+24*(i%60)-w/2,17+34*Math.floor(i/60)-h/2,w,h)
 }
}
function intro(t){
 const pull=E(t,6.23,10.23)

 scope(1-E(t,5.26,7.02),()=>{
  inkTitle('David MacKay',825,224,53,aqua,t,2.5,3.3946,1,{align:'left'})
  inkTitle('Lecture',823,334,54,W,t,2.7769,3.6715,1,{align:'left'})
  mark('title3',1040,334,60,t,3.4158999999999997,3.8845)
  inkTitle('Entropy and',823,445,84,green,t,3.0751,4.1188,1,{align:'left'})
  inkTitle('Data Compression (II)',823,558,84,green,t,3.4159,4.63,1,{align:'left'})
 })
 scope(1-E(t,24.76,28.69),()=>{
  const a=E(t,6.97,8.44)
  inkTitle('Source coding',1233,235,76,green,t,6.97,8.44)
  inkTitle('Data compression',1233,386,70,W,t,8.54,10.19)
  label('Noisy channel coding',1233,645,67,teal,E(t,13.87,15.9)*(1-E(t,19.58,21.29)))
  trace(1233,476,1233,552,teal,E(t,11.99,13.94),4,18,1-E(t,18.61,20.69))
  label('Information content',1233,645,70,aqua,E(t,20.29,22.43))
  trace(1233,575,1233,468,aqua,E(t,21,22.41))
 })
 const bounce=E(t,11.07,15.43),coinZoom=E(t,8,12)
 scope(1-E(t,29.31,32.48),()=>{
  if(t<4.75)mint(t,2.5,4.75,443,422,213)
  else coin(443,422-94*coinZoom-76*Math.sin(Math.PI*bounce),213-51*pull,4*bounce)
  for(let i=0;i<9;i++)mark('bit'+bits[0][i+13],201+i*61,624,68,t,9.58+.23*i,10.27+.23*i)
 })

 scope(1-E(t,52.93,55.42),()=>{
  const shrink=E(t,48.41,52.09)
  const arrive=1-E(t,31.54,35.29)
  c.translate(-2*shrink+480*arrive,217*shrink)
  c.scale(1-.5*shrink,1-.5*shrink)
  row(t,960,326,116,[['hxx',28.72,29.72],['ans',29.8,30.16],['baseTwo',30.18,31.22],['invPx',31.18,32.94]],.16)
  label('Source coding theorem',960,621,74,gold,E(t,37.33,39.27))
 })
}
function source(t){
 const p=E(t,58.08,62.52)
 const q=1-E(t,53.61,57.03)
 const x=960-445*p+443*q,y=443-18*p
 const size=.91-.33*p-.345*q
 scope(E(t,51.76,55.42)*(1-E(t,83.91,86.48)),()=>{
  local(x,y,size,()=>{c.drawImage(file,-720,-425)})
 })
 const u=E(t,67.58,69.71)
 scope(1-E(t,79.23,82.41),()=>{
  for(let i=0;i<2;i++){
   const h=1290+313*i
   mark('bit'+i,h,301-146*u,113,t,65.91+.68*i,66.83+.68*i)
   const turn=E(t,68.54,71.79)
   if(u>0)scope(u,()=>coin(h,397-80*Math.sin(Math.PI*turn),116,i+4*turn))
   const at=69.4+2.54*i
   row(t,h,633,64,[['p'+i,at,at+.76],['ans',at+.72,at+1.12],[i?'ten':'nine',at+1.14,at+2.11]],.14)
  }
 })
}
function claims(t){

 const restore=E(t,177.31,181.59)
 const raise=E(t,92.49,96.67)
 const reduced=1-E(t,85.73,88.97)
 const moved=E(t,105.76,108.81)-E(t,181.68,184.86)
 const y=403-158*raise-57*restore
 c.translate(reduced*941+moved*893,(reduced+moved)*215)
 c.scale(1-.5*(reduced+moved),1-.5*(reduced+moved))
 row(t,960,y,89,[['hxai',83.77,85.89],['ans',86.2,86.76],['baseTwo',86.86,88.98],['invPai',88.89,91.92]],.17)
 row(t,960,614-175*restore,93,[['entropy',94.71,97.23],['ans',97.11,97.59],['sum',98.66,99.64],['Px',99.65,100.77],['baseTwo',100.87,101.9],['invPx',101.91,104.01]],.15)
 if(t>182){
  const n=E(t,189.81,191.81)
  mark('N',611-51*n,708,83,t,186.57,187.47)
  label('outcomes',825-56*n,708,69,W,E(t,186.88,188.15))
  trace(991,708,1102,708,teal,E(t,188.98,190.63))
  label('roughly',1237,708,53,W,E(t,191.09,191.9))
  row(t,1531,708,71,[['N',191.91,192.53],['entropy',192.49,193.59]],.09)
  label('bits',1753,708,62,W,E(t,193.61,194.36))
 }
}
// 12 indistinguishable balls. Slide 4 begins with two per pan, then the first
// weighing from textbook Fig. 4.2 separates the 24 possibilities into 8,8,8.
function balance(t){
 const small=E(t,130.69,136.2),fix=E(t,133.9,140.51)
 const mini=1-E(t,111.81,115.38)
 const x=960-369*small-464*mini,y=419+24*small,s=1.04-.34*small-.5*mini
 const angle=.136*(1-E(t,124.76,129.23))
 const [a,b]=scale(x,y,s,angle)
 for(let j=0;j<2;j++){
  const [u,v]=j?b:a
  for(let n=0;n<4;n++){
   const xx=u+(n-1.5)*90*s,yy=v-45*s,r=41*s
   const extra=n===0||n===3
   const k=extra?fix:1
   const px=x+(-3.5+j*6+n/3)*95*s,py=y+373*s
   const rise=E(k,.16,1),out=E(k,0,.66)
   ball(mix(px,xx,out),mix(py,yy,rise)-53*s*Math.sin(Math.PI*rise),r)
  }
 }
 for(let j=0;j<4;j++)ball(x+(j-1.5)*95*s,y+373*s,41*s)
 line(x-392*s,y+418*s,x+392*s,y+418*s,teal,3.6)
}
function possibilities(t){
 const p=E(t,133.97,137.81)
 scope(p,()=>{
  label('Maximum entropy',1450,120,65,gold,E(t,138.45,140.51))

  const split=E(t,163.24,167.75)
  // Each dot stands for one signed hypothesis. Keep the counts exact, including
  // the last family of size two. Do not suggest a deterministic final outcome.
  for(let j=0;j<3;j++){
   const col=[aqua,gold,lav][j],y=282+j*168
   const x=1209
   const angle=[-.155,0,.155][j]
   // Thick strokes keep each tiny alternative legible at the scale of the text.
   local(x,y,1,()=>{
    const dy=angle*107
    line(-83,-dy,83,dy,col,5)
    line(-83,14-dy,83,14+dy,col,4.6)
    for(const side of [-1,1]){
     const h=side*dy
     line(side*83,14+h,side*83,-25+h,col,4.3)
     line(side*83-27,-25+h,side*83+27,-25+h,W,4.7)
    }
    line(0,-7,0,37,teal,4.6)
    line(-33,37,33,37,teal,4.6)
    disk(0,0,6,gold)
   })
   for(let i=0;i<8;i++){
    const u=1434+i*44+(i<3?-24:i>5?24:0)*split
    const k=E(t,137.11+j*.41+i*.061,138.49+j*.37+i*.061)
    disk(u,y,16,col,k)
    // Fig. 4.2. Heavy and light hypotheses in the 3:3:2 groups after the
    // first weighing (left heavy, balance, right heavy). The second comparison
    // uses 126 against 345, or 9,10,11 against three known good balls.
    const heavy=['++-++---','+++---+-','--+--+++'][j][i]==='+'
    const signs=E(t,148.65,150.53)
    line(u-8,y,u+8,y,K,3.8,signs)
    if(heavy)line(u,y-8,u,y+8,K,3.8,signs)
   }
   const h=y+50
   brace(1588,h,355,19,col,E(t,139.2,141.22)*(1-split))
   for(const [m,[n,X]] of [[3,1454],[3,1610],[2,1744]].entries())brace(X,h,(n-1)*44+37,19,col,split)
   if(split>0)for(let i=0;i<3;i++){
    const dx=[1454,1610,1744][i]
    mark(i===2?'w2':'w3',dx,h+49,41,t,166.1+i*.5,166.92+i*.5,split)
   }
  }
  mark('w12',1173,801,58,t,146.72,147.4)
  label('balls',1279,801,51,W,E(t,146.88,147.83))
  mark('triple',1485,801,57,t,150.67,151.56)
  label('weighings',1646,801,51,W,E(t,151,152.38))
 })
}
const lotteryRows=['000000000…00000','000000000…00001','000000000…00010','000000000…00011','000000000…00100','000000000…00101','000000000…00110','000000000…00111','⋮','001000001…01000','⋮','111111111…11101','111111111…11110','111111111…11111']
function ticketBits(t,s,x,y,size,start){
 if(s==='⋮')return mark('vdot',x,y,size,t,start,start+1.11)
 for(let i=0;i<s.length;i++){
  const a=start+i*.048
  mark(s[i]==='…'?'ppp':'bit'+s[i],x+(i-(s.length-1)/2)*size*.667,y,size*(s[i]==='…'?.5:1),t,a,a+.49)
 }
}
function lottery(t){
 const left=565,k=E(t,204.29,207.56)
 scope(1-E(t,239.71,242.52),()=>{
  const shift=E(t,235.35,240.38)
  c.translate(938*shift,209*shift)
  c.scale(1-.5*shift,1-.5*shift)
  const y=365-k*182
  const turn=E(t,199.44,202.64)
  const arrived=E(t,197.11,199.1)
  coin(left-383+154*arrived,y-92*Math.sin(Math.PI*turn),92+34*arrived,4*turn+1)
  row(t,left+82,y,74,[['p1',199.39,200.41],['ans',200.52,200.93],['ten',200.94,202.19]],.12)
  row(t,left+80,324,76,[['N',207.32,208.71],['ans',208.74,209.14],['thousand',209.15,210.26]],.15)
  for(let i=0;i<lotteryRows.length;i++)ticketBits(t,lotteryRows[i],1550,68+i*56.1,47,198.13+i*.266)
  ink('M1257 44 Q1228 44 1228 99 V371 Q1228 439 1204 439 Q1228 439 1228 516 V794 Q1228 841 1257 841',aqua,4,E(t,202.31,204))
  mark('pow',1107,429,75,t,203.2,205.26)
  local(left,477,1,()=>{
   const a=E(t,209.65,211.12)
   const d='M-389 -75 H389 Q410 -75 410 -48 V-16 A16 16 0 0 0 410 16 V48 Q410 75 389 75 H-389 Q-410 75 -410 48 V16 A16 16 0 0 0 -410 -16 V-48 Q-410 -75 -389 -75 Z'
   ink(d,teal,4.2,a)
   c.translate(-left,-477)
   ticketBits(t,'000001001000100…00010',left-77,477,42,210.06)
   scope(E(t,231.57,232.91),()=>{
    c.setLineDash([6,9]);line(left+260,408,left+260,546,W,3)
    label('£',left+309,477,57,gold)
    mark('ticket1',left+359,477,59,t,232.11,232.83)
   })
  })
  label('£',312,660,67,green,win(t,213.49,219.36,.91))
  mark('million',560,660,74,t,213.69,215.47,1-E(t,217.31,219.44))
  mark('pct',351,660,78,t,224.26,225.9)
  label('chance of winning',725,660,63,W,E(t,225.27,226.9))
  label('Which tickets?',386,799,53,aqua,E(t,227.4,228.95))
  label('How many?',794,799,53,aqua,E(t,235.26,237.8))
 })
}
function recap(t){
 if(t<54.91)intro(t)
 if(t>51.7&&t<86.49)source(t)
 if(t>=83.75&&t<198.74)scope((1-E(t,109.46,111.81)+E(t,177.42,180.23))*(1-E(t,195.73,197.39)),()=>claims(t))
 if(t>108.68&&t<180.72){
  scope(E(t,108.71,110.66)*(1-E(t,178.01,180.71)),()=>balance(t))
  scope(1-E(t,174.89,177.43),()=>possibilities(t))
 }
 if(t>196.43&&t<242.53)scope(E(t,196.43,197.49),()=>lottery(t))
 if(t>239.26&&t<257.48){

  scope(E(t,239.56,241.42)*(1-E(t,248.59,251.26)),()=>{
   local(510,430,.54,()=>{c.translate(-960,-443);balance(121)})
   label('Submarine',1413,567,74,aqua,E(t,243.16,245.72))
  })
 }
}
module.exports={init,recap}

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
