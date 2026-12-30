// 4929–5078, pp.86–88. The last increment of the slice sampler is
// still on the board at the start of MacKay's question "How long?"
const S=require('./ink.cjs'),F=require('./f-width.cjs')
const {W,K,C,G,Y,V,O,R,c,letters,E,scope,along,mark,mix,slip,slant,ink,line,win,disk,hand,curve,tip,ring,clamp,stroke,row}=S
const data={...F.data,fP:['P^*(x)',R],fX:['x_t',V],fPlus:['x_{t+1}',C],
 hMore:['x_{t+2}',C],hEq:'=',hInfty:['\\infty',Y],hTime:['t',W],hNeg:['-\\infty',Y],
 hT0:['t=0',W],hXT:['X_t',C],hYear:['1996',Y],h20:'20'}
function passage(t){
 const p=E(t,4931.47,4934.93),v=1-E(t,4970.06,4972.46)
 const x=960-365*p
 if(v>0)scope(v,()=>slip(x,445,.99+.01*(1-p)-.359*p,()=>F.ending(t),960,445))
 const y=436
 const q=E(t,4970.86,4975.15),ask=1-E(t,4965.12,4967.46)
 const a=1-E(t,4992.77,4995.39)
 const tx=1450-490*q
 scope(a,()=>{
   if(ask>0)scope(ask,()=>{
      letters('How long?',1450,y,82,W,t,4937.37,4939.61)
      const s=E(t,4953.11,4954.41)
      const pull=E(t,4955.87,4958.46),m=1-E(t,4960.37,4963.83)
      // His "piece of string" is the underline itself. Keep the
      // question legible even as this one line loses its tautness.
      if(t>4948.51){
        const path=new Array(93).fill(0).map((_,j)=>{
          const p=j/92,xx=1249+402*p
          const dy=s*Math.sin(Math.PI*p)*(39*Math.sin(7.5*Math.PI*p)+14*Math.cos(4*Math.PI*p))*(1-.60*pull)
          return (j?'L':'M')+xx+' '+(538+dy)
        }).join(' ')
        ink(path,Y,4.63,E(t,4948.62,4950.66),m)
      }
   })
   const year=win(t,4968.10,4982.49,1.72)
   mark('hYear',tx,571+75*q,71,t,4968.33,4969.77,year)
   letters('Exact sampling',tx,273+54*q,79,G,t,4934.41,4936.33)
   letters('Perfect sampling',tx,494,79,C,t,4975.21,4977.32)
   const p=win(t,4977.48,4985.76,.86)
   if(p>0)slant(960,553,556,t,4977.63,4979.78,C,p)
   const papers=win(t,4985.69,4993.26,1)
   if(papers>0){
     const more=E(t,4989.48,4991.19)
     letters('tens',876-43*more,682,56,Y,t,4986.64,4987.89,1-more,{align:'right'})
     letters('hundreds',876,682,56,Y,t,4989.49,4991.14,more,{align:'right'})
     letters('of papers',897,682,56,W,t,4987.89,4989.18,1,{align:'left'})
   }
 })
}
// Centred infinite symbol grows as a single continuous loop, then the
// actual suffix he adds to it. Do not reveal "ly long" before the chalk.
function infinitely(t){
 const q=E(t,5007.14,5011.21),lift=E(t,5015.11,5018.22)
 const fade=1-E(t,5049.31,5053.01)
 if(fade<=0)return
 scope(fade,()=>{
    const s=1-.32*lift
    slip(960,438-281*lift,s,()=>{
      const x=mix(960,965,q)
      mark('hInfty',x,439,195,t,4999.25,5000.71)
      letters('How long?',545,346,89,W,t,5008.11,5011.10)
      hand('ly long',1275,432,1.34,t,5011.78,5014.23,Y,5.76)
      disk(1494,474,4.65*E(t,5014.20,5014.48),Y)
    },960,438)
 })
 const comp=win(t,5022.05,5033.46,1.40)
 if(comp>0)scope(comp,()=>{
   letters('computer simulation',960,322,60,W,t,5024.02,5027.76)
   const a=E(t,5028.77,5030.29)
   along(960,383,960,462,a,G,4.93,1,17)
   letters('finite computer time',960,543,67,G,t,5028.88,5031.02)
   slant(756,599,151,t,5030.64,5031.63,G)
 })
}
const left=173,right=1717,top=280,bottom=731
const y=i=>bottom-(bottom-top)*i/20
function axes(t){
 const v=E(t,5053.12,5056.74)
 const y0=mix(696,bottom,v)
 const p=E(t,5016.25,5017.69)
 along(left-76,y0,right+109,y0,p,W,3.67,1,16)
 if(t<5034)return
 const q=E(t,5036.34,5037.15)
 const ext=E(t,5054.03,5055.18)
 along(right,777,right,368-172*v,q,W,3.67,1,ext*17.7)
 mark('hTime',right+107,y0+57,54,t,5039.11,5039.72)
 mark('hNeg',left,818,65,t,5039.68,5041.38)
 mark('hT0',right,818,58,t,5043.07,5044.75)
 mark('hXT',right+73,190,62,t,5055.29,5057.59)
 // Horizontal extent given on the board at 5072–5075.
 along(right+4,top,left,top,E(t,5072.58,5075.48),W,3.61)
 const up=win(t,5042.01,5048.55,1.17)
 if(up>0)along(left+48,y0+1,right,y0+1,E(t,5042.12,5044.14),Y,5.49,up,18)
}
function stage(t){
 const p=win(t,5062.41,5076.73,1.31)
 if(p<=0)return
 // The coin in the earlier walk: heads proposes left, tails right.
 const w=1135,X=902
 const rise=E(t,5071.29,5074.98),s=1-(1-(bottom-top)/w)*E(t,5071.29,5073.79)
 scope(p,()=>{
   slip(X-(X-left)*rise,507-rise*1.5-66*4*rise*(1-rise),s,()=>{
     c.translate(X,507);c.rotate(-Math.PI*.5*rise);c.translate(-X,-507)
     const b=E(t,5062.42,5064.94)
     along(X,507,X-w/2,507,b,W,4.35)
     along(X,507,X+w/2,507,b,W,4.35)
     for(let d of [-1,1]){
       const x=X+d*w/2
       along(x,474,x,539,E(t,5065.14,5066.12),W,4.2)
       for(let k=1;k<=9;k++){
         const t0=5067.75+.109*k
         disk(X+d*w*k/20,507,6.23*E(t,t0,t0+.45),W)
       }
     }
     disk(X,507,12.54*b,G)
   },X,507)
   const toss=1-E(t,5070.55,5072.77)
   scope(toss,()=>{
     const h=clamp((t-5064.49)/1.32),dy=Math.abs(Math.cos(5*Math.PI*h)),r=53
     const cy=373-4*h*(1-h)*111
     c.save();c.translate(X,cy);c.scale(1,.067+.933*dy)
     const front=Math.cos(5*Math.PI*h)>=0
     disk(0,0,r,front?Y:C)
     ring(0,0,r*.84,K,2.46)
     S.label(front?'H':'T',0,-2,59,K)
     c.restore()
     for(let d of [-1,1]){
        const s=d>0?5066.86:5067.33
        along(X,454,X+148*d,454,E(t,s,s+.65),d>0?C:Y,4.6,1,16)
     }
     letters('20 paces',X,614,53,O,t,5068.94,5070.97)
     for(let d of [-1,1])along(X+d*131,614,X+d*w/2,614,E(t,5069.18,5070.89),O,4.3,1,17)
   })
 })
}
function opening(t){
 if(t<4997.77)passage(t)
 if(t>4992.89&&t<5007){
   const p=win(t,4992.94,5006.84,1.58)
   const into=E(t,4995.19,4999.51)
   letters('How long?',960-415*into,664-318*into,89,W,t,4993.42,4995.43,p)
 }
 if(t>=4999.25&&t<5053.32)infinitely(t)
}
module.exports={data,opening,axes,stage,left,right,top,bottom,y}
