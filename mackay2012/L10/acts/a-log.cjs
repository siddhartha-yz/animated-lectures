'use strict'
const {c,E,mix,win,pulse,scope,stroke,letters,label,math,at,row,layout,paint,load,line,rule,brace,curve,tip,underline,under,hand,ink,ring,disk,box,rgb,C,Y,G,W,L,O,B,T}=require('./chalk.cjs')
const M=require('./window.cjs'),D=require('./a-density.cjs')
const {left,width,rect,base,f}=D
function exampleBin(t){
 const m=E(t,722.62,724.43)-E(t,724.31,726.58)
 const q=.262+.292*m
 const u=.039
 const x=left+width*q,dx=width*u
 M.shade(t,rect,q-u,q+u,651.63,654.76,L,.21)
 M.bracket(t,x-dx,116,2*dx,653.12,655.95,L)
 at('pdf.dx',x,65,45,t,655.18,656.98)
 const a=E(t,661.43,665)
 if(a>.001){
  const y=f(q)
  c.beginPath();c.moveTo(x-dx,base)
  for(let i=0;i<=16;i++)c.lineTo(x-dx+i*dx/8,f(q-u+i*u/8))
  c.lineTo(x+dx,base);c.closePath()
  c.save();c.fillStyle=L;c.globalAlpha*=a*.46;c.fill();c.restore()
  line(x-dx,base,x-dx,f(q-u),L,2.6,a)
  line(x+dx,base,x+dx,f(q+u),L,2.6,a)
  M.bracket(t,x-dx,base+19,dx*2,666.35,670.28,L,1,9)
  at('win.x',x,base+63,49,t,670.72,672.64)
  const v=win(t,681.89,689.92,1.57)
  scope(v,()=>{
   const a=E(t,681.95,684.65)
   line(x-dx,base,x-dx,y,L,3,a)
   line(x+dx,base,x+dx,y,L,3,a)
   line(x-dx,y,x+dx,y,L,3,a)
  })
 }
 const draws=win(t,690.56,700.46,1.55)
 if(draws>0){
  const u=E(t,690.56,693.47)
  for(let [i,[a,b]] of M.marks.entries()){
   const r=E(u,i/355,i/355+.14)
   if(r>0)disk(left+a*width,rect[1]+rect[3]*(.5+b*.72),3.14,W,draws*(1-r)*r*4)
  }
  at('pdf.N',710,74,58,t,693.68,695.26,draws)
 }
 const actual=win(t,713.9,721.58,1.74)
 if(actual>.001){
  for(let [a,b] of M.marks)if(Math.abs(a-q)<u)disk(left+a*width,rect[1]+rect[3]*(.5+b*.72),4.12,Y,actual)
 }
}
function density(t){
 const r=D.P(t,1006,193,56,626.15,633.81)
 at('pdf.eq',r+62,193,56,t,633.7,634.44)
 D.exp(t,1608,146,56,634.48,637.18)
 rule(t,1455,193,1762,193,637.2,637.94,W,3.4)
 at('pdf.z',1483,246,55,t,637.87,638.89)
 at('pdf.zargs',1626,246,55,t,639.3,642.15)
}
function expected(t){
 const n=E(t,673.92,675.47)
 const y=443
 const r0=D.P(t,1014,y,49,654.5,659.11,n),dx=r0+57
 at('pdf.dx',dx,y,49,t,659.1,661.62)
 const u=E(t,662,664.82)
 const n0=E(t,692.85,695.62),l=mix(1014,954,n0),r=dx+46
 if(u>.001){
  c.save();c.beginPath();c.rect(l-7,y+35,(r-l+17)*u,82);c.clip()
  brace((l+r)/2,y+57,r-l+5,39,L)
  c.restore()
 }
 at('pdf.N',971,y,53,t,693.26,695.57)
 const s=win(t,665.9,691.14,1.5)
 if(s>.001){
  at('pdf.close',1041,635,54,t,666.24,666.93,s)
  letters('probability in bin',1257,635,43,L,t,666.77,670.79,s)
 }
 if(n0>.001){
  at('pdf.close',972,645,54,t,697.25,698.31)
  letters('expected number',1200,645,46,L,t,698.24,701.48)
  letters('in bin',1200,720,46,L,t,702.39,704.6)
 }
 const eq=r+39
 at('pdf.eq',eq,y,55,t,705.55,706.83)
 const fx=eq+139
 at('pdf.N',fx-41,y-49,53,t,707.17,708.02)
 rule(t,fx-79,y,fx+79,y,708.03,708.62,W,3.8)
 at('pdf.z',fx,y+50,53,t,708.56,709.34)
 const x=D.exp(t,fx+183,y,55,709.27,711.93)
 // Keep the small, fixed bin width in the proportionality constant. He
 // takes it as understood after writing it on the left of the equals sign.
 const move=E(t,707.82,710.92)
 if(move>.001)at('pdf.dx',mix(dx,fx+27,move),mix(y,y-49,move)-174*move*(1-move)*1.8,49,t,-1,0,Math.min(1,12*move))
 const p=win(t,720.13,729.64,.75)
 rule(t,x.x+48,y-148,x.x,y-62,720.33,722.34,C,3.7,p,14)
 under(t,x,722.01,722.89,C,.64,p)
 underline(t,fx+218,y+22,68,726.55,727.87,Y,3.5,1-E(t,729.08,730.08))
}
function rub(t){
 // MacKay clears a space to his right. Four soft-edged horizontal passes
 // cut only into the old writing, never through the live equation.
 const p=E(t,734.72,741.89)
 if(p<=0)return
 for(let i=0;i<4;i++){
  const v=E(p,.01+i*.224,.321+i*.223)
  const x=i%2?1920-1020*v:907
  const y=[18,248,433,622][i]
  box(x,y,1020*v,238,'#000000')
 }
}
function logline(t){
 const cy=316
 at('pdf.fixed',980,cy,62,t,743.65,745.82)
 at('pdf.f',1132,cy,67,t,745.89,748.69)
 letters('count in bin',1217,96,46,O,t,749.14,752.42)
 letters('at',1240,171,45,W,t,752.69,753.97)
 at('pdf.xy',1370,171,46,t,753.9,756.57)
 rule(t,1130,142,1130,245,749.04,750.53,O,3.2,1,13)
 at('pdf.close',1263,cy,59,t,757.39,759.28)
 at('pdf.fixed',1393,cy,62,t,759.82,761.07)
 at('pdf.N',1506,cy-58,56,t,760.87,761.77)
 const m=E(t,761.18,763.82)
 if(m>.001)at('pdf.dx',mix(1403,1576,m),mix(171,cy-58,m)-48*4*m*(1-m),50,t,-1,0,Math.min(1,m*12))
 rule(t,1470,cy,1626,cy,761.71,762.51,W,3.5)
 at('pdf.z',1547,cy+56,57,t,762.38,763.79)
 at('pdf.neg',1690,cy,58,t,764.65,765.66)
 at('pdf.frac',1781,cy,54,t,765.69,769.55)
 const a=E(t,763.64,766.37)
 if(a>.001){
  c.save();c.beginPath();c.rect(1306,392,a*331,59);c.clip()
  brace(1476,408,319,37,L);c.restore()
 }
 const x=1044,w=668,y=789
 M.axes(t,[x,y,w+60,313],769.58,772.28)
 const d=E(t,772.04,773.52)
 if(d>0)disk(x,536,7.8*d,L)
 M.trace(t,x,w,u=>536+198*u,773.1,775.55,Y,5)
 rule(t,1451,459,x+14,526,775.26,776.95,L,3.5,1,14)
 rule(t,1604,550,1510,656,777.01,778.91,Y,3.6,1,14)
 at('pdf.slope',1668,525,51,t,778.36,780.72)
 at('win.x',1784,837,51,t,780.31,781.25)
}
function draw(t){
 if(t<743.1){
  density(t)
  expected(t)
  rub(t)
 }
 if(t>651.5)scope(1-E(t,785.91,791.19),()=>exampleBin(t))
 if(t>743.55)logline(t)
}
module.exports={draw,logline}
