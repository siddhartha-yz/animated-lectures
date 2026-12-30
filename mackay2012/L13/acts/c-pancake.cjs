// Blackboard pp.50,53,56. Coordinates u (long), v (short), z (depth).
// Interpolate from a chalk outline into a 3D view only while he explains
// the sphere and the pancake. Exact same thin cross section on returning.
const S=require('./ink.cjs')
const {W,K,Y,G,C,O,R,V,c,mark,scope,letters,slant,along,hand,E,win,mix,disk,row,ring,line,stroke,clamp,curve,tip,slip,ink}=S
const a=430,b=86,theta=-.749,ct=Math.cos(theta),st=Math.sin(theta),X=500,Y0=413
const uv=(u,v)=>[X+u*ct-v*st,Y0+u*st+v*ct]
const us=82,vs=-75,r=234
const poses=[[-290,-53,24],[-173,-72,73],[us,vs,r]]
const tau=Math.PI*2
function both(x,y,p,q,k,col,w=4,h=16,alpha=1){
 const cx=.5*(x+p),cy=.5*(y+q)
 along(cx,cy,x,y,k,col,w,alpha,h)
 along(cx,cy,p,q,k,col,w,alpha,h)
}
function dimensions(t){
 const ell=E(t,2044.11,2045.81)
 both(...uv(-470,-b),...uv(-470,b),ell,C,4.82,18)
 mark('jSmall',97,807,88,t,2045.89,2046.96)
 const big=E(t,2034.06,2035.62)
 both(...uv(-a,142),...uv(a,142),big,O,4.8,19)
 mark('jL',691,620,86,t,2035.72,2036.67)
 const pick=[[2041.33,2043.23,1],[2045.98,2048.25,0],[2066.35,2069.68,0],[2074.50,2077.51,1],[2084.28,2089.32,1],[2089.74,2092.91,0],[2213.51,2219.83,1],[2268.86,2272.15,0],[2279.48,2283.42,1],[2283.52,2290.09,0],[2300.45,2304.18,0]]
 for(let [s,e,f] of pick)if(t>=s&&t<e){
   const p=win(t,s,e,.56)
   if(f)slant(691,681,86,t,s,s+.65,O,p,4.68)
   else slant(97,855,67,t,s,s+.50,C,p,4.68)
 }
}
function penCircle(t,i){
 const [u,v,r0]=poses[i],[x,y]=uv(u,v)
 const [t0,t1,t2,t3]=[[2121.45,2123.35,2124.32,2125.35],[2125.93,2127.60,2128.26,2129.29],[2129.69,2131.99,2133.30,2134.37]][i]
 const p=E(t,t0,t1)
 if(p<.0001)return
 disk(x,y,[5.4,6.3,8.2][i]*Math.min(1,p*5),G)
 ring(x,y,r0,G,[3.6,4.6,5.16][i],1,p,Math.PI*.89)
 if(!i){
    both(x+43,y-13,x+43,y+13,E(t,t1,t2),Y,2.97,7)
    mark('jEps',x+72,y,47,t,t2,t3)
 }else{
    both(x,y,x,y-r0,E(t,t1,t2),Y,i===1?3.72:4.26,i===1?12:16)
    mark('jEps',x+(i===1?-34:48),y-r0*(i===1?.38:.54),i===1?53:73,t,t2,t3)
 }
}
function outline(t,tilt,body){
 const p=E(t,2031.89,2033.48)
 if(p<.0001)return
 const minor=Math.hypot(b*Math.cos(tilt),a*Math.sin(tilt))
 // Travel in the same direction as his hand, down the left edge first.
 c.beginPath();c.ellipse(X,Y0,a,minor,theta,-.48,-.48-tau*p,true)
 if(body>.001)scope(body,()=>{c.fillStyle='#5B0D20';c.fill()})
 stroke(R,5.95)
}
// Orthographic projection around the long axis; depth is positive toward
// the camera. Front and rear contour lines follow the local surface normal.
function mesh(t,angle,opacity){
 const ca=Math.cos(angle),sa=Math.sin(angle)
 const proj=(u,v,z)=>uv(u,ca*v+sa*z)
 const p=win(t,2235.85,2246.47,.84)
 let spin=.84*E(t,2225.04,2233.31)+.52*E(t,2235.41,2241.87)+.55*E(t,2242.15,2252.30)
 function strip(point,col,weight,front){
   let pen=false
   c.beginPath()
   for(let k=0;k<=84;k++){
      const [u,v,z,m]=point(k/84)
      if((m>=0)!==front){pen=false;continue}
      const [x,y]=proj(u,v,z)
      if(pen)c.lineTo(x,y);else c.moveTo(x,y)
      pen=true
   }
   stroke(col,front?weight:weight*.89,opacity*(front?.83:.37))
 }
 function grid(u0,v0,s,h,col,N,M){
   const q=(phi,lambda)=>{
     const u=Math.cos(phi)*Math.cos(lambda),v=Math.sin(phi),z=Math.cos(phi)*Math.sin(lambda)
     return [u0+s*u,v0+h*v,s*z,z*ca/s-v*sa/h]
   }
   for(let front of [false,true]){
     for(let k=1;k<N;k++)strip(f=>q((k/N-.5)*Math.PI,tau*f+spin),col,2.72,front)
     for(let k=0;k<M;k++)strip(f=>q((f-.5)*Math.PI,tau*k/M+spin),col,2.63,front)
   }
 }
 grid(0,0,a,b,'#FF7180',4,9)
 const [x,y]=proj(us,vs,0)
 scope(opacity,()=>{
   disk(x,y,r,'#083019',.46)
   ring(x,y,r,G,5.16)
   disk(x,y,8.2,G)
 })
 grid(us,vs,r,r,G,5,8)
 if(p>0){
    // Perpendicular excursion from the centre of the same green sphere.
    const t0=E(t,2235.74,2238.09),point=proj(us,vs-r*t0,0)
    along(x,y,...point,1,C,5.2,p,18)
    const u=win(t,2238.30,2242.64,.61)
    if(u>0){
       both(...proj(-a*.69,-b*.70,0),...proj(-a*.69,b*.70,0),E(t,2238.51,2240.10),C,4.26,14,u)
       mark('jSmall',...uv(-a*.69,-b*1.50),71,t,2239.84,2240.95,u)
    }
 }
}
// Projection of the actual common volume. At fixed u, the two permitted
// depths are bounded by the ellipsoid and the sphere; take their minimum.
// The two extrema of v cos θ ± z sin θ form the visible lens.
function intersection(tilt,alpha){
 const ca=Math.cos(tilt),sa=Math.sin(tilt)
 const lo=[],hi=[]
 for(let j=0;j<=168;j++){
    const u=us+r*(2*j/168-1)
    const A=a*a-u*u,B=r*r-(u-us)**2
    const v0=Math.max(-b/a*Math.sqrt(A),vs-Math.sqrt(Math.max(B,0)))
    const v1=Math.min(b/a*Math.sqrt(A),vs+Math.sqrt(Math.max(B,0)))
    if(v1<v0)continue
    let mn=Infinity,mx=-Infinity
    for(let i=0;i<=52;i++){
       const v=mix(v0,v1,i/52)
       const z=Math.sqrt(Math.max(0,Math.min(A-(v*a/b)**2,B-(v-vs)**2)))
       mn=Math.min(mn,v*ca-z*sa);mx=Math.max(mx,v*ca+z*sa)
    }
    lo.push(uv(u,mn));hi.push(uv(u,mx))
 }
 c.beginPath()
 for(let [x,y] of lo.concat(hi.reverse()))c.lineTo(x,y)
 c.closePath()
 scope(alpha,()=>{c.fillStyle='#FFB137';c.fill()})
}
function hatch(t){
 const p=E(t,2253.10,2254.84)
 if(!p)return
 // His short, irregular zigzag stays between both red sides. The green
 // cross-hatching goes from the bottom chord to the top one, p.56.
 c.beginPath()
 for(let k=0;k<=300;k++){
    const f=k*p/300,u=us+r*(1.35*f-.66)
    const v=(.68*Math.sin((f*6.4+.27)*tau)+.085)*b*Math.sqrt(1-(u/a)**2)
    c.lineTo(...uv(u,v))
 }
 stroke('#FF999B',4.6)
 const [x,y]=uv(us,vs),phi=.42,cc=Math.cos(phi),ss=Math.sin(phi)
 for(let i=0;i<4;i++){
    const v=[.60,.22,-.20,-.69][i]*r
    const h=Math.sqrt(r*r-v*v)*.95
    const px=x-v*ss,py=y+v*cc
    const t0=2257.07+.52*i
    along(px-h*cc,py-h*ss,px+h*cc,py+h*ss,E(t,t0,t0+.31),G,3.99)
 }
}
function plate(t){
 if(t<2031.88)return
 const enter=E(t,2047.56,2053.36)
 const body=win(t,2223.72,2253.07,2.35)
 const turn=.64*E(t,2224.25,2231.75)-.524*E(t,2232.85,2239.31)+.425*E(t,2240.81,2246.28)-.541*E(t,2246.55,2252.82)
 const clearing=win(t,2223.80,2253.28,2.15)
 const fly=win(t,2224.57,2251.48,3.25)
 const shrink=win(t,2144.24,2220.61,4.26)
 const cx=960-460*enter+28*fly-38*shrink
 const cy=413+30*fly-53*shrink
 slip(cx,cy,1-.106*shrink+.076*fly,()=>{
   outline(t,turn,body)
   if(body>.001)mesh(t,turn,body)
   const volume=win(t,2246.83,2256.01,2.19)
   if(volume>0)intersection(turn,.86*volume)
   if(clearing<.999)scope(1-clearing,()=>{
     dimensions(t)
     for(let i=0;i<3;i++)penCircle(t,i)
   })
   if(t>=2253.06)hatch(t)
 },X,Y0)
}
module.exports={plate,uv,poses}
