// p.20–21. Keep the exponent arithmetic visible, then set out the
// first and second moments in the same order as they appear on the board.
const {W,C,G,Y,V,R,T,B,K,c,scope,load,mark,M,row,layout,paint,move,at,E,win,mix,clamp,slant,letters,geom,
    ramp,pulse,ink,hand,fly,line,along,disk,local,stroke,ring,tip,underline}=require('./ink.cjs')
const {origin,magnet}=require('./b-lattice.cjs')
const {energy,law,mean}=require('./b-magnet.cjs')
const {extend}=require('./extend.cjs')
const {ratio}=require('./notation.cjs')
async function init(){
 await load({
   b102:[M`10^{80}`,C],b266:[M`2^{266}`,C],b98:[M`2^{98}`,G],b364:[M`2^{364}`,G],
   bPS:M`\mathrm{ps}`,bMult:[M`\times`,Y],bE2:M`E(\mathbf x)^2`,bMag:[M`m(\mathbf x)`,C],
   bMag2:[M`m(\mathbf x)^2`,C],bS:[M`S`,G],bLogS:M`\log`,bInvP:[M`P(\mathbf x)`,R],
   bLargeL:M`\left\langle\vphantom{\frac{1}{P(\mathbf x)}}\right.`,bLargeR:M`\left.\vphantom{\frac{1}{P(\mathbf x)}}\right\rangle_P`,
   bLogZ:[M`\log Z`,Y],bWavy:M`\sim`,bBigTen:[M`\mathbf x^{(10)}`,R],bTenDots:M`\ldots`,
   bEasy:[M`E(\mathbf x)`,W],bCapa:[M`\beta`,W],bWhich:[M`?`,Y]
 })
}
function exponent(t){
 // The two powers of two are written in reversed chronological order:
 // revolutions of the clock first, conversion from 10^80 to 2^266 second.
 const v=E(t,1357.81,1363.97)
 scope(1-E(t,1368.17,1372.16),()=>{
   mark('b102',228,176,85,t,1309.37,1311.56)
   letters('electrons',485,177,57,W,t,1311.14,1314.27)
   letters('one operation per picosecond',442,291,46,W,t,1344.48,1347.69)
   mark('mApprox',697,179,66,t,1335.42,1336.66)
   mark('b266',847,173,86,t,1336.49,1340.11)
   letters('age of universe',333,408,56,W,t,1325.58,1329.61)
   mark('mApprox',622,409,65,t,1329.47,1330.11)
   mark('b98',816,404,86,t,1330.06,1332.83)
   mark('bPS',958,413,64,t,1332.73,1334.38)
   slant(852,234,154,t,1342.03,1344.98,C,1-E(t,1346.88,1348.11))
   slant(838,469,155,t,1347.25,1349.64,G,1-E(t,1352.41,1354.01))
   mark('bMult',836,299,66,t,1350.38,1351.16)
   along(643,511,1021,511,E(t,1350.9,1352.59),Y,4.5)
   letters('operations',431,629,61,W,t,1352.72,1356.02,1-E(t,1358.69,1361.44))
 })
 const node={k:'b364',x:mix(840,755,v),y:mix(625,822,v),size:86,a:1353.22,b:1356.62}
 paint(t,[node])
 mark('mLt',956,819,77,t,1359.34,1361.84)
}
function orders(t){
 const v=E(t,1359.37,1363.97)
 const points=layout(1395,826,68,['mNstates','mEq','mStates'],.25)
 const q=points[2]
 scope(1-E(t,1357.59,1359.21),()=>paint(t,points.slice(0,2)))
 paint(t,[{...q,x:mix(q.x,1171,v),y:mix(q.y,822,v),size:mix(q.size,86,v)}])
}
function counts(t){
 const u=E(t,1380.41,1386.31),wipe=E(t,1478.36,1482.55)
 if(t<=1309.34)return
 scope(1-E(t,1381.04,1384.25),()=>{
    origin(t)
 })
 scope(1-E(t,1380.13,1382.32),()=>{
   orders(t)
   exponent(t)
 })
 if(t>=1371.36&&t<=1481.2){
   scope(E(t,1371.36,1373.14),()=>{
     const ox=508+24*u,yy=460-78*u
     const q=energy(t,ox,yy,60)
     slant((q[0].l+q[3].r)*.5,yy+110,q[3].r-q[0].l,t,1374.12,1376.98,C,1-E(t,1378.69,1380.61))
     if(t>=1381.82)scope(u,()=>law(t,525,162,57))
   })
 }
 const orig=layout(1395,697,60,['mOpen','mEnergy','mCloseP',['mEq',0,1,1,.29],['bSum',0,1,1,.25],'mEnergy',['dPx',0,1,1,.2]],.095)
 const dst=layout(1219,129,66,['mOpen','mEnergy','mCloseP'],.095)
 const v=E(t,1382.75,1389.42)
 scope(1-wipe,()=>{
    paint(t,dst.map((q,i)=>move(orig[i],q,v)))
    scope(1-E(t,1381.4,1384.12),()=>paint(t,orig.slice(3)))
 })
 if(t<1388)return
 const br=(x,y,key,a,b)=>row(t,x,y,66,[['mOpen',a,a+.22*(b-a)],[key,a+.19*(b-a),a+.76*(b-a)],['mCloseP',a+.69*(b-a),b]],.09)
 scope(1-wipe,()=>{
   br(1622,129,'bE2',1389.12,1394.94)
   for(let x of [1219,1622])slant(x,193,262,t,1395.11+(x>1300?.53:0),1396.1+(x>1300?.53:0),Y,1-E(t,1399.33,1401.55))
   br(1219,323,'bMag',1404.15,1409.34)
   br(1622,323,'bMag2',1411.22,1418.97)
   for(let x of [1219,1622])slant(x,387,268,t,1419.45+(x>1300?.54:0),1420.59+(x>1300?.54:0),C,1-E(t,1422.02,1423.28))
   const e=layout(1404,549,60,[['bS',1423.01,1424.36],['bEq',1424.29,1425.22],
        ['bLargeL',1425.21,1426.3],['bLogS',1426.21,1427.65],'bInvP',['bLargeR',1429.28,1430.72]],.155)
   const q=e[4]
   paint(t,e.filter((p,i)=>i!==4))
   at('mOne',q.x,q.y-52,q.size,t,1427.31,1427.98)
   along(q.l-7,q.y,q.r+7,q.y,E(t,1427.87,1428.47),W,3.8)
   at(q.k,q.x,q.y+56,q.size,t,1428.48,1429.82)
   const z=E(t,1442.54,1446.32)
   extend(t,{k:'dZ',x:mix(1404,1176,z),y:769,size:68,a:1432.01,b:1433.56},'bLogZ',1443.87,1446.81)
   mark('bWavy',1346,771,63,t,1446.84,1447.73)
   hand('free energy',1608,763,.8,t,1447.6,1452.43,Y,5.2)
   slant(1608,832,350,t,1452.56,1454.93,Y,1-E(t,1456.69,1457.62))
   scope(win(t,1456.5,1468.17,1.1),()=>{
    letters('heat capacities',510,659,66,C,t,1457.27,1459.94)
    fly([[735,654],[1038,642],[864,212],[1109,212]],E(t,1460.57,1463.77),C,4.3,19)
    along(1131,212,1742,212,E(t,1463.29,1464.55),C,4.1)
   })
   slant(1176,821,206,t,1466.74,1467.87,Y,1-E(t,1478.67,1479.82))
   fly([[1084,718],[986,692],[1006,565],[1108,558]],E(t,1472.39,1474.81),Y,4,19)
   slant(1219,193,263,t,1475.43,1477.43,G)
 })
}
function back(t){
 const v=E(t,1481.2,1486.51)
 scope(1-E(t,1516.12,1520.01),()=>{
 const r=energy(t,532-5*v,382+353*v,60+3*v),q=law(t,525+v,162+337*v,57+6*v)
 scope(E(t,1483.37,1487.98),()=>{
   const p=ratio(t,529,203,60,{energy:true})
   slant(p.cen,203-20,183,t,1490.66,1491.84,Y,1-E(t,1493.75,1494.74))
   slant(q[5].x,552,q[5].w,t,1492.11,1493.02,C,1-E(t,1495.13,1496.32))
   slant(r[0].x,797,r[0].w,t,1493.78,1495.95,Y,1-E(t,1499.81,1500.84))
   slant(q[4].x,597,q[4].w,t,1499.74,1502.37,Y,1-E(t,1504.92,1505.79))
  })
 })
 if(t<1483.37)return
 scope(E(t,1483.37,1487.98),()=>{
   const u=E(t,1517.15,1522.72),mx=1410+161*u
   const yaw=mix(.312,.59,E(t,1483.1,1505.4)),k=40.1-5.6*E(t,1504.58,1509.18)-6.1*u
   magnet(t,mx,385,k,{yaw,pitch:-.359,pair:1,names:0,bond:0})
   row(t,mx,775-86*u,65-6*u,[['bX1',1508.04,1509.29],['dComma',1509.1,1509.39],['bTenDots',1509.2,1509.82],
    ['dComma',1509.71,1510.06],['bBigTen',1509.9,1511.29],['bWhich',1511.63,1513.22,1,.39]],.095)
 })
}
function draw(t){
 if(t<1485)counts(t)
 if(t>1481.2)back(t)
}
module.exports={draw,init}
