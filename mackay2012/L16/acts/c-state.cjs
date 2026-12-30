// State space is the speaker's qualitative sketch on pp.23,29,30,32.
// Preserve the meander erased at 1384. The 8 and 9 are Hamming distances
// in the true 25 cells, never lengths measured off the drawing.
const {c,W,C,T,Y,G,V,R,B,K,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,box,disk,along,fly,
       curve,ring,line,local,letters,ink,hand,slant,M,beam,stroke,layout,paint,move,pulse,tip}=require('./ink.cjs')
const {view,keys,patterns,name,image,hue}=require('./c-live.cjs')
const {clause}=require('./script.cjs')
const dots=[[1081,232],[1274,157],[1342,360],[839,658],[646,733],[578,530],[1042,378]]
const offset=[[-31,-53],[-4,-58],[61,4],[-6,67],[-24,-54],[-54,-24],[0,-54]]
const put=[1353.61,1355.82,1357.03,1918.53,1923.34,1925.11,1823.16]
const amber='#FFA35B',light='#CDDCE9'
function axes(t){
 const grow=E(t,1917.53,1925.02)
 const x0=960,y=445
 along(x0,111,x0,787,E(t,1351.8,1352.32),light,3.41)
 along(570-161*grow,y,1439+66*grow,y,E(t,1352.31,1353.25),light,3.41)
}
function dotAt(t,j){
 const [x,y]=dots[j],col=hue[j]
 const [dx,dy]=offset[j],a=put[j],u=E(t,a,a+.396)
 if(!u)return
 const selected=j===0?win(t,1360.72,1364.71,.64)+win(t,1377.77,1384.17,.79)
    :j===1?win(t,1397.71,1402.8,.49)+win(t,1701.6,1709.99,.71)
    :j===2?win(t,1402.92,1406.37,.56)+win(t,1680,1686.01,1.23)
    :j===3?win(t,1930.89,1936.88,1.1)+win(t,1941.85,1944.21,.9)
    :j===6?win(t,1841.66,1846.92,.95):0
 disk(x,y,(10.7+selected*5.21)*u,col)
 const l=j===6?1824.61:a+.25
 name(t,j,x+dx,y+dy,62,l,l+.827)
}
function wander(t){
 if(t>1387.97)return
 const q=E(t,1383.58,1386.17)
 // The eraser first climbs to D, then rubs over the branch below the axis.
 const path='M 1094 232 q 41 -5 23 38 C 1097 303 1172 304 1130 359 S 1162 390 1154 443'+
       ' Q 1141 518 1063 568 Q 992 562 942 516'
 const p=ramp(t,1366.98,1369.93)
 scope(1-q,()=>ink(path,light,4.83,p))
}
function stamp(t){
 // No question mark is added in anticipation: MacKay puts it here at
 // 1701 while asking the distance to J.
 const print=1-E(t,1750.69,1754.3)
 const p=E(t,1684.64,1686.71)
 const h=1-E(t,1772.16,1777.13)
 if(h<.001)return
 scope(h,()=>{
   const curve=[[1349,346],[1402,321],[1332,249],[1405,239]]
   ink('M1348 347 C1420 328 1337 304 1384 283 S1344 265 1404 237',G,4.49,p)
   if(p>.97)along(1389,245,1406,236,1,G,4.1,1,15)
   disk(1414,226,11.52*p,amber)
   const q=[[1407,217],[1376,177],[1326,138],[1293,153]]
   scope(print,()=>{
     clause(t,1503,280,50,[['@lcCount8',1688.97,1689.71],['flips',1689.69,1691.84]],1,0)
     scope(1,()=>{c.setLineDash([7,12]);fly(q,E(t,1699.74,1701.28),Y,3.72,17)})
     mark('lcQm',1487,151,55,t,1701.13,1702.25,1-E(t,1734.18,1735.56))
     clause(t,1467,151,50,[['@lcCount9',1735.72,1736.42],['flips',1736.51,1738.22]],1,0)
   })
 })
}
const basinTop='M 1162 308 C 1102 276 1130 103 1188 78 Q1303 18 1452 89 Q1549 147 1495 200'+
  ' Q1460 245 1393 245 Q1252 251 1162 308'
function fill(path,color,z,w=4.5,a=1){
 if(z<=0)return
 ink(path,color,w,z,a)
 if(z>.72){
   const {Path2D}=require('@napi-rs/canvas')
   scope(.14*a*E(z,.72,1),()=>{c.fillStyle=color;c.fill(new Path2D(path))})
 }
}
function basins(t){
 if(t<1750)return
 const first=win(t,1751.13,1775.76,1.07)
 const revisit=E(t,2082.99,2086.19)
 const loss=1-E(t,2104.68,2109.59)
 scope(loss,()=>{
  fill('M 1162 313 Q1354 214 1499 252 Q1559 292 1522 378 Q1420 466 1240 406 Q1175 396 1162 313',G,
       E(t,1751.08,1754.67),4.75,first)
  fill(basinTop,Y,Math.max(E(t,1753.31,1756.7)*first,revisit),4.84,Math.max(first,revisit))
  // He outlines the lower, inverted basin while describing the symmetry.
  if(t>=2088){
    c.save();c.translate(1920,890);c.rotate(Math.PI)
    fill(basinTop,Y,E(t,2096.32,2099.24),4.84)
    c.restore()
  }
 })
}
function newQ(t){
 if(t<1816||t>=1873.04)return
 scope(1-E(t,1868.08,1873.04),()=>{
  fly([[1252,184],[1260,224],[1190,299],[1127,327]],E(t,1817.93,1820.44),Y,4.64,19)
  disk(1117,331,9*E(t,1819.85,1820.66),amber)
  ink('M1107 335 q -14 32 -26 16 q -14 -17 -27 16',V,5.25,E(t,1833.16,1834.43))
  along(1063,354,1054,370,E(t,1834.17,1834.78),V,4,1,14)
  const r=E(t,1834.72,1835.62)
  if(r>0)ink('M 1070 396 C1043 422 1001 409 1009 374 C1016 338 1077 345 1075 381',V,3.85,r)
 })
}
function anti(t){
 if(t<1936.52||t>2007.18)return
 scope(1-E(t,2003.71,2007.18),()=>{
   ink('M 1342 375 C 1322 411 1372 426 1343 469 C1306 512 1369 547 1321 569 Q1271 607 1243 607',G,5.1,E(t,1936.91,1938.95))
   along(1264,599,1242,609,E(t,1938.82,1939.26),G,4.84,1,17)
   disk(1229,613,9.33*E(t,1939.1,1939.49),amber)
   fly([[1216,617],[1191,746],[904,681],[855,662]],E(t,1939.45,1941.52),C,5.08,21)
 })
}
function aleph(t){
 if(t<2055)return
 const x=844,y=312
 const p=E(t,2059.72,2061.51)
 image(t,7,x,y,19,2058.39,2059.36)
 ink('M 781 243 h126 v138 h-126 Z',W,3.94,p)
}
function state(t,x,y,s,alpha=1){
 if(alpha<.001)return
 scope(alpha,()=>view(x,y,s,()=>{
  basins(t);axes(t)
  for(let j=0;j<7;j++)dotAt(t,j)
  if(t<1387)wander(t)
  if(t>=1683&&t<=1778)stamp(t)
  newQ(t);anti(t);aleph(t)
 }))
}
function draw(t){state(t,950,445,1)}
module.exports={state,draw}
