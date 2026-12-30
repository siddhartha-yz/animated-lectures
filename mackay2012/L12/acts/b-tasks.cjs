// Projection 15, chalk 16–17. The unknowns form a sample; the white observations stay fixed.
const Mx=require('./ink.cjs')
const {W,C,G,Y,V,R,T,B,K,c,scope,load,mark,M,row,layout,paint,move,at,E,win,mix,clamp,slant,letters,geom,
    ramp,pulse,ink,hand,fly,line,along,disk,local,stroke,ring,tip,underline}=Mx
const notation=require('./notation.cjs')
const {axis,box,P,trace}=require('./density.cjs')
const graph=require('./a-plot.cjs')
const {a,b,page}=require('./a-scribes.cjs')
async function init(){
 await notation.init()
 await graph.init()
 const list={
   bXr:[M`\mathbf x^{(r)}`,R],bSim:M`\sim`,bPhi:[M`\Phi`,V],bPhiX:[M`\phi(\mathbf x)`,V],bSum:[M`\sum_{\mathbf x}`,W],
   bDef:M`\equiv`,bLog:[M`-\log P^*(\mathbf x)`,R],bProb:[M`P`,R],
   bTheta:[M`\theta`,C],bGiven:M`\mid`,bData:M`\mathrm{Data}`,bMu:[M`\boldsymbol{\mu}`,C],bDots:M`\ldots`,
   bEq:'=',bC1:[M`c_{n_1}`,Y],bC2:[M`c_{n_2}`,C],bN1:[M`n_1`,Y],bN2:[M`n_2`,C],
   bInd:[M`\mathbf{1}`,V],bDiff:[M`\mathrm d\theta`,C],
   bInt:M`\int`,bSumC:[M`\sum_{\mathbf c}`,G],bZero:[M`0`,V],bOne:[M`1`,V],bSlash:[M`/`,W],
   bLeft:M`\bigl(`,bRight:M`\bigr)`,bQ:[M`\text{?}`,V],bAvg:[M`\langle\,\cdot\,\rangle_P`,V],
   bUnit:[M`1`,G],bNone:[M`0`,W],bMean:[M`\mu`,C],bNotEq:M`\ne`
 }
 for(let i=1;i<4;i++){
   list['bX'+i]=[M`\mathbf x^{(`+i+M`)}`,R]
   list['bMu'+i]=[M`\boldsymbol\mu^{(`+i+M`)}`,C]
   list['bCc'+i]=[M`\mathbf c^{(`+i+M`)}`,G]
 }
 await load(list)
}
function first(t,x,y,size,time=839.45){
 const p=layout(x,y,size,[['bXr',time,time+2.82],['bSim',time+2.27,time+3.13],['dP',time+2.94,time+4.42]],.31)
 return paint(t,p)
}
function second(t,x,y,size,time=895.67){
 return row(t,x,y,size,[['bPhi',time,time+1.3],['bDef',time+1.06,time+1.76],['bSum',time+1.63,time+3.12],
    ['bPhiX',time+2.93,time+4.25],['dPx',time+4.04,time+5.65]],.22)
}
function posterior(t,x,y,size,time=846.31){
 return row(t,x,y,size,[['bProb',time,time+.69],['dL',time+.5,time+.83],['bTheta',time+.81,time+1.31],
    ['dComma',time+1.24,time+1.42],['dCc',time+1.36,time+1.89],['bGiven',time+1.78,time+2.04],
    ['bData',time+1.95,time+3.15],['dR',time+3.01,time+3.3]],.07)
}
function begin(t){
 const rise=E(t,805.58,811.86),split=E(t,833.98,838.81),contract=E(t,843.79,846.34),back=E(t,893.2,895.83)
 const bx=mix(mix(1410,960,rise),493,split),by=mix(mix(619,802,rise),704,split)
 const h=mix(mix(423,242,rise),309,split)
 scope(1-contract,()=>{
  const q=box(bx,by,mix(mix(735,886,rise),678,split),h)
  axis(q)
  trace(q,P,R,1,7.1)
 })
 const r=notation.ratio(t,mix(mix(505,960,rise),486,split),mix(mix(413,181,rise),136,split),
    mix(mix(97,85,rise),55,split),{energy:true})

 if(t>819&&t<836){
   scope(1-E(t,833.4,835.74),()=>{
    const p=row(t,960,441,62,[['dE',819.79,821.49],['dEq',820.69,821.64],['bLog',821.11,823.19]],.27)
    slant(r.cen,r.y-r.s*.33,r.width2,t,824.36,825.58,Y,1-E(t,826.55,827.51))
    underline(p[0],t,827.32,829.24,834.22,C)
    scope(1-E(t,833.02,834.03),()=>hand('energy',419,440,.93,t,829.86,832.39,C))
   })
 }
 scope(1-E(t,901.75,903.14),()=>{
  const raise=E(t,844.25,848.53)*(1-back)
  const yi=mix(337,110,raise),xf=mix(1328,1437,raise)
  letters('Problem 1',xf,yi-104+92*raise,57,C,t,836.26,838.05,1-E(t,844.12,846.49))
  first(t,xf,yi,76-11*raise)
  letters('Problem 1',xf,yi-104,54,C,t,894.58,895.92)
  scope(win(t,845.65,894.33,1.33),()=>{
   const post=posterior(t,1437,251,65)
   const a=E(t,848.56,852.59)
   fly([[1244,252],[1060,254],[1064,104],[1238,104]],a,R,4.1,16)
   for(let k=1;k<=3;k++){
    const start=[0,858.38,860.09,860.92][k]
    const y=353+105*k

    const q=row(t,1422,y,60,[['bX'+k,start,start+.73],['bEq',start+.33,start+.89],['dL',start+.44,start+1],
     ['bMu'+k,start+.57,start+1.27],['dComma',start+.83,start+1.3],['bDots',start+.92,start+1.5],['dComma',start+1.03,start+1.48],
     ['bCc'+k,start+1.11,start+1.72],['dR',start+1.32,start+1.79]],.08)
    const m=861.77+.78*(k-1),n=864.14+.79*(k-1)
    underline(q[3],t,m,m+.64,867.96,C,4,8)
    underline(q[7],t,n,n+.55,867.96,G,4,8)
   }
   const backref=win(t,880.17,886.96,1)
   scope(backref,()=>{
    const r=row(t,1422,799,54,[['dX',880.1,880.93],['bEq',880.74,881.33],['dL',881.23,881.62],
      ['bTheta',881.52,882.47],['dComma',882.26,882.61],['dCc',882.38,883.31],['dR',883.16,883.68]],.13)
    underline(post[2],t,881.22,881.71,885.44,C)
    underline(post[4],t,882.43,883.13,885.44,G)
   })
   const v=E(t,888.73,892.84)
   if(v>0)slant((post.at(-1).r+post[0].l)/2,304,post.at(-1).r-post[0].l,t,889.67,892.8,Y)
  })
 })
 scope(1-E(t,890.87,893.36),()=>{
   graph.plot(t,499,541,508,E(t,845.17,852.91),{lift:1})
   letters('Data',497,287,44,W,t,872.44,874.48)
   slant(497,323,99,t,884.2,885.41,C)
 })
 if(t>=891.57){
   scope(back*(1-E(t,902.51,905.68)),()=>{
     const q=box(493,704,678,309)
     axis(q)
     trace(q,P,R,1,7.1)
   })
 }
}
function script(t){
 // p.17. The new lower box is empty on the chalkboard.
 const move=E(t,925.23,929.61),shrink=E(t,944.91,951.66)
 const x=439+2*move-38*shrink,y=459-127*shrink,k=2.42-.62*shrink
 page(t,x,y,k,ramp(t,903.66,905.54))
 const i=x-58*k,j=y-88*k
 a(0,i,j,k,ramp(t,905.12,906.17),W)
 b(i+18*k,j,k,ramp(t,905.71,906.61))
 const rx=x+50*k,ry=y-102*k
 a(1,rx,ry,k,ramp(t,906.21,907.21),W)
 local(rx,ry,k,()=>{
   ink('M -17 16 Q -18 -23 -20 -34 L 14 -37 L 17 15 Q 0 10 -16 17',Y,1.87,ramp(t,906.93,907.89))
   ink('M 27 147 L 29 113 Q 42 115 58 114 L 58 147 L 27 147',C,1.84,ramp(t,908.22,909.48))
   const q=[[51,111],[55,73],[52,57],[19,20]]
   fly(q,E(t,909.22,911.32),W,1.64,7.8)
   tip(q.slice().reverse(),W,7.8,1,E(t,911.08,912.54))
   ink('M 24 72 Q 20 64 17 70 C 18 74 22 74 19 81 M 18 87 L 18 88',V,2.11,ramp(t,916.21,917.77),1-E(t,920.01,921.75))
 })
 mark('bN1',rx-45*k,ry-6*k,54-7*shrink,t,930.6,932.26)
 mark('bN2',rx+6*k,ry+130*k,54-7*shrink,t,932.78,934.73)
}
function average(t){
 const m=E(t,943.47,955.61)


 const full=layout(963,729,63,['bSumC','bInt','bDiff','bProb','dL','bTheta','dComma','dCc','bGiven','bData',
    'dR','bInd','bLeft','bC1','bEq','bC2','bRight'],.11)
 const parts=layout(1325,475,99,['bC1','bEq','bC2'],.23)
 const points=parts.map((q,i)=>move(q,full[13+i],m))
 const when=[[928.01,930.28],[935.22,936.49],[931.06,932.67]]
 for(let i=0;i<3;i++){
   const p=points[i]
   at(p.k,p.x,p.y,p.size,t,...when[i])
   if(i!==1){
     const flag=i===0?933.23:934.03
     along(p.x+46,p.y-145,p.x+13,p.y-52,E(t,flag,flag+.72),i===0?Y:C,4,(1-E(t,942.69,944.38)),18)
   }
 }
 scope(1-E(t,946.13,947.29),()=>mark('bQ',points[1].x,points[1].y-75,58,t,937.86,939.26))
 const times=[[963.19,965.52],[959.07,960.71],[960.65,962.61],
 [951.25,951.89],[951.85,952.09],[952.05,952.91],[952.8,953.19],[953.11,953.88],[953.81,954.22],[954.15,955.5],
 [955.29,955.91],[970.57,972.14],[972.01,972.94],[],[],[],[972.96,974.25]]
 for(let i=0;i<full.length;i++){
   if(!times[i].length)continue
   const p=full[i]
   at(p.k,p.x,p.y,p.size,t,...times[i])
 }
 const p1=full[11],p2=full[16]
 scope(1-E(t,988.26,990.52),()=>{
   slant((p1.l+p2.r)*.5,793,p2.r-p1.l,t,973.98,976.74,V)
   const equal=E(t,986.62,987.46)
   const code=layout(1349,462,63,[['bC1',975.05,975.92],['bEq',975.78,976.42],
       ['bC2',976.16,977.05],['bZero',977.16,978.33]],.21)
   for(let i=0;i<3;i++){
      const p=code[i]
      at(p.k,p.x-95,p.y,p.size,t,p.a,p.b)
   }
   mark('bSlash',code[1].x-95,462,58,t,986.69,987.24)
   const arrowStart=code[2].r-63
   along(arrowStart,462,arrowStart+95,462,E(t,977.02,977.87),V,4,1,14)
   const x=arrowStart+140
   mark('bOne',x,462-38*equal,67,t,977.71,979.42,1-equal)
   mark('bZero',x,462+38*(1-equal),67,t,986.62,987.93,equal)
   slant((full[3].l+full[10].r)*.5,793,full[10].r-full[3].l,t,981.16,983.25,R)
 })
 scope(1-E(t,1009.62,1012.12),()=>{
  slant((full[0].l+full.at(-1).r)*.5,820,full.at(-1).r-full[0].l,t,988.69,991.56,C)
  row(t,1325,438,67,[['bProb',992.57,993.62],['bLeft',993.54,993.96],['bC1',993.87,994.85],['bEq',994.76,995.27],
   ['bC2',995.14,996.04],['bGiven',996.06,996.48],['bData',996.29,997.55],['bRight',997.36,997.94]],.09)
  fly([[1352,504],[1352,563],[1171,549],[1069,625]],E(t,1003.87,1006.48),C,4,17)
 })
}
function gaussian(t){
 // Lobed chalk sketch on p.17, endpoints set by the two original vertical ticks.
 const m=box(522,517,744,319,1,[-139,150]),gauss=z=>Math.exp(-z*z/(2*42*42))
 const left=-14,right=23,center=(m.X(left)+m.X(right))*.5
 axis(m,E(t,1014.28,1016.15))
 trace(m,gauss,C,ramp(t,1016.03,1019.35),6.6)
 along(m.X(0),m.y,m.X(0),m.Y(1),E(t,1019.12,1020.47),W,2.7)
 const g=E(t,1020.37,1021.98),h=E(t,1021.41,1022.86)
 along(m.X(left),m.y-37,m.X(left),m.y+43,g,Y,4)
 along(m.X(right),m.y-37,m.X(right),m.y+43,h,Y,4)
 along(m.X(left),m.y+31,m.X(right),m.y+31,E(t,1022.81,1024.57),Y,5)
 const area=E(t,1023.44,1025.86)
 if(area>0){
   c.beginPath();c.moveTo(m.X(left),m.y)
   for(let i=0;i<=32;i++){
     const u=mix(left,right,i/32)
     c.lineTo(m.X(u),m.Y(gauss(u)*area))
   }
   c.lineTo(m.X(right),m.y);c.closePath();c.fillStyle='#28B3C4';c.fill()
   trace(m,gauss,C,1,6.6);line(m.X(0),m.y,m.X(0),m.Y(1),W,2.7)
 }
 const yy=768,level=628
 mark('bMean',m.X(149),566,60,t,1018.26,1020.1)
 along(m.X(left),yy,m.X(left),level,E(t,1027.21,1028.55),G,5)
 along(m.X(left),level,m.X(right),level,E(t,1028.38,1029.34),G,6)
 along(m.X(right),level,m.X(right),yy,E(t,1029.12,1029.81),G,5)
 mark('bUnit',center,590,45,t,1028.95,1029.65)
 along(m.X(left),yy,m.X(-139),yy,E(t,1030.06,1031.37),V,5)
 along(m.X(right),yy,m.X(150),yy,E(t,1030.46,1031.91),V,5)
 for(let u of [-97,98])mark('bNone',m.X(u),808,42,t,1030.61,1031.96)
 fly([[914,653],[1098,650],[984,368],[1279,344]],E(t,1032.91,1036.44),V,4.1,18)
}
function draw(t){
 if(t<907)scope(1-E(t,901.98,903.67),()=>begin(t))
 const z=E(t,902.47,905.25),f=E(t,1052.63,1056.88)
 const x=mix(1354,1335,z),y=mix(640,200,z)+371*f
 const s=mix(65,67,z)+7*f
 const p=second(t,x,y,s)
 letters('Problem 2',1354,527,56,G,t,837.88,839.5,1-E(t,843.67,846.12))
 scope(win(t,894.81,903.01,1),()=>letters('Problem 2',1354,525,56,G,t,895.23,896.75))
 scope(1-E(t,1010.08,1013.34),()=>{
   if(t>=903.5)script(t)
   if(t>=927)average(t)
 })
 if(t>=1013&&t<1057)scope(1-E(t,1051.26,1053.26),()=>gaussian(t))
 scope(win(t,1039.01,1052.92,1),()=>{
    row(t,1347,497,60,[['bProb',1043.67,1044.74],['dL',1044.66,1045.03],['dX',1044.88,1046.82],
      ['bGiven',1047.11,1048.14],['bData',1048.05,1050.12],['dR',1049.84,1050.45]],.08)
    fly([[1340,417],[1340,384],[1371,335],[1371,319]],E(t,1050.31,1052.19),G,4,18)
 })
 if(t>=1052.47){
   scope(f,()=>{
    notation.ratio(t,487,180,54,{energy:true})
    const m=box(502,745,714,380)
    axis(m,E(t,1052.54,1054.77))
    trace(m,P,R,ramp(t,1054.09,1057.93),6.7)
    first(t,1335,278,79,1055.47)
    letters('Problem 1',1335,170,53,C,t,1055.1,1056.77)
    letters('Problem 2',1335,438,53,G,t,1058.04,1059.52)
    underline(p[3],t,1058.48,1060.38,1064.47,V)
    underline(p[4],t,1060.17,1061.29,1064.47,R)
   })
 }
}
module.exports={init,draw,first,second}
