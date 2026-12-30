'use strict'
const {c,W,K,A,G,Y,B,T,R,L,scope,E,win,ready,put,wr,frame,swipe,label,say,mix,ray,ink,line}=require('./b-pen.cjs')
const {createCanvas,Path2D}=require('@napi-rs/canvas')
const {repetition}=require('./b-codes.cjs')
const n=100,total=n*n
// Two legible fragments of the projected 100 × 100 file; redraw the words,
// speech bubble and glass only, never the original cartoon character.
const letters={
 R:'M0 11 L0 0 H4 Q8 1 7 4 Q7 6 1 6 L7 11',
 E:'M7 1 L0 0 V11 H7 M0 6 H6',
 D:'M0 11 V0 Q7 0 7 6 Q7 11 0 11',
 U:'M0 0 V8 Q1 12 5 11 Q7 10 7 6 V0',
 N:'M0 11 V0 L7 11 V0',
 A:'M0 11 L3 0 L7 11 M2 8 H6',
 G:'M7 2 Q0 -3 0 5 Q0 13 7 10 V6 H4',
 L:'M0 0 L1 11 H7',
 S:'M7 1 C0 -3 -3 5 4 6 C11 8 6 13 0 10',
 '.':'M1 10 L1 11'
}
const planes=[]
function make(){
 const p=createCanvas(n,n),q=p.getContext('2d')
 q.fillStyle='#fff';q.fillRect(0,0,n,n)
 q.strokeStyle='#000';q.lineWidth=1.8;q.lineCap='round';q.lineJoin='round'
 const pen=d=>q.stroke(new Path2D(d))
 pen('M 4 5 H95 V41 H47 Q42 57 24 58 Q34 51 33 41 H4 Z')
 for(let [k,s] of ['REDUNDAN','GLASS.'].entries()){
  q.save();q.translate(k?20:8,k?25:10);if(!k)q.scale(.855,1)
  for(let l of s){pen(letters[l]);q.translate(10.8,0)}
  if(!k)pen('M 1 10 v1 M 5 10 v1 M 9 10 v1')
  q.restore()
 }
 // The glass from the projected example.
 pen('M 47 54 Q67 49 86 54 L80 92 Q67 96 53 92 Z M48 55 Q66 61 85 55')
 q.fillStyle='#000'
 q.fill(new Path2D('M52 73 Q68 76 81 72 L78 90 Q68 93 55 90 Z'))
 q.strokeStyle='#fff';pen('M59 76 L61 88 M65 78 L65 81')
 const data=q.getImageData(0,0,n,n).data,original=Uint8Array.from({length:total},(_,i)=>+(data[4*i]<128))
 // One deterministic stream, in file order. No rejection sampling or error-count targets.
 let state=2012
 const flip=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return +(state/4294967296<.1)}
 const r=[0,1,2].map(()=>original.map(bit=>bit^flip()))
 const guess=original.map((_,i)=>+(r[0][i]+r[1][i]+r[2][i]>=2))
 const runs=[original,...r,guess]
 for(let arr of runs){
  const plane=createCanvas(n,n),ctx=plane.getContext('2d'),img=ctx.createImageData(n,n)
  for(let i=0;i<total;i++){
   const k=i*4,u=arr[i]?3:247
   img.data[k]=u;img.data[k+1]=u;img.data[k+2]=u;img.data[k+3]=255
  }
  ctx.putImageData(img,0,0);planes.push(plane)
 }
 return runs.slice(1).map(v=>v.reduce((sum,b,i)=>sum+(b!==original[i]),0))
}
async function init(){
 if(!planes.length)make()
 await ready({nb:['10\\,000',A],fp:['f = 10\\%',Y],above:['>',R]})
}
function picture(i,x,y,w,o=1){
 scope(o,()=>{
  c.imageSmoothingEnabled=false
  c.drawImage(planes[i],Math.round(x-w/2),Math.round(y-w/2),Math.round(w),Math.round(w))
 })
}
function sheet(t,last=false){
 const move=last?1:E(t,1535.44,1539.88)
 const comp=last?E(t,1823.13,1826.28):0
 const entry=last?E(t,1820.04,1820.94):1
 const encoded=last?E(t,1820.61,1821.46):1
 const noisy=last?E(t,1821.12,1821.98):1
 const result=last?E(t,1821.59,1822.48):1

 // The introductory symbols migrate directly out of the 0 → 000, 1 → 111 table.
 if(!last&&t<1539.88)repetition(t,move)
 const sx=mix(250,481,comp),dx=mix(1670,1439,comp)
 const y=mix(85,62,comp)
 const w=mix(340,550,comp),cy=mix(452,434,comp)
 if(last||t>=1539.88){
  if(last||t<1557.96)wr('s',sx,y,70,t,-2,-1,entry)
  if(!last)put('t',774,85,70)
 }
 const input=last?entry:E(t,1538.12,1540.31)
 picture(0,sx,cy,w,input)
 if(!last){
  wr('nb',193,709,64,t,1541.25,1541.91)
  say('bits',358,709,56,A,t,1541.88,1542.59)
 }
 const roll=last?0:win(t,1545.94,1556.62,.57)
 if(roll)frame(94,296,42,42,Y,1,roll,5.4)
 const diff=last?1:E(t,1543.04,1545.56)
 scope(encoded*(1-E(t,1823.17,1823.95)),()=>{
  const rr=last?noisy:E(t,1544.92,1548.71)
  if(last)put('t',774,85,70)
  wr('r',1232,85,70,t,last?-1:1545.46,last?0:1546.51,noisy)
  label('Encoder',505,83,44,A,diff)
  label('Channel',1000,83,44,W,rr)
  wr('fp',1001,173,46,t,last?-1:1545.16,last?0:1546.97)
  ray(451,435,621,435,diff,A,4.2)
  ray(905,438,1096,438,rr,Y)
  for(let j=0;j<3;j++){
   const yy=256+j*242
   const k=last?1:E(diff,j*.25,.5+j*.25)
   picture(0,774,yy,221,k)
   const listen=E(rr,j*.21,.52+j*.21)
   picture(1+j,1232,yy,221,listen)
   // Track the head of each copy as the lecturer distinguishes file order
   // from symbol order. The images, including the starting pixel, stay fixed.
   const read=win(t,1546.97+1.55*j,1548.59+1.55*j,.28)
   const a=E(t,1546.97+1.55*j,1548.59+1.55*j)
   if(read)line(665,yy-107+214*a,883,yy-107+214*a,Y,4.8,read)
   if(roll)frame(674,yy-100,29,29,Y,E(t,1547.01+1.55*j,1547.54+1.55*j),roll,4.3)
  }
  if(last){
   label('Decoder',1451,83,44,G,result)
   ray(1376,438,1476,438,result,G)
  }
 })
 if(last){
  wr('sh',dx,y-5,70,t,-1,0,result)
  picture(4,dx,cy,w,result)
 }
 let sim=last?noisy:E(t,1545.3,1546.37)
 label('simulation',last?mix(1000,960,comp):1560,last?778:457,42,W,sim)
}
function begin(t){
 if(t<1562.31)scope(1-E(t,1557.96,1562.3),()=>sheet(t))
 if(t>=1557.96&&t<1558.9)put('s',250,85,70)
}
function end(t){
 sheet(t,true)
 if(t>1837){
  wr('above',827,421,77,t,1837.53,1838.57)
  wr('t15',1012,409,92,t,1839.11,1841.17)
  say('error probability',960,543,46,W,t,1841.25,1842.64)
 }
}
module.exports={init,begin,end,make,planes}
