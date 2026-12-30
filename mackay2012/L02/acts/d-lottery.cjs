'use strict'
// Lecture 2, slide 36. A printed illustrative outcome is only a partial string.
// At 2859.45 the lecturer reads a shorter run of zeros than appears in the PDF.
const {c,W,C,Y,R,V,G,B,K,T,mix,E,win,scope,arc,load,row,mark,along,line,ink,label,stroke,disk,ring,box,rgb,slant}=require('./cInk.cjs')
const {say}=require('./a-pen.cjs')
const {coin}=require('./a-coin.cjs')
const {tree}=require('./d-relevance.cjs')
const M=String.raw
const sample='000001001000100…00010'
const rows=['000000000…00000','000000000…00001','000000000…00010','000000000…00011','000000000…00100','000000000…00101','000000000…00110','000000000…00111','⋮','001000001…01000','⋮','111111111…11101','111111111…11110','111111111…11111']
async function init(){
 await load({
   dP1:['p_1',Y],dP0:['p_0',C],dN1:['0.1',Y],dN0:['0.9',C],dTotal:['N',G],d1000:['1000',G],
   dVec:[M`\mathbf{x}`,V],dx1:'x_1',dx2:'x_2',dxN:'x_N',dEll:M`\ldots`,dVell:M`\vdots`,dz:['0',C],do:['1',Y],
   dtix:['2^N',G],dcost:['1',Y],dmil:['1{,}000{,}000',G],dzeros:['{,}000',G],
   dAtLeast:'\\geq',dWin:M`\Pr(\mathrm{win})`,dpct:[M`99\%`,Y],dpow:['2^{\\left(\\cdots\\right)}',G],
 })
}
function bitline(str,x,y,s,t,a,b,alpha=1){
 if(t<=a||alpha<.001)return
 if(str==='⋮')return mark('dVell',x,y,s*.78,t,a,b,alpha)
 const dt=(b-a)/(str.length+1)
 const w=s*.624
 for(let i=0;i<str.length;i++)mark(str[i]==='0'?'dz':str[i]==='1'?'do':'dEll',x+(i-(str.length-1)/2)*w,y,str[i]==='…'?s*.62:s,t,a+dt*i,a+dt*(i+2),alpha)
}
// A ticket is a physical object in this experiment, pulled from the same strip once the example is known.
function ticket(x,y,w,t,a,chosen='',price=true,p=1,bright=C){
 const s=w/770
 scope(p,()=>{
   c.save();c.translate(x,y);c.scale(s,s)
   const d='M -359 -89 H359 Q384 -89 384 -64 V-19 A19 19 0 0 0 384 19 V64 Q384 89 359 89 H-359 Q-384 89 -384 64 V19 A19 19 0 0 0 -384 -19 V-64 Q-384 -89 -359 -89 Z'
   let u=E(t,a,a+1.4)
   ink(d,bright,4,u)
   if(price)scope(E(u,.5,1),()=>{
    c.setLineDash([7,11]);line(226,-84,226,84,bright,3)
    c.setLineDash([])
    label('£',273,1,63,Y,E(t,a+1.03,a+1.5))
    c.scale(1/s,1/s);c.translate(-x,-y)
    mark('dcost',x+313*s,y,67*s,t,a+1.19,a+1.72)
   })
   if(chosen){
    const n=price?510:714
    c.scale(1/s,1/s);c.translate(-x,-y)
    bitline(chosen,price?x-76*s:x,y,n*s/(chosen.length*.624),t,a+1.32,a+3.19)
   }
   c.restore()
 })
}
function stack(x,y,w,t,a,prog=1,n=3){
 for(let j=n-1;j>=0;j--){
   const b=a+.27*(n-1-j),u=E(t,b,b+.9)
   const dy=-j*.071*w
   scope(prog*u,()=>{
     const x1=x+(.017*j)*w+38*(1-u),y1=y+dy
     box(x1-w*.48,y1-w*.104,w*.96,w*.208,K)
     ticket(x1,y1,w,t,b,j===0?rows[0]:'',true,1,[C,'#FCB14C','#BD8FFA',G][j%4])
   })
 }
}
function prizes(t,x,y,s){
 const fix=E(t,2899.25,2899.98)
 const cx=x-s*(.38+.87*fix)
 label('£',cx-2.27*s,y,s,G,E(t,2897.75,2898.26))
 mark('dmil',cx+.36*s,y,s,t,2897.85,2899.08)
 mark('dzeros',cx+3.34*s,y,s,t,2899.55,2900.49)
}
function wheels(t){
 const open=E(t,2801.61,2805.69),split=E(t,2809.4,2811.19)
 if(open<1)scope(1-E(open,0,.55),()=>tree(2799))
 const move=E(t,2825.8,2829.28)
 const single=E(t,2839.84,2841.41)
 const small=E(t,2846.74,2850.03)
 // A toss first seen edge-on, then its two faces and their probabilities.
 scope(E(open,.21,1)*(1-E(t,2860.32,2861.95)),()=>{
   let x=mix(960,536,split)-249*move,dx=mix(0,848,split)-848*move
   const y=mix(399,352,split)-118*move
   let r=mix(mix(218,157,split),104,move)
   const ht=E(t,2806.57,2809.01)
   for(let j=1;j>=0;j--){
    let xx=x+j*dx,yy=y+j*422*move
    const ex=E(t,2840.66,2842.19)
    xx=mix(xx,289,ex);yy=mix(yy,430,ex)
    const flip=E(t,2842.94,2845.6)
    if(j===1&&split<.001)continue
    scope(j===1?E(split,.05,.63)*(1-E(single,.03,.71)):1,()=>{
      coin(xx,yy-108*Math.sin(flip*Math.PI),mix(r,135,single),(j===0?ht:1-E(split,0,.84))+3*flip)
    })
    scope(1-E(single,.03,.48),()=>{
     const a=j===0?2811.2:2814.32
     row(t,xx+move*323+92*Math.sin(move*Math.PI),yy+mix(281,0,move)+82*Math.sin(move*Math.PI),mix(85,69,move),[
      [j===0?'dP1':'dP0',a,a+.86],['deq',a+.85,a+1.35],[j===0?'dN1':'dN0',a+1.35,a+2.57]],.17)
    })
   }
 })
 scope(E(move,.48,1)*(1-E(t,2840.53,2842.16)),()=>{
   stack(1362,485,725,t,2826.74,1,3)
 })
 const toSide=E(t,2860.71,2863.79)

 const cx=mix(1111,533,toSide)
 scope(1-E(t,2888.92,2890.47),()=>{
   row(t,cx,mix(414,167,small),mix(95,73,small),[['dTotal',2842.77,2843.58],['deq',2843.5,2844.16],['d1000',2844.03,2845.62]],.18)
   row(t,cx,371,mix(81,71,toSide),[['dVec',2850.47,2851.65],['deq',2851.72,2852.51],['dx1',2852.86,2853.46],['dx2',2853.47,2854.27],['dEll',2854.32,2854.93],['dxN',2854.99,2855.92]],.16)
 })
 const ret=E(t,2889.99,2892.41)
 const y=mix(568,194,ret)
 const disappear=E(t,2911.41,2915.58)
 scope(1-disappear,()=>{
   const mid=mix(cx,960,ret)
   mark('dVec',mid-422,y,73,t,2856.43,2857.14)
   mark('deq',mid-339,y,68,t,2857.08,2857.63)
   bitline(sample,mid+80,y,54,t,2857.77,2861.34)
   // £1 per ticket and the visible finite prefix and suffix of each candidate come from slide 36.
   scope(1-E(t,2886.91,2889.84),()=>{

     for(let i=0;i<rows.length;i++){
       let b=2865.02+i*.34
       bitline(rows[i],1518,79+i*55.5,44,t,b,b+.92)
     }
     const bx=1249
     const d='M '+(bx+28)+' 42 Q '+bx+' 42 '+bx+' 82 V377 Q'+bx+' 427 '+(bx-24)+' 440 Q'+bx+' 449 '+bx+' 510 V803 Q'+bx+' 846 '+(bx+28)+' 846'
     ink(d,C,4.5,E(t,2882.41,2884.22))
     mark('dtix',1109,438,93,t,2884.06,2885.94)

     along(1312,108,1728,108,E(t,2879.31,2880.34),Y,4,win(t,2879.18,2883.47))
     ticket(526,752,679,t,2871.51,'',true)
     bitline(rows[0],456,752,48,t,2879.62,2882.54)
   })
   const p=E(t,2888.55,2892.22)

   scope(p,()=>{
     ticket(960,430,996,t,2890.56,'',false,1,rgb(C,G,E(t,2895.94,2897.84)))
     bitline(sample,960,431,62,t,2892.51,2895.80)
     for(let j=0;j<3;j++){
       let u=E(t,2895.75+j*.33,2896.76+j*.33)
       let x=960+(j-1)*323
       along(x,253,x,285,u,G,4,1,14)
     }
   })
   if(t<2911.41)prizes(t,960,709,106)
 })
}
function assignment(t){
 const enter=E(t,2911.41,2915.58)
 if(enter<1)wheels(t)
 const p=E(t,2926.01,2931.12)
 const x=mix(960,527,p)
 prizes(t,x,mix(mix(709,485,E(enter,.41,1)),207,p),mix(mix(106,103,enter),84,p))
 scope(E(enter,.25,1),()=>{
  stack(529,625,716,t,2929.26,p,4)

  say('Which tickets?',1392,215,70,W,t,2934.71,2937.53)
  row(t,1392,365,72,[['dWin',2940.63,2942.22],['dAtLeast',2942.18,2942.78],['dpct',2942.77,2945.02]],.18)
  say('lowest possible cost',1392,478,54,G,t,2945.31,2947.51)
  slant(1392,534,496,t,2947.34,2948.56,G,1-E(t,2953.5,2955.78))
  say('How many?',1342,680,68,W,t,2958.39,2961.18)
  mark('dpow',1649,663,77,t,2964.94,2967.28)
 })
}
module.exports={init,wheels,assignment,rows,sample,bitline,ticket,prizes}
