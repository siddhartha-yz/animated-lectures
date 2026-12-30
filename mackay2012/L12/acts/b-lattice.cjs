// One physical three-dimensional nanomagnet in perspective (18–20).
// Each 3-D mark is a spin SITE. No invented spin states or coupling constants.
// A second arrangement has 32²-10³ = 24 extra sites, accommodated by the
// spreading of each projected row. Centre symmetry keeps correspondence local.
const {c,clamp,C,G,Y,V,T,B,R,W,K,ramp,E,mix,scope,slant,disk,line,along,ink,letters,hand,mark,stroke,fly,local}=require('./ink.cjs')
const project=(yaw,pitch)=>{
 const co=Math.cos(yaw),si=Math.sin(yaw),cs=Math.cos(pitch),sn=Math.sin(pitch)
 return (u,v,w)=>{
   const i=u*co+w*si,k=w*co-u*si,j=v*cs-k*sn,z=k*cs+v*sn
   const f=1/(1-z/66)
   return [f*i,f*j,z,f]
 }
}
const sites=[],corners=[],edges=[]
const layout=project(.435,-.363)
for(let i=0;i<1000;i++){
 const site=[i%10-4.5,Math.floor(i/10)%10-4.5,Math.floor(i/100)-4.5]
 const [x,y,z]=layout(...site)
 sites.push({site,x,y,z,idx:i})
}
sites.sort((p,q)=>p.y-q.y)
const extra=new Set(Array.from({length:24},(_,i)=>Math.floor((i+.5)*1024/24)))
const flat=j=>[(j%32-15.5)*.39,(Math.floor(j/32)-15.5)*.39]
let a=0
for(let h=0;h<32;h++){
 const row=Array.from({length:32},(_,j)=>j+h*32).filter(j=>!extra.has(j))
 const at=sites.slice(a,a+row.length).sort((p,q)=>p.x-q.x)
 at.forEach((p,j)=>p.flat=flat(row[j]))
 a+=row.length
}
for(let u=0;u<8;u++){
 corners.push([0,1,2].map(i=>((u>>i)&1)*9-4.5))
 for(let i=1;i<8;i*=2)if(!(u&i))edges.push([u,u+i])
}
const swatches=Array.from({length:37},(_,i)=>{
 const a=i/36
 return '#'+[23+77*a,128+113*a,199+51*a].map(n=>Math.round(n).toString(16).padStart(2,'0')).join('')
})
// Continuous perspective with weak depth coding of radius and saturation.
function magnet(t,x,y,k,opt={}){
 const {
   yaw=.37,pitch=-.4,constant=true,unfold=0,build=1,
   pair=0,names=0,bond=0,wire=.58,edge=1
 }=opt
 const cam=project(yaw,pitch)
 const samples=[]
 const on=(i,j,d,g=1)=>[x+i*k,y+j*k,d,g]
 const uv=corners.map(p=>on(...cam(...p)))
 if(unfold<.999)for(let i=0;i<edges.length;i++){
    const [q,r]=edges[i],a=uv[q],b=uv[r]
    const front=clamp(.5+(a[2]+b[2])/17)
    const col=front>.55?C:'#318DCF'
    along(a[0],a[1],b[0],b[1],E(edge,.04*i,.51+.04*i),col,k*(.052+.026*front)*mix(1.42,1,E(t,1117,1123)),wire*(1-unfold))
 }
 if(build<=0)return
 let from,to
 const bf=build*3
 for(const {site,idx,flat:[i,j]} of sites){
   let p=cam(...site)
   const q=on(mix(p[0],i,unfold),mix(p[1],j,unfold),p[2]*(1-unfold),p[3])
   const [u,v,w]=site.map(u=>u+4.5)
   const a=w===0?(v===0?u/12:1+v/12):2+w/12
   const birth=constant?1:E(bf,a,a+.23)
   if(birth<.003)continue
   const g=clamp(.5+q[2]/14),s=(mix(.073+.044*g,.097,unfold))*k
   const tab=[q[0],q[1],g,s*birth]
   if(idx===921)from=tab
   else if(idx===977)to=tab
   samples.push(tab)
 }
 if(unfold>0)for(let i of extra){
   const [u,v]=flat(i)
   samples.push([x+k*u,y+k*v,.5,.097*k*E(unfold,.38,1)])
 }
 samples.sort((a,b)=>a[2]-b[2])
 // Grouping by depth band avoids thousands of state saves per frame.
 let old=-1
 const drain=()=>{if(old<0)return;c.fillStyle=swatches[old];c.fill()}
 c.save()
 for(const [u,v,d,r] of samples){
    const z=Math.round(36*d)
    if(z!==old){
       drain();old=z;c.beginPath()
    }
    c.moveTo(u+r,v);c.arc(u,v,r,0,2*Math.PI)
 }
 drain()
 c.restore()
 if(!from||!to||pair<.001)return
 const [u,v]=from,[i,j]=to
 scope(pair,()=>{
   along(u,v,i,j,E(pair,.3,1),K,11)
   along(u,v,i,j,E(pair,.3,1),Y,6)
   for(let [x,y,col] of [[u,v,Y],[i,j,G]]){
      disk(x,y,15,K)
      disk(x,y,11,col)
   }
   if(names>0){

     const sl=E(names,0,.74),sr=E(names,.23,1)
     const lx=x-k*7.65,rx=x+k*7.55
     along(u-6,v-11,lx+19,v-100,sl,K,8)
     along(u-6,v-11,lx+19,v-100,sl,Y,3.9)
     along(i+7,j+8,rx-5,j+48,sr,K,8)
     along(i+7,j+8,rx-5,j+48,sr,G,3.9)
     mark('mXn',lx,v-132,54,names,0,.73)
     mark('mXp',rx,j+89,54,names,.23,1)
   }
   if(bond>0){
      const x=(u+i)*.5,y=(v+j)*.5
      along(x-5,y+6,x-276,y+111,E(bond,0,.69),K,9)
      along(x-5,y+6,x-276,y+111,E(bond,0,.69),V,4)
      mark('mJn',x-314,y+140,57,bond,.32,1)
   }
 })
}
function origin(t){
 const fold=E(t,1127.31,1131.85)*(1-E(t,1136.74,1142.41))
 const yaw=mix(mix(mix(-.54,.09,E(t,1087.17,1113.31)),.435,E(t,1113.07,1126.99)),.325,E(t,1140.15,1153.19))
 const pitch=mix(-.3,-.363,E(t,1092.34,1097.23))
 const pack=E(t,1146.91,1154.01)
 const shrink=E(t,1236.39,1243.48)
 const x=1371+42*pack-19*shrink,y=464+23*fold-108*shrink
 const k=46.8-.85*fold-3.8*pack-5*shrink
 const edge=ramp(t,1086.57,1097.81)
 const build=(E(t,1102.41,1111.21)+E(t,1117.88,1121.95)*2)/3
 const pair=E(t,1154.17,1159.89)*(1-E(t,1304.22,1309.41))
 const names=ramp(t,1157.24,1161.02),bond=ramp(t,1218.38,1221.47)
 const hover=E(t,1154,1161)*(1-E(t,1161.42,1165.09))
 magnet(t,x,y,k,{constant:false,yaw:yaw-.035*hover,pitch,unfold:fold,build,edge,pair,names,bond,wire:1-.51*E(t,1118,1125)})
 hand('nanomagnet',1370,57,.79,t,1085.5,1089.35,C,4.9)
}
module.exports={magnet,origin}
