// Inherit the actual three alternatives from the previous part of the board.
// All times in this file are MacKay's clock. Never move a mark that is still being written.
'use strict'
const S=require('./cInk.cjs')
const {c,W,C,Y,R,V,G,B,K,T,mix,E,win,scope,arc,load,row,mark,layout,move,paint,at,along,line,ink,label,slant,hand}=S
const {tilt,order,x0,s0,proposals,sign,HUES,positions,rest}=require('./cBalance.cjs')
const {ball,scale}=require('./b-scale.cjs')
const prev=require('./cSecond.cjs')
const M=String.raw
async function init(){
 await prev.init()
 const g={
   dH:['H',Y],dX:['(X)',W],dI:['I',Y],dp:[M`\mathbf{p}`,C],d1:['p_1',G],d2:['p_2',G],dlast:['p_I',G],
   dl:M`\{`,dr:M`\}`,dcomma:',',dmore:M`\ldots`,
   dsum:M`\sum_{i=1}^{I}`,dterm:['p_i',G],dlog:M`\log_2`,dinv:[M`\frac{1}{p_i}`,G],
   duniform:[M`\frac{1}{I}`,Y],deq:'=',dq:['?',Y],dmax:M`\max_{\mathbf p}`,dmaxH:M`\max`,
   dhalf:[M`\frac12`,Y],dh1:[M`\frac18`,HUES[0]],dh3:[M`\frac38`,HUES[2]],
   dcompare:['1.5',G],dgt:'>',dless:'<',dbit:M`\mathrm{bits}`
 }
 for(let j=0;j<3;j++)for(let i=0;i<=5;i++){
   g['df'+j+i]=[i===0?'0':M`\tfrac{`+i+'}{8}',HUES[j]]
   g['dc'+j+i]=[String(i),HUES[j]]
 }
 await load(g)
}
const three=[1,4,3]
const unpack=q=>[...q.l,...q.h,...q.off]
const rel=[['GGGG','LLLH','LHHH'],['HH','LL','GGGGLHLH'],['HL','HL','GGGGLHLH']]
function aim(group,tint,p){
 if(p<=0||!group.length)return
 const a=group[0],b=group[group.length-1],mid=(a.x+b.x)/2
 const y=a.y-a.r-19
 if(b.x>a.x)along(a.x-a.r*.84,y,b.x+a.r*.84,y,E(p,0,.78),tint,4,p)
 along(mid,y-56,mid,y-5,E(p,.15,1),tint,4.5,p,17)
}
function labelTable(q,alpha=1){rest(q);label('on the table',q.cx,q.base+61,43,W,alpha)}
function detail(t,leave=0){
 const open=E(t,2218.52,2222.36)
 const gone=E(t,2217.84,2219.6)
 if(t<=2217.84)return prev.end()
 if(gone<1){
   // Remove the first mini-scale from the previous view, retaining its ink.
   scope(1-gone,()=>{
     prev.rowAt(1,440);prev.rowAt(2,714)
     c.beginPath();c.rect(996,0,924,328);c.clip()
     prev.rowAt(0,166)
   })
 }
 const x=mix(x0,561,open),y=mix(166,390,open),s=mix(s0,.685,open)
 const u=E(t,2226.83,2228.92)
 const right=win(t,2274,2293.7,1.20),left=win(t,2294.0,2299.35,1.18)
 const theta=tilt*(right-left)
 const from=positions(x,y,s,...proposals[0],theta,open),q=positions(x,y,s,...rel[0],theta,open)
 scope(1-E(leave,0,.28),()=>{
   scale(x,y,s,theta)
   labelTable(q,E(open,.8,1))
   for(let b of [...q.l,...q.h.slice(0,3),...q.off.slice(1)])ball(b.x,b.y,b.r,b.m)
   let top=from.h[3],bot=from.off[0]
   ball(...arc([top.x,top.y],[bot.x,bot.y],u,-44,145),top.r,'L')
   ball(...arc([bot.x,bot.y],[top.x,top.y],u,-150,-82),top.r,'H')
   aim(q.l,G,win(t,2222.64,2225.58,.46))
   aim(q.h.slice(0,3),V,win(t,2225.46,2227.64,.46))
   aim(q.h.slice(3),R,Math.max(win(t,2228.84,2230.75),win(t,2289.48,2293.56)))
   aim(q.off.slice(0,1),V,win(t,2245.51,2247.93,.41))
   aim(q.off.slice(1),R,win(t,2247.95,2251.64))
   aim(q.off,Y,win(t,2266.24,2271.08))
   aim(q.h.slice(0,3),V,win(t,2294.62,2299.21))
   along(1077,364,1144,364,E(t,2230.64,2231.86),W,4,1,17)
 })
 const signs=[[2235.91,2238.72],[2232.41,2234.91],[2239.39,2242.20]]
 const fills=[[2285.96,2287.73],[2265.04,2266.36],[2294.72,2296.06]]
 for(let j=0;j<3;j++){
   let ey=364+(j-1)*219
   let p=[right,Math.max(win(t,2251.8,2256.31),win(t,2264.47,2270.94)),left][j]
   sign(mix(1310,429,leave),mix(ey,350+(j-1)*167,leave),mix(250,153,leave),j,E(t,...signs[j]),p)
   mark(['dh1','dhalf','dh3'][j],mix(1644,639,leave),mix(ey,350+(j-1)*167,leave),mix(76,54,leave),t,...fills[j])
 }
 mark('dH',1644,760,85,t,2304.92,2306.38,1-leave)
 mark('dq',1735,760,79,t,2306.52,2308,1-leave)
 scope(1-E(leave,0,.13),()=>ink('M1510 40 H1788 V686 H1510',B,4,E(t,2296.5,2298.99)))
}
function maxima(t,exit=0){
 if(t<2312)return detail(t)
 const snap=E(t,2312.42,2316.92)
 const space=E(t,2320.62,2323.84)
 if(space<1)scope(1-space,()=>detail(t,snap))
 const sh=E(t,2359.66,2361.82)
 const grow=E(t,2381.23,2383.53)
 const lift=E(t,2318.47,2322.53)
 const cx=mix(1216,960,space)
 const s=mix(93,83,lift)
 const vec=[['dI',2318.03,2319.67],['dp',2330.36,2331.03,1,.61],['deq',2331.09,2331.52],['dl',2327.74,2328.71],['d1',2322.12,2323],['dcomma',2323.02,2323.21],['d2',2323.33,2324.07],['dcomma',2324.08,2324.26],['dmore',2324.28,2324.89],['dcomma',2324.96,2325.10],['dlast',2325.11,2326.4],['dr',2326.74,2327.47]]
 const a=layout(cx,188,s,vec,.13)
 // His I is on its own, then makes room for the members of the alphabet.
 const first=a[0];first.x=mix(1140,first.x,lift)
 scope(1-exit,()=>{
   paint(t,a)
   const v=layout(960,452,100,[['dmax',2341.05,2345.27],['dH',2334.09,2335.04,1,.29],['dX',2335.12,2337.81,1,.025],['dq',2346.73,2348.58,1,.29]],.2)
   const w=[v[0],...layout(960,433,92,[['dH'],['dX',-1,0,1,.025],['deq',2362.05,2362.5],['dsum',2362.74,2363.73],['dterm',2363.74,2364.52],['dlog',2364.67,2365.94],['dinv',2366.04,2367.81]],.17)]
   const center=E(t,2338.36,2341.34)
   const before=layout(960,452,100,['dH','dX'],.025)
   for(const j of [1,2])v[j]=move({...v[j],x:before[j-1].x},v[j],center)
   scope(1-E(sh,0,.18),()=>paint(t,[v[0]]))
   paint(t,v.slice(1,3).map((q,i)=>move(q,w[i+1],E(sh,.19,1))))
   paint(t,w.slice(3))
   scope(1-sh,()=>paint(t,[v[3]]))
   // Once the sum has been written the question comes back to the choice of p.
   const lp=win(t,2367.77,2374.32)
   along(a[1].x-38,247,a[1].x+38,247,E(t,2368.32,2369.19),Y,4.4,lp)
   scope(E(t,2343.33,2346.19)*(1-E(t,2359.09,2360.33)),()=>ink('M680 303 Q788 268 974 283 T1391 292',C,4,E(t,2343.41,2346.34)))
   const pos=layout(960,735,86,[['dterm',2382.33,2383.36],['deq',2383.53,2384.04],['duniform',2384.36,2386.53]],.21)
   paint(t,pos)
   hand('uniform',598,730,.83,t,2380.75,2382.52,Y,6)
 })
}
module.exports={init,maxima,aim,labelTable,unpack,rel,three}
