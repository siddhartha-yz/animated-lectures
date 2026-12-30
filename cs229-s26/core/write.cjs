// Match studio/core/tex.ts paintTex (MIT 6.041) on the exact glyphs of the E08 layout.
// Skia's trim traces contours without stroking any jumps between disconnected paths.
const {Path2D}=require('@napi-rs/canvas');
const sat=x=>Math.max(0,Math.min(1,x)),ease=x=>{let u=sat(x);return u*u*(3-2*u)};
function shapes(root,ad){
 const [vx,vy,width,height]=ad.getAttribute(root,'viewBox').split(' ').map(Number);
 const scale=Math.min(Math.ceil(width*.416)/width,Math.ceil(height*.416)/height)/416;
 const glyphs=[];
 function visit(el,X,Y,S,T,part,group){
  let kind=ad.kind(el);
  if(kind.startsWith('#'))return;
  const attr=k=>ad.getAttribute(el,k)||'';
  part=attr('class').trim()||part;
  const transform=attr('transform');
  if(transform.replace(/(translate|scale)\([^)]+\)/g,'').trim())throw Error(transform);
  for (const [,op,args] of transform.matchAll(/(translate|scale)\(([^)]+)\)/g)){
   let [a,b]=args.trim().split(/[ ,]+/).map(Number);
   if(op=='translate'){X+=a*S;Y+=(b||0)*T}else{S*=a;T*=b??a}
  }
  if(kind=='path'&&attr('d')&&!['A0','20'].includes(attr('data-c'))){
   glyphs.push({part,group,X,Y,S,T,code:attr('data-c'),path:new Path2D(attr('d')),d:attr('d')})
  }else if(kind=='rect'){
   glyphs.push({part,group:1,X,Y,S,T,bar:['x','y','width','height'].map(k=>+attr(k))})
  }else{
   let frac=attr('data-mml-node')==='mfrac'
   ad.childNodes(el).forEach((n,i)=>visit(n,X,Y,S,T,part,frac?(i===0?0:2):group))
  }
 }
 visit(root,-vx-width/2,-vy-height/2,1,1,'',null);
 return {glyphs,scale}
}
function drawWrite(g,m,x,y,size,progress,alpha){
 const list=m.shapes;
 const rate=m.scale*size;
 g.save();g.translate(x-m.ox*size,y-m.oy*size);g.scale(rate,rate);
 const base=g.globalAlpha*alpha;
 g.strokeStyle=g.fillStyle=m.col;g.lineJoin=g.lineCap='round';
 for (const gl of list){
  const p=Array.isArray(progress)?progress[gl.group]:progress;
  const u=sat((p-gl.start)/gl.span);
  if(!u)continue;
  g.save();g.transform(gl.S,0,0,gl.T,gl.X,gl.Y);
  if(gl.bar){
   const [a,b,w,h]=gl.bar;
   g.globalAlpha=base;g.fillRect(a-7.5,b-7.5,(w+15)*ease(u),h+15)
  }else{
   const opacity=1-ease((u-.5)/.35),fill=ease((u-.42)/.58);
   if(opacity>0){
    const s=ease(u/.58);
    if(s>.001){
     g.globalAlpha=base*opacity;g.lineWidth=1.65/(rate*Math.sqrt(Math.abs(gl.S*gl.T)));
     g.stroke(s>=1?gl.path:new Path2D(gl.d).trim(0,s,false))
    }
   }
   if(fill>0){
    g.globalAlpha=base*fill;g.fill(gl.path);
    // Same 15-unit border as the reference 4x plane.
    g.lineWidth=15;g.globalAlpha=base*fill*fill;g.stroke(gl.path)
   }
  }
  g.restore()
 }
 g.restore()
}
function schedule(shapes,split){
 if(!shapes.length)throw Error('empty Write group');
 return shapes.map((gl,i)=>{
  const group=split?shapes.filter(v=>v.group===gl.group):shapes;
  const n=group.length,lag=Math.min(.66,(n-1)*.05)
  return {...gl,start:lag*group.indexOf(gl)/Math.max(1,n-1),span:1-lag}
 })
}
module.exports={shapes,drawWrite,schedule}
