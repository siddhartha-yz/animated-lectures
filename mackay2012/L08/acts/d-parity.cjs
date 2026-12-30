const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
const {chalk}=S
const A=require('./d-average.cjs')
const F=require('./d-event.cjs')
async function init(){
 let d={pH:[math`\mathbf h`,G],pT:[math`\mathbf h^{\mathsf T}`,G],pSub:[math`\mathbf h^{(1)}`,G],
 pCtx:math`\pmod 2`,pEq:math`\equiv`,pProb:math`P`,pQ:['?',Y],pz:['0',T],po:['1',T],
 pHalf:[math`\tfrac 12`,Y],pFair:math`\left(\tfrac12,\tfrac12\right)`,pNt:[math`N`,V],
 pOne:['1',Y],pZero:['0',C],pDot:math`\cdot`,pFixed:math`\ne`,pAnd:math`,\quad`}
 for(let j=1;j<=4;j++)d['ph'+j]=[math`h_`+j,G]
 await load(d)
}
function question(t,x,y,s,a=3123.95,answer=false){
 const k=['pProb','hopen','pT','dX','heq','h0','hmod','hclose','heq',answer?'aRR':'pQ']
 const q=layout(x,y,s,k,.128)
 const marks=[a,a+.46,a+1.01,a+3.96,a+4.65,a+5.14,a+5.59,a+6.23,a+6.61,a+7.11,a+7.58]
 let pp=paint(t,q.map((g,i)=>({...g,a:marks[i],b:marks[i+1]})))
 return pp
}
function text(t){
 letters('fixed',328,116,61,W,t,3094.45,3095.76)
 dot('dX',462,116,75,t,3095.6,3096.14)
 row(t,598,117,70,chalk('dNeZ',3096.49,3098.14))
 scope(win(t,3098.42,3111.01,1.8),()=>{
  A.notation(t,1279,115,74,3099.11,3102.88)
  row(t,1291,232,66,chalk('Hn dNe cwTilde',3102.57,3105.31))
  underline(t,598,187,166,3105.68,3107.01,T,4)
 })
 letters('binary',842,115,61,C,t,3110.97,3112.42)
 letters('length',1113,115,61,W,t,3112.29,3113.62)
 dot('pNt',1266,117,73,t,3113.56,3114.28)
 dot('pH',456,238,73,t,3117.57,3118.95)
 letters('random',716,238,58,G,t,3118.51,3121.43)
 row(t,986,237,65,chalk('pFair',3120.47,3123.62))
 letters('length',1278,238,61,W,t,3121.89,3123.71)
 dot('pNt',1430,237,73,t,3123.6,3124.56)
}
function example(t){
 const r=E(t,3147.64,3152.21),u=E(t,3191.72,3195.4)
 const pos=i=>[596,813,1030,1247][i]
 local(mix(960,556,u),mix(678,400,u),mix(1+.11*r,.84,u),()=>{
   c.translate(-960,-677)
   letters('e.g.',282,673,52,W,t,3114.8,3116.28,1-E(t,3190.97,3193.04))
   row(t,412,608,70,chalk('dX dColon',3115.96,3117.18))
   row(t,412,740,70,chalk('pH dColon',3118.45,3119.83))
   const m=1-.49*E(t,3198.52,3200.6)
   for(let j=0;j<4;j++){
    const x=pos(j),a=3116.45+j*.65,b=3121.58+.62*j
    dot(j?'po':'pz',x,610,78,t,a,a+.77,j?1:m)
    dot('ph'+(j+1),x,740,74,t,b,b+.69,j?1:m)
    rule(t,x,658,x,680,3195.12+.61*j,3195.67+.61*j,j?G:C,4,j?1:m)
    const w=win(t,3179.46,3187.42,1.24)
    underline(t,x,803,97,3179.45+j*.79,3180.34+j*.79,G,4,w)
    const v=j?win(t,3189.31,3194.3,.86):win(t,3187.49,3190.39,.83)
    underline(t,x,657,76,j?3189.86+.35*j:3188.07,j?3190.7+.35*j:3188.69,T,4,v)
   }
   const size=win(t,3150.27,3164.65,1.33)
   for(let i=0;i<4;i++)rule(t,pos(i)-49,820,pos(i)+49,820,3150.5+i*.73,3151.33+i*.73,V,3.8,size)
 })
}
function equation(t){
 const p=E(t,3206.01,3209.63)
 const x=mix(1377,1416,p),y=mix(401,321,p)
 const s=69
 const a=['pT','dX','heq','ph2','hplus','ph3','hplus','ph4','hmod']
 const Tm=[3195.28,3196.55,3198.7,3199.76,3201.35,3201.89,3203.04,3203.74,3204.52,3205.47]
 const v=layout(x,y,s,a,.105)
 paint(t,v.map((g,i)=>({...g,a:Tm[i],b:Tm[i+1]})))
 for(let j=0;j<3;j++){
  const u=E(t,3207.77+.88*j,3209.34+.88*j)
  const xx=mix(v[3+2*j].x,619+j*342,u),yy=mix(y,551,u)
  if(u>0)scope(1-E(t,3244.97,3248.16),()=>{
   dot('ph'+(j+2),xx,yy,58,t,0,1,u)
   coin(t,xx,yy+145,78,3208.07+.87*j,j)
  })
 }
}
function coin(t,x,y,r,a,j){
 const p=smooth(t,a,a+1.67)
 if(p<=0)return
 const u=E(t,3220.48,3222.26)+E(t,3223.41,3225.62)
 const ca=Math.cos(u*Math.PI)
 const k=u>=.5&&u<1.5?'pZero':'pOne'
 const col=k==='pZero'?C:Y
 local(x,y,r/80,()=>{
  const f=Math.abs(ca)
  c.scale(Math.max(f,.025),1)
  ink('M0 -80 A80 80 0 1 1 0 80 A80 80 0 1 1 0 -80',col,5.8,p)
  ink('M0 -67 A67 67 0 1 1 0 67 A67 67 0 1 1 0 -67',col,2.8,clamp(p*1.56-.54))
  // The lecturer shows the two sides, without tossing a random example.
  dot(k,0,0,83,t,3220.1,3220.79,E(t,3220,3220.48))
 })
}
function branch(t){
 const exchange=E(t,3245.89,3248.41),r=1-E(t,3258.15,3262.23)
 scope(r,()=>{
  for(let j=0;j<2;j++){
   const xx=mix(1626,1517,exchange),yy=(j?750:555)
   letters(j?'even':'odd',xx,yy,64,j?C:Y,t,j?3216.11:3215.29,j?3217.24:3216.15)
   dot('aRR',xx+162,yy,80,t,3241.47+.29*j,3242.49+.45*j)
   underline(t,xx,yy+59,137,3236.19,3237.82,Y,4,j?0:win(t,3236.1,3242.18,1.08))
  }
  scope(1-E(t,3244.07,3246.68),()=>{for(let j=0;j<3;j++)dot('pHalf',619+j*342,829,61,t,3229.57+j*.63,3230.77+j*.66)})
  if(t>=3245){
   scope(E(t,3245.03,3246.21),()=>{
    coin(t,258,648,65,3246.61,0)
    letters('even',557,750,63,C,t,3248.91,3250.71)
    letters('odd',557,555,63,Y,t,3248.83,3249.89)
    // Adding zero preserves the parity. Adding one interchanges the two rows.
    for(const j of [0,1]){
     const xy=j?750:555,op=j?555:750
     rule(t,682,xy,1376,xy,3252.63,3254.87,C,4.4,1,20)
     rule(t,682,xy,1376,op,3254.28,3256.67,Y,4.4,1,20)
     dot('pZero',848,xy+(j?46:-46),54,t,3253.54,3254.71)
     dot('pOne',j?1217:838,653,49,t,3255.04,3256.69)
    }
   })
  }
 })
}
function back(t){
 const p=E(t,3276.71,3281.82)
 frame(960,mix(278,140,p),1-.20*p,()=>exercise(3275.6),960,278)
 scope(p,()=>{
   A.matrixRows(3084,390,597,.95)
   A.conditions(3084,1404,596)
   letters('Prob.',971,595,63,W)
   dot('pQ',1789,597,76,t,3281.3,3282.9)
 })
 scope(E(t,3284.65,3286.06),()=>A.notation(t,1421,315,59,3285.04,3289.11))
 underline(t,1401,531,359,3290.55,3291.52,Y,4)
}
function exercise(t){
 if(t>=3276.71)return back(t)
 if(t<3095.9)scope(1-E(t,3086.21,3093.91),()=>A.probability(t))
 if(t<3097.44){
   const p=E(t,3086.61,3095.62)
   scope(E(t,3087.24,3091.28)*(1-E(t,3094.92,3095.99)),()=>dot('dX',mix(1415,462,p),mix(444,116,p),mix(65,75,p)+81*4*p*(1-p)))
 }
 if(t<3193.5)scope(1-E(t,3189.46,3193.19),()=>text(t))
 if(t<3262.23)scope(1-E(t,3258.26,3262.21),()=>{
   if(t>3114.74)example(t)
   if(t>3195)equation(t)
 })
 const p=E(t,3192.44,3195.82),q=E(t,3258.71,3263.71)
 const x=960,y=407-274*p+145*q
 const v=question(t,x,y,81+q*14,3123.95,false)
 if(t>3163.5&&t<3179.93){
   const b=win(t,3163.54,3179.89,1.6)
   for(const j of [2,3,4,5,6])under(t,v[j],3164.21+1.52*(j-2),3165.82+1.52*(j-2),j===2?G:j===3?T:W,.72,b)
 }
 if(t>3207.81&&t<3264.13)branch(t)
 if(t>3262.41){
  const p=v.at(-1)
  box(p.l-4,y-74,p.w+14,151,'#000000',E(t,3264.74,3267.73))
  dot('aRR',p.x+10,y,108,t,3268.17,3270.31)
  dot('aNo',960,484,85,t,3271.67,3274.36)
 }
}
module.exports={init,exercise,question,coin,back}
