// 51:08 is local t=0, not the start of the delivered extract. The parity check positions
// below come from the lecturer's board, not a canonical textbook reordering.
const {c,W,K,mix,E,win,pulse,scope,prep,tex,write,arc,line,ring,disk,arrow,brace}=require('../../core/stage.cjs')
const {hand,ink,rgb}=require('../../core/hand.cjs')
const {Path2D,PathOp}=require('@napi-rs/canvas')
const yell='#FFDC48', red='#FF5A62', green='#45E697', aqua='#57D8F5',lav='#BF8CFF',sky='#61B5FF',teal='#59DDD2'
const palette={k:K,w:W,y:yell,r:red,g:green,a:aqua,v:lav}
const tx='1000101',rx='1100101',codes=[0,1,2,3,4,5,6]
const words=[[0,1,2,4],[1,2,3,5],[0,2,3,6]]
const positions=[[1258,391],[1518,391],[1388,465],[1388,614],[1388,190],[1623,606],[1153,606]]
const centres=[[1388,289],[1540,553],[1236,553]],R=243
const fpos=[[1654,116],[1735,793],[1040,793]]
const orig=[aqua,sky,teal],status=[red,red,green]
const strokeAt=[[75.62,77.40],[81.53,83.31],[87.44,88.72]]
const notes=[[77.57,79.65],[83.52,85.34],[89.25,91.13]]
const paintAt=[[57.52,58.24],[59.01,59.7],[61.22,61.96],[62.61,63.41],[63.89,64.4],[64.87,65.61],[66.03,66.57]]
const xbit=i=>311+i*76+(i>=4?32:0)
const cl=v=>Math.max(0,Math.min(1,v))
function circle(j){const p=new Path2D();p.arc(...centres[j],R,0,Math.PI*2);p.closePath();return p}
const shared=circle(0).op(circle(1),PathOp.Intersect)
const solution=circle(0).op(circle(1),PathOp.Intersect).op(circle(2),PathOp.Difference)
async function init(){
 for(const i of codes)await prep('index'+i,'r_{'+(i+1)+'}',aqua)
 for(const [k,col] of Object.entries(palette))for(const n of [0,1])await prep(k+n,String(n),col)
 for(const [id,v,col] of [['s','\\boldsymbol{s}',aqua],['t','\\boldsymbol{t}',aqua],['r','\\boldsymbol{r}',aqua],['eq','=',W],['ri','r_2',yell],['tcap','\\hat{\\boldsymbol{t}}',green],['scap','\\hat{\\boldsymbol{s}}',green]])await prep(id,v,col)
 const syn=words.map(w=>w.reduce((a,i)=>a+Number(rx[i]),0)%2)
 const found=codes.filter(i=>words.every((w,j)=>+w.includes(i)===syn[j]))
 if(found.length!==1||found[0]!==1||words.some(w=>w.reduce((a,i)=>a+Number(tx[i]),0)%2))throw Error('source parity')
 for(let j=0;j<3;j++)for(let i of codes){
  const [u,v]=positions[i],[x,y]=centres[j],d=Math.hypot(u-x,v-y)
  if((d<R)!==words[j].includes(i)||Math.abs(d-R)<49)throw Error('geometry '+[j,i,d])
 }
}
function drawSmile(x,y,r,happy,col,p){
 if(p<=.001)return
 c.save();c.translate(x,y);c.scale(r/50,r/50)
 ink('M 2 -50 C 34 -53 53 -26 50 5 C 47 37 23 54 -6 50 C -34 47 -54 23 -50 -6 C -47 -33 -26 -51 5 -50',col,5.1,cl(p/.48))
 ink('M -15 -16 L -14 -8 M 15 -17 L 15 -9',col,6.8,cl((p-.49)/.21))
 ink(happy?'M -23 8 C -13 34 11 35 24 6':'M -21 24 C -13 -4 11 -4 22 22',col,5.5,cl((p-.71)/.29))
 c.restore()
}
function digit(ch,x,y,size,key='w',a=1){tex(key+ch,x,y,size,a)}
function lab(name,y,t,a=-2,b=-1,al=1){
 write(name,143,y-(name.endsWith('cap')?10:0),86,t,a,b,al)
 write('eq',219,y,79,t,a+.20,b+.20,al)
}
function hot(i,t){
 let a=0
 for(const [j,bitset] of words.entries())if(bitset.includes(i)&&rx[i]==='1')
  a=Math.max(a,win(t,[74.11,81.57,86.75][j],[81.44,86.40,91.32][j],.48))
 return a
}
function draw(t){
 let move=E(t,46.55,49.02),move2=E(t,147.95,149.88)
 const fade=1-E(t,45.05,46.44),ry=mix(663,265,move)-46*move2
 const emphasis=win(t,12.44,17.5,.72),secret=win(t,43,46.63,.33)
 scope(fade,()=>{
  lab('s',204,t)
  lab('t',393,t)
  for(let i of codes){
   if(i<4)digit(tx[i],xbit(i),204,97,'w')
   digit(tx[i],xbit(i),393,99,i<4?'w':'v')
   digit(tx[i],xbit(i),393,99,'y',Math.max(emphasis,i===1?win(t,20.89,28.45,.35):0))
  }
  arrow(144,253,144,323,aqua,4,1,14)
  // MacKay boxes the example on the old blackboard, then indicates r2.
  ink('M 274 339 Q 535 335 837 339 L 838 446 Q 560 451 273 447 L 274 339',yell,4,E(t,15.38,16.94),1-E(t,20.11,21.21))
  ink('M 388 443 C 403 493 443 522 482 525',yell,4,E(t,18.97,20.89),1-E(t,28.43,29.19))
  write('ri',537,523,78,t,20.98,21.83,1-E(t,28.43,29.19))
  scope(1-E(t,28.43,29.19),()=>hand('flipped',739,521,.84,t,24.21,28.11,yell))
 })
 lab('r',ry,t,31.44,32.9)
 const order=[34.26,34.63,35.02,35.54,36.41,36.89,37.39]
 for(let i of codes){
  const x=xbit(i), [a,b]=paintAt[i]
  const col=win(t,a-.34,b+.37,.31), mark=hot(i,t)
  const hit=i===1?Math.max(secret,E(t,137.54,138.27)):0
  write('w'+rx[i],x,ry,99,t,order[i],order[i]+.37)
  digit(rx[i],x,ry,99,'y',Math.max(col,mark,hit))
  if(col>0)line(x-27,ry+54,x+27,ry+54,yell,5,col)
 }
 const indic=E(t,43.17,43.98)*(1-E(t,45.05,45.98))
 if(indic>0)arrow(xbit(1),ry-127,xbit(1),ry-127+71*indic,yell,4.6,indic,16)
 // Trace the three fresh chalk circles while the index diagram still locates every bit.
 const on=[E(t,49.7,50.66),E(t,51.83,52.97),E(t,50.8,51.76)]
 const check=strokeAt.map(([a,b])=>E(t,a,b))
 const find=win(t,122.61,131.1,1.02),again=E(t,133.50,134.63)
 const both=Math.max(find,again),exclude=Math.max(win(t,125.14,131.1,.97),E(t,135.88,137.02))

 for(let j=0;j<3;j++){
  const [x,y]=centres[j],tone=rgb(orig[j],status[j],check[j])
  disk(x,y,R,tone,.083+.064*check[j])
  // light, short count cue, limited to the active check
  const count=win(t,[74.06,81.55,86.63][j],[81.25,86.31,91.22][j],.56)
  disk(x,y,R,status[j],.095*count)
 }
 scope(both,()=>{
  c.fillStyle='#FD7B50';scope(.82*(1-exclude),()=>c.fill(shared))
  c.fillStyle='#FFDA4C';scope(.99*exclude,()=>c.fill(solution))
 })
 for(let j of [0,2,1]){
  const [x,y]=centres[j],p=on[j],q=check[j]
  ring(x,y,R,orig[j],4.8,1,1)
  if(p>0)ring(x,y,R,W,6.1,1,p,-Math.PI/2)
  if(q>0)ring(x,y,R,status[j],8.1+1.7*(j===2?exclude:both),1,q,-Math.PI/2+.21)
  const fp=cl((t-notes[j][0])/(notes[j][1]-notes[j][0]))
  drawSmile(...fpos[j],46,j===2,status[j],fp)
 }
 for(let i of codes){
  const [x,y]=positions[i],[a,b]=paintAt[i],done=E(t,a-.27,a+.11)
  tex('index'+i,x,y,72,1-done)
  const inv=i===1?both:i===2?both*(1-exclude):0
  const hotness=Math.max(i===1?E(t,137.85,138.5):0,hot(i,t))
  const size=102+8*hotness
  write('w'+rx[i],x,y,size,t,a,b)
  if(hotness)digit(rx[i],x,y,size,'y',hotness)
  if(inv)digit(rx[i],x,y,size,'k',inv)
 }
 // Three actual parity results copied from their circles, in the order of the spoken checks.
 const group=E(t,91.21,93.99)
 const drop=1-E(t,138.7,140.38)
 if(group>0&&drop>0)scope(drop,()=>{
  for(let j=0;j<3;j++){
   const v=E(t,91.40+j*.80,92.37+j*.80)
   if(v>0){
    drawSmile(329+j*182,499,59,j===2,status[j],v)
   }
  }
  scope(E(t,93.90,95.12),()=>brace(511,588,486,42,W,.94))
  hand('syndrome',511,728,1.19,t,99.02,101.96,yell)
 })
 // He marks the bit with a chalk star before naming his guess.
 const star=E(t,139.12,139.93)
 if(star>0)ink('M 1543 359 L 1569 343 M 1556 335 L 1557 366 M 1543 343 L 1569 360',K,4.8,star)
 const guide=E(t,139.86,141.19)
 const ga=1-E(t,149.73,150.59)
 scope(ga,()=>{
  if(guide)ink('M 1468 350 C 1190 179 958 399 692 444',yell,4.6,guide)
  hand('guess',493,443,1.11,t,141.25,142.69,yell)
  hand('this',399,557,.92,t,143.16,144.12,W)
  hand('was',584,557,.92,t,144.15,145.02,W)
  hand('flipped',498,680,1.23,t,145.07,148.24,yell)
 })
 if(t>149.36){
  lab('tcap',453,t,150.10,152.44)
  const clocks=[152.99,153.29,153.56,153.87,154.22,154.47,154.75]
  for(const i of codes){
   const q=clocks[i]
   write((i===1?'g':i<4?'w':'v')+tx[i],xbit(i),453,99,t,q-.03,q+.27)
   if(i===1) {
    const u=E(t,152.96,153.42)
    if(u>0)arrow(xbit(i),275,xbit(i),276+118*u,green,4.4,u,15)
   }
  }
  lab('scap',718,t,155.46,157.39)
  const mark=E(t,157.56,158.88)
  if(mark>0)brace(425,526,301*mark,35+6*mark,green,mark)
  for(let i=0;i<4;i++){
   const q=158.16+.33*i
   write('g'+tx[i],xbit(i),718,99,t,q,q+.42)
   digit(tx[i],xbit(i),718,99,'w',pulse(t,159.93+.31*i,.52))
  }
  ink('M 249 778 Q 416 785 586 775',green,4.4,E(t,162.13,162.88))
 }
}
module.exports={init,draw,drawSmile}
