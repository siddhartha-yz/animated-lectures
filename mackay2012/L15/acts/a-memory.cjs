'use strict'
// pp.5–7. Keep the clues partial. Build a new, anonymous optical iris in
// greyscale; no portrait, film frame or title artwork enters the scene.
const {c,E,mix,scope,ramp,shape,face,local,curve,disk,ring,box,ink,clamp,rule,stroke,line,letters,at,load,win,underline,arrowPath,math,hand,Y,C,G,T,O,W,L,R,B}=require('./ink.cjs')
const {createCanvas}=require('../../core/base.cjs')
async function init(){
 await load({
  'a.049':['049',Y],'a.007':['007',C],'a.sq':['2',W],'a.eq':'=',
 })
}
const seed=(i,j)=>{const f=Math.sin(i*71.73+j*5789.21)*7368.21;return f-Math.floor(f)}
const grey=v=>{const k=Math.round(clamp(v)*255).toString(16).padStart(2,'0');return '#'+k+k+k}
const sample=(x,y)=>{
 const r=Math.hypot(x,y),a=Math.atan2(y,x),n=9
 const d=(a*n/(Math.PI*2)+1.75*r+.15+100)%1
 if(r>1)return 0
 if(r<.63)return .83-.32*r
 if(r<.664)return .067
 return .12+.69*(1-d)**.8-.22*(r-.68)
}
const pixels=[83,39,25].map((n,i)=>{
 const field=createCanvas(n,n),g=field.getContext('2d')
 for(let j=0;j<n;j++)for(let k=0;k<n;k++){
   const x=(k+.5)*2/n-1,y=(j+.5)*2/n-1
   let v=0
   for(let q=0;q<16;q++)v+=sample(x+((q%4)-1.5)/(2*n),y+(Math.floor(q/4)-1.5)/(2*n))/16
   g.fillStyle=grey(v+(Math.hypot(x,y)<1?(seed(j,k)-.5)*[.06,.21,.23][i]:0))
   g.fillRect(k,j,1,1)
 }
 return field
})
function iris(t,x,y,r,a,b,small=false){
 if(t<=a)return
 local(x,y,r,()=>{
  const p=E(t,a,b)
  if(p<.001)return
  c.beginPath();c.moveTo(0,0);c.arc(0,0,1,-Math.PI*.5,2*Math.PI*p-Math.PI*.5)
  c.closePath();c.clip()
  c.imageSmoothingEnabled=false
  c.drawImage(pixels[0],-1,-1,2,2)
  if(small)return
  for(let i=1;i<=2;i++){
    const start=i===1?85.34:86.49
    scope(E(t,start,start+.99),()=>c.drawImage(pixels[i],-1,-1,2,2))
  }
  // Give the entire image back once the lecturer has isolated a fragment.
  const u=win(t,95.65,102.21,1.85)
  if(u>0){
   c.fillStyle='#000000'
   const k=1-1.126*u
   c.fillRect(-1,k,2,1-k)
   c.fillRect(k,-1,1-k,2)
  }
 })
}
// The dimples are holes in *one* illustrated card. They stay at the
// same coordinates as the index card leaves the open filing drawer.
const holes=[[0,2],[1,1],[2,2],[3,0],[4,0],[5,2],[6,1],[7,2],[8,2],[9,0],[10,1],[11,1]]
const cell=(j,i)=>[-145+26*j,-22+i*26]
function record(t,x,y,s,a,b,mode=0){
 local(x,y,s,()=>{
   const f=E(t,a,b)
   const partial=mode===2
   if(!partial){
    shape('M-172 -89 L135 -89 L168 -57 L168 87 L-172 87 Z','#FBE39F','#FFE4B9',3.45,f)
    if(f<.43)return
    scope(E(f,.43,.91),()=>{
      for(let i=0;i<3;i++)line(-152,-35+i*26,146,-35+i*26,'#CCA573',1.6)
      for(let i=0;i<2;i++)line(-151,52+i*11,-84+i*21,52+i*11,'#AE744C',2.54)
      box(-146,-65,110,10,'#C58E59')
    })
   }
   for(const [i,[j,k]] of holes.entries()){
     const [px,py]=cell(j,k)
     const q=partial?E(f,i*.056,.36+i*.056):E(f,.57,.94)
     if(q<=0)continue
     if(!partial)box(px-6,py-8,12,14,'#151B29',q,1.5)
     else{
       shape('M'+(px-8)+' '+(py-10)+' h16 v19 h-16 Z',null,C,3.77,q)
     }
   }
 })
}
function drawer(t,d,z,a){
 const v=d===1?z:0
 const dx=153*v,dy=88*v
 const x=134,y=124+154*d
 const u=E(t,a,a+1.41)
 if(u<.001)return
 if(v>.023){
  c.save();c.beginPath();c.rect(x-dx-2,y+dy+148-347*v,421+dx,347*v+1);c.clip()
  face([[x-dx,y+dy],[x,y],[x+415,y],[x+415-dx,y+dy]],'#062B47',C,3.5)
  face([[x+415-dx,y+dy],[x+415,y],[x+415,y+142],[x+415-dx,y+dy+142]],'#1B4A6C',B,3.67)
  for(let i=5;i>=0;i--){
    const q=.96-i*.158
    const qx=x+32-q*dx,qy=y+q*dy-31*v-108*E(t,110.34+i*.23,111.43+i*.23)*(1-E(t,112.38,114.25))
    shape('M'+qx+' '+qy+' h213 v-19 h69 v19 h70 v150 h-352 Z',i===0?'#DBB466':'#B7E0F3','#163C60',3.58)
  }
  c.restore()
 }
 local(x-dx,y+dy,1,()=>{
   shape('M0 0 H415 V141 H0 Z','#0D4264','#6EDBFF',3.19,u)
   shape('M164 24 H251 V59 H164 Z','#214E6D','#AFE9FA',3.09,E(u,.25,.75))
   shape('M157 86 V106 H257 V86',null,'#D7F2FF',9,E(u,.44,1))
 })
}
function filing(t,x,y,s){
 const m=E(t,106.77,109.88)*(1-E(t,111.71,113.64))
 const z=Math.max(m,win(t,115.97,124.15,1.61))
 local(x,y,s,()=>{
  c.translate(-356,-336)
  const a=102.48
  shape('M118 105 L255 29 L695 29 L566 105 Z','#1A5984',C,4,E(t,a,a+1.39))
  shape('M566 105 L695 29 V544 L566 615 Z','#153C64',C,4,E(t,a+.42,a+1.61))
  shape('M118 105 H566 V615 H118 Z','#0B2134',C,4,E(t,a+.91,a+2.089))
  for(let j=2;j>=0;j--)drawer(t,j,z,a+1.24+(2-j)*.28)
  for(let i=0;i<2;i++)shape('M'+(151+342*i)+' 619 h44 v22 h-44 Z','#15405F',C,2.53,E(t,104.44,105.51))
 })
}
function drawerStory(t){
 const z=E(t,101.35,105.33),u=E(t,119.51,122.95),k=E(t,106.29,110.67)
 const x=mix(960,1307,z)
 const y=mix(402,397,z)-127*u
 const base=mix(288,194,z)-18*u
 // Isolate a crescent, return it to the image and carry the image aside.
 scope(1-k*(1-E(t,121.27,123.15)),()=>iris(t,x,y,base,81.82,85.26))
 const h=1-E(t,99.64,103.82)
 letters('Content-addressable memory',960,752,76,C,t,0,1,h)
 scope(1-u,()=>{
   filing(t,568,438,1.14)
   const z=E(t,110.71,112.73)*(1-E(t,113.49,115.07))
   if(z>0){
    scope(E(z,.04,.37),()=>record(t,455+780*z,390-216*Math.sin(z*Math.PI)+54*z,1.15+.63*z,109.62,111.02))
   }
   const v=E(t,117.47,119.59)
   const xx=1353,yy=445
   if(t>117.53){
    scope(E(t,117.57,118.92),()=>record(t,mix(640,xx,v),mix(387,yy,v),mix(1.17,1.94,v),117.54,118.77))
   }
   record(t,xx,yy,1.94,115.31,117.44,2)
 })
}
function clues(t){
 const v=E(t,122.95,127.25)
 const x=mix(1307,688,v),y=270
 iris(t,x,y,176,0,1)
 letters('Shaken,',x,565,75,W,t,122.97,124.71)
 letters('not…',x,669,75,W,t,125.04,126.61)
 iris(t,1196,271,146,127.86,130.67,true)
 const r=E(t,136.23,138.36)
 const y0=576+46*r
 at('a.049',mix(1196,1082,r),y0,109,t,131.11,133.27)
 at('a.007',1411,y0,109,t,136.94,138.12)
 at('a.eq',1235,y0,86,t,138.1,138.48)
 at('a.sq',1511,y0-62,69,t,138.53,139.89)
 underline(t,1413,y0+86,237,140.11,141.5,C,3.93,win(t,140.11,145.23,1.31))
 // Repeated cues are enough for this example. Don't add the answer in
 // words; the original speaker leaves it to the audience.
 const retreat=E(t,142.93,150.53)
 if(retreat>0){
   const g=win(t,142.35,153.15,2.56)
   scope(g,()=>{
    arrowPath(t,[[505,574],[410,515],[466,428],[533,386]],143.16,146.11,C,4.03,16)
    arrowPath(t,[[465,549],[304,563],[292,668],[384,709]],146.05,148.13,C,4.15,16)
    iris(t,421,743,58,147.52,149.21,true)
   })
 }
}
function draw(t){
 if(t<122.95)return drawerStory(t)
 return clues(t)
}
module.exports={init,iris,filing,record,draw}
