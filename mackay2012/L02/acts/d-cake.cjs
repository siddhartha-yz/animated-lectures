// Equal angular sectors, each an actual layer cake with radial faces, icing, jam and one cherry.
// Painter's order follows the depth of the slice, never the colour or the outcome it stands for.
'use strict'
const S=require('./cInk.cjs')
const {c,W,C,Y,R,V,G,B,K,T,mix,E,win,scope,arc,load,row,mark,layout,move,paint,at,along,line,ink,label,slant,hand,stroke,disk,rgb,tau}=S
const {sign,HUES,positions,rest}=require('./cBalance.cjs')
const {ball,scale}=require('./b-scale.cjs')
const {maxima,unpack}=require('./d-board.cjs')
const pi=Math.PI,d=pi/8,squash=.60
function oval(x,y,rx,ry,col,edge,w=1){
 c.beginPath();c.ellipse(x,y,rx,ry,0,0,2*pi)
 if(col){c.fillStyle=col;c.fill()}
 if(edge)stroke(edge,w)
}
function plate(x,y,r,col,p){
 scope(E(p,.02,.65),()=>{
   y+=20*(1-p)
   const s=r/240
   oval(x,y+15*s,r,108*s,'#294B72','#B2DCF3',3)
   oval(x,y,r,108*s,'#D9F1FE',W,5)
   oval(x,y,r*.92,95*s,'#EBF9FF',col,5)
   oval(x,y,r*.75,74*s,'#B5D7F6','#6396B8',2.8)
 })
}
function wedge(theta,depth,seam){
 // All local dimensions are fractions of a 100 unit radius.
 const a=theta-d,b=theta+d
 const pt=(t,h=0,r=100)=>[r*Math.cos(t),r*squash*Math.sin(t)+h]
 const surface=(h,fill,edge,trace=1.1)=>{
   c.beginPath();c.moveTo(0,h);c.ellipse(0,h,100,100*squash,0,a,b);c.closePath()
   c.fillStyle=fill;c.fill();if(edge)stroke(edge,trace)
 }
 const radial=(t,h0,h1,col)=>{
   c.beginPath();c.moveTo(0,h0);c.lineTo(...pt(t,h0));c.lineTo(...pt(t,h1));c.lineTo(0,h1)
   c.closePath();c.fillStyle=col;c.fill()
 }
 const outer=(h0,h1,col)=>{
   c.beginPath();c.ellipse(0,h0,100,100*squash,0,a,b)
   c.ellipse(0,h1,100,100*squash,0,b,a,true);c.closePath()
   c.fillStyle=col;c.fill()
 }
 surface(depth,'#923135')
 // Sponge, raspberry, cream. The side walls and crust use complementary warm tones.
 const layers=[[0,.11,'#FFF5DC','#FFF3DE'],[.11,.35,'#FFD57B','#EE9537'],[.35,.43,'#BC234A','#B5284A'],[.43,.54,'#FFEFC8','#FFC688'],[.54,.78,'#FFCC67','#E8842B'],[.78,.86,'#C42A49','#A72E4D'],[.86,1,'#FFDF9B','#EBA655']]
 for(let [f0,f1,z,w] of layers){
   let i=depth*f0-.25,j=depth*f1+.26
   if(Math.cos(a)<-1e-6)radial(a,i,j,z)
   if(Math.cos(b)>1e-6)radial(b,i,j,z)
   if(Math.sin(theta)>-0.1)outer(i,j,w)
 }
 // Apply an outline just to the outside crust, then reveal the radial edges as he counts.
 surface(0,'#FFE4A7','#FFE4A7',1)
 c.beginPath();c.ellipse(0,0,100,100*squash,0,a,b);stroke('#FFF8D6',2.6)
 c.beginPath();c.moveTo(...pt(a));c.lineTo(0,0);c.lineTo(...pt(b));stroke('#5F132B',1.1,seam)
 for(let j=0;j<=4;j++){
   let [x,y]=pt(a+(j+.5)*(b-a)/5,-2,92)
   oval(x,y,6.6,5.2,'#FFFDF0','#FFF6E0',.55)
 }
 // Paired icing rosettes and one red cherry per eighth.
 let [x,y]=pt(theta,-4,67)
 for(let k=0;k<6;k++)oval(x+8*Math.cos(k*pi/3),y+5*Math.sin(k*pi/3),7.1,5.6,'#FFFDF4')
 disk(x,y-6,8.7,'#A42A44')
 disk(x-.9,y-7.2,7.9,'#F53852')
 disk(x-3.7,y-10.1,2.2,'#FFBFA2')
 c.beginPath();c.moveTo(x,y-13);c.quadraticCurveTo(x+1,y-20,x+6,y-21);stroke('#158348',1.65)
}
function slices(list,seam=1){
 list.sort((a,b)=>a.z-b.z)
 for(let {x,y,r,theta} of list){
  c.save();c.translate(x,y);c.scale(r/100,r/100);wedge(theta,33,seam);c.restore()
 }
}
const assgn=[
 [[],[4,5,6,7],[3,2,1,0]],
 [[4,5,3],[6,7],[2,1,0]],
 [[4],[5,3,6,7],[2,1,0]],
 [[4,5],[3,6,7,2],[1,0]]
]
const centers=[360,960,1560]
function fan(x,y,r,indices,obj=[]){
 const n=indices.length
 for(let j=0;j<n;j++){
   const theta=pi/2+(j-(n-1)/2)*(2*d+.058)
   let xx=x+Math.cos(theta)*.13*r,yy=y+Math.sin(theta)*.08*r
   // Arrange sectors in an amphitheatre, not an overlapping stack.
   obj[indices[j]]={x:xx,y:yy,r,theta,z:yy+r*.6*Math.sin(theta)}
 }
 return obj
}
function pieces(j){
 let a=[]
 for(let [k,ixs] of assgn[j].entries())fan(centers[k],488,161,ixs,a)
 return a
}
function twirl(old,newer,p,height=0){
 if(p<=0)return old
 if(p>=1)return newer
 let da=newer.theta-old.theta
 if(da>pi)da-=2*pi
 if(da<-pi)da+=2*pi
 let [x,y]=arc([old.x,old.y],[newer.x,newer.y],p,height)
 return {x,y,theta:old.theta+p*da,r:mix(old.r,newer.r,p),z:mix(old.z,newer.z,p)+4*p*(1-p)*680}
}
function cake(t){
 const lit=E(t,2387.61,2389.46)
 if(lit<1)maxima(t,E(lit,0,.66))
 const show=E(lit,.29,1)
 const seam=E(t,2392.26,2394.88)
 const tray=E(t,2396.91,2399.77)
 const rad=mix(321,200,tray),lift=mix(387,171,tray)
 const [ax,ay]=[960,lift]
 const spread=E(t,2393.4,2396.31)

 let all=[]
 const course=assgn.map((_,j)=>pieces(j))

 const sw=E(t,2437.54,2440.25),sw2=E(t,2445.18,2448.36)
 for(let k=0;k<8;k++){
   let theta=(k+.5)*pi/4
   let range=rad*.097*spread
   let obj={x:ax+range*Math.cos(theta),y:ay+squash*range*Math.sin(theta),r:rad,theta,z:ay+rad*.6*Math.sin(theta)}
   const n=k>=4?k-4:3-k
   const go=2419.05+n*.157+(k>=4?0:1.09)
   let moved=twirl(obj,course[0][k],E(t,go,go+1.30),-40)
   const next=2437.44+({4:0,5:.32,3:.76}[k]??.94)
   moved=twirl(moved,course[1][k],E(t,next,next+1.45),k===3?-163:-117)
   const next2=2445.34+(k===5?.16:k===3?.63:.75)
   moved=twirl(moved,course[2][k],E(t,next2,next2+1.41),-106)
   all.push(moved)
 }
 scope(show,()=>{
   for(let j=0;j<3;j++)plate(centers[j],589,236,HUES[j],E(t,2397.63+.54*j,2399.33+.54*j))
   slices(all,seam)
 })
 for(let j=0;j<3;j++){
   const group=assgn.map(p=>p[j].length)
   const y=783
   const x=centers[j]
   const intro=[2417.16,2419.83,2420.98][j]
   const second=2437.75+.62*j,third=2445.45+1.15*j
   const list=[intro,second,third]
   for(let h=0;h<3;h++){
     if(h===2&&group[h]===group[h-1])continue
     const fade=h===2||group[h]===group[h+1]?1:1-E(t,list[h+1]-.42,list[h+1]+.15)
     mark('dc'+j+group[h],x,y,85,t,list[h],list[h]+.67,fade)
   }
   const sg=E(t,2421.73+.14*j,2422.9+.14*j)
   sign(x,374,183,j,sg)
 }
 // On each new sharing the corresponding experiment with exactly eight live suspects.
 const configs=[['GGGG','LLLL','HHHH'],['HHL','HHL','LLGGGG'],['GGGG','LLLH','LHHH']]
 const en=E(t,2421.65,2423.51)
 scope(en,()=>{
   const qq=configs.map(p=>positions(712,169,.496,...p))
   scale(712,169,.496)
   const m=(a,b,c)=>mix(mix(a,b,sw),c,sw2)
   const mid=qq[1],first=qq[0],last=qq[2]
   const base=m(first.base,mid.base,last.base),w=m(first.w,mid.w,last.w)
   line(mid.cx-w/2,base,mid.cx+w/2,base,'#8BBCED',4)
   let layouts=qq.map(q=>{
      let groups={H:[],G:[],L:[]}
      for(let b of unpack(q))groups[b.m].push(b)
      return Object.values(groups).flat()
   })
   for(let i=0;i<12;i++){
     let [a,b,c0]=layouts.map(p=>p[i])
     let x=m(a.x,b.x,c0.x),y=m(a.y,b.y,c0.y)
     // Avoid crossing the column of the master balance when changing the pan loads.
     y-=(1-Math.cos(2*pi*(sw+sw2)))*(i%3)*9
     ball(x,y,b.r,b.m)
   }
   label('on the table',mid.cx+244,163,42,W)
 })
}
module.exports={cake,slices,fan,plate,twirl,centers,assgn,pieces}
