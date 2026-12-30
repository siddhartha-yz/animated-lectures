const {c,W,K,E,win,prep,T,scope,smooth,local,say,label,tex,write,arrow,box,trace,line,ink,green,red,lav,aqua,gold,teal,rgb}=require('./a-ink.cjs')
const {tail,init:initTail,question}=require('./a-tail.cjs')
async function init(){
 await initTail()
 for(const [id,v,col] of [
  ['100','100',W],['900','900',W],['30w','30',W],
  ['N','N',aqua],['p','p',red],['q','q',green],
  ['sigma2',T`\sigma^2`,green],['sigma',T`\sigma`,green],['var','900',gold],
  ['product',T`10{,}000\times 0.1`,aqua],['root',T`\sqrt{900}`,gold]
 ])await prep('ad'+id,v,col)
}
// A discrete binomial mass function. Start at its mode, take the ratios of
// consecutive masses both ways, then normalise over the whole 10,001-point support.
const bin=(()=>{
 const w=new Float64Array(10001);w[1000]=1
 for(let k=1000;k>0;k--)w[k-1]=9*k/(10001-k)*w[k]
 for(let k=1000;k<10000;k++)w[k+1]=w[k]*(10000-k)/(9*(k+1))
 const z=w.reduce((a,b)=>a+b)
 let m=0,v=0
 for(let i=0;i<=10000;i++){w[i]/=z;m+=i*w[i];v+=w[i]*(i-1000)**2}
 if(Math.abs(m-1000)>1e-7||Math.abs(v-900)>1e-7)throw Error('Binomial moments')
 return w
})()
function chart(t){
 const a=E(t,923.79,925.6),pct=smooth(t,923.89,927.41)
 if(!a)return
 const x=447,y=626,d=3.35
 const sigma=E(t,948.2,951.52),mean=E(t,927.92,929.16)
 scope(a,()=>{
  const z=E(t,949.39,952.01)
  for(let i=-104;i<=104;i++){
   const g=smooth(210*pct,i+104,i+106)
   const h=303*g*bin[i+1000]/bin[1000]
   if(h>.3)box(x+(i-.43)*d,y-h,d*.86,h,Math.abs(i)<=30?rgb(aqua,green,z):aqua)
  }
  line(x-355,y,x+355,y,W,3.6)
  scope(mean,()=>{
   line(x,y+15,x,y-336,aqua,3.8)
   write('a1000',x,y+72,69,t,928.04,929.2)
  })
  for(let sign of [-1,1]){
   let xx=x+sign*30*d
   if(sigma>.01){
    const u=E(t,948.24,950.47)
    line(xx,y+11,xx,y+11-u*270,green,4)
    trace(x,y-388,xx,y-388,green,sigma,4,16)
   }
   write('a30',x+sign*54,y-444,56,t,950.23,951.6)
  }
 })
}
function answers(t){
 const spread=E(t,817.6,821.37),compact=E(t,870.12,876.6)
 const clear=E(t,920.12,923.85)
 const s=1-.29*compact,x=960-501*compact,y=536-28*spread-49*compact
 const out=E(t,803.72,807.24)
 if(t<=803.73){tail(t);return}
 scope(1-clear,()=>{
  if(t<811)tail(t,1-out,x,y,s,1-out)
  else write('apm',x,y-133*spread*s,(121-25*spread)*s,t,784.39,785.84,1-.46*(E(t,851.41,852.91)-E(t,872.4,876.69)))
  say('Flipped bits',x-49*s,171+34*compact,(1-.32*compact)*76,W,t,807.33,811.84,1-E(t,870.32,875.84))
  write('a1000',x-313*s,y,136*s,t,812.46,815.15)
  // The lecturer retains the 1000 and offers the students' three ± amounts vertically.
  const yy=y+24*s
  const isolate=E(t,851.41,852.91)-E(t,872.4,876.69)
  for(let j=0;j<3;j++){
   const Y=yy+(j-1)*157*s
   const begin=[823.3,826.54,835.83][j]
   const size=105*s
   const op=j===1?1:1-.46*isolate
   if(j>0)write('apm',x,Y,96*s,t,begin,begin+.46,op)
   write(['ad100','ad900','ad30w'][j],x+231*s,Y,size,t,begin+.46,[825.9,829.56,837.52][j],op)
  }
 })
}
function proof(t){
 const stage=E(t,920.46,924.6)
 const x=1224-47*stage,vy=280,my=491
 say('Binomial distribution',1346,107,63,aqua,t,889.25,899.01)
 for(const j of [0,1]){
  const y=j?my:vy
  say(j?'mean':'variance',x-50,y,69,W,t,j?900.01:876.72,j?902.33:881.16,1,'right')
  write('aeq',x,y,70,t,j?902.65:881.15,j?903.38:882.33)
  write('adN',x+89,y,78,t,j?903.54:883.29,j?905.29:886.52)
  write('adp',x+149,y+17,78,t,j?905.29:886.6,j?906.2:887.58)
  if(!j)write('adq',x+195,y+17,78,t,887.61,889.02)
 }
 scope(1-E(t,918.45,920.77),()=>{
  write('abflip',1514,715,86,t,907.18,908.52)
  ink('M1496 661 Q1429 614 1380 556 M1378 574 L1378 551 L1398 558',red,4,smooth(t,906.41,907.28))
  ink('M1528 662 C1597 517 1516 401 1378 345 M1391 365 L1376 344 L1399 341',red,4,smooth(t,908.61,911.19))
  ink('M1657 506 C1604 411 1566 390 1443 342 M1454 364 L1440 340 L1465 337',green,4,smooth(t,912.65,914.55))
  write('abno',1704,575,76,t,914.54,916.61)
 })

 write('aeq',x+250,my,70,t,925.64,926.04)
 write('adproduct',x+472,my,63,t,926.03,927.61,1-E(t,927.84,928.37))
 write('a1000',x+387,my,79,t,928.32,929.29)
 write('aeq',x+271,vy,70,t,930.18,930.92)
 write('advar',x+384,vy,79,t,931.05,934.39)
 write('aeq',x+485,vy,70,t,939.01,939.81)
 write('adsigma2',x+592,vy-3,79,t,939.8,941.35)
 write('adsigma',x+50,701,86,t,945.48,946.57)
 write('aeq',x+135,701,73,t,946.65,947.12)
 write('adroot',x+282,685,75,t,947.09,948.09)
 write('aeq',x+435,701,73,t,948.15,948.48)
 write('a30',x+552,701,93,t,948.39,949.26)
}
function binomial(t){
 if(t<924.56)answers(t)
 if(t>876.7){
  scope(1-E(t,970.75,972.44),()=>proof(t))
  const v=E(t,970.68,973.28)
  const scale=1-v*.71
  scope(1-E(t,973.21,974.31),()=>{
   c.translate(447+181*v,440+97*v);c.scale(scale,scale);c.translate(-447,-440)
   chart(t)
  })
 }
 if(t>972.15)scope(E(t,972.15,973.94),()=>tail(t,1,960,536,1,E(t,973.21,974.61)))
}
module.exports={init,binomial}
