// Projected pages 5–8. No synthetic ticket numbers or made-up names.
const {E,smooth,win,trace,ink,mark,line,row,say,hand,mix,load,c,book,key,scope,local,label,box,stroke,poly,disk,aqua,green,gold,red,copper,lav,W,K}=require('./a-pen.cjs')
const {bits}=require('./a-coin.cjs'),{file}=require('./a-review.cjs')
const {Path2D}=require('@napi-rs/canvas')
async function init(){
 const dict={
  ywin:['99.99\\%',gold],yt:['|T|',green],yapp:'\\approx',ycard:['2^{NH_2(f)}',lav],yplus:['+',aqua],
  yroot:['\\sqrt{N}',aqua],yMain:['NH_2(f)',lav],yname:['NH(X)',lav],yone:['1',gold],yzero:['0',aqua],
  yp:'P(x>',yr:')',ys:['\\sigma',aqua],ylt:['\\ll',W]
 }
 for(let i=-4;i<=4;i++)dict['yy'+i]=''+i
 for(const [i,n] of ['1','2','2.3','3'].entries()){
  dict['yq'+i]=[''+n+'\\sigma',i<2?copper:gold]
  dict['yv'+i]=[['16','2.3','1','0.13'][i]+'\\%',i<2?copper:gold]
 }
 await load(dict)
}
// Rotate actual slip about its horizontal axis. Omitted bits indicated by ellipses.
function ticket(x,y,s,rot,flip,index,col,caption,rev){
 const f=Math.cos(flip*Math.PI)
 local(x,y,s,()=>{
  c.scale(1,Math.max(.016,Math.abs(f)))
  c.translate(-960,-410)
  let code=f<0?lav:col
  let p=new Path2D('M557 341 H1363 V393 A17 17 0 0 0 1363 427 V479 H557 V427 A17 17 0 0 0 557 393 Z')
  c.fillStyle='#06101B';c.fill(p);c.strokeStyle=code;c.lineWidth=5;c.stroke(p)
  for(let i=0;i<6;i++){
   line(609,350+21*i,609,360+21*i,code,3.3)
   line(1311,350+21*i,1311,360+21*i,code,3.3)
  }
  if(f>0){
   const start=[11,3,16,4,8,3,20,5,4,22][index%10]
   for(let i=0;i<12;i++)mark(bits[index%10][start+i]==1?'yone':'yzero',656+49*i,410,64)
   for(let j=0;j<3;j++)disk(1238+j*16,428,5.5,aqua)
  }else{
   // The abbreviated reciprocal side is the name only; the length is outside.
   label('name',960,409,83,lav,rev)
  }
 },rot)
 if(caption>.001)scope(caption,()=>{
  line(x-400*s,y+114*s,x+400*s,y+114*s,lav,3.6)
  for(let i of [-1,1])line(x+i*400*s,y+92*s,x+i*400*s,y+134*s,lav,3.6)
  row(1,x-61,y+193*s,72*s,['yname'])
  label('bits',x+147*s,y+196*s,58*s,W)
 })
}
const pile=[
 [338,735,.307,.09],[588,711,.301,-.18],[489,689,.302,.03],
 [634,639,.36,.16],[275,617,.271,-.53],[441,594,.30,-.22],
 [599,555,.354,.23],[373,535,.32,.15],[608,498,.30,-.13],
 [304,454,.315,-.27],[493,425,.34,.22],[524,345,.33,-.18],
 [415,334,.339,-.39]
]
function bag(t,again){
 const v=again?E(t,269.52,271.1):E(t,192.25,194.35)
 const p=again?E(t,265.74,269.11):E(t,185.43,191.71)
 const u=again?E(t,272.82,274.95):0
 scope(again?1-E(t,276.41,278.45):E(t,176.16,179.12),()=>{
  ink('M318 92 C333 143 382 156 339 206 C294 233 215 251 165 314 C46 462 86 736 235 805 C315 840 677 846 738 802 C828 735 889 502 786 361 C731 281 639 235 608 210 C563 175 599 128 645 100',red,6,again?1:smooth(t,175.49,180.13))
  ink('M325 197 C387 209 541 182 611 194 M328 209 Q481 223 613 205',red,4,again?1:smooth(t,180.11,180.79))
  for(let i=0;i<pile.length;i++){
   const [x,y,s,r]=pile[i]
   let f=again?1:E(t,178.03+i*.595,179.89+i*.595)
   scope(f,()=>ticket(mix(479,x,f),mix(220,y,f),s*(.72+.28*f),r-.52*(1-f),0,i,i<8?aqua:green,0,0))
  }
 })
 const last=again?1:E(t,176.3,183.19)
 const move=again?1:1-last+p
 const X=again?1363:mix(485,1328,move)-368*(1-last)
 const Y=again?356:mix(288,385,move)-45*(1-last)-45*Math.sin(Math.PI*p)
 const s=again?.98:mix(.315,1,move)
 const rot=again?0:.135*(1-move)
 scope(again?(1-E(t,276.99,278.73))*E(t,265.91,267.1):1,()=>ticket(X,Y,s,rot,v-u,0,green,(again?1:1-E(t,202.63,207.36))*smooth(t,again?270.63:194.07,again?271.35:195.28)*(1-E(t,272,272.93)),1))
 if(!again){
  row(t,1341,135,73,[['ywin',181.5,183.29]])
  say('chance of winning',1345,224,52,W,t,183.31,185.48)
  const zoom=1+.12*win(t,216.7,224.88,2.05)
  const s=86*zoom
  const a=row(t,1308,730,s,[['yt',195.81,197.14],['yapp',197.3,197.95],['ycard',198,200.33]],.2)
  const xx=a[2].x
  mark('yplus',xx+s*1.81,730-.91*s,s*.56,t,223.09,224.44)
 }else{
  say('compression',1351,691,67,W,t,272,273.36)
  say('uncompression',1351,786,67,W,t,273.4,275.07)
 }
}
const dist=u=>Math.exp(-u*u*.5)
function gaussian(t){
 const move=E(t,239.85,244.44),q=win(t,232.07,244.71,1.15)
 const x=960-364*move,y=659,sx=121
 const point=u=>[x+u*sx,y-438*dist(u)]
 scope(1-E(t,263.44,265.04),()=>{
 const a=E(t,229.88,233.73)
 line(x-485,y,x-485+970*a,y,W,3,a)
 let cutoff=1+E(t,250.4,253.18)+.3*E(t,253.87,256.68)+.7*E(t,257.11,261.07)
 const h=E(t,247.31,248.71)
 function area(lo,hi,col,alpha){
  if(alpha<.001||lo>=hi)return
  c.beginPath();c.moveTo(x+lo*sx,y)
  for(let i=0;i<121;i++)c.lineTo(...point(lo+(hi-lo)*i/120))
  c.lineTo(x+hi*sx,y);c.closePath()
  scope(alpha,()=>{c.fillStyle=col;c.fill()})
 }
 area(cutoff,2,copper,.93*h)
 area(Math.max(2,cutoff),4,gold,.97*h)
 poly(i=>point(-4+i*8),216,aqua,5,1,smooth(t,230.24,235.16))
 for(let i=-4;i<=4;i++){
  const a=E(t,244.71+.14*i,245.32+.14*i)
  line(x+i*sx,y,x+i*sx,y+16,W,3,a)
  mark('yy'+i,x+i*sx,y+53,44,t,244.71+.14*i,245.32+.14*i)
 }
 if(q>.001){
  const u=E(t,233,235.1)
  for(let j of [-1,1])trace(x+j*8,y+69,x+j*121,y+69,aqua,u,3.5,14,q)
  row(t,x,y+159,62,[['yroot',233.37,234.66,q],['ylt',239.19,239.75,q],['yMain',240.24,243.59,q]],.33)
 }
 })
 const yq=251
 for(let i=0;i<4;i++){
  const Y=yq+126*i,st=245.97+i*.79
  const focus=win(t,[248.41,251.79,255.51,259.32][i],[251.74,255.72,259.54,263.98][i],.55)
  row(t,1376,Y,57,[['yp',st,st+.64],['yq'+i,st+.38,st+.92],['yr',st+.87,st+1.17]],.07)
  row(t,1705,Y,57,[['yv'+i,st+1.09,st+1.97]])
  line(1212,Y+57,1797,Y+57,i<2?copper:gold,3.7,focus)
 }
}
function draw(t){
 if(t<232.29)scope(win(t,166.9,232.29,2.64),()=>bag(t,false))
 if(t>229.88&&t<266.35)scope(1-E(t,264.78,266.18),()=>gaussian(t))
 if(t>264.88&&t<280.55)scope(win(t,264.88,280.55,1.44),()=>bag(t,true))
 if(t>277.93&&t<302){
  const down=E(t,294.13,298.03)
  scope(1-E(t,298,301.72),()=>{
   file(t,960,338+263*down,.92-.17*down,1,1,smooth(t,277.93,280.45))
   say('practically?',960,744,83,green,t,283.7,285.07,1-E(t,292.93,294.18))
  })
 }
}
module.exports={init,draw}
