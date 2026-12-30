// The four anomalous results are the original terminal states: Q, anti-D,
// anti-C and the pattern MacKay eventually calls aleph. The label arrives
// only after the students or the lecturer have actually supplied it.
const {c,W,C,T,Y,G,V,R,E,scope,win,pulse,mix,ramp,clamp,rgb,disk,ring,along,fly,ink,slant,mark,row,letters}=require('./ink.cjs')
const {mem,pixels,pt,dot,diff,silver}=require('./pixels.cjs')
const {hue,patterns,trials,name,image,sweep,paintImage}=require('./c-live.cjs')
const {clause}=require('./script.cjs')
const {equation}=require('./b-hebb.cjs')
const {state}=require('./c-state.cjs')
function map(t){
 const small=1-E(t,1847.34,1850.67)+E(t,1880.49,1883.15)-E(t,1909.73,1913.92)+
   E(t,2007.98,2010.62)-E(t,2044.29,2046.16)+E(t,2072.44,2075.58)-E(t,2093.49,2097.95)
 const a=E(t,1814.67,1817.93)
 // The same coordinate system initially fits beneath the terminal, then
 // grows as the pointer passes from a pattern to its position on the board.
 state(t,mix(1355,1032,small),mix(442,645,small),mix(.874,t<2057?.636:.528,small),a)
}
function take(t,a,x,y,s,col,goal,u){
 const p=E(t,a,a+.754*u),drop=E(t,a+.491*u,a+u)
 pixels(patterns[goal],mix(1530,x,p),mix(214,y,drop),mix(45.8,s,drop),col)
}
function sketch(t){
 // Page 27. The left vertical, cap, upright and corner, then the little dash.
 const y=-62
 c.save();c.translate(101,y)
 mark('lcEq',384,443,78,t,1850.72,1851.18)
 ink('M 521 344 Q 513 443 525 514',W,6,E(t,1851.41,1851.94))
 ink('M 570 296 q 92 -20 171 -25',W,6,E(t,1852.12,1852.61))
 ink('M 667 292 Q 663 366 679 497 C 683 527 687 533 660 538 L 532 573',W,6.6,E(t,1852.71,1854.09))
 ink('M 724 524 q 13 -5 24 -2',W,7,E(t,1854.1,1854.42))
 c.restore()
}
function qSpot(t){
 if(t<1845.13||t>1883)return
 const out=1-E(t,1880.16,1882.57)
 const move=E(t,1855.88,1857.52)
 const lineup=E(t,1867.66,1873.51)
 const x=260+move*206,y=372+move*84+lineup*158
 const size=52-14*move
 const d=win(t,1860.45,1864.84,1.06)
 scope(out,()=>{
   if(t<1848.43)take(t,1845.13,x,y,size,V,6,3.26)
   else image(t,6,x,y,size,-1,0,{focus:(i,h,b)=>b&&i%5===0?rgb(h,W,d):h})
   if(d>.01)along(x-104,y-53,x-104,y+51,E(t,1861.1,1862.69),V,4.9,d)
   name(t,6,x,y+211-37*move,74,1848.46,1849.88)
   scope(1-E(t,1854.98,1855.96),()=>sketch(t))
   for(let j=0;j<3;j++){
     let X=[192,739,745][j],Y=456
     const z=[1856.64,1857.01,1875.34][j]
     const show=j===0?win(t,1874.17,1875.96,.51):j===1?win(t,1874.85,1876.61,.47):win(t,1875.4,1877.02,.6)
     X=mix(X,191+j*274,E(t,1870.86,1873.73))
     Y=mix(Y,188,lineup)
     image(t,j,X,Y,38+show*3.5,z,z+1.22,{focus:(i,h,b)=>j===0&&b&&i%5===1?rgb(h,W,d):h})
     name(t,j,X,Y+174,67,z+.71,z+1.64)
     if(d>.01&&j===0)along(X-66,Y-53,X-66,Y+51,E(t,1861.05,1862.68),C,4.9,d)
   }
 })
}
function invert(t){
 if(t<1906.49||t>=1935.57)return
 const rise=E(t,1917.31,1921.09),leave=1-E(t,1931.71,1934.46)
 const x=mix(267,221,rise),u=mix(668,611,rise),y=mix(414,182,rise)
 const s=57-23*rise
 const recolor=E(t,1915.03,1916.17)
 scope(leave,()=>{
   take(t,1906.49,u,y,s,rgb(W,C,recolor),3,3.13)
   image(t,0,x,y,s,1908.76,1910.92)
   name(t,0,x,y+222,72,1910.16,1911.23,1-rise)
   name(t,3,u,y+222,72,1915.62,1916.8,1-rise)
   for(let i=0;i<3;i++){
     const y=[182,440,698][i],a=[1919.93,1923.11,1924.66][i]
     if(i){
       image(t,i,221,y,34,a,a+1.05)
       image(t,i+3,611,y,34,a+.69,a+1.75)
     }
     const lineA=i?a+.25:1920.89
     along(340,y,497,y,E(t,lineA,lineA+1.31),hue[i],4.66,1,22)
     name(t,i,87,y,56,a+.29,a+1.01)
     name(t,i+3,769,y,57,a+.92,a+1.73)
   }
   if(t>=1920.81){
     // Turning the whole image over changes *all* twenty-five signs.
     const glow=win(t,1920.83,1923.23,.43)
     const pulse=(i,h,b)=>rgb(h,W,win(t,1920.92+.045*i,1921.84+.045*i,.33))
     pixels(patterns[3],611,182,34,C,{focus:pulse,alpha:glow})
   }
 })
}
function run(t){
 if(t<1934.53||t>1968.6)return
 const q=trials[29]
 const d=win(t,1934.53,1968.6,1.4)
 scope(d,()=>{
   const forget=E(t,1947.79,1954.86)
   scope(1-E(t,1946.9,1949.17),()=>{
    image(t,2,214,183,39,1934.53,1935.81)
    name(t,2,78,183,57,1935.16,1936.51)
    fly([[355,172],[479,171],[425,211],[446,292]],E(t,1936.72,1938.04),G,4.97,21)
   })
   const p=E(t,1937.18,1939.3)
   const x=449-forget*223,y=439-forget*31
   paintImage(q.initial,x,y,41,rgb(G,T,forget),{p,trace:q.f,traceColor:rgb(R,T,forget),off:i=>q.f.includes(i)?rgb(R,silver,forget):silver})
   clause(t,x,602,47,[['@lcCount10',1937.51,1938.45],['flips',1938.21,1939.63]],1-forget)
   const x1=693-forget*56,y1=681-forget*273
   const path=[[x+128,y+27-27*forget],[x+206,y+66-66*forget],[x1-180,y1-112+112*forget],[x1-127,y1]]
   fly(path,E(t,1939.69,1941.68),W,4.65,20)
   const again=win(t,1962.85,1966.74,.48)
   scope(E(t,1940.67,1941.65),()=>{
     if(again>.001){
       pixels(q.final,x1,y1,42,C,{alpha:1-again})
       scope(again,()=>sweep(t,q,x1,y1,42,1963.18,1965.39))
     }
     else sweep(t,q,x1,y1,42,1940.71,1942.61)
     name(t,3,x1,y1+166,69,1942.28,1943.92,1-again*.8)
   })
 })
}
function sign(t){
 if(t<1968.05||t>2009.89)return
 const u=win(t,1968.05,2009.89,1.96)
 scope(u,()=>{
   const p=E(t,2001.54,2004.38)
   const clear=1-E(t,2000.66,2002.69)
   const half=win(t,1975.18,1979.51,1.17)+win(t,1997.93,2001.06,.87)
   // Same equation and the same factors as pp.19,31.
   scope(clear,()=>{
     equation(982,430,201,.925)
     if(half>.001)for(let i=0;i<2;i++)slant(560+i*159,262,114,t,1975.49+i*.59,1976.28+i*.59,C,half,4.81)
     row(t,421,731,62,[['lcNeg',1987.11,1987.68],['lcMultiply',1987.74,1988.1],['lcNeg',1988.11,1988.65],
       ['lcEq',1988.69,1989.11],['lcOne',1989.11,1989.84]],.148)
   })
   const x=187+p*53,y=496-67*p,s=34+p*13
   const angle=i=>{
    const a=1975.44+i*.063
    return E(t,a,a+1.14)*(1-E(t,1978.61+i*.046,1979.38+i*.046))+E(t,1981.87+i*.032,1982.89+i*.032)
   }
   pixels(mem[0],x,y,s,C,{p:ramp(t,1972.57,1974.41),target:patterns[3],blend:i=>angle(i)*(1-E(t,2001.44+i*.058,2002.68+i*.058))})
   const inverse=angle(12)
   name(t,3,x,y+153,57,1975.42,1976.81,inverse*clear)
   name(t,0,x,y+153,57,1974.11,1975.42,(1-inverse)*clear)
   name(t,0,x,y+205,68,2001.42,2002.94,p)
   for(let i=1;i<3;i++){
     const X=187+i*241
     image(t,i,X,496,34,1972.71+i*.36,1974.61+i*.34,{alpha:clear})
     name(t,i,X,649,57,1974.88+i*.29,1975.32+i*.29,clear)
   }
   const a=2003.46
   along(395,429,515,429,E(t,a,a+.89),C,5.18,1,23)
   image(t,3,666,429,47,2004.14,2005.66)
   name(t,3,666,634,69,2005.3,2006.24)
 })
}
const amber=hue[7]
function strange(t){
 if(t<2042.35||t>=2075.02)return
 const out=1-E(t,2072.83,2074.93)
 scope(out,()=>{
   const x=214,y=406
   const color=rgb(W,amber,E(t,2049.95,2051.71))
   take(t,2042.35,632,y,54,color,7,2.57)
   const left=1-E(t,2063.74,2065.37)
   const light=i=>i===20?win(t,2046.16,2048.12,.34):[8,13,18].includes(i)?win(t,2047.26+.135*(i/5|0),2049.35,.23):0
   image(t,1,x,y,54,2043.7,2045.48,{alpha:left,focus:(i,h,b)=>rgb(h,R,light(i))})
   name(t,1,x,640,69,2044.28,2045.64,left)
   for(let i of diff(mem[1],patterns[7])){
     const z=light(i)
     if(z<.001)continue
     const [u,v]=pt(i,632,y,54)
     ring(u,v,16,R,4.43,z)
   }
   name(t,7,632,640,68,2050.36,2052.29)
   image(t,6,x,y,54,2065.54,2066.68)
   name(t,6,x,640,69,2066.17,2067.02)
   for(let i=0;i<2;i++){
     const a=i?2071.46:2068.27,X=i?632:214
     fly([[X+113,209],[X+196,283],[X+137,125],[X,215]],E(t,a,a+1.89),i?amber:V,4.3,16)
   }
 })
}
function finish(t){
 if(t<2093.78)return
 const old=1-E(t,2102.56,2105.22)
 scope(old,()=>{
   image(t,1,269,433,51,2094.18,2095.69)
   name(t,1,269,654,68,2094.98,2096.41)
   image(t,4,646,433,51,2095.46,2097.42)
   name(t,4,646,654,68,2096.61,2098.07)
   for(let i=0;i<2;i++){
     const x=i?646:269
     const a=2098.29+i*.73
     fly([[x-93,164],[x-73,113],[x+87,132],[x+18,249]],E(t,a,a+2.48),Y,4.73,22)
   }
 })
 for(let i=0;i<5;i++){
   const j=i<3?i:i+3
   const x=i<3?187+254*i:298+(i-3)*305,y=i<3?235:576
   const a=i<3?2105.17+i*.38:2109.2+(i-3)*.69
   image(t,j,x,y,38,a,a+1.77)
   name(t,j,x,y+166,60,a+.88,a+1.76)
 }
}
function draw(t){
 if(t<1814.59)return
 map(t);qSpot(t);invert(t);run(t);sign(t);strange(t);finish(t)
}
module.exports={draw,finish,map}
