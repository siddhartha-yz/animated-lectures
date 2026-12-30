'use strict'
const {c,W,K,A,Y,B,T,N,L,R,G,scope,E,mix,hand,ink,line,label,say,put,wr,ready,local,frame,swipe,smile,brace,win,box,ray}=require('./b-pen.cjs')
const {createCanvas}=require('@napi-rs/canvas')
const drive=require('./b-drive.cjs')
async function init(){
 await ready({
  n1000:['1000',A],five:['5',Y],mul:'\\times',num:'\\#',eq:'=',est:'\\simeq',pro:['10^{13}',A],
  billion:['8\\times10^{9}',A],yr:['5\\times365',Y],frac:['1\\%',R],t15:['10^{-15}',Y],t18:['10^{-18}',G],n1000g:['1000',G],oneY:['1',Y]
 })
}
const face=createCanvas(52,52),pen=face.getContext('2d')
pen.strokeStyle=N;pen.lineWidth=5.5;pen.fillStyle=G;pen.lineCap='round'
pen.beginPath();pen.arc(26,26,25,0,2*Math.PI);pen.fill()
pen.beginPath();pen.moveTo(19,19);pen.lineTo(19,22);pen.moveTo(33,19);pen.lineTo(33,22);pen.moveTo(16,31);pen.bezierCurveTo(22,42,32,42,36,31);pen.stroke()
function fills(t){
 const entry=E(t,1166.38,1168.77)
 // The student's 1000 fills, each mark representing one full drive.
 let k=E(t,1169.92,1173.3)
 const aim=E(t,1219.3,1224.96)
 if(entry<=0)return
 scope(1-aim,()=>{
  let f=E(t,1173.01,1174.46)
  scope(entry,()=>drive.stick(1095,309,.65))
  if(f){
   wr('U',970,462,63,t,1173.01,1173.48)
   say('bit flip',1095,462,62,Y,t,1173.35,1174.49)
   swipe(1057,518,264,Y,f)
  }
  c.save();c.fillStyle=A
  for(let i=0;i<Math.floor(1000*k);i++){
   let a=i%40,b=(i/40)|0
   c.fillRect(1340+12*a,228+b*11,9,8)
  }
  c.restore()
  if(k>.95)brace(1578,518,465,28,A,E(k,.95,1))
  // He writes the words during and after the student's answer.
 })
 scope(1-E(t,1287.56,1290.34),()=>{
  say('every',898,134,58,W,t,1174.09,1176.46)
  wr('n1000',1052,136,65,t,1176.51,1177.83)
  say('times',1206,134,58,W,t,1177.84,1180.04)
  say('you fill the drive',1504,134,58,W,t,1181.22,1186.93)
  swipe(1052,185,153,Y,win(t,1187.25,1190.42,.57))
 })
}
// Five 365-day bands. Their grouping stays visible while the factors are written.
function years(t){
 let days=E(t,1216.51,1220.93),more=E(t,1222.26,1228.44)
 if(days===0)return
 c.save()
 // Each band consists of 5 rows of 73 daily fills.
 for(let j=0;j<5;j++){
  const p=j?E(more,(j-1)*.2,.4+(j-1)*.2):days
  const n=Math.floor(365*p)
  c.fillStyle=j%2?T:A
  for(let i=0;i<n;i++)c.fillRect(130+(i%73)*8.7,246+j*104+((i/73)|0)*17,6.8,13.6)
 }
 c.restore()
}
function amount(t){
 const exit=E(t,1290,1294.29),retire=E(t,1287.58,1290.66)
 const q=E(t,1209.23,1214.65)
 if(retire<1)scope(1-retire,()=>{
  years(t)
  const x=1191,y=286
  wr('five',x-73,y,75,t,1225.39,1226.48)
  say('years',x+44,y,65,Y,t,1226.54,1229.23)
  wr('U',1455,y,73,t,1234.45,1235.49)
  say('GB',1532,y,62,A,t,1235.49,1237.28)
  say('per day',1695,y,62,W,t,1237.28,1241.67)
  wr('num',847,y,54,t,1243.13,1243.77)
  say('bits',930,y,58,W,t,1243.78,1245.31)
  wr('eq',1031,y,58,t,1245.47,1246.21)
  wr('mul',1352,y,76,t,1247.22,1248.61)
  brace(1504,342,168,31,A,E(t,1250.56,1251.89))
  wr('billion',1511,468,68,t,1254.23,1257.62)
  say('bits',1709,468,64,A,t,1257.65,1259.42)
  wr('eq',1031,468,58,t,1261.29,1261.96)
  wr('yr',1189,468,68,t,1262.54,1266.77)
  wr('mul',1352,468,76,t,1267.15,1267.62)
  wr('est',1031,651,58,t,1273.34,1274.02)
 })
 // Keep the order of magnitude and its companion estimate across the comparison.
 const sx=338
 wr('ans13',sx,136,92,t,-2,-1,1-E(t,1288.96,1291.44))
 if(t>1208.55){
  const x=mix(1176,365,exit),y=mix(648,180,exit)
  wr('pro',x,y,108,t,1274.09,1275.99)
  swipe(x,y+77,245,A,E(t,1276.02,1276.78))
  swipe(x,y+88,229,A,E(t,1276.56,1277.17))
  const emph=win(t,1277.09,1287.07,.65)
  swipe(sx,202,240,Y,emph)
  label('bits',x+198,y,66,A,exit)
 }
}
function compared(t){
 // Pause on the 1% area before the 1000-customer criterion.
 const more=E(t,1311.77,1316.36),closing=E(t,1345.71,1351.44)
 const a=1-closing
 if(a>0)scope(a,()=>{
  let n=E(t,1295.24,1298.54)
  if(n)scope(1-E(more,.02,.31),()=>{
   // A hundred equal-area cells represent probability, not trials.
   for(let j=0;j<10;j++)for(let i=0;i<10;i++){
    const p=E(n,(10*j+i)*.008,(10*j+i)*.008+.20)
    box(232+47*i,327+47*j,41,41,(i===0&&j===0)?R:T,p,4)
   }
  })
  wr('frac',984,199,95,t,1296.27,1297.33)
  say('chance of',1238,202,68,W,t,1297.32,1299.95)
  say('disappointment',1629,202,61,W,t,1300.04,1305.12)
  if(more>0){
   for(let j=0;j<25;j++)for(let i=0;i<40;i++){
    const p=E(more,.18+(40*j+i)*.00076,.18+(40*j+i)*.00076+.060)
    if(p)c.drawImage(face,87+19*i-p*8.5,325+j*20-p*8.5,17*p,17*p)
   }
  }
  wr('n1000g',989,579,72,t,1322.12,1324.65)
  say('happy customers',1308,579,63,W,t,1324.75,1330.26)
  ink('M 1568 579 C 1720 579 1720 722 1627 722 L 1590 722 M 1614 709 L 1590 722 L1614 735',G,4.5,E(t,1330.09,1331.54))
  wr('f',1158,724,83,t,1331.58,1332.41)
  wr('est',1257,724,71,t,1332.46,1332.98)
  wr('t18',1458,724,94,t,1333.21,1335.63)
  swipe(1458,801,258,G,win(t,1342.58,1345.54,.44))
 })
 const tx=mix(1337,965,E(closing,.4,1)),ty=mix(394,379,closing)
 wr('f',tx-204,ty,85,t,1306.32,1307.33,1-E(closing,0,.42))
 wr('est',tx-103,ty,72,t,1307.54,1308.26,1-E(closing,0,.42))
 wr('t15',tx+98*(1-E(closing,.4,1)),ty,102+25*closing,t,1308.39,1310.94)
}
function draw(t){
 const q=E(t,1208.56,1213.56)
 if(t<1208.56)drive.draw(t)
 else {
  // Departing guesses leave only the student's 10^-13.
  if(q<1)scope(1-q,()=>{
    for(const [i,a] of [[1,5],[2,3],[3,10]])wr('ans'+a,338,[136,333,610,785][i],92,t,-2,-1,i===2?1:.7)
    for(let y of [610])local(525,y,1,()=>ink('M0 2 Q15 -9 28 0 T56 0 T84 0 T112 0 T140 0 T168 0 T196 0 L229 0 M209 -13 L235 0 L209 13',W,4.6))
  })
  scope(1-E(t,1288,1290.38),()=>local(525,136,1,()=>ink('M0 2 Q15 -9 28 0 T56 0 T84 0 T112 0 T140 0 T168 0 T196 0 L229 0 M209 -13 L235 0 L209 13',W,4.6)))
  scope(1-E(t,1345.71,1351.44),()=>amount(t))
 }
 fills(t)
 if(t>1294)compared(t)
}
module.exports={init,draw}
