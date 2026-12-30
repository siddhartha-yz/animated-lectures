'use strict'
// pp. 24–26. Carefully distinguish a (activation) from y (activity).
// In the expanded drawing at 1125 the last index becomes K, not I.
const {c,E,win,scope,mix,local,ink,line,disk,ring,at,dot,math,load,layout,paint,row,slide,underline,under,letters,rule,arrowPath,curve,tip,box,clamp,enter,graph,W,C,G,Y,L,B,O}=require('./ink.cjs')
const {unit}=require('./b-circuits.cjs')
const neutral='#CDE3FA'
async function init(){
 const d={'bw.xK':[math`x_K`,C],'bw.xk':[math`x_k`,C],
 'bw.vdots':[math`\vdots`,O],'bw.a':['a',G],
 'bw.sum':math`\sum`,'bw.low':math`k=1`,'bw.high':'K','bw.plus':'+','bw.eq':'=',
 'bw.f':['f',Y],'bw.l':'(','bw.r':')','bw.tanh':[math`\tanh`,L],
 'bw.log':[math`\frac{1}{1+e^{-a}}`,C],'bw.zero':['0',C],'bw.0':'0','bw.1':'1',
 'bw.eg1':[math`1)`,L],'bw.eg2':[math`2)`,C],
 }
 for(const i of ['1','2','0','K','k'])d['bw.w'+i]=['w_'+i,O]
 await load(d)
}
function sigma(t,x,y,s,u=1){
 scope(u,()=>{
  at('bw.sum',x,y,s,t,1114.13,1115.25)
  at('bw.low',x,y+s*1.086,s*.622,t,1134.89,1136.27)
  at('bw.high',x,y-s*1.034,s*.604,t,1136.51,1137.33)
 })
}
function sum(t,x,y,s,k={}){
 const {show=true,a=1112.61,eq=1113.47}=k
 const r=row(t,x,y,s,[
   ['bw.a',a,eq],['bw.eq',eq,eq+.62,.263],['bw.sum',1114.13,1115.25,.244,0],
   ['bw.wk',1130.02,1132.74,.265],['bw.xk',1132.72,1134.08,.092],
   ['bw.plus',1138.51,1139.23,.199],['bw.w0',1139.31,1141.49,.235]
 ])
 sigma(t,r[2].x,r[2].y,s)
 return r
}
function unitBody(t){
 letters('inputs',391,102,68,C,t,1085.19,1087.67)
 letters('output',1524,241,67,Y,t,1089.06,1091.82)
 const center=[1126,382]
 unit(t,...center,62,G,1092.52,1093.24,7.83)
 const labelY=[222,382,567]
 const paths=[
  [[486,222],[670,271],[880,330],[1067,356]],
  [[486,382],[707,382],[886,382],[1063,382]],
  [[486,567],[666,493],[861,454],[1067,405]]
 ]
 for(let i=0;i<3;i++){
   const a=[1091.99,1093.22,1093.78][i]
   curve(paths[i],W,5.72,1,E(t,a,a+.71))
   const q=[1122.64,1124.09,1126.03][i]
   const replace=E(t,1162.65+i*.25,1163.37+i*.25)
   at(['bn.x1','bn.x2','bw.xK'][i],390,labelY[i],75,t,q,q+1.25,1-replace)
   at('bw.zero',390,labelY[i],75,t,1163.77+i*.18,1164.54+i*.18)
   at(['bw.w1','bw.w2','bw.wK'][i],799,[256,341,526][i],73,t,[1116.31,1117.75,1119.87][i],[1117.88,1118.81,1121.55][i])
 }
 rule(t,1190,382,1627,382,1093.4,1094.5,W,5.94)
 at('bw.vdots',782,438,57,t,1118.83,1119.74)
 at('bn.dots',386,464,61,t,1125.19,1126.08)
 letters('(parameters)',895,159,57,neutral,t,1096.29,1100.72)
 letters('“weights”',892,74,62,O,t,1101.14,1104.34)
 const path=[[693,158],[618,153],[658,244],[655,256]]
 arrowPath(t,path,1104.53,1107.49,O,3.84,14.55)
 rule(t,1120,318,1075,219,1143.39,1145.58,W,5.2)
 at('bw.w0',1167,255,68,t,1145.92,1148.74)
 letters('“bias”',1368,103,59,O,t,1151.62,1155.42)
 rule(t,1308,139,1220,216,1154.76,1156.11,O,4,1,14)
}
function neuron(t){
 enter(t,1167.08,1170.31,unitBody,()=>{},1)
 const y=735-131*E(t,1167.8,1173.5)
 const p=sum(t,1068,y,85)
 letters('activation',449,y,67,G,t,1158.57,1162.93)
 under(t,p[6],1163.73,1165.21,O,.75,win(t,1163.73,1167.37,.73))
}
function fy(t,x,y,s,a,b,which='bw.f'){
 const v=(b-a)/4.47
 return row(t,x,y,s,[
   [which,a,a+1.39*v],['bw.l',a+1.34*v,a+2.29*v,.024],
   ['bw.a',a+2.21*v,a+3.67*v,.024],['bw.r',a+3.67*v,b,.02]
 ])
}
function example(t,id,x,y,s=78){
 if(id===2){letters('step function',x+111,y,63,O,t,1222.56,1226.03);return}
 const a=id?1196.56:1184.79
 fy(t,x-139,y,s,a,a+(id?1.795:1.61))
 at('bw.eq',x+11,y,s,t,a+1.78,a+2.27)
 if(id)fy(t,x+241,y,s,1198.89,1201.73,'bw.tanh')
 else at('bw.log',x+265,y,s,t,1187.03,1190.5)
}
function graphA(t,which,x,y,a,b,extra=true){
 // Separate coordinate systems. Here the origin and the height of
 // the top plateau agree with the axes in the classroom sketch.
 const w=526,h=148
 const lo=x-w/2
 const col=[C,L,O][which]
 const p=(b-a)
 rule(t,lo-22,y,x+w/2+29,y,a,a+p*.285,W,3.55,1,13)
 if(which!==2)rule(t,x,y+(which===0?18:106),x,y-(which?121:175),a+p*.185,a+p*.438,W,3.55)
 at('bw.a',x+301,y+30,54,t,a+p*.69,b+.32)
 if(which===0){
  graph(t,lo,w,z=>y-h/(1+Math.exp(-12.4*(z-.5))),a+p*.344,a+p*.803,col,6.04)
  at('bw.0',x-53,y+37,45,t,a+3.62,a+4.47)
 }
 if(which===1){
  graph(t,lo,w,z=>y-97*Math.tanh(7.8*(z-.5)),a+p*.315,a+p*.884,col,6.04)
 }
 if(which===2){
  rule(t,lo,y,x,y,a+p*.253,a+p*.499,col,5.73)
  rule(t,x,y,x,y-111,a+p*.472,a+p*.59,col,5.73)
  rule(t,x,y-111,x+w/2,y-111,a+p*.59,a+p*.77,col,5.73)
  at('bw.1',x-37,y-117,49,t,1216.23,1217.36)
  at('bw.0',x-33,y-31,45,t,1217.43,1218.19)
 }
}
function functions(t){
 const z=E(t,1236.72,1242.65)
 const p=E(t,1258.92,1263.44)
 if(z<1)scope(1-E(t,1236.46,1239.55),()=>{
  local(0,198*(1-E(t,1180.36,1185.43)),1,()=>{
  letters('output',570,56,58,Y,t,1170.16,1172.99)
  letters('activity',570,136,58,Y,t,1173.28,1176.52)
  at('bn.y',824,91,92,t,1168.52,1169.98)
  at('bw.eq',944,91,86,t,1176.94,1177.86)
  fy(t,1136,91,85,1178.01,1182.41)
  })
  example(t,0,663,303)
  graphA(t,0,1449,369,1190.34,1194.54)
  example(t,2,663,761)
  graphA(t,2,1449,801,1212.85,1217.81)
  ink('M399 197 Q344 197 344 251 L344 440 Q344 518 299 521 Q344 525 344 595 L344 773 Q344 845 399 845',W,4.1,E(t,1218.8,1221.96))
  letters('e.g.',202,517,57,W,t,1220.82,1222.42)
 })
 const y=mix(543,614,z)+44*p
 const x=663-84*z
 example(t,1,x,y)
 graphA(t,1,1449,y,1201.71,1206.6)
 if(z>.001)scope(E(t,1239.55,1242.76),()=>{
  const h=244+113*p
  const r=sum(t,826,h,93)
  underline(t,r[3].x,h+78,130,1246.06,1247.79,O,4,win(t,1246.06,1251.11,1.22))
  underline(t,r[4].x,h+78,110,1247.8,1249.17,C,4,win(t,1247.8,1254.94,.97))
  if(t>=1249.74&&t<1256.11){
    const w=win(t,1249.74,1256.11,1.61)
    rule(t,r[4].x,h-68,r[4].x,h-184,1250.15,1252.02,C,5,w,19)
  }
  under(t,r[0],1254.28,1255.49,G,.832,win(t,1254.28,1261.88,.84))
  arrowPath(t,[[r[0].x,h+119],[r[0].x-6,h+240],[x-58,y-217],[x-95,y-94]],1255.73,1257.68,G,4,15,win(t,1255.73,1260.66,.61))
 })
}
function familiar(t){
 const a=E(t,1277.53,1285.06)
 if(t<1261.25)return
 letters('Familiar!',316,117,66,Y,t,1261.41,1265.15)
 at('bw.eg1',590,117,59,t,1276.99,1277.89)
 letters('VFE',750,117,62,L,t,1265.42,1267.91)
 letters('minimization',1047,117,60,W,t,1267.84,1269.68)
 letters('for a spin system',1497,117,60,W,t,1269.76,1274.13)
}
function draw(t){if(t<1188.93)scope(1-E(t,1183.32,1188.93),()=>neuron(t));if(t>=1168.47)functions(t);familiar(t)}
module.exports={init,neuron,draw,functions,unitBody,fy,graphA,example,sum,sigma,familiar}
