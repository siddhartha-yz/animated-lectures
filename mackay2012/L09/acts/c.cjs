// MacKay 09, pp.31–47. Refer to section c of the original clock.
const S=require('./ink.cjs'),A=require('./gauss.cjs'),Bayes=require('./bayes.cjs')
const F=require('./field.cjs'),Z=require('./spikes.cjs'),L=require('./levels.cjs')
const {W,C,Y,R,G,V,O,B,T,c,mix,E,win,scope,mark,local,slip,ink,letters,along,slant,line,row,layout,paint,under,disk}=S
const D={...A.data,...Bayes.data,...F.data,...Z.data,...L.data,
 prod:['\\prod',W],prob:['P(',G],condbar:'\\mid',rG:[')',G],uppN:['N',W],lowN:['n=1',W],
 normBig:['\\frac{1}{\\sqrt{2\\pi\\sigma^2}}\\,e^{-\\frac{(x_n-\\mu)^2}{2\\sigma^2}}',W],
}
async function init(){await S.init(D)}
function draw(t){
 if(t<1567.31)assumptions(t)
 if(t>1564.51&&t<1652.32)observed(t)
 if(t>=1652.32&&t<1761.86)scope(1-E(t,1757.73,1761.86),()=>Z.demo(t,1))
 if(t>=1757.33&&t<1811.98)scope(1-E(t,1808.01,1811.98),()=>L.side(t))
 if(t>=1809.21&&t<1910.72)scope(1-E(t,1908.10,1910.72),()=>Z.demo(t,5))
 if(t>=1908.80&&t<1972.68)scope(win(t,1908.80,1972.68,1.62),()=>L.board(t))
 if(t>=1971.41&&t<1994.51)scope(1-E(t,1992.97,1994.51),()=>Z.demo(t,5,true))
 if(t>=1993.51&&t<2008.95)scope(win(t,1993.51,2008.95,1.18),()=>{
   const {ls,r,cy,topY}=Bayes.draw(t)
   slant((ls[0].l+ls[2].r)/2,cy+68,ls[2].r-ls[0].l,t,1997.32,1998.75,C,win(t,1997.21,2006.22,1.4))
   slant((r[0].l+r[2].r)/2,topY+62,r[2].r-r[0].l,t,2000.45,2001.85,G,win(t,2000.43,2005.95,1.52))
 })
 if(t>=2008.11&&t<2029.01)scope(E(t,2008.11,2009.24)*(1-E(t,2027.32,2029.01)),()=>Z.spin(t))
 if(t>=2027.91)scope(E(t,2027.91,2029.50),()=>L.board(t))
}
module.exports={init,draw}
function assumptions(t){
 const k=win(t,1465.83,1490.20,2.08),v=E(t,1559.80,1562.37)
 scope(1-v,()=>{
   slip(960,440-16*k,1-.088*k,()=>{
    const {r,ls,den,row2}=Bayes.draw(t)
    for(let [q,a,b] of [[ls[1],1494.70,1498.20],[r[1],1507.70,1511.09],[r[4],1508.60,1511.20],[den[1],1513.54,1515.29],[row2[1],1515.88,1517.43],[row2[8],1517.71,1519.22],[row2[11],1519.61,1521.77]])under(q,t,a,b,R)
    for(let [j,u,w,col] of [[0,1521.05,1524.32,G],[3,1524.61,1530.04,Y],[0,1538.93,1545.28,G],[3,1546.12,1550.31,Y],[0,1550.29,1556.56,G]]){
       slant((r[j].l+r[j+2].r)*.5,r[j].y+59,r[j+2].r-r[j].l,t,u,u+.97,col,win(t,u,w))
    }
   })
   scope(k,()=>{
     letters('A well-posed question',592,805,56,W,t,1467.59,1469.53)
     along(909,805,1081,805,E(t,1468.82,1469.60),Y,4.3,1,18)
     const span=win(t,1476.49,1484.30,1.36)
     letters('a correct answer',1376,805,57,Y,t,1469.39,1470.81,1-span)
     letters('lots of ways?',1376,805,57,R,t,1477.11,1479.42,span)
     slant(1376,852,374,t,1484.42,1485.67,Y,win(t,1484.40,1489.07))
   })
 })
 const s=E(t,1562.13,1565.47)
 scope(v*(1-E(t,1565.08,1566.97)),()=>{
   // Match the upper numerator exactly, then carry it to the next drawing.
   row(t,mix(1121.7012,1490,s),mix(147,410,s),72-13*s,['likelihood','cond',['likelihoodR',-1,0,1,.016]],0)
 })
}
function observed(t){
 const rise=E(t,1564.68,1567.74),reveal=E(t,1586.65,1589.81)
 const reduce=E(t,1610.51,1614.63),shrink=E(t,1646.94,1652.32)
 const starFade=1-E(t,1646.77,1650.02)
 const keyAlpha=rise*(1-E(t,1608.36,1611.68))
 const x= mix(mix(758,578,reduce),455,shrink)
 const uy=mix(840,369/.8,shrink),ux=mix(mix(100,69,reduce),49,shrink)
 const y=mix(762,573,shrink)
 const opt={cx:x,ux,uy,y,age:1564.67,s:mix(1,.92,shrink)}
 const height=1-E(t,1578.24,1586.11)*E(t,1648.77,1645.35)
 const only=win(t,1635.72,1646.69,2.18)
 const solo=win(t,1595.87,1605.53,1.71)
 // Four colour sets of intersection marks are visible in both the video and p.34.
 // Keep all seven source curves, though the speaker calls them "six".
 scope(rise,()=>{
   A.axis(t,opt)
   const focus=A.mixed.map((_,i)=>win(t,1577.87+i*.72,1579.16+i*.72))
   for(let [i,[m,s]] of A.mixed.entries()){
      let col=A.colors[i],v=focus[i]
      let a=(1-only)*(.42+.58*height+.37*v)
      A.density(m,s,col,{...opt,width:5.3+v*2-1.1*shrink,alpha:a-.39*shrink*(i!==2),fill:.08*v})
   }
   if(keyAlpha>0){
     A.key(t,A.mixed,1565.87,keyAlpha*(1-solo),{highlight:focus})
     scope(solo,()=>{
       const xx=1623,yy=655
       along(1402,yy,1826,yy,E(t,1596.40,1597.40),C,3.8,1,16)
       mark('mu',1808,yy+57,56)
       along(xx,yy,xx,206,E(t,1596.59,1597.80),Y,3.8,1,16)
       mark('sigma',xx,163,57)
       for(let [i,[m,s]] of A.mixed.entries()){
         disk(xx+m*53,yy-s*188,9.3,A.colors[i])
       }
     })
   }
   const top=y-.725*uy
   for(let [i,d] of A.samples.entries()){
      const xx=x+d*ux,z=E(t,1568.18+i*.43,1570.03+i*.43)
      const a=1-(i===2?0:E(t,1650.00,1652.13))
      along(xx,top,xx,y,z,C,2.4,.74*a)
      along(xx,top,xx,y-.8*uy,z,C,2.4,.74*a)
      A.star(xx,top,Math.min(ux*.093,10.7),C,starFade*(.92+.08*win(t,1571.68+i*.48,1572.68+i*.48)))
      for(let j=0;j<4;j++){
         const [m,s]=A.mixed[j],v=E(t,1586.91+j*.44+i*.19,1587.75+j*.44+i*.19)
         const hi=win(t,1589.79+j*1.14,1591.58+j*1.14)
         const y1=y-uy*A.pdf(d,m,s)
         const h=win(t,1608.16+i*.26,1609.17+i*.26,.31)*(j===2)
         A.star(xx,y1,(ux*.081+hi*2.2+h*3.7)*v,A.colors[j],starFade)
      }
   }
 })
 if(reduce>0)scope((1-E(t,1645.82,1648.40))*reduce,()=>product(t))
}
function product(t){
 const x=1432,y=168
 const l=row(t,x,y,72,['likelihood','cond','likelihoodR'],.016)
 const q=[[l[0].l+72,y+73],[l[0].l-32,298],[l[0].l-60,344],[l[0].l+19,412]],u=E(t,1615.74,1617.49)
 S.curve(q,G,3.9,1,u)
 S.tip(q,G,18,E(u,.96,1),u)
 const a=1618.10
 mark('prod',1274,443,79,t,a,a+.94)
 mark('lowN',1274,568,48,t,1619.09,1619.53)
 mark('uppN',1274,330,51,t,1619.50,1620.39)
 mark('ppl',1564,442,75,t,1621.14,1625.42)
 const w=win(t,1625.29,1631.16,1.20)
 scope(w,()=>mark('normBig',1461,748,74,t,1625.58,1628.43))
 slant(1565,514,385,t,1628.91,1629.73,G,win(t,1628.52,1631.57))
 letters('likelihood',1435,727,69,Y,t,1631.13,1633.35)
 slant((l[0].l+l[2].r)/2,246,l[2].r-l[0].l,t,1632.31,1633.32,G,win(t,1632.31,1636.46))
}
