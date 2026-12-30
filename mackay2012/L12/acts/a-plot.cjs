// The p.7 scatter plot. The group symbols and circular centres are separate marks.
// The same coordinates unfold first as an example and later as the data set.
const {c,mix,E,W,G,V,C,Y,B,scope,ring,line,along,mark,load,ramp,letters,stroke,disk,ink}=require('./ink.cjs')
const {groups,centres,symbols}=require('./a-points.cjs')
const cols=[C,G,B,Y]
async function init(){
 const list={}
 for(let i=0;i<=10;i+=2)list['num'+i]=String(i)
 await load(list)
}
function symbol(x,y,r,col,shape,p,w,alpha=1){
 if(p<.01)return
 scope(alpha,()=>{
  c.translate(x,y)
  if(shape==='cross'||shape==='diamond')c.rotate(Math.PI/4)
  if(shape==='plus'||shape==='cross'){
   along(-r,0,r,0,Math.min(1,p*1.55),col,w)
   along(0,-r,0,r,Math.max(0,(p-.37)/.63),col,w)
  }else{
   const z=r*.8
   ink('M '+(-z)+' '+(-z)+' h '+2*z+' v '+2*z+' h '+(-2*z)+' z',col,w,p)
  }
 })
}
function plot(t,x,y,h,p,opt={}){
 const u=h/10,left=x-h/2,base=y+h/2, X=i=>left+u*i,Y=j=>base-u*j
 const {axes=1,values=1,dots=1,centers=1,lift=0,small=false}=opt
 const s=Math.pow(h/640,.65)
 scope(axes,()=>{
   along(left,base,X(10),base,E(p,0,.36),W,3.3,1,14*s)
   along(left,base,left,Y(10),E(p,0,.36),W,3.3,1,14*s)
   for(let i=0;i<=10;i+=2){
    const a=.16+.015*i,b=a+.19
    if(i){
     along(X(i),base,X(i),base+10*s,E(p,a,b),W,2.5)
     along(left,Y(i),left-10*s,Y(i),E(p,a,b),W,2.5)
     mark('num'+i,X(i),base+32*s,32*s,p,a,b,values)
     mark('num'+i,left-36*s,Y(i),32*s,p,a,b,values)
    }else mark('num0',left-23*s,base+27*s,32*s,p,a,b,values)
   }
 })
 for(let k=0;k<4;k++){
   const col=cols[k]
   const [cx,cy]=centres[k]
   for(let i=0;i<groups[k].length;i++){
    const [u,v]=groups[k][i]
    const a=.22+k*.106+i*.02
    const px=X(u),py=Y(v)
    const pp=E(p,a,a+.15)
    symbol(px,py,12*s,col,symbols[k],pp,3.4*s,dots*(1-lift))
    if(lift>0)disk(px,py,6.5*s*pp,W,lift)
   }
   const f=E(p,.68+.045*k,.85+.045*k)
   scope(centers*(1-lift),()=>{
    ring(X(cx),Y(cy),21*s,col,3.8*s,1,f)
    symbol(X(cx),Y(cy),11*s,W,'plus',E(f,.16,.77),2.8*s)
    symbol(X(cx),Y(cy),11*s,W,'cross',E(f,.42,1),2.8*s)
   })
 }
}
module.exports={plot,init,symbol,cols}
