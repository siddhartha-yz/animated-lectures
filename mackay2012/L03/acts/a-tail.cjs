// Lecture 3, slides 16–19. The clothing and label shapes follow the actual chalk drawing.
// Draw the small labels as chalk strokes, not invented bit strings.
const {E,smooth,scope,mix,local,c,load,mark,row,say,ink,hand,trace,line,label,win,brace,disk,W,green,gold,aqua,lav,red,teal}=require('./a-pen.cjs')
async function init(){
 await load({setS:['S',gold],lceil:['\\lceil',green],rceil:['\\rceil',green],baseTwo:'\\log_2',
 left6:'6',right7:'7',l64:['\\log_2 64',aqua],l67:['\\log_2 67',gold],
 ex42:['c(42)',aqua],ex20:['c(20)',aqua],ex64:['64',aqua],equals:'=',bit0:['0',aqua],bit1:['1',gold]})
}
function binary(t,x,y,start,digits){
 mark(digits==='101010'?'ex42':'ex20',x-233,y,76,t,start,start+.77)
 mark('equals',x-107,y,65,t,start+.63,start+1)
 for(let i=0;i<6;i++)mark('bit'+digits[i],x-33+53*i,y,75,t,start+.92+i*.103,start+1.48+i*.103)
}
function general(t){
 const p=E(t,663.77,667.69)
 const X=960,Y=380+347*p
 scope(1-E(t,663.41,667.07),()=>{
  if(t>=652.2)binary(t,X+58,129,649.63,'101010')
  binary(t,X+58,260,651.02,'010100')
 })
 scope(1-E(t,673.16,678.36),()=>{
  mark('setS',X-316,Y+88,84,t,655.16,655.95)
  label('possible outcomes',X+62,Y+88,72,W,E(t,655.56,657.21))
  label('How many bits?',960,Y+262-162*p,73,aqua,E(t,657.55,659.48)*(1-E(t,663.86,665.81)))
 })
}
const garments=[
 ['M 7 7 Q152 3 326 8 M11 21 Q146 17 318 21 M5 10 L-3 103 Q76 114 125 226 Q161 220 194 225 Q214 151 319 104 L316 8',aqua,667.44,670.24],
 ['M0 57 L84 3 Q180 31 273 3 L371 60 L337 128 L280 101 L285 325 Q284 348 250 349 L121 348 Q84 349 85 324 L89 107 L30 139 L0 57 M110 10 Q168 56 242 10',green,670.65,673.35],
 ['M8 35 L98 0 Q88 100 92 193 C127 177 192 158 200 198 C183 301 75 337 19 273 Q-4 248 8 35',lav,673.38,675.05],
 ['M0 2 L75 3 Q60 164 94 265 C211 310 184 369 119 355 C45 328 17 294 13 246 L0 2',teal,675.27,677.28],
]
const coords=[[121,139,199,62,18],[590,125,175,60,19],[1127,124,16,62,14],[1461,130,44,32,11]]
function clothes(t){
 const p=E(t,713.53,719.81)
 const s=1-.51*p
 const X=960*(1-s),Y=-8*p
 local(X,Y,s,()=>{
  garments.forEach(([d,col,a,b],i)=>{
   const [x,y,l,h,w]=coords[i]
   local(x,y,1,()=>{
    ink(d,col,6.1,smooth(t,a,b))
    const l0=[679.44,681.01,682.94,684.04][i]
    local(l,h,w/18,()=>{
     if(i===3)c.rotate(Math.PI/2)
     ink('M0 0 H90 V38 H0 Z',W,4.2,smooth(t,l0,l0+1.18))
     if(i<2){
      const t0=i?694.31:691.31
      for(let k=0;k<6;k++)ink('M'+(11+13*k)+' 9 l'+(k%2?-2:1)+' 19',gold,4.6,smooth(t,t0+k*.22,t0+.42+k*.22))
      if(i===1)scope(E(t,708.67,710.14)*(1-E(t,713,714.79)),()=>{
       trace(43,59,0,59,gold,1,3.7,11)
       trace(42,59,91,59,gold,1,3.7,11)
      })
     }
    })
   })
  })
  for(let j=0;j<4;j++)disk(1726+37*j,372,6,W,E(t,703.06+.153*j,703.43+.153*j))
 })
 scope(1-E(t,713.67,717.6),()=>{
  ink('M172 583 C203 678 787 568 901 630 Q940 646 960 676 C999 599 1045 612 1309 616 Q1710 632 1741 583',gold,5,smooth(t,699.51,701.87))
  mark('setS',960,779,134,t,701.89,703.14)
 })
}
function scale(t){
 // Compare the two lecture values at their actual positions on the log axis.
 const x=541,d=838,v=x+d*(Math.log2(67)-6)
 const y=697
 const u=smooth(t,749.23,751.21),q=E(t,752.99,755.66),round=E(t,756.44,760.51)
 line(x-97,y,x-97+(d+192)*u,y,W,4,u)
 for(let i=0;i<2;i++){
  const xx=x+d*i
  line(xx,y-25,xx,y+29,W,4,u)
  mark(i?'right7':'left6',xx,y+80,60,t,749.28+1.2*i,750.54+1.21*i)
 }
 mark('l64',x-112,y-111,65,t,749.22,750.57)
 trace(x-70,y-71,x-8,y-8,aqua,smooth(t,750.45,751.43),4,14)
 mark('l67',v+103,y-111,65,t,753.27,755.21)
 trace(v+57,y-70,v+7,y-17,gold,q,4,14)
 disk(v,y,9.3,gold,q)
 trace(v+8,y-6,x+d-8,y-6,green,round,6,21)
}
function result(t){
 // He first works on the side board. Only after returning does he fill the original blank.
 const r=E(t,746.12,749.81),lift=E(t,776.62,781.71)
 const y=411-158*r+72*lift
 label('An outcome from a set of size',910,y,76,W,E(t,717.74,719.44))
 mark('setS',1452,y,98,t,718.59,719.79)
 label('can be communicated in',679,y+180,74,W,E(t,718.79,720.35))

 const X=1303,Y=y+180
 scope(1-E(t,780.82,784.22),()=>{
  mark('baseTwo',X-39,Y,90,t,737.29,738.82)
  mark('setS',X+109,Y,92,t,738.83,739.67)
  mark('lceil',X-168,Y,125,t,761.12,761.9)
  mark('rceil',X+181,Y,125,t,762.06,762.89)
 })
 scope(1-E(t,779.73,781.64),()=>{
  trace(X+273,Y+105,X+202,Y+67,green,E(t,763.16,764.35),4,16)
  // The handwritten marginal note points at the ceiling symbol itself.
  local(X+289,Y+78,.83,()=>{
   ink('M33 37 C21 8 -11 57 8 72 Q20 83 42 66',green,5.4,smooth(t,764.45,764.84))
   hand('eiling',169,45,1,t,764.77,767.26,green)
  })
 })
 scope(win(t,749.2,779.12,1.35),()=>scale(t))
 if(t>793){
  mark('lceil',X-168,Y,125,t,793.97,794.61)
  mark('baseTwo',X-39,Y,90,t,794.72,796.07)
  mark('setS',X+109,Y,92,t,796.11,796.76)
  mark('rceil',X+181,Y,125,t,796.83,797.71)
  say('bits',1625,Y,76,green,t,797.81,799.43)
 }
}
function tail(t=802,alpha=1){
 scope(alpha,()=>{
  if(t<678.4)general(t)
  if(t>667.41)scope(1-E(t,745.64,748.71),()=>clothes(t))
  if(t>717.71)result(t)
 })
}
module.exports={tail,init}
