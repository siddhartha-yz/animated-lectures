'use strict'
// pp.37–45. Use the board's two notations (superscript (n) on an
// example, short subscript n inside the loss), and its order of writing.
const {c,E,mix,scope,win,local,math,load,at,dot,row,layout,paint,slide,rule,under,underline,letters,arrowPath,ink,stroke,curve,line,disk,arrow,enter,G,Y,O,C,L,B,R,W}=require('./ink.cjs')
const demo=require('./b-demo.cjs')
const sea='#67EDC0'
async function init(){
 await load({
 'cl.lset':math`\big\{`,'cl.rset':math`\big\}`,
 'cl.x':[math`\underline{x}`,C],'cl.t':['t',L],'cl.say':['y',Y],
 'cl.mark':math`(n)`,'cl.N':'N','cl.from':'n=1','cl.n':'n',
 'cl.sem':';','cl.comma':',','cl.w':[math`\underline{w}`,O],
 'cl.G':['G',sea],'cl.eq':'=','cl.min':'-','cl.plus':'+','cl.sum':math`\sum`,
 'cl.L':'(','cl.R':')','cl.lo':'[','cl.hi':']',
 'cl.xt':[math`\underline{x}^{(n)}`,C],'cl.yn':[math`y_n`,Y],'cl.tn':[math`t_n`,L],
 'cl.log':math`\log`,'cl.def':math`\equiv`,'cl.1':'1','cl.0':'0',
 'cl.t1':['t_n=1',Y],'cl.t0':['t_n=0',C],
 'cl.set':[math`\{t^{(n)}\}_{n=1}^{N}`,L],
 'cl.ty':[math`t^{(n)}`,L]
 })
}
function heading(t,x,y,s=88){
 letters('“Learning”',x,y,s,sea,t,1736.98,1740.77)
}
function pair(t,x=1100,y=365,s=87,alpha=1){
 const k=E(t,1759.31,1762.83)
 const q=row(t,x,y,s,[
   ['cl.lset',1743.76,1744.63],['cl.x',1744.91,1745.88,.242],
   ['cl.mark',1760.6,1761.86,-.289-.086*(1-k),0],['cl.comma',1745.96,1746.48,.104],
   ['cl.t',1746.71,1747.54,.38],['cl.mark',1761.91,1763.08,-.289-.086*(1-k),0],
   ['cl.rset',1747.49,1748.24,.018],['cl.N',1764.09,1764.95,.3,0]
 ],.16)
 const end=q[6].r+34
 for(let i of [1,4]){
   const v=q[i]
   const a=i===1?1760.52:1761.78
   const f=win(t,1965.76+(i===1?0:4.85),1976,.94)
   at('cl.mark',v.r+s*.45,y-s*.577,s*.545,t,a,a+1.24,alpha)
   const X=v.x+(i===1?22:15)
   rule(t,X,y-123,X,y-78,i===1?1748.87:1751.44,i===1?1749.49:1752.02,i===1?C:L,4.02,alpha,13)
   letters(i===1?'input':'target',X,y-176,58,i===1?C:L,t,i===1?1749.45:1751.91,i===1?1751.14:1754.22,alpha)
   underline(t,X,y-138,112,a,a+.82,i===1?C:L,3.93,f)
 }
 at('cl.N',end,y-60,54,t,1764.02,1765.03)
 at('cl.from',end+29,y+55,53,t,1765.37,1767.46)
 letters('Data',x-412,y,76,C,t,1741.28,1743.55)
}
function initial(t){
 if(t<1741){
   const q=E(t,1732.96,1740.68)
   local(960+410*q,461,1-.39*q,()=>{
    c.translate(-960,-461)
    scope(1-E(t,1737.81,1740.83),()=>demo.draw(t))
   })
 }
 heading(t,495,120)
 arrowPath(t,[[308,201],[145,329],[136,579],[296,631]],1770.15,1773.31,sea,4.45,17)
 letters('adjusting',478,631,65,W,t,1773.37,1776.39)
 letters('parameters',833,631,65,O,t,1776.47,1779.41)
 letters('(weights)',830,732,61,O,t,1779.89,1782.85)
 letters('s.t.',1117,631,62,W,t,1783.06,1784.74)
}
const args=[
 ['cl.say',1785.68,1786.99],['cl.L',1787.18,1787.91,.052],['cl.xt',1788.04,1789.89,.083],
 ['cl.sem',1789.95,1790.44,.059],['cl.w',1790.6,1791.42,.113],['cl.R',1791.4,1791.92,.045]
]
function goal(t){
 const u=E(t,1789.36,1793.86)
 const v=E(t,1815.12,1821.51)
 const x=mix(1447,574,u),y=mix(631,710,u)-121*v
 row(t,x,y,79,args)
 if(u<.001)return
 // Hold the adjective while he writes 'to' and 't'.
 scope(E(t,1791.26,1792.38),()=>{
  const X=x+361
  letters('is',X-121,y,62,W,t,1792.15,1792.91)
  letters('“close”',X+27,y,65,G,t,1793.17,1794.98)
  letters('to',1133,y,61,W,t,1795.07,1795.77)
  at('cl.ty',1253,y,75,t,1795.89,1799.08)
  letters('for all',1453,y,60,W,t,1802.87,1805.42)
  at('cl.n',1574,y,73,t,1805.44,1806.43)
 })
}
function data(t){
 scope(1-E(t,1788.36,1790.3),()=>initial(t))
 const pan=E(t,1789.14,1794.6)
 scope(1-E(t,1813.8,1818.24),()=>pair(t,1131-91*pan,412-68*pan))
 if(t>1785.16){
  scope(1-E(t,1824.81,1831.64),()=>goal(t))
 }
}
const ts=[
 ['cl.G',1816.83,1817.59],['cl.L',1817.61,1818.02,.014],['cl.w',1818.02,1818.62,.06],['cl.R',1818.62,1819.16,.013],
 ['cl.eq',1823.14,1824.31,.23],['cl.min',1825.9,1826.42,.239],['cl.sum',1826.47,1827.47,.091],
 ['cl.lo',1832.8,1833.54,.269],['cl.tn',1833.71,1835.36,.09],
 ['cl.log',1835.55,1837.96,.164],['cl.yn',1838.06,1839.56,.124],
 ['cl.L',1840.55,1840.96,.046],['cl.xt',1841.01,1842.74,.018],
 ['cl.sem',1842.82,1843.24,.046],['cl.w',1843.39,1844.39,.138],['cl.R',1844.62,1845.31,.031],
 ['cl.plus',1846.54,1847.58,.202],['cl.L',1849.73,1850.22,.192],
 ['cl.1',1848.1,1848.57,.033],['cl.min',1848.59,1849.28,.086],['cl.tn',1849.27,1850.29,.096],
 ['cl.R',1850.31,1851.22,.022],['cl.log',1851.33,1852.72,.16],['cl.L',1852.82,1853.36,.111],
 ['cl.1',1853.39,1853.83,.023],['cl.min',1853.92,1854.46,.082],['cl.yn',1854.56,1856.17,.083],
 ['cl.R',1856.22,1856.97,.023],['cl.hi',1856.78,1857.45,.081]
]
function g(t,x=960,y=131,s=68,details=true){
 const r=row(t,x,y,s,ts)
 const top=r[6]
 at('cl.1',top.x,y+s*1.09,s*.587,t,1827.63,1828.34)
 at('cl.N',top.x,y-s*1.058,s*.574,t,1828.59,1829.66)
 if(!details)return r
 const v=E(t,1900.24,1904.63)
 const X=r[26].x
 const xx=1437+18*v-233*E(t,1954.2,1959.2)
 const ref=row(t,xx,y+183,69,[
  ['cl.yn',1859.87,1860.94],['cl.def',1861.1,1862.22,.174],
  ['cl.say',1862.65,1863.13,.173],['cl.L',1863.03,1863.37,.064],['cl.xt',1863.41,1864.31,.015],
  ['cl.sem',1864.48,1864.94,.065],['cl.w',1865,1865.88,.15],['cl.R',1865.91,1866.68,.014]
 ])
 arrowPath(t,[[ref[0].x+14,y+139],[ref[0].x+73,y+85],[X-31,y+143],[X+1,y+68]],1858.83,1859.97,Y,3.8,14.9)
 under(t,r[26],1868.94,1870.07,Y,.734)
 const left=r[10].l-2,right=r[15].r+2
 underline(t,(left+right)/2,y+s*.738,right-left,1871.08,1872.65,O,4.9)
 return r
}
function loss(t){
 const z=.264*E(t,1822.73,1832.38)+.736*E(t,1830.21,1855.46)
 const y=288+108*E(t,1825.98,1837.67)-259*E(t,1843.66,1859.62)
 const x=960+(1-z)*645
 local(x,y,1.027-.027*z,()=>{
   c.translate(-960,-131)
   g(t)
 })
}
function plot(t){
 // Horizontal coordinate is y_n, not the activation. The derivative
 // diverges at the open endpoints. Draw both curves up to equal heights.
 const x=267,y=752,w=387,h=417
 const yy=u=>y-h*(-Math.log(u))/2.76
 const first=E(t,1880.31,1882.85)
 const second=E(t,1883.49,1885.5)
 rule(t,x-55,y,x+w+139,y,1876.57,1878.24,W,3.72,1,15)
 rule(t,x,y+52,x,y-h-27,1875.08,1876.96,W,3.72)
 at('cl.yn',x+w+106,y+57,62,t,1878.28,1879.74)
 const trace=(right,p,col)=>{
  if(p<=0)return
  c.beginPath()
  for(let i=0;i<=120;i++){
   const u=p*i/120
   const a=Math.exp(-2.76*(right?u:1-u))
   const q=x+w*(right?1-a:a)
   if(i===0)c.moveTo(q,yy(a))
   else c.lineTo(q,yy(a))
  }
  stroke(col,6.1)
 }
 trace(false,first,Y);trace(true,second,C)
 at('cl.t0',723,358,56,t,1886.68,1888.87)
 at('cl.t1',424,333,56,t,1889.14,1891.35)
 rule(t,x+w,y-9,x+w,y+11,1892.2,1893.41,W,4.2)
 const pick=win(t,1891.97,1896.51,1.2)
 if(pick>0){
  disk(x+w,y,8.82,Y,pick)
  disk(x,y,8.82,C,pick)
 }
 const away=win(t,1896.85,1903.12,.872)
 if(away>0){
  const d=E(t,1896.94,1901.52)
  const a=Math.exp(-2.56*d)
  for(const [u,col] of [[a,Y],[1-a,C]]){
   const X=x+w*u
   line(X,y,X,yy(a),col,3.012,away)
   disk(X,yy(a),8.66,col,away)
  }
 }
}
function explanation(t){
 const x=1337,y=449
 // He returns to add 'content' to 'information' before constructing
 // the second line and connecting both to the same G.
 const m=E(t,1923.58,1926.92)
 const n=E(t,1956.85,1964.34)
 const Y1=y+66*m
 at('cl.G',877,Y1+54*m,77,t,1904.18,1905.15)
 letters('is',940,Y1+54*m,58,W,t,1905.35,1905.93)
 const shift=171*E(t,1922.94,1925.83)
 letters('the',1056,Y1,50,W,t,1906.06,1907.06)
 letters('information',1232,Y1,50,Y,t,1907.08,1910.44)
 letters('of',1390+shift,Y1,50,W,t,1910.61,1911.24)
 letters('the',1463+shift,Y1,50,W,t,1911.35,1912.19)
 letters('data',1568+shift,Y1,50,L,t,1912.3,1914.15)
 letters('content',1448,Y1,50,Y,t,1925.22,1927.83)
 if(m>0)ink('M1024 486 Q994 486 994 523 Q994 563 974 568 Q994 573 994 600 Q994 645 1024 645',W,3.29,E(t,1940.06,1941.54))
 letters('the',1056,635,50,W,t,1929.07,1929.95)
 letters('description length',1296,635,50,C,t,1930.1,1935.54)
 letters('of the',1569,635,50,W,t,1935.6,1937.31)
 letters('data',1698,635,50,L,t,1937.4,1939.57)
 letters('assuming',964,759,45,W,t,1941.8,1944.28)
 at('cl.say',1096,759,63,t,1944.61,1945.78)
 letters('is the correct',1265,759,45,W,t,1946.44,1949.63)
 letters('probability for',1557,759,45,W,t,1949.81,1954.42)
 at('cl.t',1727,759,60,t,1954.62,1955.69)
 if(n>0){
   c.beginPath();c.ellipse(1704,515,114,43,-.05,-.53,-.53+2*Math.PI*E(t,1956.82,1959.07));stroke(L,3.88)
   arrowPath(t,[[1788,485],[1814,467],[1812,419],[1776,393]],1959.54,1961.17,L,3.61,13)
   at('cl.set',1660,364,58,t,1961.21,1964.87)
 }
}
function board(t){
 const out=1-E(t,1963.95,1968.3)
 if(out>.001)scope(out,()=>plot(t))
 if(t>=1964.57)scope(E(t,1964.57,1968.71),()=>local(422,519,.754,()=>{
  c.translate(-1000,-400)
  pair(t,1082,446)
 }))
 if(t>=1903.85)explanation(t)
}
function draw(t){
 if(t<1831.64)data(t)
 if(t>1816.78)loss(t)
 if(t>1874.91)board(t)
}
module.exports={init,draw,g,plot,goal,data,pair,heading,explanation}
