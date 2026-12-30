// Level set → potential surface → the identical level set. The 10
// endpoints are from the first HMC picture, not a new numerical experiment.
const S=require('./ink.cjs'),P=require('./d-plot.cjs'),J=require('./d-joint.cjs')
const {c,W,K,G,C,Y,R,V,O,E,win,mix,clamp,scope,mark,row,stroke,slant,letters,along,ring,disk,line}=S
const pts=P.M.runs[0].p
const normal=([x,y])=>[(x+y)*Math.SQRT1_2,(x-y)*Math.SQRT1_2]
const energy=([x,y])=>clamp((x-y)**2+.001*(x+y)**2)
const bipolar='#FC79EA'
const floor=([q,r])=>[(q+r)*Math.SQRT1_2,(q-r)*Math.SQRT1_2]
function camera(a){
 const theta=Math.PI/4-.618*a,ca=Math.cos(theta),sa=Math.sin(theta),k=365+201*a
 const plane=(q,r,h=r*r+.001*q*q)=>[960+k*(r*ca+q*sa),430+120*a-23*Math.sin(a*Math.PI)+k*((r*sa-q*ca)*(1-.636*a)-.78*a*h)]
 const view=xy=>plane(...normal(xy))
 return {plane,view}
}
function surface(a,plane){
 if(a<.003)return
 const ink='#46DBF5'
 const qlim=r=>1.415-Math.abs(r)*(1.15-.61*a)
 const edge=.769
 const N=52
 // Front and back rims are the edges of the same sloping mesh.
 function rib(f,dir=1){
   for(let j=0;j<=N;j++){
     const r=edge*(2*j/N-1)*dir
     c.lineTo(...plane(qlim(r)*f,r))
   }
 }
 scope(a,()=>{
    c.beginPath();rib(1);rib(-1,-1);c.closePath()
    const g=c.createLinearGradient(437,522,1481,522)
    g.addColorStop(0,'#164366');g.addColorStop(.5,'#041D2B');g.addColorStop(1,'#105570')
    c.fillStyle=g;c.fill()
    for(let i=-7;i<=7;i++){
       const r=edge*i/7,q=qlim(r)
       c.beginPath()
       for(let j=0;j<=22;j++)c.lineTo(...plane(q*(1-j/11),r))
       stroke(ink,Math.abs(i)===7?3.33:2.18,Math.abs(i)===7?.94:.62)
    }
    for(let i=-6;i<=6;i++){
       c.beginPath();rib(i/6)
       stroke(ink,i===-6?4.03:2.18,i===-6?.94:.54)
    }
 })
}
function point(n){
 return P.interpol(pts,Math.min(10,n))
}
function track(view,n,w=4.4,col=bipolar,alpha=1){
 if(n<.0001)return
 c.beginPath();c.moveTo(...view(pts[0]))
 for(let j=1;j<=Math.ceil(n)*24;j++){
    c.lineTo(...view(point(Math.min(n,j/24))))
    if(j/24>=n)break
 }
 stroke(col,w,alpha)
}
function heading(view,n,v,col=G){
 if(v<.001)return
 const xy=view(point(n)),next=view(point(n+.03))
 const k=132/Math.max(.001,Math.hypot(next[0]-xy[0],next[1]-xy[1]))
 const dx=next[0]-xy[0],dy=next[1]-xy[1]
 along(xy[0]+dx*k*.13,xy[1]+dy*k*.13,xy[0]+dx*k,xy[1]+dy*k,1,col,6,v,22)
}
function flight(t){
 const f=P.frame(960,430,730,2,2,1)
 const a=win(t,3133.48,3162.88,4.85)
 const {plane,view}=camera(a)
 const show=E(t,3103.41,3107.28)
 if(a<.998)P.axes(f,show,1-clamp(5.71*a))
 surface(a,plane)
 P.contour(view,E(t,3107.55,3112.31),P.burn,4.81)
 const arrow=E(t,3109.08,3110.92)
 P.pointer(view,pts[0],arrow)
 // A brief view of the complete projection, then his detailed account
 // of the 1st, 2nd and eight "bong" steps.
 const first=E(t,3118.92,3121.22)*10
 const account=E(t,3131.08,3134.24)
 if(first>0&&account<1)scope(1-account,()=>{
    track(view,first,3.12,'#FB9546')
    for(let i=1;i<=Math.ceil(first);i++)P.square(view(pts[i]),P.mag,20,clamp(4*(first-i+.26)))
    P.star(view(pts[10]),E(t,3120.85,3121.57))
 })
 const n=E(t,3143.21,3144.95)+E(t,3147.73,3149.11)+P.progress(t,[3154.25,3154.56,3154.84,3155.08,3155.29,3155.51,3155.73,3155.95],.222)
 P.square(view(pts[0]),P.mag,21,E(t,3110.43,3111.16))
 if(account>.001)scope(account,()=>{
    // Lift each endpoint onto its own potential. Interpolate the projected
    // x,y path along the read-off edges, never add extra square markers.
    track(view,n,3.57,'#FFAF54')
    for(let i=1;i<=Math.ceil(n);i++)P.square(view(pts[i]),P.mag,20,clamp(5*(n-i+.21)))
    heading(view,0,win(t,3140.91,3143.54,.55),G)
    heading(view,1,win(t,3145.07,3148.28,.84),C)
    heading(view,2,win(t,3149.09,3154.47,.66),C)
    const loc=view(point(n))
    const active=win(t,3137.87,3156.66,.61)
    if(active>0)disk(...loc,10.7,Y,active)
    P.star(view(pts[10]),E(t,3156.24,3157.01))
 })
}
function replay(view,u){
 track(view,u,5.04,Y)
 disk(...view(point(u)),9.91,W)
}
function energyExchange(t,x,y,u,alpha){
 scope(alpha,()=>{
   letters('total energy',x,y-110,61,W,t,3168.03,3170.03)
   J.energyBar(t,x,y,energy(point(u)),1,571,false)
   mark('dPot',x-172,y+125,76,t,3164.41,3165.69)
   mark('dK2',x+167,y+125,81,t,3165.71,3166.84)
 })
}
function after(t){
 const move=win(t,3162.84,3194.98,3.13)
 const f=P.frame(960-430*move,430,730,2,2,1)
 P.axes(f);P.contour(f,1,P.burn,4.81)
 P.pointer(f,pts[0])
 track(f,10,3.57,'#FFAF54')
 for(let q of pts)P.square(f(q),P.mag,20)
 P.star(f(pts.at(-1)))
 const v=win(t,3164.13,3176.34,1.37)
 if(v>.001){
    const u=10*clamp((t-3165.58)/8.19)
    energyExchange(t,1425,392,u,v)
    scope(v,()=>replay(f,u))
 }
 const yes=win(t,3174.85,3182.24,1.18)
 letters('accept',1425,707,74,G,t,3175.27,3176.81,yes)
 if(t>3176){
    const detail=win(t,3176.5,3193.25,2.11)
    const q=([x,y])=>[1420+(x+.196)*491,405+(y+.097)*-491]
    scope(detail,()=>{
      const u=E(t,3177.24,3179.47)
      P.square(q(pts[0]),P.mag,25)
      P.pointer(q,pts[0],.99,1,33)
      const b=q(pts[10])
      P.star(b,u,20)
      if(t>=3182.09){
         const n=10*clamp((t-3182.51)/8.04)
         track(q,n,4.13,'#FFAF54')
         for(let i=1;i<=Math.ceil(n);i++)P.square(q(pts[i]),P.mag,20,clamp(4*(n-i+.25)))
         if(n>0&&n<10)disk(...q(point(n)),10,Y)
      }
    })
 }
}
function scene(t){
 if(t<3110){
    const q=1-E(t,3107.16,3109.99)
    S.slip(960+574*q,430,1-.26*q,()=>flight(t),960,430)
 }else if(t<3162.86)flight(t)
 else after(t)
}
module.exports={scene,track,point,energy,energyExchange}
