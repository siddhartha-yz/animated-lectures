// pp.12–15. The intersection is exactly the common interval of the
// two marginal bars. Its endpoints stay fixed in the conditional partitions.
const {c,W,C,V,G,B,Y,E,M,ramp,mix,scope,letters,ink,win,mark,line,row,along,load,box,brace,fly,slant,geom,layout,paint,underline}=require('./ink.cjs')
const {signal}=require('./a-network.cjs')
async function init(){
 await load({iY:[M`P(y)`,W],iJoint:'H(X,Y)',iX:['H(X)',V],iYy:['H(Y)',G],
  ixY:[M`H(X\mid Y)`,V],iyX:[M`H(Y\mid X)`,G],iDash:'-',iPS:[M`P(x\mid y)`,Y],
  iXn:['X',V],iYn:['Y',G],iQ:['Q',C]})
}
function bayes(t){
 const a=E(t,363.19,367.29)
 // Left side is the inverse question. The channel itself goes from x to y.
 scope(1-E(t,373.81,377.33),()=>{
  const pairs=layout(1226,173,78,[['ncond',360.53,362.36],['nvar',362.39,363.89]],.18)
  paint(t,pairs)
  along(1214-324,243,1214+324,243,E(t,361.42,363.52),W,4)
  mark('nq',787,243,79,t,363.12,363.79)
  mark('iY',1214,314,78,t,363.83,364.91)
  mark('ninf',523,243,84,t,364.82,366.47)
  mark('nx',652,576,99,t,365.84,367.12)
  mark('ny',1268,576,99,t,368.14,369.61)
  along(719,570,1195,570,E(t,366.81,369.04),C,5,1,22)
  fly([[1228,643],[1112,772],[791,772],[694,643]],E(t,369.30,371.94),Y,5,23)
  slant(523,307,326,t,369.64,371.66,Y)
 })
}
function bar(t,a,b,x,y,w,h,col,key,s,alpha=1,dx=0){
 const p=E(t,a,b),l=x-w/2,r=x+w/2,u=y-h/2,d=y+h/2
 if(p<.001)return
 scope(alpha,()=>{
  box(l,u,w*p,h,col,.12)
  along(l,u,r,u,p,col,3)
  along(l,d,r,d,p,col,3)
  along(l,u,l,d,E(t,a,a+.32*(b-a)),col,3)
  along(r,u,r,d,E(t,a+.68*(b-a),b),col,3)
  mark(key,x+dx,y,s,t,a+.22*(b-a),b+.12*(b-a))
 })
}
function entropy(t){
 const shift=E(t,375.36,381.62),q=E(t,401.96,406.20)
 const top=133,high=105
 const left=216,right=1704,start=852,end=1262
 const shrink=E(t,411.24,414.69)
 c.save();c.translate(960-448*shrink,437);c.scale(1-.449*shrink,1-.449*shrink);c.translate(-960,-437)
 scope(1-E(t,415.86,420.64),()=>{
   scope(1-E(t,381.87,383.76),()=>{
    const k=E(t,376.84,380.81)
    mark('iXn',657+63*shift,459,110,t,373.14,375.17)
    mark('iYn',1263-63*shift,459,110,t,374.33,376.72)
    along(841,459,1079,459,k,W,3.5)
    brace(960,567,659,44,Y,E(t,377.91,380.41))
    letters('joint ensemble',960,674,55,Y,t,377.65,380.69)
   })
   bar(t,381.42,384.92,960,top,1488,high,W,'iJoint',69)
   bar(t,388.05,390.01,(left+end)/2,317,end-left,high,V,'iX',66,1,-160*E(t,400.60,404.73))
   bar(t,390.02,391.87,(start+right)/2,482,right-start,high,G,'iYy',66,1,197*E(t,400.60,404.73))
   const reveal=E(t,392.22,394.36),both=E(t,396.45,399.95)
   for(const [x,y,col] of [[start,535,G],[end,371,V]]){
    along(x,y,x,625,reveal,col,2.3,1)
   }
   bar(t,394.21,395.87,(left+start)/2,687,start-left,112,V,'ixY',65)
   bar(t,395.66,397.15,(end+right)/2,687,right-end,112,G,'iyX',65)
   const p=E(t,397.24,399.20)
   // The two lines between the bars, not an independent Venn circle,
   // tell us precisely which piece is common to X and Y.
   if(p>.001){
    const y=631,H=112
    box(start,y,(end-start)*p,H,Y,.19)
    ink('M '+start+' '+y+' h '+(end-start)+' v '+H+' h '+(start-end)+' Z',Y,4,ramp(t,397.24,399.20))
    mark('ni',(end+start)/2,687,66,t,399.42,402.25)
    const light=win(t,404.69,412.46,1.38)
    scope(light,()=>{
     box(start,264,end-start,106,Y,.15)
     box(start,429,end-start,106,Y,.15)
     along(start,264,start,631,E(t,404.32,408.88),Y,3.4)
     along(end,264,end,631,E(t,404.32,408.88),Y,3.4)
     brace((start+end)/2,756,end-start-8,32,Y,E(t,406.45,407.89))
     letters('dependence',(start+end)/2,836,51,Y,t,407.11,409.07)
    })
   }
 })
 c.restore()
}
function coding(t){
 const move=E(t,445.42,451.07)
 const x=960+482*move+485*(1-E(t,417.61,422.48)),y=427+17*move,k=1.073-.073*move
 const f=win(t,426.10,432.38,1.15)
 scope((1-.83*E(t,524.91,532.88))*(1-E(t,536,540)),()=>{
  signal(t,x-(x-436)*E(t,524.09,530.58),y,1.01+(k-1.01)*(1-E(t,524.09,530.58)),{
   keys:[[414.17,414.86],[415.43,416.18],[415.07,415.91],[416.11,416.92]],
   strokes:[[414.76,416.32],[416.63,418.34],[417.44,419.43],[415.73,417.52]],
   rates:[[420.23,422.49],[426.08,427.63],[427.05,428.43],[421.08,423.13]],
   lettersAt:[[417.98,419.12],[418.63,419.73]],
   pick:[0,f,f,0],
   alpha:[1-.36*f,1,1,1-.36*f],
  })
  scope(1-E(t,444.82,448.24),()=>{
   letters('binary symmetric channel',960,88,58,C,t,424.58,426.59)
   for(let i=0;i<2;i++){
    const start=i?437.12:435.47,ctr=i?1629:291
    letters(i?'decoding':'encoding',ctr,427,63,W,t,start,start+1.50)
    const x1=i?1351:445,x2=i?1468:569
    along(x1,427,x2,427,E(t,start-.15,start+1.14),i?G:V,5,1,19)
   }
   brace(960,730,1441,51,Y,E(t,432.19,434.64))
   letters('reliable communication',960,829,54,Y,t,432.24,435.12)
   slant(819,870,179,t,440.35,443.96,Y)
  })
  scope(1-E(t,457.11,460.98),()=>{
   letters('inference',572,236,62,W,t,453.02,454.36)
   mark('ninf',572,342,77,t,453.31,454.97)
   letters('information measures',572,550,62,W,t,454.86,456.54)
   mark('ni',572,667,79,t,455.72,457.18)
  })
  scope(1-E(t,522.97,525.74),()=>channel(t,541,233,1))
 })
}
function channel(t,x,y,k,late=false){
 const a=late?[750.04,753.31]:[465.56,467.36],
       b=late?[755.76,757.52]:[460.30,463.22],
       j=late?[761.06,763.39]:[469.12,470.98]
 const row0=layout(x,y,61*k,[['njoint',...j],['nq',j[0]+.39,j[1]],['nvar',...a],['ncond',...b]],.20)
 const [joint,eq,px,cond]=row0
 // Assemble the joint distribution from the given green component and chosen violet one.
 const p=late?E(t,759.12,762.44):E(t,467.56,470.39)
 const pxX=late?418:310,coX=late?1467:762
 paint(t,[joint,eq,{...px,x:mix(pxX,px.x,p)},{...cond,x:mix(coX,cond.x,p)}])
 if(!late){
  const sub=E(t,468.11,471.83)
  const label1='input distribution',label2='channel'
  letters(label1,pxX-55,125,43,V,t,464.58,466.55,1-sub)
  letters(label2,coX,125,43,G,t,458.85,460.77,1-sub)
  underline(cond,t,478.51,480.48,485.99,G,4)
  underline(px,t,486.55,488.20,493.93,V,4)
  underline(joint,t,493.80,495.41,499.64,C,4)
  const lift=E(t,487.05,494.83)
  const words=win(t,472.61,488.72,.9)
  scope(words,()=>{
   mark('ni',x,y+277,78,t,473.00,474.50)
   letters('information measures',x,y+389,48,W,t,472.32,474.11)
  })
  const z=E(t,495.92,499.47)
  if(z>.001){
   mark('ninf',x,402,70,t,496.34,498.34)
   const line1=layout(x,597,57,[['ni',499.43,501.44],['nq',501.5,502.10],['iX',501.80,502.68],['iDash',502.40,502.71],['ixY',502.54,503.88]],.15)
   paint(t,line1)
   row(t,line1[1].l,713,57,[['nq',503.62,504.15],['iYy',503.95,504.71],['iDash',504.44,504.85],['iyX',504.66,505.99]],.15,0)
   slant(x,461,geom.ninf.w*70,t,511.45,512.41,Y,win(t,511.27,514.09,.54))
   slant(line1[0].x,657,line1[0].w,t,513.28,514.71,Y,win(t,513,517.60,.71))
  }
  scope(win(t,516.29,523.89,.68),()=>{
   letters('reliable communication',1442,784,52,Y,t,519.18,521.86)
  })
 }
}
function draw(t){
 if(t>359&&t<378)bayes(t)
 if(t>372&&t<421)entropy(t)
 if(t>413&&t<541)coding(t)
}
module.exports={init,draw,channel}
