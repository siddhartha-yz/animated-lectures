// Replay a measurement at the word or sound of the demonstration. Times
// need not equal the first video frame on which its printout is readable:
// MacKay speaks over the board while the projector is off camera.
const {c,W,C,T,Y,G,V,R,B,K,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,box,disk,along,fly,
       curve,ring,line,local,letters,ink,hand,slant,M,beam,stroke,layout,paint,move,pulse}=require('./ink.cjs')
const {clause}=require('./script.cjs')
const {mem,col,pixels,diff,pt,dot,block,silver}=require('./pixels.cjs')
const {patterns,view,keys,hue,name,trials,paintImage,image,sweep,tick,cross}=require('./c-live.cjs')
// entry, first noise, first iteration, STABLE, departure
const when=[
 [1413.86,1421.65,1425.09,1433.13,1450.13],
 [1450.22,1450.43,1450.77,1451.54,1451.81],
 [1451.82,1451.98,1452.29,1453.01,1468.91],
 [1469.13,1470.16,1471.71,1472.76,1473.13],
 [1473.13,1473.25,1473.53,1474.15,1474.33],
 [1474.33,1474.49,1474.89,1475.88,1485.68],
 [1485.69,1485.87,1486.51,1488.24,1496.55],
 [1496.57,1496.76,1497.64,1499.82,1507.49],
 [1507.5,1507.91,1509.27,1511.09,1571.12],
 [1571.14,1571.51,1572.32,1573.92,1574.53],
 [1574.54,1574.69,1575.04,1575.74,1576.01],
 [1576.01,1576.31,1576.8,1578.33,1587.19],
 [1587.19,1587.47,1588.11,1589.05,1589.71],
 [1589.72,1589.9,1590.24,1591.13,1591.44],
 [1591.45,1591.63,1592.24,1593.15,1602.86],
 [1602.87,1603.12,1603.63,1605.1,1605.34],
 [1605.34,1605.53,1606.1,1608.55,1623.3],
 [1623.36,1623.74,1624.63,1627.19,1634.7],
 [1634.71,1634.89,1635.41,1636.79,1637.06],
 [1637.09,1637.23,1637.66,1638.51,1638.98],
 [1638.98,1639.16,1639.76,1642.21,1654.41],
 [1654.42,1654.66,1655.37,1656.66,1657.06],
 [1657.08,1657.24,1657.76,1659.1,1659.81],
 [1659.81,1660.14,1661.71,1664.5,1681.45],
 [1778.95,1779.12,1779.89,1781.84,1788.68],
 [1788.79,1789.01,1789.55,1791.23,1796.47],
 [1796.55,1796.81,1797.43,1799.02,1802.51],
 [1802.52,1802.73,1803.37,1804.73,1808.36],
 [1808.38,1808.57,1809.16,1810.76,1845.13],
 [1882.95,1883.53,1885.09,1886.49,1906.49],
 [2010.53,2010.75,2011.42,2012.78,2016.32],
 [2016.36,2016.81,2018.35,2019.72,2028.11],
 [2028.17,2030.7,2033.21,2034.97,2042.35],
 [2074.91,2075.13,2075.43,2076.32,2077.61],
 [2077.63,2077.78,2078.16,2079.18,2080.3],
 [2080.31,2080.52,2081.17,2082.43,2085.78],
 [2085.79,2086.03,2086.59,2087.99,2093.78]
]
const baseline=621,points=[266,910,1530],d=45.8
function replay(t,ix){
 const tr=trials[ix]
 const {j,noise,src,initial,frames,answer,final,f}=tr
 const [a,l,r,b,e]=when[ix]
 const [x,y,z]=points
 const take=({28:1845.13,29:1906.49,32:2042.35})[ix]
 const leave=ix===23?1-E(t,1677.54,1679.58):take?1-E(t,take-1.73,take):1
 const h=baseline
 const ease=Math.min(.76,(e-a)*.145)
 const grown=ramp(t,a,a+ease)
 const short=e-a<2.6
 const move=ix===0?E(t,1416.52,1421.16):1
 const isC=ix===8
 const chase=ix===5?win(t,1476.43,1484.46,.92):0
 const alpha=ix===23||take?clamp(grown):clamp(Math.min(grown,ramp(e-t,0,ease*.68)))
 const color=hue[j]
 const stage=E(t,r,r+(b-r)*.29)
 if(alpha<=.001)return
 scope(alpha,()=>{
   const tg=ix===0?1-ramp(t,1416.52,1420.61):0
   const xa=ix===0?mix(266,931,tg):x
   const de=ix===0?mix(51,d,move):d
   name(t,j,xa-181,h,72,a,a+ease,leave)
   image(t,j,xa,h,de,a,a+ease*1.21,{alpha:take?leave:1})
   if(t<l)return
   const p=E(t,l,l+(r-l)*.58)
   const lag=l+(r-l)*.79
   const turn=i=>{
     let k=f.indexOf(i)
     if(k<0)return 0
     const start=mix(l,lag,k/f.length)
     return E(t,start,start+(r-l)*.38)
   }
   const affected=f.filter(i=>turn(i)>=.5)
   const tall=isC?win(t,1523.03,1535.19,1.06):0
   clause(t,586,h-69,46,[['@lcCount'+f.length,l,mix(l,r,.41)],
       [f.length===1?'flip':'flips',mix(l,r,.24),mix(l,r,.82),R]],leave)
   along(x+151,h,y-149,h,p,color,5.19,leave,24)
   const detail=(e-a)>5.26&&ix!==0
   if(detail||ix===0){
     const m=win(t,l,e,Math.min(.66,(e-l)*.22))
     clause(t,586,h+83,43,[['@lcNoise'+noise,l,mix(l,r,.67)],['noise',mix(l,r,.42),r,W]],m*(1-tall)*leave*(ix===0?1-E(t,1438.24,1441.01):1))
   }
   const highlight=ix===8?win(t,1530,1532.8,.65)+win(t,1566.71,1570.42,1.15):0
   const c2=rgb(color,W,.53*highlight)
   paintImage(src,y,h,d,c2,{p:ramp(t,l,mix(l,r,.48)),target:initial,blend:turn,
     alpha:take?leave:1,trace:affected,traceColor:rgb(R,Y,.76*chase+.62*highlight)})
   if(chase>.001){
     const [a,b]=pt(0,y,h,d)
     const [u,v]=pt(1,y,h,d)
     along(a-17,b-32,a+17,b-32,E(t,1479.74,1480.87),W,4.21,chase)
     along(u-17,v-32,u+17,v-32,E(t,1481.3,1482.48),W,4.21,chase)
   }
   if(isC){
     const tag=win(t,1523.15,1534.58,1.39)
     const txt=clause(t,439,793,44,[['setting up',1523.8,1524.75],['@lcCount3',1524.7,1525.4],['with',1525.31,1525.85],
                  ['@lcNoise14',1525.82,1526.49],['noise',1526.36,1527.03]],tag)
     if(txt[1])slant(txt[1].x,836,30,t,1527.18,1528.28,G,tag,4.8)
     const times=[1520.56,1521.02,1521.56]
     const u=win(t,1517.23,1523.38,.57)
     scope(u,()=>{
      for(let i=0;i<3;i++){
        const beat=Math.max(...times.map(v=>pulse(t,v-.021+i*.158,.201)))
        name(t,i,486+93*i,785,59+14*beat,1518.71+i*.35,1519.18+i*.35)
        if(beat>.001)along(461+93*i,831,511+93*i,831,beat,hue[i],5.7)
      }
     })
   }
   if(t<r)return
   const arrow=E(t,r,r+(b-r)*.51)
   along(y+145,h,z-159,h,arrow,W,5,leave,23)
   scope(stage,()=>sweep(t,tr,z,h,d,r+(b-r)*.131,b,ix===29||ix===30||ix===32?W:null))
   if(!short){
     const q=Math.floor(ramp(t,r,b)*(frames.length-1))
     const pass=Math.min(frames.length-1,q+1)
     clause(t,1214,h-71,45,[['iteration',r,r+(b-r)*.36],['@lcCount'+pass,r+.03,r+(b-r)*.34]],
         win(t,r,b+.47,.23))
   }
   if(ix===28)name(t,6,1712,h,70,1825.24,1826.41,leave)
   if(ix===30)name(t,5,1712,h,70,2014.45,2015.24)
   if(ix===33)name(t,7,1761,h,55,2075.84,2076.61)
   if(tr.final===tr.src||ix===23||ix===24||ix===34||ix===35||ix===36){
      const start=ix===23?1664.49:ix===24?1781.09:ix===36?2087.49:b-.33
      name(t,answer,1712,h,70,start,start+Math.min(.63,e-start-.05),leave)
   }
   if(ix===0||ix===15||ix===16||ix===23||ix===28||ix===29||ix===32){
      const end=ix===28?1816.44:e
      letters('stable',1217,h-72,49,W,t,b+.44,b+1.59,(1-E(t,end-.95,end))*leave)
   }
   if(ix===0){
     row(t,584,749,58,[['lcRatio',1441.37,1445.7],['lcEq',1445.74,1446.48],['lcCol4',1446.45,1447.36]],.24,.5)
   }
 })
}
// Keep the same glyphs when a comparison is lifted to the top of the board.
function trial(t){
 let ix=when.findIndex(q=>t>=q[0]&&t<q[4])
 if(ix===-1||ix===23&&t>=1679.58)return
 const q=ix>=29?1:ix===28?E(t,1811.94,1816.4):0
 view(960,445-407*q,1,()=>replay(t,ix))
}
module.exports={trial,replay,when}
