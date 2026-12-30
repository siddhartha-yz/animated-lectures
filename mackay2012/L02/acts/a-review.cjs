const {letters:inkTitle}=require('../../core/letters.cjs')
const {c,K,W,E,mix,scope,win,pulse,load,mark,row,label,stroke,disk,ring,line,box,local,poly,ink,trace,brace,say,green,gold,aqua,sky,red,lav,teal,rgb}=require('./a-pen.cjs')
const {chain}=require('./a-chain.cjs')
const {printed,chars}=require('./a-emma.cjs')
const Pb=.06688
function entropy(x){return x<=0||x>=1?0:-x*Math.log2(x)-(1-x)*Math.log2(1-x)}
const capacity=1-entropy(.1)
function majority(n){
 let comb=1,p=0
 for(let j=0;j<=n;j++){
  if(j>n/2)p+=comb*.1**j*.9**(n-j)
  comb*= (n-j)/(j+1)
 }
 return p
}
async function init(){
 await load({
  lec:['2',aqua], Hcode:['H(7,4)',lav],R1:['R_1',aqua],R3:['R_3',green],R5:['R_5',sky],
  no:['1-f',green],flip:['f',red],x:['x',aqua],y:['y',green],w0:'0',w1:'1',v0:['0',lav],v1:['1',lav],g0:['0',green],g1:['1',green],
  p01:'0.1',P:['P_b',aqua],capacity:['C',gold],sim:'\\simeq',capVal:['0.53',gold],
  rateHalf:['\\tfrac12',green],rateR:['R',green],rateSame:'=',flipVal:['0.1',red],
 })
 if(Math.abs(majority(3)-.028)>1e-7||Math.abs(capacity-.53100440641)>1e-7)throw Error('BSC')
}
const angular=2*Math.PI/3
function venn(t,x,y,s){
 const r=132*s
 for(let i=0;i<3;i++){
  const a=i*angular-Math.PI/2
  ring(x+93*s*Math.cos(a),y+93*s*Math.sin(a),r,[aqua,sky,teal][i],4.9*s,1,E(t,46.55+i*.33,47.48+i*.33))
 }
 // L01 pilot: positions 1,2,3,4,5,6,7 map to 1000 101.
 for(const [i,[dx,dy]] of [[-88,-51],[88,-51],[0,0],[0,104],[0,-161],[149,94],[-149,94]].entries()){
  const at=47.18+.17*i
  mark((i<4?'w':'v')+'1000101'[i],x+s*dx,y+s*dy,53*s,t,at,at+.55)
 }
}
function opener(t){
 // Echo the preceding parity check before moving to the noisy channel.
 scope(1-E(t,7.08,8.77),()=>{
  venn(46.55+1.18*(t-4.5),458,478-75*E(t,6.4,7.67),1.39)
  inkTitle('David MacKay',890,201,55,aqua,t,4.5,5.3568,1,{align:'left'})
  inkTitle('Lecture',886,335,60,W,t,4.7652,5.622,1,{align:'left'})
  mark('lec',1124,335,64,t,5.3772,5.8260000000000005)
  inkTitle('Entropy and',881,459,88,green,t,5.0508,6.0504,1,{align:'left'})
  inkTitle('Data Compression (I)',881,573,88,green,t,5.3772,6.54,1,{align:'left'})
 })
}
function bsc(t,x,y,s,clock){
 const a=332*s,h=179*s
 for(const j of [0,1]){
  const u=y+(2*j-1)*h
  const l=x-a,r=x+a
  const p=E(t,clock+1.28+j*.18,clock+2.72+j*.18)
  mark('w'+j,l,u,98*s,t,clock+j*.33,clock+.75+j*.33)
  mark('w'+j,r,u,98*s,t,clock+.72+j*.32,clock+1.5+j*.32)
  trace(l+59*s,u,r-59*s,u,green,p,5*s,19*s)
  const z=(j?-1:1)*52*s
  const w=E(t,clock+2.68+j*.18,clock+3.79+j*.18)
  trace(l+52*s,u+z,r-52*s,2*y-u-z,red,w,5*s,19*s)
  mark('no',x,u+(j?86:-86)*s,74*s,t,clock+3.52,clock+4.7)
  mark('flip',x+(j?149:-149)*s,y+7*s,78*s,t,clock+4.41,clock+5.56)
 }
 mark('x',x-a,y,74*s,t,clock+1.03,clock+2.18)
 mark('y',x+a,y,74*s,t,clock+1.37,clock+2.28)
}
function methods(t){


 scope(E(t,43.31,45.31),()=>{
  mark('w1',1103,218,80,t,43.64,44.78)
  trace(1171,218,1325,218,W,E(t,44.54,45.38),4,16)
  for(let i=0;i<3;i++)mark(i?'v1':'w1',1399+89*i,218,80,t,44.71+i*.26,45.36+i*.26)
  label('Repetition codes',1368,102,61,aqua,E(t,44.58,45.67))
 })
 if(t>46.5){
  mark('Hcode',1141,541,69,t,47.12,48.69)
  label('Hamming code',1136,642,51,W,E(t,48.1,49.26))
  venn(t,1571,563,1.14)
 }
}
function limit(t){
 const sx=927,sy=710,sw=847,sh=551
 const X=r=>sx+r*sw,Y=p=>sy-p*10*sh
 const boundary=E(t,76.74,82.61)
 scope(E(t,67.06,69.66),()=>{
  trace(sx-24,sy,X(1)+60,sy,W,E(t,67.6,69.85),4,17)
  trace(sx,sy+14,sx,85,W,E(t,68.43,70.45),4,17)
  mark('P',844,109,63,t,69.52,70.31)
  mark('w0',887,748,48,t,69.76,70.56)
  mark('w1',X(1),761,48,t,70.04,71.07)
  line(sx-10,Y(.1),sx+10,Y(.1),W,3,E(t,70,71.07))
  mark('p01',848,Y(.1),47,t,70.51,71.64)
  label('Rate',1619,817,55,W,E(t,69.87,71.18))
  // Same parametrisation as L01 Fig.1.19; draw the boundary, not
  // an interpolant between a few finite codes.
  if(boundary>0){
   c.beginPath();c.moveTo(X(capacity),sy)
   for(let i=0;i<=260;i++){
    const d=boundary*.1*i/260
    c.lineTo(X(capacity/(1-entropy(d))),Y(d))
   }
   stroke(gold,5.5)
   c.lineTo(sx,Y(boundary*.1));c.lineTo(sx,sy);c.closePath()
   scope(.81*E(t,81.03,84.93),()=>{c.fillStyle='#063A31';c.fill()})
  }
  const point=(r,p,col,start,radius)=>{
   scope(E(t,start,start+.59),()=>{
    disk(X(r),Y(p),radius+1.9,K);disk(X(r),Y(p),radius,col)
   })
  }
  for(let j=1;j<24;j+=2)point(1/j,majority(j),j===1?aqua:j===3?green:sky,70.54+.15*j,j<=5?10:5)
  point(4/7,Pb,lav,75.04,10)
  mark('R1',X(1)-40,101,51,t,70.85,71.91)
  mark('R3',X(1/3)+45,Y(.028)-47,52,t,71.44,72.44)
  mark('R5',X(.2)-45,Y(.00856)-52,49,t,72.23,73.59)
  mark('Hcode',X(4/7)-96,Y(Pb)-54,52,t,75.04,76.34)
  label('achievable',1170,214,55,green,E(t,84.5,86.42))
  label('not achievable',1646,612,48,W,E(t,97.63,99.77))
  row(t,422,701,68,[['flip',93.39,94.19],['rateSame',94.28,94.77],['flipVal',94.8,96.25]])
  if(t>=97.31){
   scope(win(t,97.3,109,.62),()=>{
    const d=.1*(1-E(t,98.8,105.37)),x=X(capacity/(1-entropy(d)))
    ring(x,Y(d),18,gold,4)
   })
  }
  mark('capacity',X(capacity)+28,767,65,t,105.9,107.33)
  row(t,422,816,69,[['capacity',106.8,107.54],['sim',107.52,108.18],['capVal',108.24,109.7]])
  const half=E(t,111.97,114.59)
  scope(half,()=>{
   const r=X(.5)
   const d=Y(.0026+.0444*(1-E(t,117.76,121.08)))
   line(r,d,r,sy,green,4.5)
   disk(r,d,9,green)
   row(t,r-148,766,51,[['rateR',111,112],['rateSame',112,112.66],['rateHalf',112.66,114.28]])

  })
 })
}
// Keep the binary channel in the open space between encoder and decoder.
// Zoom this one diagram out of the system and back twice as the lecturer changes focus.
function model(t){
 const a=E(t,28.63,31.42),b=E(t,38.32,42.84),d=E(t,53.25,55.85)
 const q=E(t,65.88,68.43)-E(t,132.87,135.62)
 const x=960-475*(b-d)-538*q
 const y=396+34*(a-d)-33*q
 const s=.48+.67*(a-d)-.27*(b-d)+.30*q
 scope(1-E(t,136.78,138.51),()=>bsc(t,x,y,s,27.41))
}
function letters(t){
 const word=printed[0][1].split(' ')[3].slice(0,6)
 const u=E(t,156.58,157.42),v=E(t,157.41,158.53)
 const finish=E(t,165.29,166.76)
 const first=printed[0][1].indexOf(word)
 scope(1-E(t,166.83,167.23),()=>{
  for(const [i,ch] of [...word].entries()){
   const vowel='aeiou'.includes(ch)
   const col=vowel?aqua:gold
   const x=960+(i-2.5)*78
   const a=vowel?u:v
   const y=387-(vowel?1:-1)*34*a
   const g=chars[first+i]
   label(ch,mix(x,g.x,finish),mix(y,g.y,finish),mix(116,46,finish),rgb(W,col,a*(1-finish)),E(t,153.45+i*.18,154.65+i*.18))
  }
  label('vowels',960,233,49,aqua,u*(1-E(t,164.71,165.78)))
  label('consonants',960,535,49,gold,v*(1-E(t,164.71,165.78)))
 })
}
function review(t){
 if(t<8.78)opener(t)
 if(t>7.46&&t<29.5)scope(1-E(t,27.83,29.49),()=>chain(t))
 if(t>43&&t<54.27)scope(1-E(t,52.65,54.26),()=>methods(t))
 if(t>54.59&&t<66.78)scope(E(t,54.59,56.27)*(1-E(t,64.91,66.78)),()=>chain(t))
 if(t>67&&t<133.74)scope(1-E(t,131.43,133.73),()=>limit(t))
 if(t>134.73)scope(E(t,134.73,136.43)*(1-E(t,164.79,166.26)),()=>chain(t))
 if(t>27.41&&t<138.51)model(t)
 if(t>153.4)letters(t)
}
module.exports={init,review}
