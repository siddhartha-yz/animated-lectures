// pp.56–57. Opening the noisy typewriter problem, *not* solving it.
// Revisit the 27-key circular diagram from a; the example here is G.
const {W,c,K,Y,C,V,G,T,R,E,M,mix,win,pulse,ramp,mark,at,load,geom,row,layout,paint,move,along,
       scope,slant,ink,hand,letters,underline,fly,arc,local,line,disk,ring,curve,label}=require('./ink.cjs')
const tau=2*Math.PI
const A=require('./a-tail.cjs'),N=require('./a-network.cjs'),O=require('./d-optimal.cjs')
async function init(){
 await A.init()
 const list={dKey:[M`\mathrm{G}`,V],dProb:'P(',dSemi:M`\mid`,dClose:')',
  dKeyG:[M`x=\mathrm{G}`,V],dBits0:['0',C],dBits1:['1',Y],dTrail:M`\ldots`}
 for(let j=0;j<3;j++)list['dOut'+j]=['y=\\mathrm{'+'FGH'[j]+'}',G]
 await load(list)
}
function circular(t){
 const x=467,y=439,k=1.025
 const clock=698.35+15.37*ramp(t,2735.09,2741.95)
 A.wheel(clock,x,y,k,1)
 const labels=1-E(t,2745.41,2746.67)
 letters('Noisy',x,y-47,68,V,t,2741.77,2742.68,labels)
 letters('typewriter',x,y+34,66,W,t,2742.38,2743.81,labels)
 // Rotate the arrow all the way to its starting point, with no dot.
 const a=E(t,2744.44,2746.73)
 scope(1-E(t,2746.08,2747.22),()=>{
  ring(x,y,276,Y,4,1,a)
  if(a>0){
   const m=tau*a-Math.PI/2,xx=x+276*Math.cos(m),yy=y+276*Math.sin(m)
   along(xx,yy,xx-16*Math.sin(m),yy+16*Math.cos(m),1,Y,3.8,1,17)
  }
 })
 mark('dKey',x,y,101,t,2746.37,2747.36)
 for(let j=0;j<3;j++){
   const q=5+j,ang=(q-2)*tau/27-Math.PI/2
   const xx=Math.cos(ang),yy=Math.sin(ang)
   const r=333*k,s=2747.21+.47*j
   const p=E(t,s,s+1.03)
   // Use curved outer branches so all three arrowheads remain legible.
   const v=31*(j-1),nx=-yy,ny=xx
   const route=[[x+76*xx+nx*v,y+76*yy+ny*v],
     [x+151*xx+nx*1.18*v,y+151*yy+ny*1.18*v],
     [x+232*xx+nx*.91*v,y+232*yy+ny*.91*v],
     [x+(r-51)*xx,y+(r-51)*yy]]
   fly(route,p,G,4.2,17)
   ring(x+r*xx,y+r*yy,k*32.4,G,5.2,1,E(t,s+.82,s+1.44))
 }
 scope(1-E(t,2754.72,2757.29),()=>{
 for(let j=0;j<3;j++){
   const z=2737.25+2.48*j
   row(t,1353,157+j*137,56,[
    ['dProb',z,z+.83],['dOut'+j,z+.43,z+1.78],['dSemi',z+1.33,z+1.74],['dKeyG',z+1.61,z+2.96],
    ['dClose',z+2.59,z+3.22],['nq',z+3.18,z+3.76,1,.23],['tyThird',z+3.41,z+4.18,1,.22]],.093)
 }
 letters('What is the optimal input distribution?',1353,617,51,W,t,2749.18,2751.92)
 letters('What is the capacity?',1353,719,53,C,t,2751.89,2753.98)
 })
}
function next(t){
 scope(1-E(t,2764.49,2766.09),()=>N.signal(t,468,428,.98,{
  keys:[[2759.02,2759.69],[2759.27,2759.83],[2759.18,2759.92],[2759.42,2760.02]],
  strokes:[[2759.34,2760.34],[2759.82,2760.98],[2760.09,2761.13],[2759.61,2760.59]],
  rates:[[2760.06,2761.39],[2760.66,2761.83],[2760.85,2762.02],[2760.33,2761.61]],
 }))
 letters('noisy-channel',1354,366,67,C,t,2757.03,2758.36)
 letters('coding theorem',1354,464,68,W,t,2757.96,2759.75)
 letters('general proof',1354,596,50,V,t,2762.32,2764.57)
}
// The rim and heads/tails colours match the coin in L02/a-coin.
// Encode just the literal prefix in the homework, not a random sample.
function coin(t){
 const x=1127,y=718
 const a=E(t,2796.05,2797.37),turn=2*E(t,2797.05,2799.31)
 const co=Math.cos(turn*Math.PI),u=Math.abs(co),v=Math.abs(Math.sin(turn*Math.PI))
 const front=co>=0,main=front?C:Y,dark=front?'#0A293D':'#3C2411'
 scope(a,()=>local(x,y-45*Math.sin(turn*Math.PI*.5),.89,()=>{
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
    const a=tau*j/60,r=j%5===0?81:84
    line(r*Math.sin(a),r*Math.cos(a),90*Math.sin(a),90*Math.cos(a),main,2.3)
  }
  label(front?'T':'H',0,8,116,main,1,{weight:600})
 }))
 for(let i=0;i<7;i++){
  const z=2797.29+i*.324
  const hot=pulse(t,2799.21+i*.103,.57)
  mark(i===2?'dBits1':'dBits0',1326+59*i,y,68+9*hot,t,z,z+.58)
 }
 mark('dTrail',1794,y+13,57,t,2800.05,2800.81)
}
function homework(t){
 const a={align:'left'}
 const txt=(v,x,y,s,col,start,stop)=>letters(v,x,y,s,col,t,start,stop,1,a)
 txt('Reading',138,112,52,C,2765.97,2767.34)
 txt('Chapters 1–6',563,112,52,W,2766.84,2768.31)
 txt('Advance reading',138,205,52,C,2767.41,2769.01)
 txt('Chapters 8, 9, 10',563,205,52,W,2768.36,2770.11)
 txt('Arithmetic coding',138,347,54,T,2769.13,2771.25)
 const ex=['6.17','6.3','6.7'],pp=['125','118','123']
 for(let i=0;i<3;i++){
  const x=138+281*i,k=2770.66+.599*i
  txt(ex[i],x,439,53,W,k,k+1.05)
  txt('(p. '+pp[i]+')',x+(i===0?106:84),439,41,T,k+.53,k+1.92)
 }
 txt('Data compression',138,603,54,V,2772.09,2774.37)
 txt('5.26',138,696,53,W,2773.78,2774.76)
 txt('(p. 103)',247,696,41,V,2774.35,2775.63)
 txt('Invent a question about data compression.',138,785,43,W,2775.02,2778.39)
 txt('ITPRNN',1067,113,66,C,2773.58,2775.67)
 txt('handout 2',1450,113,56,W,2776.11,2777.61)
 along(1356,113,1418,113,E(t,2775.79,2776.91),G,4.7,1,18)
 txt('Huffman programs',1067,345,54,Y,2781.84,2784.32)
 txt('huffman.p',1067,441,53,W,2784.88,2786.95)
 txt('huffman.py',1413,441,53,W,2786.42,2788.43)

 slant(336,652,390,t,2790.33,2792.53,V,1-E(t,2794.43,2796.32))
 if(t>2796.05)coin(t)
}
function draw(t){
 if(t<2737.36)O.draw(t)
 if(t<2759.21)scope(1-E(t,2757.33,2759.07),()=>circular(t))
 if(t>=2757&&t<2769.12)scope(1-E(t,2765.91,2768.56),()=>next(t))
 if(t>2765.79)homework(t)
}
module.exports={init,draw}
