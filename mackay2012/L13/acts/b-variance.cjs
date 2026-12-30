// Board p.30. Limits are deliberately independent atoms. At 1359 the lecturer
// has not yet written the upper T; at 1370 he returns to that very same sum.
const S=require('./ink.cjs')
const {W,G,C,Y,V,R,O,c,E,mix,clamp,scope,slip,letters,slant,mark,along,ink,disk,hand,win,row,under}=S
const data={
 vD:['\\Delta x',C],vT:['T',Y],vI:'t=1',vStep:['S_t',G],vPM:'\\pm',
 v1:['1',O],v0:['0',R],vSum:'\\displaystyle\\sum',vVar:'\\mathrm{Var}',vAngle:'\\langle',vClose:'\\rangle',
 vD2:['\\Delta x^2',C],vS2:['S_t^2',G],vSq:['1^2',O],vL2:['L^2',V],vL:['L',V],vE:['\\epsilon',O],vE2:['\\epsilon^2',O],
 vLP:'\\bigg(',vRP:'\\bigg)',v2:'2',vSim:'\\sim'
}
function distance(t){
 const reposition=E(t,1306.35,1311.27),up=E(t,1329.06,1334.18)
 const x=916-229*reposition-43*up,y=418-79*reposition-146*up-63*(1-E(t,1292.42,1295.92))
 slip(x,y,1.15-.13*reposition-.1*up,()=>{
  letters('distance',358,89,63,W,t,1288.39,1292.37)
  letters('after time',658,89,63,W,t,1302.53,1305.03)
  mark('vT',839,89,66,t,1305.05,1305.77)
  const p=row(t,620,261,90,[
    ['vD',1293.16,1295.19],['eq',1295.24,1295.96],
    ['vSum',1296.02,1297.61],['vStep',1300.59,1302.07]
  ],.19)
  mark('vI',p[2].x,362,47,t,1297.76,1298.93)
  mark('vT',p[2].x,159,52,t,1299.38,1300.41)
  under(p[0],t,1338.84,1341.79,C)
  under(p[3],t,1306.28,1308.66,G)
  under(p[3],t,1353.28,1356.74,G)
 },620,225)
}
function steps(t){
 const up=E(t,1329.06,1334.18),y=344-159*up
 const general=E(t,1413.19,1415.94)
 const p=row(t,1327,y,78,[
   ['vStep',1308.89,1310.72],['eq',1310.79,1311.23],
   ['vPM',1311.44,1312.45],['v1',1312.54,1314.01,1-general,.067]
 ],.19)
 const end=p[3].x
 mark('vE',end,y+4,81,t,1413.19,1415.94,general)
 const flash=win(t,1313.98,1321.92,1.02)
 if(flash>0)scope(flash,()=>{
    letters('or',end+123,y+1,58,W,t,1314.04,1314.73)
    mark('v0',end+221,y,78,t,1314.76,1315.43)
    const a=win(t,1314.80,1319.55,.91),k=E(t,1315.15,1316.03)
    along(end+176,y+149,end+294,y+149,a,W,3.6)
    along(end+241,y+70,end+241,y+179,a,W,4.1)
    along(end+204,y+149,end+287,y+149,k,Y,3.83,1,14)
    disk(end+197,y+149,9.5*a,C)
    for(let d of [-1,1])along(end+278,y+149+13*d,end+304,y+149-13*d,E(t,1315.94,1316.68),R,4.06,1)
 })
 letters('neglect walls',1327,y+124,54,W,t,1323.14,1327.76)
 for(let [a,b] of [[1328.75,1332.5],[1364.22,1367.54],[1410.34,1413.24]])
  slant((p[2].l+p[3].r)/2,y+53,p[3].r-p[2].l+12,t,a,a+.64,O,win(t,a,b,.53))
 const unit=win(t,1406.56,1413.73,.94)
 if(unit>0)scope(unit,()=>row(t,1714,y,63,[['vE',1407.05,1408.36],['eq',1408.44,1408.99],['v1',1409.24,1410.09]],.135))
}
function variance(t){
 const y=481
 const a=row(t,159,y,74,[
  ['vVar',1334.46,1335.99],['lp',1336.02,1336.35,1,.03],
  ['vD',1336.36,1337.96,1,.02],['rp',1337.97,1338.61,1,.02],
  ['eq',1346.1,1346.74],['vAngle',1346.91,1347.32],
  ['vD2',1347.41,1349.36,1,-.02],['vClose',1349.48,1349.98,1,.02],
  ['eq',1350.04,1350.97],['vSum',1358.45,1360.06],
  ['vAngle',1360.12,1360.46],['vS2',1360.5,1362.84,1,.03],['vClose',1362.94,1363.38,1,.04],
  ['eq',1372.14,1372.81],['vT',1372.85,1374.36],['vE2',1414.62,1416.18,1,.09]
 ],.2,0)
 const X=a[9].x
 mark('vT',X,y-86,44,t,1369.93,1370.63)
 mark('vI',X,y+86,42,t,1370.81,1371.75)
 under(a[6],t,1352.8,1355.79,C)
 under(a[11],t,1364.13,1371.21,G)
 const one=win(t,1366.8,1372.12,.76)
 if(one>0)scope(one,()=>{
   const p=E(t,1366.77,1367.53)
   row(t,a[11].x,y+185*p,71,['vAngle',['vS2',0,1,1,.03],['vClose',0,1,1,.03]],.03)
   row(t,a[13].l,y+185,71,[['eq',1367.29,1367.71],['vSq',1367.66,1368.59],['eq',1368.71,1368.94],['v1',1368.96,1369.51]],.13,0)
 })
 under(a[14],t,1374.48,1378.20,Y)
 under(a[11],t,1412.19,1415.13,G)
 const underline=win(t,1416.89,1419.75,.6)
 slant(.5*(a[14].l+a[15].r),y+60,a[15].r-a[14].l+13,t,1416.91,1417.68,Y,underline)
}
function scale(t){
 const y=731
 letters('So',219,y,61,W,t,1382.31,1383.54)
 const a=row(t,520,y,71,[
  ['vAngle',1383.68,1384.3],['vD2',1384.41,1387.18,1,.02],
  ['vClose',1387.31,1387.74,1,.02],['eq',1387.81,1388.24],['vL2',1388.28,1389.77]
 ],.2)
 under(a[4],t,1417.16,1419.17,V,.85)
 hand('need',906,y-8,.88,t,1390.8,1393.51,W)
 const b=row(t,1145,y,75,[['vT',1393.91,1395.72],['eq',1395.95,1396.67]],.24)
 under(b[0],t,1419.02,1422.93,Y,.84)
 mark('vLP',1295,y,76,t,1397.31,1398.35)
 along(1330,y,1423,y,E(t,1399.46,1400.06),W,4.4)
 mark('vL',1376,y-52,67,t,1398.41,1399.42)
 mark('vE',1376,y+48,69,t,1400.19,1401.05)
 mark('vRP',1458,y,76,t,1401.08,1401.83)
 mark('v2',1514,y-82,55,t,1401.85,1402.63)
 for(let [x,z,w,a,b,col] of [[1376,y+83,48,1403.51,1406.82,O],[1375,y+109,203,1419.71,1423.28,Y],[1514,y-47,41,1424.84,1427.99,Y],[1376,y-12,59,1427.72,1429.83,V],[1376,y+88,66,1429.81,1432.49,O]])
   slant(x,z,w,t,a,a+.55,col,win(t,a,b,.53))
 letters('e.g.',1716,y-132,50,W,t,1433.36,1434.96)
 for(let [j,k] of ['q100','qA'].entries()){
   const a=j?1436.49:1434.95,z=y-43+92*j
   row(t,1716,z,63,[['vSim',a,a+.38],[k,a+.39,a+1.57]],.12)
   letters(j?'Q3':'Q2',1578,z,36,C,t,j?1440.94:1439.21,j?1442.2:1440.72)
 }
 letters('Q1?',1716,503,54,Y,t,1443.95,1446.44)
}
function board(t){
 scope(1-E(t,1450.52,1451.52),()=>{
    distance(t)
    if(t>1308)steps(t)
    if(t>1333)variance(t)
    if(t>1381)scale(t)
 })
}
module.exports={data,board}
