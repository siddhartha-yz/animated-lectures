'use strict'
// The two suggested jobs precede the measured points. Keep food away
// from both class swatches: he never specifies which label is which.
const {c,E,mix,scope,win,local,math,load,at,rule,letters,shape,ink,graph,ramp,rect,line,curve,disk,ring,under,arrowPath,enter,box,clamp,face,Y,G,C,W,O,B,L,R}=require('./ink.cjs')
const {pigeon}=require('./a-pigeon.cjs')
const {cray}=require('./a-cray.cjs')
const {unit}=require('./b-circuits.cjs')
const demo=require('./b-demo.cjs')
const loss=require('./c-loss.cjs')
const P=require('./b-surface.cjs')
const F=require('./c-fit.cjs')
function potato(k,x,y,z=1){
 local(x,y,z,()=>{
  shape('M-113 -13 C-108 -71 -52 -93 -7 -86 C27 -76 64 -62 86 -32 C111 -3 124 40 98 67 C67 95 43 80 5 76 C-37 71 -72 77 -96 48 C-105 38 -119 20 -113 -13 Z','#D89B56','#FFE0A0',3.42,E(k,0,.67))
  shape('M-105 1 C-85 47 -43 52 -4 56 C51 65 77 72 101 43 C102 64 82 83 50 81 L-26 72 Q-107 70 -105 1 Z','#A35232',null,0,E(k,.49,.87))
  shape('M-90 -25 C-62 -66 -33 -79 7 -65 Q22 -58 28 -51 C-30 -59 -68 -32 -90 -25 Z','#F7CD82',null,0,E(k,.42,.91))
  const holes=[[-72,-15],[-33,-48],[47,-22],[-75,21],[19,31],[56,48],[69,-4],[-21,11]]
  for(const [i,[u,v]] of holes.entries()){
    const p=E(k,.57+.024*i,.86+.018*i)
    if(p<=0)continue
    ink('M'+(u-6)+' '+v+' q 7 7 13 -1','#FFDF99',3.63,p)
    disk(u,v-2,(i%3+1)*1.37,'#86422B',p)
  }
 },-.282)
}
function carrot(k,x,y,z=1){
 local(x,y,z,()=>{
   for(let i=-1;i<=1;i++)local(60,-20,1,()=>{
    const p=E(k,.031*(i+1),.41+.037*i)
    const green=i===0?'#65EE86':'#3DA952'
    shape('M-2 5 Q19 -30 27 -57 L14 -78 L20 -76 L18 -105 L34 -91 L41 -113 L53 -94 L61 -95 L53 -78 L61 -76 Q57 -64 38 -58 L7 8 Z',green,'#B3F496',2.73,p)
    ink('M4 -2 Q29 -37 40 -94','#196F42',3.42,E(k,.42,.77))
   },.503*i+.239)
   shape('M-149 59 C-121 39 -30 -17 -8 -38 Q52 -79 82 -27 C97 3 81 31 36 36 C-25 45 -61 52 -149 59 Z','#FF913E','#FFC483',3.79,E(k,.16,.78))
   shape('M-146 58 Q-64 30 24 17 Q78 14 74 -29 Q107 25 42 33 Q-30 45 -146 58 Z','#DD571C',null,0,E(k,.53,.82))
   ink('M-54 12 Q-24 -8 -3 -23 Q31 -48 46 -41','#FFCE7F',8.27,E(k,.6,.88))
   const hits=[[-91,29],[-53,23],[-15,6],[36,-19],[23,16],[64,-13]]
   for(const [i,[u,v]] of hits.entries())ink('M'+u+' '+v+' q4 8 9 12','#A94319',3.51,E(k,.57+.032*i,.91+.018*i))
 },-.23)
}
function raisin(k,x,y,z=1){
 local(x,y,z,()=>{
  shape('M-92 -11 C-98 -22 -92 -38 -70 -50 Q-38 -80 -16 -63 Q-2 -82 22 -65 Q49 -78 68 -54 Q92 -50 92 -21 Q105 12 84 27 Q75 46 61 48 Q52 68 14 60 Q-13 79 -25 56 Q-62 63 -76 47 Q-98 33 -92 -11 Z','#72314C','#FFBB9A',3.8,E(k,0,.55))
  const veins=[
  'M-81 -14 Q-66 -46 -43 -49 Q-60 -30 -49 -11 Q-64 -2 -65 19',
  'M-51 35 Q-23 20 -39 1 C-49 -11 -36 -27 -32 -50',
  'M-23 -48 Q-7 -48 -1 -35 Q22 -24 6 -3 Q-7 -5 -18 8 Q1 21 -4 45',
  'M51 -46 Q28 -31 38 -18 Q23 9 15 18 Q5 42 26 35',
  'M67 -31 Q43 -12 63 -5 Q75 9 52 26 Q44 50 23 52',
  'M74 -13 Q91 7 77 16',
  'M-72 22 Q-51 7 -54 1 Q-40 6 -50 27',
  'M-30 45 Q-5 35 -18 22']
  for(let [i,d] of veins.entries()){
   ink(d,i%2===0?'#AD5065':'#461E38',i%2===0?10.13:7.86,E(k,.26+.036*i,.79+.023*i))
   ink(d,i%2===0?'#F69378':'#BB5A5D',2.83,E(k,.31+.042*i,.85+.014*i))
  }
  ink('M-44 -57 L-29 -61 M-17 -47 Q-5 -43 -5 -32 M-66 -6 L-74 3 M32 22 L42 -2 M43 -31 L50 -39','#FFD89F',5.05,E(k,.59,1))
 },-.263)
}
function pebble(k,x,y,z=1){
 local(x,y,z,()=>{
   shape('M-99 22 Q-104 -16 -83 -38 Q-53 -63 -20 -70 Q19 -77 46 -59 Q103 -17 97 21 Q93 55 37 61 Q-61 80 -94 46 Q-99 34 -99 22 Z','#8F9EBA','#E1E0EE',3.59,E(k,0,.65))
   shape('M-97 23 Q-92 48 -36 32 Q9 38 56 16 Q82 13 88 -4 Q104 32 77 43 Q57 64 -33 64 Q-83 61 -97 39 Z','#465978',null,0,E(k,.5,.81))
   shape('M-79 -31 C-42 -58 -20 -71 9 -63 L45 -43 L3 -41 L-31 -23 L-69 -14 Z','#C7D4E5',null,0,E(k,.48,.795))
   ink('M-73 54 Q-62 45 -64 26 L-41 8 Q-35 -20 1 -23 L21 -42 L45 -48 M-66 54 Q-54 48 -51 24','#D9E9F4',4.25,E(k,.54,.898))
   ink('M-13 11 L-2 13 M23 16 L26 14 M22 -18 L26 -19 M59 -8 L67 -11 M32 47 L37 44','#6B7692',3.12,E(k,.68,.98))
 },.076)
}
function tray(t){
 if(t<1999.81||t>2024.73)return
 // An endless sorting belt: every tread travels around the same oval,
 // and the rollers rotate by exactly the distance of travel / radius.
 const f=E(t,1999.99,2003.12)
 const off=1-E(t,2021.82,2024.57)
 const u=E(t,2012.49,2015.59)
 const k=E(t,2000.61,2003.74)
 const turn=k*Math.PI+(t<2015.61?0:2.17*E(t,2016.53,2019.62))
 scope(off,()=>{
  const a=1086,b=1726,y=603,r=49
  ink('M1086 554 L1726 554 A49 49 0 0 1 1726 652 L1086 652 A49 49 0 0 1 1086 554','#C2C9EB',5.51,f)
  for(const [i,x] of [a,a+160,a+320,a+480,b].entries()){
    const p=E(f,.03*i,.824+.033*i)
    if(p<=.001)continue
    ring(x,y,r-12,'#7386B1',5,1,p,-.5*Math.PI+turn)
    disk(x,y,6.75,'#C1DAFF',p)
    for(let j=0;j<3;j++){
      const th=j*2*Math.PI/3+turn
      line(x+8*Math.cos(th),y+8*Math.sin(th),x+27*p*Math.cos(th),y+27*p*Math.sin(th),'#7386B1',5.73,p)
    }
  }
  const v=win(t,2002.87,2012.96,1.32)
  if(v>0)scope(v,()=>{
    // Use the same bird and the same Cray as the earlier comparison.
    // A small head turn is keyed to “same wages” without moving its foot.
    const ref=308.68+(t-2002.78)*1.61
    pigeon(ref,1624,426,368,307.8,311.46)
    if(t>2004.65)cray(349.7+(t-2004.65)*4.49,1191,381,307,349.67,358.19)
    letters('same wages',1418,135,68,Y,t,2007.12,2009.57)
  })
  if(u>0)scope(u,()=>{
    const raise=E(t,2015.44,2017.28)
    const yy=365-192*raise
    rule(t,1268,yy-63,1366,yy-13,2012.8,2013.8,C,5.38)
    rule(t,1268,yy+63,1366,yy+13,2012.98,2013.99,C,5.38)
    unit(t,1413,yy,48,G,2013.12,2014.54,6.24)
    rule(t,1463,yy,1583,yy,2014.2,2015.52,Y,5.1,1,15)
  })
  const a1=ramp(t,2017.11,2018.37)
  const a2=ramp(t,2017.83,2019.02)
  const next=E(t,2018.86,2019.79)
  if(a1>0&&next<1)scope(1-next,()=>{
    potato(a1,1211,451-59*next)
    carrot(a2,1589,469-40*next,.923)
  })
  if(t>2018.92)scope(E(t,2019.8,2020.61),()=>{
    raisin(ramp(t,2019.67,2020.52),1207,473)
    pebble(ramp(t,2019.99,2020.85),1597,476)
  })
 })
}
function rotate(t){
 const from3D=1-E(t,1993.98,1997.45)
 const turn=E(t,1987.49,1993.27)
 const p=1-turn*from3D
 const x=960-455*E(t,1993.3,1997.21)
 const y=461+3*turn
 P.title(t,P.B0,{prose:turn,alpha:from3D})
 local(x,y,1-.278*E(t,1993.63,1996.49),()=>{
   c.translate(-960,-461+2*E(t,1994.91,1997.45))
   const proj=P.camera(960,mix(472,459,p),1,p)
   P.coordinates(t,proj,1,p)
   const q=1-E(p,.61,.963)
   if(q>0)P.mesh(t,proj,P.B0,{fill:1-E(p,.18,.66),alpha:q})
   const outgoing=1-E(t,1994.73,1996.26)
   P.levels(t,proj,P.B0,{extra:1-E(p,.48,.94),alpha:outgoing})
   P.normal(t,proj,P.B0,{u:E(p,.69,1)*outgoing})
   if(t>=1995.53)scope(E(t,1995.53,1996.96),()=>F.training(t,proj))
 })
}
function produce(t){
 const q=E(t,2021.46,2026.08)*(1-E(t,2038.19,2042.64))
 const revert=E(t,2039.24,2044.96)
 const raise=E(t,2048.74,2053.79)
 const h=E(t,2058.52,2065.32)
 const x=505+455*q
 const yc=464+47*raise
 const z=.722+.204*q+.062*revert
 if(t<1997.45)rotate(t)
 if(t>=1997.45){
   F.input(t,{center:x,centerY:yc,s:z,high:win(t,2026.04,2037.13,.832),labels:1-E(t,2047.39,2050.81)})
 }
 tray(t)
 if(t<1997.45&&t>1996.46){
   local(505,464,.722,()=>{
    c.translate(-960,-459)
    for(let i=0;i<2;i++){
      const a=1997.1+.27*i
      const x=i===0?853:1083
      F.mark(t,x-32,63,i,15,a,a+.66)
      at(i?'cf.hi':'cf.lo',x+33,63,56,t,a+.29,a+.82)
    }
   })
 }
 if(revert>.001){
   const p=1-E(t,2059.22,2063.44)
   F.steep(t,1413,yc,.843,P.B0,E(t,2042.82,2045.98)*p)
 }
 if(raise>.001){
   local(960,112,.89,()=>{
    c.translate(-960,-131)
    scope(raise*(1-h),()=>{
      const r=loss.g(t,960,131,66,false)
      under(t,r[2],2055.32,2056.72,O,.77,win(t,2055.32,2059.51,.82))
    })
   })
 }
}
module.exports={produce,rotate,tray,potato,carrot,raisin,pebble}
