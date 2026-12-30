const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
// PDF 21–23. The teacher notices that his three peaks do not line up,
// erases the top two and uses a straight chalk line to centre them.
const F=require('./b-field.cjs')
const axis={X:x=>835+481*(x-1),Y:s=>664-683*s*s}
const sliceSig=[.335,.557,.732],centres=[0,37,-27]
const {X,Y:yS}=axis
async function init(){
 await load({bGam:[math`\Gamma`,V],bsN:[math`\sigma_N^2`,Y],bsM:[math`\sigma_{N-1}^2`,G]})
}
function dashed(t,x,y,X,Y,a,b,col,w=3){
 const p=E(t,a,b)
 if(p<=0)return
 c.save();c.setLineDash([11,10]);line(x,y,mix(x,X,p),mix(y,Y,p),col,w);c.restore()
}
function projection(t){
 const y=yS(F.s0),z=yS(F.s1)
 const w=2.94
 const xpos=347
 const tmp=win(t,1050.44,1058.67,2.43)
 scope(tmp,()=>{
  const k=E(t,1050.44,1057.37)
  for(let i=0;i<7;i++){
   const x=835+(i-3)*89
   const u=E(k,i*.046,.69+i*.046)
   const q=(x-835)/481
   const s0=Math.sqrt(q*q+F.s0**2)
   const a=F.s0/s0,ht=186*Math.pow(a,5)
   F.outer(r=>{
     const s=.08+r*.71
     return [mix(x,xpos,u)-ht*Math.exp(-F.loss(s/s0)),yS(s)]
   },V,2.4,.76)
  }
 })
 rule(t,xpos,203,xpos,674,1056.42,1058.19,W,3)
 const xN=835
 scope(1-win(t,1050.14,1058.97,1.74),()=>{
 disk(xN,y,7.6,Y,E(t,1032.58,1034.37))
 dashed(t,xN,y,460,y,1034.53,1038.71,Y,3.1)
 rule(t,460,y,427,y+34,1038.81,1039.44,Y,3)
 dot('bsN',401,y+58,53,t,1039.61,1043.95)
 })
 const ht=171
 F.outer(r=>{
   const s=.819-.75*r
   return [xpos-ht*Math.exp(-F.loss(s/F.s1,4)),yS(s)]
 },G,5.2,1,E(t,1058.65,1061.93))
 dashed(t,xpos-ht,z,457,z,1062.37,1064.87,G,w)
 disk(xpos-ht,z,6.7,G,E(t,1062,1062.63))
 rule(t,xpos-ht-2,z-10,xpos-ht-48,z-60,1064.63,1065.59,G,2.6)
 dot('bsM',115,z-109,55,t,1065.91,1069.51)
}
function slice(t,i){
 const s=sliceSig[i],x=1510,y=yS(s),w=268,ht=.335*119/s,unit=442*s/Math.sqrt(5)
 const col=[C,G,Y][i],a=[977.18,978.08,978.94][i],b=a+.97
 rule(t,1179,y,526,y,a,b,col,3.16,.91)
 const initial=[981.66,983.83,985.13][i],redraw=[0,1007.38,1012.08][i]
 const erase=E(t,1001.42+(2-i)*.1,1002.78+(2-i)*.34)
 function path(xcentre,k,curve,alpha=1){
  if(alpha<.001||t<k)return
  scope(alpha,()=>{
   rule(t,x-w,y,x+w,y,k+.25,k+1,W,2.4,.71)
   F.outer(r=>{
     const xx=x-w+2*w*r
     const d=(xx-xcentre)/unit
     return [xx,y-ht*Math.exp(-.5*d*d)]
   },col,5.2,1,E(t,k,k+curve))
  })
 }
 path(x+centres[i],initial,i===2?2.13:1.48,i===0?1:1-erase)
 if(i>0)path(x,redraw,i===1?2.68:2.26)
}
function draw(t){
 const enter=E(t,959.36,962.62)
 const quit=E(t,1082.15,1089.74)
 scope(enter*(1-quit),()=>frame(960+214*quit,440-83*quit,1-.24*quit,()=>{
  rule(t,368,664,1210,664,959.83,962.62,W,3.7,1,17)
  dot('bmu',1184,723,69,t,962.82,963.92)
  rule(t,457,732,457,72,964.02,965.54,W,3.7,1,17)
  dot('bvar',379,89,66,t,965.29,966.74)
  F.red(t,axis,968.06,1.06,2.04,5.5)
  for(let i=0;i<3;i++)slice(t,i)
  rule(t,1121,376,1262,376,979.92,981.54,W,3.52,1,15)
  const g=1510
  const old=1-E(t,1001.43,1002.96)
  rule(t,g,181,g,604,991.05,993.74,W,3.45,old*.8)
  rule(t,g,604,g,149,1004.46,1005.92,W,3.45,.81)
  dot('bxi',g,658,62,t,994.36,995.49)
  rule(t,835,646,835,683,996.79,997.35,C,3.85)
  dot('bxi',835,721,62,t,997.26,998.63)
  rule(t,756,133,756,749,1021.28,1024.34,V,3.8,1,17)
  dot('bGam',756,805,64,t,1024.94,1026.81)
  if(t>1030)projection(t)
 }))
}
module.exports={init,draw,axis}
