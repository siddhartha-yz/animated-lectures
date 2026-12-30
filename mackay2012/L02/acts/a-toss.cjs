// The projected file contains 25 x 60 characters. For the spoken thousand,
// retain exactly its first thousand, preserving their order as the lines reflow.
const {c,W,K,mix,E,scope,win,smooth,local,load,row,mark,key,book,label,disk,line,brace,say,trace,ink,hand,green,aqua,gold,red}=require('./a-pen.cjs')
const {bits,coin,init:initCoin}=require('./a-coin.cjs')
const {createCanvas}=require('@napi-rs/canvas')
const file=bits.join('')
let field
async function init(){
 await initCoin()
 await load({
  in:'\\in',noughtnine:['0.9',aqua],noughtone:['0.1',gold],tails:['\\mathrm{Tails}',aqua],
  thousand:['1{,}000',W],qmark:['?',gold],eq:'=',prob:'P(',smallX:['x',aqua],parenR:')',comma:',',braceL:'\\{',braceR:'\\}'
 })
 if(file.length!==1500||file.split('1').length!==167)throw Error('projected file')
 field=createCanvas(1440,850)
 const g=field.getContext('2d')
 for(const [i,ch] of Array.from(file).entries()){
  const m=book.get(key('c'+ch))
  const x=24*(i%60)+12,y=34*(i/60|0)+17
  const w=33*m.w,h=33*m.h
  g.drawImage(m.plane,x-w/2,y-h/2,w,h)
 }
}
function sample(t){
 const arrive=E(t,431,432.36),grow=1-E(t,432.16,435.28)
 const move=E(t,435.4,437.88)-E(t,497.52,500.74)
 const fit=E(t,504.48,507.46)
 const scale=.916-.447*move-.172*fit-.652*grow
 const x=960-520*move-210*fit+143*grow,y=451-205*move+55*fit-43*grow
 const frac=E(t,508.41,511.56)
 scope(arrive,()=>{
  local(x,y,scale,()=>{
   const w=1440,h=850,X=-w/2,Y=-h/2

   if(!frac)c.drawImage(field,X,Y)
   else{
    // Sixteen rows plus forty bits. The dimmed suffix is not a separately simulated sample.
    c.drawImage(field,0,0,w,544,X,Y,w,544)
    c.drawImage(field,0,544,960,34,X,Y+544,960,34)
    scope(1-frac,()=>{
     c.drawImage(field,960,544,480,34,X+960,Y+544,480,34)
     c.drawImage(field,0,578,w,h-578,X,Y+578,w,h-578)
    })
   }
  })
 })
}
function examples(t){
 const reveal=E(t,437.81,438.91)
 const turn=smooth(t,439.41,441.15)
 const shift=E(t,446.73,451.56)
 scope(reveal,()=>{
  const s=1-shift*.42
  local(450-150*shift,649,s,()=>coin(0,-59*Math.sin(Math.PI*turn),127,turn*4))
  if(shift)scope(E(t,449.73,451.38),()=>{
   // Separate the faces to show the two possible outcomes, not two independent coins.
   const d=150
   coin(450+d,649,74,1)
  })
 })
 const px=1343
 say('Bent coin',px,154,74,W,t,437.88,441.25)
 ink('M1184 209 Q1352 212 1501 206',gold,4,smooth(t,441.46,442.18))
 say('outcome',1027,326,52,W,t,444.11,447.08)
 mark('smallX',1180,326,74,t,447.11,448.96)
 mark('in',1257,326,61,t,449.31,450.27)
 mark('braceL',1332,326,75,t,450.29,451.18)
 say('Tails',1454,326,60,aqua,t,451.26,453.52)
 mark('comma',1557,346,57,t,453.58,453.92)
 say('Heads',1681,326,60,gold,t,454.16,456.42)
 mark('braceR',1820,326,75,t,456.55,457.8)
 say('probabilities',1123,475,54,W,t,460.36,465.19)
 mark('braceL',1332,475,75,t,466.17,466.76)
 mark('noughtnine',1454,475,73,t,466.92,468.41)
 mark('comma',1557,496,55,t,468.61,469.09)
 mark('noughtone',1681,475,73,t,469.19,471.54)
 mark('braceR',1820,475,75,t,471.58,472.56)
 let a=E(t,466.51,470.16)
 if(a>0)scope(a,()=>{
  line(143,793,743,793,gold,10)
  line(143,793,683,793,aqua,10)
  line(683,773,683,815,W,3)
 })
 row(t,px+10,675,79,[['prob',475.75,477.45],['smallX',477.55,478.85],['eq',478.86,479.37],['tails',479.37,482.16],['parenR',483.17,484.29],['eq',484.31,485.18],['noughtnine',485.26,486.99]],.11)
}
function size(t){
 const u=E(t,506.88,509.65)
 const x=743
 label('outcomes',x+86,116,60,W,u)
 mark('thousand',x-154,116,74,t,508.87,510.42)
 const k=E(t,521.7,526.21),w=1042-634*k
 // An unknown-size bracket, not a fabricated compressed codeword or rate.
 scope(E(t,515.33,517.36),()=>{
  brace(x,632,w,43,gold)
  mark('qmark',x,765,89,t,517.44,518.74)
 })
 scope(k,()=>{
  trace(x-478,739,x-w/2+34,739,aqua,k,4,17)
  trace(x+478,739,x+w/2-34,739,aqua,k,4,17)
 })
}
function toss(t){
 scope(1-E(t,535.96,539.67),()=>sample(t))
 scope(1-E(t,494.83,497.41),()=>examples(t))
 if(t>506.8){
  scope(1-E(t,537.35,542.48),()=>size(t))
  const p=E(t,512.12,514.3)
  scope(win(t,506.88,546.96,2.77),()=>coin(1574-614*E(t,538.23,542.82),368+84*E(t,538.23,542.82)-82*Math.sin(p*Math.PI),104,4*p))
 }
}
module.exports={init,toss}
