// Equation and graph speak the same three colours. The temporary 5 at
// lower right stays on the chalk side; the algebra always follows p.63.
const {c,W,C,T,Y,G,V,R,B,K,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,box,disk,along,fly,
       curve,ring,line,local,letters,ink,hand,slant,M,beam,stroke,layout,paint,move,pulse}=require('./ink.cjs')
const law=require('./g-law.cjs')
const {groups,hues,code,orange,chalk}=law
const {highlighted}=require('./g-factor.cjs')
const all=Array.from({length:128},(_,n)=>{
 const sign=Array.from({length:7},(_,k)=>(n>>(6-k))%2?-1:1)
 const misses=groups.filter(g=>g.reduce((m,k)=>m*sign[k-1],1)<0).length
 return {sign,misses}
})
const counts=[0,1,2,3].map(j=>all.filter(q=>q.misses===j).length)
if(counts.join()!=='16,48,48,16')throw Error('Hamming check groups')
function match(t,m){
 if(t<4849.99||t>=4926.02)return
 const title=1-E(t,4862.54,4865.75)
 scope(title,()=>code(t,1373,313,68.7))
 if(t<4866.76)return
 const check=E(t,4889.22,4893.47)
 const depart=1-E(t,4922.17,4925.94)
 const words=win(t,4881.43,4891.82,1.06)
 letters('Which states would keep on coming up?',1376,315,47.8,W,t,4881.74,4884.02,words)
 scope(depart,()=>{
   const a=[4867.15,4894.81,4901.16]
   for(let j=0;j<3;j++){
    const r=highlighted(t,j)
    const pos=j===0?mix(483,411,check):411+150*j
    const x=1359-104*check
    const size=78-5*check
    const g=groups[j]
    const atoms=g.map(i=>'gv'+j+i)
    const pack=layout(x,pos,size,[...atoms,['gEq',-1,0,1,.246],['gOne',-1,0,1,.203]],.061)
    if(t<=a[j])continue
    for(let k=0;k<4;k++){
      const q=pack[k],z=m.e[m.ids[j][k]]
      const l=j===0?[4867.19,4867.84,4868.43,4869.12][k]:a[j]+.211*k
      if(j===0){
        if(t<=l)continue
        const p=E(t,l,l+.653)
        const travel=move(z,q,p)
        paint(t,[{...travel,u:E(p,0,.41),a:-1,b:0}])
      }else paint(t,[{...q,a:l,b:l+.559}])
    }
    const eq=[4870.28,4896.48,4902.11][j],one=[4871.35,4897.27,4902.74][j]
    paint(t,[{...pack[4],a:eq,b:eq+.456},{...pack[5],a:one,b:one+.515}])
    const y=pos+54
    const start=[4899.94,4897.26,4902.72][j]
    const s=win(t,start-.21,start+.97,.39)
    letters('even',1703,pos,57+5*s,hues[j],t,start,start+.598)
    if(t>4892.85&&r>.001)slant(x,y,453,t,-1,0,hues[j],r,4.24)
   }
   if(t>4909.96){
    row(t,1349,272,60,[['gmX1',4910.11,4910.63],['gComma',4910.45,4910.72],
     ['gmX2',4910.53,4910.93],['gComma',4910.78,4910.93],['gmX3',4910.82,4911.26],
     ['gComma',4911.05,4911.33],['gEll',4911.16,4911.46],['gComma',4911.39,4911.55],
     ['gmX7',4911.37,4911.92]],.094)
   }
 })
}
function sign(x,y,plus,sz,color,p=1){
 const h=sz*.5
 const q=clamp(plus?p*1.57:p)
 along(x-h,y,x+h,y,q,color,sz*.155)
 if(plus)along(x,y-h,x,y+h,clamp(p*1.47-.47),color,sz*.155)
}
const xpos=j=>1247+j*79
const ypos=i=>355+i*31.5
const xrow=j=>1008+j*46
function mass(t){
 if(t<4924.68||t>=4962.41)return
 const rise=E(t,4929.01,4932.67)
 const exit=1-E(t,4959.4,4962.37)
 const low=E(t,4940.54,4943.58)
 const tint=win(t,4940.52,4944.73,.84)
 const take=win(t,4957.64,4961.52,.71)
 const accent=win(t,4937.13,4940.22,1.08)
 const pale='#95BAD5'
 scope(exit,()=>{
  letters('codewords',mix(1320,300,rise),mix(623,838,E(t,4927.78,4929.68)),76-26*rise,G,t,4924.83,4926.09)
  if(t<4929.68)return
  letters('non-codewords',648,838,48,rgb(pale,W,tint),t,4940.59,4942.98)
  const legend=(x,y,on)=>{
    const tone=on?G:pale
    const v=on?E(t,4931.43,4933.88):E(t,4940.74,4942.06)
    const h=on?1:.21
    ring(x,y,12.6,tone,1.6,v*.82)
    disk(x,y,11.6*h,tone,v)
  }
  legend(158,838,true);legend(463,838,false)
  // Each row selects signs 1–4; each column selects signs 5–7. A missed
  // product reduces the exponent by 2 beta. Relative disk areas follow
  // exp(-2 beta k) as beta increases. No numerical beta is labelled.
  for(let j=0;j<4;j++){
    const a=4930.22+j*.245
    mark('gmX'+(j+1),xrow(j),299,37,t,a,a+.594)
  }
  for(let j=0;j<3;j++){
    const a=4930.27+j*.245
    mark('gmX'+(j+5),1524+54*(j-1),240,39,t,a,a+.638)
  }
  along(1196,276,1196,861,E(t,4931.22,4933.64),pale,2.34,.84)
  along(970,326,1842,326,E(t,4931.26,4933.54),pale,2.31,.84)
  for(let col=0;col<8;col++){
    const a=4931.29+col*.277
    for(let j=0;j<3;j++)sign(xpos(col)+21.6*(j-1),299,all[col].sign[j+4]>0,16.4,V,E(t,a,a+.508))
  }
  for(let i=0;i<16;i++){
   const a=4931.29+i*.121
   for(let j=0;j<4;j++)sign(xrow(j),ypos(i),all[8*i].sign[j]>0,19.2,C,E(t,a,a+.462))
   for(let j=0;j<8;j++){
     const p=E(t,a+j*.176,a+j*.176+.593)
     if(p<=.001)continue
     const {misses}=all[8*i+j]
     const x=xpos(j),y=ypos(i)
     const b=1.27*E(t,4935.36,4939.65)+.664*low
     const r=Math.exp(-b*misses)
     const k=11.97*p
     const base=misses?rgb(pale,W,tint*.67):rgb(G,Y,Math.max(accent,take)*.39)
     const col=rgb(pale,base,E(t,4935.28,4937.42))
     ring(x,y,k,col,1.52,p*(misses?.57+.16*tint:.82))
     disk(x,y,r*k,col,p)
   }
  }
 })
}
module.exports={match,mass}
