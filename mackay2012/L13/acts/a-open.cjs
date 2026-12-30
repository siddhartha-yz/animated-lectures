// Source pages 1–5. The drawing on p.2 is an alternating 4/3-valent factor tree.
// Draw each edge as the image of a radius under a disk automorphism. Measure
// the first square at (-.404,-.132) and its right-hand neighbour at distance .60.
const S=require('./ink.cjs')
const {W,C,G,B,V,Y,T,R,O,c,E,mix,clamp,scope,local,slip,letters,slant,mark,line,along,stroke,win,ink}=S
const D=require('./density.cjs')
const tau=2*Math.PI, polar=(r,t)=>[r*Math.cos(t),r*Math.sin(t)]
function phi([a,b],[x,y]){
  const p=a+x,q=b+y,r=1+a*x+b*y,s=a*y-b*x,d=r*r+s*s
  return [(p*r+q*s)/d,(q*r-p*s)/d]
}
const radius=square=>square?.15:.242
const branches=[]
function sprout(z,theta,square,depth=0){
  const degree=square?4:3,col=[G,G,G,C,B,V,R,O,Y][depth]
  const r=radius(square),scale=(1-z[0]**2-z[1]**2)*r*348
  if(scale<1.56||depth>8)return
  const shell=[]
  if(square){
    // The normal of the first side points back along the branch.
    for(let i=0;i<4;i++){
      const k=theta+tau*i/4
      for(let j=0;j<9;j++){
        const p=polar(r,k),q=polar(r*(j/4-1),k+tau/4)
        shell.push(phi(z,[p[0]+q[0],p[1]+q[1]]))
      }
    }
  }else{
    const n=Math.max(14,Math.min(96,Math.floor(scale*2.9)))
    for(let j=0;j<=n;j++)shell.push(phi(z,polar(r,theta+tau*j/n)))
  }
  const delay=.16*(1+Math.sin(3*z[1]+z[0]*2)),a=5.20+depth*.91+(depth?delay:0)
  const width=Math.max(1.65,Math.min(5,scale*.24))
  branches.push([shell,col,width,a,a+(depth?.95:1.31)])
  for(let i=depth?1:0;i<degree;i++){
     const k=theta+i*tau/degree,w=phi(z,polar(.6,k)),r=radius(square),d=radius(!square)
     if((1-w[0]**2-w[1]**2)*348*d<1.56||depth>7)continue
     const end=(.6-d)/(1-.6*d),path=[]
     for(let j=0;j<=12;j++)path.push(phi(z,polar(mix(r,end,j/12),k)))
     let s=a+.42+i*.09
     branches.push([path,depth<2?G:col,width*.82,s,s+.59])
     const [x,y]=phi([-w[0],-w[1]],z)
     sprout(w,Math.atan2(y,x),!square,depth+1)
  }
}
sprout([-.404,-.132],0,true)
function paths(t,c){
  const r=348
  // Batch finished contours by colour and pen width during reading holds.
  const done=t>14.7
  let last=''
  for(const [path,col,width,a,b] of branches){
    if(t<a)continue
    const p=done?1:E(t,a,b)
    if(!p)continue
    const wt=Math.round(width*3)/3
    const signature=col+wt
    if(p<1||signature!==last){
      if(last)c.stroke()
      c.beginPath()
      c.strokeStyle=col;c.lineWidth=wt;last=signature
    }
    c.moveTo(path[0][0]*r,path[0][1]*r)
    const n=p*(path.length-1),k=Math.floor(n)
    for(let j=1;j<=k;j++)c.lineTo(path[j][0]*r,path[j][1]*r)
    if(k+1<path.length)c.lineTo(r*mix(path[k][0],path[k+1][0],n-k),r*mix(path[k][1],path[k+1][1],n-k))
  }
  if(last)c.stroke()
}
const{createCanvas}=require('../../core/base.cjs')
let disk
// Cache a full-resolution resting tree. The only geometry motion takes
// place during the growing introduction or the subsequent camera moves.
function tree(t,x,y,s){
 if(t>=14.7&&s>.995&&s<1.005&&x===472&&y===438){
   if(!disk){
     let layer=createCanvas(744,744)
     const ctx=layer.getContext('2d')
     ctx.lineJoin=ctx.lineCap='round'
     ctx.translate(372,372)
     paths(15,ctx)
     disk=layer
   }
   c.drawImage(disk,x-372,y-372)
 }else local(x,y,s,()=>paths(t,c))
}
const data={
  aCards:['8\\diamondsuit,\\;2\\heartsuit',R],aClub:['10\\clubsuit',W],aNine:['9\\diamondsuit',R],
  ae1:['29.14,\\;33.5,\\;33.7,\\;27.1',Y],ae2:['22.11,\\;39.4,\\;39.5',Y],
  aPstar:['P^{*}(x)',R],aP:['P(x)',R],aX:['x',W],aE:['E',Y],aZ:['Z',V],
}
const left={align:'left'},right={align:'right'}
function open(t){
 if(t>95.5)return
 const lead=E(t,12.46,14.03),recede=E(t,77.38,79.96)
 scope(1-recede,()=>tree(t,472+51*(1-lead),438+151*recede,1-.39*recede))
 scope(1-lead,()=>{
   letters('David MacKay',1326,262,86,C,t,5.36,8.23)
   letters('Lecture 13',1326,402,56,Y,t,7.22,9.47)
   letters('Advanced',1326,548,67,W,t,8.34,10.27)
   letters('Monte Carlo methods',1326,634,70,W,t,9.38,12.36)
 })
 const fold=E(t,33.98,36.27),advance=E(t,55.51,57.27),remove=E(t,70.40,72.04)
 scope(1-advance,()=>{
    const set=[
       ['Data compression',15.41,16.98,W],
       ['Noisy-channel coding',16.77,18.33,W],
       ['Inference and data modelling',18.33,20.91,C],
       ['Clustering',24.83,26.70,C],
       ['Monte Carlo methods',27.53,29.70,G],
       ['Variational methods',31.16,33.08,V],
       ["Laplace’s method",42.86,44.99,Y],
       ['Ising models',51.33,52.96,Y]
    ]
    const ys=[136,230,364,475,615,749,607,735]
    for(let i=0;i<set.length;i++){
       const [str,a,b,col]=set[i],old=i<3,h=ys[i]-fold*(old?135:339)*(i<=5)
       const x=i===3?1048-68*fold:980
       const u=old?1-E(t,33.85,34.94):1
       if(i===2)letters('Information theory',980,77,43,Y,t,13.67,15.56,1-E(t,20.68,22.10),left)
       letters(str,x,h,i===2?57:54,col,t,a,b,u,left)
       if(i===1)letters('1–6, 8–10, 14',1778,h,40,Y,t,22.19,24.25,u,right)
       if(i>2){
          const k=i-3,d=['20, 22','29, 30, 32','33','27','31'][k]
          const z=[25.11,29.03,33.06,45.08,53.05][k]
          letters(d,1778,h,46,Y,t,z,z+1.06,1,right)
       }
    }
    letters('Additional reading',980,495,49,C,t,35.56,37.42,1,left)
    along(975,543,1781,543,E(t,37.12,39.23),C,3.6)
    slant(1753,651,66,t,45.52,46.3,Y,win(t,45.52,50.14))
    slant(1753,778,66,t,53.25,54.11,Y,win(t,53.25,56.38))
 })
 scope(1-remove,()=>{
   letters('Recommended exercises',1375,138,64,C,t,56.92,59.30)
   mark('ae1',1375,252,56,t,59.21,61.24)
   mark('ae2',1375,331,56,t,61.04,62.87)
   letters('Handouts 2, 3',1375,460,54,W,t,62.78,64.68)
   letters('The 5 cards magic trick (15.6)',1375,602,54,W,t,64.51,67.41)
   // As on p.3, show only the four exposed cards.
   S.row(t,1375,735,64,[['aCards',67.21,68.63],['aClub',68.40,69.12],['aNine',69.04,69.87]],.44)
 })
 scope(1-recede,()=>{
   for(let i=0;i<2;i++){
     let h=253+282*i,at=71.58+2*i
     letters(i?'The book':'The course',1375,h,57,i?G:C,t,at,at+1)
     letters('www.inference.phy.cam.ac.uk/'+(i?'itila/':'itprnn/'),1375,h+95,51,W,t,at+.43,at+2.44,1,{maxWidth:876})
   }
 })
}
function introMethods(t){
 const u=E(t,87.3,92.09),f=1-E(t,87.4,90.64),s=E(t,96.37,100.98)
 scope(f,()=>{
   letters('Monte Carlo methods',552,207,76,W,t,78.80,80.56)
   letters('Importance sampling',552,378,57,Y,t,81.33,83.07)
   letters('Rejection sampling',552,500,57,Y,t,82.89,84.37)
   letters('Metropolis method',552,631,57,C,t,84.36,85.74)
   letters('Gibbs sampling',552,746,57,C,t,85.49,87.06)
 })
 const left=E(t,118.7,122.91)
 const x=mix(1437,960,u)-410*left,h=657+46*u+74*s-52*left
 const m=D.box(x,h,728+542*u-260*s-266*left,399+61*u-168*s)
 D.axis(m,E(t,79.25,80.99))
 D.trace(m,D.P,R,E(t,80.17,84.91),6.4)
 mark('aX',m.X(5)+55,h+23,45,t,80.81,81.62)
 mark('aPstar',x+220+81*u-101*left,h-349-50*u+146*s,64,t,91.49,94.5)
}
module.exports={data,open,introMethods}
