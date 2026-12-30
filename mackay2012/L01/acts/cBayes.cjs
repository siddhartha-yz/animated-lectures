// The two versions of the product rule, and summing out the two alternatives for s.
// Colours follow the factor through the board re-arrangement rather than its position.
const {c,W,C,G,Y,V,T,B,K,mix,E,win,scope,label,load,mark,at,slant,layout,row,paint,along,ink,line,brace}=require('./cInk.cjs')
const pixel=require('./cPixel.cjs')
async function init(){
 await pixel.init()
 const bits={}
 for(const k of [0,1]){
   for(const [q,col] of [['w',W],['c',C],['g',G],['y',Y]])bits[q+k]=[String(k),col]
   bits['j'+k]=['P(s='+k+',\\boldsymbol r)',W]
   bits['l'+k]=['P(\\boldsymbol r\\mid s='+k+')',Y]
   bits['p'+k]=['P(s='+k+')',V]
 }
 await load({...bits,w2:"2",dec:['\\hat{s}',G],rx:['\\boldsymbol r',C],
   eq:'=',plus:'+',mv:'\\text{Majority vote decoder}',decoding:'\\text{Decoding}',
   inference:['\\text{Inference}',G],inverse:['\\text{Inverse}',C],prb:'\\text{probability}',
   prod:'\\text{Product rule}', sum:'\\text{Sum rule}',
   joint:'P(s,\\boldsymbol r)',prior:['P(s)',V],like:['P(\\boldsymbol r\\mid s)',Y],
   marg:['P(\\boldsymbol r)',C],post:['P(s\\mid\\boldsymbol r)',G],
   sumsign:'\\sum_s',posterior:['\\text{Posterior}',G],ofs:'\\text{of }s',
   lname:['\\text{Likelihood}',Y],pname:['\\text{Prior}',V]
 })
}
const word=j=>[4,2,1].map(x=>+(!!(j&x))),major=j=>+(word(j).reduce((a,b)=>a+b,0)>=2)
function tableHeader(t,x,y,u=1,a=-3){
 mark('rx',x-118*u,y,92*u,t,a,a+1.01)
 along(x-19*u,y,x+88*u,y,E(t,a+1.11,a+1.81),W,4*u,1,14*u)
 mark('dec',x+156*u,y-12*u,91*u,t,a+1.83,a+2.83)
}
function bitRow(t,j,x,y,u=1,a=-3,hi=0){
 const m=major(j)
 for(let [i,n] of word(j).entries()){
   const xx=x-(190-72*i)*u
   mark('w'+n,xx,y,83*u,t,a+.23*i,a+.23*i+.4)
   if(hi&&n===m)mark('y'+n,xx,y,83*u,t,a+.23*i,a+.23*i+.4,hi)
 }
 along(x+12*u,y,x+81*u,y,E(t,a+.79,a+1.16),W,3.4*u,1,12*u)
 mark('g'+m,x+156*u,y,84*u,t,a+1.15,a+1.63)
}
function intro(t){
 scope(1-E(t,1901.19,1904.42),()=>{
    // The board has the outer rows 000/001 and 110/111 with ellipses.
    // Expand exactly that mapping, then restore the full table at 39:04.
    const x=475
    scope(1-E(t,1892.92,1895.49),()=>{
      if(t<1852.35)pixel.draw(t)
      else tableHeader(t,x,95,.97)
      for(let j=0;j<8;j++){
        if(j===3&&t<1852.35)continue
        const a=j===3?-4:1852.13+Math.abs(j-3)*.40
        bitRow(t,j,x,195+j*86,.97,a,win(t,1856.91,1861.37,.7))
      }
    })
    scope(1-E(t,1860.91,1863.2),()=>{
      mark('mv',1265,446,78,t,1853.77,1856.83)
      slant(1265,528,726,t,1856.91,1859.18,G,1-E(t,1859.69,1860.63))
    })
    mark('decoding',1265,258,82,t,1862.50,1863.72)
    mark('eq',1265,365,78,t,1863.68,1864.59)
    mark('inference',1265,468,94,t,1864.96,1869.03)
    slant(1265,538,456,t,1869.02,1869.77,G)
    row(t,1265,681,78,[['inverse',1876.92,1879.65],['prb',1879.61,1883.12]],.25)
    const back=win(t,1870.67,1874.78,.64)
    slant(x+151,153,85,t,1871,1872.19,G,back)
 })
}
function underline(t,item,a,b,col,dy=.72){
  if(t<a||t>b)return
  slant(item.x,item.y+item.size*dy,item.w+4,t,a,a+Math.min(.9,(b-a)*.43),col,1-E(t,b-.55,b))
}
function rules(t){
 const compact=E(t,1979.53,1985.01),depart=E(t,2020.11,2023.20)
 const shift=E(t,1924.34,1927.15)
 const xeq=mix(925,902,compact),s=mix(99,72,compact)
 const y=mix(302-133*shift,103,compact),row2=y+mix(164,113,compact)
 scope(1-depart,()=>{
  mark('w1',115,y,56,t,1895.7,1896.18)
  mark('prod',343,y,57,t,1897.27,1901.47)
  const a=row(t,xeq-.72*s,y,s,[['joint',1902.48,1905.81]],0,1)
  at('eq',xeq,y,s,t,1909.63,1910.65)
  at('eq',xeq,row2,s,t,1918.21,1918.89)
  const p=row(t,xeq+.72*s,y,s,[['prior',1910.68,1912.81],['like',1912.87,1917.55]],.15,0)
  const q=row(t,xeq+.72*s,row2,s,[['marg',1919.02,1920.56],['post',1920.81,1923.55]],.15,0)
  const h=win(t,1905.71,1910.51,.36)
  slant(a[0].x-26,y+69,54,t,1906.01,1906.81,C,h*(1-E(t,1906.85,1907.45)))
  slant(a[0].x+64,y+69,61,t,1907.35,1908.13,C,h)
  underline(t,a[0],1928.98,1935.76,W)
  underline(t,p[0],1931.13,1935.76,V)
  underline(t,p[1],1933.61,1935.76,Y)
  underline(t,p[0],2010.35,2014.99,V)
  underline(t,p[1],2010.53,2014.99,Y)
  underline(t,q[1],2011.16,2017.90,G)
  underline(t,q[0],2017.27,2020.73,C)
  const sy=mix(529,331,compact),ny=mix(746,509,compact)
  mark('w2',115,sy,56,t,1926.95,1927.73)
  mark('sum',302,sy,57,t,1938.20,1941.55)
  const lhs=row(t,xeq-.72*s,sy,s,[['marg',1942.8,1944.74]],0,1)
  at('eq',xeq,sy,s,t,1944.74,1945.3)
  const vals=row(t,xeq+.72*s,sy,s*.94,[['sumsign',1945.33,1947.19],['joint',1947.23,1949.91]],.19,0)
  underline(t,vals[0],1950.13,1953.05,Y,1.55)
  underline(t,vals[1],1952.03,1954.94,W)
  underline(t,lhs[0],1954.40,1956.35,C)
  const tail=layout(xeq+.72*s,ny,s*.8,[['j0',1962.15,1966.53],['plus',1966.87,1967.94],['j1',1968.01,1972.72]],.21,0)
  at('eq',xeq,ny,.86*s,t,1960.86,1962.13)
  paint(t,tail)
 })
}
function posterior(t){
 const advance=E(t,2022.23,2025.15),room=E(t,2075.6,2078.65)
 const y=mix(658,292,advance)+54*room,x=mix(625,481,advance)-82*room
 const s=mix(89,105,advance)-19*room
 mark('post',x,y,s,t,1988.85,1993.73)
 const m=1-E(t,2074.77,2078.04)
 scope(m,()=>{
   row(t,x,y+114,51,[['posterior',1995.81,1999.6],['prb',1999.64,2003.11],['ofs',2003.14,2005.91]],.25)
 })
 mark('eq',x+2.56*s,y,s,t,2007.17,2007.95)
 const fx=x+6.27*s+.45*s*room,fx0=fx-3.02*s,fx1=fx+3.02*s
 const factors=row(t,fx,y-.75*s,s,[['like',2025.33,2028.55],['prior',2028.68,2030.46]],.19)
 along(fx0,y,fx1,y,E(t,2030.54,2030.99),W,5)
 at('marg',fx,y+.78*s,s,t,2031,2033.38)
 scope(1-E(t,2074.92,2076.15),()=>{
   // The professor explicitly thinks better of leaving this as a reference.
   ink('M 852 568 Q 865 456 987 418 L 957 410 M 987 418 L 968 445',C,4.1,E(t,2033.81,2035.83))
   mark('sum',824,614,54,t,2035.77,2039.31)
   const g=row(t,960,763,64,[['marg',2048.6,2050.29],['eq',2050.42,2051.34],['l0',2051.85,2056.69],['p0',2056.91,2059.54],['plus',2059.57,2060.92],['l1',2061.02,2065.07],['p1',2065.16,2068.73]],.14)
 })
 for(let j=0;j<2;j++){
   const f=factors[j],a=j?2112.75:2105.56
   const p=E(t,a,a+1.27)
   scope(p,()=>brace(f.x,y-1.48*s,Math.max(1,f.w*p),-32,W))
 }
 const lx=factors[0].x,px=factors[1].x
 row(t,lx-116,90,54,[['lname',2107.05,2110.46],['ofs',2110.52,2112.01]],.21)
 row(t,px+151,90,51,[['pname',2113.92,2115.66],['prb',2115.72,2118.84],['ofs',2119.02,2120.51]],.21)
}
function draw(t){
 if(t<1904.44)intro(t)
 if(t>1895.61&&t<2023.34)rules(t)
 if(t>=1988.65)scope(1-E(t,2121.21,2123.77),()=>posterior(t))
}
module.exports={init,draw,word,major,tableHeader,bitRow}
