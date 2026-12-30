// First toss unknown, then split the selected strip in the ratios visible
// in the live demo. The strip of forecasts uses a constant height per toss:
// it exposes the changing bias without the simultaneous camera magnification.
const S=require('./ink.cjs'),D=require('./a-coin.cjs'),Z=require('./d-zoom.cjs')
const {W,C,Y,V,G,R,O,B,mark,row,ink,along,line,disk,win,E,mix,slip,scope,slant,box,letters,writeBits,local,layout,paint,move,c,clamp,arc}=S
const {fl,fr,fw,ft,fb,fh,prefixes,seq,stack,camera,target,pN}=Z
const prefix=prefixes(target.slice(0,5),pN)
const code=prefixes('0010111',()=>.5)
const run='aaaa'+'b'.repeat(28),runBits='0011001100110011001001'
function start(t){
 const first=win(t,2797.65,2824.08,1.04)
 const q=E(t,2809.96,2816.36)
 const out=E(t,2816.93,2819.64)
 if(first>0)scope(first,()=>{
    slip(960+452*out,463,.92-.29*out,()=>{
      D.coin(535,436,179,E(t,2802.89,2805.34),E(t,2797.91,2800.33))
      mark('task2',353,168,71,t,2798.05,2798.60)
      letters('Unknown bent coin',693,168,64,W,t,2798.29,2801.41)
      for(let j=0;j<2;j++){
        const y=348+196*j
        mark(j?'coinB':'coinA',1004,y,96,t,2801.55+j*.38,2802.16+j*.51)
        mark(j?'pb':'pa',1230,y,84,t,2808.74+j*.62,2809.62+j*.67)
        mark('Q',1421,y,75,t,2809.50+j*.64,2810.28+j*.61)
      }
      letters('adaptive',933,730,79,G,t,2815.22,2816.73,1-out)
      slant(933,799,327,t,2816.59,2817.47,G,1-out)
    })
 })
}
function lens(t){
 const awake=E(t,2820.02,2822.96)
 const choose=[2824.13,2848.13,2849.72,2851.59,2853.61]
 const view=E(t,2854.92,2858.64)
 const extra=E(t,2859.12,2860.75)-E(t,2861.28,2864.13)
 const mag=view+.48*extra
 const pivot=(prefix.a+prefix.b)/2
 const cam=camera(mag,pivot,.096)
 const utter=E(t,2836.16,2839.53)
 const veer=E(t,2874.98,2878.03)
 const leaves=[2821.19,2825.76,2845.82,2850.03,2852.20]
 const retire=1-E(t,2886.79,2889.12)
 if(retire<=0)return
 scope(retire,()=>{
    const adjust=E(t,2821.86,2825.46)
    stack(t,prefix,leaves,choose,cam,false,{initial:2819.25,pace:.81})
    if(t>=2854.73)stack(t,code,[2855.06,2855.67,2856.43,2857.06,2858.24,2860.65,2862.88],Array(7).fill(1e6),cam,true,{initial:2854.73,pace:.64})
    const q=win(t,2820.93,2825.46,.63)
    if(q>0)for(let j=0;j<2;j++)mark(j?'dEqualB':'dEqualA',fl+fw*.73,ft+fh*(j?.75:.25),72,t,2821.43+.23*j,2822.14+.25*j,q)
    const pop=win(t,2827.89,2836.15,.91)
    const x=fl+fw*.75
    const y=ft+fh/3
    if(pop>0){
      along(x-86,y-32,x+81,y-32,E(t,2828.06,2829.47),C,4.4,pop)
      along(x-86,y+82,x+81,y+82,E(t,2832.49,2833.68),Y,4.4,win(t,2832.21,2836.01,.64))
    }
    if(t>=2824.08){
      const pre=win(t,2824.37,2837.57,1.19)
      scope(pre,()=>{
        // Compare only the conditional split to a half, without inserting
        // a numerical estimate the lecturer does not give.
        const cut=E(t,2826.36,2829.24)
        const half=ft+fh*.5
        const shift=half+fh/6*cut
        const x=fr-452
        const w=300
        box(x,ft,w,shift-ft,C,.24)
        box(x,shift,w,fb-shift,Y,.24)
        along(x,ft,x,shift,E(t,2825.28,2826.22),C,8)
        along(x,shift,x,fb,E(t,2825.28,2826.22),Y,8)
        mark('coinA',x+w/2,(ft+shift)/2,89,t,2825.17,2825.94)
        mark('coinB',x+w/2,(shift+fb)/2,89,t,2825.31,2826.35)
        for(let j=0;j<13;j++)line(x+j*24,half,x+j*24+11,half,W,3,cut)
        along(x+w+43,half,x+w+43,shift,cut,C,3.6,1,17)
        const r=layout(1417,134,74,['cSecond','cBar','coinA'],.14)
        paint(t,r.map((v,j)=>({...v,a:2825.90+j*.55,b:2826.61+j*.48})))
      })
    }
    const times=[2838.54,2838.79,2838.98,2839.08,2839.29,2839.68,2839.94]
    const r=1-E(t,2852.71,2855.01)
    const size=82
    seq(t,target,fl+fw*.50,126,size,times,.35,.68,.5,{p:j=>j>4?r:1})
    for(let j=0;j<5;j++){
      let x=fl+fw*.5+(j-3)*size*.68
      let a=choose[j]
      if(j===0)a=2843.15
      slant(x,184,44,t,a,a+.43,j===4?Y:C,win(t,a,a+.96,.30))
    }
    const before=win(t,2864.93,2868.16,.50)
    const now=win(t,2868.79,2874.91,.71)
    for(let [a,q,n] of [[2865.03,before,3],[2868.80,now,4]]){
       const x=fl+fw*.5
       slant(x+((n-1)/2-3)*size*.68,182,n*size*.68-8,t,a,a+.65,C,q)
       slant(x+size*.68,182,45,t,a+(n===3?1.39:.45),a+(n===3?1.94:.77),Y,q)
    }
    if(t>2870.06){
      const title=win(t,2870.86,2878.05,.84)
      letters('adaptive',fr-fw*.5,126,72,G,t,2871.75,2873.53,title)
      if(t>2877.02){
         const st=E(t,2877.05,2881.77)
         const bottom=cam(prefix.b),top=cam(prefix.a)
         along(fl+fw+6,top,fl+fw+6,bottom,st,Y,6.1)
         for(const y of [top,bottom])along(fl+fw,y,fr-fw,y,st,Y,3.6)
      }
    }
 })
}
function trail(t){
 const x0=153,y0=250,total=1614,h=289,w=total/32
 const times=[]
 for(let i=0;i<32;i++){
   times.push(i<5?2887.01+i*.25:i<16?2888.62+(i-5)*.53:i<23?2894.42+(i-16)*.33:2896.78+(i-23)*.25)
 }
 const exit=E(t,2915.03,2919.41)
 const drop=E(t,2896.56,2899.56)
 const alpha=E(t,2886.79,2888.14)
 if(!alpha||exit>=1)return
 scope(alpha*(1-exit),()=>{
   for(let i=0;i<32;i++){
     const a=times[i],u=E(t,a,a+.28)
     if(!u)continue
     const z=E(t,a-.19,a+.19)
     const p=pN(run.slice(0,i))
     const x=x0+w*(i+.5)
     const y=y0+h*p
     const selected=run[i]==='a'
     const size=64
     row(t,x,142,size,[[selected?'coinA':'coinB',a,a+.32]])
     box(x-w/2+2,y0,w-4,h*p*z,C,selected?.54:.23)
     box(x-w/2+2,y0+h-(1-p)*h*z,w-4,h*(1-p)*z,Y,!selected?.60:.24)
     if(u>0)line(x-w*.35,y,x+w*.35,y,W,3.5,u)
   }
   const re=win(t,2897.46,2901.83,.7)
   const shift=win(t,2900.66,2906.94,.78)
   slant(x0+2*w,192,4*w,t,2897.48,2899.14,C,re)
   slant(x0+18*w,192,27*w,t,2900.66,2903.72,Y,shift)
   if(drop>0){
     const x=x0+16*w
     for(let j=0;j<runBits.length;j++){
       const a=2897.54+.115*j
       mark('dBit'+runBits[j],x+(j-10.5)*w,683,61,t,a,a+.36)
     }
     for(let j=0;j<2;j++){
       const y=j?791:70
       const left=j?x0+5*w:x0,right=j?x0+27*w:x0+32*w
       const a=2906.48+j*1.25
       const stop=j?78:68
       along(left,y,x-stop,y,E(t,a,a+.71),G,4)
       along(right,y,x+stop,y,E(t,a,a+.71),G,4)
       mark(j?'d22':'d32',x,y,61,t,a+.55,a+1.13)
     }
   }
 })
}
function draw(t){
 if(t>=2797.56&&t<2824.19){const q=1-E(t,2799.46,2802.48);slip(960-427*q,442,1-.35*q,()=>start(t))}
 if(t>=2819.21&&t<2889.29){const p=E(t,2884.28,2887.24);slip(960+403*p,443+39*p,1-.54*p,()=>lens(t))}
 if(t>=2886.76&&t<2919.58)trail(t)
}
module.exports={draw}
