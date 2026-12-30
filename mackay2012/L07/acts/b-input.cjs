// L07, 770–935. The circle and BSC start in precisely their last positions in a.
// The lengths flowing into 0 and 1 encode P(x), not an invented bit string.
const {W,V,C,Y,G,T,E,M,mix,load,mark,layout,row,letters,scope,along,ink,win,pulse,slant}=require('./ink.cjs')
const N=require('./a-network.cjs'),A=require('./a-tail.cjs')
async function init(){
 await N.init();await A.init()
 const q={
  bf:['0.1',Y],bx0:['P(x=0)',V],bx1:['P(x=1)',V],
  bv0:['0.9',V],bv1:['0.1',V],bob0:['y=0',G],bob1:['y=1',G],
  bp0:['P(x=1\\mid y=0)',Y],bp1:['P(x=1\\mid y=1)',Y],
  ba:['0.1',V],bb:['0.5',V],bc:['0.9',V],bd:['x=1',V],be:['x=0',V],bq:'?',
  bvote0:'0',bvote3:'3',bvote5:'5'
 }
 await load(q)
}
function chan(t,ox,oy,k,opts={}){
 const {edges=[0,0,0,0],ax=1,fade=0,lettersAt=[],alpha=[1,1,1,1]}=opts
 N.signal(t,ox,oy,k,{
  axes:ax,lettersAt,pick:edges,alpha
 })
}
function rate(t,x,y,s){
 return row(t,x,y,s,['nf',['nq',777.9,780.43],['bf',781.22,784.55]],.23)
}
function prior(t,x,y,s,i){
 const sec=i?[[816.59,819.47],[819.48,819.99],[820.03,821.32]]:[[799.91,804.3],[812.6,813.59],[813.89,816.12]]
 return row(t,x,y,s,[['bx'+i,...sec[0]],['nq',...sec[1]],['bv'+i,...sec[2]]],.19)
}
function enter(t){
 const k=E(t,770.16,774.82)
 scope(1-E(t,770.11,772.74),()=>{
  A.wheel(t,490,544,.76,1)
  row(t,960,141,72,['njoint','nq','nvar','ncond'],.21)
  mark('ninf',953,458,62);mark('ni',953,620,65)
 })
 const r=E(t,793.82,799.11),l=E(t,838,844.54)
 const x=1430-470*k+284*r-829*l,y=554-129*k+23*r-52*l,z=.91+.35*k-.1*r-.24*l
 const p=win(t,778.5,787.68,1.8),axes=1-E(t,770.49,774.21)
 const f0=win(t,829.1,833.73,1.4),f1=win(t,829.33,833.91,1.4)
 const hot=E(t,844.87,847.79)
 const dim=1-.72*hot
 // The two observed paths remain fully bright. No input is selected in advance.
 chan(t,x,y,z,{edges:[f0,Math.max(p,f0),Math.max(f1,p),f1],ax:t<775?axes:1,
  lettersAt:t<775?[]:[[834.67,836.45],[836.48,838.1]],alpha:[dim,1,dim,1]})
 if(t>=775){
  const sz=75-16*l
  const f=layout(x,74+12*l,sz,['nf',['nq',778.32,780.43],['bf',781.22,784.55]],.23)
  row(t,f[0].l,74+12*l,sz,[['nf',776.54,778.43]],.23,0)
  row(t,f[1].l,74+12*l,sz,[['nq',778.32,780.43],['bf',781.22,784.55]],.23,0)
 }
 const down=E(t,836.71,840.65)
 const x0=440-25*down
 const yy=i=>mix(448+(2*i-1)*161*1.16,709+i*103,down)
 const tx=mix(440,415,down)
 scope(1-E(t,835.69,837.37),()=>{
  letters('Pick this',x0,80,58,W,t,808.27,810.53)
  letters('input distribution',x0,152,58,V,t,805.01,808.22)
  const yp=[yy(0),yy(1)]
  for(let i=0;i<2;i++){
   const b=E(t,821.23+i*.69,824.36+i*.69),h=win(t,824.47+i*1.16,829.83+i*.45,1.53)
   const width=500,xx=x0+width/2,v=yp[i]+70
   along(xx-width,v,xx,v,b,V,2,.67)
   along(xx,v,xx-width*(i?.1:.9),v,b,V,13+6*h)
   const u=E(t,827.92+i*.55,830.29+i*.48)
   along(xx+25,v-4,x-278*z,v-70,u,V,3.75,1,17)
  }
 })
 for(let i=0;i<2;i++)prior(t,tx,yy(i),65-12*l,i)
}
function tally(t,i,alpha=1){
 const names=['A','B','C','D','Z'],values=['ba','bb','bc','Something else','Don’t know']
 const order=i===4?[-1,-1]:[i*.54,i*.54+.81],a=i===4?893.17:895.38+order[0],b=a+1.04
 const points=[907.42,912.38,916.42,919.02,899.37]
 const active=win(t,points[i],points[i]+[5.02,4.09,2.65,4.86,7.93][i],.67)
 const score=[0,5,3,0,3][i],q=[911.54,914.73,917.88,923.12,905.17][i]
 scope(alpha,()=>{
  const py=295+i*112,x=957
  letters(names[i],x,py,62,Y,t,a,b)
  if(i<3)row(t,x+113,py,59,[[values[i],a+.29,b+.59]],.1,0)
  else letters(values[i],x+117,py,53,W,t,a+.37,b+1.03,1,{align:'left'})
  along(x-83,py+1,x-42,py+1,active,Y,4,1,14)
  mark('bvote'+score,1563,py,58,t,q,q+.83)
  for(let h=0;h<score;h++){
   const d=E(t,q+.25+.12*h,q+.56+.12*h),px=1638+h*36
   along(px+4,py-20,px-4,py+20,d,C,6)
  }
 })
}
function speech(t){
 const keep=1-E(t,886.32,890.15)
 const a=E(t,887.31,891.18),x=1320
 scope(keep,()=>{
  letters('Observe',x-122,125,68,W,t,843.83,846.12)
  mark('bob1',x+146,125,69,t,846.13,848.02)
  letters('Given this output,',x,284,65,G,t,849.26,854.99)
  letters('What’s the probability',x,412,68,W,t,855.8,866.72)
  letters('that',x-133,507,66,W,t,866.74,868.13)
  mark('bd',x+47,507,69,t,868.22,870.88)
  mark('bq',x+174,507,66,t,870.93,871.63)
  mark('be',x+47,650,69,t,873.08,874.22)
  mark('bq',x+174,650,66,t,874.18,874.71)
 })
 for(let i=0;i<5;i++)tally(t,i,1-E(t,925.43,929.47))
 const slide=E(t,926.35,933.62)
 mark('bp1',mix(x,934,slide),mix(129,178,slide),mix(72,50,slide),t,891.17,897.53)
 mark('bq',x+288,129,69,t,897.54,898.77,1-E(t,924.56,928.46))
}
function draw(t){enter(t);if(t>843.56)speech(t)}
module.exports={init,draw,chan,rate,prior,tally}
