'use strict'
// pp.20–22. Draw the finite-window expected value directly from its
// integral. The curve is computed, while “another thing” is deliberately
// just the non-monotone chalk example, with exactly three intersections.
const {c,E,mix,win,scope,stroke,letters,label,math,at,row,layout,load,line,rule,curve,tip,underline,hand,ink,ring,disk,box,rgb,C,Y,G,W,L,O,B,T,R}=require('./chalk.cjs')
const M=require('./window.cjs'),D=require('./a-density.cjs'),Q=require('./b-mean.cjs')
async function init(){
 await load({
  'i.mu':[math`\mu(a,b,\lambda)`,O],'i.m':[math`\mu`,O],
  'i.x':['x',C],'i.hat':[math`\hat\lambda`,Y],'i.q':['?',L],
  'i.1':['x_1',C],'i.2':['x_2',C],'i.1000':['x_{1000}',C],
  'i.d':[math`\ldots`,C],'i.sum':[math`\sum_{n=1}^{1000}x_n`,C],
 })
}
function before(t){
 scope(1-E(t,1285.83,1290.6),()=>{
  letters('data mean',1150,322,51,C,t,1262.75,1264.14)
  letters('predicted mean',1607,322,51,O,t,1265.58,1267.5)
  at('m.bar',1150,454,82,t,1262.91,1264.68)
  at('m.X',1607,454,82,t,1265.84,1267.76)
  rule(t,1216,451,1495,451,1268.09,1269.69,L,3.3)
  rule(t,1216,441,1216,461,1268.06,1268.3,L,3.5)
  rule(t,1495,441,1495,461,1269.59,1269.88,L,3.5)
 })
 if(t<1272.6)return
 for(let i=0;i<5;i++){
  const p=E(t,1273.15+i*1.66,1274.68+i*1.66),y=30+i*169
  if(p>0)box(i%2?914-834*p:80,y,834*p,183,'#000000')
 }
}
function integral(t){
 at('m.X',573,187,70,t,1284.31,1286.52)
 at('m.=',710,187,64,t,1287.55,1288.24)
 at('pdf.integral',877,108,53,t,1288.22,1290.07)
 D.exp(t,1023,114,57,1290.54,1292.68)
 at('i.x',1134,108,59,t,1293.2,1294.08)
 at('pdf.d',1217,108,54,t,1295.81,1297.92)
 rule(t,796,187,1276,187,1294.08,1294.87)
 at('pdf.z',1035,243,58,t,1294.9,1295.6)
 at('m.=',1366,187,61,t,1301.36,1302.86)
 at('i.mu',1595,187,64,t,1303.22,1307.58)
}
// X and Y are normalized graph coordinates, hence no made-up values are
// reported for the schematic horizontal readings on the blackboard.
const gx=978,gy=706,gw=753,span=324,ay=642,by=ay-span
const ymu=u=>ay-span*Q.fraction(2.05*u)
const readX=.177,readY=ymu(readX)
function curveMu(t){
 const u=E(t,1399.69,1403.17),v=E(t,1438.04,1443.16)
 const p=u*(1-v)
 const q=E(t,1444.12,1447.07)
 const x=mix(gx,187,p),w=mix(gw,661,p)
 M.axes(t,[x,gy,w+67,431],1308.17,1311.68)
 rule(t,x-12,ay,x+11,ay,1311.54,1311.92)
 at('win.a',x-51,ay,56,t,1311.84,1312.96)
 rule(t,x-12,by,x+11,by,1313.19,1313.59)
 at('win.b',x-51,by,56,t,1313.37,1314.48)
 at('win.λ',x+w+62,gy+66,55,t,1315.08,1316.07)
 const y=mix(mix(395,369,p),264,q)
 at('i.mu',x+w*.59,y,50,t,1324.32,1328.74)
 const f=E(t,1317.97,1319.85)*.132+E(t,1320.33,1322.69)*.868
 if(f>.001)M.trace(t,x,w*f,a=>ymu(f*a),1317.98,1318.11,O,5.4)
 const dx=x+readX*w
 const weight=1-E(t,1441.91,1444.76)
 scope(weight,()=>{
  const p0=E(t,1359.3,1361.86)
  const lead=[[239,597],[279,349],[650,readY],[864,readY]]
  const remain=1-E(t,1391,1393.71)
  curve(lead,C,3,remain,p0)
  tip(lead,C,13,remain*E(t,1361.28,1361.93))
  rule(t,x,readY,dx,readY,1373.17,1375.97,C,4)
  rule(t,dx,readY,dx,gy-7,1376.17,1377.85,C,3.6,1,14)
  at('i.hat',dx,gy+91,67,t,1378.3,1380.8)
  rule(t,dx,gy+43,dx,gy+12,1377.84,1378.49,Y,3.6,1,13)
  disk(dx,readY,6.5,O,E(t,1375.1,1376.33))
  at('m.bar',x-54,readY-11,49,t,1400,1401.28)
 })
 if(q>.001)fail(t,x,w)
}
function thousand(t){
 const shrink=E(t,1336.11,1338.66)
 const done=1-E(t,1355.69,1358.91)
 scope(done,()=>{
  for(let [i,[k,x,a,b]] of [['i.1',215,1330.76,1331.48],['i.2',343,1331.41,1332.22],['i.d',489,1332.08,1332.98],['i.1000',665,1333.21,1335.55]].entries()){
   at(k,mix(x,428,shrink),506-44*shrink,71,t,a,b,1-E(shrink,.05,.47))
  }
  at('i.sum',435,500,75,t,1337.16,1338.91)
  hand('information',410,713,.85,t,1343.14,1345.69,L)
  at('i.q',657,723,61,t,1345.72,1347.48)
 })
}
function actual(t){
 scope(1-E(t,1398.12,1400.36),()=>{
  at('m.bar',246,657,70,t,1364.54,1365.34)
  at('m.=',365,657,60,t,1369.02,1369.59)
  Q.sampleMean(t,539,657,66,[1369.48,1370.52,1370.56,1371.49,1371.61,1372.05,1372.15,1372.69],0,false)
 })
}
const roots=[.307,.598,.769]
function other(t){
 const p=1-E(t,1436.52,1438.81)
 if(p<=0)return
 scope(p,()=>{
  const x=1116,w=613,y=gy
  const f=z=>440-215*Math.tanh(19*(z-roots[0])*(z-roots[1])*(z-roots[2]))
  const word=1-E(t,1399.12,1400.68)
  letters('variance',557,325,52,L,t,1394.39,1395.93,word)
  letters('fifth moment',557,416,53,L,t,1396.6,1398.41,word)
  M.axes(t,[x,y,w+67,513],1402.54,1405.01)
  at('win.λ',x+w+56,y+64,56,t,1404.13,1405.54)
  hand('another thing',1355,117,.76,t,1405.94,1409.37,L)
  // Three intersections, not a curve for either variance or fifth moment.
  M.trace(t,x,w,f,1411.88,1413.33,L,5)
  rule(t,x,440,x+w,440,1413.77,1414.69,W,3.3)
  roots.forEach((r,i)=>{
   const a=1414.33+i*.41
   rule(t,x+r*w,440,x+r*w,y-5,a,a+.85,C,3.2,1,14)
   disk(x+r*w,440,7.1,C,E(t,a,a+.2))
  })
  const u=win(t,1429.42,1436.8,1.01)
  if(u>.001){
    const end=E(t,1431.08,1433.11)
    rule(t,x,428,x+w,428,1430.96,1432.87,C,2.5,u*.94)
    roots.forEach((r,i)=>{
      if(end>=r)rule(t,x+r*w,440,x+r*w,y-5,1433.18+i*.12,1435.05,C,4.2,u,15)
    })
  }
 })
}
const failed=[.543,.706,.826]
function fail(t,x,w){
 const l=192,r=757,width=r-l,base=446,h=175
 const mid=(l+r)*.5,average=failed.reduce((a,b)=>a+b)/failed.length
 const y=ay-span*average
 rule(t,l,base,r,base,1444.88,1446.26)
 rule(t,l,base+12,l,base-h,1446.22,1446.97)
 rule(t,r,base+12,r,base-h,1447.67,1448.17)
 at('win.a',l,base+57,54,t,1447.01,1447.93)
 at('win.b',r,base+57,54,t,1448.17,1448.89)
 for(let [j,v] of failed.entries()){
  const a=[1450.11,1450.68,1451.17][j]
  M.cross(t,l+width*v,base-h*(.51+.058*j),12,a,a+.45,C)
 }
 rule(t,mid-2,base+31,mid-2,base-h-8,1457.19,1459.45,L,3.4)
 const axisY=(ay+by)*.5
 // A dashed guide at the asymptote makes the missed intersection visible.
 c.save();c.setLineDash([12,11])
 rule(t,x,axisY,x+w,axisY,1460.31,1463.86,L,3.24)
 c.restore()
 const z=l+average*width
 rule(t,z,base,z,base-h*.48+14,1461,1462.73,C,3.7)
 at('m.bar',z,base+58,56,t,1461.68,1463.05)
 at('m.bar',x-57,y,54,t,1462.49,1463.82)
 rule(t,x,y,x+w,y,1467.81,1470.68,C,3.8,1,15)
}
function quote(t){
 // No portrait and no reconstruction of the show. His words balance on
 // the same line, and the joke lands only when he says it.
 scope(1-E(t,1479.71,1482.44),()=>hand('the wrong way',510,637,.96,t,1478.04,1479.27,L,5.2))
 letters('Penn and Teller',960,211,59,W,t,1479.89,1482.03)
 letters('nuclear power',960,321,49,C,t,1485.28,1487.16)
 letters('anti-nuclear',507,509,51,O,t,1490.37,1492.21)
 const l=309,r=1611
 rule(t,l,571,r,571,1492.69,1494.51,W,3.5)
 rule(t,960,572,936,622,1493.61,1494.03,W,3.5)
 rule(t,936,622,984,622,1494.03,1494.26,W,3.5)
 rule(t,984,622,960,572,1494.24,1494.71,W,3.5)
 letters('balance',960,703,55,L,t,1493.55,1495.52)
 letters('“the idiot”',507,665,55,O,t,1497.14,1498.31)
 letters('“a guy who’s right”',1407,505,56,G,t,1498.19,1499.64)
}
function draw(t){
 if(t<1291)before(t)
 if(t>=1283.76&&t<1402.4)scope(1-E(t,1398.17,1401.99),()=>integral(t))
 if(t>=1308&&t<=1484)scope(1-E(t,1478.89,1483.5),()=>curveMu(t))
 if(t>=1330&&t<1359)thousand(t)
 if(t>=1364&&t<1401)actual(t)
 if(t>=1394&&t<1440)other(t)
 if(t>=1477.99)quote(t)
}
module.exports={init,draw,quote}
