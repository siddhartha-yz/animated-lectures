'use strict'
// The two arithmetic-coding worlds on the board. Heights for the first
// alphabet are measured from p.20; no numerical probability is specified.
// The coin drawing locally calls the .99 interval a (the opposite labelling
// to the initial sampler) and the lecturer says ab, aab: follow the board.
const S=require('./b-world.cjs'),{bits}=require('./b-coin.cjs')
const {E,mix,win,c,scope,letters,under,underline,row,dot,layout,paint,rule,line,boundary,partitions,pin,box,ink,C,W,G,Y,T,V,R,O,B,P,brace}=S
function idea(t){
 const q=E(t,1215.40,1221.59)
 const v=E(t,1229.83,1235.24)
 const x=mix(901,503,v),y=173
 // Reconstruct the paired partitions shown on the second window.
 partitions(t,x,y,573,true,1215.40)
 partitions(t,1253,y,573,false,1231.13)
 const p=E(t,1223.26,1227.04)
 const j=mix(311,461,p)
 pin(t,x,j,1217.58,1221.65)
 if(v>.001)pin(t,1253,461,1234.21,1236.66)
 const r=win(t,1236.58,1255.74,.78)
 if(r>.001)dot('qm',944,454,106,t,1236.83,1238.25,r)
 underline(t,x+77,794,161,1243.32,1245.28,C,4,win(t,1243.32,1248.26,.72))
}
const src=[.429,.166,.110,.295],symbol='abcd',pal=[C,Y,G,V]
const top=98,height=695
function level(t,x,sx=1){
 const y=top, span=height
 const w1=141*sx,w2=112*sx
 let base=top
 const selected=win(t,1284.01,1294.01,.73)+win(t,1317.38,1344.77,.87)
 const xpos=x+w1
 for(let i=0;i<4;i++){
  const h=src[i]*height,lo=1258.48+.73*i
  boundary(t,x,base,w1,h,lo,lo+.67,pal[i])
  dot(symbol[i],x+w1/2,base+h/2,Math.min(h*.72,91*sx),t,lo+.21,lo+.99)
  let sub=base
  for(let j=0;j<4;j++){
    const step=src[j]*h,a=1261.21+.76*i+.22*j
    const mid=sub+step*.5
    boundary(t,xpos,sub,w2,step,a,a+.55,pal[j])
    if(step>29)dot(symbol[j],xpos+w2/2,mid,Math.min(58*sx,step*.76),t,a+.14,a+.72)
    if(i===0&&j===2){
     const right=xpos+w2
     box(xpos,sub,w2,step,G,.32*selected)
     const z=E(t,1283.92,1286.98)
     for(const yy of [sub,sub+step])rule(t,right+5,yy,right+80,yy,1283.63,1284.88,G,2.8)
     rule(t,right+53,sub+step/2,right+53,sub+2,1284.36,1285.17,G,2.4,1,8.4)
     rule(t,right+53,sub+step/2,right+53,sub+step-2,1284.53,1285.34,G,2.4,1,8.4)
     const f=row(t,right+307,mid,72,[['lp',1285.62,1286.82],['xx',1286.68,1287.50,.03],
       ['eq',1287.47,1288.17],['ac',1288.17,1289.69],['rt',1289.72,1290.43,.06]],.17)
     under(t,f[3],1290.73,1292.93,G,.70,win(t,1290.73,1293.97,.41))
     if(t>1317.18)scope(1-E(t,1342.39,1344.42),()=>{
      const p=E(t,1326.86,1332.63)
      pin(t,right-1,mid,1317.52,1319.84,R,1,-1)
      underline(t,f[3].x,mid+59,91,1322.77,1324.96,G,4)
      rule(t,f[3].x,mid+74,f[3].x,mid+173,1325.6,1327.77,G,4,1,16)
      dot('ac',f[3].x-34,mid+248,95,t,1328.44,1331.65)
      dot('dots',f[3].x+61,mid+256,71,t,1331.78,1333.42)
     })
    }
    sub+=step
  }
  base+=h
 }
 for(let j=0;j<2;j++)dot(j?'one':'zero',x-68,top+j*span,62,t,1264.54+.90*j,1265.38+.90*j)
}
function bent(t,x,show=true){
 const y=top,w=156
 const bottom=y+height
 // A 1 percent strip is truly 1 percent. Stretch only the inset drawn to the right.
 const coarse=height*.99
 const active=1-E(t,1344.27,1348.33)
 boundary(t,x,y,w,coarse,1294.18,1296.47,C)
 dot('ab0',x+w*.5,top+coarse*.5,90,t,1294.51,1296.18)
 const focus=win(t,1299.91,1302.66,.61)
 boundary(t,x,top+coarse,w,height-coarse,1299.83,1301.79,Y)
 box(x,top+coarse,w,height-coarse,Y,focus)
 const z=E(t,1296.33,1298.73)
 for(let r of [-1,1])rule(t,x-34,y+.5*coarse,x-34,y+.5*coarse+r*.5*coarse,1296.14,1298.57,C,3.8,1,17)
 dot('n99',x-155,y+.5*coarse,77,t,1296.58,1298.78)
 dot('ab1',x+71,bottom+55,70,t,1300.05,1301.75)
 dot('r01',x-155,bottom,77,t,1300.44,1301.94)
 rule(t,x-81,bottom,x-6,bottom-3,1300.38,1301.89,Y,3.6,1,14)
 if(!show)return
 scope(active,()=>{
  const low=bottom-6.95
  const bands=[['ab',low*.99+top*.01,low,550,1305.80,1311.26],['aab',top+height*.99**3,top+height*.99**2,278,1311.80,1316.24]]
  const u=E(t,1302.11,1306.91)
  for(let [k,b,e,ty,lo,hi] of bands){
   const right=x+w+274,target=ty+51
   const z=E(t,lo,hi-2.33)
   if(z<=0)continue
   box(x,b,w,e-b,O,.93*z)
   for(let j=0;j<2;j++)rule(t,x+w,j?e:b,right,j?target:ty-51,lo,hi-1.68,O,2.9,.9)
   boundary(t,right,ty-51,162,102,lo+1.07,hi-1.16,O)
   dot(k,right+81,ty,74,t,hi-2.26,hi-.22)
  }
 })
}
function random(t){
 const x=1026,v=E(t,1352.12,1357.25)
 letters('random bits',479,173,75,W,t,1353.57,1355.69)
 const q=E(t,1355.38,1357.50),j=E(t,1372.13,1376.94),k=E(t,1378.22,1378.95),l=E(t,1378.95,1379.62)
 row(t,479,309,100,[['n0',1355.64,1356.72],['n1',1356.71,1357.62]],.72)
 rule(t,479,400,479,532,1358.00,1360.34,G,4,1,22)
 dot('u',479,611,98,t,1360.08,1361.95)
 // Split all the candidate intervals together, one binary digit at a time.
 // No particular bit string has been asserted, so no branch is privileged.
 for(let i=0;i<9;i++){
  const lev=i===0||i===8?-1:i===4?0:i%2===0?1:2
  const a=lev<0?1361.52:[1374.55,1378.24,1379.03][lev]
  const b=lev<0?1363.18:[1377.75,1378.86,1379.75][lev]
  const y=top+height*i/8
  rule(t,x,y,x+(lev<0?169:lev===0?153:lev===1?126:96),y,a,b,lev<0?W:lev===0?T:lev===1?Y:V,lev<0?4.8:3.9)
 }
 rule(t,x,top,x,top+height,1361.61,1365.49,W,3.6)
 dot('zero',x-73,top,66,t,1362.37,1363.73)
 dot('one',x-73,top+height,66,t,1363.78,1364.98)
 const d=win(t,1364.21,1373.37,.75)
 pin(t,x,top+height*.5,1364.21,1366.31,R,d)
 rule(t,1191,391,1375,391,1381.06,1383.11,G,4,1,17)
}
function worlds(t){
 const v=E(t,1266.45,1272.83)
 const u=E(t,1348.39,1353.09)
 scope(1-E(t,1342.97,1347.02),()=>level(t,mix(410,185,v)))
 // Second board begins with a. Enter the two axes even before the probabilities are discussed.
 scope(win(t,1258.53,1294.41,1.27),()=>{
  rule(t,1162,105,1559,105,1258.53,1259.92,W,3.8)
  dot('ab0',1359,438,107,t,1259.05,1260.13)
  rule(t,1162,792,1559,792,1261.55,1263.09,W,3.8)
 })
 if(t>1294.05)bent(t,mix(1207,1438,u))
 if(t>1353.32)random(t)
}
function efficiency(t){
 const reset=E(t,1388.20,1394.85)
 scope(1-E(t,1391.31,1394.89),()=>worlds(t))
 const q=E(t,1402.66,1407.96)
 const x=mix(959,1299,q),y=383
 const p=row(t,x,y,114,[['h2',1392.27,1397.52]])
 scope(win(t,1397.11,1402.94,1),()=>{
  row(t,966,635,93,[['approx',1397.12,1397.70],['n01',1397.71,1399.01]],.22)
 })
 bits(t,489,285,21,1402.91,1405.15,0)
 dot('n32',489,386,119,t,1403.72,1405.54)
 letters('bits per coin toss',489,558,63,W,t,1405.94,1409.71)
 underline(t,x,y+104,444,1409.98,1411.37,V,4,win(t,1409.98,1414.78,.74))
 letters('AC method',1299,152,64,G,t,1412.78,1416.05)
 letters('bits',1098,558,63,W,t,1416.44,1419.03)
 letters('per',1217,558,63,W,t,1421.82,1424.71)
 letters('coin',1341,558,63,W,t,1425.20,1427.71)
 letters('toss',1476,558,63,W,t,1427.81,1430.56)
 row(t,1299,743,79,[['h2',1430.04,1430.95],['lt',1430.97,1431.74],['n1',1431.79,1432.64]],.21)
 underline(t,489,465,145,1432.64,1435.09,O,4,win(t,1432.64,1439.26,.48))
 underline(t,1299,805,460,1435.41,1437.53,V,4,win(t,1435.41,1441.01,.60))
}
function draw(t){
 if(t<1261.02)scope(1-E(t,1257.01,1260.29),()=>idea(t))
 if(t>1258.43&&t<1387.78)worlds(t)
 if(t>=1387.78)efficiency(t)
}
module.exports={draw}
