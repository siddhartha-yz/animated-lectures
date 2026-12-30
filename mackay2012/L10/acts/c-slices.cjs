'use strict'
// pp.30–36. Keep one x axis and the three sections of it. Each selected
// height has exactly the same value on the lambda plot to the right.
const {c,E,mix,win,math,load,at,row,letters,label,underline,rule,under,hand,disk,line,rgb,scope,C,Y,G,W,L,O,T,B,V,R}=require('./chalk.cjs')
const M=require('./window.cjs'),P=require('./c-board.cjs'),A=require('./c-code.cjs'),Q=require('./c-plots.cjs')
const {lambda,hues,data,points,density,product,geometry,axes,guide,graph,graphSeries,point,interp,FRAME,TWO,OTHER}=Q
async function init(){
 await A.init();await Q.init()
 await load({
  'cs.1':['0.1',Y],'cs.3':['0.3',Y],'cs.n':[math`\lambda=`,Y],
  'cs.list':[math`10,\,20,\,30,\,100`,Y],
  'cs.small':[math`\lambda=0.1,\,0.3`,Y],
 })
}
function direct(t){
 const u=E(t,1852.3,1854.58)
 const rect=interp(FRAME,TWO,u)
 const p=geometry(rect,'pred'),{x,y,w,h,X,Y:yy}=p
 const v=E(t,1793.61,1796.15)
 const lines=[[1793.8,2.17],[1789.27,1.72],[1795.18,2.35]]
 if(t<1798){
  // The board has a line before the projected scales appear.
  const z=1-E(t,1791.96,1793.45)
  rule(t,x,y,x+w,y,1777.08,1779.53,W,3.4,z)
  at('cg.a1',x,y+71,45,t,1777.48,1778.59,z)
  at('cg.b20',x+w,y+71,45,t,1778.46,1779.78,z)
 }
 axes(t,p,1786.81,1.81,{write:1791.02,end:1791.81,ticks:v,text:36-5*u,yticks:[.1,.2,.3,.4,.5]})
 const px=mix(797,529,u),py=mix(116,158,u),ps=mix(60,52,u)
 const desc=P.cond(t,px,py,ps,'plot',1783.55,1786.83,{times:[1783.61,1784.16,1784.79,1785.12,1785.63,1786.4]})
 under(t,desc[3],1832.25,1833.68,Y,.84,1-E(t,1836.12,1838.38))
 under(t,desc[1],1845.11,1847.63,C,.84,1-E(t,1849.57,1851.7))
 const green=E(t,1817.18,1820.87)*(1-E(t,1832.13,1836.37))
 const c2=rgb(Y,G,green)
 const emph=[win(t,1799,1804.11,.76)+win(t,1814.45,1817.77,.46),0,win(t,1803.8,1809.52,.92)+green]
 scope(1-E(t,1830.47,1834.28),()=>{
  Q.shade(t,p,0,1814.51,1817.61,R,.16)
  Q.shade(t,p,2,1821.33,1827.21,c2,.25,{reverse:true,step:41})
  at('cp.int',1601,662,44,t,1810.26,1813.68)
 })
 for(let j=0;j<3;j++){
  const [a,d]=lines[j]
  const y0=yy(density(20,lambda[j]))
  const col=j===2?c2:hues[j]
  graph(t,p,v=>density(v,lambda[j]),a,a+d,col,4.94+2.42*emph[j])
  rule(t,X(20),y0,X(20),y,a+d-.1,a+d+.32,col,2.91)
  const q=mix(1631,731,u)
  const y1=mix(282+j*104,322+j*65,u)
  const key=j===2&&green>=.5?'cp.flat':'cp.pred'+j
  const s=48-u*13
  at(key,q,y1,s,t,1794.58+j*.82,1795.83+j*.82)
  underline(t,q,y1+s*.82,6.31*s,a,a+d,col,3.55,emph[j])
 }
 const selected=E(t,1878.42,1882.34)
 for(let j=0;j<3;j++){
  const height=u&&j===2?1-.37*u:1
  const dim=j?1-selected:1
  const a=1842.37+j*.19
  guide(t,p,data[j],a,a+1.12,points[j],dim,3.4,height)
  const q=win(t,1864.3+j*.74,1866.32+j*.74,.56)+win(t,1870.74+j*2.09,1872.84+j*2.09,.62)
  if(q>0)for(let k=0;k<3;k++)point(t,p,data[j],density(data[j],lambda[k]),a,a+.8,hues[k],7.45,q)
  at('cp.n'+j,X(data[j]),y-h*height-41,42,t,1864.53+j*.73,1865.35+j*.73,dim*(1-E(t,1899.27,1902.27)))
 }
 if(t>=1894){
  const a=X(3)
  rule(t,a,y+91,a,y+9,1902.31,1904.03,C,3.58,1,15)
  at('cp.x0',a,y+138,53,t,1904.07,1906.49)
 }
}
function factors(t){
 const p=geometry(OTHER,'like'),{x,y,w,h,X,Y:yy}=p
 const a=1854.21
 const focus=E(t,1878.57,1883.16)
 const emph=[0,1,2].map(j=>win(t,[1870.71,1872.93,1874.68][j],[1873.11,1874.93,1876.96][j],.51))
 const alpha=[1,1-focus,1-focus]
 axes(t,p,a,1.11)
 for(let j=0;j<3;j++)guide(t,p,lambda[j],1856.43+j*.3,1857.13+j*.3,hues[j],.64*(1-focus),2.53,.58)
 graphSeries(t,p,1854.72,.56,2.28,{alpha,widths:emph.map(u=>5+u*2.68)})
 at('cp.P',x+w*.51,158,52,t,1854.09,1855.69)
 for(let j=0;j<3;j++){
  const name='cp.like'+j
  const loc=1618,dy=303+62*j
  at(name,loc,dy,35,t,1864.38+j*.81,1865.49+j*.81,alpha[j])
  underline(t,loc,dy+28,242,1868.26,1869.47,points[j],3,emph[j])
 }
 if(t>=1878){
  for(let j=0;j<3;j++){
   const value=density(3,lambda[j]),l=lambda[j],q=win(t,1882.12+j*.92,1884.55+j*.92,.69)
   point(t,p,l,value,1882.39+j*.92,1883.02+j*.92,C,6.82,q)
  }
  letters('log scale',x+w*.52,766,42,L,t,1890.28,1891.64)
  const top=Q.maxima[0]
  point(t,p,top,density(3,top),1892.48,1893.43,C,8.11)
  const z=p.X(top)
  rule(t,z-73,216,z-9,p.Y(density(3,top))-13,1893.3,1894.77,W,3.27,1-E(t,1896.88,1899.72),14)
 }
}
// p.36 is back on the blackboard, with the origin, not log coordinates.
// First an arrow to x=3, then P, both axes and zero, then the low end,
// peak and slow tail in the order he traced each part.
function alone(t){
 const p=geometry(OTHER,'like',{log:false,xmax:18})
 const {x,y,w,h,X,Y:yy}=p
 at('cp.like0',x+w/2,158,53,t,1909.83,1912.48)
 axes(t,p,1907.5,2.61,{xticks:[],yticks:[],write:1914.14,end:1915.35})
 label('0',x-17,y+38,38,W,E(t,1921.54,1922.29))
 if(t<1923.98)return
 const m=Q.maxima[0]
 const head=E(t,1924.02,1924.91)*.66+E(t,1925.96,1928.67)*1.91
 const end=head+(18-2.57)*E(t,1931.95,1934.67)
 const width=X(end)-x
 if(width>.1)M.trace(t,x,width,u=>yy(density(3,u*end)),1924.02,1924.16,C,5.43)
 point(t,p,m,density(3,m),1928.68,1929.8,C,6.28,1-E(t,1930.67,1932.25))
 rule(t,X(2),y-12,X(2),y+13,1942.08,1942.49,Y,3.6)
 at('cp.λ2',X(2)+23,y+81,52,t,1942.57,1944.25)
}
function right(t){
 const u0=E(t,1989.05,1992.45)
 const xmin=.3-.2*E(t,1962.49,1964.57)*(1-u0)
 const rect=interp([206,688,777,487],[233,354,831,259],u0)
 const left=geometry(rect,'like',{xmin})
 const right=geometry([1190,690,561,392],'pred',{max:.14})
 const focus=E(t,1955.31,1959.96)*(1-u0)
 const alpha=[1-.27*focus,1-.27*focus,1]
 axes(t,left,1949.71,1.67,{xticks:xmin<.194?[.1,1,10,100]:[1,10,100],yticks:u0<.53?[.05,.1,.15,.2]:[.1,.2],text:31})
 graphSeries(t,left,1950.53,.74,2.62,{alpha,widths:[4.47,4.47,5.87]})
 Q.legend(t,'like',mix(795,1476,u0),mix(207,126,u0),38+10*u0,1951.67,.63,{dist:70+20*u0,alpha})
 if(t>=1954.39&&t<1976.52)scope(1-E(t,1973.26,1976.34),()=>{
  const x=1158,w=599,y=403,h=133
  Q.strip(t,x,y,w,h,1954.72,1.27,{times:[1955.13,1955.73,1957.01],size:44})
  const mid=x+w*.5
  rule(t,mid,y-29,mid,y+h+25,1956.74,1958.18,L,3.35)
  underline(t,x+w*11/19,y+h+34,57,1959.38,1960.78,points[2])
  rule(t,x+w*11/19,y-108,x+w*11/19,y-77,1967.1,1967.84,points[2],3.2,1,12)
 })
 const u=1-E(t,1970.29,1973.42)
 if(t>=1962.17&&u>.001)scope(u,()=>{
  for(const [j,l] of [.1,.3].entries()){
    if(l<xmin-.00001)continue
    guide(t,left,l,1964.11+j*.64,1964.98+j*.64,Y,.72,2.7,.313)
    point(t,left,l,density(12,l),1964.83+j*.64,1965.44+j*.64,points[2],6.38)
  }
  at('cs.small',472,809,45,t,1963.88,1965.8)
 })
 if(t<1970.22||t>1991.52)return
 scope(1-E(t,1988.16,1990.41),()=>{
 const times=[1973.45,1974.05,1974.52,1975.05]
 const vals=[10,20,30,100]
 at('cs.n',1221,183,54,t,1970.89,1972.64)
 at('cs.list',1503,183,54,t,1973.15,1975.67)
 for(let i=0;i<4;i++){
  const q=vals[i],a=times[i]
  rule(t,left.X(q),left.y,left.X(q),left.Y(density(12,q)),a,a+.57,Y,2.76)
  point(t,left,q,density(12,q),a+.18,a+.81,Y,5.96)
 }
 axes(t,right,1978.61,1.71,{yticks:[.05,.1],xticks:[1,5,10,15,20]})
 for(let i=0;i<4;i++){
  const q=vals[i],a=1980.03+.69*i
  graph(t,right,x=>density(x,q),a,a+1.79,rgb(O,Y,i/3),3.97)
  point(t,right,12,density(12,q),1984.63+.47*i,1985.23+.47*i,points[2],4.83)
 }
 guide(t,right,12,1984.21,1986.24,points[2],1,3.51,.78)
 at('cp.x2',right.X(12),333,47,t,1985.56,1987.33)
 })
}
function draw(t){
 if(t<1780)A.draw(t)
 if(t>=1777.02&&t<1956.81)scope(1-E(t,1948.41,1951.44),()=>direct(t))
 if(t>=1853.24&&t<1907.2)scope(1-E(t,1901.51,1905.97),()=>factors(t))
 if(t>=1907.42&&t<1957)scope(1-E(t,1949.89,1954.77),()=>alone(t))
 if(t>=1949.52&&t<1992.45)right(t)
}
module.exports={init,draw,right}
