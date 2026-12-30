const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S

const A=require('./d-average.cjs'),H=require('./d-parity.cjs'),F=require('./d-event.cjs')
const {chalk}=S
async function init(){
 await load({ePow:[math`\left(\frac{1}{2}\right)^{M}`,Y],
  eOp:math`\left(\vphantom{\frac12}\right.`,eCl:math`\left.\vphantom{\frac12}\right)`,eAll:[math`\mathbf H\mathbf x=\mathbf 0`,T]})
}
function product(t,x,y,s=1,ask=false){
 local(x,y,s,()=>{
  row(t,0,0,87,[...chalk('pProb hopen',3316.91,3319.77),...chalk('Hmat dX heq zeroB hclose',3319.76,3326.65)],.11)
  if(ask)dot('pQ',445,0,86,t,3326.64,3327.59,1-E(t,3356.67,3358.4))
 })
}
function rows(t){
 const p=E(t,3315.98,3319.74),q=E(t,3332.89,3336.17),r=E(t,3346.99,3349.51),h=E(t,3377.75,3380.51)
 if(t<3320){
  scope(1-E(t,3315.65,3316.89),()=>{
   frame(960,140,.8,()=>H.exercise(3275.6),960,278)
   A.notation(t,1421,315,59,3285.04,3289.11)
   underline(t,1401,531,359,3290.55,3291.52,Y,4)
   letters('Prob.',971,595,63,W)
   dot('pQ',1789,597,76)
   underline(t,1251,359,61,3294.77,3296.12,T,6,win(t,3294.66,3299.21,1.3))
  })
 }
 if(t<3380.61)scope(1-E(t,3377.72,3378.64),()=>{
   const X=mix(390,378,p),Y0=mix(597,453,p)+17*q,fac=.95-.05*p
   scope(1-E(t,3332.81,3334.14),()=>{
    A.matrixRows(3084,X,Y0,fac)
    rule(t,759,Y0-62,759,Y0-160,3298.84,3299.66,G,3.8,1,15)
    rule(t,759,Y0+59,759,Y0+157,3300.32,3301.12,G,3.8,1,15)
    dot('hMo',758,Y0,66,t,3299.63,3300.33)
   })
   const X2=mix(1404,1286,p)-666*E(t,3333.8,3336.19),Y2=mix(596,454,p)+35*q
   A.conditions(3084,X2,Y2)
   for(let j=0;j<3;j++){
    const a=[3306.23,3308.84,3310.18][j],v=win(t,a,a+[3,2.3,2.3][j],.39)
    const y=Y0+(-123+94*j)*fac,y2=Y2-120+j*94
    scope(v,()=>{
     underline(t,X+151*fac,y+42,316*fac,a,a+.6,G,4)
     underline(t,X2,y2+45,324,a+.4,a+1.32,Y,4)
    })
   }
   const w=win(t,3302.39,3306.51,.78)
   scope(w,()=>{for(let j=0;j<3;j++)H.coin(3219.8+smooth(t,3302.58+j*.52,3304.33+j*.52)*4,394+j*95,310,37,3218,j)})
   scope(q,()=>{
    for(let j=0;j<3;j++){
     const a=[3335.56,3339.83,3345.63][j],y=369+j*94
     rule(t,970,y,1052,y,a,a+.82,G,4,1-r,16)
     const u=1-E(t,3347.88,3349.7)
     scope(u*E(t,a-.36,a+.62),()=>{
       H.coin(3220.4+E(t,a,a+1.83)*3.57,1130,y,38,3218,j)
       letters('odd',1331,y,54,Y,t,a+.6,a+1.52)
       letters('even',1549,y,54,C,t,a+1.13,a+2.05)
       dot('pHalf',1424,y,53,t,Math.max(a+1.4,3343),Math.max(a+2.04,3343.91))
       dot('pHalf',1654,y,53,t,Math.max(a+1.55,3343.49),Math.max(a+2.36,3344.24))
     })
     const u1=E(t,3348.41+j*.49,3349.95+j*.49),v=E(t,3356.77+j*.08,3359.64+j*.11)
     dot('pHalf',mix(1113,1373,v),mix(y,152,v),mix(65,88,v),1,-1,0,u1*(1-E(t,3357.16-.19*j,3358.92-.4*j)))
     rule(t,946,y,1027,y,3348.53+j*.49,3349.72+j*.49,C,3,1-E(t,3356.76,3358.14),14)
    }
    dot('aV',1113,634,54,t,3350.16,3351.26,1-E(t,3356.76,3358.14))
   })
   if(t>3358)underline(t,623,701,467,3367.8,3369.14,C,3.8,win(t,3367.74,3372.26,1.02))
 })
 const ans=E(t,3356.61,3358.9),u=E(t,3383.79,3384.96)
 if(t>3316)scope(1-h,()=>product(t,960-203*ans,149,1,true))
 if(t>3356.61){
  dot('heq',1177,149,90,t,3357.04,3358.56,1-h)
  dot('ePow',mix(1373,1425,h)-465*u,mix(149,690,h)-275*u,93+37*u,t,3358.97,3361.32)
  ink('M1535 150 l28 31 70 -82',G,6,E(t,3374.81,3375.72),1-h)
 }
 if(t>3377.71&&t<3384.73){
   // Reassemble precisely the part of the reordered sum that is independent of x.
   scope(E(t,3379.71,3380.81)*(1-E(t,3383.65,3384.31)),()=>{
    frame(960+383*u,300+80*u,1.25*(1-.92*u),()=>{A.atom(3012,0,1037,330,true);A.test(3012,330,true)},1372,330)
    underline(t,960,518,1140,3379.82,3381.18,Y,4,1-u)
   })
 }
}
module.exports={init,rows,product}
