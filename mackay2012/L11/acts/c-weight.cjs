const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S

// Two adjacent panels of the physical blackboard, pp. 34–35. Put the sum sign
// down first; the k-prime goes under it before the exponential is written.
async function init(){
 await load({cbeta:[math`\beta`,Y],cinf:[math`\infty`,W],cto:math`\to`,c99:[math`99\%`,O],c83:[math`83\%`,O],
 cgt:[math`0<`,W],clt:math`<1`,cmin:[math`\operatorname*{arg\,min}_{k'}`,W],cml:[math`\mathbf m^{(k')}`,R],
 c1m:[math`m_1`,C],c2m:[math`m_2`,O],cr2:[math`r_2`,O],cfrac:[math`\dfrac{1}{1+e^{-a}}`,G],
 cLo:[math`\in`,W],c01:math`\{0,1\}`,cask:['?',V],ckpri:[math`k'`,Y],cty:[math`\textstyle\sum_{n=1}^N`,W]})
}
function intro(t){
 const travel=E(t,1851.02,1855.46)
 const cut=1-E(t,1857.33,1862.48)
 scope(cut,()=>frame(960,mix(437,168,travel),mix(1,.72,travel),()=>{
  hand('soft',623,438,1.16,t,1841.61,1845.75,C)
  at('bK',839,438,101,t,1845.98,1847.51)
  letters('means',1056,438,102,W,t,1847.35,1849.31)
  letters('I',1301,438,85,Y,t,1849.58,1851.17)
  underline(t,953,523,817,1850.89,1852.12,C,4.3)
 }))
 const move=E(t,1872.67,1878.23)
 const y=mix(409,171,move)
 const x=121
 scope(1-E(t,1883.34,1889.01),()=>{
  at('b1',x+23,y,62,t,1854.12,1855.37)
  letters('Initialise',x+246,y,68,W,t,1855.06,1856.51)
  at('binit',x+577,y,74,t,1856.34,1857.96)
  letters('at random',x+933,y,63,W,t,1857.83,1859.6)
  hand('stiffness',x+1292,y,.81,t,1861.9,1868.2,T)
  at('cbeta',x+1548,y,87,t,1868.34,1870.23)
  underline(t,x+1548,y+72,77,1871.8,1872.72,Y,4,win(t,1871.8,1877.16,.92))
 })
}
function exp(t,x,y,den=false){
 const a=den?1925.44:1914.11
 const lo=den?1929.26:1916.85,hi=den?1934.52:1921.51
 at('cep',x,y,108,t,a,a+.96)
 const p=layout(x+59,y-88,57,[['bmin',a+.74,a+1.52],['cbeta',a+1.12,lo],['bd',lo-.26,lo+.67],['bl',lo+.55,lo+.96,.04],[den?'cml':'bmk',lo+.83,lo+(hi-lo)*.57,.045],['bc',lo+(hi-lo)*.5,lo+(hi-lo)*.65,.025],['bx',lo+(hi-lo)*.61,hi-.12,.095],['br',hi-.3,hi,.04]],.07,0)
 paint(t,p)
 const q=win(t,1936.77,1941.67,1.3)
 if(den){
   const f=win(t,1937.17,1941.53,1.14)
   underline(t,p[4].x,p[4].y+43,p[4].w,1937.24,1938.32,Y,4,f)
 }
 const pulse=win(t,1944.49,1949.59,1)
 underline(t,(x+p[2].r)/2,y+61,p[2].r-x+45,1944.65,1946.84,V,4.4,pulse)
 const beta=win(t,1964.09,1973.31,1.02)+win(t,2036.64,2047.42,1.63)
 under(t,p[1],1964.37,1965.38,Y,.78,beta)
}
function update(t){
 const y=450
 at('b3',263,y,77,t,2003.49,2004.03)
 letters('Update',492,y,90,W,t,2003.62,2004.91)
 underline(t,491,y+79,274,2006.18,2008.64,G,5)
 at('bmk',810,y,101,t,2004.19,2005.42)
 at('beq',1009,y,80,t,2004.69,2005.38)
 rule(t,1092,y,1706,y,2004.71,2005.62,W,4)
 for(let j=0;j<2;j++){
  const r=j?1:-1
  const x=1220+86*j,u=y+r*162
  at('bsum',x,u,81,t,2004.79,2005.47)
  at('bn1',x,u+105,45,t,2004.85,2005.74)
  at('bN',x,u-103,45,t,2004.86,2005.61)
  at('bresp',x+169,u,85,t,2004.94,2005.97)
  if(!j)at('bx',x+360,u,83,t,2005.09,2006.31)
  underline(t,x+169,u+74,143,2014.91,2016.19,G,4.3,win(t,2014.85,2023.03,1.31)+win(t,2026.45,2030.11,.95))
  if(!j)underline(t,x+360,u+74,135,2012.39,2013.76,C,4,win(t,2012.38,2019.76,1.34))
 }
 underline(t,810,y+87,165,2023.83,2025.31,R,4.5,win(t,2023.74,2029.23,1.3))
}
function formula(t){
 const y=mix(423,299,E(t,1884.23,1890.4))
 const u=1-E(t,1908.2,1913.61)
 scope(u,()=>{
  const p=layout(1090,679,62,[['ckn',1877.26,1877.82],['beq',1877.71,1878.18],['cmin',1878.03,1879.61],['bd',1879.12,1879.72],['bl',1879.61,1879.96,.03],['bprim',1879.84,1880.61,.02],['bc',1880.47,1880.79,.01],['bx',1880.76,1881.63,.03],['br',1881.25,1881.75,.02]],.21)
  paint(t,p)
  const yes=win(t,1903.25,1912.28,1.28)
  underline(t,p[2].x,766,p[2].w,1903.46,1906.05,Y,4,yes)
  under(t,p[3],1907.43,1909.12,V,.76,yes)
 })
 const a=E(t,1907.2,1913.45)
 const p=E(t,1913.9,1918.61)
 const rise=E(t,1936.07,1939.46)
 const lineY=mix(311,446,a)-81*rise
 const x=mix(1184,655,a)
 at('bresp',x,lineY,93,t,1890.35,1893.48)
 at('beq',x+157,lineY,83,t,1893.45,1894.21)
 if(t<1906)return
 // Let the words join the existing formula margin, where ‘softmin’ is later added.
 const y1=lineY-94
 exp(t,1125,y1,false)
 rule(t,924,lineY,1714,lineY,1921.79,1922.96,W,4.6)
 at('bsum',1043,lineY+143,91,t,1922.88,1924.54)
 at('ckpri',1043,lineY+238,45,t,1924.44,1925.59)
 exp(t,1193,lineY+174,true)
 const enter=win(t,1936.86,1941.25,1.03)
 underline(t,1043,lineY+278,76,1936.95,1938.37,Y,4,enter)
 const resp=win(t,1951.19,1959.93,.86)+win(t,1974.75,1979.04,.9)
 underline(t,x,lineY+86,130,1951.08,1952.5,G,5,resp)
}
function lower(t){
 const h=win(t,1948.68,1962.31,1.02)
 scope(h,()=>{
   row(t,638,714,67,[['cgt',1953.61,1954.43],['bresp',1952.09,1953.48],['clt',1954.35,1955.65]],.16)
   at('c99',1099,714,64,t,1956.11,1957.19)
   at('c83',1316,714,64,t,1957.3,1958.26)
 })
 const hard=win(t,1960.57,1976.18,1.35)
 scope(hard,()=>{
  const m=E(t,1972.63,1974.68)
  row(t,568,712,70,[['cbeta',1964.54,1965.58],['cto',1965.44,1966.58],['cinf',1966.37,1967.92]],.18)
  rule(t,806,712,1006,712,1967.82,1969.23,W,4.1,1,19)
  row(t,1302,712,72,[['bresp',1961.34,1962.45],['cLo',1962.24,1963.09],['c01',1962.86,1964.43]],.13)
 })
 const same=win(t,1981.29,2003.24,1.56)
 scope(same,()=>{
   hand('softmin',615,710,.98,t,1985.64,1990.6,Y)
   rule(t,836,713,1034,713,1991.23,1993.19,W,4.1,1,18)
   row(t,935,655,42,[['bK',1992.17,1992.8],['beq',1992.61,1993.47],['bn2',1993.36,1994.15]],.14)
   at('cfrac',1307,713,67,t,1993.21,1997.56)
 })
}
function board(t){
 const erase=E(t,1902.3,1907.42)
 // Move the changed assignment to the left edge as the wide fraction is built.
 const zoom=1-.23*erase
 const xo=mix(592,364,erase)
 // ‘Assign softly’ vacates its line before r moves to the left.
 if(t<1907.42){
   scope(1-erase,()=>frame(xo,299,zoom,()=>{
     const y=mix(423,299,E(t,1884.23,1890.4))
     at('b2',304,y,70,t,1873.63,1874.54)
     letters('Assign',508,y,77,W,t,1874.51,1876.48)
     underline(t,514,y+61,226,1875.94,1876.96,C,4.5)
     hand('softly',791,y,.94,t,1895.09,1899.48,G)
   },592,299))
 }
 local(-146*E(t,1907.21,1913.51),0,1,()=>formula(t));local(0,30,1,()=>lower(t))
}
function draw(t){
 if(t<1890)intro(t)
 const p=E(t,1999.98,2005.84)

 const u=E(t,2048.59,2055.89)
 const d=E(t,2054.39,2059.97)
 const z=mix(1,.58,p)
 const x=mix(960,518,p),y=mix(437,429,p)
 if(t>1873){
  scope((1-u)*(1-.18*win(t,2005.37,2032.22,1.51)),()=>frame(x,y,z,()=>board(t)))
 }
 if(t>2003.3)scope(1-u,()=>frame(1391,433,.603,()=>update(t)))
 const v=E(t,2036.04,2041.04)
 if(v){
  const newX=mix(960,1441,d),newY=mix(728,425,d)
  row(t,newX,newY,84,[['cbeta',2038.42,2039.94],['beq',2040,2041.53],['cask',2042.89,2045.89]],.26)
 }
}
module.exports={init,draw,update,formula}
