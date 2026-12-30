// Cambridge 2012, Lecture 2. Second weighing, first three student proposals.
'use strict'
const {c,W,Y,C,G,V,R,mix,E,win,pulse,scope,ink,hand,label,along,line,box,load,row,layout,at,paint,move,mark}=require('./cInk.cjs')
const {sign,HUES,tilt,x0,s0,order,proposals,positions,rest,scheme}=require('./cBalance.cjs')
const {scale,ball}=require('./b-scale.cjs')
const T=String.raw
async function init(){
 await load({
   sh:['H',Y],equal:'=',smaller:'<',bigger:'>',one:['1',G],tail:['.5',G],bit:T`\mathrm{bit}`,bits:T`\mathrm{bits}`,es:T`\mathrm{s}`,
   z:['0',C],half:[T`\tfrac{1}{2}`,Y],halfr:[T`\tfrac{1}{2}`,HUES[2]],
   eq2:'=',two:[T`\tfrac{2}{8}`,Y],quarter:[T`\tfrac{1}{4}`,Y],
   three:[T`\tfrac{3}{8}`,C],threer:[T`\tfrac{3}{8}`,HUES[2]],five:[T`\tfrac{5}{8}`,Y]
 })
}
const signs=[
 [[1932.55,1935.33],[1979.35,1981.47],[1995.61,1997.56]],
 [[2148.21,2150.88],[2102.69,2106.81],[2125.19,2128.85]],
 [[2016.75,2019.73],[2019.89,2022.56],[2023.1,2026.11]]
]
const probabilities=[
 [[['z',1978.47,1979.11]],[['half',1993.54,1994.69]],[['halfr',2000.23,2001.6]]],
 [[['z',2146.31,2146.94]],[['five',2113.58,2115.59]],[['threer',2143.31,2144.66]]],
 [[['three',2062.73,2064.19]],[['quarter',2045.16,2046.26],['eq2',2046.26,2046.77],['two',2046.77,2047.44]],[['threer',2064.2,2065.65]]]
]
function outcomeFocus(j,i,t){
 const times=[
   [[1935.1,1979.25],[1980.9,1995.4],[1997.3,2001.91]],
   [[2147.14,2156.7],[2106.35,2122.74],[2128.66,2146.0]],
   [[2068.57,2083.35],[2030.89,2053.57],[2057.97,2065.65]]
 ]
 return win(t,...times[j][i],.48)
}
function split(j,i,sx,sy,dy,fade,t){
 let a=[1919.37,2092.65,2011.63][j],d=[.96,.69,.87][j]
 const p=E(t,a+i*d,a+(i+.94)*d)
 along(sx,sy,sx+76,dy,p,HUES[i],3.8,fade,15)
}
function quantity(j,x,y,s,t){
 if(j===0)return row(t,x,y,s,[['sh',2002.74,2003.44],['equal',2003.56,2004.09],['one',2005.03,2005.62],['bit',2005.86,2007.22,1,.22]],.22)
 if(j===1)return row(t,x,y,s,[['sh',2170.31,2171.7],['smaller',2173,2174],['one',2174.55,2175.25],['bit',2175.49,2177.35,1,.22]],.22)
 // Extend the old lower bound in place: retain its H, relation and 1.
 const base=[['sh',2182.36,2183.3],['bigger',2183.42,2183.99],['one',2184.17,2184.68]]
 const b=['bit',2184.8,2185.75,1,.22],r=E(t,2198.14,2199.78)
 let A=layout(x,y,s,[...base,b],.22)
 let B=layout(x,y,s,[...base,['tail',2200.17,2201.43,1,0],b,['es',2201.46,2202.43,1,0]],.22)
 paint(t,[move(A[0],B[0],r),move(A[1],B[1],r),move(A[2],B[2],r),move(A[3],B[4],r),B[3],B[5]])
}
function display(j,y,t,opened=0){
 const x=mix(x0,561,opened),cy=mix(y,390,opened),s=mix(s0,.685,opened)
 const th=[-win(t,1997.22,2002.0,.84),-win(t,2128.42,2146.0,.91),win(t,2068.41,2083.38,.94)][j]*tilt
 const q=positions(x,cy,s,...proposals[j],th,opened)
 scale(x,cy,s,th)
 rest(q)
 for(let b of [...q.l,...q.h,...q.off])ball(b.x,b.y,b.r,b.m)
 const note=E(opened,.83,1)
 label('on the table',x,q.base+61,43,W,note)
 function point(list,col,u){
  if(u<=0||!list.length)return
  let a=list[0],b=list[list.length-1],px=(a.x+b.x)/2,py=a.y-q.r-18
  if(list.length>1)along(a.x-q.r*.85,py,b.x+q.r*.85,py,E(u,0,.75),col,4,u)
  along(px,py-53,px,py-(list.length>1?8:0),E(u,.2,1),col,4.8,u,17)
 }
 // Refer only to the sets singled out on the board. In particular the two
 // causes at 2074/2079 are the left L and either *right* H, not all six.
 if(j===0){
  point(q.l,G,Math.max(win(t,1926.62,1928.73,.36),win(t,1965.8,1969.06,.43)))
  point(q.h,V,Math.max(win(t,1928.62,1930.66,.36),win(t,1943.21,1963.75),win(t,1968.94,1976.81)))
  point(q.off,R,win(t,1986.67,1993.85))
  point(q.h,V,win(t,1998.33,2001.54))
 }else if(j===1){
  point(q.l,G,Math.max(win(t,2095.0,2096.27,.34),win(t,2154.01,2156.93,.35)))
  point(q.h,V,Math.max(win(t,2096.10,2098.33,.34),win(t,2143.8,2146.64,.37),win(t,2150.62,2154.3)))
  point(q.off.slice(0,5),Y,win(t,2115.98,2122.69))
 }else{
  point(q.off.slice(0,2),V,win(t,2047.59,2053.44))
  point(q.l.slice(2),V,win(t,2071.46,2076.58))
  point(q.h.slice(0,2),R,win(t,2077.05,2082.86))
 }
 const sx=mix(1150,1310,opened),sy=mix(y,364,opened),spacing=mix(80,219,opened)
 for(let i=0;i<3;i++){
  let yy=sy+(i-1)*spacing
  let [a,b]=signs[j][i],focus=outcomeFocus(j,i,t)
  let p=E(t,a,b)
  split(j,i,1084,sy,yy,E(opened,.71,1),t)
  sign(sx,yy,mix(146,250,opened),i,p,focus)
  let px=mix(1350,1644,opened)
  row(t,px,yy,mix(42,76,opened),probabilities[j][i],.1)
 }
 // His three pen strokes grouping each probability distribution, bottom first.
 const a=[2168.22,2166.62,2164.27][j]
 if(t>a){
  const X=1465
  ink('M '+1270+' '+(y-120)+' h195 v240 h-195','#84C5FC',3.3,E(t,a,a+1.2))
 }
 quantity(j,mix(1675,1457,E(opened,.58,1)),mix(y,775,E(opened,0,.68)),mix(55,74,E(opened,.58,1)),t)
}
function rowAt(j,y,alpha=1){scope(alpha,()=>display(j,y,2204.8))}
function end(){order.forEach((y,j)=>rowAt(j,y))}
function draw(t){
 // Focus one working line. Come back to the same three rows for each choice.
 const intervals=[[1915.6,1918.82,2007.93,2009.87],[2090.26,2092.59,2157.4,2161.82],[2010.04,2012.67,2087.81,2090.14]]
 const clamp=z=>Math.max(0,Math.min(1,z))
 const mag=intervals.map(([a,b,u,v])=>clamp((t-a)/(b-a))*clamp((v-t)/(v-u)))
 for(let j=0;j<3;j++){
  let alpha=1-E(Math.max(mag[(j+1)%3],mag[(j+2)%3]),0,.14)
  scope(alpha,()=>{
   c.translate(423*(1-E(t,1915.22,1918.72)),0)
   display(j,order[j],t,E(mag[j],.14,1))
  })
 }
}
module.exports={init,draw,end,rowAt}
