// L16 pp.52–56. Keep the page 54 distance look-up incomplete: MacKay
// has only written the first four symbolic entries at this point.
const {c,W,C,T,Y,G,V,R,B,K,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,box,disk,along,fly,
       curve,ring,line,local,letters,ink,hand,slant,M,beam,stroke,layout,paint,move,pulse}=require('./ink.cjs')
const {clause}=require('./script.cjs')
const cap=require('./e-capacity.cjs'), wire=require('./b-wiring.cjs')
const {colors,names,key,rc,bank,town,cityPt,abdc,acdb,adcb,distances,edge}=require('./f-road.cjs')
async function init(){
 await cap.init()
 await wire.init()
 await load({ftF:[M`\tilde F`,V]})
}
function intro(t){
 if(t>=3851)return
 if(t<3820)scope(1-E(t,3818.75,3819.98),()=>cap.result(3817))
 const focus=E(t,3823.09,3826.19)
 const carry=1-E(t,3847.74,3849.67)
 const call=win(t,3839.43,3843.36,.74)
 const x=960+382*focus
 // The four coloured feedback tracks are the ones previously constructed
 // on MacKay's board. Rewind only their drawing strokes for this reprise.
 if(t>3823.23)scope(carry,()=>local(484,445,.84+.047*call,()=>{
   wire.race(716.63+136.64*ramp(t,3823.31,3835.99))
 }))
 scope(1-E(t,3842.61,3845.06),()=>{
   if(t>3818.81)letters('What else can we do with them?',x,442-204*focus,70-17*focus,T,t,3818.86,3822.76)
   letters('John Hopfield',x,418,72,Y,t,3824.68,3826.34)
 })
 scope(carry,()=>{
   const m=win(t,3834.36,3838.25,.81)+win(t,3841.07,3843.41,.52)
   clause(t,x,593,69,[['minimise',3827.57,3828.96,W],['@ftF',3829.03,3830.08]])
   slant(x+157,657,81,t,3832.15,3833.71,V,m)
   fly([[869,626],[953,676],[996,599],[1080,599]],E(t,3830.92,3833.43),V,4.83+2*m,19)
 })
}
function atlas(t){
 if(t<3897.12||t>3963.56)return
 const shift=E(t,3925.56,3929.09),alpha=1-E(t,3959.33,3962.14)
 const center=1016-429*shift
 const k=1-.096*shift
 scope(alpha,()=>{
   local(center-1002*k,431-424*k,k,()=>{
    const x=785,y=182,d=116
    // Row marks and column marks extend beyond the four entries he writes.
    const h=win(t,3910.42,3913.27,.879)
    const look=win(t,3924.72,3928.46,.934)+win(t,3935.69,3939.73,.73)
    letters('TSP',726-217*E(t,3899.31,3902.47),410,94,C,t,3897.13,3899.27)
    ink('M785 182 v116 h116 v116 h116 v116 h116 v116 h116 v116 h116',rgb(W,Y,look),4.15+1.58*look,ramp(t,3903.04,3905.38))
    ink('M785 182 H1365 V762',rgb(W,Y,look),4.15+1.58*look,ramp(t,3905.48,3906.77))
    for(let j=0;j<6;j++){
      const q=3907.07+j*.326,u=3909.37+j*.265
      along(x-72,y+36+j*103,x-39,y+35+j*103,E(t,q,q+.28),rgb(edge,G,h),4.5)
      along(x+40+j*100,y-76,x+41+j*100,y-43,E(t,u,u+.239),rgb(edge,G,h),4.5)
    }
    for(let [i,j,a,b] of [[0,1,3914.76,3916.76],[0,2,3917.45,3919.02],[0,3,3919.75,3921.51],[1,2,3921.83,3923.68]]){
      const pulse=win(t,a,b+.68,.892)
      mark('ftd'+i+j,x+(j-.5)*d,y+(i+.5)*d,46.9+3*pulse,t,a,b)
    }
   })
 })
}
const townX=t=>1399-924*E(t,3960.29,3964.94)
const townSize=t=>404+43*E(t,3960.29,3964.94)
function road(t){
 if(t<3928.17||t>=4079.16)return
 const shift=E(t,3996.77,4000.37)
 const ht=k=>k===0?win(t,3992.52,3994.31,.53):win(t,3995.17,3997.37,.68)
 const clear=1-E(t,4051.89,4055.02)
 const h=1-E(t,4065.21,4069.66)
 const k=townSize(t),x=townX(t)
 const p=1-E(t,4074.91,4078.57)
 const leave=1-E(t,4033.17,4035.54)
 if(t>=3964.69){
   const y=434-324*shift
   letters('NP-complete problem',1349,y,68,R,t,3965.09,3971.64,leave)
   slant(1153,y+58,264,t,3971.03,3972.35,R,leave*win(t,3982.53,3986.26,.98))
 }
 scope(+(t<4057.37),()=>town(t,x,444,k,{connecting:clear,numb:clear,focus:()=>ht(1)}))
}
function annotation(t){
 if(t<3997.54||t>=4071.56)return
 const rise=E(t,4035.63,4040.36),shift=E(t,4034.58,4037.11)
 const remain=1-E(t,4033.51,4035.85)
 const pop=E(t,4041.57,4045.29)
 const fade=1-E(t,4052.15,4054.12)
 scope(remain,()=>{
   hand('goal',1014,262,.743,t,3998.98,4000.65,C,6.27)
   letters('find a',1116,373,65,W,t,4001.18,4002.65)
   const p=[]
   for(let i=0;i<4;i++){
     const a=4005.79+i*.609
     p.push([key(i),a,a+.595])
     if(i!==3)p.push(['ftComma',a+.55,a+.648,1,.048])
   }
   row(t,1456,505,62,p,.19)
   letters('that',1038,650,64,W,t,4010.27,4011.35)
   letters('minimises',1273,650,61,W,t,4011.41,4014.91)
   ink('M1262 595 C1083 579 1067 711 1261 703 C1489 695 1423 576 1274 596',G,4.07,E(t,4024.79,4025.94))
   slant(1594,704,179,t,4025.99,4026.61,G,1)
   slant(1594,799,250,t,4026.59,4027.15,G,1)
   ink('M1438 309 C1131 305 1145 452 1438 447 C1808 444 1726 290 1464 309',R,4.07,E(t,4030.43,4031.91))
 })
 scope(fade,()=>{
   const dx=1454-112*rise,dy=373-32*rise
   hand('permutation',dx,dy,.716,t,4002.81,4005.61,rgb(W,R,E(t,4030.09,4032.21)),6.27)
   const col=rgb(W,G,E(t,4024.11,4027.04))
   const v=win(t,4047.69,4049.82,.539)
   letters('total',1594-406*E(t,4035.62,4037.47),650-98*rise,62+2*v,col,t,4015.17,4016.18)
   letters('distance',1594-176*E(t,4035.65,4037.47),746-194*rise,62+2*v,col,t,4016.76,4019.17)
   mark('ftPlus',1342,440,65,t,4044.73,4046.62)
   letters('John Hopfield',1342,105,50,Y,t,4035.56,4035.94,1-remain)
   letters('David Tank',1342,183,48,Y,t,4037.27,4038.77,1-remain)
   slant(1340,601,391,t,4047.81,4049.02,G,1-E(t,4050.21,4051.56))
   slant(1342,407,415,t,4049.61,4050.92,R,1-E(t,4051.48,4052.58))
 })
}
function draw(t){
 if(t<3850.9)intro(t)
 atlas(t)
 road(t)
 annotation(t)
}
module.exports={init,draw}
