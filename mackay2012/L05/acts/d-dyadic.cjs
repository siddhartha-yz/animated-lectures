// L05 34:35–38:41. Dyadic intervals are vertical, with zero at the top,
// exactly as in MacKay's supermarket. Preserve this orientation for Dasher.
const S=require('./ink.cjs'),Q=require('./c-oracle.cjs')
const {E,mix,win,W,C,Y,V,G,R,T,B,letters,scope,slant,ink,mark,along,box,writeBits,disk,brace,line,local,slip,row,paint,layout,move,c}=S
const edge='#87A7C1'
async function init(){
 await S.init({
    dQuarter:['0.25',G],dHalf:['0.5',G],dH:['0.5',V],d625:['0.625',V],
    dEquiv:'\\equiv',dbL:'[',dbR:']',dNbits:['8\\times10^6',G],
    dAbout:['\\sim',G],dTwo:['2',G],dIn:['\\subset',G]
 })
 await Q.init()
}
function open(t){
 const tuck=E(t,2078.03,2081.62)
 const q=E(t,2086.64,2089.25)
 if(q<1)scope(1-q,()=>slip(960,440+134*tuck,1-.29*tuck,()=>Q.end(2075.35)))
 const side=E(t,2089.93,2093.35)-E(t,2105.63,2111.54)
 const up=E(t,2116.11,2119.70)
 const x=960+421*side,y=187+248*q-239*up
 const r=1-.19*side-.25*up
 scope(1-E(t,2130.68,2133.85),()=>{
  slip(x,y,r,()=>{
    letters('Arithmetic',802,440,95,W,t,2080.64,2083.85)
    letters('coding',1196,440,95,W,t,2083.91,2086.38)
    slant(960,518,800,t,2086.44,2087.29,G)
    ink('M 907 362 Q 907 344 898 300 L 934 326 L 957 282 L 984 324 L 1018 299 Q 1007 336 1007 362 Q 953 358 907 362 M 919 348 L 996 348',Y,5,E(t,2103.44,2105.58),win(t,2103.32,2111.44,.91))
  })
 })
 const f=win(t,2091.46,2109.26,2.44)
 scope(f,()=>{
   letters('Symbol codes',514,435,77,W,t,2091.82,2094.11)
   slant(514,498,471,t,2094.33,2095.33,C)
 })
}
function sentence(t){
 const insert=E(t,2125.68,2127.50)
 const rise=E(t,2131.20,2136.91)
 const shrink=E(t,2145.50,2148.10)
 const y=431-118*rise-139*shrink
 const g=1-E(t,2167.96,2170.63)
 scope(g,()=>{
   slip(960,y,1-.144*shrink,()=>{
     letters('View any',731-114*insert,440,77,W,t,2119.20,2122.40)
     letters('transmission',1128+114*insert,440,77,W,t,2122.28,2125.41)
     letters('binary',901,440,77,C,t,2126.75,2129.60)
     letters('as defining an',593,575,73,W,t,2132.71,2136.93)
     letters('interval',960,575,73,G,t,2136.93,2139.75)
     letters('on the real line',1341,575,73,W,t,2139.75,2145.45)
   })
 })
}
function examples(t){
 const pull=E(t,2167.96,2173.52)
 const out=1-E(t,2198.89,2202.38)
 const origins=[514,702]
 scope(out,()=>{
   for(let j=0;j<2;j++){
     const a=j?2159.58:2147.19
     const y=mix(origins[j],j?541:354,pull)
     const size=94-30*pull
     const x=960+535*pull
     const seq=j?'100':'01'
     const T=j?[2159.75,2160.42,2161.10]:[2147.43,2148.41]
     let fields=seq.split('').map((r,i)=>['bit'+r,T[i],T[i]+.62])
     fields.push(['dEquiv',j?2161.8:2152.9,j?2162.57:2153.67,1,.41],['dbL',j?2162.92:2154.11,j?2163.48:2154.93,1,.38],
       [j?'dH':'dQuarter',j?2163.50:2155.06,j?2165.11:2156.70],['comma',j?2165.11:2156.78,j?2165.33:2157.06,1,.04],
       [j?'d625':'dHalf',j?2165.67:2157.19,j?2167.87:2158.59],['dbR',j?2167.77:2158.52,j?2168.44:2159.08])
     const slots=row(t,x,y,size,fields,.11)
     if(!j){
       const f=win(t,2184.15,2199,.94)
       const [L,M]=slots
       slant((L.l+M.r)/2,y+52,M.r-L.l+17,t,2184.39,2185.21,G,f)
       slant(slots[4].x,y+52,slots[4].w,t,2186.46,2187.51,G,f)
       slant(slots[6].x,y+52,slots[6].w,t,2188.76,2189.78,G,f)
     }
   }
 })
}
function shelf(t,x,w,top,height,delay,opts={}){
 const {depth=4,alpha=1,rail=true,style=0}=opts
 const dx=w/depth
 scope(alpha,()=>{
  if(rail)along(x,top,x,top+height,E(t,delay[0],delay[0]+.88),edge,3)
  for(let i=1;i<=depth;i++){
    const n=1<<i,a=delay[i-1],h=height/n
    if(t<=a)continue
    const l=x+(i-1)*dx
    along(l+dx,top,l+dx,top+height,E(t,a+.08,a+.95),edge,2.5)
    for(let j=0;j<=n;j++){
       const y=top+h*j
       const v=a+.78*j/n
       along(l,y,l+dx,y,E(t,v,v+.57),edge,2.4)
       if(j===n)continue
       const str=j.toString(2).padStart(i,'0')
       const size=Math.min(h*.86,[0,74,64,52,41][i],dx/(i*.68+.55))
       const f=style?(i===2&&j===1?win(t,2184.12,2228.83,1.40):i===3&&j===2?win(t,2205.65,2228.81,.92):i===3&&j===3?win(t,2220.07,2223.85,.7):0):0
       if(f>0)box(l+3,y+3,dx-6,h-6,i===2?G:(j===3?Y:C),f*.25)
       writeBits(t,str,l+.5*dx,y+.5*h-(style&&i===1&&!j?61*E(t,2183.96,2186.42):0),size,v+.33,v+1.1,.64)
    }
  }
 })
}
function market(t){
 const x=243,w=900,y=67,h=751,dx=w/4

 const up=E(t,2227.27,2234.80)
 const go=E(t,2203.00,2207.98)
 const u=win(t,2184.22,2229.61,1.05)
 const v=win(t,2205.86,2229.61,.89)
 const q=win(t,2220.07,2224.16,.82)
 const yQ=y+h*.25,yH=y+h*.50,yE=y+h*.375
 const g=1-up
 scope(g,()=>{
   shelf(t,x,w,y,h,[2169.47,2170.13,2170.75,2171.20],{style:1})
   for(let [at,Y,k] of [[2176.70,y,'zero'],[2180.40,y+h,'one'],[2186.79,yQ,'dQuarter'],[2189.01,yH,'dHalf']]){
      mark(k,139,Y,51,t,at,at+.85)
      along(x-23,Y,x,Y,E(t,at-.22,at+.39),W,4)
   }
   for(let [at,l,Y] of [[2176.45,x,y],[2180.13,x,y+h]])along(l,Y,l+w,Y,E(t,at,at+.87),W,3.3,win(t,at,2184.76,.80))
   for(let [at,Y] of [[2186.43,yQ],[2188.76,yH]])along(x+dx*2,Y,x,Y,E(t,at,at+1.34),G,4,u)
   for(let [at,Y] of [[2206.44,yQ],[2207.52,yE]])along(x+dx*2,Y,x+dx*3,Y,E(t,at,at+.69),C,4,v)
   for(let [at,Y] of [[2220.27,yE],[2220.55,yH]])along(x+dx*2,Y,x+dx*3,Y,E(t,at,at+.44),Y,4,q)
   if(go){
     const hi=1-E(t,2215.33,2218.12)
     scope(hi,()=>{
       const left=x+dx*1.5,right=left+dx
       along(left+69,(yQ+yH)/2,right-72,(yQ+yE)/2,E(t,2203.94,2206.61),G,4,1,16)
     })
   }
 })
 const q2=E(t,2206.11,2207.89)
 const yu=441-174*E(t,2208.38,2211.13)
 const x0=1499
 if(t>=2200.09&&t<2237.40){
   const settle=E(t,2231.11,2237.01)
   const x=mix(x0,891,settle),Y0=mix(yu,425,settle)
   writeBits(t,'01',x-37.17*q2,Y0,118,2201.31,2203.78,.63)
   mark('bit0',x+74.34,Y0,118,t,2206.08,2207.84)
   scope(1-E(t,2228.45,2231.03),()=>{
     along(x0-204,yu+78,x0+204,yu+78,E(t,2209.17,2210.84),G,10)
     along(x0-204,yu+138,x0,yu+138,E(t,2210.89,2212.10),C,10)
     along(x0,yu+138,x0+204,yu+138,E(t,2219.79,2220.87),Y,10,q)
     const tick=win(t,2218.89,2223.86,.50)
     along(x0,yu+62,x0,yu+162,E(t,2218.80,2219.41),W,3,tick)
     // Only the nested lengths are significant here. There is no invented extension.
     for(let j=0;j<7;j++){
       const a=2221.53+j*.219
       const y=yu+195+j*46
       const l=x0-204
       along(l,y,l+204/2**(j+1),y,E(t,a,a+.20),C,8)
     }
   })
 }
}
function file(t){
 const m=E(t,2258.36,2263.54)
 const join=E(t,2305.63,2307.36)
 const y=425-157*m
 const x=891-377*m-125*join
 const size=118-14*m-18*join
 const tip=x-.99*size
 const s=win(t,2241.02,2257.96,1.22)

 const a=1-E(t,2318.78,2323.01)
 scope(a,()=>{
  if(t>=2237.4)writeBits(t,'010',x,y,size,-1,0,.63)
  const point=E(t,2239.07,2241.04)
  if(point>0)disk(x-1.26*size,y+.30*size,11*point,G)
  const u=x+1.26*size
  mark('dots',u+56*(1-m),y+.28*size,77,t,2236.79,2238.91,1-E(t,2261.81,2263.26))
  letters('binary point',tip-174,244,55,G,t,2241.38,2243.93,s)
  along(tip-160,293,x-1.33*size,y+.09*size,E(t,2241.05,2242.53),G,3.8,s,16)
  scope(win(t,2245.06,2259.71,1.47),()=>{
    brace(986,523,467,38,C,E(t,2245.39,2247.36))
    letters('binary expansion',960,637,68,C,t,2247.97,2250.11)
    letters('of a real number',960,736,65,W,t,2250.30,2252.39)
  })
  if(t<2259.17)return
  const pos=mix(960,580,join)
  letters('A 1 Mbyte file',pos,121,69,W,t,2260.88,2264.58)
  const left=x-.98*size,right=1599-715*join
  writeBits(t,'00',x+1.575*size,y,size,[2266.12,2266.53],.39,.63)
  for(let j=0;j<4;j++){
    const aa=2267.12+j*.32
    const xx=mix(x+2.81*size,right-55,j/3)
    mark('dots',xx,y+.26*size,68-26*join,t,aa,aa+.53)
  }
  const yy=373
  along(left,yy,right,yy,E(t,2269.18,2272.13),G,4.8,1,20)
  along(left+41,yy,left,yy,E(t,2269.72,2270.46),G,4.8,1,20)
  mark('dNbits',pos-71,466,80,t,2272.16,2275.07)
  letters('bits',pos+159,466,66,G,t,2275.05,2276.56)
  if(join>0){
    const l=1024,r=1683,xx=1353
    letters('1 Mbyte',xx,121,69,W,t,2305.97,2308.65)
    mark('plus',960,121,76,t,2307.01,2307.62)
    for(let j=0;j<6;j++)mark('dots',l+62+j*109,290,58,t,2307.05+j*.31,2307.65+j*.31)
    along(l,yy,r,yy,E(t,2307.30,2309.04),G,4.8,1,20)
    along(l+42,yy,l,yy,E(t,2307.40,2307.75),G,4.8,1,20)
    mark('dNbits',xx-71,466,80,t,2307.40,2309.14)
    letters('bits',xx+159,466,66,G,t,2309.07,2309.66)
  }
  const pref=win(t,2265.19,2268.96,.48)
  slant(x,y+.59*size,size*1.79,t,2265.05,2266.06,C,pref)
  const first=win(t,2278.04,2288.63,.89)
  scope(first,()=>{
    slant(960,529,431,t,2281.95,2284.30,G)
    letters('a single real number',960,677,80,W,t,2279.80,2281.94)
  })
  letters('defines a',723,621,70,W,t,2290.14,2293.00)
  letters('real number',1058,621,70,C,t,2293.00,2296.60)
  letters('to',1303,621,70,W,t,2296.49,2297.46)
  mark('dAbout',515,748,67,t,2297.32,2298.02)
  mark('dTwo',616,748,73,t,2298.03,2298.67)
  letters('million',767,748,68,G,t,2298.61,2300.87)
  letters('decimal places',1123,748,68,W,t,2300.80,2305.84)

  scope(1-E(t,2311.57,2313.42),()=>{
    mark('plus',1444,748,62,t,2309.04,2309.59)
    mark('dTwo',1522,748,73,t,2309.65,2310.09)
    letters('million',1666,748,68,G,t,2310.02,2311.38)
  })
  slant(1058,680,394,t,2314.09,2316.71,C)
 })
}
function draw(t){
 if(t<2133.85)open(t)
 if(t>=2119.09&&t<2170.63)sentence(t)
 if(t>=2147.11&&t<2202.41)examples(t)
 if(t>=2169.12&&t<2237.41)market(t)
 if(t>=2236.79&&t<2323.01){const q=E(t,2316.94,2320.15);slip(960-478*q,442,1-.52*q,()=>file(t))}
}
module.exports={init,draw,shelf}
