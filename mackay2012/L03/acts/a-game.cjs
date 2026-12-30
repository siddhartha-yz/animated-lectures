// Lecture 3, slides 8–12 and ITILA Example 4.3. Follow the six actual answers.
const {E,smooth,scope,mix,local,c,load,mark,row,say,ink,trace,line,label,win,brace,disk,box,W,green,gold,aqua,lav,red,teal,rgb}=require('./a-pen.cjs')
const names=Array.from({length:64},(_,i)=>i)
const answers='101010'
const response=[311.55,326.6,371.21,382.12,392.04,408.2]
const starts=[298.04,318.03,365.64,377.89,388.44,401.38]
const chalk=[
 [304.09,304.58,305.02,306.06,306.59],
 [337.28,338.09,339.38,340.48,342.39,344.01,344.77],
 [363.4,364.13,365.83,366.41,367.09,368.37,369],
 [374.82,375.51,376.92,377.59,378.31,379.36,379.99],
 [384.72,385.29,386.80,387.57,388.42,389.69,390.17],
 [397.09,397.76,399.62,400.51,402.51,404.43,405.61]
]
const results=[358.11,326.59,370.19,381.7,391.67,407.11]
async function init(){
 const list={
  first:'\\in',endL:'\\{',endR:'\\}',ppp:'\\ldots',sep:',',
  xx:['x',aqua],geq:'\\geq',mod:'\\operatorname{mod}',what:'?',ans:'=',bb42:['42',green],
  qc:['c_i',teal],prime:['?',gold], count:['6',green],
  dots48:['48,\\ldots,63',lav],exp:['(101010)_2',W]
 }
 for(const n of names)list['n'+n]=String(n)
 for(let j=1;j<=6;j++){
  list['q'+j]=['\\mathrm{Q}'+j,lav]
  list['c'+j]=['c_'+j,teal]
 }
 await load(list)
 for(const [i,x] of [...answers].entries())if(i===0?Number(x)!==+(42>=32):Number(x)!==+(42%2**(6-i)>=2**(5-i)))throw Error('Sixty-three')
}
const isPrime=n=>n>1&&![2,3,5,7].some(p=>p<n&&n%p===0)
const centre=441
function grid(t){
 const slide=E(t,283.8,287.23)
 const zoom=1.07-.07*slide
 const off=960-(960-centre)*slide
 const review=E(t,441.93,447.34)
 const dimensions=1-.085*E(t,412.89,417.13)+.085*review
 scope((1-E(t,482.01,486.33)),()=>{
  const cy=481-36*slide
  const grow=E(t,416.21,419.08)*(1-review)
  for(const n of names){
   const tx=n%8,ty=n>>3
   const a=257.51+.225*ty+.061*tx
   let alive=1,dx=0,dy=0,col=W
   for(let j=0;j<6;j++){
    const count=64>>j
    const low=Math.floor(42/count)*count
    if(n<low||n>=low+count)break
    const hi=n-low>=count/2
    const q=E(t,starts[j],starts[j]+1.92)*(1-review),u=E(t,response[j],response[j]+1.37)*(1-review)
    const shade=hi?gold:aqua
    if(hi!==!!+answers[j]){
     col=rgb(col,shade,q);alive*=1-u*.74
    }else col=rgb(rgb(col,shade,q),green,u)
    const move=q*(1-u)*(hi?1:-1)*14
    if(j<3)dy+=move
    else dx+=move
   }
   const x=off+(tx-3.5)*91*zoom*dimensions+dx
   const y=cy+(ty-3.5)*84*zoom*dimensions+dy
   const u=E(t,a,a+1)
   if(grow>0||u>.01)box(x-39,y-33,78,66,col,u*.183*alive*(1-grow),8)
   mark('n'+n,x,y,54*zoom,t,a,a+.68,alive*(1-grow))
  }
 })
}
function setup(t){
 const p=E(t,263.59,266.68)
 const s=E(t,274.89,279.4)
 scope(1-E(t,284.19,287.67),()=>{
  const zoom=E(t,248.43,253.98)
  label('Sixty-three',1413-453*zoom,318+72*zoom,74+19*zoom,teal,E(t,242.49,243.76)*(1-E(t,255.68,258.01)))
  row(t,960,77,61,[['xx',254.83,255.72],['first',256.11,256.6],['endL',256.79,257.2],['n0',257.56,258.01],['sep',257.98,258.23],['n1',258.1,258.47],['sep',258.49,258.76],['ppp',258.65,259.47],['sep',259.39,259.61],['n63',259.5,260.27],['endR',260.23,260.67]],.07)
  scope(p*(1-s),()=>{
   label('Yes',321,408,74,gold)
   label('No',1599,408,74,aqua)
   label('I know',230,572,57,W,E(t,269.46,270.23))
   mark('xx',354,572,70,t,270.11,270.88)
  })
 })
}
function questions(t){
 const cue=E(t,468.01,470.28)
 const rearrange=E(t,485.39,489.14)
 const compact=E(t,415.49,420.71)-E(t,432.91,439.45)
 const sizes=1-.08*cue
 for(let j=0;j<6;j++){
  const y=145+120*j
  const x=1335+37*cue
  scope(1-E(t,482.15,485.49),()=>{
   mark('q'+(j+1),970-65*cue,y,58,t,287.21+j*.16,288.34+j*.16)
   const times=chalk[j]
   const mid=j===0?['xx','geq','n32','what']:['xx','mod','n'+(64>>j),'geq','n'+(32>>j),'what']
   row(t,x-20*compact,y,60*sizes,mid.map((key,i)=>[key,times[i],times[i+1]]),.135)
   if(j===1){
    // He writes the range first, then develops this particular question into the modulo test.
    const u=E(t,332.82,337.38)
    mark('dots48',x, y+59*u,53-6*u,t,323.13,325.72,1-E(t,359.91,363.85))
   }
   if(j===0)scope(1-E(t,354.94,358.22),()=>say('Yes',1726,y,59,gold,t,311.59,312.94))
  })
  const xx=1726+13*cue-43*compact
  mark('c'+(j+1),1032+462*rearrange,y,61+9*rearrange,t,469.67+j*1.02,470.59+j*1.02)
  mark('ans',1124+482*rearrange,y,54+3*rearrange,t,479.01+j*.72,479.43+j*.72)
  const a=results[j]
  // Read these digits vertically, then follow them as they are read out horizontally.
  mark('bit'+answers[j],mix(xx,1700,rearrange),y,68+12*rearrange,t,a,a+(j===0?.97:.89))
 }
 if(t>416)scope(compact,()=>{
  ink('M1763 94 Q1797 96 1798 143 L1798 366 Q1799 437 1832 444 Q1798 455 1798 517 L1798 749 Q1798 790 1761 797',green,4.6,smooth(t,417.21,419.06))
 })
}
function answer(t){
 // First x = 42 to the right of the original board, then the binary reading.
 scope(1-E(t,437.81,441.86),()=>{
  row(t,centre,322,106,[['xx',419.1,419.83],['ans',419.93,420.42],['bb42',420.44,421.72]],.22)
  for(const [j,d] of [...answers].entries()){
   const z=424.23+j*.52
   mark('bit'+d,centre-162+64*j,484,88,t,z,z+.54)
  }
  say('is',centre-151,619,64,W,t,427.33,428)
  mark('bb42',centre-56,619,68,t,428,428.89)
  say('in binary',centre+140,619,64,W,t,428.98,432.65)
 })
}
function play(t){
 if(t<288)setup(t)
 if(t>=257.46)grid(t)
 if(t>285)questions(t)
 if(t>417.8&&t<443)answer(t)
}
module.exports={init,play,names,isPrime,answers}
