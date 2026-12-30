// 987.6–1287 s. Blackboard 27–29. The 1/2 proposal and 1000 or 100
// steps here are answers suggested in class; do not turn them into facts.
const S=require('./ink.cjs'),{walk}=require('./b-observed.cjs'),{wheel}=require('./b-toy.cjs')
const {W,K,G,C,Y,V,R,B,O,c,E,mix,clamp,scope,slip,letters,slant,mark,line,along,ink,disk,ring,stroke,hand,win,rgb,row,layout,paint,curve,tip,local}=S
const data={
 qFrom:['P',R],qHalf:['\\left(\\frac12\\right)',C],qTen:['10',C],qEst:['\\frac{1}{1000}',Y],
 qOrder:['\\left(\\simeq\\frac{L}{\\epsilon}\\right)',O],q31:['31',Y], q10:['10',Y],q100:['100',G],qA:['400',G],qB:['500',G]
}
const left={align:'left'},right={align:'right'}
function edge(x,a,b,p,co=W){
 const y=mix(a,b,p)
 along(x,a,x,b,p,co,4.2)
}
function stars(t,cx=492,dx=35,y=135,entry=987.46,pace=.156){
 const x=j=>cx+(walk[j]-10)*dx,sy=j=>y+30*(j-1)
 const f=win(t,997.15,1002.84,.61)
 const now=clamp((t-997.77)/2.68)*20
 if(f>0)scope(f,()=>{
   for(let j=0;j<20;j++){
      const u=clamp(now-j)
      const prev=j===0?y-20:sy(j)
      along(x(j),prev,x(j+1),sy(j+1),u,C,3.55)
      if(u>0&&u<1)disk(mix(x(j),x(j+1),u),mix(prev,sy(j+1),u),8.3,Y)
   }
 })
 for(let j=1;j<=20;j++){
   const z=entry+pace*(j-1)
   wheel(x(j),sy(j),10.2,rgb(C,Y,f*E(now,j-.33,j+.2)),t,z,z+.23)
 }
}
function twenty(t){
 const move=E(t,999.88,1005.29),x=954-462*move
 // The previous two walls have the same role as these: move the walls,
 // separating the horizontal scale from the vertical time coordinate.
 const p=E(t,986.71,987.57),u=E(t,990.72,992.63)
 for(let j of [-1,1]){
   if(t<987.57){
     const X=mix(952+j*756,x+j*384,p)
     along(X,mix(142,97,p),X,mix(345,757,p),1,W,mix(6,4.2,p))
   }else if(t<1245.1)edge(x+384*j,97,757,1)
   mark(j<0?'zero':'b20',x+350*j,53,42,t,989.47,990.62)
 }
 stars(t,x)
 letters('20 iterations',x,809,57,Y,t,987.60,989.05)
 mark('bX0',x,53,48,t,994.82,996.55)
 disk(x,99,7.6*u,Y)
 const choice=[
   [0,1069.83,1074.11],[1,1069.83,1074.11],[0,1079.36,1086.1],[1,1080.24,1086.1],
   [0,1102.41,1105.86],[1,1104.28,1105.86],[0,1213.32,1217.94],[0,1220.38,1224.06],[0,1227.95,1236.66]
 ]
 for(let [j,a,b] of choice){
   const v=win(t,a,b,.73)
   if(v>0)scope(v,()=>edge(x+384*(2*j-1),97,757,E(t,a,a+.88),Y))
 }
 // The lecture theatre half-width; a constrained length mark, no new trial.
 const len=win(t,1156.63,1163.17,1.34)+win(t,1166.38,1174.02,1.29)+win(t,1184.18,1187.21,.63)+win(t,1237.39,1245.95,1.45)
 if(len>0){
   along(x-3,116,x+350,116,len,Y,3.8,len,14)
   along(x+350,95,x+350,137,len,Y,4.28,len)
 }
}
function q1(t){
 letters('Q1',1004,121,65,C,t,1005.53,1007.66)
 hand('roughly',1243,121,.79,t,1007.97,1010.63,O)
 letters('how long',1434,121,55,W,t,1017.24,1020.05,1,left)
 letters('until',1101,221,55,W,t,1020.87,1022.33,1,left)
 letters('this',1234,221,55,W,t,1022.47,1023.88,1,left)
 letters('chain',1338,221,55,W,t,1023.98,1025.87,1,left)
 letters('generates',1481,221,55,W,t,1026.48,1029.47,1,left)
 letters('a',1101,311,55,W,t,1029.57,1030.02,1,left)
 hand('good',1233,301,.80,t,1030.28,1031.74,Y)
 letters('sample',1351,311,55,W,t,1032.12,1034.45,1,left)
 letters('from',1536,311,55,W,t,1034.67,1036.29,1,left)
 mark('qFrom',1695,311,62,t,1036.61,1037.34)
 letters('?',1757,311,57,W,t,1037.43,1038.07)
 slant(1233,362,163,t,1039.2,1040.5,Y,win(t,1039.20,1046.60))
 slant(1004,179,88,t,1109.74,1110.26,C,win(t,1109.74,1119.9))
 slant(1004,179,88,t,1149.76,1151.66,C,win(t,1149.76,1161.44))
 slant(1004,179,88,t,1215,1216.51,C,win(t,1215,1224.2))
}
function q2(t){
 const down=E(t,1150.57,1155.77)*216
 letters('Q2',1004,442+down,65,C,t,1054.64,1057.61)
 letters('how long',1101,442+down,55,W,t,1058.02,1063.52,1,left)
 letters('until we hit',1101,525+down,55,W,t,1063.69,1068.91,1,left)
 letters('a',1408,525+down,55,Y,t,1069.12,1070.24)
 slant(1408,563+down,38,t,1069.91,1070.43,Y)
 letters('wall',1448,525+down,55,W,t,1070.47,1072.71,1,left)
 slant(1004,497+down,91,t,1091.79,1092.38,C,win(t,1091.75,1097.14))
 slant(1004,497+down,91,t,1102.24,1103.83,C,win(t,1102.17,1106.05))
 slant(1004,497+down,91,t,1212.22,1213.66,C,win(t,1212.22,1216.3))
 mark('q100',1713,704,85,t,1228.10,1229.70)
}
function q3(t){
 scope(1-E(t,1147.49,1150.92),()=>{
   letters('Q3',1004,673,65,C,t,1074.33,1076.67)
   letters('how long until',1101,673,55,W,t,1076.96,1084.57,1,left)
   letters('we’ve hit',1101,756,55,W,t,1084.58,1087.38,1,left)
   letters('both',1335,756,55,Y,t,1087.45,1089.41,1,left)
   letters('walls?',1468,756,55,W,t,1089.47,1091.18,1,left)
   slant(1004,728,91,t,1092.41,1092.94,C,win(t,1092.41,1097.14))
   slant(1004,728,91,t,1104.21,1105.35,C,win(t,1104.21,1106.7))
 })
}
function suggestion(t){
 const v=win(t,1163.41,1211.16,1.86)
 if(v<=0)return
 scope(v,()=>{
   mark('qHalf',1239,478,67,t,1164.24,1166.31)
   mark('qTen',1323,403,46,t,1166.38,1167.79)
   mark('approx',1431,478,71,t,1174.58,1175.39)
   mark('qEst',1609,478,66,t,1175.43,1176.75)
   slant(1609,572,157,t,1177.46,1178.86,Y,win(t,1177.33,1184.30))
 })
}
function discussion(t){
 if(t<1249)scope(1-E(t,1245.04,1246.83),()=>{
    twenty(t)
    if(t>1005)q1(t)
    if(t>1054)q2(t)
    if(t>1074&&t<1151)q3(t)
    if(t>1163&&t<1212)suggestion(t)
 })
}
function minima(t){
 // p.29 and the spoken 10+21. In the defined chain the second wall is
 // reached after 20 moves from the first. A further outward proposal stays.
 const x=j=>203+44*j,z=421
 const show=E(t,1248.28,1250.06)
 along(x(0),z,x(20),z,show,W,3.2)
 for(let j=0;j<=20;j++){
   const u=E(t,1248.39+j*.065,1248.9+j*.065)
   disk(x(j),z,5.42*u,W)
 }
 for(let k of [0,10,20])mark(k?'b'+k:'zero',x(k),z+58,43,t,1248.62,1250.14)
 const a=E(t,1250.42,1252.82),b=E(t,1259.28,1261.40)
 if(show>0)disk(x(10),z,10.9*show,C)
 const firstP=Math.trunc(a*10)
 along(x(10),z-50,x(0),z-50,a,Y,4.91,1,17)
 for(let j=1;j<=firstP;j++)disk(x(10-j),z,8.28,Y)
 if(firstP>0&&b<.012)disk(x(10-firstP),z,12.71,Y)
 const v=win(t,1257.31,1259.49,.28)
 if(v>0)disk(x(10-10*E(t,1257.56,1259.25)),z,12.71,C,v)
const second=Math.trunc(b*21)
 if(second>0){
   for(let j=0;j<=Math.min(20,second);j++)disk(x(j),z,8.32,G)
   const last=Math.min(20,second)
   disk(x(last),z,13.1,G)
 }
 const extra=win(t,1261.11,1263.81,.53)
 along(x(0),z+118,x(20),z+118,Math.min(1,1.05*b),G,4.92,1,17)
 if(extra>0)scope(extra,()=>{
   along(x(20),z,x(21.75),z,E(t,1261.11,1261.74),G,4.4,1,15)
   for(let d of [-1,1])along(x(21.75)-14,z+d*14,x(21.75)+14,z-d*14,E(t,1261.33,1261.84),R,4.4)
 })
 const one=win(t,1266.49,1270.84,1),two=win(t,1270.94,1285.34,1.09)
 letters('minimum',1267,127,57,C,t,1247.6,1249.46,1,left)
 letters('steps',1518,127,57,W,t,1249.11,1250.20,1,left)
 slant(1382,170,227,t,1250.21,1251.49,C)
 letters('to reach a wall',1267,234,53,W,t,1248.9,1252.32,1,left)
 letters('to visit both walls',1267,507,53,W,t,1255.12,1257.56,1,left)
 row(t,1416,354,58,[['q10',1251.11,1251.8],['qOrder',1251.9,1253.68]],.34)
 row(t,1416,639,58,[['q31',1256.22,1257.15],['qOrder',1257.25,1258.68]],.34)
 slant(1329,702,74,t,1265.18,1265.94,Y,win(t,1265.13,1267.67))
 scope(1-E(t,1286.41,1288.56),()=>{
 letters('about',280,242,52,W,t,1267.25,1268.70)
 mark('q100',421,242,66,t,1268.33,1269.06)
 letters('steps',569,242,52,W,t,1268.62,1269.62)
 })
 letters('another',321,676,52,W,t,1280.42,1281.65)
 mark('qA',519,676,61,t,1281.02,1281.65)
 letters('or',628,676,52,W,t,1281.49,1281.87)
 mark('qB',735,676,61,t,1281.84,1282.58)
 letters('steps',906,676,52,W,t,1282.25,1283.41)
 if(one>0)scope(one,()=>edge(x(-.88),z+152,z-173,1,Y))
 if(two>0)scope(two,()=>edge(x(20.88),z+152,z-173,1,G))
}
function questions(t){
 if(t<1249)discussion(t)
 // These walls belong to the same walk. Retain them while clearing the
 // questions, then carry them to the 21 positions of the board.
 if(t>=1245.1&&t<1291){
  const p=E(t,1245.89,1248.18)
  const fade=1-E(t,1287.81,1290.26)
  for(let d of [-1,1]){
    const x=mix(492+384*d,643+478.72*d,p)
    along(x,mix(97,248,p),x,mix(757,573,p),1,W,mix(4.2,4.31,p),fade)
  }
  if(t>1246)scope(fade,()=>minima(t))
 }
}
module.exports={data,questions,stars,twenty}
