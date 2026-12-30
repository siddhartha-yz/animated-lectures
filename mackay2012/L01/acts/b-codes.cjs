'use strict'
const {c,scope,W,K,A,R,G,B,Y,L,ready,put,wr,E,mix,line,ray,frame,swipe,label,say,local,ink,hand,win,brace,pulse}=require('./b-pen.cjs')
const system=require('./a-system.cjs')
const eight='01011101',oneTimes=[1454.69,1455.42,1455.9,1456.24,1456.8]
async function init(){
 await system.init()
 await ready({
  s:['\\boldsymbol{s}',A],t:['\\boldsymbol{t}',A],r:['\\boldsymbol{r}',A],n:['\\boldsymbol{n}',Y],sh:['\\hat{\\boldsymbol{s}}',G],
  parity:['p',L],p1:['1',L],p0:['0',L],y1:['1',Y],y0:['0',Y],eight:['8',A],equiv:'\\equiv',four:['4',Y],mod:'(\\mathrm{mod}\\;2)',
  R:['R',Y],sub3:['3',Y],two:['2',L],three:['3',Y]
 })
 if(eight.split('').filter(x=>x==='1').length!==5)throw Error('parity')
}
function back(t){
 const lift=E(t,1364.33,1367.63)
 const drop=E(t,1407.61,1412.42),find=E(t,1374.45,1378.8)
 scope(1-drop,()=>{
  const y=mix(379,136,lift),ss=mix(127,90,lift)
  put('t15',965,y,ss)
  say('aiming for',590,y,66,Y,t,1355.11,1358.21)
  say('or better',1306,y,66,Y,t,1360.39,1363.79)
 })
 // Return to the actual diagram from the preceding act, then keep its
 // s → Encoder → t subgraph when he asks how to add redundancy.
 const stage=(k,cut)=>{
  local(mix(106,442,k),mix(135,14,k)-168*drop,mix(.89,1.25,k),()=>{
   if(cut){
    c.beginPath()
    if(cut<0)c.rect(-500,-500,3000,1800)
    c.rect(83,294,635,196);c.clip('evenodd')
   }
   system.system(522.31)
  })
 }
 const shown=E(t,1365.39,1369.12)
 if(shown&&t<1423.66)scope(shown*(1-E(t,1419.86,1421.6)),()=>{
   if(t<1373.85)stage(0,0)
   else {
    scope(1-E(t,1373.85,1375.69),()=>stage(0,-1))
    stage(find,1)
   }
 })
 scope(1-E(t,1408.55,1412.52),()=>{
  const x=mix(486,976,find)
  say('adds',x,671,51,A,t,1371.32,1372.29)
  say('redundancy',x,741,57,A,t,1372.31,1374.46)
  if(t>1389)swipe(x,803,302,A,E(t,1389.85,1392.45))
 })
}
function parity(t){
 const both=E(t,1478.29,1483.12)
 const s=1-.39*both,ctr=mix(930,515,both),y=mix(409,464,both)
 const xx=x=>ctr+x*s,yy=h=>y+h*s
 const v=1-E(t,1474.33,1478.22)
 const bits=[1424.45,1424.98,1425.24,1425.79,1426.04,1426.32,1426.67,1427.28]
 const p=E(t,1421.27,1424.05)
 say('parity coding',ctr,yy(-285),64*s,L,t,1414.03,1420.55)
 if(t<=1421.27)return
 local(ctr,y,s,()=>{
  ink('M 659 -81 L -630 -81 L -630 80 L660 80',W,4.2,p)
  ink('M 495 -80 L495 80 M660 -80 L660 80',L,4.3,E(t,1445.92,1447.43))
  const h=E(t,1433.38,1435.63)
  ink('M-616 -140 L -586 -160 M-616 -140 L-586 -120 M-616 -140 L478 -140 L449 -160 M478 -140 L449 -120',A,4.8,h)
  brace(-67,115,1062,49,A,E(t,1441.4,1443.49))
  brace(577,115,134,26,L,E(t,1447.78,1448.56))
 })
 wr('eight',xx(-126),yy(-204),62*s,t,1436.37,1437.31)
 say('bits',xx(-48),yy(-202),61*s,A,t,1437.33,1438.84)
 let j=0
 for(let i=0;i<8;i++){
   const a=bits[i],hit=eight[i]==='1',x=xx(-555+i*140)
   let h=0
   if(hit)h=E(t,oneTimes[j],oneTimes[j++]+.29)*v
   wr(hit?'one':'zero',x,y,108*s,t,a,a+(hit?.23:.46))
   if(h)put('y1',x,y,108*s,h)
   if(h)swipe(x,y+50,66,Y,h)
 }
 wr('s',xx(-67),yy(213),84*s,t,1443.47,1444.25)
 wr('parity',xx(577),yy(204),82*s,t,1448.58,1449.76)
 wr('p1',xx(577),y,108*s,t,1460.38,1461.25)
 if(v)scope(v,()=>{
  wr('five',575,766,75,t,1457.14,1458.12)
  wr('equiv',651,766,66,t,1459.34,1460.18)
  wr('p1',723,766,75,t,1460.54,1461.22)
  wr('mod',903,766,62,t,1461.27,1462.79)
  wr('four',1172,766,75,t,1464.45,1465.03)
  wr('equiv',1250,766,66,t,1465.03,1465.49)
  wr('p0',1321,766,75,t,1465.55,1466.12)
  wr('mod',1500,766,62,t,1465.74,1466.62)
 })
}
function repetition(t,move=0){
 const left=1-E(move,0,.33)
 const room=E(t,1493.29,1497.73)
 const cx=mix(1428,951,room)
 const l=cx-274,r=cx+135
 const emph=E(t,1530.42,1531.98),explain=win(t,1525.95,1534.98,.58)
 say('repetition code',cx,251-139*room,65,Y,t,1480.86,1485.87,left)
 if(t<1495)return
 wr('R',cx-16,247,94,t,1496.79,1498.19,left)
 wr('sub3',cx+37,276,54,t,1524.1,1525.12,left)
 wr('s',mix(l,250,move),mix(389,85,move),79-9*move,t,1499.73,1500.66)
 wr('t',mix(r,774,move),mix(389,85,move),79-9*move,t,1500.67,1501.23)
 scope(left,()=>{
 swipe(cx,450,787,W,E(t,1525.34,1526.46))
 const tt=[[1510.19,1510.71,1511.17],[1519.71,1520.1,1520.52]]
 for(let i=0;i<2;i++){
  let y=553+i*166,start=i?1517.74:1508.73
  wr(i?'one':'zero',l,y,99,t,start,start+.56)
  ray(l+67,y,r-168,y,E(t,i?1518.72:1517.42,i?1519.59:1518.18),A,4.8)
  for(let j=0;j<3;j++){
   const x=r+(j-1)*104,a=tt[i][j]
   wr(i?'one':'zero',x,y,99,t,a,a+(i?.36:.46))
   const f=explain*win(t,1528,1529.12,.31)
   if(f&&j===0)put(i?'y1':'y0',x,y,99,f)
  }
 }
 scope(explain,()=>{
  brace(r+52*(1-emph),785,202+98*emph,27,emph>.5?Y:L,E(t,1529.03,1529.81))
  wr('two',r+52,850,55,t,1529.31,1530.01,1-E(emph,.03,.42))
  wr('three',r,850,56,t,1531.24,1531.96,E(emph,.55,.98))
 })
 })
}
function draw(t){
 if(t<1424)back(t)
 if(t>1413.8&&t<1499.64)scope(1-E(t,1496.54,1499.47),()=>parity(t))
 if(t>1480)repetition(t)
}
module.exports={init,draw,repetition}
