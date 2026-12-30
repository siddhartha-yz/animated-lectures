// Objects from 2405–2455. The same physical size and paper palette as
// L06's cards. Names belong to the three channel inputs, never the faces.
const {W,K,C,G,V,Y,T,c,E,M,mix,ramp,pulse,win,scope,ink,line,load,mark,along,slant}=require('./ink.cjs')
const white='#E9F4FA',brown='#BF702F',copper='#E59A58',night='#142743'
const paper=[[white,white],[white,brown],[brown,brown]]
const pi=Math.PI
function sheet(i,x,y,s,turn,pitch=0,spin=0,p=1,side=0){
 if(s<.001||p<.001)return
 // A thin three-dimensional slab, keeping the narrow edge present
 // at quarter-turns. Rotate vertically and then tip towards the table.
 const a=turn*pi,h=pitch*pi,u=Math.cos(a),v=Math.sin(a),U=Math.cos(h),V=Math.sin(h)
 const face=u*U>=0?0:1
 function at(xx,yy,z){
   const X=xx*u+z*v,Z=z*u-xx*v
   const k=1110/(1110-Z*U-yy*V)
   return [X*k,(yy*U-Z*V)*k]
 }
 const corners=[[-75,-107.5],[75,-107.5],[75,107.5],[-75,107.5]]
 const planes=[1.83,-1.83].map(z=>corners.map(([a,b])=>at(a,b,z)))
 c.save()
 c.translate(x,y);c.scale(s,s);c.rotate(spin)
 const fill=E(p,.33,.89)
 function quad(q,col,stroke){
  c.beginPath();c.moveTo(...q[0])
  for(let j=1;j<q.length;j++)c.lineTo(...q[j]);c.closePath()
  if(fill>.002)scope(fill,()=>{c.fillStyle=col;c.fill()})
  if(stroke)ink('M '+q.map(k=>k.join(' ')).join(' L ')+' Z',stroke,3.3,p)
 }
 for(let j=0;j<4;j++){
  const n=(j+1)%4
  quad([planes[0][j],planes[1][j],planes[1][n],planes[0][n]],'#D1AB7C')
 }
 const col=paper[i][face]
 quad(planes[face],col,col===white?white:copper)
 c.restore()
}
function pair(i,x,y,s,filt=0){
 for(let j=0;j<2;j++){
  const on=paper[i][j]===white
  scope(1-(!on?.76:0)*filt,()=>{
   sheet(i,x+(j-.5)*s*178,y,s,j)
  })
 }
}
function show(t,i,x,y,s=1){
 // MacKay picks up the white one first, then the brown, then the two-colour card.
 const a=[2405.57,2411.89,2408.27][i],b=a+1.13
 const enter=E(t,a,b)
 if(enter<=.001)return
 const check=E(t,b+.24,b+1.76)
 const lift=win(t,2417.65+i*.64,2422.02+i*.41,.9)
 // Paper falls with a quadratic trajectory and settles as he says "plopped".
 const start=[2422.16,2425.97,2426.91][i]
 const fall=ramp(t,start,start+.82),touch=fall*fall
 const pick=E(t,2428.62+i*.21,2432.36+i*.16)
 const wait=1-pick
 const pause=E(t,2438.15,2440.52)
 const n=i===2?0:win(t,2444.77+i*4.69,2449.71+i*4.02,1.27)
 const flip=E(t,2432.16,2433.76)
 const k=E(t,2438.19,2441.74)
 const angle=check+E(t,start-.13,start+.84)+flip+k+(i===2?0:2*E(t,2445.26+i*4.21,2449.38+i*3.77))
 const pitch=.319*touch*wait
 const yy=y+73*(1-enter)-lift*40+89*touch*wait-39*n
 const spin=[-.092,.07,.084][i]*(1-touch)+.065*Math.sin(pi*pick)
 const scale=s*(.87+.13*enter+.08*lift+.10*n)
 scope(1-(i===2?.74:0)*pause,()=>{
   sheet(i,x,yy,scale,angle,pitch,spin,enter)
   const by=y-160*s
   mark('da'+i,x,by-(39*n+38*lift),63*s,t,a+.21,b+.19)
 })
}
function demonstrate(t){
 const x=1360
 const recall=E(t,2456.86,2460.92)
 for(let i=0;i<3;i++){
   const xx=x+(i-1)*287
   if(recall<=.001){show(t,i,xx,375,.91);continue}
   // Separate obverse and reverse while he turns back to write the vector.
   // The two matching sides of a, the one of b and neither of c.
   const r=recall,yy=mix(375,344,r),s=mix(.91,.64,r)
   const back=E(t,2457.59,2461.16)
   const fade=i===2?.26:1
   if(back>.001)scope(back*(i===0?1:.26),()=>sheet(i,xx+89*s*r,yy,s,1))
   scope(fade,()=>{
     sheet(i,xx-89*s*r,yy,s,0)
     mark('da'+i,xx,mix(229.4,219,r),mix(57.33,60,r))
   })
 }
 // The two possible colours illustrate the actual spoken comparison.
 scope(win(t,2429.69,2444.09,1.5),()=>{
   const f=E(t,2437.66,2440.16)
   for(let j=0;j<2;j++){
    const x0=846,y=j?636:220
    const u=j?1-f:1
    scope(u,()=>sheet(j*2,x0,y,.48,0,0,0,E(t,2431.69+1.12*j,2432.65+1.02*j)))
   }
 })
}
module.exports={paper,white,brown,copper,night,sheet,pair,demonstrate}
