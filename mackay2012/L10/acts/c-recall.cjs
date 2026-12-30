'use strict'
// The old methods are erased on the board as MacKay speaks. The data
// remain the same. There is no simulated data behind the spoken N=3000.
const {E,win,scope,mix,letters,math,load,at,layout,row,rule,line,ink,under,underline,hand,c,box,disk,C,G,Y,L,O,W}=require('./chalk.cjs')
const P=require('./c-board.cjs'),M=require('./window.cjs'),Q=require('./b-inverse.cjs')
async function init(){
 await P.init()
 await load({
  'cr.N':['N',C],'cr.3':['3',C],'cr.zeros':['000',C],
  'cr.diff':[math`\sum_b (F_b-\langle F_b\rangle)^2`,W],
  'cr.chi':[math`\chi^2`,L],'cr.F':['F_b',C],'cr.A':[math`\langle F_b\rangle`,O],
  'cr.M':[math`\mu(a,b,\lambda)`,O],'cr.Δ':[math`\Delta x`,L],
  'cr.minus':'-','cr.data':[math`\bar x`,C],'cr.f':[math`f(\lambda)`,L],
  'cr.eq':'=','cr.other':[math`\ldots`,L],
 })
}
function npoints(t){
 const p=E(t,1514.32,1515.52)
 row(t,1388-p*47,274,74,[['cr.N',1510.98,1512.31],['cr.eq',1512.26,1512.96],['cr.3',1512.99,1513.87],['cr.zeros',1514.37,1515.31,.012]],.18)
}
function smallBins(t,x,y,a,d=1.4,sel=false){
 const w=408
 const step=w/M.wide.length,height=165
 rule(t,x,y,x+w,y,a-.17,a+.54)
 for(let i=0;i<10;i++){
  const t0=a+d*i/10
  const h=M.wide[i]/82*height
  M.bar(t,x+step*i,y,step,h,t0,t0+.51,C,.24,2.8)
 }
 if(sel){
  const k=3
  const v=E(t,1573.21,1574.51),z=x+step*(k+.5),h=height*M.wide[k]/82
  box(z-step*.5,y-h,step,h,C,.36*v)
  at('cr.F',z+36,y-h-97,54,t,1573.1,1574.56)
  rule(t,z+25,y-h-60,z,y-h-9,1574.05,1574.73,C,2.8,1,10)

 }else{
  M.bracket(t,x+2*step,y+30,step,1519.87,1520.46,L)
  at('cr.Δ',x+2.5*step,y+86,51,t,1519.97,1520.98)
 }
}
function wipe(t,x,y,w,h,a,b){
 const n=3,d=(b-a)/n
 for(let j=0;j<n;j++){
  const p=E(t,a+d*j,a+d*(j+1))
  if(p>.001)box(j%2?x+w*(1-p):x,y+h*j/n,w*p,h/n+6,'#000000')
 }
}
function erased(t){
 if(t<1518)return
 smallBins(t,183,645,1518.85,1.8)
 at('cr.diff',933,607,57,t,1520.91,1523.24)
 at('cr.data',1549,604,82,t,1526.04,1527.99)
 underline(t,1549,671,87,1528.72,1529.97,G)
 wipe(t,151,439,466,354,1521.72,1525.41)
 wipe(t,640,451,621,305,1525.52,1529.46)
 wipe(t,1448,487,205,241,1530.1,1534.93)
}
function other(t){
 const y=663
 smallBins(t,160,y,1561.43,2.8,true)
 const pair=row(t,862,602,61,[['cr.F',1562.58,1563.33],['cr.minus',1563.35,1563.77],['cr.A',1563.81,1565.36]],.18)
 at('cr.chi',863,455,80,t,1568.36,1569.72)
 under(t,pair[0],1574.79,1575.31,C,.77,1-E(t,1578.84,1580.37))
 under(t,pair[2],1576.44,1577.28,O,.77,1-E(t,1578.84,1580.37))
 const v=E(t,1580.81,1583.37)
 at('cr.diff',872,762,48,t,1580.82,1583.38,v)
 letters('error',1105,598,49,L,t,1585.52,1587.37)
 const x=1332,m=377,h=187
 M.axes(t,[x,y,m+34,h+55],1565.58,1567.24)
 at('win.λ',x+m+44,y+51,52,t,1567.24,1568.57)
 const Y0=u=>u<=.001?y:y-2*h*(u*2-1/Math.expm1(1/(u*2)))
 M.trace(t,x,m,Y0,1566.94,1569.13,O,4.83)
 at('cr.M',x+214,y-h-50,48,t,1589.47,1591.61)
 const v0=.33
 rule(t,x,Y0(v0),x+m*v0,Y0(v0),1588.61,1589.78,C,3.5)
 at('cr.data',x-45,Y0(v0),57,t,1588.21,1589.59)
 rule(t,x+v0*m,Y0(v0),x+v0*m,y-8,1590.2,1591.32,C,3.6,1,14)
 letters('other estimators',1548,764,47,L,t,1592.51,1595.73)
}
function draw(t){
 if(t<1504)scope(1-E(t,1501.08,1503.6),()=>Q.quote(t))
 const y=274+E(t,1534,1539.8)*149-E(t,1558.6,1561.68)*172
 const move=E(t,1602.16,1604.23)
 c.save();c.translate(0,-move*109)
 scope(1-E(t,1603.72,1605.42),()=>P.intro(t,y))
 c.restore()
 if(t<1521)scope(1-E(t,1517.99,1520.46),()=>npoints(t))
 if(t<1539)erased(t)
 if(t>=1538&&t<1561){
  // Only his own words, beneath the quantity he wants to infer.
  const q=1-E(t,1554.36,1558.49)
  scope(q,()=>{
   hand('the',650,614,.91,t,1549.46,1550.65,L,5.3)
   ink('M773 580 L755 642 M746 595 C769 562 836 579 797 604 Q787 611 772 611 C819 596 829 648 748 642',L,4.8,E(t,1550.54,1551.23))
   hand('ayesian',963,614,.91,t,1551.07,1552.54,L,5.3)
   hand('way',1241,614,.91,t,1552.37,1553.44,L,5.3)
  })
  underline(t,960,519,521,1539.39,1541.73,L,3.96,1-E(t,1545.53,1548.09))
 }
 if(t>=1561&&t<1602.4)scope(1-E(t,1598.34,1601.67),()=>other(t))
}
module.exports={init,draw}
