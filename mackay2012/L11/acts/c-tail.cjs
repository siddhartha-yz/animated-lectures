const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S

// Projected sketch pp. 33 and 36: the crossing height is about half the peak.
// The distance in units of sigma is only graphical. No numerical scale is stated.
const s=183,mu=1.15,x0=960
const g=(z,m)=>Math.exp(-.5*(z-m)**2),one=z=>g(z,-mu),two=z=>g(z,mu)
const both=z=>one(z)+two(z)
const logit=z=>two(z)/both(z)
function moment(f,l=0,r=9){
 let w=0,z=0
 for(let i=0;i<20000;i++){
  const v=l+(i+.5)/20000*(r-l)
  w+=f(v);z+=v*f(v)
 }
 return z/w
}
const update=moment(both),back=moment(z=>logit(z)*both(z),-9,9)
if(update<mu||Math.abs(back-mu)>1e-6)throw Error('conditional moments')
const X=z=>960+s*z
const xs=4.47
function trace(start,end,val,tint,width,a=1){
 if(a<.001||end<=start)return
 c.beginPath()
 const count=Math.ceil(39*(end-start))
 for(let j=0;j<=count;j++){
  const z=mix(start,end,j/count)
  if(j)c.lineTo(X(z),val(z));else c.moveTo(X(z),val(z))
 }
 stroke(tint,width,a)
}
function band(l,r,bot,top,col,a,hatch=false){
 if(a<.002||r-l<.001)return
 const n=Math.ceil(50*(r-l))
 scope(a,()=>{
  c.beginPath();c.moveTo(X(l),bot(l))
  for(let i=0;i<=n;i++){const z=mix(l,r,i/n);c.lineTo(X(z),top(z))}
  for(let i=n;i>=0;i--){const z=mix(l,r,i/n);c.lineTo(X(z),bot(z))}
  c.closePath();c.fillStyle=col
  if(!hatch){c.fill();return}
  c.clip()
  for(let x=X(l)-480;x<X(r)+30;x+=18)line(x,670,x+450,30,col,3.6)
 })
}
function pair(t,soft){
 const time=soft?1810:t
 const y=soft?452:559,h=soft?276:334
 const add=soft?E(t,2438.67,2445.32):0
 const hardRight=soft?1:E(t,1792.88,1797.16)
 const hardLeft=soft?0:win(t,1797.21,1801.99,1.08)
 const chalk=soft?1-E(t,2433.3,2436.4):1
 const take=soft?E(t,2435.02,2437.89):0
 const y2=z=>y-h*two(z),y1=z=>y-h*one(z),total=z=>y-h*both(z)
 const cut=()=>y
 // At a hard boundary take the entire mixture on that side.
 if(hardRight){
  const x=xs*hardRight
  band(0,x,cut,y2,O,.29*chalk)
  band(0,x,cut,y2,O,.9*chalk,true)
  band(0,x,y2,total,C,(.23+.47*win(t,1812.09,1817.64,1.15))*chalk)
  band(0,x,y2,total,C,.81*chalk,true)
  trace(0,x,total,W,3.7,.97*chalk)
  if(hardLeft)band(-xs,0,cut,total,C,.31*hardLeft)
  if(!soft){
   const loss=win(t,1810.04,1816.2,.98)
   band(-2.9,0,cut,y2,O,.57*loss)
   band(-2.9,0,cut,y2,O,loss,true)
   rule(t,633,432,879,500,1809.99,1811.4,O,4,loss,17)
   rule(t,1212,149,1019,236,1812.32,1813.81,C,4,win(t,1812.29,1817.54,.92),17)
  }
 }
 if(soft){
  // Swap the indicator by the exact posterior. The resulting right-hand
  // component under the sum is identically its original Gaussian.
  const active=z=>y-h*both(z)*logit(z)
  const hi=mix(-xs,xs,E(t,2436.38,2444.19))
  band(-xs,hi,cut,active,O,.44)
  band(-xs,hi,active,total,C,.30)
  trace(-xs,hi,total,W,3.3,.83)
 }
 rule(time,X(-xs),y,X(xs),y,1770.23,1772.22,W,3.8)
 for(let j=0;j<2;j++){
   const z=(j?1:-1)*mu,x=X(z),col=j?O:C
   const p=E(time,1771.72+j*2,1774.43+j*2)
   trace(-xs,mix(-xs,xs,p),j?y2:y1,col,5.9)
   const a=1781.12+2.26*j
   rule(time,x,y-21,x,y+27,a,a+.84,W,4)
   at(j?'cam2':'cam1',x,y+81,60,time,a+.79,a+2.56)
   const u=soft?1-E(t,2447.6,2450.35):E(t,j?1815.75:1825.29,j?1818.23:1827.78)
   const show=soft?1:win(t,j?1805.76:1823.49,1839.57,1.49)
   const M=X((j?1:-1)*mix(mu,update,u))
   if(show>0){
     disk(M,y,13.2,col,show)
     ring(M,y,15.2,W,2.45,show)
     if(!soft||t<2448.5)line(M,y-47,M,y-18,col,4.5,show)
   }
 }
 rule(time,x0,y+127,x0,y-h-111,1790.73,1792.69,W,3.7,chalk)
 if(!soft){
  const mood=E(t,1828.69,1831.67)
  local(1490,242,1,()=>{
   ring(0,0,88,Y,5.3,1,E(t,1828.69,1829.95))
   for(const x of [-28,27])disk(x,-23,5.2*E(t,1829.94,1830.47),Y)
   ink('M -39 42 Q -9 -19 31 36',Y,5.5,E(t,1830.29,1831.64))
  },.105)
  if(t>1832)letters('MAP',1494,396,62,Y,t,1832.16,1834.37)
 }else{
   const up=E(t,2441.2,2444.44)
   const v=844
   rule(t,X(-xs),v,X(xs),v,2440.41,2441.68,quiet,3.3)
   trace(-xs,mix(-xs,xs,up),z=>v-217*logit(z),O,5.5)
   const sweep=win(t,2442.22,2447.98,.8)
   const z=mix(-2.58,2.87,E(t,2442.69,2447.95))
   const x=X(z)
   if(sweep>.01){
    scope(sweep,()=>{c.setLineDash([7,10]);line(x,y,x,v,W,2.4,.82)})
    line(x,y,x,y2(z),O,5.1,sweep);line(x,y2(z),x,total(z),C,5.1,sweep)
    disk(x,v-217*logit(z),9.5,Y,sweep)
    disk(x,y2(z),7,Y,sweep)
   }
 }
}
const quiet='#BDD3E7'
function draw(t){
 const q=E(t,1838.11,1841.89)
 scope(1-E(t,1840.94,1844.88),()=>frame(960,448+209*q,1-.49*q,()=>pair(t,false),960,448))
}
module.exports={draw,pair}
