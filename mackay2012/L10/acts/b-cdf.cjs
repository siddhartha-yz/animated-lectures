'use strict'
// pp.16–17. Three chalk marks supply the two-bin thought experiment,
// and another three, redrawn at 1026s, supply the CDF. Keep their orders
// and jump positions exact, including during the overlay with the model.
const {c,E,mix,win,scope,stroke,letters,label,math,at,row,load,line,rule,curve,tip,underline,hand,ink,ring,disk,box,rgb,C,Y,G,W,L,O,B,T,R}=require('./chalk.cjs')
const M=require('./window.cjs')
async function init(){
 await M.init()
 await load({
  'b1':['1',C],'b2':['2',C],'b5':['5',L],'b6':['6',L],
  'bF1':['F_1',C],'bF2':['F_2',C],
  'b0':'0','b3':math`\tfrac{1}{3}`,'b23':math`\tfrac{2}{3}`,'b33':'1',
  'bλ':[math`\lambda`,Y],
 })
}
function number(t,k,x,y,a,b,u=1){
 at(k,x,y,57,t,a,b,u)
 ring(x,y,55,L,3.3,u,E(t,b-.16,b+.66),.3)
}
function two(t){
 const wait=E(t,941.6,946.14),grow=E(t,953.65,955.44)
 const q=wait*(1-grow)
 const x=mix(237,920,q),w=mix(1446,816,q),y=mix(216,265,q),h=mix(221,182,q)
 const strip=[x,y,w,h]
 const cut=.5-.316*E(t,932.89,935.01)+.191*E(t,934.95,937.6)
 if(t>=920.12){
  const leave=1-E(t,953.04,954.09)
  scope(leave,()=>{
   M.strip(t,strip,920.14,2.19)
   M.dots(t,strip,921.88,4.46,C,3.38-q*.91)
   const z=x+cut*w
   M.bracket(t,x,y-45,w*cut,927.14,928.12,C,1,13)
   M.bracket(t,z,y-45,w*(1-cut),928.04,929.12,O,1,13)
   const p=E(t,927.07,929.08)
   box(x,y,w*cut,h,C,.09*p)
   box(z,y,w*(1-cut),h,O,.13*p)
   rule(t,z,y-73,z,y+h+36,927.06,929.35,L,4)
   at('bF1',x+w*cut/2,y+h+107,62,t,937.28,938.67)
   at('bF2',x+w*(1+cut)/2,y+h+107,62,t,938.61,939.92)
   if(t>=943){
    const x0=204,y0=560
    number(t,'h.3',150,207,943.29,945.62)
    M.axes(t,[x0,y0,538,287],943.74,945.89)
    // Return to the five uncalibrated chalk dashes, not a fitted dataset.
    const coords=[[.104,.665],[.321,.478],[.541,.344],[.688,.215],[.865,.157]]
    for(let [i,[u,v]] of coords.entries()){
     const z=x0+490*u,b=y0-287*v,s=945.62+i*.21
     rule(t,z-10,b,z+9,b-2,s,s+.31,C,5)
    }
    letters('fit a straight line',471,661,50,L,t,946.51,951.05)
   }
  })
 }
}
const crosses=[[.121,.48],[.277,.435],[.646,.41]]
const cuts=[.151,.232,.349,.425,.518,.614]
function possibilities(t){
 number(t,'h.4',mix(958,164,E(t,954.12,956.44)),139,951.33,952.65,1-E(t,1018.18,1021.5))
 const x=320,w=1314,y=383,h=246
 const u=E(t,953.83,956.82)
 if(u>0){
  rule(t,x,y+h,x+w,y+h,953.83,956.12)
  rule(t,x,y+h+18,x,y-49,954.27,955.33)
  rule(t,x+w,y+h+18,x+w,y-49,955.39,956.72)
 }
 for(let [i,[a,b]] of crosses.entries()){
  const s=[956.95,957.36,958.11][i]
  M.cross(t,x+w*a,y+h*b,16,s,s+.48)
 }
 const on=E(t,968,970.08),second=E(t,970.76,972.21)
 const chosen=mix(cuts[4],cuts[1],second)
 const s1=E(t,972.99,976.1)
 for(let i=0;i<6;i++){
  const z=x+w*cuts[i],s=[961.52,962.35,963.05,963.63,964.08,964.59][i]
  const f=1-.7*on*(1-s1)
  rule(t,z,y-73,z,y+h+19,s,s+.36,L,3.6,f)
 }
 if(t<967.92)return
 const z=x+w*chosen
 scope(on*(1-s1),()=>{
  line(z,y-73,z,y+h+19,L,5)
  box(x,y,w*chosen,h,C,.11)
  box(z,y,w*(1-chosen),h,O,.1)
  for(let i of [0,1]){
   const n=i?1:2,k1='b'+n,k2='b'+(3-n),q=i?x+w*(1+chosen)/2:x+w*chosen*.5
   at(k1,q,724,69,t,968.46+i*.77,969.35+i*.77,1-E(t,970.76,971.45))
   at(k2,q,724,69,t,971.43+i*.18,971.98+i*.16)
  }
 })
 const norm=E(t,977.87,979.18)
 if(norm>0){
  M.bracket(t,x+w*.157,711,w*.067,980.11,981.6,L)
  M.bracket(t,x+w*.34,711,w*.28,981.73,983.54,L)
  const v=E(t,984.15,987.31)
  const n=mix(.34,.62,v)
  line(x+w*n,y-72,x+w*n,y+h+18,L,5.34,win(t,983.59,989.71,.48))
 }
 if(t<991)return
  // MacKay points back to the earlier ways of handling the histogram.
 const fade=1-E(t,1004.77,1008.58)
 scope(fade,()=>{
  const xs=[525,693,966,1232,1405]
  for(const [i,k] of ['bF1','bF2','h.log','h.F','h.3'].entries()){
    if(i===4)continue
    const z=xs[i]+(i===3?-126:0)
    const s=[996.28,997.34,999.84,1000.41][i]
    at(k,z,172,55,t,s,s+.95)
  }
  rule(t,771,171,853,171,999.23,999.89,L,3.4,1,13)
  letters('“fit”',1342,169,56,L,t,1000.72,1002.21)
 })
}
const obs=[.188,.337,.576]
const cdf=u=>-Math.expm1(-2.7*u)/-Math.expm1(-2.7)
const emp=u=>obs.filter(x=>u>=x).length/3
function steps(t,x,y,w,h){
 rule(t,x,y,x+w*obs[0],y,1032.05,1033.37,C,5)
 at('b0',x-42,y,44,t,1032.24,1033.18)
 const ts=[1033.35,1034.76,1036.21]
 for(let i=0;i<3;i++){
  const s=ts[i],l=x+w*obs[i],r=x+w*(obs[i+1]||1),z=y-h*(i+1)/3
  rule(t,l,z+h/3,l,z,s,s+.46,C,5)
  rule(t,l,z,r,z,s+.41,s+(i===2?1.64:1.31),C,5)
  const q=i===2?1038.14:s+.16
  at(['b3','b23','b33'][i],x-45,z,i===2?47:51,t,q,q+.77)
  const v=win(t,1061.61+i*.95,1062.71+i*.95,.29)
  if(v>.001)line(l,z+h/3,l,z,Y,6.8,v)
 }
}
function drawCDF(t){
 const q=E(t,1044.14,1047.12)
 const x=mix(361,246,q),y=751,w=mix(1174,1344,q),h=mix(321,310,q)
 const y0=mix(157,261,q),h0=mix(155,91,q)
 number(t,'b5',143,147,1022.25,1023.72,1-E(t,1142.14,1144.5))
 const sl=[x,y0,w,h0]
 M.strip(t,sl,1024.64,2.44)
 for(let [i,v] of obs.entries()){
  const a=x+w*v,st=[1026.86,1027.41,1027.94][i]
  M.cross(t,a,y0+h0*(i===1?.57:.48),13,st,st+.42)
  const p=win(t,1032.89+i*1.49,1035.3+i*1.49,.59)+win(t,1061.38+i*.98,1062.82+i*.98,.41)
  if(p>.001){
   c.save();c.setLineDash([9,9]);line(a,y0+h0+7,a,y-i*h/3,C,2.45,p);c.restore()
  }
 }
 M.axes(t,[x,y,w+73,h+56],1029.21,1031.52)
 letters('CDF',x-130,y-h*.56,45,C,t,1039.65,1043.74)
 steps(t,x,y,w,h)
 if(t<1044.58)return
 // Same x coordinates above and below. The area to the left of u in
 // the density equals the height of the continuous CDF at u.
 const base=201,f=u=>base-141*Math.exp(-2.7*u)
 M.axes(t,[x,base,w+66,157],1045.36,1046.91)
 M.trace(t,x,w,f,1046.71,1048.51,G,4.8)
 at('bλ',x+w*.364,86,56,t,1047.63,1048.91)
 letters('PDF',x+w*.623,86,52,G,t,1049.55,1052.4)
 const p=E(t,1057.32,1059.94)
 if(t>1048.51){
  const z=E(t,1048.51,1050.51)*(1-E(t,1055.59,1056.71))
  const g=Math.max(z,p)
  if(g>.001){
   c.beginPath();c.moveTo(x,base)
   for(let i=0;i<=128;i++)c.lineTo(x+w*i*g/128,f(g*i/128))
   c.lineTo(x+w*g,base);c.closePath()
   c.save();c.fillStyle=G;c.globalAlpha*=.26;c.fill();c.restore()
  }
 }
 const q0=E(t,1052.24,1054.18)
 if(q0<=0)return
 letters('CDF',x+w+135,y-h*.8,46,G,t,1053.33,1055.73)
 M.trace(t,x,w,u=>y-h*cdf(u),1057.32,1059.94,G,4.6)
 if(t>=1057.32&&p<1){
  const z=x+w*p
  line(z,f(p),z,base,G,4);disk(z,y-h*cdf(p),6,G)
 }
 if(t<1071.3)return
 const high=win(t,1071.73,1074.83,.5)
 if(high>0){
  line(x+obs[0]*w,y-h/3,x+obs[1]*w,y-h/3,C,7,high)
  M.trace(t,x+w*obs[0],w*(obs[1]-obs[0]),u=>y-h*cdf(mix(obs[0],obs[1],u)),1072.91,1073.8,G,7,high)
 }
 if(t<1079.7)return
 const times=[1079.94,1080.19,1080.49,1080.84,1081.19,1081.54,1081.83,1082.08]
 const marked=[.037,.072,.109,.153,.211,.247,.275,.306]
 function dist(v,s,fade=1,sw=3.7){
  const xx=x+v*w
  const y1=y-emp(v)*h,y2=y-cdf(v)*h
  rule(t,xx,y1,xx,y2,s,s+.25,Y,sw,fade)
 }
 for(let [i,s] of times.entries())dist(marked[i],s)
 for(let j=0;j<7;j++){
  const q=win(t,1086.12+j*.32,1116+j*.36,.64)
  if(q>.001)dist((marked[j+1]+marked[j])/2,1086.12+j*.32,q,2.8)
 }
 const a=E(t,1097.77,1100.11),b=E(t,1106.94,1108.85)
 if(a>0){
  const end=.335+b*.647
  M.bracket(t,x,812,w*end,1097.77,1100.1,Y,1,11)
  for(let i=0;i<20;i++)dist(.353+i*.032,1106.83+i*.099,1-E(t,1118.37,1121.1),2.9)
 }
}
module.exports={init,two,possibilities,drawCDF,number,obs}
