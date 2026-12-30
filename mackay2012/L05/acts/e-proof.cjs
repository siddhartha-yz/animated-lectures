// MacKay L05 pp.34–36. The interval columns and the successive board
// products share their inks. The dyadic drawing starts with a snug cell,
// then opens a gap at both ends, so neither half of the old cell fits.
const S=require('./ink.cjs'),F=require('./d-english.cjs'),Q=require('./c-oracle.cjs')
const {c,W,C,G,Y,V,R,O,scope,win,E,mix,letters,mark,paint,layout,move,row,box,along,slant,slip,hand,brace,curve,tip}=S
const edge='#90BBD3', T=String.raw
async function init(){
 await S.init({
   dBit0:['0',V],dBit1:['1',G],
   eLen:[T`\ell(x_1,\ldots,x_N)`,G],eP:[T`P(x_1,\ldots,x_N)`,V],
   eLog:[T`\log_2`,W],e2:['2',Y],ePlus:['+',Y],eN:['N',R],eBad:['1',R],
   eP1:[T`P(x_1)`,C],eP2:[T`P(x_2\!\mid\!x_1)`,G],eP12:[T`P(x_1,x_2)`,G],
   eP3:[T`P(x_3\!\mid\!x_1,x_2)`,V],eP123:[T`P(x_1,x_2,x_3)`,V],
   eLL:[T`\ell`,G], ePr:['P',V], eRp:[T`\frac{1}{P}`,V],
   eHalf:[T`\tfrac12`,G], eQuarter:[T`\tfrac14`,G],
   eDivide:[T`\div 2`,G],eTimes:[T`\times4`,Y],eOne4:[T`\frac{P}{4}`,V]
 })
 await Q.init()
}
function intro(t){
 const keep=1-E(t,3040.31,3046.17)
 if(keep>0)scope(keep,()=>{
   c.beginPath();c.rect(800,0,1120,440);c.rect(0,440,1920,448);c.clip()
   F.receiver(3037.46)
 })
 const p=E(t,3045.05,3050.35), re=E(t,3065.48,3073.33)
 scope(1-E(t,3069.74,3073.76),()=>{
   slip(mix(471,926,p)-421*re,mix(198,394,p)+46*re,1+.58*p-.69*re,()=>{
     F.binary(t,'1100111',471,198,90,3017,{d:.31,spacing:.70})
     mark('dots',737,225,61)
     slant(484,267,550,t,3042.48,3045.11,G)
   },471,198)
 })
 const good=1-E(t,3099.78,3103.16)
 scope(good,()=>{
   hand('almost optimal',960,676,1.00,t,3052.87,3056.85,Y)
   slant(1154,743,393,t,3056.97,3057.77,Y)
 })
}
function bound(t,x=960,y=441,s=1){
 // The bar is a separate stroke, drawn between 1 and P in the footage.
 slip(x,y,s,()=>{
   mark('eLen',452,441,91,t,3073.04,3079.12)
   mark('le',769,441,91,t,3079.25,3080.54)
   mark('eLog',942,444,88,t,3080.69,3082.04)
   mark('one',1298,376,77,t,3082.03,3082.67)
   along(1073,441,1523,441,E(t,3082.66,3083.47),W,5)
   mark('eP',1298,507,71,t,3083.51,3088.17)
   mark('ePlus',1614,441,85,t,3088.47,3089.63)
   mark('e2',1713,441,93,t,3089.72,3090.97)
   slant(1664,511,178,t,3094.43,3095.72,Y,win(t,3094.36,3104.32,.65))
   slant(1664,511,178,t,3120.21,3121.10,Y,win(t,3120.06,3130.76,.8))
 },960,441)
}
function theorem(t){
 const u=E(t,3101.02,3105.34)
 scope(1-E(t,3135.66,3138.72),()=>{
   letters('length of that binary string',960,182-87*u,78-23*u,W,t,3057.05,3068.83)
   bound(t,960,441-208*u,1-.19*u)
 })
 if(t<3103.45)return
 const clear=1-E(t,3127.49,3130.74)
 scope(clear,()=>{
   const pack=E(t,3110.87,3114.82)
   const x=mix(956,387,pack)
   letters('symbol codes',x,446,62,W,t,3103.75,3106.01)
   const xs=layout(x,586,77,[['L',3106.19,3108.11],['minus',3108.91,3109.44],['H',3109.41,3111.16],['lt',3109.59,3110.50],['eBad',3110.41,3111.39]],.19)
   paint(t,xs)
   const many=E(t,3113.74,3117.54)
   if(t>3111.44){
     const pos=layout(1238,586,75,[['N',3114.31,3115.09],['lp',3114.82,3115.09],'L','minus','H',['rp',3115.33,3115.75],['lt',3115.82,3116.46],['eN',3116.43,3117.38]],.17)
     paint(t,[pos[0],pos[1],pos[5],pos[6],pos[7]])
     for(let j=0;j<3;j++){
        const a=3113.13,v=E(t,a,a+1.23)
        if(v<=0)continue
        const p=move(xs[j],pos[j+2],E(v,.21,1))
        paint(t,[{...p,y:p.y-74*E(v,0,.20)*(1-E(v,.66,1)),u:E(v,.10,.26)}])
     }
     letters('characters',1307,445,57,W,t,3114.83,3116.54)
     mark('N',1120,445,63,t,3114.19,3114.84)
     const go=E(t,3121.14,3123.20)
     for(let j=0;j<18;j++){
       const a=3116.28+.139*j
       const w=34*E(t,a,a+.47)
       const xx=866+43*j
       box(xx-w/2,694,w,38,R)
       const b=E(t,3120.59+.01*j,3121.59+.01*j)
       if(j<2)box(xx-w/2,756,w,38*b,Y)
     }
     mark('eN',1701,713,55,t,3118.17,3118.85)
     mark('e2',969,774,55,t,3121.86,3122.38)
     brace(1232,676,760,-24,R,many)
     slant(890,807,90,t,3123.17,3123.85,Y,go)
   }
 })
}
function join(q,col,a,b,t){
 const u=E(t,a,b)
 if(u>.001){curve(q,col,3.8,1,u);tip(q,col,15,Math.min(1,6*u),u)}
}
function cut(x,t,a,b,u,col,w=82){
 const tau=E(t,a,b)
 along(x-w/2,u,x+w/2,u,tau,col,4)
}
function length(x,lo,hi,t,a,b,col,w=88,pick=0){
 const v=E(t,a,b),h=(hi-lo)*v
 if(v<=0)return
 box(x-w/2,lo,w,h,col,.21+.17*pick)
 along(x,lo,x,hi,v,col,5)
 cut(x,t,a-.24,a+.37,lo,col,w)
 cut(x,t,b-.36,b+.17,hi,col,w)
}
function split(t){
 const p=E(t,3143.04,3148.93)
 const q=E(t,3165.32,3169.16)
 const r=E(t,3196.46,3203.24)
 const o=1-E(t,3202.66,3204.48)
 const top=131,low=747,first=453,end=250
 const X=mix(276,202,p)-46*q
 const X2=X+159
 const X3=X2+242
 const h=low-top
 scope(o,()=>{
    along(X,top,X,low,E(t,3135.13,3137.93),edge,4)
    mark('zero',X-4,73,43,t,3135.17,3136.82)
    mark('one',X-4,808,43,t,3137.28,3138.52)
    length(X,top,first,t,3138.63,3140.63,C,100)
    cut(X,t,3140.95,3141.60,596,edge,66)
    cut(X,t,3141.72,3142.36,low,edge,99)
    const row1=layout(1265,240,63,['eP1','times','eP2','eq','eP12'],.28)
    const x=p>0?mix(1091,row1[0].x,p):1091
    mark('eP1',x,mix(309,240,p),mix(93,63,p),t,3139.21,3143.53)
    const cut2=E(t,3146.18,3149.03)
    for(let j of [top,first])along(X+52,j,X2+43,j,cut2,C,2.5,.90)
    length(X2,top,end,t,3148.15,3150.37,G)
    cut(X2,t,3154.08,3154.97,343,edge)
    along(X2,end,X2,first,E(t,3153.53,3156.28),edge,3)
    const rise=win(t,3153.57,3157.20,.64)
    for(let [j,a,b] of [[1,3156.52,3157.53],[2,3149.45,3153.90],[3,3158.89,3159.91],[4,3159.81,3163.95]])
       paint(t,[{...row1[j],a,b}])
    if(rise>0) {
     for(let [j,lo,hi] of [[0,top,end],[1,end,343],[2,343,first]]) {
       const p=E(t,3153.64+.62*j,3154.36+.62*j)
       box(X2-41,lo,82,(hi-lo)*p,G,rise*.23)
     }
    }
    if(t<3165.48)return
    const last=row1[4]
    const row2=layout(1243,559,56,['eP12','times','eP3','eq','eP123'],.23)
    const dest=row2[0]
    brace(last.x,304,last.w,27,G,E(t,3166.83,3168.49))
    join([[last.x,343],[last.x-120,407],[dest.x-39,349],[dest.x,495]],G,3168.48,3171.12,t)
    for(let j=0;j<2;j++){
       const y1=j?end:top,y2=j?642:294
       along(X2+45,y1,X3-48,y2,q,G,3,.86)
    }
    length(X3,294,642,t,3169.26,3172.80,G,89)
    paint(t,[{...dest,a:3170.04,b:3174.91}])
    for(let j=0;j<4;j++){
       let a=3175.4+j*.83
       cut(X3,t,a,a+.77,[372,449,510,584][j],edge,69)
    }
    length(X3,449,510,t,3179.75,3182.23,V,100,1)
    for(let [j,a,b] of [[1,3180.61,3181.38],[2,3181.29,3186.50],[3,3191.17,3192.46],[4,3192.73,3196.62]])
       paint(t,[{...row2[j],a,b}])
    for(let [j,a,col] of [[0,3186.49,G],[2,3188.54,V]])slant(row2[j].x,626,row2[j].w,t,a,a+.70,col,win(t,a,3193.11,.72))
    if(r>0) {
       const z=row2[4]
       slant(z.x,625,z.w,t,3196.80,3197.69,V)
       join([[z.x,646],[z.x,770],[1291,771],[1123,771]],V,3197.33,3199.21,t)
    }
 })
 if(t>=3197.30){
   const k=E(t,3203.37,3206.13)
   const xx=mix(X3,573,k)
   const y1=mix(449,289,k),y2=mix(510,454,k)
   const h=E(t,3199.17,3201.17),kx=E(t,3203.84,3205.47),ky=E(t,3205.01,3206.13)
   scope(h,()=>{
      length(xx,y1,y2,t,3197.67,3199.12,V,100,1)
      mark('eP',mix(878,296,kx),mix(771,372,ky),mix(67,60,kx),t,3198.93,3202.43)
      along(mix(669,491,kx),mix(735,372,ky),mix(609,520,kx),mix(513,372,ky),1,V,3.2,.9*(1-win(t,3203.34,3206.13,.55)),13)
   })
 }
}
function dyad(t){
 const u=E(t,3252.77,3257.25)
 const trim=E(t,3257.35,3262.05)
 const release=E(t,3276.72,3280.18)
 const tall=660+1390*u
 const start=124-479*u+166*release
 const y=v=>start+v*tall
 const a=y(.25),b=y(.50),mid=(a+b)/2
 const pad=30*trim
 const x=573
 const alpha=1-release
 const enters=E(t,3204.21,3207.52)
 if(t<3204.21)return
 scope(alpha,()=>{
   if(t>=3206.13){
      length(x,a+pad,b-pad,t,3205,3206,V,100,1)
      mark('eP',296,mid,60)
      along(491,mid,520,mid,1,V,3.2,.88,13)
   }
   scope(enters*(1-E(t,3252.77,3253.88)),()=>{
     for(let j=0;j<2;j++){
       const v=j?784:124
       cut(x,t,3205.78,3207.10,v,edge,99)
       mark(j?'one':'zero',x+(j?-5:0),v+(j?54:-53),42,t,3205.02,3207.12)
       along(x,v,x,j?454:289,E(t,3205.23,3207.12),edge,3)
     }
   })
   const snug=1-E(t,3257.28,3260.23)
   const p=E(t,3206.73,3210.18)
   const x2=826
   for(let v of [a+pad,b-pad])along(x+53,v,x2+57,v,p,V,2.8,.88)
   length(x2,a,b,t,3208.13,3211.47,G,100,.71)
   scope(1-u,()=>{
      const ask=win(t,3214.75,3219.89,.76)
      if(ask>0)row(t,1368,386,93,[['eLL',3215.04,3216.08,ask],['eq',3216.17,3216.97,ask],['Q',3217,3218.16,ask]],.23)
      const q0=E(t,3219.11,3220.89),q1=E(t,3221.01,3221.69),q2=E(t,3221.82,3222.85)
      const r=E(t,3227.03,3230.69)
      const X=1470-259*q1-114*q2-238*r
      const X2=X+228,X3=X2+228
      const show=1-r
      scope(show,()=>{
        for(let [j,a,b,q] of [[0,124,784,q0],[1,124,454,q1],[2,289,454,q2]]){
           const xx=[X,X2,X3][j]
           if(q<=0)continue
           const start=[3219.60,3221.02,3221.78][j]
           length(xx,a,b,t,start,start+(j?.69:1.24),G,80)
           if(j>0)for(let v of [a,b])along(xx-186,v,xx-42,v,q,G,2.6,.79)
           mark(['one','eHalf','eQuarter'][j],xx,70,52,t,start,start+.74)
           if(j>0){
              const xx2=xx-110
              mark('eDivide',xx2,j===1?556:659,48,t,3223.19+(j-1)*.74,3224.23+(j-1)*1.08)
           }
        }
      })
      const sw=E(t,3230.49,3233.17)
      if(sw>0){
         row(t,1370,391,87,[['eLL',3231.31,3232.68],['eq',3233.41,3235.94],['eLog',3243.81,3245.25],['eRp',3244.83,3246.39]],.23)
         slant(308,447,312,t,3239.24,3241.20,V,win(t,3239.04,3245.70,.7))
      }
   })
   const v=E(t,3253.22,3257.16)
   if(v>0){
      for(let j=0;j<2;j++){
        const yy=j?b-pad:a+pad
        const edge=j?b:a
        const xx=x2+58
        along(xx,edge,xx+21,edge,v,G,3)
        along(xx+18,edge,xx+18,yy,trim,R,5)
        along(xx,yy,xx+28,yy,trim,R,3)
        box(x2-50,Math.min(edge,yy),100,pad,R,.85)
      }
      const q1=E(t,3260.13,3262.17)
      const q2=E(t,3262.48,3264.32)
      const cutX=x2+113
      along(x2-52,mid,cutX,mid,q1,W,4)
      for(let j=0;j<2;j++){
        const frac=j?.75:.25
        along(x2-52,mix(a,b,frac),cutX,mix(a,b,frac),q2,W,4)
      }
      const cell=E(t,3264.28,3267.24)
      const h=(b-a)/4,y0=mid-h
      box(x2-51,y0,102,h*cell,Y,.69)
      for(let t0 of [y0,mid])along(x2+54,t0,1127,t0,cell,Y,3)
      length(1112,y0,mid,t,3265.51,3267.58,Y,37,1)
      mark('eOne4',1270,y0+h*.5,61,t,3267.08,3269.03)
      mark('ge',1182,y0+h*.5,59,t,3266.41,3267.14)
      if(t>=3269.71) {
         join([[1312,mid-h*.5],[1494,mid-h*.5],[1522,mid-h*.5],[1522,mid+85]],Y,3269.69,3270.92,t)
         mark('ePlus',1411,mid+164,88,t,3270.09,3270.72)
         mark('e2',1499,mid+164,88,t,3270.75,3271.78)
         letters('bits',1628,mid+164,60,Y,t,3271.57,3272.51)
      }
   }
 })
}
function draw(t){
 if(t<3103.20)intro(t)
 if(t<3138.79)theorem(t)
 if(t>=3134.94&&t<3206.13)split(t)
 if(t>=3204.21&&t<3280.6)dyad(t)
}
module.exports={init,draw,bound,cut,length,join,edge}
