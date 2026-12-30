const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
const {huge}=require('./c-method.cjs'),{bag,ticket,count}=require('./c-tickets.cjs')
const {bracket}=require('./b-matrix.cjs')
async function init(){
 await load({aveP:[math`P(\text{error})`,W],aveH:[math`(\mathbf H)`,G],
 avepH:[math`P(\text{error}\mid\mathbf H)`,W],aveL:[math`\left\langle\vphantom{P}\right.`,Y],aveR:[math`\left.\vphantom{P}\right\rangle_{\mathbf H}`,Y],
 aveText:[math`P(\text{block error})`,W],aveClean:[math`\mathbf H\mathbf t=\mathbf 0`,C],aveT:[math`\mathbf n`,Y],aveNo:['?',Y],aveStar:[math`\hat{\mathbf n}`,O]})
}
function all(t){
 const q=E(t,1910.81,1913.66)
 const x=1411,y=323
 const s=69
 const close=E(t,1915.22,1918.06)
 // Start with a single code. Enclose the same quantity in averaging brackets.
 const old=layout(x,y,s,['avepH'])
 const dst=layout(x,y-71*q,s,['aveL','avepH','aveR'],.081)
 const stack=1-E(t,1929.4,1934.91)
 scope(stack,()=>{
   paint(t,[{...slide(old[0],dst[1],q),a:1900.92,b:1905.19}])
   paint(t,[{...dst[0],a:1911.78,b:1912.82},{...dst[2],a:1912.9,b:1914.02}])
   row(t,x,411,78,[['sylt',1914.48,1915.54],['sye',1915.65,1916.82]])
   letters('all parity-check matrices',530,704,68,G,t,1896.56,1900.53,1-E(t,1916.47,1921.08))
   letters('average',1396,135,73,Y,t,1897.87,1901.04)
   letters('one good code',x,552,62,T,t,1907.58,1910.12,1-E(t,1910.46,1914.6))
   scope(win(t,1907.22,1912.63,.86),()=>{
     wrap(t,866,351,198,179,1908.82,1910.55,C,1,4)
   })
   scope(1-E(t,1923.84,1927.65),()=>{
     letters('almost all',530,704,79,Y,t,1919.51,1921.39)
     for(let i=0;i<4;i++)underline(t,251+i*205,638,155,1919.53+.3*i,1920.43+.32*i,T,4)
   })
   letters('exercise for the reader',x,621,58,C,t,1922.82,1925.47,1-E(t,1927.3,1931.13))
   letters('coding theory',1411,736,68,T,t,1925.67,1928.59)
 })
}
function returnToTickets(t){
 const out=1-E(t,1959.81,1964.11)
 const v=E(t,1946.28,1950.33)
 scope(out,()=>{
  scope(1-v,()=>{
   bag(t,462,432,.85,{a:1930.67,b:1936.57,pile:1934.32,step:.31})
   letters('typical tickets',458,808,62,G,t,1936.63,1939.95)
   for(let i=0;i<12;i++){
    const a=1939.96+.326*i,x=1076+(i%4)*197, y=234+192*Math.floor(i/4)
    bracket(t,x-76,y-61,y+61,1,a,a+.76,T,4,18)
    bracket(t,x+76,y-61,y+61,-1,a+.22,a+.96,T,4,18)
    dot('Hmat',x,y,63,t,a+.55,a+1.37)
   }
   letters('all parity-check matrices',1365,807,62,T,t,1941.56,1945.87)
  })
  const X=960
  row(t,X,388,93,[['syR',1946.93,1948.81],['sylt',1948.72,1949.64],['syC',1949.28,1950.73]],.22)
  row(t,X,547,70,[['syb',1950.74,1952.79],['sylt',1952.74,1953.35],['sye',1953,1953.94]],.2)
  row(t,X,182,76,[['syC',1953.51,1954.26],['heq',1954.07,1954.81],['mcCap',1954.42,1956.28]],.2)
  letters('reliable communication',X,714,70,T,t,1955.57,1958.39)
 })
}
function choose(t){
 const q=E(t,1975.17,1980.33),p=E(t,1993.63,1998.22)
 scope(1-E(t,2007.94,2012.18),()=>{
   const x=mix(919,478,q), y=mix(427,378,q),s=mix(.96,.701,q)
   letters('linear block code',x,139,70,G,t,1961.09,1965.13)
   dot('Hmat',x-481*s,y,95*s,t,1966.47,1967.84)
   huge(t,x,y,s,1967.3,W,0)
   local(x,y,s,()=>{
    dot('hMo',-115,0,86,t,1968.29,1969.21)
    rule(t,-48,-42,43,41,1969.23,1969.79,W,4.7)
    rule(t,-48,42,43,-41,1969.66,1970.11,W,4.7)
    dot('hNo',113,0,86,t,1970.07,1971.52)
   })
   scope(win(t,1969.27,1975.64,1.28),()=>letters('at random',927,750,65,V,t,1969.68,1971.78))
   const a=E(t,1974.18,1978.45)
   letters('syndrome decoder',1404,139,70,V,t,1975.88,1979.18)
   row(t,1405,329,82,[['Hz',1975.74,1976.48],['heq',1977.05,1977.66],['Hmat',1977.54,1978.32],['Hr',1978.27,1979.22]],.117)
   row(t,1405,491,76,[['Hz',1981.03,1981.93],['hhup',1981.94,1983.36],['Hnh',1983.59,1984.84]],.28)
   const k=win(t,1984.77,1989.49,.79)
   scope(k,()=>{
    letters('most probable',1362,656,60,W,t,1985.02,1986.92)
    dot('Hn',1609,656,69,t,1986.65,1987.31)
    rule(t,1150,683,1656,615,1986.96,1987.72,R,4)
   })
   letters('typical noise vectors',1403,642,57,Y,t,1988.83,1992.78,1-E(t,1995.37,1999.63))
   row(t,480,645,70,[['Hmat',1995.63,1996.33],['Ht',1996.36,1996.97],['heq',1997.01,1997.45],['zeroB',1997.34,1998.08]],.115)
   letters('encoder',483,794,59,C,t,1997.16,1998.93,1-E(t,2001.11,2003.7))
   letters('decoder',1403,644,59,V,t,1998.08,1999.77,1-E(t,2001.1,2003.72))
   row(t,1049,765,74,[['aveL',2002.26,2002.94],['avepH',2003.04,2005.28],['aveR',2005.22,2006.51]],.076)
 })
}
function draw(t){
 if(t<1935)all(t)
 if(t>1930.66&&t<1964.12)returnToTickets(t)
 if(t>1960)choose(t)
}
module.exports={init,draw}
