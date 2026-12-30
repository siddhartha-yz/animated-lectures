// 42:58. This is the chalkboard from 39:50 with the model's response
// conditional on b. Do not use the independent subintervals on the projector.
const S=require('./ink.cjs'),A=require('./d-partition.cjs')
const {W,C,Y,V,G,R,O,mark,row,ink,along,line,disk,win,E,mix,slip,scope,slant,box,letters,writeBits}=S
const {frame,top,base,height,left,right,gap,edge,py,chalk}=A
const path='11000'
const bc=[.425+.425*chalk[2],.85]
const T=[2583.04,2586.18,2588.62,2591.43,2593.27]
const word=[2618.74,2620.91,2622.52,2623.18,2623.80]
const hard=[2609.82,2612.19,2613.06,2614.09,2615.01]
const left2=right-gap
function layers(t){
 const step=gap/5
 const choices=E(t,2596.63,2598.09)
 for(let d=0;d<5;d++){
  const a=T[d]
  if(t<a)continue
  const w=2**-d
  const i=parseInt(path.slice(0,d)||'0',2)
  const x=right-step*(d+1)
  const y=py(w*i)
  const h=height*w
  const cut=E(t,a,a+.65),after=E(t,a+.15,a+.95)
  along(x+step,y,x,y,cut,edge,2.5)
  along(x+step,y+h,x,y+h,cut,edge,2.5)
  along(x,y,x,y+h,after,edge,2.5)
  along(x+step,y+h/2,x,y+h/2,cut,edge,3)
  const size=Math.min(84,h*.52)
  for(let j=0;j<2;j++){
    const selected=+path[d]===j
    const yy=y+j*h/2
    const act=E(t,word[d]-.15,word[d]+.55)
    const q=d===4&&j===0?choices*.17:0
    if(selected)box(x+2,yy+2,step-4,h/2-4,d===4?C:j?Y:C,q+act*.2)
    const s=hard[d]+(j&&d===0?1.25:.23*j)
    mark('bit'+j,x+step/2,yy+h*.25,size,t,s,s+.47)
  }
 }
 const capture=E(t,2596.73,2598.52)
 const nested=E(t,2600.11,2601.67)
 if(capture>0){
   const pin=py(24.5/32)
   const x=left+gap
   const l=x+10
   const r=left2-10
   for(let j=0;j<2;j++){
     const Y1=py((24+j)/32),Y2=py(bc[j])
     along(r,Y1,left2+step,Y1,capture,C,4)
     along(r,Y1,l+11,Y1,nested,C,3.3)
     along(x-120,Y2,r,Y2,nested,G,3.2)
   }
   along(r,py(24/32),r,py(25/32),capture,C,5)
   along(l,py(bc[0]),l,py(bc[1]),nested,G,5)
   along(r,pin,l+16,pin,capture,W,3.8,win(t,2596.67,2601.11,.79),16)
 }
}
function draw(t){
 const show=E(t,2575.34,2578.19)*(1-E(t,2642.76,2645.87))
 if(show<=0)return
 const focus=E(t,2600.69,2603.74)
 const back=E(t,2628.92,2634.39)
 const x=left
 scope(show,()=>{
  slip(960,442+89*focus,1-.14*focus,()=>{
    frame(t,x,gap)
    A.trio(t,x,A.written,{when:A.when,split:1,inset:.41,child:1,ab:1,accent:E(t,2580.07,2580.83),mid:E(t,2580.91,2581.76)})
    A.zeroOne(t,960,2577.22,2578.13)
    frame(t,left2,gap,2581.38,1.82)
    layers(t)
  })
  const lift=E(t,2581.11,2584.98)
  const lag=E(t,2631.27,2637.91)
  const x1=629-128*lag
  const x2=1273+156*lag
  const shadow=1-E(t,2631.13,2634.48)
  if(t>2602.13){
    scope(shadow,()=>{
      row(t,x1,118,103,[['coinB',2603.31,2603.90],['dC',2604.06,2604.77]],.07)
      along(792,118,1061,118,E(t,2604.78,2605.73),W,5.1,1,20)
      writeBits(t,path,x2,118,100,word,.48)
    })
    const zip=E(t,2633.65,2636.70)
    if(zip>0){
      row(t,573,121,75,[['dX',2633.63,2634.31],['eq',2634.27,2634.77],['dx1',2634.78,2635.19],['dx2',2635.19,2635.60],['dxs',2635.57,2636.00],['dxn',2636.01,2636.50]],.14)
      along(900,118,1073,118,E(t,2635.89,2636.70),W,4.3,1,20)
      letters('binary string',1352,118,75,G,t,2635.18,2637.29)
    }
  }
 })
}
module.exports={draw}
