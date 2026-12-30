// Lecture 7 pp. 1–11. Same arches for projected game and chalk replay.
// Prior (violet), likelihood (green), evidence (gold), posterior (cyan).
const S=require('./ink.cjs')
const {W,C,Y,G,V,B,R,c,M,E,win,mix,pulse,letters,scope,ink,hand,along,fly,slant,clamp,ramp,
   mark,row,at,layout,paint,move,line,ring,disk,brace,load,geom}=S
const doors=require('./a-doors.cjs'),{door}=doors
const {signal}=require('./a-network.cjs')
async function init(){
 await doors.init()
 await load({
  b7:['7',W],bH:[M`H(X,Y)`,C],
  bJ:[M`P(\mathcal H,\mathrm{Data})`,W],
  bpos:[M`P(\mathcal H\mid\mathrm{Data})`,C],bpri:[M`P(\mathcal H)`,V],
  bli:[M`P(\mathrm{Data}\mid\mathcal H)`,G],bda:[M`P(\mathrm{Data})`,Y],
  beq:'=',btimes:M`\times`,bplus:'+',bslash:'/',
  bHyp:M`\mathcal H`,bPre:[M`P(\mathcal H)`,V],
  bLie:[M`P(D{=}3\mid\mathcal H)`,G],bPos:[M`P(\mathcal H\mid D{=}3)`,C],
  bh0:M`H=1`,bh1:M`H=2`,bh2:M`H=3`,
  bd2:[M`D=2`,G],bd3:[M`D=3`,G],
  b3:[M`\tfrac13`,V],b2:[M`\tfrac12`,G],b1:['1',G],b0:['0',G],bn:[M`\tfrac12`,Y],
  bp3:[M`\tfrac13`,C],bp23:[M`\tfrac23`,C],bp0:['0',C],
  bnorm:[M`P(D{=}3)`,Y],bsum:M`\sum_{\mathcal H}`,b6:M`\tfrac16`,b13:M`\tfrac13`,
  bChoice:[M`\tfrac12`,Y],bChoice0:['0',W],bChoice1:['1',Y],
 })
}
function start(t){
 const p=E(t,7.95,10.15)
 scope(1-E(t,6.98,9.11),()=>{
   const left={align:'left'}
   letters('David MacKay',811,219,60,C,t,.38,2.48,1,left)
   letters('Lecture',811,319,56,W,t,1.84,3.02,1,left)
   mark('b7',1020,320,57,t,2.61,3.26)
   letters('Noisy Channel Coding Part II',811,461,77,G,t,2.39,4.77,1,left)
   letters('Capacity of a Noisy Channel',811,572,77,G,t,3.79,6.04,1,left)
 })
 scope(1-E(t,24.86,26.96),()=>{
   const x=416+37*p,y=424+66*p,k=1.04+.1*p
   signal(t,x,y,k,{
    keys:[[.12,1.09],[1.87,2.41],[1.16,1.92],[2.21,2.95]],
    strokes:[[.65,2.10],[2.07,3.39],[2.84,4.27],[1.79,2.91]],
    rates:[[2.91,4.12],[3.55,4.52],[4.40,5.29],[3.92,5.19]],
    lettersAt:[[4.82,5.54],[5.31,6.05]],
   })
   const q=E(t,9,10.32)
   letters('inference',1325,223,70,W,t,9.21,10.52)
   mark('ninf',1325,344,83,t,9.75,11.31)
   letters('information measures',1325,543,67,W,t,11.33,13.49)
   const atoms=row(t,1325,674,69,[['bH',13.57,15.65],['ni',15.93,18.16]],1.1)
   const h=win(t,16.19,19.01,.56)
   slant(atoms[1].x,737,atoms[1].w,t,16.23,17.89,Y,h)
   slant(1325,402,309,t,24.03,24.91,Y)
   const k2=E(t,19.61,20.28)
   if(k2>0)scope(win(t,19.6,24.05,.74),()=>{
    ink('M 947 245 Q 918 245 918 285 V 415 Q 918 453 887 453 Q 918 453 918 491 V 657 Q 918 697 947 697',V,4,ramp(t,19.65,21.94))
   })
 })
}
function game(t){
 const lift=E(t,86.5,94.43),small=E(t,98.27,104.74)
 const choose=E(t,41.76,43.27)*(1-E(t,67.30,68.95))+E(t,71.5,72.79)
 const opening=E(t,46.4,48.67)*(1-E(t,67.02,69.09))+E(t,73.49,75.12)
 const vac=ramp(t,48.75,50.86)*(1-E(t,66.82,67.69))+ramp(t,74.99,76.53)
 const switchK=win(t,56.47,67.31,1.04)+win(t,83.23,91.86,1.22)
 const s=1.29-.42*lift-.21*small
 const y=431-126*lift-98*small
 const x=i=>928+(i-1)*(502-120*lift-107*small)
 scope(1-E(t,132.37,135.91),()=>{
  for(let i=0;i<3;i++){
   const j=i===0?choose:i===1?switchK:0
   door(i+1,x(i),y,s,{p:ramp(t,25.48+.71*i,26.90+.71*i),chosen:i?0:choose,focus:j,colour:i===1?G:C,open:i===2?opening:0,empty:i===2?vac:0})
  }
  scope(1-E(t,36.44,38.55),()=>{
   letters('prize',928,105,66,Y,t,32.12,33.38)
   for(let i=0;i<3;i++){
    const xx=x(i),off=(i-1)
    fly([[928+60*off,152],[928+320*off,150],[xx,141],[xx,218]],E(t,33.37+.17*i,35.78+.17*i),Y,4,17)
   }
  })
  const w=win(t,53.51,68.06,.79)+win(t,76.31,87.77,.62)
  scope(w,()=>{
   const again=t>=72
   letters('stick',x(0),731,66,C,t,again?76.39:54.16,again?77.38:55.18)
   letters('switch',x(1),731,66,G,t,again?77.24:54.94,again?78.11:55.99)
   if(again)letters('no difference',x(2),731,63,W,t,78.06,79.64)
   const arrow=[[x(0)+164,292],[x(0)+195,126],[x(1)-24,118],[x(1)-16,211]]
   fly(arrow,E(t,again?83.54:56.91,again?84.98:58.51),G,5,22,switchK)
   slant(x(1),785,182,t,again?84.15:64.7,again?85.56:66.13,G)
  })
  // The other CLOSED door. Draw the arc between labels, not to the open third doorway.
  scope(win(t,59.69,66.37,.92),()=>{
    hand('other',x(1)+137,158,.72,t,59.82,61.16,G)
    letters('closed door',x(1)+369,163,46,G,t,60.93,62.56)
  })
 })
}
function identity(t){
 const makeFrac=E(t,106.84,109.28),part=E(t,134.35,139.62),change=E(t,133.62,138.89)
 const slides=E(t,157.67,163.82),rise=E(t,133.01,138.4)
 const cy=604-135*rise-339*slides
 const size=70+12*rise-23*slides
 const right=960+(315+39*rise-91*slides)*makeFrac
 const left=960-(333+44*rise-104*slides)
 const top=cy-59*makeFrac-13*rise+19*slides
 const w0=geom.bJ.w*size,wp=geom.bpri.w*size,wl=geom.bli.w*size
 const total=mix(w0,wp+wl+.19*size,part)+.24*size
 const jointY=top-194*part
 const phase=win(t,118.88,128.44,.71)
 scope(1-E(t,198.4,202.81),()=>{
  if(t<155.5)scope(1-E(t,147.7,151.1),()=>{
   mark('bJ',right,jointY,size*(1-.16*part),t,103.42,106.57)
   slant(right,jointY+.7*size,w0,t,121.26,123.52,W,phase,4)
   const q=[[right,jointY+41],[right,jointY+57],[right,top-145],[right,top-125]]
   fly(q,E(t,137.1,139.17),W,3.5,14)
  })
  along(right-total*.5,cy,right+total*.5,cy,E(t,107.2,108.53),W,4)
  mark('bda',right,cy+size*.91,size,t,107.77,109.07)
  mark('beq',mix(left,right,.392),cy,size,t,108.40,109.32)
  mark('bpos',left,cy,size,t,108.76,111.16)
  slant(right,cy+size*1.62,geom.bda.w*size,t,123.66,124.91,Y,phase)
  slant(left,cy+size*.70,geom.bpos.w*size,t,125.48,127.94,C,phase)
  scope(1-E(t,132.25,134.89),()=>letters('Bayes’ theorem',960,399,53,W,t,127.98,130.03))
  const positions=layout(right,top,size,[['bli',143.05,146.38],['bpri',139.37,141.73]],.19)
  paint(t,positions)
  const ty=top-size*1.04
  scope(1-E(t,157.16,160.20),()=>{
   letters('prior',positions[1].x,ty,53,V,t,140.04,141.3)
   letters('likelihood',positions[0].x,ty,53,G,t,144.31,146.72)
   letters('posterior',left,cy-size*1.94,53,C,t,152.45,154.29)
   slant(left,cy+.81*size,geom.bpos.w*size,t,150.64,153.10,C,win(t,150.67,157.93,.74))
   slant(right,cy+1.64*size,geom.bda.w*size,t,147.63,150.06,Y,win(t,147.63,153.31,.82))
  })
  slant(right,cy+1.59*size,geom.bda.w*size,t,158.02,160.2,Y,win(t,158,166.61,.83))
 })
}
function board(t){
 const moveUp=E(t,200.34,203.82),go=E(t,262.14,267.21)
 const y=504-63*moveUp
 const x=i=>960+459*moveUp+(i-1)*(498-201*moveUp)
 const choice0=win(t,219.91,244.23,1),choice1=win(t,243.76,254.52,.74),choice2=win(t,254.12,263.55,.87)
 const focus=[choice0,choice1,choice2]
 scope(1-go,()=>{
  for(let i=0;i<3;i++){
   let a=167.97+1.01*i
   door(i+1,x(i),y,1.02-.37*moveUp,{p:ramp(t,a,a+.95),number:ramp(t,172.15+i*.74,172.74+i*.74),chosen:i?0:E(t,175.26,176.91),focus:focus[i],colour:Y})
   const start=[220.45,244.25,254.5][i]
   scope(focus[i],()=>{
    mark('bh'+i,x(i),207,54,t,start,start+1.19)
    slant(x(i),254,133,t,start+.94,start+1.49,Y)
   })
   if(i>0){
    const p=E(t,220.4,223.60)
    const cx=x(i),yy=y+239-39*moveUp
    mark('bd'+(i+1),cx,yy,68-12*moveUp,t,i===1?185.89:188.09,i===1?187.75:189.81)
    for(let j=0;j<3;j++){
     const a=focus[j],start=[229.12+(i-1)*.38,246.23,256.72][j]
     scope(a,()=>{
       mark(j===0?'bChoice':j===i?'bChoice0':'bChoice1',cx,yy+111,86,t,start,start+1.61)
       if(j===i&&j)ink('M '+(cx-66)+' '+(yy+31)+' l 129 -62',R,4.5,E(t,start+.19,start+1.25))
     })
    }
   }
  }
 })
}
function draw(t){
 if(t<28)start(t)
 if(t>25&&t<139)game(t)
 if(t>103&&t<204)identity(t)
 if(t>167&&t<268)board(t)
 if(t>193&&t<366)table(t)
 if(t>310&&t<367)result(t)
}
module.exports={init,draw}

