// Expand nested TeX formulas without dissolving fractions or drawing through
// the counters. The old glyph sequence must be a subsequence of the new one.
// Moving glyphs are painted once. Only genuinely new glyphs are Written.
// Axis convention is the same as at() from ink.cjs.
const {book,c,geom,at,paint,E,ramp,mix}=require('./ink.cjs')
const {drawWrite}=require('../../core/write.cjs')
const key=k=>'k16_'+k
const plans=new Map()
function plan(a,b){
 const pair=a+' / '+b
 if(plans.has(pair))return plans.get(pair)
 const src=book.get(key(a)),dst=book.get(key(b))
 if(src.col!==dst.col)throw Error('different ink: '+pair)
 const old=src.shapes,now=dst.shapes
 const matched=[],fresh=[]
 let i=0
 for(let j=0;j<now.length;j++){
   const u=old[i],v=now[j]
   if(!u||u.code!==v.code||!!u.bar!==!!v.bar){fresh.push(v);continue}
   i++
   matched.push([u,v])
 }
 if(i!==old.length)throw Error('cannot expand '+pair)
 const result={src,dst,matched,fresh}
 plans.set(pair,result)
 return result
}
function extend(t,q,key2,a,b){
 const {k,x,y,size}=q
 if(t<=a){paint(t,[q]);return}
 if(t>=b){at(key2,x,y,size,t,-1,0);return}
 const {src,dst,matched,fresh}=plan(k,key2)
 const u=ramp(t,a,b),m=E(u,0,.61),interp=(s,d)=>mix(s,d,m)
 const dy=interp(geom[k].dy-src.oy,geom[key2].dy-dst.oy)
 const scale=interp(src.scale,dst.scale)
 const shapes=matched.map(([p,q])=>{
  const out={...q,span:1,start:0}
  for(let k of ['X','Y','S','T'])out[k]=interp(p[k],q[k])
  if(q.bar)out.bar=q.bar.map((v,i)=>interp(p.bar[i],v))
  return out
 })
 drawWrite(c,{ox:0,oy:0,col:src.col,scale,shapes},x,y+dy*size,size,1,1)
 const f=fresh.map((v,i)=>({...v,start:.27+.34*i/Math.max(1,fresh.length-1),span:.39}))
 drawWrite(c,{...dst,shapes:f},x+size*geom[key2].dx,y+size*geom[key2].dy,size,u,1)
}
module.exports={extend,plan}
