// Projection data, not a made-up code. The camera undersamples both panels.
// The upper half is a strip chart of the source average in each scan line.
// Below are the 137 x 150 observed check-bit samples, then the errors from
// each of the 14 observed steps, overlaid in red on the same two registers.
const {createCanvas}=require('@napi-rs/canvas')
const {H,row,parity,residuals}=require('./h-data.cjs')
const {c,C,Y,V,G,W,scope,E,line,rgb,clamp,ink,along}=require('./ink.cjs')
const {bracket}=require('./h-board.cjs')
function plane(w,h,data,colors){
 const cv=createCanvas(w,h),cx=cv.getContext('2d'),p=cx.createImageData(w,h)
 const palette=colors.map(hex=>hex?hex.slice(1).match(/../g).map(x=>parseInt(x,16)).concat(255):[0,0,0,0])
 if(data.length!==w*h)throw Error('wrong projection dimensions')
 for(let i=0;i<data.length;i++)p.data.set(palette[data[i]],4*i)
 cx.putImageData(p,0,0)
 return cv
}
const dots=[['#02080E','#1C81B2','#48C8FB','#78EDFF','#F8FCFF'],
            ['#02100B','#138F58','#31D189','#67FFB0','#EFFFEF']].map(p=>plane(499,260,H,p))
const base=(()=>{
 const cv=createCanvas(274,600),cx=cv.getContext('2d')
 for(let i=0;i<150;i++){
   const p=row[i]/255
   cx.fillStyle=rgb('#042032','#0D6997',p*.95)
   cx.fillRect(0,i*2,274,2)
   cx.fillStyle=rgb('#2BB8F6','#ADFCFF',p*1.7)
   cx.fillRect(0,i*2,274*p,1.77)
 }
 cx.imageSmoothingEnabled=false
 cx.drawImage(plane(137,150,parity,['#0B051E','#321557','#6646A0','#CD97FF']),0,300,274,300)
 return cv
})()
const step=137*300
const errors=[null,'#B12F43','#ED2C41','#FF4044','#FF604B','#FF825C','#FFB273','#FFE698']
const frames=Array.from({length:14},(_,i)=>{
 const dat=residuals.subarray(i*step,(i+1)*step)
 const count=dat.reduce((n,p)=>n+(p>0),0)
 if(count!==[6845,5749,4700,4036,3371,2918,2401,1946,1442,1049,612,230,58,0][i])
    throw Error('unexpected frame '+i)
 return plane(137,300,dat,errors)
})
// Where a residual survives a step, keep the previous sample opaque
// underneath the new one. A pair of plain overdraws at 50% would dim
// every persistent sample artificially for a few frames at each update.
const carry=Array.from({length:14},(_,i)=>{
 const dat=residuals.subarray(i*step,(i+1)*step)
 const prev=residuals.subarray(((i+13)%14)*step)
 return plane(137,300,dat.map((u,k)=>u?prev[k]:0),errors)
})
function clip(x,y,w,h,fn){
 if(w<.01||h<.01)return
 c.save()
 c.beginPath();c.rect(x,y,w,h);c.clip()
 fn()
 c.restore()
}
function matrix(t,x,y,w,h,p,checked){
 const l=x-w*.5,u=y-h*.5
 const frame=rgb(W,G,E(checked,.98,1))
 bracket(x,y,w+30,h+21,E(p,0,.32),frame)
 clip(l,u,w*E(p,.111,1),h,()=>{
   c.imageSmoothingEnabled=false
   c.drawImage(dots[0],l,u,w,h)
   if(checked>0)clip(l,u,w,h*checked,()=>c.drawImage(dots[1],l,u,w,h))
 })
}
function register(x,y,w,opts={}){
 const {source=1,parity=1,up=0,low=0,done=0,noise=0,
        i=0,last=0,frac=1,contrast=1,fill=1}=opts
 const l=x-w*.5,u=y-w
 const col1=rgb(C,G,done),col2=rgb(V,G,done)
 clip(l,u,w,2*w*fill,()=>{
   clip(l,u,w,w*(source+parity),()=>{
     scope(contrast,()=>c.drawImage(base,l,u,w,2*w))
     if(noise>0)clip(l,u,noise*w+1,2*w,()=>{
       c.imageSmoothingEnabled=false
       if(frac<1){
         c.drawImage(carry[i],l,u,w,2*w)
         scope(1-frac,()=>c.drawImage(frames[last],l,u,w,2*w))
       }
       if(frac>0)scope(frac,()=>c.drawImage(frames[i],l,u,w,2*w))
     })
   })
 })
 scope(1,()=>{
   clip(l-12,u-10,w+24,2*w*fill+21,()=>{
     for(const [yy,p,col,bold]of [[u,source,col1,up],[y,parity,col2,low]]){
       if(p<.001)continue
       const d=3.15+2.1*bold
       const a=l-2,b=l+w+2,co=rgb(col,W,bold*.37)
       along(a,yy,b,yy,E(p,0,.19),co,d)
       for(let v of [a,b])along(v,yy,v,yy+w,E(p,.09,1),co,d)
       along(a,yy+w,b,yy+w,E(p,.81,1),co,d)
     }
   })
 })
}
module.exports={matrix,register,clip}
