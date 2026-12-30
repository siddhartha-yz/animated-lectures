const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S

const near=require('./b-near.cjs')
const {data,runs}=require('./b-data.cjs')
const demos=require('./b-cluster.cjs')
const {scale,graph,arrowAt,markAt,formula}=demos
const left={align:'left'}
async function init(){await near.init();await demos.init()}
const hold=(t,a,b,d=.72)=>E(t,a,a+d)*(1-E(t,b-d,b))
function kcard(t,x,y,k,a,b,opacity=1){
 const z=layout(x,y,72,[['bK',a,a+(b-a)*.41],['beq',a+.4*(b-a),a+.6*(b-a)],['bn'+k,a+(b-a)*.62,b]],.22)
 scope(opacity,()=>paint(t,z))
}
function which(t){return runs.findLastIndex(o=>t>=o.steps[0])}
function example(t){
 scale(t)
 const i=Math.max(0,which(t))
 graph(t,Math.min(5,i),hold(t,1035.88,1056.61,1.55)+hold(t,1113.08,1165.06,1.38))
 arrowAt(t,runs[0].values[0][0],-2.4,1028.78,1031.01,O,72)
 arrowAt(t,runs[0].values[0][1],.28,1030.55,1033.25,G,87)
 arrowAt(t,runs[0].values[0][0],-2.64,1053.46,1056.97,O,72)
 if(t>1056.12&&t<1061.8){
  for(let j=0;j<data[0].length;j++){
    if(runs[0].values[1][j]!==0)continue
    const [x,y]=demos.cv(data[0][j])
    const a=1056.66+j*.026
    ring(x,y,14.8,O,2.6,hold(t,a,1061.76,.81),E(t,a,a+.74))
  }
 }
 scope(1-E(t,1229.95,1234.12),()=>formula(t))
}
function snapshots(t){
 const start=E(t,1246.65,1249.38),s=E(t,1262.58,1265.1)
 const back=E(t,1292.93,1296.45)
 const w=mix(mix(1,.70,s),1,back),x=mix(500,363,s),y=413
 const centers=[x-back*1150,mix(1430,965,s)-back*1115,mix(1560,507,back)]
 for(let j=0;j<3;j++){
  const a=[1,start,E(t,1264.47,1265.86)][j]
  if(!a)continue
  scope(a*(j===2?1:1-E(t,1292.44,1293.66)),()=>frame(centers[j],y,w,()=>{
   scale(t);graph(t,5+j)
   if(j===0){
    arrowAt(t,[5,6],-2.11,1235.31,1245.27,'#D7E5EF',74)
    arrowAt(t,[5.5,6.5],.99,1236.64,1245.27,O,74)
   }
   if(j!==2){
    for(let p of [[5,6],[5.5,6.5]])markAt(t,p,1255.67,1263.16,j===0&&p[0]===5.5?O:'#D7E5EF')
   }
  },500,413))
 }
}
function menu(t,which){
 const k=which?5:2
 const a=which?1422.5:1297.33,b=which?1432.98:1315.44
 const u=hold(t,a,b,1.33)
 if(!u)return
 const choices=['40 points','big and small, 75','fresh big and small','fresh equal size','old lozenges','fresh lozenges']
 scope(u,()=>{
  for(let j=0;j<6;j++){
   const p=a+.41*j,q=j+1===k?E(t,b-3.29,b-2.26):0
   const y=210+j*83
   letters('['+(j+1)+']',1068,y,46,q?Y:'#D8E6EE',t,p,p+.64)
   letters(choices[j],1147,y,54,q?Y:W,t,p+.34,p+1.61,1,left)
   if(q)rule(t,973,y,1019,y,b-3.05,b-1.92,Y,3.7,1,15)
  }
 })
}
function second(t){
 const shift=E(t,1312.57,1317.43)-E(t,1418.6,1423.9)
 const x=mix(507,974,shift)
 const u=1-E(t,1312.58,1315.31)

 menu(t,false)
 frame(x,413,1,()=>{
   scale(t)
   if(u)scope(u,()=>graph(1291.1,7))
   if(t>=1315.4){
    const i=Math.max(8,Math.min(11,which(t)))
    const div=hold(t,1332.6,1341.44,1.26)+hold(t,1345.61,1362.83,1.61)+hold(t,1366.16,1378.48,1.17)
    scope(1-E(t,1429.7,1432.71),()=>graph(t,i,div))
    const p=data[1]
    arrowAt(t,p[0],-.99,1348.49,1355.49,G,81)
    arrowAt(t,p[16],-.53,1348.96,1355.49,G,80)
    arrowAt(t,p[21],-.13,1349.37,1355.49,G,96)
    arrowAt(t,p[8],.55,1367.81,1374.26,G,89)
    arrowAt(t,p[0],-1.47,1369.11,1374.26,G,85)
    arrowAt(t,p[16],-.78,1369.39,1374.26,G,90)
    arrowAt(t,p[21],-.29,1369.69,1374.26,G,85)
    arrowAt(t,p[16],.07,1397.92,1406.03,Y,116)
   }
 },500,413)
 kcard(t,344,417,2,1324.93,1327.82,1-E(t,1378.91,1381.96))
 kcard(t,344,417,7,1380.8,1382.54,1-E(t,1417.77,1420.76))
 menu(t,true)
}
function last(t){
 const s=E(t,1433.16,1436.03)
 const together=E(t,1461.39,1463.99)*(1-E(t,1487.8,1489.67))
 const compare=E(t,1458.95,1462.1)*(1-E(t,1488.31,1494.86))
 const x=mix(507,960,s)+444*compare
 const i=Math.max(12,which(t))
 frame(x,413,1,()=>{
  scale(t)
  graph(t,i,hold(t,1455.86,1471.13,.7)+hold(t,1472.94,1475.36,.43)+hold(t,1477.04,1478.98,.39)+hold(t,1479.73,1496.21,.45))
 },500,413)
 kcard(t,344,417,2,1449.43,1451.07,1-E(t,1458.02,1460.68))
 // Preserve the promising first assignment beside the diverging live run.
 scope(together,()=>frame(499,413,1,()=>{
    scale(t);graph(1457.17,12,1)
 },500,413))
}
function draw(t){
 if(t<1012)near.draw(t)
 if(t<1009.71)return
 if(t<1230)example(t)
 else if(t<1292.47){
  scope(1-E(t,1229.95,1234.12),()=>formula(t));snapshots(t)
 }else if(t<1296.45){
   c.save();c.beginPath();c.rect(52,0,1816,886);c.clip()
   snapshots(t);c.restore()
 }else if(t<1432.91)second(t)
 else last(t)
}
module.exports={init,draw,last}
