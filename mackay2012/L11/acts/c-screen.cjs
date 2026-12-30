const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S

const {scale,cv,arrowAt}=require('./b-cluster.cjs')
const {data}=require('./b-data.cjs')
const runs=require('./c-data.cjs')
const cols=['#FF884F','#FFBB50','#EDED4F','#4DE985','#3BD6D0','#65A8FF','#F092F7','#FEF0F9','#EE5F73']
const unit=72.8
const wash='#81F0FF'
const lerp=(u,v,z)=>u.map((x,i)=>mix(x,v[i],z))
const lerp2=(u,v,z)=>u.map((x,i)=>lerp(x,v[i],z))
const flat=t=>({f:0,weights:[],m:[],sigma:[],lab:[],old:[],born:0})
function state(t,k){
 const list=runs[k];if(!list||t<(k==='manual'?2072.27:list[0][0]))return flat()
 const j=Math.max(0,list.findLastIndex(p=>t>=p[0])),[start,m,sigma,lab]=list[j]
 const [prevT,previous,width,old]=list[Math.max(0,j-1)]
 const to=E(t,start,start+(j+1===list.length?.37:Math.min(.84,.88*(list[j+1][0]-start))))
 let born=E(t,list[0][0],list[0][0]+.47)
 if(k==='manual')born=E(t,2072.27,2073.57)
 return {f:to,m:lerp2(previous,m,to),sigma:lerp(width,sigma,to),lab,old,born}
}
function point(i,x,y,amount=1,r=8.8){
 if(amount<.002)return
 const col=cols[i]||G
 if(i===-1){box(x-r*amount,y-r*amount,2*r*amount,2*r*amount,wash,1,.9);return}
 if(i==null||i===3||i===8){
   const z=2*r
   if(amount>.999){c.strokeStyle=col;c.lineWidth=3.3;c.strokeRect(x-r,y-r,z,z)}
   else local(x,y,1,()=>ink('M '+(-r)+' '+(-r)+'h '+z+'v '+z+'h '+(-z)+' Z',col,3.3,amount))
 }else if(i<3){
  const w=r*amount
  if(i!==1){line(x-w,y,x+w,y,col,3.9);line(x,y-w,x,y+w,col,3.8)}
  if(i!==0){
   const h=w*(i===1?.84:.74)
   line(x-h,y-h,x+h,y+h,col,3.7);line(x-h,y+h,x+h,y-h,col,3.7)
  }
 }else if(i===4||i===7)disk(x,y,r*amount,col)
 else ring(x,y,r,col,3,1,amount)
}
function plane(t,k,opacity=1,count=0,radial=1){
 const f=state(t,k)
 const md=k==='lozenge'?2:0
 const M=f.m,sd=f.sigma
 // Gnuplot clips only the circles to its drawing area. The square/plus
 // shapes remain sharp at the input coordinates, including repeated points.
 const start=md?2513.84:2060.53
 const newA=E(t,start-1.34,start+.47)
 scope(newA,()=>scale(1113.71))
 scope(opacity,()=>{
  scope(f.born,()=>{
   c.beginPath();c.rect(138,49,726,726);c.clip()
   for(let i=0;i<M.length;i++){
    const [x,y]=cv(M[i]),col=cols[i],a=sd[i]*unit
    const q=k==='manual'?E(t,2074.24+.29*i,2077.46+.29*i):f.born
    const overlap=M.some((p,j)=>j>i&&Math.hypot(p[0]-M[i][0],p[1]-M[i][1])<.063)
    ring(x,y,a,col,3.7,radial*(overlap?.73:1),q,0)
    if(k==='manual'&&t<=2128.54){
      const r=win(t,2074.33,2083.51,1.36)+win(t,2116.42,2127,1.32)
      rule(t,x,y,x+a,y,(t<2114?2074.41:2116.46)+i*.32,(t<2114?2075.69:2117.81)+i*.32,col,3.4,r)
    }
   }
  })
 })
 for(let i=0;i<data[md].length;i++){
  const [x,y]=cv(data[md][i])
  if(x<136||x>864||y>777||y<49)continue
  const a=start+i*(md?.013:.041)
  const s=E(t,a,a+.61)
  const i0=f.old[i],i1=f.lab[i]
  const q=opacity
  const p=md===2?7.4:9.2
  if(q<.999)scope((1-q)*s,()=>point(undefined,x,y,1,p))
  scope(q*s,()=>{
   if(i0!==i1&&f.f<1)scope(1-f.f,()=>point(i0,x,y,1,p))
   scope(i0===i1?1:f.f,()=>point(i1,x,y,s,p))
  })
 }
 scope(f.born*opacity,()=>{
  for(let i=0;i<M.length;i++){
   const [x,y]=cv(M[i])
   const q=k==='manual'?E(t,2072.27+.38*i,2073.24+.38*i):f.born
   const z=sd[i]<.48?11.6:16.4
   if(k==="manual"&&t>=2113&&t<2118)ring(x,y,z+6,cols[i],3.3,win(t,2113.46+i*.48,2115.91+i*.48,.51),1)
   ring(x,y,z,cols[i],4,1,q);disk(x,y,7.9,'#000000',q);ring(x,y,6.5,W,3.5,1,q)
  }
 })
 return f
}
function four(t){
 const a=win(t,2129.34,2147.85,1.2)
 if(!a)return
 const u=E(t,2134.61,2135.85)
 const dotnum=35,dot2=31
 const w=data[0]
 const [xc,yc]=cv(w[dotnum]),[x2,y2]=cv(w[dot2])
 const [,m,s]=runs.manual[0]
 const resp=p=>{
  const d=m.map(([r,q],j)=>Math.exp(-.5*((r-p[0])**2+(q-p[1])**2)/s[j]**2))
  const z=d.reduce((i,j)=>i+j,0)
  return d.map(y=>y/z)
 }
 const v=lerp(resp(w[dotnum]),resp(w[dot2]),u)
 scope(a,()=>{
  ring(xc,yc,22.8,cols[3],3.5,1-u,E(t,2129.49,2130.46))
  ring(x2,y2,22.8,wash,3.8,u,u)
  const h=1-E(t,2134.3,2135.1)
  point(3,1355,260,h,14.9);point(-1,1355,260,u,12)
  at('bresp',1464,259,69,t,2129.49,2131.43)
  const x=1153,len=578
  for(let i=0;i<4;i++){
   const z=E(t,2130.06+.16*i,2131.56+.16*i)
   const y=383+i*101
   point(i,x-52,y,z,11.9)
   line(x,y,x+len*z,y,'#6C8094',2.1,z)
   line(x,y,x+len*z*v[i],y,cols[i],13.1,z)
  }
 })
}
module.exports={plane,four,point,state,cols,scale,cv,runs,unit}
