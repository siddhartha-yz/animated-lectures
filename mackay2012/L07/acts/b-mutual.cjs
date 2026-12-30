// pp.32–34. Both subtractions have the same yellow remainder.
// The two proper conditional trees are mirror images, just as on the board.
const {W,K,Y,C,V,G,T,E,M,mix,win,pulse,ramp,mark,at,load,geom,row,layout,paint,move,along,box,
       scope,slant,ink,hand,letters,underline,fly,arc,local,line}=require('./ink.cjs')
const {prior,chan,rate}=require('./b-input.cjs'),{answer,marginal}=require('./b-infer.cjs')
async function init(){
 await load({
  bhx:['H(X)',V],bhy:['H(Y)',G],bhxy:[M`H(X\mid Y)`,V],bhyx:[M`H(Y\mid X)`,G],bminus:'-',
  bh18:[M`H_2(0.18)`,G],bhf:[M`H_2(f)`,C],b68:['0.68',G],b47:['0.47',C],b21:['0.21',Y],
  bh2x:[M`H_2(x)`,T],bhx1:['x',G],bhlog:M`\log`,bsub2:'2',bh1x:[M`\dfrac1x`,G],
  bhcx:[M`(1-x)`,C],bhlog2:M`\log_2`,bh1cx:[M`\dfrac1{1-x}`,C]
 })
}
function guide(t){
 // Reverse the information question, without reversing the physical channel.
 const show=win(t,1242.94,1256.19,1.13),back=E(t,1247.61,1249.51)
 scope(show,()=>{
  const q=[[279,202],[352,162],[614,162],[683,202]]
  const right=E(t,1243.07,1246.85)
  fly(q,right,Y,4,16,1-back)
  fly(q.slice().reverse(),E(t,1248.24,1252.59),Y,4,16,back)
 })
}
function intake(t){
 const u=E(t,1225.86,1231.87)
 scope(1-E(t,1224.57,1227.81),()=>{answer(t,0);answer(t,1)})
 scope(1-E(t,1331.26,1335.02),()=>{
  chan(t,mix(960,483,u),mix(267,434,u),mix(.83,.99,u))
  row(t,483,87,63,[['nf',1237.85,1238.77],['nq',1238.72,1239.32],['bf',1239.23,1240.16]],.2)
  for(let i=0;i<2;i++){
   const a=1239.74+i*1.21
   row(t,483,734+i*92,52,[['bx'+i,a,a+.96],['nq',a+.94,a+1.37],['bv'+i,a+1.26,a+1.88]],.19)
  }
  guide(t)
 })
 const a=1-E(t,1269.37,1271.25)
 scope(a,()=>{
  letters('Info conveyed',1336,227,65,W,t,1255.89,1260.58)
  letters('about',1096,524,59,W,t,1260.65,1262.76)
  letters('input',1260,524,59,V,t,1262.78,1264.67)
  letters('by the',1430,524,59,W,t,1264.83,1267.02)
  letters('output',1621,524,59,G,t,1267.04,1269.32)
 })
}
function ident(t,showNi=true,carry=false){
 const u=E(t,1333.49,1339.14),a=E(t,1269.85,1272.87)
 const x=mix(1336,518,u),y=mix(192,118,u)
 if(showNi)mark('ni',x,mix(374,y,a),mix(84,72,u),t,1234.59,1239.27)
 for(let i=0;i<2;i++){
  const stamp=i?[[1279.32,1280.14],[1280.16,1282.41],[1282.51,1283.08],[1283.1,1286.03]]:
       [[1271.03,1271.79],[1271.86,1274.07],[1274.08,1274.67],[1274.69,1277.43]]
  const p=['nq',i?'bhy':'bhx','bminus',i?'bhyx':'bhxy']
  const v=layout(x,mix(384+234*i,272+193*i,u),mix(70,64,u),p.map((k,j)=>[k,...stamp[j]]),.24)
  if(!(carry&&i))paint(t,v)
  const b=i?1306.96:1292.63,d=i?1310.26:1298.01,f=i?1314.9:1302.58,col=i?G:V
  underline(v[1],t,b,b+1.24,d+.31,col,3.8,5)
  underline(v[3],t,d,d+1.35,f+.63,col,3.8,5)
  const pick=i?win(t,1322.45,1326.97,.72):win(t,1326.13,1329.79,.65)
  along(v[0].l-102,v[0].y,v[0].l-26,v[0].y,pick,Y,4,1,19)
  // Preserve the actual relation between the two lengths. The numbers
  // themselves only appear when he calculates them below.
  const hb=p=>-p*Math.log2(p)-(1-p)*Math.log2(1-p)
  const common=(hb(.18)-hb(.1))*1004,len=hb(i?.18:.1)*1004
  const left=952,top=475+234*i
  const cut=E(t,d+.2,f-.4)
  scope(1-E(t,1331.83,1334.73),()=>{
    const grow=E(t,b+.14,d-.52)
    box(left,top,len*grow,24,col)
    if(cut>0){
     box(left,top,common*cut,24,Y)
     box(left+common*cut-2,top,5,24,K)
    }
  })
 }
 const r=win(t,1339.37,1349.93,1.52)
 fly([[899,271],[961,270],[1001,267],[1067,228]],E(t,1339.67,1341.55),V,4,18,r)
 const s=E(t,1349.35,1351.58)
 fly([[899,464],[949,439],[977,489],[1021,464]],s,G,4,18)
}
function distributions(t){
 scope(win(t,1354.91,1378.32,2.32),()=>{
  for(let i=0;i<2;i++){
   const a=1355.83+i*2.16,x=1417,y=182+i*128
   const m=row(t,x,y,59,[['by'+i,a,a+1.43],['nq',a+1.1,a+1.68],['bu'+i,a+1.62,a+3.31]],.21)
   along(m[0].l,y+57,m[2].r,y+57,E(t,a+1.8,a+3.4),G,2,.65)
   along(m[0].l,y+57,mix(m[0].l,m[2].r,i?.18:.82),y+57,E(t,a+1.8,a+3.4),G,10)
   underline(m[2],t,1367.74+i,1368.54+i,1374.52,G,3.7,0)
  }
 })
}
function trees(t){
 const b=win(t,1389.05,1448.31,3.34)
 scope(b,()=>{
  for(let i=0;i<2;i++){
   const l=1052+443*i,r=l+259,u=109,d=273,h=i?d:u,other=i?u:d
   const a=i?1394.38:1389.11,x=(l+r)*.5
   const pick=win(t,i?1403.66:1401.82,i?1406.48:1404.25,.6)+win(t,i?1407.94:1406.08,i?1409.66:1408.22,.6)
   const w=4.4+3.4*pick
   mark('n'+i,l-35,h,67,t,a,a+.83)
   const otherAt=i?0:1
   along(l,h,r,h,E(t,a+.15,a+1.16),C,w,1,15)
   along(l,h,r,other,E(t,a+.35,a+1.49),Y,w,1,15)
   mark('nO'+i,r+36,h,66,t,a+.77,a+1.53)
   mark('nO'+otherAt,r+36,other,66,t,a+1.09,a+1.91)
   mark('nrf',x,h+(i?44:-44),45,t,a+1.59,a+2.86)
   mark('nf',x-29,191+(i?-30:30),50,t,a+2.82,a+4.33)
   // Align the same two masses to show that only their order changed.
   const k=E(t,1398.43,1402.12),len=294,place=x-len/2
   const p=E(t,1397.72,1399.93),swap=i?k:1
   const lift=Math.sin(swap*Math.PI)*25
   if(p>0){
    const start=place+len*.1*(1-swap)
    box(start,361-lift,.9*len*p,17,C)
    box(place+len*.9*swap,361+lift,.1*len*p,17,Y)
   }
  }
 })
}
function easy(t){
 const x=1391,y=465,s=63
 const h=row(t,x,y,s,[['bh18',1370.03,1375.65],['bminus',1379.58,1380.51],['bhf',1410.63,1414.89]],.26)
 const alt=win(t,1375.38,1382.46,.89)
 letters('binary entropy',h[0].x,554,43,G,t,1375.39,1377.68,alt)
 underline(h[2],t,1414.72,1416.11,1420.84,C)
 const nums=row(t,x-59,601,s,[['nq',1426.04,1426.69],['b68',1426.84,1429.87],['bminus',1430.51,1431.28],['b47',1431.52,1433.77]],.32)
 const xt=h[2].x+36
 mark('bf',xt,294,52,t,1463.27,1464.64)
 along(xt,330,xt,411,E(t,1464.55,1465.52),Y,3,1,16)
 underline(nums[1],t,1458.54,1459.64,1462.16,G)
 underline(nums[3],t,1460.21,1461.42,1464.33,C)
 underline(h[0],t,1477.35,1478.82,1480.03,G)
 underline(h[2],t,1479.81,1481.12,1485.22,C)
}
function definition(t){
 scope(1-E(t,1465.37,1468.44),()=>{
  const p=row(t,960,769,67,[['bh2x',1436.32,1439.21],['nq',1439.26,1439.68],['bhx1',1439.79,1440.22],
       ['bhlog',1440.28,1441.46],['bh1x',1441.56,1442.57,1,.62],['bplus',1451.87,1452.4],
       ['bhcx',1452.44,1453.76],['bhlog2',1453.79,1455.18],['bh1cx',1455.24,1457.59]],.18)
  // The first subscript is added after wiping the next piece of board clean.
  mark('bsub2',p[3].r+11,798,41,t,1451.18,1451.69)
 })
}
function result(t,x,y,s,a,bitStart=a+3.18,bitEnd=a+4.57){
 const v=row(t,x-60,y,s,[['nq',a,a+.61],['b21',a+.68,a+3.14]],.36)
 letters('bits',v[1].r+23,y,Math.round(s*.92),Y,t,bitStart,bitEnd,1,{align:'left'})
 return v
}
function draw(t){
 if(t<1335.5)intake(t)
 ident(t)
 if(t>1353.37)distributions(t)
 if(t>1368.8)easy(t)
 if(t>1389.05)trees(t)
 if(t>1436.21)definition(t)
 if(t>1467.92)result(t,1329,760,69,1468.02)
}
module.exports={init,draw,result,ident,easy}
