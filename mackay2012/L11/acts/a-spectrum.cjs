const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
// p.16. The two samples remain on screen as we hear his own voice above.
// The upper plot runs at exactly 2 analysis frames / video frame. Its right
// edge never shows the future. The classroom spectrum is not a stylised loop.
const {createCanvas}=require('@napi-rs/canvas')
const sample=require('./samples-16.cjs'),bands=require('./voice-bands.cjs')
const cols=['#081021','#152e61','#1274a7','#2acdd3','#f9e644','#ff9438','#f54451','#fff4da']
function arrayPlot(w,h,color){
 const m=createCanvas(w,h),u=m.getContext('2d'),pix=u.createImageData(w,h)
 for(let i=0;i<w*h;i++){
   const [r,g,b]=color(i)
   pix.data.set([r,g,b,255],i*4)
 }
 u.putImageData(pix,0,0)
 return m
}
function shades(){
 const pal=cols.map(col=>col.slice(1).match(/../g).map(v=>parseInt(v,16)))
 return Array.from({length:256},(_,i)=>{
  let a=i*(pal.length-1)/255,j=Math.min(pal.length-2,Math.floor(a))
  return pal[j].map((v,k)=>Math.round(mix(v,pal[j+1][k],a-j)))
 })
}
let plots,record
async function init(){
 const pal=shades()
 record=arrayPlot(2520,240,i=>pal[bands[i]])
 plots=sample.map(([w,h,end,str])=>{
   const data=require('zlib').inflateSync(Buffer.from(str,'base64'))
   return {w,h,end,im:arrayPlot(end,h,i=>[data[3*i],data[3*i+1],data[3*i+2]])}
 })
 let d={sp05:'0.5'}
 for(const i of [0,1,2,3,4,5,6,8,10])d['sp'+i]=String(i)
 await load(d)
}
function sound(t){
 const u=E(t,568.93,572.66),small=E(t,593.38,597.4)
 for(let j=0;j<2;j++){
   const q=plots[24+j],mid=960+(j?1:-1)*mix(418,301,u)
   const W0=mix(580,302,u),h=mix(440,216,u)
   const x=mid-W0*.5,y=mix(643,824,u)
   const start=557.48+j*.51
   const a=E(t,start,start+2.7)
   const gap=mix(28,15,u)
   rule(t,x,y+3,x+W0+9,y+3,start,start+2.54,W,3)
   rule(t,x-4,y+3,x-4,y-h-6,start+.27,start+2.68,W,3)
   const s=mix(41,30,u)
   for(let k=0;k<=6;k+=2){
     const v=y-h*k/6
     rule(t,x-4,v,x-16,v,564+k*.16,564.8+k*.16,W,2.5,1-u)
     at('sp'+k,x-47,v,s,t,564+k*.18,565.1+k*.18,1-u)
   }
   const tx=x+W0*.5/.8
   rule(t,tx,y+3,tx,y+17,566.8,567.34,W,2.6,1-u)
   at('sp05',tx,y+56,s,t,566.97,568.05,1-u)
   letters('s',x+W0+47,y+4,s,W,t,566.66,567.82,1-u)
   letters('kHz',x-2,y-h-49,s,W,t,565.76,567.34,1-u)
   const labelX=mid+(j?1:-1)*E(t,568.4,570.89)*318
   letters(j?'Zero':'One',labelX,mix(795,720,E(t,571.12,572.93)),mix(73,64,u),j?G:R,t,562.26+.67*j,564.31+.65*j)
   const col=E(t,start+1.07,start+6.65)*q.end
   if(col>.02)c.drawImage(q.im,0,0,col,q.h,x,y-h,col*W0/q.w,h)
 }
 if(t<571.14||t>=596.44)return
 const left=257,right=1663,y=452,h=363,w=right-left
 const span=5
 const a=E(t,571.14,572.51)
 scope(1-E(t,593.52,595.62),()=>{
   rule(t,left-3,y+3,right+34,y+3,571.28,572.75,W,3.1,1,14)
   rule(t,left-3,y+3,left-3,y-h-43,571.14,572.27,W,3.1,1,14)
   letters('kHz',118,71,45,C,t,571.83,573.66)
   for(let k=0;k<=10;k+=2){
    const ty=y-k*h/10
    rule(t,left-3,ty,left-16,ty,571.27+k*.12,571.59+k*.14,W,2.9)
    at('sp'+k,left-53,ty,37,t,571.42+k*.13,572.32+k*.13)
   }
   const r=Math.max(0,Math.min(21,t-572)),p=Math.max(0,r-span)
   // Seconds since the start of the live trace, and whole-second ticks.
   for(let k=Math.ceil(p);k<=Math.floor(p+span);k++){
     const x=left+(k-p)*w/span
     if(x<left+4)continue
     line(x,y+3,x,y+17,W,2.7,a)
     label(k,x,y+47,34,W,a)
   }
   letters('s',right+64,y+4,42,W,t,572.15,572.92)
   const xp=left+(r-p)*w/span
   if(r>.002){
     c.drawImage(record,p*120,0,120*(r-p),240,left,y-h,xp-left,h)
     line(xp,y-h-4,xp,y+3,C,3.45,1)
   }
   // First and last high-frequency frames were measured at 591.05–591.55 s.
   const hi=win(t,591.14,595.38,.43)
   const pos=left+(591.05-572-p)*w/span
   const ww=(Math.min(591.55,t)-591.05)*w/span
   if(hi>0&&ww>0){
    underline(t,pos+.5*ww,y-h-14,ww,591.06,591.47,Y,4.2,hi)
    letters('sss',pos+ww*.5,y-h-46,45,Y,t,591.14,591.77,hi)
   }
 })
}
function groups(t){
 const out=1-E(t,618.42,619.02)
 scope(out,()=>{
   c.beginPath();c.rect(0,0,1920,882);c.clip();c.translate(0,-888*E(t,615.56,618.94))
   c.save();c.beginPath();c.rect(0,0,1920,882);c.clip();c.translate(0,888*(1-E(t,557.34,560.76)));sound(t);c.restore()
   if(t<594.44)return
   for(let side=0;side<2;side++){
    for(let col=0;col<3;col++){
     for(let i=0;i<4;i++){
       const k=side*12+4*col+i,m=plots[k]
       const x=131+side*874+col*267,y=31+i*131
       const w=241,h=117
       const beg=595.21+.47*side+.78*i+.45*col
       const a=E(t,beg,beg+1.39)
       if(a<.001)continue
       scope(a,()=>{
        const wi=m.end*a
        c.drawImage(m.im,0,0,wi,m.h,x,y,w*wi/m.w,h)
        line(x-5,y-1,x-5,y+h+3,W,2.1)
        line(x-5,y+h+3,x+w,y+h+3,W,2.1)
       })
     }
    }
    const a=610.44+side*.69,X=526+side*874
    const col=side?G:R
    underline(t,X,563,707,a,a+1.83,col,4.4,1)
    rule(t,X,563,X,594,a+1.49,a+1.97,col,3.2,1,12)
   }
 })
}
module.exports={init,draw:groups}
