'use strict'
const {c,ready,E,win,scope,local,mix,wr,put,label,say,line,ray,ink,ring,disk,box,stroke,hand,swipe,smile,rgb,W,K,A,Y,T,B,N,L,R,G}=require('./b-pen.cjs')
const prior=require('./a-tail.cjs')
const pi=Math.PI
async function init(){
 await prior.init()
 await ready({zero:'0',one:'1',f:['f',Y],U:['1',A],same:['1-f',G],q:'?',ans13:['10^{-13}',A],ans5:['10^{-5}',A],ans3:['10^{-3}',A],ans10:['10^{-10}',A],n20:['20',L],n3:['3',Y]})
}
function contour(x,y,w,h,r,col,d=4){c.beginPath();c.roundRect(x,y,w,h,r);stroke(col,d)}
function poly(col,...points){
 c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p)
 c.closePath();c.fillStyle=col;c.fill()
}
function bolt(x,y,r=11){disk(x,y,r,'#6888AD');line(x-r*.6,y+r*.4,x+r*.6,y-r*.4,N,r*.4)}
// Platter, pivot, voice coil and head. No invented trials. Motion stops on a track.
function drive(x,y,s,t){
 local(x,y,s,()=>{
  box(-330,-234,660,486,N,1,44)
  contour(-330,-234,660,486,44,'#456A95',5)
  box(-329,-252,658,481,'#203C61',1,44)
  contour(-329,-252,658,481,44,'#8FACCA',5)
  for(const a of [-295,296])for(const b of [-217,195])bolt(a,b,10)
  const pos=-81
  local(pos,-10,1,()=>{
   disk(0,0,224,'#070F22');disk(0,0,211,B)
   disk(0,0,205,'#204A7B');ring(0,0,207,A,6)
   c.rotate(3*pi*E(t,986.59,992.21)+1.3*pi*E(t,994.58,997.8))
   for(let i=0;i<19;i++)ring(0,0,79+6.6*i,i%4?'#368CC4':A,i%4?3.1:4.2)
   for(let i=0;i<15;i++){
    const a=i*2*pi/15
    line(76*Math.cos(a),76*Math.sin(a),200*Math.cos(a),200*Math.sin(a),N,4)
   }
   disk(0,0,62,'#779DD1');disk(0,0,44,N);disk(0,0,29,'#ACCDEF')
   for(let i=0;i<6;i++){const r=i*pi/3;disk(53*Math.cos(r),53*Math.sin(r),5,N)}
  })
  box(169,-180,117,110,'#122037',1,9)
  for(let i=0;i<7;i++){line(185+14*i,-180,185+14*i,-202,Y,6);line(185+14*i,-68,185+14*i,-51,Y,6)}
  ink('M263 -55 L263 29 C274 135 179 127 147 129',Y,9)
  local(197,100,1,()=>{
   c.rotate(.18+.64*E(t,987.21,990.39)-.45*E(t,994.83,996.21)+.20*E(t,1004.92,1006.76))
   poly('#D5E7FF',[-205,-3],[-20,-35],[37,-35],[37,32],[-19,31],[-205,7])
   poly(N,[-167,1],[-55,-20],[-46,19])
   disk(0,0,42,N);disk(0,0,30,'#B6D7EA');disk(0,0,13,N)
   box(-215,-9,32,20,Y,1,3)
  })
 })
}
function stick(x,y,s){
 local(x,y,s,()=>{
  box(135,-95,187,191,'#BFD8F0',1,6)
  box(260,-65,32,40,N);box(260,25,32,40,N)
  for(let i=0;i<4;i++)box(312,-81+i*45,16,24,Y)
  box(-313,-130,515,267,'#10435C',1,45)
  contour(-313,-130,515,267,45,A,7)
  disk(-256,0,32,K);ring(-256,0,32,T,4)
  for(let i=0;i<4;i++)ink('M68 '+(-59+i*39)+' h47 l26 '+(i-1.5)*12+' H201',Y,5)
  for(let i=0;i<12;i++)for(let j of [-1,1])line(-172+i*20,70*j,-172+i*20,93*j,T,10)
  box(-194,-76,266,152,N,1,11);contour(-194,-76,266,152,11,B)
  for(let i=0;i<6;i++)for(let j=0;j<3;j++)box(-163+i*35,-48+j*36,27,25,i%2?A:T)
 })
}
function channel(t,x,y,s=1){
 const mark=(k,u,v,size,a,b)=>wr(k,x+u*s,y+v*s,size*s,t,a,b)
  for(let j=0;j<2;j++){
   let y1=j?106:-106,id=j?'one':'zero'
   mark(id,-180,y1,70,1031.75,1032.37)
   mark(id,180,y1,70,1032.07,1032.69)
   local(x,y,s,()=>{
   ray(-134,y1,134,y1,E(t,1032.18,1032.99),G,4.6)
   ray(-135,y1+(j?-16:16),135,-y1+(j?16:-16),E(t,1032.48,1033.61),Y,4.6)
   })
   mark('same',0,y1*1.5,49,1032.81,1034.44)
  }
  mark('f',98,0,59,1034.04,1035.14)
}
function prompt(t,x,y,s){
 local(x,y,s,()=>{
  say('How small',-274,0,65,W,t,1039.27,1042.92)
  say('does',-53,0,65,W,t,1042.97,1044.77)

  say('need to be?',260,0,65,W,t,1045.97,1049.16)
 })
 wr('f',x+65*s,y,79*s,t,1044.83,1045.87)
}
const answers=[13,5,3,10]
const pens=[[1075.58,1077.58],[1083.56,1085.58],[1136.38,1138.16],[1149.95,1151.54]]
function guesses(t,slide,shrink){
 for(let [i,q] of answers.entries()){
  const y=mix(150+184*i,[136,333,610,785][i],slide)
  const a=(i===1||i===3?1-.30*E(t,1154.93,1156.47):1)
  wr('ans'+q,mix(1426,338,slide),y,99-7*slide,t,...pens[i],a)
 }
}
function wave(x,y,p){
 if(p<=0)return
 local(x,y,1,()=>{
  ink('M 0 2 Q 15 -9 28 0 T56 0 T84 0 T112 0 T140 0 T168 0 T196 0 L 229 0 M 209 -13 L 235 0 L209 13',W,4.6,p)
 })
}
function draw(t){
 const unfold=E(t,986.47,989.28),small=E(t,1007.52,1011.63)
 if(small<1)scope(1-small,()=>prior.tail(985,1-unfold,960+363*unfold,536-120*unfold,1-.17*unfold))
 const shrink=E(t,1067.35,1073.46)
 const slide=E(t,1151.2,1155.89)
 const swap=E(t,1114.71,1117.85)
 const xx=mix(462,515,shrink),yy=mix(434,367,shrink)
 scope(E(unfold,.79,1)*(1-E(slide,0,.34)),()=>{
  if(swap<1)scope(1-E(swap,.03,.56),()=>drive(xx,yy,.98-.15*shrink-.16*swap,t))
  if(swap>0)scope(E(swap,.26,.96),()=>stick(xx,yy,.64+.42*swap))
  const qu=1-E(t,1066.96,1070.44)
  const ctr=mix(1284,519,E(shrink,.42,1))
  if(1-small>0){
   const on=win(t,993.65,1006.98,.54)
   if(on)scope(on,()=>{
    const sad=E(t,1001.37,1002.05),col=rgb(G,R,sad)
    local(1306,640,1.12,()=>{
     ring(0,0,50,col,5,1,E(t,993.68,994.35))
     ink('M-14 -16 L-15 -10 M14 -16 L15 -10',col,7,E(t,994,994.45))
     let a=mix(8,24,sad),b=mix(32,1,sad)
     ink('M-23 '+a+' C-13 '+b+' 12 '+b+' 22 '+a,col,5.7,E(t,994.33,994.86))
    })
   })
  }
  // Second question. The drive, value of f and written question stay through discussion.
  say('saleable',ctr,mix(122,97,shrink),65,Y,t,1016.11,1019.99,1-E(t,1092.43,1094.29))
  const cap=mix(255,648,E(shrink,0,.62))
  wr('U',ctr-269+19*swap,cap,67,t,1020.36,1021.32)
  say('Gigabyte',ctr-116+19*swap,cap,62,A,t,1021.37,1026.23)
  say('disk drive',ctr+164,cap,62,W,t,1026.34,1030.19,1-E(swap,0,.38))
  say('USB stick',ctr+194,cap,62,W,t,1116.2,1118.16)
  if(qu)scope(1-E(t,1066.67,1067.93),()=>channel(t,1288,505,.86))
  prompt(t,mix(1133,508,shrink),mix(776,796,shrink),1-.18*shrink)
  const want=win(t,1093.85,1099.77,.55)
  if(want)scope(want,()=>{
   wr('n20',467,93,71,t,1094.01,1094.94)
   say('GB',576,93,65,L,t,1094.85,1095.39)
  })
  const note=win(t,1100.92,1115.43,.58)
  if(note)scope(note,()=>{
   ink('M298 75 L351 106 M299 105 L351 76 M325 58 L324 122',Y,5,E(t,1101.03,1101.92))
   wr('n3',397,92,68,t,1105.88,1106.28)
   say('years ago',573,92,62,Y,t,1106.04,1107.24)
   ink('M169 627 l31 19 M169 647 l31 -19 M185 617 l-2 41',Y,4.6,E(t,1100.81,1101.36))
  })
 })
 guesses(t,slide,shrink)
 if(t>1151.64){
  wave(mix(1613,525,slide),mix(518,610,slide),E(t,1151.64,1155.86))
  wave(525,136,E(t,1158.67,1160.63))
 }
}
module.exports={init,draw,stick,channel}
