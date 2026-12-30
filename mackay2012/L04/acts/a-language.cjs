// Projected pp. 9,10. Printed novel and symbol frequencies are separate sources.
const lines=[
 "Emma Woodhouse, handsome, clever, and rich, with a",
 "comfortable home and happy disposition, seemed to unite some",
 "of the best blessings of existence; and had lived nearly",
 "twenty one years in the world with very little to distress",
 "or vex her.  She was the youngest of the two daughters of a",
 "most affectionate, indulgent father; and had, in consequence",
 "of her sister's marriage, been mistress of his house from a",
 "very early period. Her mother had died too long ago for her",
 "to have more than an indistinct remembrance of her caresses;",
 "and her place had been supplied by an excellent woman as",
 "governess, who had fallen little short of a mother in",
 "affection.  Sixteen years had Miss Taylor been in Mr",
 "Woodhouse's family, less as a governess than a friend, very"
]
const table=[
 ['a','0575','0000'],['b','0128','001000'],['c','0263','00101'],
 ['d','0285','10000'],['e','0913','1100'],['f','0173','111000'],
 ['g','0133','001001'],['h','0313','10001'],['i','0599','1001'],
 ['j','0006','1101000000'],['k','0084','1010000'],['l','0335','11101'],
 ['m','0235','110101'],['n','0596','0001'],['o','0689','1011'],
 ['p','0192','111001'],['q','0008','110100001'],['r','0508','11011'],
 ['s','0567','0011'],['t','0706','1111'],['u','0334','10101'],
 ['v','0069','11010001'],['w','0119','1101001'],['x','0073','1010001'],
 ['y','0164','101001'],['z','0007','1101000001'],[' ','1928','01']
]
const {E,win,smooth,trace,c,box,disk,scope,load,mark,row,label,ink,hand,local,line,say,mix,aqua,green,gold,lav,W,rgb}=require('./a-pen.cjs')
async function init(){
 const syms={e0:['0',aqua],e1:['1',gold],eai:['a_i',aqua],epi:['p_i',gold],eci:['c(a_i)',green]}
 for(const [letter,p] of table){if(letter!==' ')syms['eChar'+letter]=[letter,aqua];syms['eProb'+p]=['0.'+p,gold]}
 await load(syms)
}
function word(t){
 const h=E(t,301.19,303.81)
 scope(1-E(t,314.27,317.23),()=>say('symbol codes',960,251-136*h,88,green,t,298.3,300.43))
 // Original spaces kept, including double spaces after a full stop. Only lowercase e is picked out.
 scope(1-E(t,327.55,329.02),()=>{
  const y0=207-90*E(t,315.72,318.24)
  for(let i=0;i<lines.length;i++){
   const l=lines[i]
   for(let k=0;k<l.length;k++)if(l[k]!==' '){
    let x=199+k*25.4,y=y0+49*i
    let u=E(t,303.98+i*.19+.005*k,304.53+i*.19+.005*k)*(1-E(t,325.41+i*.124,326.71+i*.124))
    let focus=E(t,311.54+.163*i,312.04+.163*i)
    const color=l[k]==='e'?rgb(W,gold,focus):W
    label(l[k],x,y+7*(1-u),42,color,u*(l[k]==='e'?1:1-.33*focus))
   }
  }
 })
}
function space(x,y,s,a=1){
 const r=s*.41
 line(x-r,y+s*.05,x-r,y+s*.29,aqua,3.3,a)
 line(x-r,y+s*.29,x+r,y+s*.29,aqua,3.3,a)
 line(x+r,y+s*.29,x+r,y+s*.05,aqua,3.3,a)
}
function char(t,i,x,y,s,a){
 if(i===26)space(x,y,s,E(t,a,a+.36))
 else row(t,x,y,s,[['eChar'+table[i][0],a,a+.46]])
}
const voiced=[[26,338.65],[4,341.57],[19,341.91],[0,342.11],[14,342.43],[8,342.67],[13,343.07],[7,343.57],[17,343.94],[18,344.22],[7,344.44],[3,344.7],[11,345.05],[0,368.53],[25,371.67],[26,374.89]]
function distribution(t){
 const transition=E(t,354.97,362.46),split=E(t,377.95,382.01)
 const dx=576

 const s=1-.288*split
 local(960-960*s,445-445*s-135*split,s,()=>{
  for(let i=0;i<27;i++){
   const x=385+Math.floor(i/9)*dx-127*transition, y=164+78*(i%9)
   const a=326.93+.148*(i%9)+.31*Math.floor(i/9)
   const sig=table[i][1],word=table[i][2]
   const u=E(t,a,a+.48),on=Math.max(0,...voiced.filter(v=>v[0]===i).map(v=>win(t,v[1],v[1]+(v[1]<340?2.62:v[1]>360?2.42:.86),.205)))
   if(i%9===0){
    row(t,x-70,71,51,[['eai',326.28,327.16]])
    row(t,x+86,71,51,[['epi',326.28,327.16]])
    row(t,x+337,71,51,[['eci',362.48,363.64]])
    line(x-105,111,x+203+243*transition,111,aqua,2.4,E(t,326.31,327.19))
   }
   if(on){
    line(x-101,y+34,x+(t>360?213+21*word.length:177),y+34,green,4,on)
    disk(x-126,y,6.6,green,on)
   }
   char(t,i,x-70,y,51,a)
   row(t,x+53,y,45,[['eProb'+sig,a+.23,a+.99]])
   let side=Math.sqrt(+sig/1928)*49
   box(x+174-side/2,y-side/2,side,side,W,u)
   for(let j=0;j<word.length;j++)mark('e'+word[j],x+229+21.8*j,y,40,t,363+.084*(i%9)+j*.039,363.51+.084*(i%9)+j*.039)
  }
 })
}
// Take an actual consecutive run from the projected text (“of the best …”), including its space.
function stream(t){
 const ids=[19,7,4,26]
 const u=E(t,387.02,389.2),lift=E(t,394.8,397.95)
 const y=800-304*lift+83*E(t,405,410)
 let next=0
 for(let j=0;j<4;j++){
  const id=ids[j],d=table[id][2],a=380.86+.29*j
  const dx=54,free=(1-u)*125
  let x=960+dx*(next-7)+free*(j-1.5)
  const m=x+(d.length-1)*dx/2
  scope(1-u,()=>{
   char(t,id,m,y-128,68,a)
   trace(m,y-77,m,y-50,W,E(t,a+1.3,a+1.85),2.8,11)
  })
  for(let k=0;k<d.length;k++){
   let start=383.02+.233*(next+k)
   mark('e'+d[k],x+k*dx,y,83,t,start,start+.38)
  }
  next+=d.length
 }
}
function draw(t){
 if(t<327.51)word(t)
 if(t>326.2&&t<397.9)scope(1-E(t,393,396.19),()=>distribution(t))
 if(t>380.75&&t<435)scope(1-E(t,428.36,434.3),()=>stream(t))
}
module.exports={init,draw}
