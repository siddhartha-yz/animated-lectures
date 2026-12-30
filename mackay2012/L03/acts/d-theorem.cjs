// Source coding, L03 slides 51–54, and the 21 full printed rows on slide 53.
// The classroom diagram and the approximation in it are kept apart from the numerical checks.
'use strict'
const {createCanvas}=require('@napi-rs/canvas')
const {c,W,C,Y,R,V,G,B,E,win,mix,scope,ink,row,load,mark,at,along,line,slant,label,layout,book,stroke,box}=require('./cInk.cjs')
const {say,local,poly,hand}=require('./a-pen.cjs')
const {lookup,caps,operation}=require('./d-names.cjs')
const {sack,card,inBag}=require('./d-bag.cjs')
const series=require('./d-series.cjs'),coin=require('./a-coin.cjs')
const M=String.raw
let file
async function init(){
 await load({
  nine9:[M`99.9\%`,G],smallN:[M`\sqrt{N}`,Y],hX:[M`H(X)`,V],star:[M`\ast`,Y],
  ex1:['5.22',C],ex2:['5.26',G],ex3:['5.27',V],read:['1\\text{--}6',Y],
  longFile:[M`10{,}000`,C],prob01:['0.01',Y],dsX:['X',C],sdleft:[M`-2\,\sigma`,Y],sdright:[M`+2\,\sigma`,Y],
  bid:[M`2^{500}`,Y],dv1:['1',Y],dv0:['0',C],dotss:M`\cdots`
 })
 // Like the initial file, this is built solely from the typeset 0 and 1.
 if(file)return
 file=createCanvas(1440,714)
 const g=file.getContext('2d')
 for(let [i,v] of [...coin.bits.slice(0,21).join('')].entries()){
   const q=book.get('ck3_d'+v),w=q.w*33,h=q.h*33
   g.drawImage(q.plane,(i%60+.5)*24-w/2,(Math.floor(i/60)+.5)*34-h/2,w,h)
 }
}
function success(t,x,y,sz=79){
 const shape=win(t,2861.12,2876.26,.71)
 const p=E(t,2859.72,2861.27)
 const shift=E(t,2861.1,2862.24)
 const u=E(t,2875.97,2878.35)
 scope(1-u,()=>{
   const dy=y
   mark('p99',x-364,dy,sz,t,2852.21,2854.9,1-shape)
   mark('nine9',x-374,dy,sz*.94,t,2861.21,2862.98,shape)
   say('chance of working',x+153,dy,sz*.834,W,t,2854.91,2858.57)
   slant(x-364,dy+71,221,t,2859.73,2860.52,G,win(t,2859.73,2861.43,.41))
 })
}
function confidence(t){

 if(t<2857.05)scope(1-E(t,2853.65,2856.88),()=>lookup(t))
 if(t>2853.65)scope(E(t,2853.65,2856.88)*(1-E(t,2875.42,2878.11)),()=>caps(t))
 success(t,960,321)
 if(t>=2860.4&&t<2882.36){
   let f=win(t,2860.61,2882.13,1.62),b=E(t,2863.17,2865.92)
   scope(f,()=>{
    // Refer back to his normal approximation. Widen on the right while he says "fattening".
    const X=z=>960+145*z,Yc=z=>639-162*Math.exp(-.5*z*z)
    along(335,639,1584,639,E(t,2860.88,2862.63),W,3.5,1,12)
    let m=mix(2.3,3.09,b)
    c.beginPath();c.moveTo(X(-4.12),639)
    for(let i=0;i<=215;i++){let z=mix(-4.12,m,i/215);c.lineTo(X(z),Yc(z))}
    c.lineTo(X(m),639);c.closePath();c.fillStyle='#075F64';c.fill()
    poly(v=>{let z=mix(-4.18,4.18,v);return [X(z),Yc(z)]},200,C,4.1)
    for(let sign of [1,-1])along(X(sign*2.3),626,X(sign*2.3),651,1,W,3)
    along(X(m),639,X(m),554,1,G,5)
    along(X(0),452,X(0),645,1,Y,2.7)
    row(t,960,773,67,[['d500',2869.18,2869.92],['plus',2869.94,2870.64],['smallN',2872.41,2874.4],['cor1',2874.21,2875.51]],.22)
   })
 }
}
function entropy(t){
 const rise=E(t,2894.54,2897.31),slide=E(t,2917.11,2921.42)
 let dy=mix(502,579,rise)-225*slide,dx=960
 const handoff=E(t,2877.76,2879.52)
 if(t>=2877.72&&slide<1)scope((1-E(t,2916.62,2918.46))*handoff,()=>{
   const top=E(t,2895.04,2901.11)
   const a=E(t,2883.61,2886.32)
   const leave=E(t,2891.12,2894.26)
   if(leave<1)scope(1-leave,()=>{
     mark('lectureN',600,278,83,t,2878.57,2879.66)
     say('outcomes',834,278,72,W,t,2879.51,2880.72)
     along(1207,278,1074,278,E(t,2880.04,2880.91),W,4,1,15)
     if(t>2880.26)scope(E(t,2880.26,2881.52),()=>coin.coin(1344,278,83,3*E(t,2880.38,2882.92)))
   })
   const writing=E(t,2894.73,2896.99)
   say('Can compress the outcome into',960,350,65,W,t,2894.94,2901.98)
   mark('p99',590,140,71,t,2892.07,2894.63)
   say('chance of working',1116,140,61,W,t,2892.33,2895.63)
  })
 if(t>2881.15){
   const visible=1-E(t,2917.41,2919.55)
   const newX=E(t,2917.78,2921.02)
   const x0=mix(450,601,newX)
   at('approx',x0,dy,92,t,2883.52,2884.63)
   at('lectureN',x0+138,dy,106,t,2884.59,2885.83)
   // Preserve H and the parentheses as the concrete coin becomes the source X.
   const atoms=layout(x0+228,dy,94,[['dHH',2886.11,2887.07],['dOpen',2887.12,2887.62],['d09',2887.7,2888.84],['comma',2888.83,2889.07],['d01',2889.04,2889.94],['dShut',2889.92,2890.37]],.061,0)
   const target=layout(x0+228,dy,94,['dHH','dOpen','dsX','dShut'],.061,0)
   for(let [j,p] of atoms.entries()){
     const u=j===5?mix(p.x,target[3].x,newX):p.x
     at(p.k,u,dy,p.size,t,p.a,p.b,j>1&&j<5?1-E(t,2917.33,2918.85):1)
   }
   mark('star',1208,dy-75,53,t,2905.55,2906.83,visible)
   at('dsX',target[2].x,dy,94,t,2918.76,2920.61)
   say('bits',mix(1328,1265,newX),dy,83,W,t,2890.32,2891.82)
   slant(865,dy+110,773,t,2902.4,2904.65,Y,win(t,2902.35,2905.81,.58))
   const foot=win(t,2906.88,2918.51,.96)
   scope(foot,()=>{
    mark('star',450,800,48,t,2906.78,2907.46)
    say('Batteries not included.',746,800,49,W,t,2907.68,2909.23)
    say('Conditions apply.',1224,800,49,W,t,2909.24,2910.71)
    mark('smallN',1545,800,63,t,2910.78,2912.15)
   })
 }
}
// Trace the lecturer's double-ended arrow over the ticket counts and show which mass he points to.
// This is the approximate two-sigma sketch, not a new finite-length definition.
function typical(t){
 const rise=E(t,2945.12,2948.68),thm=1-E(t,2945.15,2947.54)
 if(thm>0)scope(thm,()=>{
   say('Source coding theorem',960,122,75,C,t,2920.64,2922.67)
   entropy(t)
   say('counting the',726,580,66,W,t,2927.05,2928.26)
   say('typical set',1104,580,69,Y,t,2928.09,2929.61)
   slant(1104,651,324,t,2929.62,2930.51,Y)
   say('Chapter 4',960,769,62,G,t,2938.44,2940.17)
 })
 if(rise>0)scope(rise,()=>{
   let left=E(t,2950.43,2954.62),right=E(t,2958.69,2961.24)
   const base=719,dx=182,H=281,xx=z=>960+dx*z,yy=z=>base-H*Math.exp(-.5*z*z)
   const A=series.complete(2292,139)
   const mid=A[8].x,stop=A[14].x
   // The count of 100 is not geometrically halfway through the printed expression.
   // The left arrow points at the ellipsis; the right to the term with 120 ones.
   along(mid,258,A[6].x,258,left,Y,4.2,1,16)
   along(mid,258,stop,258,right,Y,4.2,1,16)
   along(mid,241,mid,275,E(t,2949.72,2950.65),Y,3.8)
   const plot=E(t,2951.62,2955.4)
   if(plot>0){
    along(xx(-4.23),base,xx(4.23),base,plot,W,3.1,1,16)
    mark('r',1796,base,57,t,2954.6,2955.29)
    const a=E(t,2956.23,2958.65),b=E(t,2958.97,2960.52)
    if(a>0){
     c.beginPath();c.moveTo(xx(-2*a),base)
     for(let i=0;i<=100;i++){const z=mix(-2*a,2*b,i/100);c.lineTo(xx(z),yy(z))}
     c.lineTo(xx(2*b),base);c.closePath();c.fillStyle='#165857';c.fill()
    }
    poly(p=>{let z=mix(-4.14,4.14,p);return [xx(z),yy(z)]},200,C,4.8,1,plot)
    along(960,base,960,yy(0),plot,W,2.6)
    mark('mean',960,784,58,t,2954.21,2954.91)
    for(const j of [-1,1]){
     const x=xx(j*2),at=j<0?2956.07:2958.94
     along(x,base+9,x,yy(j*2)-15,E(t,at,at+1.3),Y,4)
     mark(j<0?'sdleft':'sdright',x,784,54,t,at+.64,at+1.95)
    }
    say('typical set',960,352,58,Y,t,2961.04,2964.71)
    slant(960,398,310,t,2964.76,2965.54,Y)
   }
 })
}
function practical(t){
 const move=E(t,2986.67,2989.84),up=E(t,2999.21,3004.83)
 scope(1-E(t,3012.64,3014.15),()=>{
   const exit=E(t,3010.77,3012.34)
   const scale=mix(.87,.553,move)*(1-.38*exit),x=mix(960,533,move),y=mix(526,445,move)+93*up+171*exit
   {
   let a=E(t,2977.34,2980.61)
   if(a>0){c.save();c.beginPath();c.rect(0,0,1920*a,892);c.clip()
     local(x,y,scale,()=>c.drawImage(file,-720,-357))
     c.restore()}
  }
   say('practically?',x,mix(131,120,move),80,R,t,2983.17,2985.53,1-E(t,2994.53,2997.43))
   if(t>=2988.38){
    const a=1-up
    mark('bid',1414,174+105*up,96,t,2989.99,2991.68,a)
    const v=E(t,2991.2,2994.61)
    scope(v,()=>inBag(t,1414,535+166*exit,.735-.24*exit,-1,0,0))
    slant(1414,260,304,t,2995.21,2996.38,Y,1-up)
    scope(up,()=>row(t,956,141,69,[['lectureN',3001.38,3002.67],['hX',3003.35,3005.74]],.16))
   }
 })
}
function project(t){
 const more=E(t,3048.72,3051.23),slide=E(t,3018.44,3023.84)
 const lower=E(t,3036.16,3039.82)
 // Compression/decompression arrows are recalled from the bag. Never replace the new project
 // with a made-up 10,000-bit data file or a worked answer.
 let y=278-97*slide-56*more
 scope(E(t,3011.76,3013.48),()=>{
  const cols=[C,G],names=['compressor','uncompressor']
  if(t<3025.84)scope(1-E(t,3023.21,3025.84),()=>{
    card(t,513,465,684,0)
    card(t,1407,465,684,1)
    along(878,465,1053,465,E(t,3012.18,3014.48),W,4,1,15)
  })
  for(const i of [0,1]){
   const x=i===0?492:1428
   if(t>3019.27+i*1.16)operation(2779.08+i*4.8+(t-3019.27-i*1.16)*1.73,x,y,i===1)
  }
  along(757,y+97,1167,y+97,E(t,3021.15,3023.39),C,3.9,1,19)
  along(1167,y+133,757,y+133,E(t,3023.01,3024.93),G,3.9,1,19)
  row(t,538,462-more*118,83,[['dN',3027.12,3028.17],['eq',3028.17,3028.66],['longFile',3028.51,3029.93]],.22)
  row(t,1372,462-more*118,83,[['dF',3032.48,3033.25],['eq',3033.25,3033.78],['prob01',3033.77,3035.93]],.23)
  say('Implement',585,673-more*154,65,C,t,3037.36,3039.83)
  say('and/or',957,673-more*154,60,W,t,3040.92,3041.89)
  say('estimate',1305,673-more*154,65,G,t,3041.86,3043.45)
  say('Exercises',579,663,55,W,t,3050.06,3051.51)
  row(t,1207,663,55,[['ex1',3050.64,3051.31],['ex2',3051.12,3051.79],['ex3',3051.67,3052.29]],.71)
  say('Chapters',579,786,55,W,t,3052.46,3053.21)
  mark('read',1207,786,55,t,3053.21,3054.26)
 })
}
function draw(t){
 if(t<2882.24)confidence(t)
 if(t>=2877.73&&t<2920.64)entropy(t)
 if(t>=2920.64&&t<2980.62){
    const w=1920*E(t,2976.94,2980.53)
    c.save();c.beginPath();c.rect(w,0,1920-w,893);c.clip();typical(t);c.restore()
  }
 if(t>=2977.52&&t<3014.17)practical(t)
 if(t>=3012.08)project(t)
}
module.exports={init,draw}
