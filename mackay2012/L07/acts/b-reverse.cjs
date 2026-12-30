// p.35, second calculation. Keep the answer from p.34 in view.
// The two thin distribution bars come from the class's own Bayes calculation.
const {W,K,Y,C,V,G,T,E,M,mix,win,pulse,ramp,mark,at,load,geom,row,layout,paint,move,along,box,
       scope,slant,ink,hand,letters,underline,fly,arc,local,line}=require('./ink.cjs')
const {ident,easy,result}=require('./b-mutual.cjs')
async function init(){
 await load({
  bh47:['0.47',V],bh26:['0.26',V],bHy:[M`H(X\mid y)`,V],bpy:['P(y)',G],bY:['y',G],
  bHh:[M`H_2\!\left(\dfrac12\right)`,V],bhz:[M`H_2\bigg(`,V],bhr:[M`\bigg)`,V],b1z:[M`\dfrac1{82}`,V],
  bzer:['(y=0)',G],bon:['(y=1)',G],bp1z:[M`\tfrac1{82}`,Y],bp81z:[M`\tfrac{81}{82}`,C],
  bp1h:[M`\tfrac12`,Y],bp2h:[M`\tfrac12`,C],bh10:[M`H_2(0.1)`,V]
 })
}
function keep(t){
 const pull=E(t,1488.83,1496.66),u=E(t,1491.37,1497.59)
 scope(1-E(t,1491.47,1495.26),()=>ident(t,false,true))
 scope(1-E(t,1488.82,1492.91),()=>easy(t))
 mark('ni',mix(518,356,u),mix(118,100,u),mix(72,68,u))
 scope(1-E(t,1491.87,1495.06),()=>{
  fly([[888,273],[1121,265],[1184,132],[1492,178]],E(t,1487.01,1490.23),V,4,17)
 })
 const x=mix(1329,404,pull),y=mix(760,805,pull),s=mix(69,60,pull)
 result(t,x,y,s,1468.02)
 // Carry the simple calculation as an exact reference, then point back at the end.
 const old=layout(518,465,64,['nq','bhy','bminus','bhyx'],.24)
 const to=layout(404,686,51,['bhy','bminus','bhyx'],.17)
 paint(t,[{...old[0],u:1-E(t,1488.59,1491.66)}])
 paint(t,to.map((v,i)=>move(old[i+1],v,E(t,1490.16,1495.5))))
 slant(x,855,291,t,1621.14,1622.84,Y)
}
function top(t){
 mark('nq',588,100,63,t,1496.52,1497.47)
 mark('bhx',780,100,64,t,1497.71,1500.25)
 mark('bminus',965,100,64,t,1503.35,1503.86)
 mark('bhxy',1240,100,64,t,1504.04,1506.74)
 ink('M 1021 162 C1025 178 1028 178 1142 178 C1214 178 1228 178 1240 201 C1251 178 1268 178 1346 178 C1457 178 1461 178 1465 162',V,3.9,ramp(t,1507.13,1509.87))
 const x=977,y=267
 mark('bsum',x,y,65,t,1511.15,1512.64)
 mark('bY',x,y+74,40,t,1512.79,1513.97)
 row(t,x+66,y,57,[['bpy',1514.09,1516.49],['bHy',1516.67,1521.84]],.19,0)
 const move=E(t,1522.18,1525.55)
 const no=layout(mix(780,400,move),mix(266,447,move),63,['bh47'])[0]
 at('bh47',no.x,no.y,no.size,t,1500.46,1502.63)
 mark('bminus',528,447,64,t,1525.11,1525.79)
 // MacKay refers back to the entropy evaluated at .1.
 const recall=win(t,1595.45,1602.31,1.08)
 mark('bh10',394,343,52,t,1595.46,1597.44,recall)
 along(394,384,394,405,recall,V,3,1,12)
}
function branch(t,i,x,y){
 const a=i?1547.53:1581.67,p=i?.5:1/82
 const s=E(t,a,a+1.24),xl=x-131
 if(s<=0)return
 const k=262
 box(xl,y,k*p*s,15,Y);box(xl+k*p,y,k*(1-p)*s,15,C)
 mark(i?'bp1h':'bp1z',x-198,y+8,53,t,a,a+1.44)
 mark(i?'bp2h':'bp81z',x+198,y+8,53,t,a+1.09,a+2.45)
}
function bracket(t){
 const v=row(t,1165,447,57,[['bu1',1530.53,1533.25],['btimes',1550.81,1551.76],['bHh',1552.31,1557.26],
   ['bplus',1558.02,1559.24,1,.24],['bu0',1561.47,1563.83,1,.24],['btimes',1568.94,1569.78],
   ['bhz',1569.83,1572.7],['b1z',1577.22,1580.79,1,.03],['bhr',1572.74,1574.04,1,.03]],.18)
 const a=v[0].l-50,b=v[8].r+50
 ink('M '+(a+26)+' 361 h -26 v 172 h 26',W,4,ramp(t,1525.97,1527.52))
 ink('M '+(b-26)+' 361 h 26 v 172 h -26',W,4,ramp(t,1527.98,1529.32))
 const left=(v[0].l+v[2].r)/2,right=(v[4].l+v[8].r)/2
 mark('bon',left,564,44,t,1541.18,1543.54)
 mark('bzer',right,564,44,t,1564.27,1567.23)
 scope(1-E(t,1607.38,1609.84),()=>{branch(t,1,left-11,636);branch(t,0,right+11,636)})
 underline(v[0],t,1536.53,1537.94,1541.72,G,3.5,12)
 const vz={l:v[6].l,r:v[8].r,y:447,size:57}
 for(let j=0;j<2;j++){
  const part=j?vz:v[2],start=j?1593.49:1590.93
  underline(part,t,start,start+.82,start+2.88,V,3.7,57)
  const k=j?1603.93:1601.08,x=j?v[7].x:v[2].r-64
  letters('BT',x,333,36,Y,t,k,k+1.34)
  along(x,354,x,370,E(t,k+1.33,k+2.13),Y,3,1,12)
 }
}
function total(t){
 const q=row(t,1260,703,62,[['nq',1609.84,1610.47],['bh47',1610.48,1612.22],['bminus',1612.22,1612.74],['bh26',1612.82,1614.66]],.3)
 result(t,1267,805,60,1614.87,1619.09,1620.53)
 slant(1267,855,291,t,1618.02,1618.71,Y)
}
function draw(t){
 keep(t);top(t)
 if(t>=1525.91)bracket(t)
 if(t>=1609.76)total(t)
}
module.exports={init,draw,keep,top,bracket,total}
