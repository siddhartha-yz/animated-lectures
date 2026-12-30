// pp.77–78. One white mark, five crosses, then two more as he amends
// the diagram. Ranks describe positions on the real line, not draw order.
const S=require('./ink.cjs')
const {c,W,K,G,C,Y,V,O,R,E,win,scope,letters,mark,along,clamp,mix,disk,ring,line,stroke,slip,slant,hand,ink,curve,tip,rgb,local,row,textFont}=S
const data={eK:['K',G],eSeven:['7',G],eEight:['8',Y],eN:['(K-1)',G],eOne:['1',Y],eTwenty:['20',Y]}
for(let j=1;j<=8;j++)data['rank'+j]=String(j)
const sourceX=[71,109,153,174,190,205,267,305]
const xx=sourceX.map(x=>112+3.187*(x-15))
const Y0=367
const count=[3936.56,3937.04,3937.48,3937.97,3938.44,3938.87,3939.31,3939.78]
const chalk=[3906.43,3905.92,3882.33,3914.2,3905.1,3915.84,3904.37,3903.28]
const field='M682 518 C678 549 649 563 627 590 C566 688 407 625 461 364 C498 211 599 119 818 91 C1036 63 1200 90 1306 159 C1388 211 1304 285 1192 267 C1100 251 1082 311 1036 367 C991 428 887 394 811 382 C745 375 696 380 694 422 C691 452 693 499 682 518'
function titles(t){
 letters('Ordered overrelaxation',569,792,65,C,t,3853.03,3858.4)
 letters('Radford Neal',1455,792,65,Y,t,3860.26,3864.42)
}
function cross(x,y,r,p,col=G){
 if(p<=.001)return
 along(x-r,y-r,x+r,y+r,clamp(2*p),col,5.11)
 along(x+r,y-r,x-r,y+r,clamp(2*p-1),col,5.11)
}
function axes(t){
 along(65,714,939,714,E(t,3872.37,3872.98),W,3.9)
 along(116,824,116,109,E(t,3872.92,3873.41),W,3.9)
 ink(field,C,5.47,E(t,3873.58,3877.21))
 along(66,Y0,1332,Y0,E(t,3879.67,3880.84),W,4.06)
 const u=win(t,3885.63,3889.75,1.11)
 if(u>.001)along(181,Y0,1275,Y0,E(t,3886.12,3888.77),Y,6.17,u)
}
function marks(t,alt){
 for(let j=0;j<8;j++){
   const x=xx[j],a=chalk[j],p=E(t,a,a+(j===2?.58:.41))
   if(j===2){
     disk(x,Y0,14.51*p,W,1-alt)
     cross(x,Y0,12.3,alt)
   }else{
     if(p>0)disk(x,Y0,16.2*p,K)
     cross(x,Y0,12.3,p*(j===0?1-alt:1))
     if(!j&&alt>0)disk(x,Y0,14.51,W,alt)
   }
 }
}
function number(t){
 const yn=Y0+66
 const h=E(t,3977.77,3981.52)-E(t,4024.91,4028.71)
 for(let j=0;j<8;j++){
   const x=xx[j],a=count[j]
   if(t<a)break
   mark('rank'+(j+1),x,yn,47,t,a,a+.372,1-h)
 }
}
function counter(t){
 // The irregular chalk loop is the one he actually draws around 3.
 const chalkTone='#FF8896'
 const a=win(t,3940.27,3955.28,.63)+win(t,3961.62,3977.59,1.28)+E(t,4036.69,4038.22)
 const p=xx[2],q=xx[5]
 const circle='M'+(p+5)+' '+(Y0-50)+' C'+(p-37)+' '+(Y0-58)+' '+(p-34)+' '+(Y0+5)+' '+(p-29)+' '+(Y0+57)+' Q'+(p-27)+' '+(Y0+106)+' '+(p+5)+' '+(Y0+105)+' Q'+(p+33)+' '+(Y0+101)+' '+(p+33)+' '+(Y0+65)+' C'+(p+35)+' '+(Y0+7)+' '+(p+32)+' '+(Y0-53)+' '+(p+5)+' '+(Y0-50)
 ink(circle,chalkTone,4.57,E(t,3940.26,3941.49),a)
 const q0=[[p,Y0-54],[p+7,134],[q+90,172],[q,Y0-28]]
 const u=t<4028?E(t,3941.96,3943.79):E(t,4037.21,4040.51)
 curve(q0,chalkTone,5.05,a,u)
 if(u>.65)tip(q0,chalkTone,20,a*(u-.65)/.35,u)
 const light=win(t,3945.32,3948.06,.63)
 slant(q,Y0+112,35,t,3945.62,3946.51,Y,light,4.77)
 // A second gesture follows MacKay's counterfactual about the first point.
 const alt=win(t,3954.66,3961.92,.87)
 if(alt>.001){
    const s=xx[0],z=xx[7],q1=[[s,Y0-27],[s+22,84],[z-22,105],[z,Y0-29]]
    const p=E(t,3958.34,3960.62)
    curve(q1,chalkTone,5.15,alt,p)
    if(p>.65)tip(q1,chalkTone,21,alt*(p-.65)/.35,p)
    slant(s,Y0+112,41,t,3956.73,3957.73,Y,alt,4.35)
 }
 const r=win(t,3947.89,3953.69,.68)
 if(r>0){
   for(let j=0;j<2;j++)for(let x of [xx[2-j],xx[5+j]]){
      const s=3948.02+1.31*j
      slant(x,Y0+112,36,t,s,s+.68,C,win(t,s,s+1.51,.49),4.29)
   }
 }

}
function graph(t){
 const alt=win(t,3954.66,3961.92,.87)
 axes(t);marks(t,alt);number(t);counter(t)
}
function equation(t){
 const x=1593
 mark('eK',x,283,89,t,3892.43,3893.78)
 hand('draw',x,161,.92,t,3894.21,3895.73,W)
 hand('times',x,397,.88,t,3896.36,3898.4,W)
 const k=win(t,3920.39,3934.39,1.53)
 scope(k,()=>{
   row(t,x,568,71,[['eK',3920.58,3921.1],['eq',3921.09,3921.53],['eSeven',3921.56,3922.28]],.24)
   row(t,x,703,68,[['eSeven',3924.26,3925.32],['plus',3926.11,3926.76],['one',3926.81,3927.47],['eq',3927.48,3928.01],['eEight',3928.07,3929.17]],.15)
   slant(x-4,761,56,t,3929.62,3930.43,W,win(t,3929.5,3932.62,.67))
 })
 row(t,x,614,83,[['eK',3972.38,3973.11],['approx',3973.14,3973.63],['eTwenty',3973.67,3974.73]],.21)
}
function payment(t){
 const x=1449
 const u=E(t,3981.56,3984.36)
 if(u<=0)return
 const drop=E(t,4010.44,4014.68)
 scope(1-drop,()=>{
    letters('adaptive rejection sampling',x,474,56,W,t,3982.36,3985.29)

    mark('eOne',x-185,605,93,t,3988.61,3990.15)
    mark('plus',x-92,605,68,t,3994.72,3995.43)
    mark('eN',x+95,605,81,t,3995.45,3996.81)
    hand('free',x+105,745,.89,t,4001.61,4003.37,G)
    slant(x-185,682,65,t,4000.38,4001.61,Y,win(t,4000.21,4003.39,.7),5.44)
 })
}
function bugs(t){
 const x=1436,y=459
 const u=E(t,4021.21,4024.96)-E(t,4038.98,4042.72)
 const text=['B','U','G','S'],words=['ayesian inference','sing','ibbs','ampling']
 const moments=[4018.25,4018.95,4019.39,4020.07]
 const k=E(t,4042.68,4045.36)
 for(let j=0;j<4;j++){
   const b=mix(x+(j-1.5)*101,1183,u),v=mix(y-91*k,221+137*j,u)
   letters(text[j],b,v,mix(115,72,u),Y,t,moments[j],moments[j]+.56)
   letters(words[j],[1208,1208,1210,1203][j],221+137*j,68,W,t,4024.97+j*.61,4026.34+j*.61,1-E(t,4037.69,4039.28),{align:'left'})
 }
 letters('Ordered overrelaxation',x,576,68,C,t,4043.58,4046.21)
 slant(x,646,585,t,4047.21,4048.7,C,win(t,4047.05,4053.11,.89))
}
function scene(t){
 if(t<3877.3)scope(1-E(t,3874.15,3877.23),()=>titles(t))
 const compact=E(t,3976.88,3982.47)
 const rise=E(t,4011.52,4017.85)
 slip(960-254*compact,440,1-.324*compact,()=>graph(t))
 if(t<4017.86)scope(1-rise,()=>{
    slip(1593-142*compact,422-192*compact,1-.443*compact,()=>equation(t),1593,422)
 })
 if(t>=3981.35&&t<4015.6)payment(t)
 if(t>4016.3)bugs(t)
}
module.exports={data,scene,graph,bugs}
