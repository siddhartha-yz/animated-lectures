// Lecture 9, pp.19–22. Same pair of positions for the causes and observations.
// Rebuild even the mistaken branch under "CMBR": he actually corrects it aloud.
const S=require('./ink.cjs')
const {W,C,Y,R,G,V,O,B,T,c,mix,E,win,scope,mark,local,slip,ink,letters,along,slant,line,curve,tip}=S
const {density,mixed,colors}=require('./gauss.cjs')
const data={hub:['H',C],omB:['\\Omega_B',C],omA:['\\Omega_A',C],s1:['S_1',C],s2:['S_2',C],e1:['e_1',G],e2:['e_2',G],vdots:'\\vdots'}
function inference(t) {
 const k=E(t,892.14,894.01)
 letters('Inference',357,412,93,Y,t,888.28,890.23,1-k)
 slant(357,495,402,t,890.44,891.36,Y,1-k)
 if(t<893.90)return
 const m=E(t,905.18,907.91),z=E(t,957.01,958.95)
 scope(1-z,()=>{
  const x=353-57*m
  letters('Cosmological',x,366-186*m,67,C,t,894.02,897.84)
  letters('parameters',x,455-188*m,67,C,t,898.34,901.41)
  const h=win(t,948.18,951.68,.86)
  mark('hub',306,430,82+13*h,t,908.29,909.20)
  mark('omB',306,579,78,t,909.35,910.84)
  mark('omA',306,724,78,t,911.09,912.16)
  slant(306,489,99,t,948.32,949.32,C,h)
  ink('M 454 368 C 525 368 466 554 528 571 C 464 591 524 782 454 782',C,4.4,E(t,912.09,913.45))
  const extra=win(t,923.12,928.68)
  letters('CMBR',851,382,57,W,t,913.52,916.38)
  letters('fluctuations',851,458,55,W,t,916.58,919.81)
  along(551,548,696,449,E(t,913.32,914.47),W,4.3,1,17)
  along(1056,401,1304,324,E(t,920.22,921.21),G,4.5,1,17)
  letters('measurements',1556,315,57,G,t,921.18,925.42)
  if(extra>0)S.hand('noisy',1556,414,.76,t,923.84,924.96,Y)
  // At 931.55 the professor corrects where the lower branch is attached.
  const v=E(t,932.18,934.32)
  const p=[[1061,475],[1104,519],[1146,556],[1197,597]]
  curve(p,W,4.1,1,E(t,926.80,927.68))
  if(t>=927.12)tip(p,W,16,E(t,927.12,927.68))
  letters('Supernovae',1360,633,52,W,t,927.75,931.20)
  const desc=[[549,602],[773,761],[987,404],[1061,475]]
  curve(desc,C,4.6,1,1,1-v)
  along(1509,633,1565,633,E(t,935.97,936.70),G,4.4,1,17)
  letters('measurements',1715,633,44,G,t,936.67,939.45)
  for(let y of [315,633])slant(y===315?1554:1714,y+56,y===315?362:286,t,940.54,942.01,G,win(t,940.16,943.30))
  // One uninterrupted arc back to H, as on the blackboard.
  const q=[[1811,443],[1882,18],[730,-16],[400,388]],a=E(t,942.63,945.57)
  scope(1-E(t,955.36,957.6),()=>{curve(q,Y,4.9,1,a)
  if(a>.96)tip(q,Y,22,(a-.96)/.04,a)})
  letters('infer',1076,192,62,Y,t,946.76,948.21)
  slant(294,326,335,t,951.27,953.38,C,win(t,951.27,955.10))
 })
}
function spam(t) {
 const out=E(t,1005.29,1007.49)
 scope(1-out,()=>{
   const q=E(t,990.71,992.23)
   letters('email',1363,169,68,G,t,957.52,959.52)
   for(let i of [0,1]){
     let y=363+177*i
     const a=962.14+i*1.48
     along(690,y,1230,y,E(t,a,a+.72),W,4.8,1,21)
     mark('e'+(i+1),1363,y,86,t,a+.57,a+1.36)
     mark('s'+(i+1),549,y,85,t,969.17+1.40*i,970.51+1.40*i)
     slant(1363,y+74,117,t,977.89+i*.76,978.55+i*.76,G,win(t,977.78,981.99))
   }
   mark('vdots',957,696,76,t,979.35,980.68,1-q)
   letters('Whether spam',549,169,65,C,t,973.39,977.79)
   slant(1363,225,188,t,990.65,991.69,G,win(t,990.63,993.76))
   const p=[[1438,585],[1623,818],[485,832],[475,603]],e=E(t,992.34,995.69)
   curve(p,Y,4.5,1,e)
   if(e>.98)tip(p,Y,22,(e-.98)/.02,e)
   slant(550,226,398,t,994.74,995.90,C,win(t,994.69,998.50))
   scope(E(t,1000.96,1001.70),()=>{
    S.hand('spam',844,665,.8,t,1001.58,1002.37,Y)
    S.hand('filter',1080,665,.8,t,1002.38,1003.50,Y)
   })
 })
}
// 155 equal-duration RMS windows from 1010.615–1012.275 of the actual sound,
// normalised for display. No artificial signal is used.
const speech=[3,3,3,4,3,4,3,3,3,2,3,3,3,3,3,2,2,3,2,3,3,3,6,6,6,7,6,7,8,7,7,8,10,9,10,9,9,10,11,11,8,7,3,3,4,4,3,2,3,3,4,23,48,51,51,50,42,35,31,22,15,9,8,6,7,6,6,7,8,11,11,11,11,12,33,54,75,85,90,88,79,57,40,27,27,27,32,37,42,48,44,37,28,27,26,23,26,38,47,51,51,61,64,58,52,34,25,18,17,16,12,15,16,18,23,51,64,73,65,58,44,46,43,43,44,39,27,27,26,22,17,14,13,10,10,7,8,7,8,5,6,6,5,4,5,5,4,5,4,4,4,3,4,4,3]
function recognise(t) {
 const enter=E(t,1017.70,1020.63),yshift=E(t,1034.72,1038.54)
 const x=960+296*enter
 scope(1-yshift,()=>{c.translate(0,83*yshift)
  const p=E(t,1006.12,1007.98)
  along(x-355,272,x+355,272,p,W,3)
  along(x-355,272,x-355,57,p,W,3)
  for(let [i,[m,s]] of mixed.entries()){
    const v=E(t,1007.19+i*.36,1008.66+i*.36)
    density(m,s,colors[i],{cx:x,y:272,ux:58.8,uy:251,width:4.4,progress:v})
  }
  const n=Math.min(155,Math.floor((t-1010.615)/1.66*155))
  for(let i=0;i<n;i++){
     let a=x+(i-77)*4.56,b=speech[i]
     line(a,449-b,a,449+b,C,3.1)
  }
  letters('spam',x-153,715,95,W,t,1012.66,1014.45)
  scope(1-E(t,1027.92,1030.22),()=>S.hand('spam',x+148,698,1.2,t,1013.35,1015.43,Y))
  S.hand('spam',x+148,698,1.2,t,1031.17,1033.76,Y)
  slant(x-154,792,243,t,1030.07,1031.19,W,win(t,1029.87,1033.51))
  for(let [i,v] of ['Image','Speech','Character'].entries()){
   const a=[1019.13,1022.66,1027.84][i],y=[175,449,713][i]
   letters(v+' rec.',531,y,68,W,t,a,a+[2.86,2.41,2.90][i])
   const p=E(t,a+1.21,a+2.97)
   along(844,y,781,y,p,C,4.6,1,18)
  }
 })
 if(t>1035.13){
   const v=E(t,1046.02,1047.91)
   const r=E(t,1055.60,1057.59),z=E(t,1058.67,1061.30)
   scope(1-z,()=>{
     const y=444-218*z
     letters('Underlying',467,y-50,76,C,t,1036.51,1039.74,1-r)
     letters('message',467,y+44,76,C,t,1040.09,1042.68,1-r)
     letters('Data',1451,y,90,G,t,1043.22,1044.67,1-r)
     mark('s1',467,y,102,t,1056.14,1057.45)
     mark('e1',1451,y,102,t,1056.42,1057.91)
     const th=Math.PI*v,dx=228*Math.cos(th),dy=196*Math.sin(th)
     along(960-dx,y+dy,960+dx,y-dy,E(t,1042.22,1044.39),S.rgb(W,Y,v),6,1,24)
     letters('infer',964,y+96,66,Y,t,1048.35,1049.40,1-r)
     slant(467,y+130,343,t,1049.51,1050.57,C,win(t,1049.12,1053.38))
   })
 }
}
const shape=[
 [765,559,232,93,-.26,1074.27,1076.22], [335,255,193,71,-1.09,1077.25,1079.31],
 [1112,257,179,92,-.46,1083.21,1085.19],[566,154,118,62,-.72,1089.86,1091.57],
 [1151,505,136,66,-.28,1091.74,1093.54],[298,592,94,61,-1.45,1093.91,1095.23]
]
function clusters(t) {
 const v=E(t,1125.54,1129.65)
 const col=[C,B,T,R,R,R]
 const hp=[1102.40,1101.24,1103.46]
 const z=E(t,1121.76,1124.28),u=E(t,1123.22,1125.39)
 along(98,737,1320,737,E(t,1059.62,1061.01),W,4,1-z,20)
 along(174,819,174,55,E(t,1058.94,1060.91),W,4,1-u,20)
 letters('email space',1177,802,55,W,t,1065.10,1068.06,1-z)
 for(let [i,[x,y,w,h,angle,a,b]] of shape.entries()){
   const emph=i>=3?0:Math.max(win(t,hp[i],hp[i]+1.58,.49),win(t,1106.74,1110.77))
   let e=E(t,a,b),alpha=1-E(t,1121.32+(y<500?1.82:0),1123.36+(y<500?1.82:0))
   if(e>0&&alpha>0)scope(alpha,()=>{
      c.beginPath()
      for(let j=0;j<=166;j++){
        const th=-1.05+2*Math.PI*e*j/166,dx=w*Math.cos(th),dy=h*Math.sin(th)
        c[j?'lineTo':'moveTo'](x+dx*Math.cos(angle)-dy*Math.sin(angle),y+dx*Math.sin(angle)+dy*Math.cos(angle))
      }
      if(e>.89){
        c.closePath()
        scope((.12+.23*emph)*S.E(e,.89,1),()=>{c.fillStyle=col[i];c.fill()})
      }
      S.stroke(col[i],4.6+emph*2.8)
   })
 }
 scope(1-v,()=>{
   letters('non-spam',1578,112,57,G,t,1085.23,1087.17)
   for(let [i,v] of ['wind power','Bayesian inference','Ultimate Frisbee'].entries()){
     const y=206+i*87,a=shape[i][5]-.34
     letters(v,1578,y,49,col[i],t,a,a+2.15)
     slant(1578,y+42,220,t,hp[i],hp[i]+.56,col[i],win(t,hp[i],hp[i]+1.79))
   }
   letters('spam',1578,515,57,R,t,1087.62,1089.72)
   for(let [i,v] of ['Russian this','Nigerian that','colours of pills'].entries()){
     const y=602+i*80,a=[1090.76,1092.78,1096.20][i]
     letters(v,1578,y,49,W,t,a,a+1.86)
   }
 })
 // The Gaussian emerges while he is wiping the old space off the board.
 const p=E(t,1126.44,1130.47),q=E(t,1134.83,1136.80)
 if(p>0)scope(1-q,()=>{
   along(352,641,1477,641,p,W,3.9,1,17)
   density(0,.8,G,{cx:915,y:641,ux:113,uy:747,start:-4.93,end:4.94,progress:p,width:5.8})
 })
}
function draw(t){
 if(t<958.96)inference(t)
 if(t>957.44&&t<1007.49)spam(t)
 if(t>=1006.01&&t<1061.31)recognise(t)
 if(t>=1058.51)clusters(t)
}
module.exports={data,draw}
