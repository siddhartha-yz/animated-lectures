// Original projector bitmaps, read row by row. Blackboard labels are *not* font glyphs.
// p.17 @ / . encoded here as 1 / 0. M, X and S follow the live printout at 3067.90.
const {c,C,G,V,Y,R,B,T,W,scope,clamp,stroke,E,ramp,mix,rgb,disk,line,box,ink}=require('./ink.cjs')
const strip=s=>s.replace(/ /g,'')
const data={
 D:strip('11110 01001 01001 01001 01110'),
 J:strip('11111 00010 00010 10010 11100'),
 C:strip('01111 10000 10000 10000 01111'),
 M:strip('10001 11011 10101 10001 10001'),
 X:strip('01010 10101 01010 10101 01010'),
 S:strip('01110 10000 01110 00001 01110'),
 d:strip('11110 01001 01011 01100 01110'),
 j:strip('11101 00000 00011 10010 10100'),
 c:strip('01101 10000 10101 10000 01111')
}
const mem=[data.D,data.J,data.C,data.M,data.X,data.S]
const col=[C,Y,G,V,'#FF9246','#FF8CB1'],silver='#C8DDEE'
function diff(src,dst){
 const p=[]
 for(let i=0;i<src.length;i++)if(src[i]!==dst[i])p.push(i)
 return p
}
function pt(i,x,y,s,ratio=1.15){return [x+(i%5-2)*s,y+(Math.floor(i/5)-2)*s*ratio]}
function dot(x,y,s,col,p=1){if(p>.001)disk(x,y,Math.max(1.85,s*.098)*p,col)}
function block(x,y,s,col,p=1){
 if(p<.001)return
 const L=s*.404,h=s*.486
 if(p>.999)return box(x-L,y-h,L*2,h*2,col)
 // Trace a cell before filling it. At small sizes, reveal a single face.
 if(s<14)return box(x-L,y-h,L*2,2*h*p,col)
 const a=E(p,.41,.997)
 box(x-L,y-h,L*2,h*2,col,a)
 if(a<.999)ink('M '+(x-L)+' '+(y-h)+' h '+L*2+' v '+h*2+' h '+(-L*2)+' Z',col,
     Math.min(s*.09,4),clamp(p*1.57),1-a)
}
function pixels(src,x,y,s,color=C,opt={}){
 const {p=1,alpha=1,target=src,blend=0,off=silver,ratio=1.15,visit,omit,flipCol,flipOff,focus}=opt
 if(alpha<.001||typeof p!=='function'&&p<.001)return
 const order=typeof p==='function'?p:i=>p>=1?1:clamp((p-i*.029)/.304)
 const trans=typeof blend==='function'?blend:i=>blend
 scope(alpha,()=>{
  for(let i=0;i<25;i++){
   if(omit&&omit.includes(i))continue
   const [px,py]=pt(i,x,y,s,ratio),z=order(i)
   if(z<=0)continue
   const change=src[i]!==target[i]
   const q=change?clamp(trans(i)):0
   let b=(q<.5?src:target)[i]==='1'
   const full=typeof color==='function'?color(i):color
   const blank=typeof off==='function'?off(i):off
   const shade=change&&q<.5?(b?flipCol:flipOff):null
   let hue=shade||(b?full:blank)
   if(focus)hue=focus(i,hue,b)
   const w=s*(q===0||q===1?1:Math.abs(Math.cos(q*Math.PI)))
   if(w>.05){
    if(b)block(px,py,w,hue,z)
    else dot(px,py,w,hue,z*clamp(w/s*2))
   }
   if(visit)visit(i,px,py,b,hue)
  }
 })
}
module.exports={strip,data,mem,col,silver,pt,dot,block,pixels,diff}
