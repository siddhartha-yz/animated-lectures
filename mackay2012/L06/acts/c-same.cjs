'use strict'
const S=require('./c-kit.cjs'),{matrix}=require('./c-joint.cjs')
const {E,mix,win,scope,letters,label,row,dot,rule,underline,under,ink,wrap,face,pair,card,trio,prefs,marks,values,vote,brace,C,W,G,R,V,Y,O,T,B,c,arc,layout,paint,slide}=S
// In the recording the actual reverse flashes up only now. The result of
// that single draw is not offered as the proof.
function actual(t){
 const m=E(t,2115.69,2116.64),grow=E(t,2116.21,2117.33)
 const turn=E(t,2117.40,2118.10)
 const back=E(t,2121.73,2124.78)
 const x=mix(mix(935,960,grow),432,back)
 const y=mix(437,313,back)
 const f=win(t,2117.25,2119.04,.47)
 card(x,y-68*f,mix(mix(.60,1.95,grow),1.39,back),'W','W',turn,{spin:-.11*f,alpha:m})
 scope(1-E(t,2122.69,2124.62),()=>{
   letters('reverse',960,727,76,C,t,2117.55,2119.44)
 })
 for(let i=1;i<3;i++){
   const b=2122.37+.65*i
   const q=E(t,b,b+1.88)
   const key=prefs[i]
   const d=arc([960,495],[432+528*i,313],q,94*(2*i-3))
   card(...d,1.39,key[0],key[1],0,{spin:.29*(1-q),alpha:q})
 }
}
function rethink(t){
 const first=E(t,2130.14,2132.48),same=1-E(t,2134.62,2137.32)
 const p=layout(960,651,94,[['pr',2125.71,2126.91],['hov',2126.86,2128.09],['eq',2127.92,2128.62],['cW',2128.54,2129.40],['rt',2129.11,2129.78]],.16)
 const q=layout(960,651,94,[['pr'],['htail',2131.75,2132.86],['eq',2132.64,2133.41],['hhead',2133.20,2134.73],['rt']],.18)
 scope(same,()=>{
   for(let j=0;j<5;j++){
    const z=slide(p[j],q[j],first)
    if(j===0||j===4)paint(t,[z])
    else{
      scope(1-E(t,2130.13,2131.68),()=>paint(t,[p[j]]))
      scope(first,()=>paint(t,[q[j]]))
    }
   }
 })
}
function equality(t){
 const v=E(t,2144.77,2148.68)
 const w=E(t,2165.21,2171.56)
 const away=E(t,2187.45,2192.20)
 const q=win(t,2135.83,2138.57,.73)
 const x=mix(960,1370,away)
 const gap=mix(528-101*v+115*w,257,away)
 const y=mix(313-137*v+70*w,246,away)
 const scale=1.39-.41*v+.23*w-.48*away
 const up=E(t,2174.47,2176.31)
 for(let i=0;i<3;i++){
   const z=432+528*i,X=x+(i-1)*gap
   const a=[2138.28,2139.96,2141.36][i],b=a+.83
   const turn=E(t,a,b)+up
   const peak=win(t,a-.18,b+.41,.38)
   const key=prefs[i]
   const spin=(i-1)*q*.23
   const tilt=Math.sin((t-2135.43)*7.9+i*.97)*.63*q
   card(X,y-68*peak,scale,key[0],key[1],(i===0?1:0)+turn,{spin,pitch:tilt})
   if(t>a+.31){
    const sym=i===2?'nr':'sr'
    const grey=1-E(t,2166.84,2169.98)
    const s=mix(102,74,v)
    const Y0=y+240-49*v
    scope(grey,()=>row(t,X,Y0,s,[
      ['c'+key[0],a+.08,a+.56],[sym,a+.36,a+.83],['c'+key[1],a+.79,b+.60]
    ],.16))
   }
 }
 if(t<2148.63)scope(1-v,()=>{
   brace(696,648,921,32,G,E(t,2142.43,2143.33))
   dot('a23',696,776,107,t,2142.86,2144.67)
 })
}
function symmetry(t){
 const u=E(t,2163.54,2167.25)
 if(u>=1)return
 scope(1-u,()=>{
  for(let i=0;i<2;i++){
   const color=i?'cB':'cW'
   const a=i?2151.14:2147.44
   const y=564+165*i
   const q=row(t,960,y,78,[
    ['pr',a+.51,a+.89],['htail',a+1.29,a+1.98],['eq',a+2.05,a+2.41],[color,a+2.16,a+2.82],
    ['slash',a+.21,a+.91],['hhead',a,a+.74],['eq',a+.47,a+1.00],[color,a+.61,a+1.26],
    ['rt',a+1.14,a+1.85],['eq',a+1.27,a+1.97],['a23',a+1.56,a+2.39]
   ],.14)
   under(t,q[10],a+2.27,a+3.14,G,.78,win(t,2158.59+i*.51,2164.35,.77))
  }
 })
}
function variables(t){
 const shift=E(t,2187.45,2192.20)
 const x=mix(960,1370,shift)
 const rise=E(t,2169.72,2172.98)
 const w=mix(1271,676,shift)
 const y=mix(544,471,shift)
 if(t>2169.38)brace(x,y-105,w,36,C,rise)
 letters('which card?',x,y,71,C,t,2172.42,2174.24)

 letters('which way up?',x,y+147,71,Y,t,2174.39,2176.41)
 underline(t,x,y+220,426,2176.32,2177.74,Y,3.6,win(t,2176.32,2180.04,.73))
 if(t<2189.14){
   const v=win(t,2182.99,2188.54,.81)
   underline(t,x,y+56,355,2183.19,2184.17,C,4.1,v)
   underline(t,x,y+205,433,2184.04,2185.24,Y,4.1,v)
 }
 if(t>2188.54){
  scope(E(t,2190.47,2193.06),()=>matrix(2069.84))

  const q=row(t,x,768,93,[['p',2196.28,2197.47],['eq',2197.46,2198.79],['a23',2198.64,2200.01]],.24)
  under(t,q[2],2200.06,2201.72,G,.72)
 }
}
function draw(t){
 if(t<2135.24)actual(t)
 else equality(t)
 if(t>2124.9&&t<2137.39)rethink(t)
 if(t>2147.03&&t<2167.28)symmetry(t)
 if(t>2168.99)variables(t)
}
module.exports={draw}
