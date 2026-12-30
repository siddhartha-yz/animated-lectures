'use strict'
const S=require('./b-ink.cjs')
const {W,E,mix,win,scope,swipe,trace,line,rect,disk,ink,smooth,label,say,put,write,symbols,probs,baseys:ys,A,Y,G,R,L,T,O,table}=S
function fourMarks(t,rows){
 // All words of C1 have exactly the same end position.
 const q=win(t,978.09,987.52,1.19)
 if(q){
  const x=rows[0][3].x+42
  for(let i=0;i<4;i++){
   const p=smooth(t,981.26+.58*i,981.68+.58*i)*q
   line(x,ys[i]-35,x,ys[i]+35,G,4.4,p)
  }
  scope(q,()=>{
   const start=rows[0][0].x,end=rows[0].at(-1).x
   S.brace((start+end)/2,ys.at(-1)+56,end-start+57,25,G)
   put('l4',(start+end)/2,749,78,t,978.42,979.86)
  })
 }
 const z=win(t,1017.67,1028.52,1.27)
 if(z)for(let r of rows)for(let {x,y,ch} of r)if(ch==='0')swipe(x,y+43,37,A,z,z,3.6)
 const trail=win(t,1028.51,1045.78,.81)
 if(trail)for(let [i,r] of rows.entries()){
   if(i===3)continue
   const start=r[i+1].x,end=r.at(-1).x,p=E(t,1028.72+i*.31,1029.65+i*.31)
   swipe((start+end)/2,ys[i]+46,end-start+45,R,p,trail)
 }
}
function fixed(t,x){
 const rows=table(t,1,x,{w:347})
 fourMarks(t,rows)
 write(t,x,745,77,[['L',988.47,989.62],['eq',989.9,990.52],['l4',993.03,994.22]],.15)
}
function second(t,x){
 const rows=table(t,2,x,{w:347})
 const k=win(t,1045.86,1064.97,1.16)
 if(k){
  rows.forEach((w,i)=>{
   const last=w.at(-1)
   const p=smooth(t,1047.86+i*.58,1048.52+i*.58)
   if(p)line(last.x+37,last.y-33,last.x+37,last.y+33,G,4,k*p)
  })
  // Read 001 on the third row and stop at its 1. No unseen source string.
  const r=rows[2],f=win(t,1056.48,1064.68,.58)
  scope(f,()=>{
   const w=(r[2].x-r[0].x+42)
   swipe(r[1].x,ys[2]+46,w,L,smooth(t,1056.67,1059.14))
   trace(x+211,ys[2],x+315,ys[2],A,smooth(t,1059.2,1060.28),4,17)
   put('c',x+380,ys[2],88,t,1060.42,1062.02)
  })
 }
 const u=E(t,1077.2,1079.14)
 scope(1-u,()=>write(t,x,707,65,[['L',1065.2,1065.75],['eq',1065.82,1066.61],['L2d',1069.25,1071.48]],.19))
 const v=E(t,1082.55,1084.66)
 write(t,x,809-v*64,70,[['L',1079.14,1080.27],['eq',1071.62,1072.14],['L2',1072.25,1075.32]],.15)
}
function bad(t,x){
 const rows=table(t,3,x,{w:300,fn:g=>g.x=x})
 write(t,x,727,70,[['L',1098.79,1099.36],['eq',1099.47,1100.22],['l1',1103.14,1103.85]],.18)
 say('Not UD',x,818,56,R,t,1113.47,1116.32)
 // The same codeword from two different one-symbol strings.
 const u=win(t,1108.14,1111.92,.67),v=win(t,1111.91,1114.24,.58)
 for(let i=0;i<4;i++){
  const k=i%2?v:u
  if(!k)continue
  const color=i%2?Y:A
  rect(x,ys[i],84,86,color,14,k)
 }
}
function draw(t){
 const q=E(t,1028.41,1033.64),r=E(t,1082.12,1088.55),s=E(t,1153.15,1157.04)
 const x1=1126-310*q-183*r,x2=1315-215*r,x3=1564-397*s
 const f=1-E(t,1151.38,1154.19),h=1-E(t,1137.31,1141.21)
 if(t<1154.25){
  scope(f,()=>symbols(t,546-190*q-206*r))
  scope(f,()=>probs(t,733-186*q-208*r))
 }
 scope(h,()=>fixed(t,x1))
 if(t>1033.04)scope(h,()=>second(t,x2))
 if(t>1088.06)scope(1-E(t,1151.62,1154.55),()=>bad(t,x3))
 // Chalk note at 1140–1150, arrow from the existing uniqueness condition.
 if(t>=1138.28&&t<1167.23)scope(1-E(t,1161.95,1167.22),()=>{
  label('Uniquely decodable',865,221,68,W,E(t,1140.79,1142.45))
  say('All codewords',876,465,64,A,t,1141.8,1145.68)
  say('must be different!',876,572,66,A,t,1145.71,1149.76)
  trace(874,293,874,383,W,smooth(t,1150.13,1151.75))
 })
}
module.exports={draw,init:S.init}
