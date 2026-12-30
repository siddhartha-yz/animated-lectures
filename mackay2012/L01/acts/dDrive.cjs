// Section 1.3, pp. 14–15. The two disks communicate rate 1/2, not a twofold repetition code.
// We explicitly carry the growing-blocklength condition across the lecturer's last three targets.
const {c,W,K,Y,C,G,V,B,T,R,E,mix,scope,win,load,mark,at,row,layout,paint,label,disk,ring,box,line,arrow,stroke,brace,along,slant,ink,rgb,pulse,tex,write,arc,hand}=require('./cInk.cjs')
const {X,Yp,XL,YL,bit,base,axes2,scatter,dot}=require('./dPlot.cjs')
const {axis,shannon,cap}=require('./dLimit.cjs')
function around(x,y,s,fn,x0=0,y0=0){
 c.save();c.translate(x,y);c.scale(s,s);c.translate(-x0,-y0);fn();c.restore()
}
function single(x,y,s){around(x,y,s,()=>base.stack(2741.15),1452,474)}
function stack(t){
 const entry=E(t,3524.17,3526.53)
 const reveal=E(t,3529.91,3532.33)
 const fold=E(t,3538.56,3540.83)
 const split=E(t,3539.57,3541.16)
 const flow=E(t,3554.36,3557.90)
 scope(entry,()=>{
   if(t<3533.28){
     // Hold the same installation in the same oblique projection as at 45:53.
     const time=2748.36+5.11*E(t,3525.1,3529.56)+1.97*reveal
     base.stack(time)
   }else if(split<1){
     scope(1-E(t,3539.84,3540),()=>{
       c.save();c.beginPath();c.rect(1200,0,680,882);c.clip()
       base.stack(2748.37-4.86*fold);c.restore()
       scope(1-E(t,3538.32,3538.76),()=>{
        ink('M 1174 272.89 h -32 V792 h 32',C,3.6)
        mark('rNum',1078,532.44,62)
       })
     })
     mark('rReal',1419,86,70,t,-2,-1,1-E(t,3533.28,3534.98))
   }
 })
 // The requested bit error is a target, not the measured error of a finite block.
 const h=win(t,3535.15,3545.77,1)
 scope(h,()=>row(t,1432,94,74,[['zPB',3535.16,3536.24],['zSim',3536.12,3536.81],['zTarget1',3536.66,3538.65]],.18))
 const yy=mix(640,446,split),separate=mix(18,151,split),x=mix(1448,1405,flow),s=mix(1.05,.83,split)-.226*flow
 scope(E(t,3539.81,3539.99),()=>{
  for(const dir of [1,-1])single(x,yy+dir*separate,s)
  scope(1-E(t,3553.95,3554.94),()=>{
    ink('M 1156 197 h -42 v 499 h 42',G,4,E(t,3539.86,3540.98))
    mark('z2',1052,445,75,t,3539.47,3540.65)
  })
  if(flow>0){
    const q=E(t,3554.59,3555.78),u=E(t,3556.18,3557.95)
    mark('zEnc',1049,440,49,t,3554.65,3555.89)
    mark('zDec',1753,440,48,t,3556.63,3557.96)
    for(const dir of [1,-1]){
     const yp=yy+dir*separate
     const start=449+dir*57
     const end=449+dir*57
     if(q){
       const j=1049+144*q
       ink('M1049 '+start+' V'+yp+' H1211',C,3.9,q)
       along(1198,yp,1218,yp,E(q,.87,1),C,3.75,1,12)
     }
     if(u){
       ink('M1597 '+yp+' H1753 V'+end,G,3.9,u)
       along(1753,end+dir*18,1753,end-dir*7,E(u,.89,1),G,3.75,1,12)
     }
    }
  }
 })
}
function meaning(t){
 const lift=E(t,3540.97,3545.13)
 const enc=E(t,3554.32,3557.91)
 const left=1-E(t,3552.85,3555.22)
 scope(left,()=>{
   const x=mix(522,489,lift),y=mix(449,262,lift),s=1-.42*lift
   around(x,y,s,()=>{
     axis(3522)
     const q=E(t,3550.18,3551.94)
     if(q)along(195,695,195+675*.50,695,q,G,7,1,22)
   },522,449)
 })
 const end=1-E(t,3553.52,3555.59)
 scope(end,()=>{
   mark('zFlip',499,590,72,t,3543.93,3545.42)
   row(t,503,741,79,[['zC1',3545.11,3547.63],['zSim',3547.48,3548.21],['z053',3548.11,3550.14],['zGT',3550.26,3550.92],['zHalf',3550.96,3551.86]],.18)
 })
 if(t<3554)return
 const p=E(t,3566,3568.32)
 row(t,494,260-73*p,93,[['zR',3554.66,3555.47],['zEq',3555.27,3555.75],['zHalf',3555.48,3556.36],['zLT',3556.25,3556.94],['zCap',3556.85,3557.66]],.24)
 // Give the drive analogy its explicit asymptotic qualifier. MacKay, p. 15, bracketed paragraph.
 mark('zLong',263,456-89*p,50,t,3558.11,3560.36)
 row(t,266,548-89*p,76,[['zN',3558.91,3559.48],['zTo',3559.46,3560.76],['zOO',3560.61,3561.94]],.14)
 row(t,695,548-89*p,76,[['zPB',3561.32,3562.34],['zTo',3562.38,3563.23],['zZero',3563.29,3564.18]],.14)
 const tol=[3568.55,3571.89,3574.06]
 for(let j=0;j<3;j++){
  const a=tol[j],x=235+250*j
  mark('zTarget'+(j+1),x,694,78,t,a,a+1.22)
  slant(x,771,189,t,a+.62,a+1.68,Y,win(t,a,3578.27,.51))
 }
}
function recapitulate(t){
 axis(3522)
 axes2(2830)
 shannon(t,1146,661,727,560,1,E(t,3580.02,3582.27),.76,true)
 scatter(2831,false,true,false)
 dot(XL(4/7),YL(bit),10,V)
 mark('dH',XL(4/7)+47,103,46)
 line(XL(4/7),YL(bit)-17,XL(4/7)+12,137,V,2.4)
 mark('zNot',1687,511,42,t,3582.14,3583.74)
 const xx=XL(cap)
 dot(xx,727,9,Y,E(t,3581.34,3582.54))
 mark('zCap',xx,777,60,t,3581.76,3582.68)
 const u=E(t,3583.69,3587.33)
 along(XL(.317),389,XL(.317),455,E(t,3583.69,3584.82),G,5,1,15)
 along(XL(.317),566,XL(.317),672,E(t,3586.04,3587.69),G,5,1,16)
 mark('zLTcap',XL(.317),338,54,t,3583.21,3584.78)
 row(t,XL(.317),511,53,[['zPB',3584.97,3585.68],['zTo',3585.67,3586.89],['zZero',3586.87,3587.6]],.16)
 const q=E(t,3587.01,3590.16)
 along(XL(.317)+23,651,xx-10,651,q,G,4.8,1,15)
}
function draw(t){
 if(t<3581.2)scope(1-E(t,3578.49,3580.41),()=>{meaning(t);stack(t)})
 if(t>=3579.15&&t<3594.45)scope(E(t,3579.15,3580.77),()=>recapitulate(t))
 if(t>=3594.45)for(let side=0;side<2;side++){
   const keep=1-(side?E(t,3596.78,3599.3):E(t,3594.45,3596.02))
   scope(keep,()=>{c.beginPath();c.rect(side*970,0,side?950:970,890);c.clip();recapitulate(t)})
 }
}
module.exports={draw}
