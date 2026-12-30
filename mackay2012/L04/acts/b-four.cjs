'use strict'
const S=require('./b-ink.cjs')
const {W,E,mix,win,scope,swipe,trace,line,brace,rect,disk,ink,smooth,label,say,put,write,symbols,probs,lengths,bits,baseys:ys,letter,A,Y,G,R,L,T,O,table}=S
const P=[1178.86,1182.63,1184.97,1186.21]
const product=[1192.05,1195.34,1198.77,1202.33]
const end=[1195,1198.44,1201.91,1205.62]
const lens=[1,2,3,2]
function expected(t,x){
 const expand=E(t,1187.62,1191.12),fold=E(t,1238.28,1241.37)
 const r=expand-fold
 const sx=mix(x-157,174,r)
 put('L',sx,750,82,t,1166.64,1167.92)
 put('eq',sx+99,750,75,t,1168.51,1169.17)
 put('L4',mix(x+81,1642,r),750,81,t,1169.47,1172.07)
 scope(1-E(t,1236.99,1238.27),()=>{
   for(let i=0;i<4;i++){
    const a=product[i],d=(end[i]-a)
    const cx=471+i*280
    if(i)put('plus',cx-141,750,61,t,a-.4,a+.01)
    put('p'+i,cx-75,750,73,t,a,a+.42*d)
    put('mul',cx,750,57,t,a+.43*d,a+.64*d)
    put('l'+lens[i],cx+69,750,67,t,a+.64*d,a+d)
   }
   put('eq',1485,750,75,t,1191.05,1191.72)
   swipe(1642,827,199,G,smooth(t,1206.04,1207.19))
 })
}
function source(t){
 const f=1-E(t,1237.25,1241.37)
 scope(f,()=>{
  for(let i=0;i<4;i++){
   const y=ys[i],u=P[i]
   put('p'+i,1074,y,79,t,u,u+.82)
   const p=smooth(t,u+.59,u+1.17)
   trace(982,y,810,y,Y,p,4,17)
   const light=win(t,product[i]-.22,end[i]+.2,.42)
   if(light)rect(1074,y,104,116,Y,14,light,3.3)
  }
  say('Lengths',1476,85,57,G,t,1212.22,1214.42)
  for(let i=0;i<4;i++)
   put('l'+lens[i],1476,ys[i],78,t,[1214.75,1215.81,1216.98,1218.13][i],[1215.42,1216.67,1217.79,1219.24][i])
 })
}
function selection(t,x){
 const starts=[1263.18,1267.03,1268.94,1270.37]
 const stops=[1266.54,1268.68,1270.24,1273.98]
 const word=[2,0,0,1]
 for(let i=0;i<4;i++){
   const u=win(t,starts[i]-.59,stops[i]+.09,.25)
   if(u){
    rect(x,ys[word[i]],293,110,L,20,u)
    swipe(1285+i*79,222,57,L,1,u)
   }
 }
}
function groups(t){
 const X=j=>1021+98*j
 const encoded='0101100'
 const phase=win(t,1242.81,1375.21,2.31)
 scope(phase,()=>{
  bits(t,'caab',1403,171,103,1243.31,1245.59,.767)
  put('fc',1131,171,99,t,1256.61,1257.41)
  put('lp',1207,171,90,t,1257.46,1257.78)
  put('rp',1602,171,90,t,1259.5,1260.17)
  put('eq',898,355,87,t,1260.35,1261.18)
  const ts=[1263.12,1264.13,1265.32,1267.09,1268.96,1270.61,1272.17]
  bits(t,encoded,X(0),355,105,ts,.85,98/105,0)
  const k=win(t,1310.26,1314.81,.67)
  if(k)swipe(X(.5),415,171,L,k,k,4)
  const v=win(t,1319.08,1329.75,.75)
  if(v)swipe(X(4),415,263,L,v,v,4)
  const w=win(t,1329.9,1332.62,.51)
  if(w)swipe(X(6),415,65,L,w,w,4)
  const group=(ch,x,n,a,b)=>{
    const q=smooth(t,a,a+.5)
    if(n>1&&q)brace(x,420,(n*98-28)*q,24,A,q)
    put(ch,x,514,85,t,n===1?a:a+.58,b)
  }
  group('c',X(1),3,1315.72,1317.62)
  group('a',X(3),1,1331.8,1332.46)
  group('a',X(4),1,1332.86,1333.64)
  group('b',X(5.5),2,1335.28,1337.24)
  const alt=smooth(t,1340.54,1342.47)
  if(alt)trace(X(2.35),595,X(2.35),692,W,alt,3.8,15)
  put('a',X(3),690,85,t,1344.89,1345.77)
  const a=smooth(t,1347.33,1348.71)
  if(a)brace(X(4.5),591,171*a,19,O,a)
  put('d',X(4.5),690,85,t,1349.44,1350.61)
  scope(E(t,1351.19,1353.38),()=>{
   put('d0',X(6),690,78)
   for(let j=0;j<3;j++)disk(X(6)+73+j*21,710,4.9,W)
  })
 })
}
function collide(t){
 const v=1-E(t,1411.61,1416.94)
 scope(v,()=>{
  const y1=259,y2=565
  // He says and starts to write 010 before correcting dc to 10 010.
  const z=E(t,1381.93,1383.15)
  const unit=96,start=1292
  function digits(y,a){
   return bits(t,'10010',start,y,105,a,.6,unit/105,0)
  }
  bits(t,'dc',1083,y1,98,1375.61,1377.73,.79)
  trace(1184,y1,1232,y1,W,smooth(t,1378.21,1379.41),3.4,13)
  scope(1-z,()=>bits(t,'010',start,y1,105,1379.5,1381.67,unit/105,0))
  digits(y1,[1383.96,1384.61,1385.13,1385.82,1386.56])
  bits(t,'abd',1048,y2,98,1394.36,1396.44,.77)
  trace(1184,y2,1232,y2,W,smooth(t,1397.24,1398.22),3.4,13)
  digits(y2,[1398.89,1399.97,1400.74,1401.94,1402.49])
  write(t,839,y1,77,[['x',1404.95,1405.77],['eq',1405.77,1406.18]],.13)
  write(t,839,y2,77,[['y',1406.41,1407.08],['eq',1407.08,1407.53]],.13)
  for(let i=0;i<2;i++){
   const y=i?y2:y1
   const splits=i?[1,2,2]:[2,3]
   let u=0
   for(let n of splits){
    const p=smooth(t,(i?1402.96:1387.16)+u*.116,(i?1403.59:1388.11)+u*.116)
    if(p)brace(start+(u+(n-1)/2)*unit,y+64,(n*unit-24)*p,27,A,p)
    u+=n
   }
  }
  const compare=E(t,1408.18,1410.53)
  if(compare){
   for(let j=0;j<5;j++){
    const x=start+j*unit
    const p=smooth(t,1408.33+j*.28,1409.06+j*.28)
    if(p)line(x,404,x,404+91*p,['1','0','0','1','0'][j]==='1'?Y:A,4,p)
   }
  }
  write(t,1224,767,67,[['c4',1409.12,1409.61],['lp',1409.55,1409.83],['x',1409.87,1410.04],['rp',1410.08,1410.19],
    ['eq',1410.21,1410.59],['c4',1410.58,1410.96],['lp',1410.96,1411.09],['y',1411.08,1411.22],['rp',1411.21,1411.34]],.11)
 })
}
function draw(t){
 const move=E(t,1172.47,1176.97)
 const x=1512-560*E(t,1165.54,1169.41)-377*move-99*E(t,1238.34,1241.78)
 const s=E(t,1237.65,1241.78)
 if(t>=1163.34)scope(E(t,1166.71,1169.04),()=>symbols(t,208-67*s+377*(1-move)))
 scope(1-E(t,1443.51,1445.21),()=>{
 table(t,4,x,{sub:1})
 expected(t,x)
 if(t<1242)source(t,x)
 if(t>1243.15&&t<1257.23)scope(win(t,1244.27,1256.53,1.46),()=>{
  table(t,3,916,{w:252,sub:1,fn:g=>g.x=916})
  say('Not UD',916,749,51,R,t,1113.42,1116.26)
 })
 if(t>1240.03&&t<1376){
  selection(t,x)
  groups(t)
 }
 if(t>1374)collide(t)
 say('Not UD',x,841,52,R,t,1415.43,1417.48)
 })
}
module.exports={init:S.init,draw}
