const {GlobalFonts}=require('@napi-rs/canvas')
for(const face of ['regular','bold']){
 const ok=GlobalFonts.registerFromPath(require('path').join(__dirname,'../../studio/assets/fonts','lmroman12-'+face+'.otf'),face==='regular'?'Film Latin':'Film Bold')
 if(!ok)throw Error('Missing LM Roman 12 '+face)
}
function textFont(size,weight=400){return size+'px "'+(weight>=600?'Film Bold':'Film Latin')+'"'}
const pen=require('./pen.cjs')
const {c,W,book,tex,scope,line}=pen,{drawWrite}=require('./write.cjs')
function write(id,x,y,s,t,a,b,opacity=1){
 const p=Math.min(1,Math.max(0,(t-a)/(b-a)))
 if(p<=0||opacity<.001)return
 if(p>=1)return tex(id,x,y,s,opacity)
 const m=book.get(id);if(!m)throw Error(id)
 drawWrite(c,m,x,y,s,p,opacity*Math.min(1,8*p))
}
function label(text,x,y,size,col=W,alpha=1,opt={}){
 scope(alpha,()=>{
  c.fillStyle=col;c.textBaseline='alphabetic';c.textAlign=opt.align||'center'

  c.font=textFont(size,opt.weight)
  const metric=c.measureText('Hg'),dy=(metric.actualBoundingBoxAscent-metric.actualBoundingBoxDescent)*.5
  c.fillText(String(text),x,y+dy,opt.maxWidth||4000)
 })
}
function box(x,y,w,h,col,a=1,r=0){scope(a,()=>{c.fillStyle=col;if(r){c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}else c.fillRect(x,y,w,h)})}
function arrow(x,y,u,v,col,width=4,alpha=1,head=14){
 const theta=Math.atan2(v-y,u-x)
 scope(alpha,()=>{line(x,y,u-Math.cos(theta)*head*.82,v-Math.sin(theta)*head*.82,col,width)
 c.translate(u,v);c.rotate(theta);c.beginPath();c.moveTo(0,0);c.lineTo(-head*1.3,-head*.57);c.lineTo(-head*1.3,head*.57);c.closePath();c.fillStyle=col;c.fill()})
}
module.exports={...pen,textFont,write,label,box,arrow}
