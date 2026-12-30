const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
const A=require('./c-law.cjs')
async function init(){
 await load({
  cset:math`\in\{-1,+1\}^{N}`,cqA:[math`Q_n(`,G],csep:[math`;`,G],cend:[math`)`,G],
  cmuS:[math`Q(\mu,\sigma^2)`,G],ctheta:[math`\theta`,Y],chQ:[math`Q_n(x_n;a_n)`,G],
  cminus:['-',W],czinv:[math`\frac{1}{Z_Q}`,G],cw1:[math`+1`,C],cw2:[math`-1`,V]
 })
}
// A rotating orthographic projection of the vertices. Used only for the word
// "hypercube", not as a restriction on N or on the choice of edges in J.
function cube(t){
 const g=win(t,1435.45,1444.43,2.06)
 if(!g)return
 const v=E(t,1435.58,1444.75),a=.36+.84*v,k=.47
 const proj=(i)=>{
   let u=i&1?1:-1,y=i&2?1:-1,z=i&4?1:-1,r=i&8?1:-1
   const f=.83*v
   const d=(u*Math.cos(f)+r*Math.sin(f))
   const l=(r*Math.cos(f)-u*Math.sin(f))
   const x=d*Math.cos(a)-z*Math.sin(a),z1=z*Math.cos(a)+d*Math.sin(a)
   let h=y*Math.cos(k)-z1*Math.sin(k)
   const scale=92*(1+l*.276)
   return [1475+scale*x,622+scale*h,scale]
 }
 scope(g,()=>{
  for(let j=0;j<16;j++){
    const [x,y]=proj(j)
    for(let w of [1,2,4,8])if(!(j&w)){
     const [X,Y]=proj(j+w)
     line(x,y,X,Y,w===8?W:w===4?C:B,w===8?1.9:2.65,w===8?.56:.88)
    }
  }
  for(let i=0;i<16;i++){
    const [x,y,s]=proj(i),k=E(t,1436.97+.056*i,1438.56+.056*i)
    disk(x,y,Math.sqrt(s)*.851,Y,k)
  }
 })
}
function energy(t){
 const lift=E(t,1422.57,1429.26)
 const x=960,y=mix(612-136*E(t,1412.35,1415.26),227,lift),s=82-5*lift
 const a=A.energy(t,x,y,s,-1,true),u=E(t,1453.46,1456.49)
 const focus=win(t,1441.42,1454.96,2.3)
 const b=layout(960,213,77,['cEn',['aEq',-1,0,.32],['cm',-1,0,.291],['csn',-1,0,.14],['ch',-1,0,.18],['cxn',-1,0,.16]])
 const h=E(t,1469.7,1476.48)
 const proj=E(t,1480.78,1484.82)
 scope(1-proj,()=>{
  const shove=E(t,1452.79,1454.56)
  if(t<1452.8)morph(t,a,b,0,[0,1,-1,-1,-1,-1,-1,-1,2,3,4,5])
  else{
    const bb=a.map((p,i)=>i>=2&&i<=7?{...p,y:p.y-83*shove,u:1-shove}:p)
    morph(t,bb,b,u,[0,1,-1,-1,-1,-1,-1,-1,2,3,4,5])
  }
  const l=a[6].l,r=a[7].r,rr=y+79
  ink('M '+l+' '+rr+' q 2 14 17 15 h '+((r-l)*.5-40)+' q 21 1 24 19 q 1 -18 23 -19 h '+((r-l)*.5-40)+' q 14 1 16 -14',Y,3.94,E(t,1444.02,1446.97),1-E(t,1452.19,1454.51))
  under(t,a[5],1446.46,1448.38,Y,.78,1-E(t,1452.19,1454.51))
  under(t,b[4],1457.15,1458.82,R,.75,1-E(t,1460.37,1462.66))
  underline(t,(b[3].l+b[5].r)/2,338,b[5].r-b[3].l,1460.18,1462.37,C,4.25,1-E(t,1465.95,1467.33))
 })
 const m=E(t,1428.32,1433.65)*(1-E(t,1440.19,1443.41))
 if(m>0)scope(m,()=>{
   row(t,612,560,89,[['cX',1429.87,1431.46],['cset',1431.53,1437.15,.3]])
 })
 cube(t)
 if(t>=1441.35&&t<1479.5){
  const together=1-E(t,1453.03,1456.26)
  A.pair(t,960,579,1.13,1441.83,{connect:together,field:E(t,1456.47,1460.08),alpha:1-E(t,1472.27,1477.48)})
 }
}
function product(t,x,y,s){
 const r=row(t,x,y,s,[['aEq',1506.72,1507.47],['cprod',1507.32,1511.59,.36],['cqA',1511.64,1513.27,.21],
  ['cxn',1513.23,1514.52,.028],['csep',1515.16,1515.58,.105],['ca',1515.92,1517.88,.29],['cend',1517.84,1518.85,.02]],.1,0)
 return r
}
function lower(t,x,y,s){
 let m=row(t,x,y,s,[['aEq',1541.72,1542.53],['czinv',1542.31,1545.98,.32],['cprod',1545.39,1548.25,.26],['cg',1548.18,1549.27,.23]],.1,0)
 let n=row(t,m[3].r+3,y-.695*s,.72*s,[['ca',1549.17,1550.42],['cxn',1550.39,1551.84,.11]],.1,0)
 return [...m,...n]
}
function qform(t,alpha=1){
 const start=E(t,1476.67,1482.13),ready=E(t,1501.78,1508.33)
 const y=mix(474-95*E(t,1485.62,1491.52),177,ready)
 const s=86-11*ready
 const x=810+3*ready
 const q=A.qlamp(t,x,y,s,1480.77)
 const mx=E(t,1491.36,1497.27)
 if(t>=1491.15&&t<1506.15){
  A.pair(t,960,666,.887,1491.52,{connect:0,field:mx,alpha:1-E(t,1501.8,1506.13),approx:true})
  under(t,q[5],1499.58,1501.37,Y,.75,1-E(t,1502.38,1504.91))
 }
 const xeq=q[1].l
 if(t>1506.19){
  const line2=product(t,xeq,445,75)
  const j=win(t,1519.62,1529.7,1.54)
  scope(j,()=>{
    row(t,960,738,72,[['bQ',1520.34,1523.44],['aEq',1523.25,1524.09,.28],['bQm',1524.32,1526.88,.26],['bQs',1525.88,1528.39,.21]],.1)
  })
  const qn=line2[5]
  under(t,qn,1529.28,1531.13,Y,.67,1-E(t,1544.44,1546.18))
  const v=E(t,1545.57,1547.82)
  dot('ctheta',qn.x+169,319,72,t,1531.62,1533.46,1-v)
  rule(t,qn.x+138,344,qn.x+23,398,1533.25,1535.68,Y,4.53,1-v,17)
  under(t,q[5],1534.64,1536.45,Y,.72,1-E(t,1542.53,1545.14))
  const r=lower(t,xeq,716,75)
  underline(t,(line2[2].l+line2[6].r)*.5,516,line2[6].r-line2[2].l,1554.22,1557.06,G,3.85,1-E(t,1558.73,1561.65))
 }
}
function draw(t){
 if(t<1485)energy(t)
 if(t>=1476.68){
  if(t<=1567.56)qform(t)
  else{
   const u=E(t,1569.44,1572.73),r=A.qlamp(t,mix(813,868,u),mix(177,368,u),mix(75,67,u),1480.77)
   const v=E(t,1567.79,1570.04)
   scope(1-v,()=>{product(t,r[1].l,445,75);lower(t,r[1].l,716,75)})
  }
 }
}
module.exports={init,draw,product,lower}
