'use strict'
// pp.27–30. No sample point or numerical coordinates were specified.
// Keep both ellipses identical. The middle line passes between the
// means and its normal is parallel to the precision-weighted offset.
const {c,E,mix,win,scope,local,curve,line,ink,at,row,letters,rule,arrowPath,underline,under,stroke,disk,G,Y,O,C,L,P,R,W}=require('./ink.cjs')
const {load,math}=require('./ink.cjs')
const {functions,familiar,fy}=require('./b-weight.cjs')
async function init(){
 await load({
  'bc.c1':['c=1',G],'bc.c2':['c=2',O],'bc.P':'P','bc.x':[math`\underline{x}`,C],
  'bc.cond':math`\mid`,'bc.50':[math`50\%`,Y]
 })
}
function plus(t,x,y,a,col){
 rule(t,x-12,y,x+12,y,a,a+.42,col,4.7)
 rule(t,x,y-12,x,y+12,a+.32,a+.65,col,4.7)
}
const rx=154,ry=67,center1=[365,326],center2=[832,630]
const cx=(center1[0]+center2[0])*.5,cy=(center1[1]+center2[1])*.5
const slope=-(center2[0]-center1[0])/(center2[1]-center1[1])*(ry/rx)**2
function ellipse(t,x,y,col,a,b,width=4.84,u=1){
 const p=E(t,a,b)
 if(p<=.001||u<.001)return
 const start=-1.113
 c.beginPath();c.ellipse(x,y,rx,ry,0,start,start+2*Math.PI*p)
 stroke(col,width,u)
}
function gaussView(t){
 const v=E(t,1309.91,1315.6)
 const zoom=mix(.992,1,v)
 local(mix(1148,566,v),mix(466,426,v),zoom,()=>{
  c.translate(-561,-468)
  // Two horizontal ovals and their centres precede the axes.
  const y=791
  const compare=win(t,1364.43,1368.49,.955)
  ellipse(t,...center1,G,1281.16,1284.02,4.84+3*compare)
  ellipse(t,...center2,O,1285.33,1288.35,4.84+3*compare)
  plus(t,...center1,1284.41,G);plus(t,...center2,1288.64,O)
  rule(t,154,y,1053,y,1298.88,1300.26,W,4.1,1,16)
  rule(t,157,y+7,157,171,1301.82,1303.72,W,4.1,1,16)
  at('bn.x1',1013,847,61,t,1300.12,1301.59)
  at('bn.x2',97,219,61,t,1303.75,1305.03)
  at('bc.c1',384,207,59,t,1307.45,1309.19)
  at('bc.c2',853,520,59,t,1309.36,1311.11)
  // Dashed lines are parallel and live on the same axes.
  for(let i=0;i<3;i++){
    const off=[0,-71,71][i],x0=[212,216,323][i],x1=[1005,646,687][i]
    const a=[1340.82,1351.89,1353.7][i],b=[1343.94,1353.62,1355.2][i]
    const n=i?4:32
    const v=E(t,a,b)
    if(v<=0)continue
    const f=x=>cy+off+slope*(x-cx)
    const sel=win(t,1350+.25*i,1353.02+i*2,.69)*E(t,a,b)
    for(let j=0;j<n;j++){
      const x=mix(x0,x1,j/n)
      const w=mix(x0,x1,Math.min((j+(i?.7:.5))/n,v))
      if(w<=x)break
      line(x,f(x),w,f(w),[Y,G,O][i],3.73+sel)
    }
  }
  at('bc.50',881,350,56,t,1347.92,1349.91)
 })
}
function posterior(t){
 const s=79
 const x=1379,y=247
 const ps=row(t,x,y,s,[
 ['bc.P',1312.71,1313.58],['bw.l',1313.57,1314.22,.083],['bc.c1',1314.24,1315.76,.1],
 ['bc.cond',1315.72,1316.59,.196],['bc.x',1316.52,1318.41,.18],['bw.r',1318.52,1319.59,.081],
 ['bw.eq',1320.42,1321.71,.213],['bw.f',1322.85,1323.87,.217],
 ['bw.l',1323.95,1324.55,.03],['bw.a',1324.58,1325.02,.06],['bw.r',1324.95,1325.68,.04]
 ])
 const xf=ps[7].x
 at('bw.eq',ps[6].x,473,s,t,1326.37,1326.97)
 at('bw.log',xf+133,473,s,t,1326.85,1329.39)
 const q=row(t,1446,707,76,[
   ['bw.a',1329.64,1330.46],['bw.eq',1330.51,1331.33,.254],['bw.sum',1331.37,1332.52,.251],
   ['bw.wk',1332.57,1334.68,.155],['bw.xk',1334.62,1335.71,.065],['bw.plus',1335.73,1336.23,.167],['bw.w0',1336.38,1337.52,.17]
 ])
 under(t,q[0],1337.87,1338.58,G,.814,win(t,1337.87,1341.41,.61))
 under(t,ps[9],1338.49,1339.68,G,.814,win(t,1338.49,1341.41,.61))
 under(t,ps[4],1344.8,1346.46,C,.809,win(t,1344.8,1349.6,.64))
}
function draw(t){
 const out=1-E(t,1275.98,1280.83)
 const q=1-E(t,1309.1,1312.61)
 if(out>.001)scope(out,()=>functions(t))
 if(q>.001)scope(q,()=>{
  familiar(t)
  at('bw.eg2',590,267,61,t,1278.1,1280.41)
 })
 if(t>1281.14)gaussView(t)
 if(t>1312.69)posterior(t)
}
module.exports={init,draw,posterior,gaussView}
