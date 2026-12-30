'use strict'
// The raised question mark belongs to the lecturer, as does the later cross.
// Do not mark 1/3 false until the distinction between method and answer.
const S=require('./a-table.cjs')
const {vote}=require('./a-open.cjs')
const {W,C,G,Y,R,V,O,E,mix,scope,dot,at,row,layout,paint,slide,rule,under,underline,letters,ink,win,table,hint,probs,fractions,words,bit,sumgrid,match,between}=S

function hypothesis(t,x,y,s,old=false) {
 const parts=layout(x,y,s,[
   ['p1',220.83,222.96],['eq',228.65,229.80],['sum',229.91,233.50],
   ['pr',234.39,236.79,.14],['frac',238.28,240.74,.105]
 ],.24)
 paint(t,parts)
 const head=parts[0]
 dot('qm',head.x,y-.93*s,s*.72,t,223.53,225.06)
 if(!old){
  const l=parts[3],r=parts[4]
  under(t,l,234.53,235.27,Y,.66,win(t,234.42,237.67,.48))
  under(t,r,240.38,241.45,O,.66,win(t,240.28,245.6,.49))
  const u=win(t,246.15,252.82,.8)
  S.brace((l.l+r.r)/2,y+.67*s,r.r-l.l,22,O,u)
 }
 return parts
}
function expression(t,x,y,size,ratio=false) {
 const starts=ratio?[[617.73,619.09,619.67,620.75],[621.41,622.38,623.73,624.91,625.66],
    [626.68,627.40,628.40,629.16,629.71],[629.97,630.52,631.48,632.08,632.66]]:
    [[254.23,255.49,255.86,256.54],[256.64,257.32,258.71,259.38,260.88],
    [261.02,261.84,263.44,264.03,265.72],[265.89,266.41,267.64,268.21,269.05]]
 let src=[]
 for(let i=0;i<4;i++){
   const times=starts[i]
   const parts=[probs[i],'times',ratio?'n'+i:fractions[i]]
   if(i)parts.unshift('plus')
   for(let j=0;j<parts.length;j++)src.push([parts[j],times[j],times[j+1]])
 }
 return row(t,x,y,size,src,.135)
}
function expand(t){
 const u=E(t,303.07,308.44)
 scope(1-E(t,302.46,305.08),()=>{
  const p=expression(t,1304,381,71)
  for(let i=0;i<4;i++){
   const l=p[4*i],r=p[4*i+2]
   const a=l.a,b=r.b
   const y=sumgrid.y+i*sumgrid.dy
   for(const [x,col] of [[sumgrid.p,Y],[sumgrid.f,O]]){
    const start=col===Y?a:r.a
    underline(t,x,y+52,72,start,start+.47,col,3.7,win(t,start,b+.55,.42))
   }
   if(t>270){
    const start=[270.74,272.28,277.24,274.56][i]
    const v=win(t,start,start+2.76,.53)
    if(i===0)rule(t,l.l,l.y+54,r.r,r.y-49,start,start+.52,R,4,v)
    else underline(t,(l.l+r.r)/2,443,r.r-l.l,start,start+.72,i===2?O:Y,3.5,v)
   }
  }
  const q=row(t,1304,553,74,[['eq',270.35,271.77],['eighth',272.15,273.87],['plus',274.03,274.81],
    ['eighth',274.91,276.66],['plus',276.87,277.32],['eighth',277.34,278.28],['times',278.30,278.85],
    ['f23',278.86,280.65]],.20)
  for(const i of [1,3,5])under(t,q[i],282.36+.17*i,283.06+.17*i,Y,.88,win(t,282.32+.17*i,286.87,.48))
 })
 const r=layout(mix(1304,1045,u),mix(743,430,u),80+14*u,[
  ['eq',282.86,283.62],['eighth',283.74,285.53],['times',285.65,286.49],['mixed',286.53,289.95],
  ['eq',290.66,291.14],['eighth',291.20,291.88],['times',291.95,292.43],['threes',292.62,294.62],
  ['eq',295.41,296.58],['third',296.68,298.71]
 ],.17)
 scope(1-E(t,303.05,305.45),()=>paint(t,r.slice(0,8)))
 scope(1-E(t,332.82,334.69),()=>paint(t,r.slice(8)))
 if(t>297.88&&t<309.17){
  const f=r[9]
  underline(t,f.x,f.y+.87*f.s,f.w+24,297.88,298.63,O,3.9,win(t,297.88,309.11,.45))
  underline(t,f.x,f.y+.95*f.s,f.w+13,298.71,299.24,O,2.8,win(t,298.71,309.02,.48))
 }
 return r.slice(8)
}
function candidate(t,parts){
 const u=E(t,303.07,308.44), v=1-E(t,332.81,335.53)
 if(!v)return
 const r=parts[0],s=r.s
 const d=layout(r.x-s*.56,r.y,s,['p1'],.14,1)
 scope(v*E(t,305.81,308.42),()=>{
  paint(t,d)
  dot('qm',d[0].x,r.y-.82*s,s*.65)
 })
 scope(v,()=>{
  const w=E(t,309.16,311.14)
  letters('A',955,430,76,O,t,307.92,309.43,w)
  rule(t,1010,430,1164,430,309.46,310.44,O,4,w,21)
  for(let i=1;i<=2;i++){
    const a=312.83+.82*(i-1)
    vote(t,1148,469+i*117,72,i,E(t,a,a+.86),true)
  }
  underline(t,r.x+45,518,360,318.58,319.78,O,4,win(t,318.58,326.07,.47))
  S.wrap(t,1274,423,795,202,326.17,327.89,O,win(t,326.19,331.75,.93))
 })
}
function compare(t){
 // Preserve the length of each word while equal-width bit slots fan out.
 const appear=E(t,332.87,339.85),fade=1-E(t,381.87,386.52)
 if(appear<=0||fade<=0)return
 const y=557,w=82,x0=903
 let pos=0
 scope(fade,()=>{
  for(let i=0;i<4;i++){
   const word=words[i],start=332.87+i*.50,z=E(t,start,start+5.00)
   const x=x0+w*pos+39*i
   const xmid=x+(word.length-1)*.5*w
   const color=[C,G,V,O][i]
   const v=win(t,i>=2?341.02:342.88,i>=2?343.61:345.11,.52)+win(t,i>=2?346.29:0,i>=2?349.86:1,.58)
   dot('abcd'[i],xmid,y-128,75,t,337.26+.23*i,338.25+.23*i)
   for(let j=0;j<word.length;j++){
    const [X,Y]=bit(sumgrid,i,j)
    const q=E(t,start+j*.19,start+j*.19+4.61)
    const tx=x+j*w
    dot('b'+word[j],mix(X,tx,q),mix(Y,y,q)-92*Math.sin(q*Math.PI),77+8*v,1,-1,0,E(q,.4,.82))
    // One baseline per bit; the longer chalk line is made of more equal slots.
    const a=344.47+.08*pos+.10*j
    rule(t,tx-34,y+54,tx+34,y+54,a,a+.68,W,4.2,win(t,a,353.79,.58))
   }
   const x1=x-w*.435,x2=x+(word.length-.565)*w
   const lift=E(t,351.95,355.52)
   const h=y+59+30*(1-lift)
   rule(t,x1,h,x2,h,338.33+.29*i,339.21+.29*i,color,4.3+3.7*v)
   for(const xx of [x1,x2])rule(t,xx,h-10,xx,h+10,338.62+.29*i,339.33+.29*i,color,3.1)
   pos+=word.length
  }
  letters('lengths',947,773,70,W,t,366.28,368.02)
  letters('of codewords',1284,773,70,W,t,369.28,372.11)
  letters('matter',1618,773,70,Y,t,372.14,374.01)
 })
}
function draw(t){
 const u=E(t,381.87,389.12),v=E(t,350.00,356.95)
 const g=between(sumgrid,match,u)
 table(t,g)
 hint(t,g,'p',234.41,238.48,Y,.38)
 hint(t,g,'f',239.12,245.32,O,.43)
 scope(1-E(t,381.87,384.62),()=>{
  const x=1301,y=167+41*v
  const p=hypothesis(t,x,y,90)
  if(t<335.57)candidate(t,expand(t))
  if(t>332.83)compare(t)
  // MacKay crosses the calculation, then distinguishes it from its result.
  if(t>358.15){
   const c=p[2].x
   rule(t,c-142,y-122,c+142,y+131,358.83,359.64,R,5.7)
   rule(t,c+142,y-122,c-142,y+131,359.72,360.48,R,5.7)
  }
 })
}
module.exports={draw,hypothesis,expression}
