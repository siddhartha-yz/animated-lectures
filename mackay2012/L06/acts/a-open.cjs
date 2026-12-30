'use strict'
const S=require('./a-table.cjs')
const {E,mix,letters,ink,scope,dot,at,row,layout,rule,wrap,underline,hand,win,pulse,C,G,Y,W,V,O,R,table,hint,words,first,centre,poll,speech,sumgrid,between}=S

function prelude(t) {
 const u=E(t,20.56,25.32),v=1-E(t,20.07,22.17)
 scope(v,()=>{
  letters('data compression',460,166,71,W,t,6.44,9.33)
  const left=1196,right=1678,top=303,bot=604
  for(let j=0;j<2;j++){
   const y=j?bot:top,z=j?top:bot,col=j?Y:C
   dot('b'+j,left,y,109,t,10.58+j*.53,11.54+j*.53)
   rule(t,left+82,y,right-81,y,11.27+.63*j,12.9+.6*j,col,6.2,1,27)
   dot('b'+j,right,y,109,t,12.72+j*.57,13.55+j*.57)
   rule(t,left+69,y+(j?-1:1)*44,right-70,z+(j?1:-1)*44,14.27+.56*j,16.62+.41*j,R,4.8,1,24)
  }
  letters('noisy channel coding',1437,165,71,W,t,15.08,18.11)
  // Both paths are visible before the terms are named. Let them carry the comparison.
  const p=pulse(t,17.1,2.69)
  if(p>0)for(let j=0;j<2;j++){
   const y=j?bot:top,z=j?top:bot
   rule(t,left+69,y+(j?-1:1)*44,right-70,z+(j?1:-1)*44,-1,0,R,4.8+3.5*p,p,24)
  }
 })
 const next=E(t,33.8,39.8)
 const g=between(between(first,centre,u),poll,next)
 table(t,g)
 if(t>26)hint(t,g,'a',29.95,32.18,C,.36)
 if(t>34)hint(t,g,'w',34.99,38.06,G,.48)
}
function vote(t,x,y,s,index,alpha=1,late=false){
 const code='ABCZ'[index], col=[O,G,V,C][index]
 const st=late?-2:[57.27,58.49,59.57,73.21][index]
 const tr=[[79.13,82.47],[88.74,91.91],[96.75,99.89],[75.93,78.51]][index]
 const z=win(t,tr[0],tr[1],.53)
 letters(code,x,y,s*.90,col,t,st,st+.76,alpha)
 if(index<3){
  const arr=['p1',['lt','eq','gt'][index],'half'].map((k,j)=>[k,st+.16+.27*j,st+.81+.28*j])
  scope(alpha,()=>row(t,x+2.51*s,y,s*.90,arr,.21))
 }else letters('I don’t know',x+2.58*s,y,s*.61,W,t,st+.36,st+1.64,alpha)
 const counts=[85.36,94.74,103.21]
 if(index<3){
  const p=counts[index]
  dot(index===0?'four':'unit',x+s*5.04,y,s*.96,t,p,p+(index===0?1.1:.77),alpha)
 }
 if(z>0)underline(t,x+1.94*s,y+.63*s,s*4.53,tr[0],tr[0]+.82,col,4.4,z*alpha)
}
function question(t){
 const u=E(t,157.68,161.65),v=E(t,215.58,221.66)
 const g=between(between(poll,speech,u),sumgrid,v)
 table(t,g)
 scope(1-E(t,54.21,59.44),()=>{
  // Exactly the four given codewords, indicated separately; no invented sample stream.
  let jx=1111
  for(let i=0;i<4;i++){
   for(let j=0;j<words[i].length;j++){
    const [x,y]=S.bit(g,i,j), a=39.8+.43*i+.07*j
    const h=E(t,a,a+1.65),k='b'+words[i][j]
    dot(k,mix(x,jx,h),mix(y,405,h)-152*Math.sin(h*Math.PI),mix(g.s*.94,67,h),1,-1,0,h)
    jx+=65
   }
   jx+=26
  }
  rule(t,1075,469,1761,469,41.59,43.77,W,3.6)
  const pick=E(t,43.57,44.53)
  S.brace(1414,487,669,36,W,pick)
  const r=row(t,1414,651,97,[['p1',44.55,45.38],['eq',45.30,45.83],['qm',45.70,46.55]],.22)
 })
 const up=E(t,57.18,58.1)
 scope(1-E(t,215.82,218.42),()=>{
  for(let i=0;i<4;i++){
   const j=1-E(t,112.64,116.64)*.27*(i>0?1:0)
   const x=mix(1215,1271,u),y=247+i*142-44*u
   const v=1-u*.08
   const h=win(t,69.31+.92*i,70.93+.93*i,.36)
   vote(t,x,y,92*v+4*h,i,up*j)
   if(i<3&&h>0)underline(t,x+2.51*92*v,y+62,220,69.32+.92*i,69.98+.92*i,W,4,h)
  }
  const x=1443+61*u
  scope(win(t,62.76,72.78,.76),()=>row(t,x,100,76,[['p1',62.76,63.83],['eq',63.83,64.34],['qm',64.34,65.03]],.18))
  // No invented count for Z. A row of empty chalk next to it is visible in the original.
  scope(win(t,106.72,111.71,.66),()=>{
   hand('asleep',x,810,1.00,t,106.91,109.41,V,5.0)
   underline(t,x,858,280,109.14,109.87,V,3.3)
  })
  const aHi=win(t,115.34,157.71,1.3)
  underline(t,1446,311,529,115.34,117.16,O,4.4,aHi)
  scope(win(t,122.72,155.28,.75),()=>{
   const z=pulse(t,138.35,2.60)+pulse(t,142.62,2.29)
   row(t,1448,106,80+8*z,[['p1',122.83,123.83],['eq',123.79,124.40],['qm',124.37,125.35]],.17)
   underline(t,1448,164,240,130.43,131.41,Y,3.5,win(t,130.45,133.78,.65))
   scope(win(t,148.13,151.92,.58),()=>{
    rule(t,1350,111,1542,111,148.32,149.32,R,3.3)
   })
  })
  wrap(t,1477,203,512,140,198.38,200.50,O)
  // The lecturer starts the arrow from the A row while nobody has replied.
  ink('M 1744 202 C 1844 221 1843 619 1746 795',O,4,E(t,202.42,205.78))
  rule(t,1746,795,1670,807,205.78,206.4,O,4,1,19)
  row(t,1516,807,71,[['p1',206.31,206.97],['lt',206.92,207.59],['half',207.59,208.51]],.16)
 })
 if(t>156){
  hint(t,g,'w',163.13,170.99,Y,.77)
  hint(t,g,'p',174.96,180.29,Y,.76)
  for(let i=0;i<4;i++){
   const a=[180.55,185.05,187.62,190.1][i],d=[4.54,2.56,2.34,3.43][i]
   const y=g.y+g.dy*i
   const p=win(t,a,a+d,.43)
   underline(t,g.w,y+g.s*.58,g.s*.74*words[i].length,a,a+.68,i===0?C:Y,4,p)
   rule(t,g.w+134,y,817,y,a+.40,a+1.06,O,3.8,p,16)
  }
  hint(t,g,'f',194.82,198.53,O,.41)
  hint(t,g,'p',210.06,213.41,Y,.41)
  hint(t,g,'w',212.91,216.79,C,.42)
  hint(t,g,'f',216.87,220.47,O,.53)
 }
}
function draw(t){
 if(t<39.8)prelude(t)
 else question(t)
}
module.exports={draw,vote}
