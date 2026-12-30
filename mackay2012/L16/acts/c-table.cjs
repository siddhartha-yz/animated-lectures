// Hand-written record as in pp.22,24–26,28,33. Its columns are the
// lecturer's rough landmarks. They are not the individual console settings.
const {c,W,C,T,Y,G,V,R,B,K,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,box,disk,along,fly,
       curve,ring,line,local,letters,ink,hand,slant,M,beam,stroke,layout,paint,move,pulse}=require('./ink.cjs')
const {view,keys,name,tick,cross}=require('./c-live.cjs')
const {clause}=require('./script.cjs')
// The ticks at the right end of the 33% column have increasing nominal noise.
const cols=[
 [335,0,1388.84,1391.9,[1393.24,1406.35,1406.83]],
 [525,4,1438.11,1441.01,[1445.12,1459.88,1460.51]],
 [680,10,1489.92,1492.93,[1493.24]],
 [816,13,1501.88,1504.35,[null,1504.81]],
 [968,18,1579.74,1581.85,[1594.09,1594.48,1594.85]],
 [1108,22,1597.84,1599.55,[null,1619.03]],
 [1241,24,1616.75,1618.57,[1651.9,1651.58,1631.82]],
 [1377,29,1646.93,1648.59,[null,null,1651.19]],
 [1538,33,1668.83,1670.69,[1674.71,1675.27,-1673.92]],
 [1781,50,1543.25,1545.94,[-1550.53,-1551.12,-1551.67]],
]
async function init(){
 const obj={}
 for(let [x,p] of cols)if(p)obj['lcCol'+p]=[p+M`\%`,p===50?R:W]
 await load(obj)
}
function table(t){
 if(t<1332.09||t>1813.28)return
 const open=E(t,1411.26,1417.38)
 const exit=1-E(t,1677.37,1680.31)+E(t,1776.86,1778.64)
 const alpha=exit*(1-E(t,1808.58,1811.95))
 const h=mix(143,74,open),join=mix(190,122,open)
 const yp=i=>mix(302+172*i,172+80*i,open)
 const expand=E(t,1386.73,1394.34)
 const scale=mix(.809+.018*expand,1,open)
 const x=mix(782,960,open),y=mix(435,445,open)
 scope(alpha,()=>view(x,y,scale,()=>{
   const stop=E(t,1542.01,1545.96)
   const edge=709+1133*open
   const l=E(t,1332.17,1334.64)
   along(197,mix(822,379,open),197,join,l,W,4.03)
   along(197,join,edge,join,E(t,1340.64,1342.84),W,4.35)
   for(let i=0;i<3;i++)name(t,i,117,yp(i),64-12*open,1337.49+.693*i,1338.24+.693*i)
   for(let k=0;k<cols.length;k++){
     let [u,p,a,b,results]=cols[k]
     if(t<a)continue
     const x=mix(391,u,open)
     if(!p)letters('No noise',x,h,54-13*open,W,t,a,b)
     else{
       const dx=p===4||p===10
       mark('lcCol'+p,x,h-(dx?18:0),47,t,a,dx?a+(b-a)*.558:b)
       if(dx)letters('noise',x,h+23,35,W,t,a+(b-a)*.552,b)
       if(p===50){
        scope(1,()=>{
          c.setLineDash([7,11]);along(1674,143,1674,357,E(t,1545.88,1548.91),R,3.87)
        })
        letters('expected',1781,387,39,R,t,1548.92,1550.67)
       }
     }
     for(let i=0;i<results.length;i++){
       const a=results[i]
       if(!a)continue
       const v=yp(i)
       const dx=p===33?-31:0
       const beat=p===0?win(t,1406.3+i*.21,1407.12+i*.21,.28):0
       if(a>0)tick(t,x+dx,v,a,rgb(G,W,beat))
       else cross(t,x+dx,v,-a)
     }
   }
   if(t>=1783.89){
     cross(t,1563,yp(0),1784.6)
     tick(t,1614,yp(0),1806.38)
     tick(t,1579,yp(1),1795.02)
     tick(t,1588,yp(2),1800.13)
   }
 }))
}
module.exports={init,table,draw:table}
