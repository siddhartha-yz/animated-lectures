const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S

const U=require('./e-union.cjs'),K=require('./c-tickets.cjs')
const A=require('./b-matrix.cjs'),V0=require('./b-circles.cjs')
const {chalk}=S
async function init(){
 let d={
  zN:['N',V],zAlpha:[math`\alpha`,G],zRad:[math`\sqrt{Nf}`,W],zPm:math`\pm`,
  zWi:[math`\text{\# of 1s}`,Y],zS:[math`s_K`,T],zTk:[math`t_{K+1}`,G],zTn:[math`t_N`,G],
  zS1:['s_1',T],zS2:['s_2',T],zS3:['s_3',T],zTiny:[math`\tfrac{1}{2}`,C],
  zEq:math`\simeq`,zNoise:[math`\mathbf n`,Y],zErr:[math`\widehat{\mathbf n}`,O]
 }
 await load(d)
}
function fromQuestion(t){
 const u=E(t,3901.14,3904.89)
 if(t<3905)scope(1-u,()=>U.draw(3899.18))
 if(t>3901)scope((u)*(1-E(t,3915.36,3919.33)),()=>{
  K.ticket(4000,960,218,.99,0,0,3)
  row(t,960,433,97,'tkN heq hKo hplus hMo',.21)
  const l=layout(960,433,97,'tkN heq hKo hplus hMo',.21)
  const a=l[2].x,b=l[4].x
  rule(t,a-19,505,604,626,3904.29,3905.24,T,3.8,1,17)
  letters('source bits',533,688,71,T,t,3905.27,3907.3)
  rule(t,b+16,506,1342,625,3907.42,3908.57,Y,3.8,1,17)
  letters('constraints',1428,688,71,Y,t,3908.49,3911.53)
 })
}
function ticket(t){
 // Exact blackboard string on p.46. The unshown middle has no assigned length.
 const y=169,p=E(t,3925.81,3927.21)
 wrap(t,1007,y,1328,146,3917.47,3921.02,C,1,4)
 dot('Hn',153,y,94,t,3921.17,3923.47)
 rule(t,214,y,336,y,3923.26,3925.77,Y,4.3,1,19)
 const bits='000010100'
 for(let i=0;i<bits.length;i++){
  let x=428+73*i,s=3926.05+i*.554
  dot('tk'+bits[i],x,y,81,t,s,s+.58)
  if(bits[i]==='1')underline(t,x,y+47,47,3933.21+.19*i,3934.01+.19*i,Y,4,win(t,3933.21,3939.54,1.37))
 }
 for(let i=0;i<5;i++)disk(1113+53*i,y+18,5*E(t,3931.04+.19*i,3931.35+.19*i),W)
 for(let i=0;i<3;i++)dot('tk0',1442+73*i,y,81,t,3932.15+.54*i,3932.71+.54*i)
 const a=row(t,1026,356,79,[['zWi',3953.43,3955.83],['zEq',3955.83,3957.31,.27],['zN',3939.56,3941.18,.24],['eF',3941.17,3941.99,.057],['zPm',3942.01,3943.38],['zAlpha',3944.12,3945.58],['zRad',3945.47,3949.31,.036]])
 under(t,a[5],3947.85,3949.29,G,.68,win(t,3947.8,3953.35,.94))
}
function codeword(t){
 const y=565
 dot('Ht',155,y,92,t,3968.32,3970.46)
 rule(t,214,y,336,y,3970.47,3971.94,C,4.2,1,19)
 wrap(t,1007,y,1328,148,3971.86,3976.58,C,1,4)
 A.braces(t,714,657,709,44,3978.59,3982.3,T)
 dot('hKo',716,780,85,t,3982.42,3984.53)
 row(t,716,y,74,[...chalk('zS1 zS2 zS3',3987.01,3989.66),['tkC',3989.72,3990.76,.44],['zS',3990.76,3992.68,.46]],.289)
 A.braces(t,1381,657,542,44,3992.94,3996.24,G)
 dot('hMo',1382,780,85,t,3996.23,3999.24)
 row(t,1387,y,71,chalk('zTk tkC zTn',3999.72,4004.49),.444)
 underline(t,716,y+51,577,4011.4,4013.97,T,3.8,win(t,4011.41,4016.63,1.23))
 underline(t,1387,y+51,439,4014.46,4016.67,G,3.8,win(t,4014.42,4021.31,1.33))
}
function derive(t){
 const p=E(t,4021.21,4027.55)
 if(t<4030.12)scope(1-E(t,4027.02,4029.18),()=>{
  row(t,482,260,90,chalk("Hr heq Ht hplus Hn",4023.43,4025.82),.138)
 })
 const v=row(t,487,269,96,[['Hz',4035.88,4037.41],['heq',4035.45,4036.24],['Hmat',4029.07,4030.17],...chalk('hopen Ht hplus Hn hclose',4029.94,4033.87)],.075)
 const a=v[1].l
 const x=(v[4].x+v[6].x)/2
 ink('M'+(x-132)+' 192 q10 -23 39 -23 h62 q21 0 31 -21 q9 21 32 21 h62 q28 0 38 23',T,3.8,E(t,4033.54,4034.59))
 dot('Hr',x,112,75,t,4034.39,4035.72)
 const w=row(t,a,436,88,chalk('heq Hmat Ht hplus Hmat Hn',4038.35,4042.71),.091,0)
 rule(t,w[1].l-3,477,w[2].r+7,383,4042.61,4043.65,R,5)
 const u=E(t,4042.79,4045.23)
 const dst=layout(a,594,96,'heq Hmat Hn',.084,0)
 if(u>0)scope(u,()=>paint(t,[0,4,5].map((i,j)=>slide(w[i],dst[j],u))))
 underline(t,402,666,308,4045.26,4047.27,V,4,win(t,4045.12,4053.83,1.47))
 const q=win(t,4059.68,4083.8,1.62)
 scope(q,()=>{
  row(t,486,777,83,chalk('Hz hhup Hnh heq Hn hQ',4064.18,4074.44),.146)
 })
}
function example(t){
 // Replay only the demonstrated error in column two, independent of t.
 const b=E(t,4085.81,4087.68),m=E(t,4088.44,4090.2),x=1445
 dot('h74',x,140,86,t,4083.58,4085.41)
 dot('Hn',1034,275,74,t,4085.59,4086.17)
 dot('heq',1123,275,68,t,4086.14,4086.52)
 for(let i=0;i<7;i++)dot(i===1?'f1':'h0',x+36+(i-3)*73,275,68,t,4086.33+i*.134,4086.75+i*.134)
 scope(E(t,4086.76,4088.58),()=>A.mat(1508,x,527,.846,1,1,m))
 rule(t,1363,345,1220,391,4088.31,4089.81,R,3.5,1,18)
 row(t,x,775,71,chalk('Hz heq hzt hzt hz0',4089.93,4092.99),.125)
}
function recover(t){
 const p=E(t,4101.21,4104.76),v=E(t,4110.77,4113.55)
 scope(p,()=>{
  const a=layout(1295,321,103,'Hz hhup Hnh heq Hn',.185)
  paint(t,a.map((q,i)=>({...q,a:4103.58+i*.84,b:4104.62+i*.84})))
  // Do not write the mistaken operation before MacKay corrects himself.
  const r=row(t,1332,537,118,[['Hr',4110.89,4112.98],['hNeg',4112.92,4113.53],['Hn',4113.51,4114.56],['heq',4114.57,4115.63],['Ht',4115.49,4116.88]],.154)
  underline(t,r[4].x,630,104,4116.91,4119.44,T,4.3)
 })
}
function draw(t){
 if(t<3919.37)fromQuestion(t)
 if(t>3916.84&&t<4105.27){
  const zoom=E(t,4020.32,4025.24)
  scope(1-E(t,4082.67,4086.52),()=>frame(960+458*zoom,440,1-.464*zoom,()=>{
    ticket(t);codeword(t)
    underline(t,715,856,614,4048.19,4050.96,T,5.6,win(t,4047.97,4054.63,1.29))
    underline(t,1382,856,463,4051.84,4053.68,G,5.5,win(t,4051.6,4055.87,.86))
    underline(t,974,78,1251,4065.32,4068.94,Y,5.6,win(t,4065.3,4081.76,1.46))
  }))
 }
 if(t>4021.21)scope(1-E(t,4127.01,4128.35),()=>{
   derive(t)
   if(t>=4083.51)scope(1-E(t,4101.66,4103.65),()=>example(t))
   if(t>=4101.15)recover(t)
 })
}
module.exports={init,draw}
