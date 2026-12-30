'use strict'
// L03 pp.33–34, 1393–1477. Chalk excerpts with the visible gaps preserved.
const {W,aqua,gold,lav,E,mix,scope,mark,brace,line,load,smooth}=require('./a-pen.cjs')
const marks=[aqua,gold,lav],ys=[197,438,719]
// A: 0000 … 00; B: groups of 100 ones, then 900 zeros.
// C: 1454.33 left end and 1460.50 right end; no continuation is generated.
const faces=['0000.00','1111111.100000000.0000','1'+'0'.repeat(10)+'10010000.00001000']
async function init(){
 await load({bA:['A',aqua],bB:['B',gold],bC:['C',lav],b0:['0',aqua],b1:['1',gold],bdots:'\\cdots',
 bHundred:['100',gold],bNine:['900',aqua],bN:['1000',W]})
}
function when(i,j){
 if(i===0)return [1393.11,1393.81,1394.48,1395.10,1395.91,1396.81,1397.29][j]
 if(i===1){
  if(j<=8)return [1409.39,1409.88,1410.18,1410.50,1410.72,1411.69,1411.95,1412.04,1412.34][j]
  if(j<17)return 1413.45+(j-9)*.47
  return 1417.77+(j-17)*.53
 }
 if(j<19)return 1442.17+j*.406
 return 1449.98+(j-19)*.405
}
function ticket(i,x=960,y=ys[i],s=1,t=1477.15){
 const text=faces[i],d=[75,57,47][i],sz=[87,74,67][i],extra=Math.floor(d*1.32)
 const w=d*text.length+extra*(i===1?2:1)
 let left=x-w*.5*s,right=x+w*.5*s,at=left,split=null
 for(let j=0;j<text.length;j++){
   const g=text[j],dim=g==='.'?d+extra:d,a=when(i,j)
   const u=at+dim*.5*s
   mark(g==='.'?'bdots':'b'+g,u,y,s*sz,t,a,a+(i===0?.65:i===1?.43:.4))
   at+=dim*s
   if(j===8)split=at
 }
 function count(key,xa,xb,col,a,b){
  const k=smooth(t,a,b)
  if(k<=0)return
  const cx=(xa+xb)/2
  brace(cx,y+s*50,(xb-xa-12*s)*k,31*s,col,k)
  mark(key,cx,y+125*s,58*s,t,b,b+1.25)
 }
 if(i===0)count('bN',left,right,W,1435.84,1437.27)
 if(i===1){
  count('bHundred',left,split,gold,1420.48,1421.57)
  count('bNine',split,right,aqua,1425.94,1427.38)
 }
 const start=[1471.64,1473.19,1474.44][i]
 mark(['bA','bB','bC'][i],x+s*806,y,94*s,t,start,start+.81)
}
function end(t=1477.15){for(let i=0;i<3;i++)ticket(i,960,ys[i],1,t)}
module.exports={init,ticket,end,faces,ys,marks,draw:end}
