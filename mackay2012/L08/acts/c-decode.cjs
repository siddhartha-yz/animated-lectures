const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
// A slip is held up and turned over on the same horizontal axis as in L04.
// The letters written on the reverse use a fractional clock independent of its tilt.
const {bag,ticket,count,ribbons}=require('./c-tickets.cjs')
const {bracket,braces}=require('./b-matrix.cjs')
async function init(){
 await load({cwName:[math`NH_2(f)`,V],cwFlip:[math`P(\text{flip})`,W],cwOK:[math`99.999\ldots\%`,Y],
 cwTilde:[math`\tilde{\mathbf n}`,O],cw1:['t_1',T],cw2:['t_2',T],cw3:['t_3',T],cwK:['t_K',T],
 cwKp:[math`t_{K+1}`,Y],cwN:['t_N',Y],cwDots:math`\ldots`,cwDs:[math`\ldots`,V]})
}
function syndrome(t,a=0,actual='Hn'){
 const times=[a,a+1.47,a+1.67,a+2.48]
 return row(t,0,0,83,['Hz','heq','Hmat',actual].map((k,i)=>[k,times[i],times[i]+(i===0?1.44:i===1?.51:.79)]),.14)
}
function cardBack(t){
 // Start with the name face. Erase with the measured width of the chalk.
 c.save()
 const rem=1-smooth(t,2042.11,2044.4)
 if(rem>.001){
  c.beginPath();c.rect(-182,-64,364*rem,128);c.clip()
  letters('name',0,0,93,V,t,2040.37,2041.66)
 }
 c.restore()
 if(t<2060)dot('Hz',0,0,97,t,2049.32,2050.43)
 if(t>=2060){
  const p=E(t,2060.32,2062.56),r=layout(0,0,83,'Hz heq Hmat Hn',.14)
  paint(t,[slide({k:'Hz',x:0,y:0,s:97,a:-1,b:0,u:1},r[0],p),{...r[1],a:2061.92,b:2062.73},{...r[2],a:2062.68,b:2063.43},{...r[3],a:2063.4,b:2064.01}])
 }
}
function intro(t){
 const a=E(t,2018.09,2023.9)
 const x=1351-395*(1-a)
 const y=317+111*(1-a)
 const turn=E(t,2038.11,2040.92)
 const out=1-E(t,2112.8,2115.25)
 scope(out,()=>{
  scope(1-E(t,2110.45,2113.03),()=>bag(t,461,451,.905,{a:2019.85,b:2025.64,pile:2024.77,step:.31,flip:i=>E(t,2091.2+i*.38,2092.63+i*.38),back:()=>row(t,0,0,96,'Hmat Hn',.1)}))
  const swap=E(t,2032.65,2036.1)
  const forNoise=win(t,2050.3,2055.84,2.2)
  const right=E(t,2107.23,2111.7)
  const off=E(t,2069.82,2072.84)
  const held=E(t,2091.12,2093.46)
  const show=turn-off+held
  const s=mix(1.49,1,a)
  const l=E(t,2049.47,2053.44),r=E(t,2057.38,2061)
  const frontY=y-148*(l-r)
  if(t>2009.43)ticket(t,x,frontY,s,0,show,0,{at:2013.05,draw:smooth(t,2009.44,2012.74),back:()=>cardBack(t)})
  if(l>r)scope(l-r,()=>ticket(t,x,485,1,0,0,0,{light:forNoise,outline:G}))
  scope(1-turn,()=>{
    ribbons(t,x,y-154*s,801*s,'hNo',2013.78,2016.69,V)
    scope(1-swap,()=>count(Math.min(t,2031.24),1345,626,.936,2025.86))
  })
  const v=win(t,2039.89,2050.16,1.34)
  scope(v,()=>{
   rule(t,1170,445,1532,445,2040.08,2042.12,V,3.7)
   for(let i of [-1,1])rule(t,1351+i*181,428,1351+i*181,462,2041.56,2042.11,V,3.7)
   dot('cwName',1351,526,72,t,2041.06,2043.63)
  })
  scope(win(t,2050.62,2058.24,1.42),()=>{
    dot('Hn',1350,633,89,t,2051.05,2052.63)
    rule(t,1348,586,1348,558,2051.85,2052.93,Y,4,1,12)
  })
  scope(win(t,2057.28,2062.03,1.02),()=>{
    dot('Hmat',1350,717,89,t,2056.51,2058.67)
    rule(t,1266,694,1164,581,2058.55,2059.53,G,4,1,14)
  })
  scope(1-off,()=>{
    ribbons(t,x,y+175,378,'hMo',2065.71,2067.93,Y)
    letters('bits',1350,597,54,W,t,2067.84,2068.76)
  })
  scope(1-held,()=>{
    dot('Hn',x,147,89,t,2072.74,2074.97)
    row(t,x,529,76,[['cwFlip',2076.23,2078.53],['heq',2077.57,2078.43],['tkF',2075.86,2076.81]],.15)
    letters('winning ticket',x,732,71,Y,t,2086.29,2090.97)
    underline(t,x,803,431,2090.97,2092.01,T,4)
  })
  scope(held,()=>{
   const top=win(t,2093.38,2098.54,.93)
   letters('syndrome',1352,143,69,V,t,2094.39,2096.24,top)
   row(t,1351,576,74,[['hmod',2104,2105.33]])
   underline(t,1425,389,113,2102.68,2104.23,G,4)
  })
 })
}
function encode(t){
 const down=E(t,2163.11,2166.93),up=E(t,2123.41,2127.14)
 const x=825,y=308-113*up
 scope(1-E(t,2176.96,2181.67),()=>{
  scope(1-down,()=>{
   const top=94
   dot('Hmat',186,y+74,103,t,2113.01,2114.34)
   bracket(t,293,y-52,y+198,1,2113.63,2114.95,W,4.8,32)
   bracket(t,1646,y-52,y+198,-1,2114.71,2116.04,W,4.8,32)
   ribbons(t,970,y-115,1353,'hNo',2114.32,2117.3,V)
   dot('hMo',1725,y+74,68,t,2116.2,2117.41)
   rule(t,1725,y+12,1725,y-52,2117.1,2117.71,Y,3.5,1,14)
   rule(t,1725,y+132,1725,y+198,2117.53,2118.31,Y,3.5,1,14)
   braces(t,659,y+216,730,44,2118.45,2120.4,T)
   dot('hKo',658,y+318,76,t,2120.42,2121.58)
   scope(1-E(t,2125.19,2128.81),()=>letters('user',648,y+420,61,T,t,2119.72,2121.26))
   braces(t,1335,y+216,614,44,2125.79,2126.95,Y)
   letters('set',1240,514,59,W,t,2126.84,2127.85)
   dot('hMo',1340,514,67,t,2127.63,2128.45)
   letters('bits',1445,514,58,W,t,2128.14,2129.65)
   const pts=[[355,'cw1',2131.91,2132.98],[494,'cw2',2132.9,2133.96],[626,'cw3',2133.91,2134.96],[778,'cwDots',2135.02,2135.85],[945,'cwK',2135.9,2136.96],[1138,'cwKp',2145.39,2147.66],[1341,'cwDots',2147.6,2148.54],[1548,'cwN',2149.12,2150.06]]
   for(const [x,k,a,b] of pts)at(k,x,669,79,t,a,b)
   rule(t,310,752,990,752,2141.79,2144.36,T,4,1-E(t,2147.2,2149.51))
   rule(t,1072,752,1610,752,2150.3,2154.31,Y,4,1-E(t,2158.82,2162.16))
  })
  const v=E(t,2164.57,2168.53)
  const x1=mix(963,444,v),y1=mix(269,181,v)
  const last=row(t,x1,y1,95,[['Hmat',2158.2,2159.69],['Ht',2159.57,2160.41],['heq',2160.29,2160.84],['zeroB',2160.81,2161.58]],.11)
  under(t,last[3],2161.65,2162.35,G,.57,1-E(t,2166.99,2170.19))
  row(t,1320,180,90,[['Hr',2167.62,2169.13],['heq',2169.45,2169.98],['Ht',2170.01,2170.7],['hplus',2170.69,2171.21],['Hn',2171.22,2172.02]],.13)
  rule(t,723,181,977,181,2165.39,2167.42,C,4,1,21)
  if(t>2167.54&&t<2173.3)scope(win(t,2167.54,2173.28,1.15),()=>{
   row(t,488,509,89,['Hz','heq','Hmat','Hr'],.12)
   row(t,1336,509,89,['Hz','heq','Hmat','Hnh'],.12)
   dot('hQ',1331,679,76)
  })
 })
 const slide=E(t,2177.89,2181.89)
 const sx=mix(960,1351,slide),sy=mix(471,131,slide)
 row(t,sx,sy,90-13*slide,[['Hz',2172.56,2173.49],['heq',2173.12,2173.62],['Hmat',2173.64,2174.48],['Hr',2174.42,2174.93],['heq',2175.37,2176.26],['Hmat',2176.83,2177.45],['Hn',2177.49,2178.12]],.106)
}
module.exports={init,intro,encode,syndrome}
