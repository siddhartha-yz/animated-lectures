// Small independent comparison against every sweep in the live run.
// The tie choice below agrees with the pixels of the 7 observed ties for DJC.
// It is local to these data. No threshold convention is added to the lecture.
const projections=require('./c-projection.cjs')
const {c,W,C,T,Y,G,V,R,B,K,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,box,disk,along,fly,
       curve,ring,line,local,letters,ink,hand,slant,M,beam,stroke,layout,paint,move,pulse}=require('./ink.cjs')
const {mem,col,pixels,diff,pt,dot,block,silver}=require('./pixels.cjs')
const {weight}=require('./b-weights.cjs'),{clause}=require('./script.cjs')
const opposite=s=>[...s].map(h=>h==='1'?'0':'1').join('')
const patterns=[...mem.slice(0,3),...mem.slice(0,3).map(opposite),projections[28].at(-1),projections[32].at(-1)]
const hue=[C,Y,G,C,Y,G,V,'#FF9F61']
const sym=['D','J','C',M`\bar D`,M`\bar J`,M`\bar C`,'Q']
const keys=['lcD','lcJ','lcC','lcAntiD','lcAntiJ','lcAntiC','lcQ','lcAleph']
function verify(x){
 let bits=[...x].map(b=>+b*2-1)
 for(let i=0;i<25;i++){
   let v=0
   for(let j=0;j<25;j++)v+=weight(i,j)*bits[j]
   bits[i]=v>0?1:-1
 }
 return bits.map(n=>(n+1)/2).join('')
}
const trials=projections.map(([ts,noise,j,...frames],i)=>{
 const src=mem[j-1],initial=frames[0],final=frames.at(-1),f=diff(src,initial)
 for(let k=1;k<frames.length;k++){
   if(verify(frames[k-1])!==frames[k])throw Error('changed trace '+ts+' #'+k)
 }
 if(frames.at(-2)!==final)throw Error('missing final test '+ts)
 return {ts,noise,j:j-1,src,initial,final,f,frames,answer:patterns.indexOf(final)}
})
async function init(){
 const sheet={lcNo:[M`0`,W],lcEq:'=',lcQm:['?',W],lcMultiply:M`\times`,lcNeg:['(-1)',R],
    lcMinus:['-',R],lcMinus1:['-1',R],lcOne:['+1',G],lcRatio:M`\frac1{25}`}
 for(let i=0;i<sym.length;i++)sheet[keys[i]]=[sym[i],hue[i]]
 for(let tr of trials)sheet['lcNoise'+tr.noise]=['0.'+String(tr.noise).padStart(2,'0'),V]
 for(let i=1;i<=12;i++)sheet['lcCount'+i]=[''+i,W]
 await load(sheet)
}
function name(t,i,x,y,size,a,b,alpha=1){
 if(i<0)return
 if(i===7)letters('aleph',x,y,size*.816,hue[i],t,a,b,alpha)
 else if(i<7)mark(keys[i],x,y,size,t,a,b,alpha)
}
// A centred local coordinate system keeps mixed-size TeX legible at any zoom.
function view(x,y,z,fn){
 c.save();c.translate(x,y);c.scale(z,z);c.translate(-960,-445);fn();c.restore()
}
function paintImage(src,x,y,s,color,q={}){
 const {alpha=1,mask,trace,traceColor=R,off=silver}=q
 pixels(src,x,y,s,color,{...q,focus:(i,h,b)=>trace&&trace.includes(i)?traceColor:q.focus?q.focus(i,h,b):h,
   visit:(i,X,Y,b,h)=>{
     if(!b&&trace&&trace.includes(i))dot(X,Y,s,h,1.42)
     if(q.visit)q.visit(i,X,Y,b,h)
   }})
}
function image(t,j,x,y,s,a,b,opt={}){
 pixels(patterns[j],x,y,s,hue[j],{p:ramp(t,a,b),...opt})
}
// The projector prints a new line after all 25 positions are visited.
// The pulse is the position being considered, never a moving particle.
function sweep(t,q,x,y,s,a,b,neutral=null){
 const {frames,j,answer}=q
 const count=frames.length-1,p=clamp((t-a)/(b-a))*count
 const run=Math.min(count-1,p|0),progress=p-run
 const src=frames[run],dst=frames[run+1]
 const visit=(i,X,Y,b,h)=>{
   if(t<a||t>=b)return
   const z=progress*25
   const l=win(z,i-.3,i+1.34,.494)
   if(l>.001){
     along(X-.316*s,Y+s*.512,X+.316*s,Y+s*.512,1,W,4.14,l)
     if(!b)dot(X,Y,s,W,1.47*l)
   }
 }
 const blend=i=>E(progress*25,i-.27,i+1.23)
 const shade=rgb(hue[j],neutral||hue[answer],E(p,count-1.23,count-.36))
 pixels(src,x,y,s,shade,{target:dst,blend,visit,
    focus:(i,h,full)=>{
      if(p>=count-1)return h
      const bit=(blend(i)<.5?src:dst)[i]
      return q.f.includes(i)&&bit===q.initial[i]&&run===0?R:h
    }})
}
function tick(t,x,y,a,col=G){
 ink('M '+(x-17)+' '+y+' l 11 14 q 10 -22 26 -38',col,5.62,E(t,a,a+.347))
}
function cross(t,x,y,a,r=16,col=R){
 along(x-r,y-r,x+r,y+r,E(t,a,a+.212),col,5.04)
 along(x+r,y-r,x-r,y+r,E(t,a+.194,a+.408),col,5.04)
}
module.exports={init,view,opposite,patterns,hue,keys,trials,sweep,paintImage,image,name,tick,cross}
