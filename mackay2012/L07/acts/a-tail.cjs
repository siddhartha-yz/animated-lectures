// Chalk on p.23 and projected p.24. The circular keyboard is exactly the
// 26 letters plus the space. The only keystroke illustrated here is C.
const {W,K,V,C,G,B,Y,E,M,mix,win,ramp,pulse,line,ring,mark,scope,ink,letters,disk,slant,load,along,fly,row,paint,layout,geom}=require('./ink.cjs')
const {signal}=require('./a-network.cjs')
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ '.split('')
async function init(){
 const d={tyN:['27',V],tyThird:[M`\tfrac13`,Y],tyDots:M`\vdots`}
 for(let i=0;i<27;i++)d['ty'+i]=[i===26?M`\sqcup`:'\\mathrm{'+alphabet[i]+'}',W]
 await load(d)
}
function key(t,i,x,y,r,on,stop,fade=1,col=C,strong=0){
 const k=E(t,on,stop)
 if(k<.001)return
 scope(fade,()=>{
  disk(x,y,r,col,k*(.09+.24*strong))
  ring(x,y,r,col,2.4+1.7*strong,1,k)
  mark('ty'+i,x,y,1.41*r,t,on+.32*(stop-on),stop+.2*(stop-on))
 })
}
function wheel(t,x,y,k,h){
 const at=(i,v=1)=>{
  const a=(i-2)*Math.PI*2/27-Math.PI/2
  return [x+k*333*v*Math.cos(a),y+k*333*v*Math.sin(a)]
 }
 for(let i=0;i<27;i++){
  const lit=({2:win(t,716.71,745.55,1.72),1:win(t,718.29,746.05,1.56),3:win(t,719.04,746.56,1.72)})[i]||0
  const hi=i===2?V:G,active=i===2?pulse(t,726.19,1.6):i===1?pulse(t,727.21,1.61):i===3?pulse(t,728.29,1.53):0
  const trace=win(t,729.9+i*.127,731.1+i*.127,.53)
  const col=lit>.12?hi:(trace>.35?Y:C)
  const r=32.4+3*active
  key(t,i,...at(i),k*r,698.31+i*.38,699.28+i*.38,1,col,Math.max(lit,trace))
 }
 // On a circle the little wrap-around gap between space and A is ordinary.
 const stage=win(t,730.48,737.75,1.74)
 scope(stage,()=>{
  const p=E(t,730.68,733.76)
  ring(x,y,k*283,Y,3.2,1,p,-Math.PI/2)
  if(p>.05){
   const q0=-Math.PI/2+2*Math.PI*p
   const xx=x+k*283*Math.cos(q0),yy=y+k*283*Math.sin(q0)
   const h0=[xx-20*Math.sin(q0),yy+20*Math.cos(q0)]
   along(xx,yy,...h0,1,Y,3.5,1,16)
  }
 })
 // Genuine writing interval 738.2–745.4.
 letters('Noisy',x,y-40*k,69*k,V,t,738.08,740.92,1-h)
 letters('typewriter',x,y+43*k,69*k,W,t,740.78,745.17,1-h)
}
function keys(t){
 const left=348,rt=852,step=106,cy=113
 const stamps=[[702.16,703.11],[703.14,703.82],[703.98,704.55],[704.65,705.42],[706.01,706.74],[706.90,707.76],[707.96,708.60]]
 const ks=['ty0','ty1','ty2','ty3','tyDots','ty25','ty26']
 scope(1-E(t,745.92,751.26),()=>{
  for(let i=0;i<7;i++)mark(ks[i],left,cy+step*i,69,t,...stamps[i])
  const br='M 257 74 C198 74 214 141 214 248 V 338 Q214 421 176 432 Q214 443 214 526 V 628 C214 731 198 794 257 794'
  ink(br,V,4,ramp(t,708.59,710.51))
  mark('tyN',113,432,64,t,710.36,711.59)
  const y=cy+step*2
  ring(left,y,53,V,5,1,E(t,715.45,717.50))
  const rs=[[718.4,719.55],[719.55,720.64],[720.87,721.62]]
  for(let j=0;j<3;j++){
   const o=j-1,hot=win(t,[727.78,726.80,728.57][j],[730.02,729.25,731.16][j],.85)
   const m=E(t,...rs[j]),a=left+66,b=rt-63
   along(a,y+o*21,b,y+o*step,m,G,4+3*hot,1,19)
   const stamp=[[721.66,722.78],[722.59,724.12],[724.16,725.33]][j]
   const xx=o?604:730,yy=o?y+o*112:y-47
   mark('tyThird',xx,yy,55,t,...stamp)
   const markAt=[727.16,725.24,728.47][j]
   mark('ty'+(j+1),rt,y+o*step,72,t,markAt,markAt+.98)
   ring(rt,y+o*step,46,G,3.6,hot)
  }
 })
}
function draw(t){
 const slide=E(t,747.34,755.10)
 if(t<752)keys(t)
 const center=E(t,749.56,757.93)
 // Retract the circular keyboard into the same collection of examples as the BSC.
 const transfer=E(t,750.13,758.42)
 const x=1420-930*transfer,y=429+115*transfer,k=1-.24*transfer
 const guide=1-E(t,754.10,757.38)
 // Keep the letters unobstructed until MacKay writes the name in the pause.
 wheel(t,x,y,k,slide)
 if(t>749){
  const a=E(t,756.31,760.54)
  signal(t,1430,554,.91,{
    keys:[[756.9,757.77],[757.53,758.58],[757.22,758.05],[758.07,758.89]],
    strokes:[[757.31,758.14],[758.27,759.42],[758.52,759.79],[757.77,758.77]],
    rates:[[758.12,759.67],[759.37,760.02],[759.48,760.26],[759.13,760.62]],
    lettersAt:[[760.02,760.81],[760.46,761.29]]
  })
  const parts=layout(960,141,72,[['njoint',760.92,763.31],['nq',762.01,763.33],['nvar',751.13,754.51],['ncond',755.41,758.61]],.21)
  const j=E(t,758.76,763.25)
  paint(t,parts.map((v,i)=>i<2?v:{...v,x:mix(i===2?420:1479,v.x,j)}))
  const show=1-E(t,757.51,760.33)
  letters('input distribution',418,199,46,V,t,753.14,755.68,show)
  letters('channel',1479,199,46,G,t,756.23,757.97,show)
  mark('ninf',953,458,62,t,765.47,767.10)
  mark('ni',953,620,65,t,767.25,769.54)
 }
}
module.exports={init,draw,wheel}
