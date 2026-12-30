'use strict'
// p.126. Read each glyph as 25 state variables. Preserve all coordinates
// when demonstrating the requested input -> result; the update rule itself
// is not given here. Align the pitches and colours with L16 pp.2,17.
const prev=require('./f-illusion.cjs')
const {c,E,ramp,win,mix,clamp,local,Path2D,shape,face,box,scope,rule,stroke,disk,ring,letters,at,load,math,arrowPath,enter,underline,ink,rect,line,rgb,C,G,L,Y,O,W,R,V}=require('./ink.cjs')
const strip=s=>s.replaceAll(' ','')
const clean=[
 strip('11110 01001 01001 01001 01110'),
 strip('11111 00010 00010 10010 11100'),
 strip('01111 10000 10000 10000 01111')
]
const noisy=[
 strip('11110 01001 01011 01100 01110'),
 strip('11101 00000 00011 10010 10100'),
 strip('01101 10000 10101 10000 01111')
]
const col=['#57D8F5','#FFDC48','#45E697']
const off='#C8DDEE',purple='#BF8CFF',signal='#FF5A62'
const order=Array.from({length:300},(_,i)=>i)
let seed=25741
for(let i=299;i>0;i--){
 seed=(seed*48271)%2147483647
 const j=seed%(i+1)
 ;[order[i],order[j]]=[order[j],order[i]]
}
const changes=clean.map((s,k)=>[...s].map((v,i)=>v===noisy[k][i]?-1:i).filter(i=>i>=0))
async function init(){
 await prev.init()
 await load({
  'fc.25':['25',Y],'fc.300':['300',purple],'fc.4':['4',purple]
 })
 if(changes.map(p=>p.length).join()!=='3,4,3'||[...clean,...noisy].some(s=>s.length!==25)){
  throw Error('Recheck p.126 against the three noisy inputs.')
 }
}
function place(i,x,y,s){return [x+(i%5-2)*s,y+(Math.floor(i/5)-2)*1.15*s]}
function pixel(x,y,s,b,shade,z=1){
 if(z<=.001)return
 if(b){
   const w=s*.808,h=s*.972
   const q=E(z,.22,.984)
   if(q>0)box(x-w/2,y-h/2,w,h,shade,q)
   if(q<1)rect(z,x-w/2,y-h/2,w,h,0,.619,shade,Math.min(4.24,s*.097),1-q)
 }else disk(x,y,Math.max(2,s*.098)*z,shade)
}
function variables(t){
 const collapse=E(t,5100.69,5103.97)
 const seq=win(t,5098.69,5102.44,1.21)
 const settle=E(t,5113.24,5117.79)
 const x=960-422*collapse-323*settle
 const s=51.5-8*settle
 const y=431+8*settle
 for(let i=0;i<25;i++){
  const h=E(t,5094.91+.083*i,5095.64+.083*i)
  const enter=E(t,5118.56+.031*i,5118.96+.032*i)
  if(h<.001||enter>=1)continue
  const [a,b]=place(i,x,y,s)
  const px=mix(a,x+(i-12)*43,seq),py=mix(b,y,E(seq,.55,1))
  const z=win(t,5099.59+.069*i,5100.49+.069*i,.379)
  ring(px,py,15.09+5.2*z,rgb(C,Y,z),4.78,1-enter,h)
  disk(px,py,7.31*E(h,.27,1),rgb(C,Y,z),1-enter)
 }
 letters('dynamical system',960-422*collapse,139,69,C,t,5094.14,5096.91,1-E(t,5111.09,5114.36))
 const tally=1-E(t,5111.77,5113.36)
 at('fc.25',852-422*collapse,728,69,t,5096.93,5097.99,tally)
 letters('variables',1011-422*collapse,728,59,W,t,5097.46,5099.73,tally)
}
// A tally of 300, not a matrix of pairwise weights. Subdivide a
// parameter into four positions only after "four bits of precision".
// The colours single out groups; binary values have not been assigned.
function tally(t){
 if(t<=5103.02)return
 const slide=E(t,5112.17,5116.37)
 const x=1414+61*slide,y=415
 const pitch=26.5
 const angle=.073*win(t,5201.73,5204.52,1.19)-.034*win(t,5203.32,5205.32,.83)
 const shift=win(t,5180.54,5184.13,1.38)+win(t,5196.58,5199.73,1.23)
 const counting=1-E(t,5217.01,5220.39)
 if(counting<.001)return
 scope(counting,()=>{
   local(x,y,1,()=>{
    // Batch the still bodies during long passages.
    const bodies=new Map()
    for(let i=0;i<300;i++){
      const row=Math.floor(i/20),column=i%20
      const x0=(column-9.5)*pitch,y0=(row-7)*pitch
      const a=5103.23+row*.141+column*.034
      const birth=E(t,a,a+.619)
      if(!birth)continue
      const q=E(t,5106.82+row*.067+column*.021,5107.86+row*.067+column*.021)
      const sweep=win(t,5127.07+.095*row+.04*column,5128.34+.095*row+.04*column,.51)+
        win(t,5162.04+.056*row+.029*column,5163.24+.056*row+.029*column,.48)
      const rank=order[i]
      // The least whole number greater than half of 300. The
      // corruption pattern is an illustration of the challenge.
      const hit=rank<151?E(t,5207.56+.012*rank,5208.19+.012*rank):0
      const tone=rgb(rgb(purple,G,sweep),signal,hit)
      if(!bodies.has(tone))bodies.set(tone,[])
      const g=18.92*birth,margin=q*2.38
      const sides=bodies.get(tone)
      if(q===0)sides.push([x0-g/2,y0-g/2,g,g])
      else for(let k=0;k<4;k++){
       const dx=(k%2)*2-1,dy=Math.floor(k/2)*2-1
       const d=.5*g-.5*margin
       const xx=x0+.25*(g+margin)*dx,yy=y0+.25*(g+margin)*dy
       const z=shift*1.29
       if(z>0||hit>0){
         const rot=.066*shift+.54*hit
         const xx0=x0+(xx-x0)*Math.cos(rot)-(yy-y0)*Math.sin(rot)
         const yy0=y0+(xx-x0)*Math.sin(rot)+(yy-y0)*Math.cos(rot)
         const q1=1-.21*hit
         sides.push([xx0-d*q1/2,yy0-d*q1/2,d*q1,d*q1])
       }else sides.push([xx-d/2,yy-d/2,d,d])
      }
    }
    for(let [color,coords] of bodies){
      c.beginPath()
      for(let a of coords)c.rect(...a)
      c.fillStyle=color;c.fill()
    }
   },angle)
   const w=win(t,5126.98,5131.24,.84)+win(t,5161.19,5165.64,.67)
   at('fc.300',x-152,695,64+w*8,t,5103.74,5105.67)
   letters('parameters',x+72,695,55,W,t,5104.89,5106.58)
   const f=1-E(t,5111.29,5113.76)
   at('fc.4',x-130,789,58,t,5107.06,5108.16,f)
   letters('-bit precision',x+31,789,52,W,t,5107.86,5109.86,f)
   const extra=win(t,5177.03,5200.63,1.39)
   letters('added incrementally',x,126,54,G,t,5179.37,5182.88,extra)
   underline(t,x-141,166,101,5197.06,5198.73,G,4.08,win(t,5196.94,5199.97,.72))
   letters('robust to corruption',x,126,54,W,t,5204.92,5207.78)
   letters('more than half',x,785,55,signal,t,5207.71,5210.29)
 })
}
const timing=[
 [5135.03,5137.84,5140.17,5142.67,5144.43],
 [5148.44,5149.92,5150.61,5151.17,5152.33],
 [5144.92,5146.41,5146.71,5147.34,5148.11]
]
function request(t,k,x,y,s,exit){
 const [start,end,a,b]=timing[k]
 if(t<start)return
 const h=win(t,end-.11,b+.31,.48)
 const h2=win(t,5168.57,5171.62,1.18)
 const colour=col[k]
 const atY=201
 const keep=1-E(exit,.02,.29)
 for(let i=0;i<25;i++){
   const [px,py]=place(i,x,atY,s)
   const d=changes[k].includes(i),bit=noisy[k][i]==='1'
   const st=mix(start,end,(i/25)*.623)
   const z=E(t,st,st+(end-start)*.391)
   const tint=d?signal:bit?colour:off
   pixel(px,py,s*(!bit&&d?1.66:1),bit,tint,z*keep)
   if(d&&!bit){
    const spark=Math.max(h,h2)
    if(spark>.001)ring(px,py,s*.39,tint,2.96,spark*keep,1)
   }
 }
 rule(t,x,347,x,481,a,b,colour,5.26,keep,23.3)
 const h3=win(t,5168.88,5171.41,.849)
 if(h3>0){
  rule(t,x,347,x,481,5169.04,5170.46,W,5.89,h3*keep,22.5)
 }
 // The arrow denotes a desired mapping; no intermediate update rule.
}
function fixed(t){
 if(t<=5113.98)return
 const spread=E(t,5132.67,5135.57),lift=E(t,5172.43,5176.43)
 const fourth=E(t,5175.81,5178.81)-E(t,5206.19,5209.34)
 const end=E(t,5219.78,5223.46)
 const row=spread-lift
 const y=439+199*row-63*end
 const s=43.5-6.93*row-6.37*fourth+15*end
 const center=538-138*fourth+422*end
 const spacing=323-76*fourth+121*end

 for(let k=0;k<3;k++){
   const x=center+(k-1)*spacing
   const [start,stop]=[[5118.68,5119.91],[5119.33,5120.72],[5120.16,5121.65]][k]
   const name=5122.24+.47*k
   const hot=win(t,name-.34,name+.696,.35)+win(t,5130.21+.43*k,5132.26+.36*k,.621)
   const a=timing[k]
   const signal0=win(t,a[3],a[4]+.38,.403)
   const signal1=win(t,5183.33+.15*k,5187.63,.735)+win(t,5190.85+.147*k,5193.47,.536)+win(t,5211.46+.16*k,5214.21,.59)
   if(row>0&&lift<1)request(t,k,x,y,s,lift)
   for(let i=0;i<25;i++){
    const [px,py]=place(i,x,y,s)
    const z0=mix(start,stop,.612*i/25)
    const z=E(t,z0,z0+(stop-start)*.47)
    const bit=clean[k][i]==='1',same=!changes[k].includes(i)
    const tint=rgb(col[k],W,.462*(hot+signal1)+(same?.106:.902)*signal0)
    const pulse=1+.069*(hot+signal0+signal1)
    pixel(px,py,s*pulse*(same||bit?1:1+.77*signal0),bit,bit?tint:off,z)
   }

   if(signal0>0){
    underline(t,x,y+126,185,a[3],a[4],col[k],4.69,signal0)
   }
 }
 const above=1-E(t,5131.64,5133.04)+win(t,5209.14,5218.91,1.78)
 const below=win(t,5133.33,5176.24,1.57)+E(t,5220.61,5222.46)
 for(const [lineY,show] of [[159,above],[808-124*end,below]]){
   letters('attracting',center-152,lineY,56,R,t,5116.43,5118.44,show)
   letters('fixed points',center+139,lineY,56,W,t,5115.21,5117.07,show)
 }
 const want=win(t,5113.48,5118.74,.76)
 letters('desired memories',539,727,54,G,t,5113.48,5115.49,want)
 if(fourth>.001){
   const x=894,added=E(t,5193.37,5196.11)
   // The fourth memory is unnamed. An empty set of twenty-five
   // positions marks its place, with no invented letter or values.
   scope(1-E(t,5205.27,5206.52),()=>{
   for(let i=0;i<25;i++){
     const [px,py]=place(i,x,y,s)
     const u=E(t,5177.01+.058*i,5178.13+.058*i)
     ring(px,py,6.78+.76*added,rgb(off,purple,added),3.23,fourth,u)
   }
   letters('new memory',x,632,45,purple,t,5178.53,5180.42,fourth)
   letters('old memories',center,632,48,W,t,5183.71,5186.23,fourth)
   underline(t,center,576,638,5183.83,5187.42,G,4.06,fourth)
   underline(t,x,576,194,5193.46,5195.67,purple,4.34,fourth)
   })
 }
}
function challenge(t){
 variables(t)
 tally(t)
 fixed(t)
}
function draw(t){
 if(t<5092.93)return prev.draw(t)
 enter(t,5092.93,5096.36,prev.draw,challenge,1)
}
module.exports={init,draw}
