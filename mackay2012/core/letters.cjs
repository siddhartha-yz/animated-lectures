// Latin Modern Roman 12 already registered in stage. Keep ligatures and letter spacing.
// Follow each glyph's own contours. Never connect the pen across counters or spaces.
const {c,scope,label,W,textFont}=require('./stage.cjs')
const {convertSVGTextToPath,Path2D}=require('@napi-rs/canvas')
const cache=new Map(),clamp=u=>Math.min(1,Math.max(0,u)),S=u=>{u=clamp(u);return u*u*(3-2*u)}
function build(str,size,weight){
 const face=weight>=600?'Film Bold':'Film Latin',font=textFont(size,weight)
 const s=str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
 const src='<svg xmlns="http://www.w3.org/2000/svg" width="4096" height="512"><text x="0" y="300" font-family="'+face+'" font-size="'+size+'">'+s+'</text></svg>'
 const svg=convertSVGTextToPath(src).toString(),list=[]
 c.font=font;c.textBaseline='alphabetic';c.textAlign='left'
 const box=c.measureText('Hg'),w=c.measureText(str).width
 const paths=[...svg.matchAll(/transform="translate\(([-.\de+]+) [^)]+\)" d="([^"]*)"/g)]
 for(let i=0;i<paths.length;i++){
  const [,x,d]=paths[i]
  if(!d)continue
  // Canvas applies pair kerning. SVG's per-character layout may omit it.
  const dx=paths.length===str.length?w-c.measureText(str.slice(i)).width:+x
  list.push({x:dx,d,path:new Path2D(d)})
 }
 if(!list.length)throw Error('No outlines for '+str)
 return {list,dy:(box.actualBoundingBoxAscent-box.actualBoundingBoxDescent)*.5,w}
}
function letters(str,x,y,size,color=W,t=1,a=0,b=1,alpha=1,opt={}){
 if(t<=a||alpha<.001)return
 if(t>=b)return label(str,x,y,size,color,alpha,opt)
 const p=clamp((t-a)/(b-a)),k=[str,size,opt.weight||400].join(';')
 scope(alpha,()=>{
  if(!cache.has(k)){if(cache.size>=256)cache.clear();cache.set(k,build(str,size,opt.weight))}
  const {list,dy,w}=cache.get(k),s=Math.min(1,(opt.maxWidth||4000)/w)
  const left=x-(opt.align==='left'?0:opt.align==='right'?1:.5)*w*s
  const lag=Math.min(.73,(list.length-1)*.09)
  c.translate(left,y+dy);c.scale(s,1)
  c.strokeStyle=c.fillStyle=color;c.lineJoin=c.lineCap='round'
  const base=c.globalAlpha
  c.lineWidth=Math.min(2.4,Math.max(1.35,size*.024))
  for(let i=0;i<list.length;i++){
   const {x:dx,d,path}=list[i],u=clamp((p-lag*i/Math.max(1,list.length-1))/(1-lag))
   if(!u)break
   c.save();c.translate(dx,0)
   const pen=S(u/.66),trace=1-S((u-.55)/.4),fill=S((u-.43)/.53)
   if(u>.006&&trace>.001){c.globalAlpha=base*trace;c.stroke(pen>.999?path:new Path2D(d).trim(0,pen,false))}
   if(fill>.001){c.globalAlpha=base*fill;c.fill(path)}
   c.restore()
  }
 })
}
module.exports={letters}
