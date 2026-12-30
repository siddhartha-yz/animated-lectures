const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
const F=require('./d-event.cjs'),D=require('./d-graph.cjs')
const {chalk}=S
async function init(){
 const d={
  aL:[math`\langle`,V],aRt:[math`\rangle`,V],aSg:[math`\displaystyle\sum`,G],
  aSR:[math`\langle P_{\rm II}\rangle_{\mathbf H}`,V],
  aHalf:math`\frac 12`,aMat:math`\times`,aC:':',aDs:math`\cdots`,
  aV:math`\vdots`,aPr:math`\mathrm{Prob}`,aB:[math`\mathbf h^{\mathsf T}`,G],
  aHx:[math`\mathbf H\mathbf x=\mathbf 0`,T],aRR:[math`\frac{1}{2}`,Y],
  aNo:[math`\mathbf x\ne\mathbf 0`,T]
 }
 for(let i=1;i<=3;i++)d['aH'+i]=[math`\mathbf h^{(`+i+')}',G]
 await load(d)
}
function avg(t,x,y,s){
 const p=layout(x,y,s,'aL faII aRt',.044),a=p[2]
 paint(t,p.map((r,i)=>({...r,a:[2876.85,2877.81,2879.59][i],b:[2877.79,2879.58,2880.91][i]})))
 dot('Hmat',a.r+s*.24,y+s*.486,s*.515,t,2881.11,2883.76)
}
function random(t){
 const u=win(t,2885.97,2902.89,2.3)
 scope(u,()=>{
   const x=986,y=570
   dot('Hmat',582,y,86,t,2886.06,2887.71)
   F.walls(t,x-223,x+223,y-168,y+168,2886.97,2889.21,G)
   // Show possible entries on the same axis, without drawing a new sample.
   for(let j=0;j<3;j++)for(let i=0;i<4;i++){
    const a=2889.17+i*.31+j*.47
    const q=E(t,2892.19+.17*i+.24*j,2893.4+.24*i+.33*j)
    const px=x-155+i*104,py=y-106+j*106
    scope(1-q,()=>dot('hQ',px,py,52,t,a,a+.81))
    scope(q,()=>{
     row(1,px,py,35,'h0 h1',.63)
     line(px,py-22,px,py+22,B,2.6)
    })
   }
   for(let i=0;i<=1;i++){
    row(t,1509,502+i*142,71,chalk(i?'dP hopen h1 hclose heq aHalf':'dP hopen h0 hclose heq aHalf',2894.71+1.52*i,2896.55+1.91*i),.09)
   }
 })
}
function notation(t,x,y,s,a,b){return row(t,x,y,s,chalk('dX heq Hn hNeg cwTilde',a,b),.103)}
// Retain the inequality through the averaging operation. The equality below
// relates two orders of the same finite sum.
const y1=350,y2=686
function atom(t,j,x,y,second=false){
 const Tm=(a,b)=>second?b:a
 if(j===0){
  dot('aSg',x,y,86,t,Tm(2903.51,2984.63),Tm(2904.54,2985.84))
  dot('Hmat',x,y+91,50,t,Tm(2904.55,2985.81),Tm(2905.48,2987.07))
  F.prob(t,x+176,y,67,Tm(2905.72,2987.48),Tm(2908.94,2989.53),'Hmat')
 }
 if(j===1){
  F.sumN(t,x,y,86,Tm(2909.61,2964.51),Tm(2911.3,2966.69),Tm(2911.34,2966.75),Tm(2914.2,2971.81))
  F.prob(t,x+161,y,67,Tm(2914.61,2972.2),Tm(2916.62,2974.98))
 }
 if(j===2){
  dot('dSigY',x,y,86,t,Tm(2916.92,2975.08),Tm(2918.75,2976.92))
  dot('gIN',x,y+88,44,t,Tm(2918.75,2976.9),Tm(2921.37,2979.27))
  dot('gNE',x,y+147,44,t,Tm(2921.53,2979.41),Tm(2924.01,2983.43))
 }
}
function test(t,y,second){
 const a=second?2989.77:2931.19,d=second?5.59:6
 dot('dInd',1398,y,83,t,a,a+.27*d)
 F.par(t,1458,1836,y,65,a+.24*d,a+.58*d)
 row(t,1646,y,68,chalk('Hmat dX heq zeroB',a+.54*d,a+d),.067)
}
const first=[546,899,1228],other=[1037,546,849]
function mean(t){
 avg(t,240,y1,83)
 dot('dLe',422,y1,80,t,2901.06,2903.2)
 for(let j=0;j<3;j++)atom(t,j,first[j],y1)
 test(t,y1,false)
 underline(t,1062,411,147,2926.31,2927.47,Y,4,win(t,2925.98,2931.09,1))
 underline(t,1225,534,166,2924.11,2925.46,O,4,win(t,2924.01,2930.05,1))
 rule(t,1603,298,1603,218,2937.08,2939.34,T,3.8,1,17)
 notation(t,1603,149,58,2939.37,2943.91)
}
function lower(t){
 dot('heq',422,y2,77,t,2962.14,2964.08)
 for(let j=0;j<3;j++)atom(t,j,other[j],y2,true)
 test(t,y2,true)
 notation(t,1643,820,58,2995.58,3000.73)
 underline(t,543,815,154,3001.93,3003.37,C,4,win(t,3001.9,3006.23,.87))
 underline(t,704,752,144,3005.71,3006.91,Y,4,win(t,3005.68,3010.19,.86))
 underline(t,849,867,175,3007.57,3009.78,O,4,win(t,3007.44,3014.66,1.24))
 underline(t,1136,806,346,3018.23,3020.16,G,4,win(t,3018.15,3026.42,1.1))
 underline(t,1641,873,345,3015.18,3016.81,T,3.8,win(t,3014.95,3021.13,.92))
}
function reorder(t){
 // Two arrows written in the gap on the board, then copy the actual chalk.
 const fade=1-E(t,2962.26,2964.86)
 scope(fade,()=>{
  ink('M906 473 C804 550 619 471 550 549',C,3.5,E(t,2952.08,2955.78))
  rule(t,584,523,540,562,2955.51,2956.42,C,3.5,1,17)
  ink('M1228 545 C1129 600 950 516 849 594',Y,3.5,E(t,2956.85,2959.31))
  rule(t,894,566,841,600,2958.97,2959.68,Y,3.5,1,17)
  ink('M542 470 C585 594 968 492 1037 598',G,3.5,E(t,2959.97,2961.65))
  rule(t,1004,566,1042,605,2961.38,2962.06,G,3.5,1,17)
 })
 // Bend the summation signs out along the arcs. The weights are
 // written at the destination exactly as he says them, one at a time.
 const paths=[[2980.17,2985.92,'aSg',520],[2972.3,2976.68,'dSigY',566],[2960.97,2966.55,'dSig',529]]
 for(const [j,k] of [[1,2],[2,1],[0,0]]){
  const [a,b,id,py]=paths[k],p=smooth(t,a,b)
  if(t<=a||t>=b)continue
  const x=mix(first[j],other[j],smooth(p,0,.69))
  const y=mix(py,y2,smooth(p,.03,1))
  const r=smooth(p,.61,1),sc=36+50*r
  // Arrive on the chalk path itself, without a second overlaid equation.
  const u=E(t,a,a+.6)*(1-E(t,b-1.65,b-.77))
  scope(u,()=>dot(id,x,y,sc))
 }
}
function firstStage(t){
 if(t<2939.42)scope(1-E(t,2931.29,2939.15),()=>D.bound(t))
 if(t>2875.9)mean(t)
 if(t>2885.9&&t<2902.92)random(t)
 if(t>2951.9&&t<2986.4)reorder(t)
 if(t>2962.1)lower(t)
}
function matrixRows(t,x,y,s=1,a=3068.46){
 local(x,y,s,()=>{
  dot('Hmat',-247,0,84,t,a,a+1.18)
  dot('heq',-134,0,66,t,a+1.08,a+1.74)
  F.walls(t,-43,344,-183,183,a+1.69,a+3,G)
  for(let i=0;i<3;i++){
   const u=a+[3.44,6.05,7.45][i],yy=-123+94*i
   rule(t,-7,yy,69,yy,u,u+.36,G,3.8)
   dot('aH'+(i+1),151,yy,63,t,u+.17,u+1.36)
   rule(t,231,yy,307,yy,u+1.09,u+1.5,G,3.8)
  }
  dot('aV',151,136,47,t,a+10.11,a+11.37)
 })
}
function conditions(t,x,y,s=1){
 local(x,y,s,()=>{
  F.walls(t,-289,291,-178,182,3034.63,3037.65,W)
  for(let j=0;j<=2;j++){
   const a=[3054.02,3060.57,3064.44][j]
   row(t,0,-120+94*j,63,chalk('aH'+(j+1)+' dX heq h0',a,[3060.49,3064.38,3068.66][j]),.095)
  }
  dot('aV',0,136,49,t,3080.02,3082.61)
 })
}
function probability(t){
 const p=E(t,3026.85,3032.45)
 scope(1-E(t,3025.36,3029.23),()=>mean(t))
 frame(960,mix(y2,115,p),1-.022*p,()=>lower(t),960,y2)
 underline(t,1378,294,870,3030.13,3033.51,G,4.5,win(t,3030.12,3051.54,2.19))
 rule(t,1378,298,1378,381,3032.3,3034.79,G,3.8,1,19)
 letters('given',1288,445,55,T,t,3038.34,3040.48)
 dot('dX',1415,444,65,t,3040.39,3041.48)
 letters('Prob.',969,643,63,W,t,3033.83,3035.36)
 matrixRows(t,413,642,.95)
 conditions(t,1379,643)
 for(let i=0;i<2;i++)underline(t,[552,855][i],[240,294][i],152,3045.47+1.86*i,3046.63+1.82*i,i?O:Y,4,win(t,3045.38,3052.74,1.29))
}
module.exports={init,mean,firstStage,probability,matrixRows,conditions,notation,atom,test,avg}
