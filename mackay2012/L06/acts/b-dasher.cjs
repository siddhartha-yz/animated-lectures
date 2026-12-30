'use strict'
const S=require('./b-world.cjs')
const {E,mix,win,scope,c,ink,letters,label,underline,rule,row,curve,tip,line,rgb,dot,C,G,Y,V,R,W,T,K,B,O,P}=S
// PDF 16. A steering vector from the central crosshair to the right edge.
// The projection never actually entered a word; retain the uncommitted aim.
function plane(t,x,y,s,appear,vector,zoom){
 if(appear<.0001)return
 scope(appear,()=>{
  c.translate(x,y);c.scale(s,s)
  const origins=[0,23,45,61,81,93,101,110,129,152,163,171,182,197,208,225,236,247,253,267,289,317,322,327,335,343,350]
  const k=1+.37*zoom,anchor=125
  const clip=[-235,-350,637,700]
  c.save()
  c.beginPath();c.rect(...clip);c.clip()
  const shift=139*zoom
  const left=-223,right=351
  const top=-306-(k-1)*anchor
  const h=612*k
  S.box(left,top,right-left,h,Y,.105)
  ink('M'+left+' '+top+'h'+(right-left)+'v'+h+'h-'+(right-left)+'Z',Y,4,appear)
  for(let i=0;i<26;i++){
   const yy=top+origins[i]*h/350,hh=(origins[i+1]-origins[i])*h/350
   const col=[C,P,V,O,G][i%5]
   const z=E(appear,.21+.44*i/26,.39+.44*i/26)
   if(z<=0)continue
   // Nested squares encode available letters, larger targets have more height.
   const w=hh
   S.box(right-w,yy,w,hh-1,col,z*.88)
   if(hh>=24)label(String.fromCharCode(65+i),right-w/2,yy+.49*hh,hh*.81,K,z)
   if(zoom>0)S.box(right+3,yy,hh*.32*zoom,hh-1,col,zoom*.69*z)
  }
  c.restore()
  rule(appear,0,-337,0,337,.12,.76,W,2.9,.79)
  rule(appear,-75,0,77,0,.36,.72,W,2.9)
  const tx=mix(100,307,vector),ty=mix(1,-87,vector)
  rule(vector,0,0,tx,ty,0,.68,R,5.2,1,16)
 })
}
function dasher(t){
 const up=E(t,1070.10,1073.13)
 const tilt=E(t,1087.29,1091.18)
 const aside=E(t,1093.12,1096.31)
 const x=960
 const z=1-E(t,1092.28,1093.38)
 const nameY=mix(681,728,up)-500*aside
 letters('Dasher',mix(x,542,aside),nameY,88,G,t,1055.34,1057.68)
 const orient=mix(1086.4,1090.11,tilt)
 const dx=572
 const y=mix(405,499,up)
 const vec=[[x+222,y-79],[x+162,y-191],[x+422,y-218],[x+530,y-114]]
 scope(z,()=>{
  letters('Gesture',x+dx,y,92,Y,t,1061.30,1063.53)
  scope(1-up,()=>{
   // His original example of scribbling with a stick.
   ink('M1255 275 q 170 -218 128 -95 C1320 327 1523 -17 1505 157 Q1487 266 1598 158 Q1676 56 1626 237 Q1619 284 1777 153',Y,4.8,E(t,1063.71,1066.72))
  })
  letters('Text',x-dx,y,92,C,t,1068.56,1070.27)
  rule(t,x+370,y,x-411,y,1066.39,1069.64,Y,5.2,1,23)
  letters('writing',x,y+76,59,W,t,1052.05,1055.17)
  const h=238
  letters('Text',x-dx,h,92,C,t,1071.50,1072.95)
  letters('Bit string',x+dx,h,90,Y,t,1073.53,1075.62)
  rule(t,x-411,h,x+360,h,1072.71,1074.45,C,5.1,1,23)
  letters('compression',x,h-84,59,W,t,1071.15,1072.96)
  letters('real number',x+dx,377,50,G,t,1075.86,1077.52)
  rule(t,x+dx-196,377,x+dx-339,377,1080.52,1082.76,G,4,1,15)
  const A=win(t,1086.76,1093.51,.74)
  rule(t,x+370,y,x-411,y,1087.29,1090.18,G,5.8,A,23)
 })
 if(aside>0||t>1081.78){
  const appear=Math.max(win(t,1081.81,1087.11,.85),aside)
  const zoom=win(t,1084.17,1087.10,.82)
  const vector=aside>.01?E(t,1095.78,1098.53):E(t,1083.20,1086.61)
  const p=mix(.27,1,aside)
  plane(t,mix(947,1308,aside),mix(369,457,aside),p,appear,vector,zoom)
 }
 letters('free software',542,423,69,W,t,1096.09,1097.85,aside)
 underline(t,542,491,374,1098.05,1100.51,G,4,aside)
}
function draw(t){
 const p=E(t,1045.84,1053.17)
 letters('arithmetic coding',960,mix(434,235,p),83,G,t,1044.43,1047.02,1-E(t,1051.38,1055.11))
 if(t>1052.0)scope(1-E(t,1104.62,1108.33),()=>dasher(t))
 if(t>1102.59)letters('random samples',960,668,86,G,t,1105.76,1109.62)
}
module.exports={draw,plane}
