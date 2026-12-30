// Recheck the live runs against the independently transcribed weight masks.
// Zero ties to -1 reproduce these printouts. Do not label this as a theorem.
const {c,W,C,T,Y,G,V,R,B,E,scope,win,pulse,mix,ramp,clamp,rgb,along,fly,ink,slant,mark,row,letters,load,M,local}=require('./ink.cjs')
const {mem,col,pixels,pt,dot,diff,silver}=require('./pixels.cjs')
const {opposite,tick,cross,paintImage}=require('./c-live.cjs')
const {clause}=require('./script.cjs')
const {weight}=require('./b-weights.cjs')
const {damage,tests}=require('./d-projection.cjs')
const erased=new Uint8Array(625)
for(let k=0;k<3;k++){
 if(damage[k].length!==79)throw Error('damaged link count')
 for(let z of damage[k]){
   const i=z/25|0,j=z%25
   if(i>=j||erased[z])throw Error('bad symmetry '+z)
   erased[z]=erased[j*25+i]=k+1
 }
}
function w(i,j,n=3,d=0){return erased[i*25+j]&&erased[i*25+j]<=d?0:weight(i,j,n)}
function check(t,n,d,frames){
 let u=[...frames[0]].map(v=>+v*2-1)
 for(let f=1;f<frames.length;f++){
   for(let i=0;i<25;i++){
     let a=0
     for(let j=0;j<25;j++)a+=w(i,j,n,d)*u[j]
     u[i]=a>0?1:-1
   }
   if(u.map(x=>(x+1)/2).join('')!==frames[f])throw Error('sweep '+t+':'+f)
 }
 if(frames.at(-1)!==frames.at(-2))throw Error('stability '+t)
}
function trial([ts,n,d,j,v,...frames]){
 check(ts,n,d,frames)
 const src=mem[j],initial=frames[0],final=frames.at(-1),f=diff(src,initial),wrong=diff(src,final)
 const anti=mem.indexOf(opposite(final))
 return {ts,n,d,j,v,src,initial,frames,final,f,wrong,anti}
}
const runs=tests.map(trial)
const keys=['lcD','lcJ','lcC','dmM','dmX','dmS']
async function init(){
 const pack={dmM:['M',V],dmX:['X',col[4]],dmS:['S',col[5]],dmBar:[M`\bar M`,V],
   dmAr:M`\longrightarrow`,dmArrow:M`\rightarrow`,dm05:['0.15',V],
   dm79:['79',T],dm158:['158',T],dm237:['237',T],dmSlash:['/',W],dm300:['300',W]}
 for(let v=0;v<=17;v++)pack['dmV'+v]=['0.'+String(v).padStart(2,'0'),V]
 for(let n=1;n<=6;n++)pack['dmN'+n]=[String(n),V]
 await load(pack)
}
function fraction(t,x,y,s,d,a,b){
 const z=(b-a)/3
 row(t,x,y,s,[['dm'+(79*d),a,a+z*1.27],['dmSlash',a+z*1.29,a+z*1.73],['dm300',a+z*1.74,b]],.051)
}
function result(t,x,y,size,a,ok,k=0,color){
 if(t<=a)return
 local(x,y,size,()=>{
   if(ok)tick(t,0,0,a,color||G)
   else cross(t,0,0,a,16,color||R)
   if(k){
     for(let i=0;i<k;i++){
       const b=a+.36+.14*i
       ink('M '+(20+21*i)+' 0 q 5 -11 10 0 q 5 11 11 0',Y,3.84,E(t,b,b+.155))
     }
   }
 })
}
function pass(t,q,x,y,s,a,b){
 const count=q.frames.length-1
 const f=count*ramp(t,a,b),i=Math.min(count-1,Math.floor(f)),z=(f-i)*25
 const first=q.frames[i],next=q.frames[i+1]
 const blend=k=>E(z,k-.24,k+1.13)
 const color=q.anti>=0?rgb(col[q.j],col[q.anti],E(f,count-1.38,count-.35)):col[q.j]
 pixels(first,x,y,s,color,{target:next,blend,focus:(k,h,full)=>{
   if(i>0||!q.f.includes(k))return h
   return rgb(R,h,blend(k))
 },visit:(k,u,v,full,h)=>{
   if(t<a||t>b||b-a<.5)return
   const alpha=win(z,k-.38,k+1.22,.416)
   if(alpha>.01)along(u-.365*s,v+.535*s,u+.365*s,v+.535*s,1,W,3.67,alpha)
 }})
}
// Adjacent trials replace only the affected row of the stationary comparison.
// Holding the other rows leaves time to inspect even very short demonstrations.
function compare(t,q,when,points,y,s,opt={}){
 const [a,h,k,b]=when
 const [x,u,v]=points
 const {alpha=1,light=()=>0,clean=-1,jitter=true,arrow=true,annotate=false}=opt
 if(alpha<.001)return
 scope(alpha,()=>{
  const on=E(t,a,h),run=E(t,k,k+(b-k)*.32)
  const hi=(i,h,b)=>rgb(h,R,light(i))
  function drawOff(i,X,Y,full,h){if(!full&&light(i)>.001)dot(X,Y,s,h,1+.78*light(i))}
  if(clean>=0)pixels(q.src,x,y,s,col[q.j],{p:clean,focus:hi,visit:drawOff})
  const base=opt.noiseAlpha==null?1:opt.noiseAlpha
  const noise=E(t,h,k)
  if(t>=a&&base>.001&&on>0){
   const tr=i=>q.f.indexOf(i)
   const flip=i=>tr(i)===-1?0:E(noise,.12*tr(i),1-.12*(q.f.length-tr(i)-1))
   pixels(q.src,u,y,s,col[q.j],{p:jitter?on:1,alpha:base,target:q.initial,blend:flip,
      focus:(i,h,b)=>tr(i)<0?h:rgb(h,R,flip(i)),
      visit:(i,X,Y,b,h)=>{if(!b&&tr(i)>=0)dot(X,Y,s,h,1+.566*flip(i))}})
  }
  if(arrow&&t>=a){
   const d=2.871*s
   along(x+d,y,u-d,y,on,silver,3.13,base,11)
   along(u+d,y,v-d,y,run,W,3.59,base,12)
  }
  scope(run,()=>{
   if(t<b)pass(t,q,v,y,s,k,b)
   else pixels(q.final,v,y,s,q.anti<0?col[q.j]:col[q.anti],{focus:hi,visit:drawOff})
  })
  if(annotate){
   const z=b+.34
   if(q.anti>=0)mark('dmBar',v,y+s*4,50,t,2999.49,3000.64)
   else if(!q.wrong.length)mark(keys[q.j],v,y+s*4,50,t,b,z)
  }
 })
}
function describe(t,x,y,s,q,a,b,alpha=1){
 if(!q.v)return
 const l=lerp=>mix(a,b,lerp),flips=q.f.length
 clause(t,x,y,s,[['@dmV'+q.v,a,l(.32)],['noise',l(.25),l(.54),W],
    ['@lcCount'+flips,l(.56),l(.72),W,.83],[flips===1?'flip':'flips',l(.68),b,W]],alpha)
}
module.exports={runs,w,erased,check,trial,init,keys,fraction,result,pass,compare,describe}
