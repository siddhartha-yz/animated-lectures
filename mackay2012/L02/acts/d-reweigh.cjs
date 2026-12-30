'use strict'
const S=require('./cInk.cjs')
const {c,W,C,Y,R,V,G,B,K,T,mix,E,win,scope,arc,load,row,mark,along,line,ink,label,slant,hand,stroke,disk,rgb,tau}=S
const {tilt,order,sign,HUES,positions,proposals,rest}=require('./cBalance.cjs')
const {ball,scale}=require('./b-scale.cjs')
const {aim,labelTable,unpack,rel}=require('./d-board.cjs')
const {cake,slices,fan,plate,twirl,centers,assgn,pieces}=require('./d-cake.cjs')
const seq=q=>unpack(q).sort((a,b)=>a.m.localeCompare(b.m))
const compare=[[2,4,2],[3,2,3]]
const ref=[rel[2],proposals[2]]
const M=String.raw
async function init(){await load({dQT:[M`\frac{1}{4}`,C],dQB:[M`\frac{1}{4}`,HUES[2]],dA:['24',Y],dB:['8',G],dD:['1',G],dC3:['3',C],dC2:['2',Y],dC33:['3',HUES[2]],dN:['8',W],dWhy:['?',W]})}
function table(t){
 const start=E(t,2450.44,2454.39)
 // The small balance reopens and its twelve balls are returned to the bench.
 if(start<1){
   scope(1-E(start,.01,.23),()=>{
     c.beginPath();c.rect(0,317,1920,573);c.clip();cake(2450)
   })
   label('on the table',1459,163,42,W,1-E(start,0,.22))
 }
 const x=mix(712,561,start),y=mix(169,390,start),s=mix(.496,.685,start)
 const open=E(t,2450.82,2452.91)
 const pre=positions(x,y,s,...rel[0],0,open)
 const still=positions(x,y,s,'','','GGGGLHHHLLLH',0,1)
 const on=positions(x,y,s,...rel[1],0,1)
 const after=positions(x,y,s,...rel[2],0,1)
 const swap=E(t,2524.31,2526.81)
 const a=[...pre.l,...pre.off,...pre.h],b=unpack(still),q=unpack(on),h=unpack(after)
 const st=E(t,2452.15,2454.76)
 const left=E(t,2491.98,2493.65),right=E(t,2493.65,2495.52)
 scale(x,y,s)
 let panel={...still}
 for(let prop of ['cx','base','w'])panel[prop]=mix(pre[prop],mix(still[prop],on[prop],(left+right)/2),st)
 rest(panel)
 for(let i=0;i<12;i++){
   const ix=[4,5,6,7,8,0,1,9,2,3,10,11][i]
   let v=ix<2?left:ix<4?right:E(t,2494.29,2496.28)
   let [xx,yy]=arc([a[i].x,a[i].y],[b[i].x,b[i].y],st,-(i<4||i>=8?31:0),i<4?-78:i>=8?78:0)
   const ang=ix<2?-115:ix<4?91:0
   ;[xx,yy]=arc([xx,yy],[q[ix].x,q[ix].y],v,0,ang)
   if(ix===1||ix===2){
     ;[xx,yy]=arc([xx,yy],[h[3-ix].x,h[3-ix].y],swap,ix===1?-126:-37)
   }
   ball(xx,yy,q[ix].r,q[ix].m)
 }
 label('on the table',561,808,43,W,E(start,.84,1))
 aim(on.l,R,win(t,2516.71,2519.43))
 aim(on.h,V,win(t,2518.96,2521.37))
 aim(after.l,C,win(t,2526.50,2527.72,.29))
 aim(after.h,C,win(t,2527.61,2528.75,.29))
 aim(after.off.slice(4),Y,win(t,2528.42,2535.44))
 const sx=1310,sy=364,dx=1644
 const newOrder=E(t,2508.42,2510.6)
 const dropped=win(t,2520.78,2525.46,.64)
 for(let j=0;j<3;j++){
   const v=sy+(j-1)*219
   const xA=1069,yA=sy
   along(xA,yA,mix(1470,1142,E(t,2506.55,2508.28)),v,E(t,2457.46+j*.51,2458.1+j*.51),HUES[j],4,1,17)
   const isActual=[E(t,2536.18,2537.81),E(t,2531.32,2533.11),E(t,2537.93,2539.84)][j]
   const yes=(j===0)?Math.max(dropped,isActual):j===1?Math.max(win(t,2508.22,2511.87),isActual):isActual
   sign(sx,v,250,j,yes,yes)
   if(j===0){
     along(sx-82,v-74,sx+82,v+74,E(t,2521.29,2522.14),R,7,dropped)
     along(sx+82,v-74,sx-82,v+74,E(t,2522.11,2523.10),R,7,dropped)
   }
   const key=['df14','df02','df22'][j]
   const [xx,yy]=arc([dx,v],[dx,sy+(j===0?0:j===1?-1:1)*219],newOrder,0,[103,-103,0][j])
   const a=2460.17+j*1.17
   let m=E(t,2538.42+(j===2?.92:0),2539.8+(j===2?.92:0))
   if(j===0)m=0
   mark(key,xx,yy,94,t,a,a+1.19,(1-m)*(j===1?1-dropped:1))
   if(j>0&&m>0)mark(j===1?'dQT':'dQB',xx,yy,72,t,2538.97+(j===2?.92:0),2540.30+(j===2?.92:0),m)
 }
 mark('dq',dx,768,74,t,2464.04,2464.81,1-E(t,2520.86,2522.71))
}
function cakeBars(t,x,y,s,j){
 let food=[]
 for(let k=0;k<3;k++){
   const n=compare[j][k]
   let dt=[2543.02,2544.91,2545.9][k]
   const yy=y+(k-1)*126*s
   let u=E(t,dt,dt+1.05)
   if(!u)continue
   scope(u,()=>{
     plate(x,yy+22*s,108*s,HUES[k],u)
     let r=68*s
     let list=fan(x,yy-21*s-17*(1-u),r,Array.from({length:n},(_,i)=>i))
     slices(list)
   })
 }
}
function duel(t,fold=0){
 const first=E(t,2541.34,2543.48)
 const h=E(t,2556.58,2560.63),u=E(h,0,.76),other=E(h,.49,1)
 const select=E(t,2572.3,2575.42)
 function display(j,alpha){
   const x=482
   const lev=j===0?mix(390,mix(440,229,u),first):mix(656,414,select)
   const s=(j===0?1-.23*u:.77+.23*select)
   const xS=mix(561,mix(x,470,1-s),first),size=mix(.685,.57*s,first)
   const trans=E(fold,.15,1)
   const xq=mix(xS,1489,trans),yq=mix(lev,670,trans),zq=mix(size,.391,trans)
   const q=positions(xq,yq,zq,...ref[j],0,1)
   scale(xq,yq,zq)
   rest(q)
   for(let b of unpack(q))ball(b.x,b.y,b.r,b.m)
   scope(1-E(fold,0,.32),()=>{
   const dx=mix(1310,mix(999,947,(1-s)/.23),first),fx=mix(1644,mix(1150,1081,(1-s)/.23),first)
   for(let k=0;k<3;k++){
     let y=lev+(k-1)*mix(219,126*s,first)
     sign(dx,y,mix(250,158*s,first),k,1)
     if(k===1)mark('df14',fx,y,mix(94,67*s,first))
     else{
       const p=E(first,.4,.74)
       mark(k===0?'dQT':'dQB',fx,y,mix(72,65,first),t,-1,0,1-p)
       mark('df'+k+compare[j][k],fx,y,67*s,t,2542.57,2543.55,p)
     }
     if(first<1)along(1069,364,1142,364+(k-1)*219,1,HUES[k],4,1-E(first,0,.27),17)
   }
   if(first<1)label('on the table',561,808,43,W,1-E(first,0,.31))
   cakeBars(t,fx+203,lev,s,j)
   const tx=mix(960,1678,E(u,0,.5)),ty=mix(807,lev,E(u,.44,.98)),sz=mix(78,56,E(u,.01,.49))
   if(j===0)row(t,tx,ty,sz,[['dH',2548.42,2549.39],['deq',2549.39,2549.91],['dcompare',2549.91,2551.11],['dbit',2551.11,2552.71,1,.25]],.18)
   else row(t,tx,ty,sz,['dH','dgt','dcompare',['dbit',-1,0,1,.25]],.18)
   if(j===0)slant(tx,ty+sz*.82,sz*5.53,t,2552.66,2553.78,Y,1-E(t,2560.02,2562.34))
   else {
     const active=E(t,2573.17,2575.4)
     slant(tx,ty+sz*.85,sz*5.56,t,2573.32,2575.08,G)
     const ax=win(t,2581.4,2591.68,.7)
     scope(ax,()=>{
       // MacKay's upper limit is the uniform vector. The closest integer split is not that vector.
       row(t,960,796,72,[['dterm',2582.44,2583.2],['deq',2583.23,2583.76],['duniform',2583.84,2585.36]],.17)
       along(934,835,987,751,E(t,2585.09,2585.76),R,5)
     })
   }
   })
 }
 scope(1-E(select,0,.42),()=>display(0))
 scope(other,()=>display(1))
}
module.exports={init,compare,table,duel}