// The letters H, D are those written at 186–200, rather than newly invented events.
// Keep the three rows fixed while the lecturer compares the possible host choices.
function table(t){
 const pack=E(t,263.91,278.78),pull=E(t,281.37,292.78)
 const center=E(t,265.14,269.79)*(1-E(t,277.1,284.69))*397
 const h=199-105*pack,xx=[207+center,484+79*pull+center,804+163*pull+center,1466]
 const textY=h-74+11*pack,cell=i=>h+134+161*i-34*pack*i
 const size=60-6*pack
 const focus=[win(t,219.88,244.26,1.12),win(t,243.70,254.76,1.01),win(t,254.06,264.79,1)]
 const values=['b2','b1','b0'],enter=[242.02,250.63,261.45]
 const hot=[win(t,267.94,272.92,.92),win(t,273.24,280.75,1.08),win(t,345.16,350.26,1.13)]
 const hide=1-E(t,356.37,361.90)
 const ret=E(t,343.15,346.77)
 const yk=E(t,312.30,315.58)
 const colx3=1468
 scope(hide,()=>{
  for(let i=0;i<4;i++){
   const a=[202.86,206.40,211.77,300.97][i]
   const name=['hypothesis','prior','likelihood','posterior'][i]
   const tag=['bHyp','bPre','bLie','bPos'][i],col=[W,V,G,C][i]
   const delta=E(t,310.4,316.23)*(1-E(t,342.11,345.76))
   // Names are exactly those of the headings MacKay points out, attached to their formulae.
   letters(name,xx[i],textY,45-7*pack,col,t,a-.48,a+.75)
   mark(tag,xx[i],h+10,size,t,a+.2,a+1.62)
   if(i)slant(xx[i],h+57,geom[tag].w*size+31,t,[0,268.37,273.49,345.67][i],[0,269.55,274.69,346.64][i],col,hot[i-1])
  }
  const right=center+968+125*pull+648*E(t,283.38,293.32)
  along(91+center,h+69,right,h+69,E(t,203.04,206.56),'#8594AE',2.4)
  along(91+center,cell(2)+73,right,cell(2)+73,E(t,204.64,207.32),'#8594AE',2.4)
  for(let i=0;i<3;i++){
   const cycle=focus[i],y=cell(i),prior=68+9*hot[0],like=73+9*hot[1]
   const lift=E(t,200.17+i,202.87+i*1.51)
   const drop=E(lift,i===0?0:i===1?.18:.42,1)
   const x0=960+(i-1)*498
   const a=[194.51,196.06,197.82][i]
   mark('bh'+i,mix(x0,xx[0],lift),mix(278,y,drop),65-9*pack,t,a,a+1.51)
   slant(xx[0],y+50,169,t,[220.15,244.15,254.44][i],[222.03,245.21,255.84][i],Y,cycle)
   mark('b3',xx[1],y,prior,t,207.26+.59*i,208.12+.59*i)
   mark(values[i],xx[2],y,like,t,enter[i],enter[i]+.87)
   const inc=win(t,[238.9,249.94,258.82][i],[244.17,253.80,263.76][i],.73)
   if(inc>.01)along(xx[0]+106,y+48,xx[2]-44,y+48,inc,Y,3,inc,11)
   const solution=['bp3','bp23','bp0'][i]
   const reveal=[304.63,308.76,309.60][i]
   const magnify=hot[2]*[pulse(t,348.81,1.53),pulse(t,349.67,1.64),0][i]
   const movePrior=E(t,[285.72,288.89,290][i],[287.68,289.82,291.16][i])
   const moveLike=E(t,[287.53,289.71,290][i],[288.85,290.68,291.16][i])
   if(i<2){
    const left=1246-21*E(t,297,302)
    const den=[302.98,307.12][i],multiply=[287.6,289.75][i]
    const numY=y
    scope(1-E(t,309.94,312.24),()=>{
     mark('b3',mix(xx[1],left,movePrior),numY+61*Math.sin(Math.PI*movePrior),67-25*Math.sin(Math.PI*movePrior),t,multiply-1.83,multiply-1.18)
     mark('btimes',left+72,numY,52,t,multiply+.04,multiply+.51)
     mark(values[i],mix(xx[2],left+145,moveLike),numY+45*Math.sin(Math.PI*moveLike),68,t,multiply+.03,multiply+.66)
     mark('bslash',left+224,numY,56,t,den-.13,den+.41)
     mark('bn',left+285,numY,70,t,den+.31,den+1.08)
     mark('beq',left+357,numY,49,t,den+1.12,den+1.59)
    })
   }
   mark(solution,1659-191*yk,y,73+18*magnify,t,reveal,reveal+.76)
  }
 })
 normalise(t,cell(2)+80)
}
function normalise(t,low){
 const shift=E(t,314.2,320.18),ret=E(t,342.89,346.71),P=shift*(1-ret)
 const y=657,sy=799
 const key=layout(956,y,53,['bnorm','beq','bsum','bLie','bPre'],.23)
 const cols=layout(key[1].x-19,sy,66,[['beq',288.63,289.37],['b3',289.18,290.41],
   ['btimes',290.14,290.64],['b2',290.59,291.31],['bplus',291.75,292.21],['b3',292.14,292.82],
   ['btimes',292.43,293.04],['b1',292.97,293.56],['beq',293.37,293.82],
   ['b6',293.80,294.42],['bplus',294.17,294.82],['b13',294.68,295.54],
   ['beq',295.35,295.98],['bn',295.92,296.83]],.124,0)
 const stages=[285.85,286.48,287.31,287.97,288.92]
 const exit=1-E(t,345.03,348.12)
 scope(exit,()=>{
  scope(1-E(t,311.5,314.34),()=>{
   for(let i=2;i<key.length;i++)paint(t,[{...key[i],a:stages[i]-1.31,b:stages[i]+.75}])
   paint(t,cols.slice(0,-1))
   slant(cols.at(-1).x,850,72,t,296.26,297.55,Y,win(t,296.56,303.6,.57))
  })
  const mini=layout(1537,687,69,['bnorm','beq','bn'],.24)
  const from=[{...key[0],a:284.92,b:286.54},{...key[1],a:286.06,b:286.79},cols.at(-1)]
  paint(t,from.map((v,i)=>move(v,mini[i],shift)))
 })
}
function result(t){
 const show=E(t,318.5,322.43)
 const explain=E(t,343.95,348.63)
 const switch1=E(t,350.41,352.47)
 const end=1-E(t,359.36,365.44)
 const x=i=>334+351*i+265*explain
 scope(show*end,()=>{
  for(let i=0;i<3;i++){
   door(i+1,x(i),703,.75,{chosen:i?0:E(t,323.91,325.99),
    focus:i===1?switch1:0,colour:G,open:i===2?E(t,335.08,337.57):0,empty:i===2?ramp(t,337.24,338.59):0})
   if(i>0)mark('bChoice',x(i)+135,690,71,t,332.30+(i-1)*.37,333.07+(i-1)*.37,1-E(t,334.13,335.43))
  }
  const q=[[x(0)+111,627],[x(0)+171,574],[x(1)-92,575],[x(1)-48,610]]
  fly(q,switch1,G,5,19)
  scope(1-E(t,355.72,358.69),()=>{
   slant(1468,cellpos(0)+64,85,t,349.06,349.78,C,win(t,349.06,351.02,.41))
   slant(1468,cellpos(1)+64,85,t,349.88,350.56,C,win(t,349.75,357.6,.61))
  })
 })
}
function cellpos(i){return 228+127*i}
