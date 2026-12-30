const {letters:inkTitle}=require('../../core/letters.cjs')
const {c,E,W,K,mix,scope,prep,label,write,stroke,ring,box,disk,line,local,poly,say,reliable,ink,green,sky,aqua,gold,red,lav,teal,smooth}=require('./a-ink.cjs')
const TAU=Math.PI*2
async function init(){
 await prep('a1948','1948',gold)
 await prep('aL1','1',aqua)
}
// A bipartite tree in a Poincaré disc, developed intrinsically from a single edge.
// (z+w)/(1+conjugate(z)w) transports the local drawing frame at each vertex.
function step([x,y,theta],r){
 const u=r*Math.cos(theta),v=r*Math.sin(theta),a=1+x*u+y*v,b=x*v-y*u,h=a*a+b*b
 return [((x+u)*a+(y+v)*b)/h,((y+v)*a-(x+u)*b)/h,theta-2*Math.atan2(b,a)]
}
// Reveal the actual geodesics of the disc. Arrival at each vertex draws its
// outline from the incoming tangent before the two child edges depart.
function tree(t){
 const zoom=E(t,14,26)-E(t,28,35),q=step([0,0,-.09+.27*zoom],.34*zoom)
 const levels=[green,teal,aqua,sky,lav,red,gold,green,aqua]
 const u=t-3.5,arrive=[.38,1.74,2.96,4.02,4.93,5.72,6.39,6.96,7.46]
 function stem(frame,l,sq,lag){
  const [x,y,th]=frame,at=arrive[l]+lag
  const rad=(1-x*x-y*y)*(sq?33:46)
  if(rad<1.7)return
  const col=levels[l],w=Math.min(6,1.5+rad*.116),dt=(arrive[l+1]||8.06)-arrive[l]
  const p=smooth(u,at,at+.66*dt)
  if(l<8&&u>at+dt*.47){
   for(let sign of [-1,1]){
    const a=[x,y,th+sign*TAU/6],dest=step(a,.48)
    const delay=lag+(sign<0?.028:.083)
    // Endpoints are covered by the node interiors. The head reaches the
    // near edge of the next shape slightly before the mathematical centre.
    const v=smooth(u,arrive[l]+delay+.49*dt,arrive[l+1]+delay+.15*dt)
    poly(h=>{const [j,k]=step(a,.48*h);return [342*j,342*k]},8,levels[l+1],Math.max(1.45,5-l*.7),1,v)
    stem(dest,l+1,!sq,delay)
   }
  }
  local(x*342,y*342,1,()=>{
   const r=rad
   if(!sq){
    disk(0,0,r,K)
    if(p>0)ring(0,0,r,col,w,1,p,p<1?Math.PI:-Math.PI/2)
   }else{
    box(-r,-r,2*r,2*r,K)
    if(p>=1){c.strokeStyle=col;c.lineWidth=w;c.strokeRect(-r,-r,2*r,2*r)}
    else if(p>0){
     const pts=[[-r,0],[-r,r],[r,r],[r,-r],[-r,-r],[-r,0]]
     c.beginPath();c.moveTo(-r,0)
     let d=8*r*p
     for(let j=1;j<pts.length&&d>0;j++){
      const [a,b]=pts[j-1],[f,g]=pts[j],len=Math.hypot(f-a,g-b)
      c.lineTo(mix(a,f,Math.min(1,d/len)),mix(b,g,Math.min(1,d/len)));d-=len
     }
     stroke(col,w)
    }
   }
  },th)
 }
 const a=step([q[0],q[1],q[2]+Math.PI],.2557),b=step(q,.2557)
 const edge=smooth(u,0,.54)
 if(edge>0)poly(z=>{const [x,y]=step(q,.5114*(z-.5)*edge);return [342*x,342*y]},24,green,6)
 stem(a,0,true,.02);stem(b,0,false,0)
}
function message(t,x,y,dy,col,noise=0){
 const a=.12*(t-33)
 poly(z=>{
  const s=.78*Math.sin(TAU*1.99*z+a)+.43*Math.sin(TAU*4.17*z)+.23*Math.cos(9*TAU*z)
  return [x+(z-.5)*600,y+dy*Math.sin(z*Math.PI)**1.2*(s+noise*(Math.sin(67*TAU*z)+.6*Math.cos(31*TAU*z)))]
 },420,col,4.6)
}
function intro(t){
 const pan=E(t,17.9,21.25),turn=E(t,28.15,33.67),lift=E(t,41.7,44.48)
 scope(1-turn,()=>{
  local(456+42*pan,450,1+.073*pan,()=>tree(t))
  scope(1-E(t,17.35,18.62),()=>{
   inkTitle('David MacKay',887,190,56,aqua,t,3.53,5.26,1,{align:'left'})
   inkTitle('Cambridge, 2012',893,715,47,W,t,10.71,12.34,.9,{align:'left'})
   inkTitle('Pattern Recognition',887,454,80,W,t,6.88,9.23,1,{align:'left'})
   inkTitle('and Neural Networks',887,555,80,W,t,8.75,11.22,1,{align:'left'})
  })
  inkTitle('Information Theory'+(pan<.45?',':''),890,348+158*pan,85+6*pan,green,t,4.83,7.4,1,{align:'left'})
  const head=E(t,19.82,21.25)
  inkTitle('Lecture',890,294,57,W,t,19.45,20.59,1,{align:'left'})
  write('aL1',1115,294,63,t,20.03,20.73,head)
  inkTitle('Introduction to',890,398,76,W,t,20.14,21.86,1,{align:'left'})
 })
 scope(E(t,30.8,33.67),()=>{

  const intro=E(t,36.74,43.44)
  inkTitle('Claude Shannon',960,174,64,gold,t,30.95,32.96,1-E(t,40.8,43.9))
  const y=420+282*lift
  const focus=E(t,80.25,81.86)
  local(537-268*focus,y-273*focus,1-.51*focus,()=>{
   scope(1-focus,()=>message(t,0,0,110-41*lift,aqua))
   scope(focus,()=>local(0,0,1.26/.49,()=>require('./a-channels.cjs').voice(Math.min(t,94.8))))
  })
  message(t,1383,y,110-41*lift,mixCol(intro),intro*.30)
  ink('M 857 '+y+' h 202 m -21 -13 l 23 13 -23 13',W,4,1,.85)
 })
 if(t>44){
  scope(1-E(t,79.83,81.31),()=>{
  reliable(t)
  say('Communication over an',828,363,88,W,t,47.7,55.87,1,'left')
  say('channel',1288,503,88,W,t,59.72,62.31,1,'left')
  say('Fundamental problem',285,185,62,aqua,t,64.14,71.53,1,'left')
  say('Shannon',1216,185,57,gold,t,72.78,76.13,1,'left')
  write('a1948',1544,184,61,t,76.31,78.5)
  ink('M1198 143 C1167 160 1167 207 1197 224 M1635 142 C1664 157 1666 207 1635 223',gold,3.4,smooth(t,78.49,79.72))
  })
 }
}
function mixCol(p){return require('./a-ink.cjs').rgb(aqua,red,p)}
module.exports={init,intro,message}
