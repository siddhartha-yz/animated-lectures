'use strict'
const S=require('./b-pen.cjs')
const {c,W,scope,E,mix,arc,curve,mark,row,hp,frac,under,say,swipe,trace,local,label,poly,disk,ring,line,ink,smooth,win,fill,G,Y,A,L,B,T,O}=S
const coins=require('./a-coin.cjs'),graph=require('./b-graph.cjs')
async function init(){await coins.init();await S.init()}
function pair(t){
 const u=E(t,1024.6,1035.14),v=E(t,1075.72,1080.75)
 scope(1-E(t,1019.88,1026.76),()=>{
  row(t,1305,167,99,[['X',997.49,998.87],['Y',998.97,1000.76]],.11)
  row(t,1305,323,90,[['x',1005.06,1006.31],['comma',1006.41,1006.82],['y',1007.11,1008.04]],.10)
 })
 scope(1-v,()=>{
  const x=1305-451*u,y=500-372*u
  row(t,x,y,82-7*u,[
   ['P',1008.28,1008.87],['l',1008.91,1009.32],['x',1009.38,1009.73],['comma',1009.75,1009.93],['y',1009.97,1010.35],['r',1010.41,1010.78],['eq',1010.85,1011.46,1,.21],
   ['P',1011.55,1011.93,1,.19],['l',1011.95,1012.11],['x',1012.15,1012.52],['r',1012.56,1012.79],
   ['P',1012.89,1013.31,1,.11],['l',1013.34,1013.52],['y',1013.56,1013.98],['r',1014.05,1014.43]
  ],.036)
  const m=E(t,1025.62,1035.14)
  say('for all',1197+126*m,687-559*m,52,W,t,1014.86,1016.97)
  row(t,1393+125*m,687-559*m,66,[['x',1016.99,1017.34],['comma',1017.41,1017.62],['y',1017.72,1018.41]],.094)
  // At 1070 the hand explicitly points from the independence condition to the denominator.
  swipe(1004,191,369,G,smooth(t,1068.65,1069.87),win(t,1068.58,1075.34,.46))
 })
}
function joint(t){
 // Keep h(x,y) aligned while its logarithm expands below.
 const k=E(t,1079.22,1081.72),l=E(t,1116.82,1122.48)
 const y=390-214*k+268*l,s=96-7*k-27*l
 const eqx=584+289*k-484*l
 const open=E(t,1069.8,1072.31)
 row(t,eqx-.66*s,y,s,[
  ['h',1037.85,1038.78],['l',1038.8,1039.21],['x',1039.25,1039.76],['comma',1039.86,1040.12],['y',1040.16,1040.8],['r',1040.88,1041.66]
 ],.053,1)
 row(t,eqx,y,s,[['eq',1049.16,1050.23]])
 scope(1-E(t,1076.15,1078.41),()=>{
   const xx=1110,sz=94
   row(t,781,390,sz,[['log',1050.41,1052.46]])
   mark('one',xx,390-.72*sz,sz*.95,t,1052.5,1053.24)
   const half=sz*(1.74+.62*open),q=smooth(t,1053.24,1053.67)
   if(q)line(xx-half,390,xx-half+q*half*2,390,W,4.7)
   scope(1-E(t,1070.27,1071.31),()=>row(t,xx,460,86,['P','l','x','comma','y','r'].map((g,i)=>[g,1053.67+.47*i,1054.14+.47*i]),.044))
   scope(E(t,1071.24,1072.27),()=>row(t,xx,460,86,['P','l','x','r',['P',-2,-1,1,.112],'l','y','r'],.044))
 })
 const v=E(t,1077.81,1079.85)
 const yy=678-288*v-214*k+268*l
 const r=88-26*l
 const left=923+133*k-531*l,right=1459+64*k-718*l
 scope(1-E(t,1076.92,1078.35),()=>{
  const sz=83
  row(t,584,678,sz,[['eq',1058.16,1059.14]])
  for(const [j,cx] of [[0,923],[1,1459]]){
   const a=j?1064.92:1059.23
   row(t,cx-sz*1.25,678,sz,[['log',a,a+1.24]])
   frac(t,cx+sz*.98,678,sz,2.27,['P','l',j?'y':'x','r'],a+1.29,a+(j?4.39:4.25))
  }
 })
 row(t,1191+98*k-624*l,yy,r,[['plus',1063.76,1064.89]])
 const folded=E(t,1077.94,1078.55)
 hp(t,left,yy,r,'x',folded)
 hp(t,right,yy,r,'y',folded)
}
// The view is a clean patch of sky, no rain animation or assumed odds.
// The door rotates as a solid panel, projected from the left jamb.
function door(x,y,s,theta){
 local(x,y,s,()=>{
  const a=theta*Math.PI*.465
  fill('M-120 -160 H120 V164 H-120 Z','#123B57')
  fill('M-120 85 C-42 99 12 40 120 71 V164 H-120Z','#127470')
  fill('M-120 125 Q-3 67 120 134 V164 H-120Z','#13A47F')
  ink('M-120 -26 Q-76 -28 -48 -21 Q-21 -9 -9 -24 M41 -84 Q59 -96 84 -89 L114 -89',A,4)
  ink('M-122 167 V-163 H121 V168',W,12)
  ink('M-141 166 H141',T,7)
  function at(x,y){
   const z=x*Math.sin(a)
   const u=1/(1+z/635)
   return [-112+x*Math.cos(a)*u,y*u]
  }
  function pane(x0,y0,x1,y1,color,edge,w){
    const pts=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(([x,y])=>at(x,y))
    c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath()
    c.fillStyle=color;c.fill();S.stroke(edge,w)
  }
  pane(0,-154,225,162,'#3A286A',L,6)
  pane(22,-126,204,16,'#5E3FA4',L,4)
  pane(22,70,204,140,'#523985',L,4)
  const [u,v]=at(203,44)
  disk(u,v,11-3*theta,Y)
  line(u,v,u-26*Math.cos(a),v,Y,8)
 })
}
function demo(t){
 const enter=E(t,1081.15,1082.48),leave=1-E(t,1116.21,1119.46)
 const together=E(t,1102.29,1105.21)-E(t,1112.19,1113.86)
 for(const i of [0,1]){
  const col=i?L:A
  const dx=(i?1:-1)*(405-123*together)
  const x=960+dx,show=i?E(t,1085.97,1087.65):enter
  const accent=win(t,i?1114.93:1112.46,i?1117.3:1115.42,.5)
  scope(leave*show,()=>{
   mark(i?'y':'x',x,313,78+17*accent,t,i?1085.96:1084.66,i?1086.98:1085.69)
   const rise=E(t,1082.57,1084.81)
   if(!i){
    // A toss in midair. The particular outcome is supplied only when MacKay says “tails”.
    const split=E(t,1084.55,1086.46)-E(t,1105.61,1107.29)
    const flips=E(t,1082.63,1085.07)
    coins.coin(x-113*split,563-152*Math.sin(Math.PI*rise),126+9*accent-31*split,4*flips)
    scope(split,()=>coins.coin(x+138-25*split,563,95*split,1))
    say('Tails',x,803,64,A,t,1106.89,1107.46)
   }else{
    door(x,550,.934+.056*accent,.04*E(t,1087.11,1089.09)+.96*E(t,1106.95,1108.87))
    say('not raining',x,803,64,L,t,1107.54,1108.64)
   }
   swipe(x,850,i?291:155,col,1,accent)
  })
 }
}
function draw(t){
 if(t<1081)pair(t)
 if(t>1037)joint(t)
 if(t>1081&&t<1119.5)demo(t)
 if(t>1118.8)scope(E(t,1120.70,1123.88),()=>graph.curve(t,1104,681,.815))
}
module.exports={init,draw,joint,door}
