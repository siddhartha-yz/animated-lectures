// Return to the ceiling-log formula MacKay wrote at 761 and 794. The classroom's rough
// sizes stay rough. In particular we never show the spoken slip ceil(2^500)=500.
'use strict'
const {c,W,C,Y,R,V,G,T,B,K,E,win,mix,scope,arc,ink,at,row,mark,along,line,slant,box,brace,label,stroke,hand,rgb}=require('./cInk.cjs')
const {say,local}=require('./a-pen.cjs')
const bag=require('./d-bag.cjs')
const {card,faces,short,inBag,sack,digits}=bag
function operation(t,x,y,un=false){
 const col=un?G:C,s=1.16
 const base=un?2783.88:2779.08,finish=un?2787.90:2783.00
 const width=un?625:521
 const q=x-s*width/2,y0=y-45*s
 if(un)hand('un',q+52*s,y,s,t,base,base+.74,col)
 let u=q+(un?108:0)*s,start=base+(un?.76:0)
 local(u,y0,s,()=>ink('M35 39 C24 19 2 42 3 60 C4 82 29 78 44 62',col,5.65,E(t,start,start+.35)))
 hand('ompressor',u+277*s,y,s,t,start+.28,finish,col)
}
function count(t,omitCards=false){
 const set=E(t,2732.35,2735.89),proof=E(t,2737.74,2741.67),change=E(t,2751.82,2754.48)
 const zoom=E(t,2760.94,2764.97)
 const a=1-E(t,2760.85,2762.88)
 if(a>0){
  scope(a,()=>{
   const s=.89-.1*set
   inBag(t,517,493-122*set,s,0)
   row(t,517,754,81,[['dS',2732.32,2733.42],['approx',2733.17,2734.23],
     [change<.5?'dPow500':'dPow530',change<.5?2734.01:2753.01,change<.5?2735.93:2754.48,change<.5?1-E(t,2751.41,2753.09):1]],.26)
  })
 }
 // Keep the written side of the ticket still and widen L to his earlier expression.
 const move=E(t,2762.92,2767.57)
 const x=1397,y=mix(238,413,move),w=783
 if(!omitCards)card(t,x,y,w,1,faces[0],short)
 scope(a,()=>{
   const dy=y+144
   for(let sign of [1,-1])along(x,dy,x+sign*221,dy,1,G,4,1,15)
   const ly=dy+94+proof*22,lx=x-proof*246
   mark('dname',lx,ly,78)
   mark('eq',lx+106,ly,68,t,2740.21,2741.34)
   mark('dceil',lx+201,ly,94,t,2741.38,2742.09)
   mark('dlog',lx+307,ly,74,t,2742.12,2743.34)
   mark('dS',lx+437,ly,80,t,2743.41,2744.68)
   mark('dfloor',lx+521,ly,94,t,2744.72,2745.61)
   const at=E(t,2745.91,2748.54)
   if(at>0){
      row(t,1397,692,82,[['approx',2746.11,2747.66],[t<2755.01?'d500':'d530',t<2755.01?2748.01:2755.32,t<2755.01?2749.41:2757.58,1-win(t,2753.90,2755.39,.7)]],.23)
      say('bits long',1397,806,58,W,t,2757.92,2760.52)
   }
 })
 if(t>2761.21){
   // The front comes back out of the previous explanation, in the same colours and at the same scale.
   const d=E(t,2762.81,2765.64),b=E(t,2764.01,2767.23)
   scope(d,()=>{
    if(!omitCards)card(t,523,413,783,0,faces[0],short,{shape:d})
    mark('dfile',523,253,91,t,2763.33,2765.47)
    for(let sign of [1,-1])along(523,562,523+sign*298,562,E(t,2767.05,2769.96),C,4,1,16)
    mark('dlength',471,687,82,t,2767.46,2770.06)
    say('bits',668,687,67,W,t,2769.66,2771.06)
   })
   for(let sign of [1,-1])along(1397,562,1397+sign*207,562,E(t,2771.32,2772.87),G,4,1,16)
   scope(E(t,2771.32,2772.65),()=>mark('dname',1397,253,88))
   mark('approx',1178,687,68,t,2772.26,2773.15)
   mark('d530',1350,687,82,t,2772.91,2774)
   say('bits',1525,687,67,W,t,2774.02,2775.04)
 }
}
function caps(t,a=1){
 scope(a,()=>{operation(t,462,119,false);operation(t,1455,119,true)})
}
function lookup(t){
 const z=E(t,2776.48,2781.94)
 if(z<1)scope(1-E(t,2776.48,2779.18),()=>count(2776.16,true))
 if(t<2798){const f=1-E(t,2794.83,2797.18)
   scope(f,()=>{for(let i=0;i<2;i++)card(t,mix(i?1397:523,i?1558:362,z),mix(413,455,z),mix(783,548,z),i)})
 }
 caps(t)
 const g=E(t,2794.92,2797.39)
 // Real lookup in both directions. The same card remains visible as it is turned.
 const inX=E(t,2802.23,2805.53),to=E(t,2807.13,2811.4),
  lift=E(t,2814.32,2817.58),stow=E(t,2817.86,2820.95),ask=E(t,2822.93,2826.49),
  unzip=E(t,2833.93,2837.73),back=E(t,2841.02,2844.04)
 const late=E(t,2848.84,2852.73),lower=78*late
 scope(z,()=>{
  const ready=E(t,2797.04,2799.62)
  const bagScale=.602,cy=489+lower
  if(t<2798.93){
    const dir=E(t,2783.72,2787.88)
    along(673,371,1214,371,E(t,2780.77,2783.69),C,5,1-E(t,2792.17,2795.00),21)
    along(1214,554,673,554,dir,G,5,1-E(t,2792.17,2795.00),21)

  }
  const tx=960
  if(g>0)scope(g,()=>{
    inBag(t,tx,cy,bagScale,0,0,E(t,2836.06,2838.05)-E(t,2843.41,2845.12))
    const roll=E(t,2815.42,2816.95)-E(t,2841.38,2842.96)
    const sel=win(t,2809.06,2815.5,.7)
    const xx=956+600*(stow-unzip)-600*back
    let off=E(t,2814.43,2815.93)-E(t,2817.68,2820.87)+E(t,2837.71,2840.13)-E(t,2841.63,2844.21)
    const yy=cy-45-213*off+45*(stow-unzip+back),sz=383+64*off+171*(stow-unzip+back)
    if(t<2849.62){
     scope(1-E(t,2848.48,2849.62),()=>{
      card(t,xx,yy,sz,roll,faces[0],short,{rotate:-.073*(1-lift)})
      if(sel>0)slant(958,cy+12,282,t,2809.01,2811.35,Y,sel)
     })
    }
    if(t>=2848.50)scope(E(t,2848.50,2850.99),()=>card(t,956,cy-45,380,0,faces[0],short,{rotate:-.074}))
  })
  // Read the same prefix on input and on the prospective ticket.
  const j=E(t,2800.99,2804.29),hide=E(t,2814.68,2819.91)
  scope(j*(1-hide),()=>{
    card(t,363,488,553,0,faces[0],short,{shape:j,fa:2802.18,fb:2805.43})
    mark('dfile',363,328,77,t,2803.55,2805.74)
    along(664,485,754,445,to,C,4,1,15)
    slant(363,598,375,t,2808.25,2810.28,Y,win(t,2808.25,2815.83,.68))
  })
  scope(win(t,2811.12,2817.95,1.42),()=>mark('p99',961,804,72,t,2812.51,2813.61))
  scope(win(t,2818.84,2835.91,1.68),()=>{
    mark('dname',1555,321,77,t,2819.06,2820.53)
    slant(1556,595,316,t,2828.44,2831.4,G)
    say('zipped file',1555,692,61,G,t,2828.13,2830.01)
  })
  const scan=win(t,2836.37,2841.8,.45)
  if(scan>0){
   // Check one other label, then the matching one. Do not make up unshown bits.
   const u=E(t,2838.73,2840.04)
   along(585,cy+22-281*u,721,cy+22-281*u,scan,Y,4,scan,17)
   slant(956,cy-213,231,t,2840.07,2840.96,G,scan)
  }
  scope(win(t,2842.38,2849.81,1.53),()=>{
   mark('dfile',362,323,78,t,2843.02,2844.37)
   say('uncompressed file',357,668,58,C,t,2843.44,2845.70)
  })
 })
}
function draw(t){if(t<2726.66)bag.draw(t);else if(t<2776.48)count(t);else lookup(t)}
module.exports={draw,count,caps,lookup,operation}
