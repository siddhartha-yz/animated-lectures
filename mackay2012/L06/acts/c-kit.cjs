'use strict'
const S=require('./b-world.cjs'),{E,mix,win,scope,letters,box,line,ink,c,C,O,W,K,G,V,Y,B,T,R,P,math,load,rule,row,dot,underline}=S
const white='#E9F4FA',brown='#BF702F',copper='#E59A58',night='#142743'
const ask=math`\mathord{?}`
async function init(){
 await S.init()
 await load({
  cx:['x',C],cy:['y',Y],fl:['f',R],nf:['1-f',G],inv:[math`\frac1p`,Y],
  p:['p',Y],pc:'P',pr:'P(',clos:')',cW:[math`\mathrm W`,white],cB:[math`\mathrm B`,copper],
  capW:[math`\mathrm W`,night],capB:[math`\mathrm B`,'#FFF4DC'],
  fthird:[math`\frac13`,C],fsix:[math`\frac16`,Y],
  a23:[math`\tfrac23`,G],a13:[math`\tfrac13`,C],a16:[math`\tfrac16`,Y],
  b23:[math`\frac23`,G],b13:[math`\frac13`,O],
  sr:['=',G],nr:[math`\ne`,R],halfW:[math`\tfrac12`,W],
  ...Object.fromEntries([...'ABCDZEFGHY'].map(k=>['upper'+k,[math`\mathrm{`+k+'}',C]])),
  cOne:'1',cZero:'0',cSix:'6',cSeven:'7',
  ...Object.fromEntries([...'ABCZ'].map(k=>['v'+k,[math`\mathrm{`+k+'}',[C,Y,V,G]['ABCZ'.indexOf(k)]]])),
  hhead:[math`\mathrm{front}`,C],htail:[math`\mathrm{reverse}`,Y],
  hov:[math`\mathrm{other}`,Y],same:[math`\mathrm{same}`,V],
  slash:math`\mid`, hh:[math`\frac12`,W],cmp:[math`\stackrel{?}{=}`,V],
 })
}
const prefs=['WW','BB','BW']
// A rigid two-sided 150 × 215 physical card. Perspective is taken from a
// camera normal to the display, with a hinge through the card's centre.
// Lettering belongs on the chalk diagrams only, not on the paper itself.
const pi=Math.PI
function card(x,y,s,front,rev,turn=0,opts={}){
 const {alpha=1,p=1,spin=0,pitch=0,unknown=0,high=0}=opts
 if(alpha<=0||p<=0||s<=0)return
 const angle=turn*pi,ca=Math.cos(angle),sa=Math.sin(angle)
 const ct=Math.cos(pitch),st=Math.sin(pitch)
 const side=ca*ct>=0?1:-1
 const z=front==='?'&&rev==='?'?'?':side===1?front:rev
 const hue=z==='?'?night:z==='W'?white:brown
 const col=S.rgb(hue,night,unknown)
 const pen=S.rgb(S.rgb(z==='W'?white:z==='B'?copper:B,B,unknown),Y,high)
 c.save();c.translate(x,y);c.rotate(spin);c.scale(s,s)
 function project(u,v,d=0){
  const X=u*ca+d*sa,Z=d*ca-u*sa
  const f=1030/(1030-Z*ct-v*st)
  return [X*f,(v*ct-Z*st)*f]
 }
 function outline(d,r=5,w=75,h=107.5){
  const a=(u,v)=>project(u,v,d).join(' ')
  return 'M'+a(-w+r,-h)+' L'+a(w-r,-h)+' Q'+a(w,-h)+' '+a(w,-h+r)+' L'+a(w,h-r)+' Q'+a(w,h)+' '+a(w-r,h)+' L'+a(-w+r,h)+' Q'+a(-w,h)+' '+a(-w,h-r)+' L'+a(-w,-h+r)+' Q'+a(-w,-h)+' '+a(-w+r,-h)+' Z'
 }
 scope(alpha,()=>{
  const zi=side*1.5
  const q=E(p,.27,1)
  if(q>.001){
   const {Path2D}=require('@napi-rs/canvas')
   c.fillStyle=col
   scope(q,()=>c.fill(new Path2D(outline(zi))))
   if(Math.abs(sa)>.04)ink(outline(-zi),pen,1.85,1,q)
  }
  ink(outline(zi),pen,2.8+high*1.5,p)
 })
 c.restore()
}
function face(t,letter,x,y,s,a=-1,b=0,alpha=1,hot=0){
 const hue=letter==='W'?white:letter==='B'?brown:night
 const p=E(t,a,b)
 if(p<=0)return
 scope(alpha,()=>{
  const h=1.11*s,w=.91*s
  box(x-w/2,y-h/2,w,h,hue,.95*E(p,.03,.72),.027*s)
  if(hot>.001)S.wrap(t,x,y,w+10,h+10,-1,0,G,hot,3.35)
  dot(letter==='W'?'capW':letter==='B'?'capB':'qm',x,y,.69*s,t,a+.07*(b-a),b)
 })
}
function pair(t,key,x,y,size,marks=[-1,-.7,-.4,0],focus=[0,0],alpha=1){
 const s=size,h=.64*s
 const r=x+s,left=x-s,top=y-h,bot=y+h
 scope(alpha,()=>{
  const [a,b,d,e]=marks
  const outer=E(t,a,b)
  if(outer>0)ink('M'+left+' '+bot+' L'+left+' '+top+' L'+r+' '+top+' L'+r+' '+bot+' L'+left+' '+bot,C,3.3,outer)
  rule(t,x,top,x,bot,b,b+.5*(d-b),C,3.1)
  face(t,key[0],x-s*.5,y,s,b,d,1,focus[0])
  face(t,key[1],x+s*.5,y,s,d,e,1,focus[1])
 })
}
const xs=[430,960,1490]
const marks=[[1673.58,1674.75,1675.62,1676.83],[1684.04,1685.32,1686.20,1687.34],[1691.93,1693.74,1694.67,1695.92]]
function trio(t,y=217,sz=154,x=960,gap=530,focus=[0,0,0,0,0,0],alpha=[1,1,1]){
 for(let i=0;i<3;i++)pair(t,prefs[i],x+(i-1)*gap,y,sz,marks[i],focus.slice(2*i,2*i+2),alpha[i])
}
function values(t,i,x,y,s,late=false){
 let a=late?-2:1760.07+i*.51,b=late?-1:a+.83
 if(i<3){
  return row(t,x,y,s,[['p',a,b],[['lt','gt','eq'][i],a+.15,b+.28],['halfW',a+.38,b+.73]],.22)
 }
 letters("don't know",x,y,s*.735,W,t,a,b+.31)
}
function vote(t,x,y,s,opts={}){
 let {late=false,dy=137,live=true,point=0,answer=true}=opts
 for(let i=0;i<4;i++){
  const yy=y+dy*i, a=late?-2:1759.82+i*.51
  dot('v'+'ABCZ'[i],x-3.21*s,yy,s*.89,t,a,a+.75)
  values(t,i,x,yy,s,late)
  const m=late?-1:[1774.68,1780.62,1785.71,1768.12][i]
  if(live)dot(['cZero','cSeven','cSix','cOne'][i],x+3.37*s,yy,s*.94,t,m,m+.75)
  if(answer&&i===1){
   rule(t,x+5.21*s,yy,x+4*s,yy,1879.67,1880.88,G,3.7,1,14)
   dot('a23',x+6.13*s,yy,s*.97,t,1878.89,1880.11)
  }
  if(point===i+1)rule(t,x-4.95*s,yy,x-3.95*s,yy,-1,0,O,4.3,1,18)
 }
}
module.exports={...S,init,card,face,pair,prefs,xs,marks,trio,white,brown,copper,night,values,vote}
