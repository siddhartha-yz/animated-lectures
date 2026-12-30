// 1955–2034. Keep the normalised red line in place through the cut to
// the board, then return to the unnormalised strip drawn earlier (p.49).
const S=require('./ink.cjs')
const {W,K,Y,G,C,O,R,V,c,mark,scope,letters,slant,along,E,win,mix,disk,row,stroke,ring,line,curve,tip}=S
const data={
 jL:['L',O],jSmall:['\\ell',C],jEps:['\\epsilon',Y],jX:['x',C],
 jP:['P^*(x)',R],jT:'T',jRoot:'\\sqrt{T}',jTwenty:'20',
 jK:['K',V],jGamma:['\\gamma',C],jLeft:'\\Bigl(',jRight:'\\Bigr)',jSq:'2',
 jDim:'\\dim',jDimX:'(x)',jPro:'\\propto'
}
// T ≃ (L/ε)². Write in the order used under the ruler, pp.54–55.
// Separate times for T, ≃, left delimiter, L, fraction bar, ε, ), 2.
function bound(t,x,y,s,times){
 const add=(k,i,dx,dy,z=79)=>{
   const a=times[i],b=times[i+1]
   mark(k,x+s*dx,y+s*dy,z*s,t,a,b)
 }
 add('jT',0,-169,0,84)
 add('approx',1,-79,0)
 add('jLeft',2,5,0,87)
 add('jL',3,74,-49)
 along(x+30*s,y,x+118*s,y,E(t,times[4],times[5]),W,4*s)
 add('jEps',5,74,49,89)
 add('jRight',6,143,0,87)
 add('jSq',7,183,-88,53)
}
function strip(t){
 const x=j=>226+73*j
 const h=E(t,1956.94,1959.77)
 const rise=E(t,2002.91,2008.24)
 const y=mix(757-589/.2/21,210,h)+146*rise
 const floor=mix(757,424,h)+146*rise
 const show=E(t,1954.28,1956.24)
 const plain=1-E(t,1976.33,1977.60),split=1-E(t,1977.57,1979.04)
 const canyon=win(t,1978.84,1987.74,2.4)
 scope(show,()=>{
    const timed=1-E(t,2027.38,2031.92)
    scope(timed,()=>{
       along(188,floor,1798,floor,1,W,3.57,1,15)
       const left=E(t,1957.13,1958.88)
       for(let i of [0,20])along(x(i),y,x(i),floor,1,R,5.4)
       along(x(0)-22,floor+20,x(0)-22,y-74,left,W,3.4,1,14)
       mark('jP',x(0)-99,y-55,52,t,1958.23,1959.72)
       for(let j=0;j<=20;j++){
         const xx=x(j)
         disk(xx,y,7.68*left*plain,R)
         along(xx,floor,xx,floor+10,left,W,2.53,plain)
       }
       if(plain>0){
         mark('zero',x(0),floor+55,55,t,1959.08,1959.82,plain)
         mark('jTwenty',x(20),floor+55,55,t,1959.91,1960.72,plain)
       }
       if(canyon>.001){
         c.beginPath()
         for(let j=0;j<=240;j++){
           const i=20*j/240,v=184*canyon*Math.exp(-.5*((i-12.7)/.92)**2)
           if(j)c.lineTo(x(i),y+v);else c.moveTo(x(i),y+v)
         }
         stroke(R,6.34)
       }else line(x(0),y,x(20),y,R,3.6+2.74*h)
       const scale=1-E(t,2002.91,2009.63)
       scope(scale,()=>{
         for(let d of [-1,1]){
           const u=E(t,1962.46,1965.33)
           const dx=115*split+51*(1-split)
           along(x(10)+d*dx,y-99,x(10+10*d),y-99,u,O,4.56,1,18)
         }
         mark('jL',x(10)-71*split,y-99,74,t,1965.58,1966.46)
         row(t,x(10)+32,y-99,59,[['eq',1966.45,1966.89,plain],['jTwenty',1966.86,1967.75,plain]],.17)
         for(let j of [10,11])along(x(j),y+34,x(j),y+82,E(t,1959.21,1960.23),Y,4)
         along(x(10),y+58,x(11),y+58,E(t,1959.87,1960.84),Y,4.97,1,14)
         mark('jEps',x(10.5)-51*split,y+136,74,t,1960.09,1960.97)
         row(t,x(10.5)+33,y+136,61,[['eq',1960.71,1961.08,plain],['one',1961.08,1961.52,plain]],.14)
       })
    })
    scope(1-E(t,1996.83,1999.62),()=>{
      bound(t,925,638,1.11,[1969.34,1970.19,1971.22,1971.85,1972.55,1972.93,1973.71,1973.94,1974.52])
      letters('lower bound',1407,638,58,Y,t,1991.17,1992.53)
      along(1223,637,1175,637,E(t,1991.16,1991.83),Y,4.1,1,14)
      slant(1009,752,211,t,1987.93,1989.58,Y,win(t,1987.93,1991.32))
    })
    // A single x-axis and his two spoken terms remain during the board wipe.
    letters('one dimension',956,660,62,W,t,1999.95,2002.34,1-E(t,2003.64,2007.56))
    mark('jX',1804-1300*E(t,2028.04,2031.83),631-219*E(t,2031.37,2032.82),85,t,2012.20,2014.39,1-E(t,2031.66,2033.88))
    letters('unknown parameters',1176,735,66,C,t,2014.74,2016.73,1-E(t,2031.88,2033.90))
    letters('data',489,735,66,W,t,2017.83,2018.68,1-E(t,2031.88,2033.90))
    along(603,735,810,735,E(t,2017.17,2018.37),W,4.18,1-E(t,2031.88,2033.90),17)
 })
}
module.exports={data,strip,bound}
