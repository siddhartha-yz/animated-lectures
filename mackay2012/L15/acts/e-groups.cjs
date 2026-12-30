'use strict'
// Board 75. The sketch has its own scales. It is not the curve fitted
// to the five observations, so leave an interval between the two.
const M=require('./d-functions.cjs')
const D=require('./d-regression.cjs')
const N=require('./d-network.cjs')
const prev=require('./d.cjs')
const {c,E,mix,ramp,clamp,win,scope,local,math,load,at,row,layout,paint,letters,rule,rect,underline,under,line,arrow,arrowPath,ink,enter,G,Y,O,C,L,B,R,W}=require('./ink.cjs')
const hues=[N.bias,N.red,N.grey]
async function init(){
 await prev.init()
 const d={
  'eg.EW':[math`E_W`,Y],'eg.w':[math`w_k^2`,O],
  'eg.alpha':[math`\alpha`,C],'eg.ac':[math`\alpha_c`,C],
  'eg.c':[math`E_W^{(c)}`,Y],'eg.from':'c=1','eg.to':'3',
  'eg.times':math`\times`,'eg.root':math`\sqrt{H}`,
  'eg.order':math`\sim`,'eg.ct':'C'
 }
 hues.forEach((h,i)=>{
   d['eg.'+(1+i)]=['E_W^{('+(1+i)+')}',h]
   d['eg.a'+(1+i)]=[math`\alpha_`+(i+1),h]
 })
 await load(d)
}
function both(t,x,y,X,Y,a,b,col,sw=4,sz=16){
 const u=E(t,a,b)
 if(u<=.001)return
 const v=mix(x,X,u),w=mix(y,Y,u),d=Math.min(sz,Math.hypot(v-x,w-y)*.23)
 line(x,y,v,w,col,sw)
 arrow(x,y,v,w,col,sw,1,d)
 arrow(v,w,x,y,col,sw,1,d)
}
function waves(t){
 ink('M 866 351 C 888 352 891 470 926 444 C 950 424 946 333 984 371 C 1008 398 1017 498 1051 436 C 1066 410 1068 367 1091 384 C 1146 428 1138 160 1198 162 C 1220 164 1216 275 1242 238 C 1265 206 1274 103 1315 142 C 1342 169 1328 287 1379 270 C 1450 241 1444 321 1475 353',G,7.9,E(t,3395.46,3397.98))
 const h=win(t,3426.73,3428.81,.38)
 const b=win(t,3428.73,3429.94,.23)
 const o=win(t,3429.8,3431.33,.41)
 both(t,1148,286,1208,286,3399.62,3401.11,N.red,4.4+1.3*h,13.1)
 ink('M1178 286 Q1180 337 1219 363',N.red,4.38,E(t,3401.04,3401.9))
 at('dn.in',1253,387,68,t,3401.73,3403.52)
 underline(t,1253,438,107,3427.03,3427.73,N.red,4.7,h)
 both(t,875,522,1495,522,3404.99,3408.57,N.bias,4.8+1.53*b,19)
 at('dn.bias',1355,606,70,t,3408.41,3410.49)
 rule(t,1260,674,1450,674,3413.42,3414.24,W,3.9)
 at('dn.in',1355,736,69,t,3414.24,3415.48)
 at('eg.order',1182,674,74,t,3415.47,3416.72)
 underline(t,1355,640,145,3428.77,3429.37,N.bias,3.62,b)
 both(t,1544,466,1544,129,3417.16,3419.1,N.grey,4.6+1.6*o,18)
 at('dn.out',1691,225,66,t,3418.9,3420.71)
 row(t,1691,325,61,[['eg.times',3420.61,3421.31],['eg.root',3421.26,3423.52]],.07)
 underline(t,1691,376,215,3429.88,3430.51,N.grey,4.43,o)
}
function classTerm(t,i,y){
 const u=[3437.9,3450.03,3460.26][i-1]
 const v=[3446.78,3456.78,3466.88][i-1]
 const color=hues[i-1]
 const r=row(t,465,y,60,[
  ['eg.'+i,u,u+2.41],['cl.eq',u+2.47,u+3.16,.267],
  ['dr.half',u+3.26,u+4.46,.27],
  ['cl.sum',u+4.39,u+5.36,.19],['eg.w',u+5.32,v-.14,.41]
 ])
 letters(['biases','inputs','outputs'][i-1],r[3].x,y+62,36,color,t,v,[3449.32,3459.41,3469.82][i-1])
}
function classes(t){
 letters('Regularizer',438,77,75,Y,t,3375.68,3379.81)
 at('eg.EW',490,185,85,t,3379.88,3382.32)
 at('eg.alpha',374,185,84,t,3383.84,3385.54)
 at('eg.ac',425,337,79,t,3388.71,3391.87)
 at('eg.c',587,337,79,t,3432.13,3436.03)
 arrowPath(t,[[208,79],[157,87],[69,303],[153,335]],3475.21,3476.48,Y,4.37,17.4)
 at('cl.sum',274,337,77,t,3476.45,3477.51)
 at('eg.from',274,412,44,t,3477.46,3478.62)
 at('eg.to',274,254,44,t,3478.61,3479.37)
 underline(t,502,406,303,3479.76,3480.97,Y,4.33,win(t,3479.71,3482.4,.57))
 if(t>=3395.4)waves(t)
 if(t>3437.78)classTerm(t,1,493)
 if(t>3449.9)classTerm(t,2,635)
 if(t>3460.19)classTerm(t,3,777)
}
function reminder(t){
 // Returning to the earlier graph consumes the label and frees the
 // whole left panel for the chalkboard, including when it is wiped.
 const move=E(t,3354.31,3358.93)
 const show=1-E(t,3391.38,3395.31)
 if(show>0)scope(show,()=>{
   local(833+484*move,440,1-.176*move,()=>{
     c.translate(-658,-440)
     D.chart(t,true,1-E(t,3353.14,3355.22))
   })
 })
 const u=E(t,3356.89,3359.78)
 const erase=E(t,3362.13,3373.42)
 if(u>0&&erase<.999)scope(u,()=>{
    c.save()
    c.beginPath();c.rect(50,32,740,(1-erase)*813);c.clip()
    D.ed(t,411,342,59)
    D.partial(t,457,589,65)
    c.restore()
 })
}
function draw(t){
 if(t<=3354.28)return D.side(t)
 if(t<3395.4)reminder(t)
 if(t>3375.65)enter(t,3488.47,3491.37,classes,D.side)
}
module.exports={init,draw,classes,waves,both}
