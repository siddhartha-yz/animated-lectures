// pp.41–43. Keeping the binary symmetric channel on the same side as
// in the previous calculation makes the likelihood colours recoverable.
const {W,c,K,Y,C,V,G,T,E,M,mix,win,pulse,ramp,mark,at,load,geom,row,layout,paint,move,along,box,
       scope,slant,ink,hand,letters,underline,fly,arc,local,line,disk,arrow,tip}=require('./ink.cjs')
const F=require('./c-graph.cjs'),N=require('./a-network.cjs')
async function init(){
 await load({
  cP1:['p_1',V],cP0:['1-p_1',V],cTuple:[M`(p_1,1-p_1)`,V],cOne:['1',W],cZero:['0',W],
  cbh:[M`H_2\big(`,G],cnrf:['(1-f)',C],cnp0:['(1-p_1)',V],cend:[M`\big)`,G],cTimes:M`\times`,
  cC:['C',C],cHz:[M`H_2(x)`,G],cX:['x',G],chX:[M`\tfrac12`,G],c1g:['1',G],
  cf:['f',Y],c53:['0.53',C],capprox:M`\approx`,cBscsub:[M`\mathrm{BSC}`,C]
 })
}
// Advance a soft-edged classroom wipe over the chalk area. The graph is
// a separate object and remains in place until the chalkboard is clear.
function wipe(t,a,b,x,y,w,h,fn){
 if(t<=a){fn();return}
 if(t>=b)return
 const u=ramp(t,a,b)
 c.save()
 c.beginPath()
 c.moveTo(x,y+h+1);c.lineTo(x,y-1);c.lineTo(x+w,y-1)
 c.lineTo(x+w,y+h+1);c.closePath()
 // Clip away successively completed vertical strokes, left to right.
 const n=8
 for(let i=0;i<n;i++){
   const p=E(n*u,i-.2,i+1.2)
   if(p<=.001)continue
   const yy=y+(i%2?h-h*p:0)
   c.rect(x+w*i/n,yy,w/n,h*p)
 }
 c.clip('evenodd');fn();c.restore()
}
function distribution(t){
 const x=1321
 mark('cP1',x,99,63,t,1883.13,1885.14)
 fly([[1129,101],[1182,105],[1210,90],[1253,95]],E(t,1890.23,1891.36),V,3.8,14)
 letters('input',1024,75,46,V,t,1891.32,1893.47)
 letters('distribution',1024,129,46,V,t,1893.49,1895.27)
 mark('cTuple',1591,98,56,t,1897.79,1901.44)
 const k=win(t,1900.69,1904.88,1.14)
 slant(x,153,73,t,1900.86,1901.58,V,k)
}
function priorGraph(t){
 // Revisit the sketch only until the numerical rule in p_1 is needed.
 const shrink=E(t,1873.12,1879.53)
 scope(1-E(t,1913.23,1916.93),()=>{
  local(0,139*shrink,1-.256*shrink,()=>{
   F.axes(1867)
   scope(1-E(t,1882.68,1886.52),()=>F.hunt(1867))
     mark('cP1',566,812,57,t,1886.01,1888.89)
   mark('nq',646,812,54,t,1888.71,1889.62)
   const pos=E(t,1900.67,1904.07)
   const q=.5-.44*Math.sin(pos*Math.PI*2)
   const {x,y,at}=F.coords(t)
   const [xx,yy]=at(q,F.mi(q)),alpha=E(t,1885.05,1887.21)
   along(xx,y,xx,yy,alpha,V,4)
   along(x,yy,xx,yy,alpha,C,4)
   disk(xx,yy,8.8,C,alpha)
  })
 })
}
function bscProof(t){
 const x=371,y=396,z=.87
 const stay=win(t,1922.63,1929,.99),flip=win(t,1928.78,1934.68,1.13)
 const high=E(t,1919.66,1922.46)*(1-E(t,1947.18,1950.44))
 const back=1-.7*high
 scope(1-E(t,1959.54,1962.91),()=>{
  N.signal(t,x,y,z,{
   keys:[[1916.84,1917.74],[1917.55,1918.68],[1917.02,1917.97],[1917.96,1919.23]],
   strokes:[[1917.58,1918.64],[1918.11,1919.57],[1918.13,1919.87],[1917.77,1919.02]],
   rates:[[1918.58,1919.89],[1919.56,1920.48],[1919.68,1920.73],[1919.52,1920.76]],
   pick:[0,flip,0,stay],alpha:[back,1,back,1],lettersAt:[[1919.91,1920.75],[1920.37,1921.15]]
  })
  const sc=win(t,1950.58,1953.35,.79)
  row(t,371,124,55,[['cx0',1928.9,1930.51],['nq',1930.47,1931.09],['cP0',1931.07,1932.87]],.18)
  row(t,371,682,55,[['bx1',1922.72,1923.91],['nq',1923.94,1924.49],['cP1',1924.54,1925.61]],.18)
  slant(373,729,309,t,1924.72,1925.32,V,Math.max(stay,sc))
  slant(373,173,388,t,1931.45,1932.16,V,Math.max(flip,sc))
 })
}
function expression(t){
 const y=399,s=55
 const m=E(t,1900.04,1905.36)
 const shift=E(t,1915.36,1918.3)
 mark('ni',mix(1375,857,m),mix(402,y,m)-155*shift,mix(76,59,m),t,1877.35,1881.05)
 // Until the full identity is chalked, the binary entropy only represents H(Y).
 mark('bhy',857,y,56,t,1917.77,1919.47,1-E(t,1939.82,1941.53))
 mark('nq',1007,y,58,t,1905.11,1905.84)
 // The first line was forgotten, then written in above the expression.
 row(t,1060,244,56,[['bhy',1940.31,1942.53],['bminus',1942.58,1943.12],['bhyx',1943.37,1947.51]],.23,0)
 mark('nq',1007,244,58,t,1939.45,1940.08)
 // A spoken reminder is not substituted for the later pause to write it.
 scope(1-E(t,1915.37,1917.48),()=>{
  row(t,1060,y,56,[['bhy',1910.89,1912.34],['bminus',1912.61,1913.17],['bhyx',1913.24,1915.32]],.23,0)
 })
 const v=row(t,1059,y,s,[['cbh',1917.23,1919.88],['cP1',1924.11,1925.17,1,.03],
  ['cnrf',1925.18,1927.73,1,.04],['bplus',1929.1,1929.84,1,.17],['cnp0',1929.92,1932.54,1,.17],
  ['cTimes',1932.56,1933.24],['nf',1933.29,1934.25],['cend',1934.3,1934.92,1,.03]],.09,0)
 row(t,1073,536,57,[['bminus',1948.44,1949.52],['bhf',1954.12,1957.72]],.29,0)
 if(t>1990){
  const left=v[0].l,right=v[7].r
  ink('M '+left+' 454 Q '+(left+7)+' 470 '+(left+35)+' 470 L '+(right-29)+' 470 Q '+(right-6)+' 470 '+right+' 450',G,3.7,ramp(t,1990.81,1992.66))
  const t0=win(t,2006.81,2010.24,.84),t1=win(t,2020,2031.58,1.3)
  const mid=(v[1].l+v[6].r)/2
  slant(mid,444,v[6].r-v[1].l,t,2006.97,2008.06,Y,Math.max(t0,t1),3.5)
  scope(t1,()=>{
   fly([[mid+65,476],[mid+78,494],[mid+52,512],[mid+25,527]],E(t,2020.45,2021.81),G,3.2,14)
   mark('chX',mid,555,57,t,2021.73,2023.13)
   const val=row(t,1653,228,51,[['cP1',2024.17,2025.16],['nq',2025.13,2025.69],['ch',2025.72,2026.71]],.15)
   underline(val[2],t,2026.59,2027.38,2029.67,V,3.3,24)
  })
 }
}
function capacity(t,xc=1244,y=732,z=65){
 const v=row(t,xc,y,z,[['cC',1977.08,1978.94],['nq',1978.96,1980.14],['c1g',1982.36,1983.45,1,.3],
   ['bminus',1983.51,1984.31,1,.25],['bhf',1984.34,1988.21]],.24)
 mark('cBscsub',v[0].x,y+z*.91,z*.48,t,2036.34,2038.76)
 mark('cf',v[0].x,y+z*1.55,z*.53,t,2039.03,2040.47)
 const up=win(t,1971.94,1977.87,.94)
 letters('maximise',839,660,50,T,t,1973.84,1976.19,up)
 underline(v[4],t,2016.48,2017.43,2019.69,C,3.5,13)
 return v
}
function repeat(t){
 scope(win(t,1961.4,1992.46,2.34),()=>{
  const x=155,y=644,w=451,h=381
  const at=(p,v)=>[x+p*w,y-h*v/F.mi(.5)]
  along(x,y+20,x,y-h-82,E(t,1961.53,1962.51),W,3.2,1,16)
  along(x-19,y,x+w+59,y,E(t,1961.84,1962.94),W,3.2,1,16)
  mark('ni',x+39,y-h-139,53,t,1962.31,1963.88)
  mark('cP1',x+w+19,y+61,48,t,1962.42,1963.41)
  F.strokeFn(F.mi,0,E(t,1962.54,1965.58),at,Y,5.2)
  const u=E(t,1965.44,1967.13)
  along(x+w/2,y,x+w/2,y-h,u,V,3.9)
  mark('ch',x+w/2,y+68,51,t,1966.04,1967.38)
  const v=E(t,1972.68,1974.03)
  along(x,y-h,x+w/2,y-h,v,C,3.9)
  mark('cC',x-60,y-h,58,t,1976.23,1978.31)
  disk(x+w/2,y-h,9.4*v,C,v)
 })
}
function binary(t){
 const x=170,y=618,w=434,h=360
 const at=(a,b)=>[x+a*w,y-b*h]
 along(x,y+18,x,y-h-63,E(t,1994.74,1995.46),W,3.6,1,16)
 along(x-21,y,x+w+64,y,E(t,1995.39,1996.14),W,3.6,1,16)
 along(x+w,y,x+w,y-h,E(t,1996.22,1996.75),W,2.6,.71)
 F.strokeFn(F.entropy,0,E(t,1996.75,1998.21),at,G,5.7)
 along(x+w/2,y+1,x+w/2,y-h-21,E(t,1998.21,1998.85),V,3.6)
 mark('ch',x+w/2,y+66,51,t,1998.83,2000.31)
 mark('cHz',x+16,y-h-120,58,t,2000.32,2002.93)
 mark('cX',x+w+82,y+63,55,t,2003,2004.12)
 mark('cZero',x-43,y+32,47,t,2004.21,2004.82)
 mark('cOne',x+w,y+40,47,t,2004.83,2005.32)
 mark('c1g',x-54,y-h,52,t,2005.38,2006.28)
 along(x,y-h,x+w,y-h,E(t,2006.31,2007.09),G,3.5)
 const top=E(t,2007.03,2008.77)
 disk(x+w/2,y-h,9*top,G,top)
 slant(x+w/2,y+110,65,t,2008.38,2009.58,V,win(t,2008.14,2011.37,.88))
}
function draw(t){
 if(t<1876)wipe(t,1867.95,1875.06,980,0,918,899,()=>F.definition(t))
 if(t<1918.53)priorGraph(t)
 if(t>1877.31)expression(t)
 if(t>1883.06)distribution(t)
 if(t>1916.71)bscProof(t)
 if(t>1961.38)repeat(t)
 if(t>1972.63)capacity(t)
 if(t>1994.71)binary(t)
}
module.exports={init,draw,capacity,binary,wipe,distribution,expression}
