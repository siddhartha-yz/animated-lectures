// 767.9–987.6, source pages 23–26. Reveal integers on the lecturer's
// continuous-looking strip before showing proposals or a single iteration.
const S=require('./ink.cjs'),A=require('./a-gibbs.cjs')
const {walk}=require('./b-observed.cjs')
const {W,K,G,C,Y,V,R,B,O,c,E,mix,clamp,scope,slip,letters,slant,mark,line,along,ink,disk,ring,stroke,hand,win,rgb,row,layout,paint,curve,tip,local}=S
const data={
 ...A.data,bP:['P^*(x)',R], b1:['1',Y], b0:['0',Y], bIn:'\\in', bX:['x',C], bQ:['Q',G],
 bLeft:'\\{',bRight:'\\}',b3:'3', b10:'10',b20:'20',
 bOpen:['(',G],bClose:[')',G],bNew:["x'",Y],bSemi:[';',G],bHalf:'\\tfrac{1}{2}',
 bL:['L',O],bEps:['\\epsilon',Y],b14:'14',
 bP2:["P^*(x')",R],bQ1:["Q(x;x')",G],bQ2:["Q(x';x)",G],
 bWall:['0',R],bOk:['1',G],bX0:['x=10',C]
}
const left={align:'left'}
function wheel(x,y,r,col,t,a,b){
 if(r<=.01)return
 const p=E(t,a,b)
 for(let j=0;j<4;j++){
   const dx=r*Math.cos(j*Math.PI/4),dy=r*Math.sin(j*Math.PI/4)
   along(x-dx,y-dy,x+dx,y+dy,p,col,3.3)
 }
}
function introduce(t){
 if(t<=768.4)return A.bridge(t)
 scope(1-E(t,807.33,813.31),()=>{
  const keep=E(t,770.07,775.76),lift=E(t,781.61,786.90)
  const x=454+155*keep-49*lift,y=439+34*keep-18*lift
  scope(1-E(t,793.29,801.08),()=>{
    slip(x,y,1-.08*keep,()=>{
      letters('Gibbs sampling',454,76,55,C)
      A.walk(767.9)
    },454,439)
    const textX=1094+268*keep
    letters('Random walk behaviour',textX,236+183*keep,48+29*keep,R,1,0,1,1-lift)
    slant(textX,279+187*keep,494+271*keep,t,768.83,770.69,R,win(t,768.81,777.80))
  })
  scope(1-E(t,768.53,770.62),()=>{
    for(let i=0;i<3;i++){
      const y=236+i*203
      if(i)letters(['','Sensitivity to step size','When to stop'][i],1094,y,48,R)
      along(1377,y,1453,y,1,Y,3.6,1,14)
      letters(['Efficient methods','Slice sampling','Exact sampling'][i],1657,y,49,G)
    }
    mark('gInf',1657,748,91)
  })
  // A glimpse of the exact same twenty stars just before the lights go on.
  const center=1352-322*E(t,794,801.4)
  for(let d of [-1,1])along(center+344*d,91,center+344*d,765,E(t,785.3,787.21),W,3.92)
  for(let j=0;j<20;j++){
    const x=center+30*(walk[j+1]-10),y=142+30*j
    wheel(x,y,10.8,C,t,787.42+.158*j,787.78+.158*j)
  }
  letters('20 iterations',center,807,56,Y,t,790.68,792.09)
 })
}
function brace(x,y,h,t,a,b,col){
 const path='M '+(x+17)+' '+(y-h)+' q -19 2 -19 29 v '+(h-60)+' q 1 29 -20 31 q 20 3 20 31 v '+(h-60)+' q 0 27 19 29'
 ink(path,col,4.52,E(t,a,b))
}
function target(t){
 const u=E(t,837.94,841.12)
 scope(1-E(t,936.01,941.72),()=>slip(960-137*u,434-260*u,1.05-.2*u,()=>{
    mark('bP',317,193,87,t,810.11,813.02)
    mark('eq',520,193,84,t,813.36,813.79)
    brace(652,193,92,t,813.86,814.61,W)
    mark('b1',739,141,72,t,814.68,815.06)
    mark('b0',739,234,72,t,815.20,816.04)
    row(t,1214,51,59,[['bX',818.24,818.88],['bIn',818.98,819.72],['bLeft',819.82,820.31]],.19,0)
    letters('integers',1363,51,59,W,t,820.41,823.69,1,left)
    mark('bRight',1594,51,61,t,823.73,824.36)
    row(t,919,141,70,[
      ['bX',825.24,825.92],['bIn',826.06,826.67],['bLeft',826.82,827.48],
      ['zero',827.9,828.19],['comma',828.21,828.38,1,.06],
      ['one',828.4,828.77],['comma',828.8,829,1,.04],
      ['two',829.04,829.45],['comma',829.45,829.56,1,.04],
      ['b3',829.59,829.98],['comma',830.01,830.12,1,.04],
      ['dots',830.16,830.95],['b20',831.03,831.91],['bRight',831.94,832.62]
    ],.122,0)
    hand('otherwise',1090,234,.88,t,835.50,838.84,W)
 },960,190))
}
function signedScale(t){
 const u=E(t,937.26,944.11)
 const left=358-126*u,span=872+568*u,y=501-155*u
 return {u,x0:left,dx:span/20,span,y,floor:y+29,fy:y-121,X:x=>left+span*x/20}
}
function ruler(t){
 const {u,x0,span,y,fy,X}=signedScale(t)
 const b=E(t,839.74,840.82)
 along(x0-132,y,x0+span+145,y,b,W,3.63,1,17)
 along(x0,y+39,x0,fy-57,E(t,841.01,841.74),W,3.6,1-E(t,938.81,942.6),16)
 along(x0+5,fy,x0+span,fy,E(t,841.86,842.68),R,6.2)
 along(x0+span,fy,x0+span,y,E(t,842.68,843.24),R,5.6)
 along(x0+5,fy,x0+5,y,E(t,843.56,844.31),R,5.6)
 mark('zero',x0+28-28*u,y+60,49,t,845.02,845.69)
 mark('b20',x0+span,y+60,49,t,846.12,846.92)
 for(let j=0;j<=20;j++){
   const q=E(t,848.36+.12*j,848.95+.12*j)
   const x=X(j)
   disk(x+(j===0?5:0),fy,7*q,R)
   along(x,y,x,y+9,q,W,2.3)
 }
 const col=O,x=X(10)
 const dim=1-E(t,936.42,941.71)
 scope(dim,()=>{
  along(x-122,fy-54,x0+24,fy-54,E(t,888.22,889.86),col,4,1,15)
  row(t,x,fy-54,61,[['bL',889.89,890.65],['eq',890.73,891.22],['b20',891.41,892.35]],.17)
  along(x+122,fy-54,x0+span-10,fy-54,E(t,892.48,893.47),col,4,1,15)
 })
 const move=win(t,920.88,934.67,1.69)
 if(move>0)scope(move,()=>{
  const s=E(t,930.23,931.83),dx=span*(.25+.10*s)
  for(let d of [-1,1]){
    along(x+d*107,fy+59,x+d*dx,fy+59,E(t,921.08,925.4),C,3.4,1,15)
    along(x+d*dx,fy+34,x+d*dx,fy+84,E(t,d<0?921.54:924.70,d<0?922.59:925.47),C,3.3)
  }
  row(t,x,fy+59,48,[['approx',927.82,928.57],['b10',929.93,930.34,1-s]])
  mark('b14',x+29,fy+59,48,t,930.58,931.95,s)
 })
}
// Orthographic, finite thickness coin. It is flipped to reveal its other
// face and then both faces are drawn alongside the two proposal branches.
function coin(x,y,r,angle,scale=1,side=null){
 if(scale<=.003)return
 const cs=Math.cos(angle),sn=Math.sin(angle),th=r*.09
 local(x,y,scale,()=>{
   const ry=Math.max(.35,Math.abs(cs)*r),dy=-th*Math.abs(sn)
   const heads=side===null?cs>0:side==='H'
   const tone=heads?Y:C,dim=heads?'#A36B10':'#227293'
   c.beginPath()
   c.ellipse(0,-dy,r,ry,0,0,2*Math.PI)
   c.fillStyle=dim;c.fill()
   c.fillRect(-r,dy,2*r,-2*dy)
   c.save()
   c.translate(0,dy);c.scale(1,ry/r)
   disk(0,0,r,tone)
   ring(0,0,r*.835,K,Math.max(2.35,r*.037))
   S.label(heads?'H':'T',0,-.10*r,r*1.12,K,1,{weight:600})
   c.restore()
 })
}
function toss(t){
 if(t<857.6||t>888)return
 const split=E(t,871.42,874.5)
 const u=clamp((t-859.61)/1.55)
 const v=clamp((t-871.42)/1.58)
 const p=1-E(t,884.91,887.7)
 const x=1535-111*split,y=482+175*split
 const scale=E(t,857.91,859.43)*p
 const tilt=win(t,862.04,871.83,1.15)*.32
 coin(x,y-4*201*u*(1-u)-4*117*v*(1-v),100-58*split,4*Math.PI*u+4*Math.PI*v+tilt,scale)
 coin(1424,775,42,Math.PI,split*scale,'T')
 letters('heads',1583,657,56,Y,t,875.50,876.86,p)
 letters('tails',1583,775,56,C,t,880.34,881.47,p)
}
function proposal(t){
 const shift=E(t,938.8,944.90)
 scope(1-E(t,951.89,955.46),()=>slip(709+251*shift,719-46*shift,1-.098*shift,()=>{
   const terms=row(t,209,719,76,[
     ['bQ',858.03,859.29],['bOpen',861.70,862.07],['bNew',864.78,865.77],
     ['bSemi',864.47,864.80],['bX',863.12,863.91],['bClose',864.03,864.43],
     ['eq',869.46,870.01,1,.26]
   ],.081,0)
   const from=terms[4].x,to=terms[2].x
   const arc=[[from,678],[from-3,614],[to+9,612],[to,659]],p=E(t,865.92,867.61)
   curve(arc,G,4.2,1,p)
   if(p>.01)tip(arc,G,Math.min(15,60*p),1,p)
   brace(671,719,117,t,870.05,871.27,W)
   const coords=[656,789]
   const pair=coords.map((y,i)=>{
     const start=i?879.37:875.20
     mark('bHalf',759,y,69,t,871.17+1.14*i,872.36+1.12*i)
     const q=row(t,897,y,64,[
        ['bNew',start,start+.63],['eq',start+.73,start+1.08],
        ['bX',start+1.11,start+1.54],[i?'plus':'minus',start+1.60,start+2.13,1,.527],
        ['one',start+2.19,start+2.89]
     ],.156,0)
     const x=(q[3].l+q[4].r)*.5,t0=903.04+.81*i
     ring(x,y,58,Y,4.05,1,E(t,t0,t0+.77))
     return {x,y}
   })
   const {x,y}=pair[0]
   if(t>=905.89)scope(1-E(t,935.31,939.41),()=>{
     const q=[[1518,525],[1420,580],[x+155,607],[x+68,y-17]],p=E(t,905.9,906.91)
     curve(q,Y,4.3,1,p)
     if(p>.01)tip(q,Y,Math.min(16,70*p),1,p)
     row(t,1620,513,74,[['bEps',906.96,907.68],['eq',907.76,908.23],['one',908.29,908.91]],.15)
     letters('step size',1547,304,62,Y,t,909.61,912.81)
     along(1547,351,1540,465,E(t,912.94,914.37),Y,4.2,1,16)
   })
 },709,719))
}
function theatre(t){
 const {x0,span,dx,fy,X,y}=signedScale(t)
 const walls=E(t,943.51,946.16)
 for(let d of [-1,1]){
   const x=X(d<0?0:20)+d*dx*.5
   along(x,y-1,x,fy-83,walls,W,6)
   for(let j=0;j<7;j++){
     const z=fy-59+28*j
     along(x,z,x+d*19,z-15,E(t,944.71+.1*j,945.52+.1*j),W,2.9)
   }
 }
 scope(1-E(t,959.92,962.47),()=>{
   letters('20 metres',X(10),115,59,O,t,944.27,945.97)
   for(let j of [-1,1])along(X(10)+j*144,115,X(10)+j*span*.5,115,E(t,944.50,946.14),O,4,1,17)
 })
 const before=E(t,946.13,947.41)
 const right=E(t,973.84,975.99)
 const x=X(10+10*right)
 scope(before,()=>disk(x,y-60,34,K))
 mark('bX',x,y-60,77,t,946.13,947.42)
 disk(x,y,11*before,C)
 const u=clamp((t-948.14)/1.80)
 coin(1505,672-4*121*u*(1-u),75,4*Math.PI*u,win(t,946.82,951.23,.82))
 for(let d of [-1,1]){
   const st=d<0?951.47:950.16
   const p=win(t,st,959.81,1)
   along(X(10)+d*17,y+57,X(10)+d*dx,y+57,E(t,st,st+.94),d<0?Y:C,4.82,p,17)
   disk(X(10+d),y,8.92*p,d<0?Y:C,p)
 }
 const accept=win(t,958.93,962.85,.92)
 letters('accepted',X(10),599,67,G,t,958.91,960.04,accept)
 const product=win(t,962.11,973.93,1.13)
 if(product>0)scope(product,()=>{
   const px=X(11)
   const q=E(t,962.76,964.84)
   along(X(10)+15,y,px-13,y,q,Y,4.71,1,17)
   disk(px,y,10*q,Y)
   mark('bNew',px,y-60,68,t,963.77,964.86)
   const r=E(t,969.30,971.71)
   along(px-5,y+39,X(10)+3,y+39,r,G,4.52,1,16)
   for(let i=0;i<2;i++){
      const x=i?1190:546,a=i?967.34:964.57,col=i?G:R
      mark(i?'bQ1':'bP2',x,585,69,t,a,a+.91)
      along(x-155,653,x+155,653,E(t,a+.38,a+1.15),W,4.5)
      mark(i?'bQ2':'bP',x,720,69,t,a+.83,a+1.66)
      row(t,x+283,653,75,[['eq',a+1.36,a+1.86],['bOk',a+1.79,a+2.26]],.22)
   }
 })
 const q=win(t,976.51,982.79,1.01)
 scope(q,()=>{
   along(X(20)+12,y,X(21)+13,y,E(t,976.61,977.93),Y,5.0,1,17)
   mark('bNew',X(21)+30,y-60,66,t,977.25,978.21)
   const x=X(21)+7
   for(let d of [-1,1])along(x-24,y+24*d,x+24,y-24*d,E(t,d<0?978.79:979.23,d<0?979.22:979.64),R,6)
 })
 letters('acceptance probability',878,633,69,W,t,980.22,982.21)
 mark('bWall',1306,633,91,t,982.14,982.79)
}
function toy(t){
 if(t<814)introduce(t)
 if(t>808)scope(1-E(t,985.15,986.80),()=>{
   if(t<942)target(t)
   if(t>=839)ruler(t)
   if(t>=857.6&&t<889)toss(t)
   if(t>=858&&t<956)proposal(t)
   if(t>=943)theatre(t)
 })
}
module.exports={toy,data,wheel}
