// MacKay, 09 · 829.10–1461.35. Absolute times, including all chalk and erasure sounds.
const S=require('./ink.cjs')
const {W,C,Y,R,G,V,O,B,T,c,mix,E,win,scope,mark,local,slip,ink,letters,along,slant,line,row,layout,paint,under,disk}=S
const F=require('./feedback.cjs')
const A=require('./gauss.cjs')
const B9=require('./bayes.cjs')
const M=require('./motives.cjs')
const D={...require('./erasure.cjs').data,...F.data,cap:['C',G],rate:['R',Y],...A.data,...M.data,...B9.data,
 root:'\\sqrt{2\\pi\\sigma^2}',root2:'\\sqrt{\\phantom{2\\pi\\sigma^2}}',twoPi:'2\\pi',sig2:['\\sigma^2',Y],index:['n',G],Nlo:['n=1',G],xG:['x',G],lbr:['\\big\\{',G],rbr:['\\big\\}',G],
}
async function init(){await S.init(D)}
function draw(t) {
 if(t<830.70)F.closing(t)
 if(t<895.50)A.profile(t)
 if(t>=882.14&&t<1136.81)M.draw(t)
 if(t>=1135.09&&t<1206.52)normal(t)
 if(t>=1204.32&&t<1416.32)walk(t)
 if(t>=1414.01)B9.draw(t)
}
module.exports={init,draw}
function normal(t) {
 const m=E(t,1145.36,1148.71),k=E(t,1164.38,1167.73),z=E(t,1190.86,1194.72)
 const beta=E(t,1203.10,1206.49)
 scope(1-beta,()=>{
   const x=960-225*m+225*k,y=409-190*k
   const y2=y+6
   const u=x-363+87*z
   const xx=x+311+176*z
   row(t,u,y2,95,[['mu',1135.18,1136.06],['comma',1136.19,1136.44],['sigma',1136.59,1137.62]],.11)
   along(x-174,y,x+134,y,E(t,1137.89,1138.78),W,5.3,1-z,24)
   const b=layout(xx,y,95,[['lbr',1138.95,1139.88],['xn',1140.24,1141.77],['rbr',1141.89,1142.59]],.04)
   paint(t,b)
   mark('Npop',b[2].r+32,y-67,62,t,1142.60,1143.65,1-z)
   mark('Nlo',b[2].r+67,y+66,55,t,1143.76,1145.07,1-z)
   const nh=win(t,1149.53,1152.56),lh=win(t,1152.32,1157.06)
   slant(b[2].r+32,y-29,58,t,1150.65,1151.26,G,nh)
   slant(b[1].x+26,y+59,55,t,1152.84,1153.27,G,lh)
   scope(1-E(t,1164.29,1165.92),()=>{
     mark('Npop',1521,313,92,t,1148.86,1149.85)
     const r=row(t,1521,510,77,[['n',1151.26,1151.91],['eq',1152.02,1152.38],['one',1152.45,1152.99],['dots',1153.04,1153.93],['Npop',1154.00,1154.76]],.09)
     under(r[0],t,1155.06,1157.79,C)
     under(r[4],t,1157.72,1160.63,G)
   })
   if(t>1167.20){
     const size=95,ys=620
     const p=row(t,311,ys,size,[['ppl',1170.37,1173.51],['eq',1173.73,1174.17]],.22,0)
     const cx=p[1].r+226
     mark('one',cx,ys-71,83,t,1174.33,1174.93)
     along(cx-177,ys,cx+177,ys,E(t,1174.96,1175.61),W,4.9)
     mark('root2',cx,ys+96,90,t,1175.76,1177.19)
     row(t,cx+37,ys+109,79,[['twoPi',1177.08,1177.74],['sig2',1177.83,1178.97]],.06)
     const ex=cx+241
     S.at('e',ex,ys,size,t,1179.03,1179.58)
     // The exponent's n is written after the denominator. Make room for it
     // between x and the minus sign as he reaches back up with the chalk.
     const p2=E(t,1185.79,1186.66),x2=ex+231,y2=ys-131
     S.at('minus',ex+74,y2,61,t,1179.67,1180.12)
     let q=row(t,x2,y2-49,62,[['lp',1180.39,1180.70],['xG',1180.70,1181.03],['minus',1181.05,1181.37,1,.11+.41*p2],['mu',1181.43,1182.07],['rp',1182.15,1182.57]],.054)
     mark('index',q[1].r+11,y2-29,39,t,1186.41,1187.46)
     mark('two',q.at(-1).r+14,y2-82,41,t,1182.78,1183.22)
     along(x2-120,y2,x2+144,y2,E(t,1183.23,1183.74),W,3.6)
     row(t,x2+9,y2+51,62,[['two',1183.85,1184.49],['sig2',1184.58,1185.76]],.06)
   }
   if(t>1190.71){
     letters('Infer',x-562,y2,81,Y,t,1191.21,1192.42)
     letters('given',x+81,y2,76,W,t,1194.99,1196.33)
     const v=E(t,1195.63,1198.77)
     let q=[[xx,y2+87],[xx-102,y2+180],[u+89,y2+175],[u,y2+87]]
     S.curve(q,Y,4.7,1,v)
     S.tip(q,Y,20,E(v,.97,1),v)
   }
 })
}
function walk(t){
 if(t<1227.31)first(t)
 // Keep the prediction axis: collapse heights, then spread the two worlds apart.
 if(t>1221.33&&t<1226.91)bridge(t,1221.33,1226.86,false)
 if(t>1265.21&&t<1268.88)bridge(t,1265.21,1268.85,true)
 if(t>1309.96&&t<1314.05)bridge(t,1309.96,1314.03,false)
 if(t>1221.43&&t<1268.21)world(t)
 if(t>1266.55&&t<1313.72)second(t)
 if(t>1310.72&&t<1355.05)world(t,true)
 if(t>1350.41)predictions(t)
 if(t>=1349.01&&t<1354.53)zoom(t)
}
function bridge(t,a,b,back){
 const alpha=win(t,a,b,(b-a)*.25),r=E(t,a+(b-a)*.30,b-(b-a)*.30),u=back?1-r:r
 const x=mix(1388,1634,u),y=mix(762,326-96*E(t,1252.38,1256.22),u)
 along(mix(158,390,u),y,x,y,1,W,3.8,alpha,16)
 mark('x',x+mix(42,73,u),y,mix(56,75,u),t,-1,0,alpha)
}
function first(t) {
 const p=E(t,1213.12,1215.49),out=E(t,1220.85,1223.33)
 scope(1-out,()=>{
  A.axis(t,{age:1204.33})
  for(let [i,[m,s]] of A.mixed.entries()){
    const [m1,s1]=A.shift[i]||[m,s]
    A.density(mix(m,m1,p),mix(s,s1,p),A.colors[i],{alpha:i===6?1-p:1,progress:E(t,1206.26+i*.52,1208.20+i*.52)})
  }
  A.key(t,A.mixed,1206.65,1-E(t,1212.48,1213.93))
  A.key(t,A.shift,1214.15,E(t,1214.40,1215.50))
 })
}
function world(t,reprise=false) {
 const show=reprise?E(t,1312.02,1313.70):E(t,1223.59,1226.39)
 const erase=reprise?1-E(t,1349.31,1351.05):1-E(t,1265.25,1266.62)
 scope(show*erase,()=>{
   const m=E(t,1252.38,1256.22)
   const ax=390,ay=689+49*m
   const x1=1634
   const inked=1-E(t,1320.38,1323.10)
   let u=win(t,1231.68,1236.40),v=win(t,1236.11,1238.75)
   const p=E(t,1248.44,1249.77)
   // The data and parameter lines look alike until the slanted sigma axis.
   along(ax,ay,x1,ay,E(t,1223.60,1225.36),C,4+u*3.7,1,18)
   mark('mu',x1+78,ay,75+12*win(t,1245.58,1248.83),t,1225.25,1226.12)
   scope(inked,()=>{
     const y=326-96*m
     along(ax,y,x1,y,1,W,4+v*3.7,E(t,1225.74,1226.38),18)
     mark('x',x1+73,y,75+12*win(t,1241.33,1243.95),t,1225.78,1226.39)
     mark('index',x1+109,y+25,45,t,1248.55,1249.62)
     letters('Data',551,y-114,63,W,t,1226.56,1228.04,1-E(t,1251.94,1253.49))
     slant(x1+73,y+66,89,t,1241.52,1242.42,W,win(t,1241.52,1244.09))
     slant(x1+78,y+66,105,t,1249.78,1250.68,G,win(t,1249.50,1252.53))
   })
   letters('Hypothesis space',746,ay-107,63,C,t,1222.75,1225.46,1-E(t,1251.75,1253.67))
   slant(x1+78,ay+73,96,t,1245.61,1246.32,C,win(t,1245.58,1248.83))
   along(ax,ay,145,113,E(t,1254.88,1257.49),Y,4.6,1,19)
   mark('sigma',129,217,75,t,1257.27,1258.52)
   slant(129,271,83,t,1260.67,1261.43,Y,win(t,1260.43,1263.40))
   slant(x1+78,ay+63,86,t,1260.11,1260.90,C,win(t,1259.97,1262.63))
   if(reprise){
     // p.28 has six actual dots on each sweep, in contrast to the plots.
     const hits=[1314.42,1314.98,1315.57,1316.10,1316.74,1317.38]
     for(let i=0;i<6;i++){
       const [x,y]=[490+181*i,ay-110],h=win(t,1324.08+i*.32,1325+i*.32,.34)
       const big=i===4?win(t,1338.49,1349.52):0
       disk(x,y,(10.6+6.6*h+4*big)*E(t,hits[i]-.24,hits[i]+.25),A.colors[i])
       const j=1327.18+i*.58
       disk(977-i*30,ay-49-79*i,(10.6+6.6*win(t,1330.27+i*.19,1331.29+i*.19,.37))*E(t,j,j+.40),Y)
     }
     const p=[[1217,605],[1227,518],[1244,477],[1331,431]],f=E(t,1340.04,1341.83)
     S.curve(p,T,4.7,1,f)
     S.tip(p,T,18,E(f,.96,1),f)
     along(1093,399,1656,399,E(t,1342.14,1342.84),W,4,1,18)
     mark('x',1715,399,63,t,1342.78,1343.29)
     const q=E(t,1343.44,1344.87)
     A.density(1,1,T,{cx:1308,y:399,ux:63,uy:516,start:-3.37,end:5.35,progress:q,fill:.18*E(t,1344.99,1346.24)})
     for(let i=0;i<7;i++){
       let x=1367+(i-3)*26,u=(x-1308)/63,y=399-516*A.pdf(u,1,1)
       const a=1344.33+i*.15
       along(x,y+7,x-17,395,E(t,a,a+.26),T,2.2,.67)
     }
   }
 })
}
function second(t){
 const show=E(t,1267.40,1268.81),p=E(t,1294.56,1296.79),z=E(t,1309.99,1311.56)
 scope((1-z)*show,()=>{
  A.axis(t,{})
  const dwell=A.shift.map((_,i)=>Math.max(win(t,1269.34+i*.57,1270.75+i*.57),win(t,1286.76+i*.55,1288.11+i*.55)))
  const dwell2=A.spread.map((_,i)=>win(t,1305.65+(6-i)*.42,1306.72+(6-i)*.42))
  for(let [i,[m,s]] of A.spread.entries()){
    const [m0,s0]=A.shift[i]||[m,s],h=dwell[i]||0,j=dwell2[i]
    const x=mix(m0,m,p),sd=mix(s0,s,p)
    A.density(x,sd,A.colors[i],{alpha:i===6?p:1,width:5.2+2.8*(h+j),fill:(h+j)*.19})
    if(h||j)disk(758+100*x,762-A.pdf(x,x,sd)*840,(h+j)*10.5,A.colors[i])
    if(t>1286&&t<1292)along(758+100*x,762-A.pdf(x,x,sd)*840,758+100*x,762,h,A.colors[i],3.1,h)
  }
  A.key(t,A.shift,1266.97,1-E(t,1294.02,1295.26),{highlight:dwell})
  A.key(t,A.spread,1295.96,E(t,1295.80,1296.91),{highlight:dwell2})
  const same=win(t,1275.72,1279.15)
  const same2=win(t,1301.28,1305.59)
  for(let i=0;i<7;i++){
    if(i<6)slant(1720,259+i*92,51,t,1276.12+i*.20,1276.62+i*.20,Y,same)
    slant(1550,259+i*92,61,t,1301.82+i*.19,1302.35+i*.19,C,same2)
  }
  mark('gSigma',774,212,72,t,1290.44,1292.44,1-E(t,1293.75,1294.97))
  mark('gMu',1053,213,72,t,1302.36,1304.27,1-z)
 })
}
function zoom(t){
 const z=E(t,1350.87,1353.02)
 const y=mix(399,730,z),x=mix(1656,1113,z)
 const o={cx:mix(1308,615,z),y,ux:mix(63,78,z),uy:mix(516,757,z),start:mix(-3.37,-6,z),end:mix(5.35,6,z)}
 scope(win(t,1349.01,1354.52,1.26),()=>{
  along(mix(1093,147,z),y,x,y,1,W,4,1,18)
  mark('x',x+mix(59,42,z),y,mix(63,56,z))
  A.density(1,mix(1,1.2,z),S.rgb(T,Y,z),o)
 })
}
function predictions(t) {
 const m=E(t,1352.62,1354.31),b=E(t,1366.81,1371.17),out=E(t,1413.09,1416.23)
 scope(m*(1-out),()=>{
  const x=1502,y=699
  const focus=A.mixed.map((_,i)=>win(t,1359.81+i*.7,1361.25+i*.7))
  scope(1-E(t,1366.38,1369.11),()=>{
    const born=1353.97
    along(1236,y,1788,y,E(t,born,born+1.42),C,3.7,1,16)
    along(x,y,x,133,E(t,born+.26,born+1.67),Y,3.7,1,16)
    mark('sigma',x,87,59,t,born+1.63,born+2.16)
    mark('mu',1821,y,58,t,born+1.55,born+2.24)
    for(let i=-3;i<=3;i++){
      const a=E(t,born+1.67+i*.13,born+2.58+i*.13)
      line(x+i*73,y,x+i*73,y+13,C,3,a)
      S.label(String(i).replace('-','−'),x+i*73,y+56,37,W,a)
    }
    for(let i=1;i<=2;i++){
      const b=E(t,born+1.77+i*.16,born+2.5+i*.16)
      line(x-13,y-225*i,x,y-225*i,Y,3,b)
      S.label(String(i),x-41,y-225*i,37,W,b)
    }
    for(const [i,[mu,s]] of A.mixed.entries()){
       const a=E(t,1356.17+i*.42,1356.96+i*.42)
       disk(x+73*mu,y-225*s,(11.5+7*focus[i])*a,A.colors[i])
    }
  })
  const opt={cx:mix(615,758,b),ux:mix(78,100,b),uy:mix(757,840,b),y:mix(730,762,b)}
  A.axis(t,opt)
  const h=A.mixed.map((_,i)=>win(t,1398.23+i*.91,1400.26+i*.91))
  for(const [i,[mu,s]] of A.mixed.entries()){
     let hi=focus[i]+h[i]
     A.density(mu,s,A.colors[i],{...opt,progress:i===2?1:E(t,1351.57+i*.48,1353.86+i*.48),width:5.4+2.3*hi,fill:.13*hi})
  }
  A.key(t,A.mixed,1369.62,b,{highlight:h})
  if(t>=1375.58)A.points(t)
  if(t>=1402.10){
    const v=E(t,1402.14,1405.11)
    for(let [i,xx] of A.samples.entries()){
      const x=758+100*xx
      along(x,762-.725*840+18,x,762,v,C,2.5,.79)
      disk(x,762,5.7*v,C)
    }
  }
 })
}
