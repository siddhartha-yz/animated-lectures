// Three Doors, from the hand drawing in the lectures. One vertical hinge per door.
// Local units: arch extends ±106 x ±145. Opening swings the free edge toward us.
const {c,W,K,prep,write,scope,line,ring,disk}=require('../../core/stage.cjs')
const {ink,hand,rgb}=require('../../core/hand.cjs')
const {Path2D}=require('@napi-rs/canvas')
const clamp=u=>Math.max(0,Math.min(u,1))
const frame='#A790FF',sky='#67BEFF',gold='#FFDC48',aqua='#60E2EB'
async function init(){
 for(let i=1;i<=3;i++)await prep('door7-'+i,''+i,W)
}
const arch='M-105 137 L-105 -35 C-105 -173 105 -173 105 -35 L105 137Z'
const inner='M-94 133 L-94 -35 C-94 -160 94 -160 94 -35 L94 133'
const outer=new Path2D(arch)
function face(project,x,y,r,d=0){
 const u=project(-x,y,d),v=project(-x,-35,d),w=project(x,-35,d),b=project(x,y,d)
 const l=project(-x,-35-1.333333*r,d),m=project(x,-35-1.333333*r,d)
 return 'M'+u+' L'+v+' C'+l+' '+m+' '+w+' L'+b+'Z'
}
function door(n,x,y,s=1,opt={}){
 const {p=1,open=0,chosen=0,focus=0,colour=aqua,empty=0,number=clamp((p-.34)/.66)}=opt
 if(p<=0)return
 c.save();c.translate(x,y);c.scale(s,s)
 const col=rgb(frame,colour,focus)
 c.fillStyle=K;c.fill(outer)
 ink(arch,col,5,clamp(1.36*p))
 ink(inner,sky,2.2,clamp((p-.22)*1.28))
 const phi=2.008*open,z=Math.sin(phi),co=Math.cos(phi),h=91
 const project=(u,v,d=0)=>{const f=1110/(1110-(h-u)*z+d*co)
   return [h+((u-h)*co-d*z)*f,v*f]}
 if(empty>0)hand('nothing',0,-6,.469,empty,0,1,'#7CE7AD',6)
 if(p>.18){
  const k=clamp((p-.18)/.82)
  const d=face(project,91,132,91),innerFace=face(project,75,116,75)
  if(open>.01){
   const edge=face(project,91,132,91,9)
   c.fillStyle=col;c.fill(new Path2D(edge))
   const [u,v,a,b]=[project(-h,132,9),project(-h,-35,9),project(-h,132),project(-h,-35)]
   c.fill(new Path2D('M'+u+'L'+v+'L'+b+'L'+a+'Z'))
  }
  scope(k,()=>{c.fillStyle=rgb('#141436','#124042',focus);c.fill(new Path2D(d))})
  ink(d,col,3.4,k)
  ink(innerFace,rgb('#7263BB',colour,focus),2.45,clamp((k-.2)*1.25))
  if(co>.04){
   const [u,v]=project(0,-10),g=1110/(1110-z*h)
   c.save();c.translate(u,v);c.scale(g*g*co,g);c.translate(-x,-y)
   write('door7-'+n,x,y,119,number,0,1,clamp(co*10))
   c.restore()
  }
  const [u,v]=project(-69,45)
  scope(clamp((k-.56)/.44),()=>{
   disk(u,v,11.5,K);ring(u,v,10,gold,2.3);disk(u,v,5.2,gold)
  })
 }
 if(chosen>0){
  ink('M-50 -171 C-184 -145 -185 33 -128 128 C-88 193 58 196 125 128 C184 64 171 -92 99 -147 Q39 -193 -64 -171',sky,5.5,chosen)
 }
 c.restore()
}
module.exports={init,door}
