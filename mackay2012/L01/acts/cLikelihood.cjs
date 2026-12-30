// 011 viewed under the two possible source bits. A factor is coloured from
// the bitwise comparison that produced it, not from the numerical bit value.
const {W,C,G,V,Y,E,win,mix,scope,load,mark,row,at,along,slant,hand,ink,ring,brace}=require('./cInk.cjs')
const base=require('./cBayes.cjs')
const obs=base.word(3)
async function init(){
 await base.init()
 await load({
   tx:['\\boldsymbol{t}',C], flip:['f',Y],stay:['(1-f)',G],dot:'\\times',
   f2:['f^2',Y],n2:['2',G], bcount:'\\text{bits that}', would:'\\text{would have been}',
   agree:['\\text{agreements}',G], gr:['1-f',G],bigger:'>',bet:'\\text{between}',
   pair:'\\boldsymbol{t}(s)\\ \\text{and}\\ \\boldsymbol r'
 })
 if(obs.join('')!=='011'||obs.filter(x=>x!==1).length!==1||base.major(3)!==1)throw Error('lecture example')
}
const mid=j=>508+904*j
const ax=j=>mid(j)+29
function observed(t){
 // The spoken example precedes the writing on the far side of the board.
 const split=E(t,2124.43,2127.18),move=E(t,2121.58,2124.32)
 const above=E(t,2185.74,2189.23)
 const y=mix(mix(704,394,move),277,above),s=mix(98,69,above)
 for(let j=0;j<2;j++){
   const x=mix(1046,ax(j),split),w=mix(74,218,split)
   scope(j?E(t,2127.31,2128.27):1,()=>{
     mark('rx',x-3.03*w/mix(1,2,split),y,s,t,2098.95,2099.59)
     mark('eq',x-w*2.10,y,72,t,2099.56,2100.46,1-E(t,2123.34,2124.29))
     for(let i=0;i<3;i++){
       const x1=x+(i-1)*w,hot=win(t,2100.46+i*.31,2102.39,.26)
       mark('w'+obs[i],x1,y,s,t,2081.32+i*.4,2081.84+i*.4)
       slant(x1,y+55,.45*s,t,2100.46+i*.31,2100.74+i*.31,C,hot)
     }
   })
 }
}
const starts=[[2143.23,2148.54,2150.08],[2165.34,2168.31,2170.47]]
const times=[[[2145.41,2148.13],[2148.74,2149.97],[2150.16,2152.23]],
             [[2165.94,2167.14],[2167.61,2169.89],[2170.33,2172.66]]]
function calculation(t,j){
 const x=ax(j),off=E(t,2185.74,2189.23)
 const y1=mix(207,158,off),y2=mix(394,277,off),fs=mix(91,69,off),h=E(t,2246.48,2249.71)
 const yp=mix(77,57,off),y3=mix(540,385,off)
 const time=j?2130.68:2125.19
 const active=j?win(t,2161.46,2177.92,.5):win(t,2141.96,2161.29,.47)
 const headX=mix(mid(j),mid(j)-198,h),headY=mix(yp,152,h),headSize=mix(mix(82,66,off),62,h)
 mark('l'+j,headX,headY,headSize,t,time,time+4.33)
 slant(headX,headY+57,439,t,time+4.33,time+4.69,Y,active*.86)
 scope(1-E(t,2245.33,2247.26),()=>{
   const y0=j?2161.39:2138.21
   mark('tx',x-329,y1,fs,t,y0,y0+.33)
   for(let i=0;i<3;i++){
     const bit=obs[i],same=bit===j
     const col=same?G:Y,xx=x+(i-1)*218
     const [a,b]=times[j][i],u=E(t,starts[j][i],starts[j][i]+.7)
     const hi=j===1?(same?win(t,2215.34,2236.94,.7):win(t,2188.48,2215.17,.61)):0
     mark('c'+j,xx,y1,fs,t,y0+.31+i*.28,y0+.83+i*.28)
     const top=y1+fs*.49,bot=y2-fs*.54
     along(xx,top,xx,bot,u,col,4.9+hi*2,1,13)
     if(hi){
       mark((same?'g':'y')+bit,xx,y2,69,t,0,1,hi)
       mark((same?'g':'y')+j,xx,y1,69,t,0,1,hi)
     }
     if(i>0)mark('dot',xx-109,y3,40,t,a-.31,a+.22)
     mark(same?'stay':'flip',xx,y3,55,t,a,b)
     if(u&&active)slant(xx,y2+57,56,t,a,a+.36,col,win(t,a-.42,b+.77,.38))
   }
   mark('eq',x-355,y3,66,t,j?2163.71:2136.11,j?2164.64:2137.32)
 })
 const y4=mix(mix(709,544,off),headY,h)
 const k=mix(mix(95,85,off),62,h)
 const x4=mix(x-25,mid(j)+211,E(t,2246.48,2248.36))
 at('eq',x4-3.15*k,y4,k,t,j?2183.29:2179.19,j?2183.75:2179.68)
 if(!j){
   row(t,x4,y4,k,[['stay',2179.76,2181.54],['f2',2181.56,2183.06]],.073)
 }else{
   const xf=x4-1.97*k, xs=x4+.55*k, xOne=xf+.63*k,xTwo=xs+1.64*k,ye=y4-.48*k,oneY=ye-.13*k*(1-h)
   at('flip',xf,y4,k,t,2183.77,2184.39)
   mark('y1',xOne,oneY,k*.60,t,2184.4,2184.86)
   at('stay',xs,y4,k,t,2184.99,2187.39)
   // Deliberately incomplete until the question from the floor at 36:51.
   mark('n2',xTwo,ye,k*.65,t,2214.56,2215.22)
   scope(1-E(t,2244.78,2246.29),()=>{
     const a=E(t,2189.63,2190.77)
     if(a>0)ring(xOne,oneY,26,Y,3.5,1,a)
     const xx=xOne-44
     ink('M 1066 661 C 1047 574 1099 484 '+xx+' '+(oneY-6)+' l -21 -12 M '+xx+' '+(oneY-6)+' l -25 9',Y,3.6,E(t,2190.83,2193.91))
     mark('bcount',1053,705,48,t,2194.06,2202.54)
     mark('would',1053,768,47,t,2203.27,2207.74)
     hand('flipped',1053,824,.62,t,2208.39,2210.94,Y,6.4)
     ink('M 1700 661 C 1773 570 1734 498 '+(xTwo+36)+' '+(ye+3)+' l 24 -9 M '+(xTwo+36)+' '+(ye+3)+' l 19 15',G,3.8,E(t,2217.68,2219.86))
     mark('agree',1573,705,50,t,2220.08,2224.52)
     mark('bet',1573,768,48,t,2224.6,2227.68)
     mark('pair',1573,827,49,t,2227.72,2233.64)
     row(t,483,738,83,[['gr',2238.45,2239.71],['bigger',2239.73,2240.53],['flip',2240.59,2241.22]],.24)
   })
 }
}
function draw(t){
 if(t<2247.31)scope(1-E(t,2245.33,2247.26),()=>observed(t))
 if(t>2124.4)for(let j=0;j<2;j++)calculation(t,j)
}
module.exports={init,draw}
