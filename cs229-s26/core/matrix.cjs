// MathJax draws a large delimiter using two caps and a stretched stem
// cropped by a nested SVG viewport. Convert these three paths to a single
// connected outline for Write, so a partial stroke has no projecting ends.
const {Path2D,PathOp}=require('@napi-rs/canvas')
const caps={'239C':['239B','239D'],'239F':['239E','23A0'],
            '23A2':['23A1','23A3'],'23A5':['23A4','23A6']}
function delimiters(glyphs){
 const out=[]
 for(const g of glyphs){
  const pair=caps[g.code]
  if(!pair){out.push(g);continue}
  const bottom=out.pop(),top=out.pop()
  if(!top || top.code!==pair[0] || bottom.code!==pair[1] ||
     [top,bottom].some(p=>p.X!==g.X || p.S!==g.S || p.part!==g.part || p.group!==g.group) ||
     top.T!==bottom.T || top.T>=0)throw Error('unexpected MathJax fence: '+g.code)
  // All calculations use the coordinate system of the upper cap.
  const shift=(bottom.Y-top.Y)/top.T
  const lo=shift+bottom.path.computeTightBounds()[3],hi=top.path.computeTightBounds()[1]
  const [x,,r]=g.path.computeTightBounds()
  const span=new Path2D()
  // A short overlap keeps joins continuous on both curved and flat ends.
  span.rect(x,lo-24,r-x,hi-lo+48)
  const path=new Path2D(top.path),lower=new Path2D(bottom.path)
  lower.transform({a:1,b:0,c:0,d:1,e:0,f:shift})
  path.op(span,PathOp.Union);path.op(lower,PathOp.Union)
  const d=path.toSVGString()
  if(!d || (d.match(/M/g)||[]).length!==1)throw Error('unjoined matrix delimiter '+g.code)
  out.push({...top,code:top.code+'-'+g.code+'-'+bottom.code,path,d})
 }
 return out
}
module.exports={delimiters}
