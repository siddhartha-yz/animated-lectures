// The two alphabets live on a common vertical real line. During the zoom,
// move the camera, not the cuts. In the last close-up, the two green guides
// delimit aaaabaa on the board. The on-screen mouse overshoots this example.
const S=require('./ink.cjs'),D=require('./a-coin.cjs'),A=require('./d-partition.cjs')
const {W,C,Y,V,G,R,O,B,mark,row,ink,along,line,disk,win,E,mix,slip,scope,slant,box,letters,writeBits,local,layout,paint,move,c,clamp,arc}=S
const {edge,left,right,gap}=A
const target='aaaabaa'
const fw=705,ft=241,fh=557,fl=152,fr=1768,fb=ft+fh
const bits='10011'
const pA=s=>.9
const pN=s=>(s.split('a').length)/(s.length+2)
async function init(){
 await S.load({
   dP:['0.9',C],dQ:['0.1',Y],dPH:['0.5',V],dEighty:['88',C],dNinety:['92',C],dForty:['48',G],
   d32:['32',C],d22:['22',G],dBit0:['0',V],dBit1:['1',G],
   dEqualA:['\\tfrac12',C],dEqualB:['\\tfrac12',Y]
 })
}
function seq(t,s,x,y,size,a=-1,d=.45,gap=.65,shift=.5,opt={}){
 const {p=1,active=-1}=opt
 for(let j=0;j<s.length;j++){
   const xx=x+size*gap*(j-(s.length-1)*shift)
   const u=Array.isArray(a)?a[j]:a+j*d
   const lit=typeof p==='function'?p(j):p
   row(t,xx,y,size,[[s[j]==='a'?'coinA':'coinB',u,u+d,lit]])
 }
}
function stage(t){
 const u=E(t,2644.12,2646.61)
 const hide=1-E(t,2694.73,2698.43)
 const alpha=win(t,2643.44,2699.44,1.23)
 const word=E(t,2648.41,2649.95)
 const bend=E(t,2653.02,2655.23)+E(t,2661.17,2664.31)
 scope(alpha,()=>{
   D.coin(503,437,171,bend,E(t,2643.65,2645.81))
   for(let j=0;j<3;j++){
     const y0=277+146*j+word*52
     const yy=j===2?y0+66*word:y0
     const k=2645.84+.39*j
     mark(A.characters[j],960,yy,94,t,k,k+.65,j===2?1-word:1)
     if(j<2){
       const a=j===0?2664.22:2668.05
       mark(j?'dQ':'dP',1264,y0,93,t,a,a+1.15)
       const f=win(t,2651.34,2664.92,1.12)
       mark(j?'pb':'pa',1264,y0,76,t,2651.50+j*.64,2652.41+j*.67,f)
     }
   }
   const start=E(t,2676.37,2682.11)
   for(let j=0;j<2;j++){
     const x=1472
     const y=103
     const a=j?y+634*.9:y
     const h=j?63.4:634*.9
     const cc=j?Y:C
     const at=j?2668.27:2664.25
     box(x,a+1,138,(h-2)*E(t,at,at+1.32),cc,.32)
     along(x+136,a+1,x+136,a+h-1,E(t,at,at+1.25),cc,7)
   }
   const q=win(t,2671.99,2695.07,1.31)
   mark('task1',269,166,74,t,2673.43,2674.29,q)
   letters('Bent coin',495,166,68,W,t,2674.31,2675.62,q)
 })
}
function prefixes(word,model){
 let a=0,h=1
 const path=[]
 for(let j=0;j<word.length;j++){
    const p=model(word.slice(0,j))
    const bit=word[j]==='a'||word[j]==='0'?0:1
    const b=a+h,cut=a+h*p
    path.push({a,b,cut,p,bit})
    if(bit)a=cut
    h*=bit?1-p:p
 }
 return {path,a,b:a+h}
}
const F=prefixes(target,pA),U=prefixes(target,pN),K=prefixes(bits,()=>.5)
function frame(t,x,a){
 const p=E(t,a,a+.85),q=E(t,a+.18,a+1.08)
 along(x,ft,x+fw,ft,p,edge,3)
 along(x,ft,x,fb,q,edge,3)
 along(x+fw,ft,x+fw,fb,q,edge,3)
 along(x+fw,fb,x,fb,p,edge,3)
}
function camera(u,centre,scale){
 const w=scale**u
 // A single affine transform about the final focal point preserves the cut
 // locations even while the magnification is changing exponentially.
 const pin=(centre-.5*scale)/(1-scale)
 const lo=pin*(1-w)
 return x=>ft+fh*(x-lo)/w
}
function stack(t,data,reveals,choice,cam,rtl=false,opt={}){
 const {initial=-3,last=1,pace=.51,marks=true}=opt
 const n=data.path.length
 const marksAt=reveals.map((a,i)=>E(t,a,a+pace))
 const dx=fw/Math.max(1,marksAt.reduce((v,w)=>v+w,0))
 const left=rtl?fr-fw:fl
 frame(t,left,initial)
 for(let j=0;j<n;j++){
    const p=marksAt[j],s=reveals[j]
    if(p<.001)continue
    const x=rtl?fr-dx*(j+p):fl+dx*j,w=dx*p
    const {a,b,cut,bit}=data.path[j]
    const L=rtl?x+w:x,X=rtl?x:x+w
    const ch=E(t,choice[j],choice[j]+.45)
    const targetCol=rtl?G:bit?Y:C
    const hi=Math.min(cam(b),fb),lo=Math.max(cam(a),ft)
    if(hi-lo<=1)continue
    for(let h=0;h<=1;h++){
      const y1=h?cut:a,y2=h?b:cut
      const y=Math.max(ft,cam(y1)),bottom=Math.min(fb,cam(y2))
      const ht=bottom-y
      if(ht<2)continue
      const col=rtl?(h?G:V):h?Y:C
      const scale=j===n-1?last:1
      const chosen=bit===h?ch*scale:0
      const v=(j===n-1&&rtl)?chosen*.26:chosen*.20
      if(w>4&&ht>4)box(x+2,y+2,w-4,ht-4,col,.08+v)
      if(chosen>0&&w>13&&ht>6)line(L+(rtl?-6:6),y+4,L+(rtl?-6:6),bottom-4,col,6,chosen)
      if(marks&&ht>19&&w>27){
        const size=Math.min(68,w*.65,ht*.89)
        const center=(y+bottom)/2
        const id=rtl?'dBit'+h:h?'coinB':'coinA'
        // The center can be clipped out of the picture while zooming.
        // Center the visible token within the remaining part of its cell.
        const op=E(ht,19,39)*E(w,27,63)
        if(op>0)row(t,x+w*.5,center,size,[[id,s+.22,s+.66,op]])
      }
    }
    if(w>6){
      line(X,lo,X,hi,edge,2.2)
      for(let pos of [a,cut,b]){
        const y=cam(pos)
        if(y>ft-.1&&y<fb+.1)along(L,y,X,y,p,edge,2.3)
      }
    }
 }
}
function first(t){
 const hide=1-E(t,2748.48,2750.18)
 if(hide<=0)return
 const appear=E(t,2696.57,2699.51)
 const lift=E(t,2704.18,2709.61)
 const shift=E(t,2716.36,2720.93)
 const targetX=960-469*shift
 const yy=507-386*lift
 const size=118-27*shift
 scope(hide,()=>{
   seq(t,target,targetX,yy,size,[2697.21,2697.73,2698.31,2698.78,2699.26,2699.76,2700.56],.48)
   const reveal=[2712.09,2713.78,2714.58,2715.25,2724.88,2730.15,2731.03]
   const choice=[2721.61,2721.96,2722.40,2722.88,2725.62,2730.56,2731.38]
   for(let i=0;i<7;i++){
     const x=targetX+(i-3)*size*.65,a=choice[i]
     slant(x,yy+69,size*.58,t,a,a+.44,i===4?Y:C,win(t,a,a+1.10,.24))
   }
   const z=E(t,2728.21,2732.28)
   const cam=camera(z,(F.a+F.b)/2,.096)
   const tail=E(t,2746.37,2748.51)
   slip(960,520+93*tail,1-.29*tail,()=>{
   stack(t,F,reveal,choice,cam,false,{initial:2710.48})
   stack(t,K,[2716.28,2728.55,2729.25,2730.05,2731.22],Array(5).fill(2743.81),cam,true,{initial:2710.94,pace:.64})
   if(t>2733.02){
     const g=E(t,2733.34,2734.89)
     const lower=cam(F.a),upper=cam(F.b)
     along(fl+fw+7,lower,fl+fw+7,upper,g,Y,6)
     for(let j=0;j<2;j++){
       const y=j?upper:lower
       const u=E(t,2735.03+j*.71,2735.63+j*.71)
       along(fl+fw-102,y,fl+fw+54,y,u,Y,4.4)
       const bridge=E(t,2740.19+j*.43,2741.86+j*.43)
       along(fl+fw+54,y,fr-fw,y,bridge,Y,4)
     }
     const v=E(t,2743.76,2745.47)
     for(let y of [cam(K.a),cam(K.b)])along(fr-fw,y,fl+fw+14,y,v,G,3.8)
     along(fr-fw-6,cam(K.a),fr-fw-6,cam(K.b),v,G,6)
   }
   },960,520)
   if(t>2743.76){
     for(let j=0;j<bits.length;j++){
       const a=2743.86+j*.33
       mark('dBit'+bits[j],1418+61*(j-2),yy,85,t,a,a+.48)
     }
   }
 })
}
// Source counters at 2764.55 and 2766.32. Plot the spoken 92 characters
// and the recorded 48-bit prefix as two lengths, not a terminal codeword.
const observed=Array.from({length:92},(_,i)=>[4,16,26,36,39,41,42,48,76,86].includes(i+1)?'b':'a').join('')
const observedBits='10101101011100011111101010100'+'1101000100101110011'
function stream(t){
 const a=E(t,2748.00,2749.67)
 if(!a)return
 const fade=1-E(t,2797.66,2799.55)
 const p=E(t,2777.07,2780.74)
 const q=E(t,2786.99,2791.25)
 const demote=E(t,2758.94,2765.80)
 const waypoints=[[2750.18,8,6],[2752.60,15,8],[2754.04,27,14],[2755.78,37,20],[2758.67,61,36],[2762.03,88,42],[2764.56,88,47],[2766.34,92,48]]
 function start(idx,ch){
  let k=waypoints.findIndex(r=>r[ch]>idx)
  if(k<0)return 1e4
  if(k===0)return 2748.69+.085*idx
  let pre=waypoints[k-1],cur=waypoints[k]
  return mix(pre[0],cur[0],(idx-pre[ch])/(cur[ch]-pre[ch]))
 }
 const x1=500,x2=1412
 scope(a*fade,()=>{
   slip(960,439-133*p,1-.28*p,()=>{
    for(let j=0;j<92;j++){
      const y=256+108*Math.floor(j/23)
      const x=x1+34.7*(j%23-11)
      const a=start(j,1)
      if(t<=a)break
      mark(observed[j]==='a'?'coinA':'coinB',x,y+(observed[j]==='a'?5:-1),52,t,a,a+.23)
    }
    for(let j=0;j<48;j++){
      const y=256+108*Math.floor(j/24)
      const x=x2+32.84*(j%24-11.5)
      const a=start(j,2)
      if(t<=a)break
      mark('dBit'+observedBits[j],x,y,51,t,a,a+.25)
    }
    const one=win(t,2762.55,2766.76,.74)
    mark('dEighty',x1-149,115,79,t,2762.57,2763.49,one)
    letters('characters',x1+52,115,58,W,t,2760.06,2761.19)
    mark('dNinety',x1-149,115,79,t,2766.65,2767.53)
    mark('dForty',x2-76,115,79,t,2771.86,2772.83)
    letters('bits',x2+82,115,58,W,t,2773.63,2774.48)
    for(let i=0;i<2;i++){
      const at=i?2768.35:2752.35
      const col=i?G:C
      const y=709+i*66
      const n=i?48:92
      for(let k=0;k<n;k++){
        const x=202+16.39*k
        const u=E(t,Math.max(at+k*.018,start(k,i+1)),Math.max(at+k*.018,start(k,i+1))+.23)
        box(x,y-13*u,14,26*u,col)
      }
    }
   })
   const h=E(t,2778.17,2780.97)
   if(h>0){
      row(t,960,733,84,[['H',2779.84,2781.16],['lp',2781.16,2781.70],['dP',2781.84,2782.73],['comma',2782.71,2782.98],['dQ',2782.98,2783.86],['rp',2783.96,2784.27],['approx',2784.38,2785.03,1,.34],['dPH',2785.03,2786.03]],.13)
      slant(1255,805,142,t,2787.18,2789.62,V,win(t,2787.06,2796.05,1.12))
   }
 })
}
function draw(t){
 if(t>=2643.4&&t<2699.52){const q=E(t,2693.64,2697.18);slip(960,442-239*q,1-.55*q,()=>stage(t))}
 if(t>=2696.50&&t<2750.20)first(t)
 if(t>=2747.97&&t<2799.62){const q=E(t,2794.66,2797.83);slip(960+477*q,442,1-.51*q,()=>stream(t))}
}
module.exports={init,draw,seq,prefixes,pA,pN,camera,stack,fl,fr,fw,ft,fh,fb,target}
