// The separate ACDB example in the 4×4 chalk grid (pp.57, 59).
// Down the page = city. Across the page = place in tour.
const {c,W,C,T,Y,G,V,R,B,K,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,box,disk,along,fly,
       curve,ring,line,local,letters,ink,hand,slant,M,beam,stroke,layout,paint,move,pulse}=require('./ink.cjs')
const {clause}=require('./script.cjs')
const {colors,names,key,rc,bank,town,cityPt,abdc,acdb,adcb,distances,edge}=require('./f-road.cjs')
const {frame}=require('./a-circuit.cjs')
const u0=t=>E(t,4115.88,4119.88),u1=t=>E(t,4187.59,4192.76)
const y0=458,r0=127
const times=[4082.51,4086.86,4089.92,4091.48],order=[0,2,3,1]
function cyclic(t){
 let shift=0
 for(let [a,b] of [[4108.04,4109.25],[4109.89,4111.05],[4111.75,4112.99],[4113.65,4114.92]])shift+=E(t,a,b)
 return shift
}
function textTrack(t,x,y,s){
 for(let [k,i] of order.entries()){
   const n=k-cyclic(t)
   for(const z of [n,n+4]){
     if(z<-.5||z>3.5)continue
     const a=4084.12+k*.463
     const b=E(z,-.49,-.16)*E(-z,-3.49,-3.16)
     mark(key(i),x+(z-1.5)*s,y,65,t,a,a+.618,b)
   }
 }
}
function repel(t,x,y,s,i,j,a,b,col=R){
 const [p,q]=rc(i,x,y,s),[r,h]=rc(j,x,y,s)
 const d=Math.hypot(r-p,h-q),dx=(r-p)/d,dy=(h-q)/d
 const far=d>s*1.5
 const o=far?47:17
 const u=far?13:4
 const direction=(j===13||j===7)?-1:1
 const xs=p+dx*26+dy*direction*u,ys=q+dy*26-dx*direction*u
 const xu=r-dx*27+dy*direction*u,yu=h-dy*27-dx*direction*u
 const v1=[xs+(xu-xs)*.34+o*dy*direction,ys+(yu-ys)*.34-o*dx*direction]
 const v2=[xs+(xu-xs)*.71+o*dy*direction,ys+(yu-ys)*.71-o*dx*direction]
 const h1=j===1||j===9||j===13?win(t,4182.53,4184.72,.57)+win(t,4256.4,4258.88,.57):
   win(t,4181.14,4182.71,.47)+win(t,4252.89,4256.37,.87)
 fly([[xs,ys],v1,v2,[xu,yu]],E(t,a,b),rgb(col,W,h1*.19),5.14+h1*2.14,17)
}
function mask(t,x,y,s){
 const d=cyclic(t)
 const activated=E(t,4093.83,4095.97)
 for(let i=0;i<16;i++){
   const [p,q]=rc(i,x,y,s),a=4096.28+i*.141
   const p0=E(t,a,a+.936)
   if(p0>.001)ring(p,q,6.89,edge,3.46,.96,p0)
 }
 for(let [k,i] of order.entries()){
   const m=E(t,times[k],times[k]+.714)
   if(m<.001)continue
   for(const z of [k-d,k-d+4]){
     if(z<-.54||z>3.54)continue
     const p=x+(z-1.5)*s,q=y+(i-1.5)*s
     const alpha=E(z,-.53,-.212)*E(-z,-3.53,-3.212)
     const radial=activated*E(t,4094.48+.239*k,4095.23+.239*k)
     const h=win(t,4153.48,4155.48,.45)*(i===1)
     disk(p,q,25,K,alpha*m)
     ring(p,q,24+5*h,colors[i],4.68,alpha,m)
     disk(p,q,18.23+5*h,colors[i],alpha*radial)
   }
 }
}
function tour(t){
 if(t<4052.75||t>4192.49)return
 const p=u0(t),x=1351-850*p,y=y0
 const keep=1-E(t,4186.78,4190.09)
 if(t>=4057.36&&t<4118.33){
   const show=+!!(t>=4057.37)*(1-E(t,4113.89,4117.13))
   scope(show,()=>town(t,475,444,447,{tour:acdb,numb:1-E(t,4106.3,4108.03)}))
 }
 scope(keep,()=>{
   frame(t,x,y,4.08*r0,4.08*r0,4053.05,4055.44,edge,3.84)
   const title=win(t,4056.12,4069.86,1.02)
   if(title>0)letters('Network representation',x,458,45,C,t,4056.48,4063.67,title)
   letters('place in tour',x,62,49,Y,t,4068.63,4072.89)
   letters('city',x-404,y,47,C,t,4076.4,4077.94)
   const rowStart=[4078.17,4078.84,4079.51,4080.26],colStart=[4073.01,4073.72,4074.29,4074.86]
   for(let i=0;i<4;i++){
     const a=rowStart[i],b=colStart[i]
     mark(key(i),x-308,y+(i-1.5)*r0,58,t,a,a+.57)
     mark('fti'+(i+1),x+(i-1.5)*r0,145,55,t,b,b+.541)
   }
   const z=win(t,4153.09,4155.72,.55)
   if(z>.001)box(x-1.97*r0,y-r0,3.94*r0,r0-.5,V,.218*z,3)
   scope(1,()=>{c.beginPath();c.rect(x-2.017*r0,y-2.019*r0,4.034*r0,4.038*r0);c.clip();mask(t,x,y,r0)})
   textTrack(t,x,798,r0)
   const h=win(t,4125.01,4127.9,.727)
   if(h>.01)slant(x,858,458,t,4125.31,4126.22,R,h,4.58)
 })
}
function transfer(t){
 const u=u1(t),x=1375-909*u,s=136,y=y0
 if(t<=4119.44)return
 const same=win(t,4155.98,4158.71,.48),col=win(t,4158.58,4160.7,.43)
 const rowH=win(t,4180.85,4182.72,.423)+win(t,4252.42,4256.69,.626)
 const colH=win(t,4182.54,4184.05,.43)+win(t,4256.54,4258.82,.625)
 const state=1-E(t,4273.99,4274.83)
 scope(state,()=>{
   frame(t,x,y,4.22*s,4.22*s,4119.74,4122.6,edge,3.84)
   scope(1-E(t,4130.25,4132.14),()=>{
    hand('permutation',x,360,.718,t,4125.32,4126.91,R,6.28)
    mark('ftPlus',x,451,56,t,4126.82,4127.43)
    letters('total distance',x,552,63,G,t,4127.48,4129.53)
   })
   hand('permutation',x,84,.77,t,4134.74,4139.24,R,6.42)
   const h=win(t,4141.54,4148.97,.745)
   if(h>.001){
     const lift=E(t,4144.61,4146.17)
     letters('Is this thing a permutation?',x,414,41.5,rgb(W,R,lift),t,4142.19,4144.4,h)
     slant(x,466,469,t,4145.06,4146.5,R,h,4.28)
     along(x-262,453,x+258,379,E(t,4146.79,4147.68),R,4,h)
   }
   if(t<4155.38)return
   if(rowH+same>0)box(x-1.954*s,y-s,3.908*s,s,R,.19*(rowH+same),4)
   if(colH+col>0)box(x-s,y-1.954*s,s,3.908*s,R,.19*(colH+col),4)
   const [X,A]=rc(5,x,y,s)
   const dots=[[5,4160.22],[9,4161.19],[13,4161.88],[1,4162.64],[4,4171.13],[6,4172.06],[7,4179.61]]
   if(t<4160.81){
     const alpha=win(t,4155.96,4160.73,.32)
     for(let j of [5,6,9]){
       const [p,q]=rc(j,x,y,s),m=j===6?same:j===9?col:1
       mark('fti1',p,q,57,t,4156.03,4156.52,alpha*m)
     }
   }
   // At 4166–4175 he says row as he draws a column, then corrects himself.
   // Keep the chalk order. Use directional emphasis once he makes the correction.
   for(let [k,a] of dots){
     const [p,q]=rc(k,x,y,s),m=E(t,a,a+.542)
     if(m<.001)continue
     disk(p,q,21,K,m)
     ring(p,q,21.5,W,4.19,1,m)
   }
   const order=[[1,4164.83,4166.11],[9,4166.4,4167.51],[13,4167.62,4168.81],
     [4,4171.91,4172.73],[6,4172.82,4173.58],[7,4173.63,4174.51]]
   for(let [j,a,b] of order)repel(t,x,y,s,5,j,a,b)
   if(t>4185.94){
     const v=win(t,4185.92,4191.02,.581)
     for(let i=0;i<16;i++){
       if(dots.some(([h])=>i===h))continue
       const [p,q]=rc(i,x,y,s)
       ring(p,q,12,edge,3.92,v,E(t,4186.09+i*.094,4186.86+i*.094))
     }
   }
 })
}
function pathBetween(t,i,a,b,off,scale=1){
 const x=1392,y=458,s=149
 const [p,q]=rc(5,x,y,s),[r,h]=rc(i,x,y,s)
 const k=E(t,a,b),d=Math.sign(h-q)
 const across=i<5||i===8||i===12?-1:1
 const lx=r+(across<0?-12:28)
 const dx=across*21,dy=(i===8?0:14)*d
 const hx=p+dx,hy=q+dy
 const S=[[hx,hy],[p+95*across,q+dy],[r-82*across,h],[r-25*across,h]]
 const pulse=win(t,4260.62,4264.01,.511)
 const z=win(t,a-.45,b+1.34,.605)
 if(k<=.001)return
 curve(S,rgb(G,W,pulse*.22),(4.82+2.46*pulse+1.28*z)*scale,1,k)
}
function mileage(t){
 if(t<4190.58||t>=4275.93)return
 const x=1392,y=458,s=149
 const exit=1-E(t,4271.94,4273.21)
 scope(exit,()=>{
   if(t<4202){
     // The lecturer erases the old spin calculation on this side of the board.
     // The earlier pair remains legible on the left.
     const f=win(t,4192.16,4199.64,.56)
     letters('total distance',x,411,59,G,t,4193.79,4195.95,f)
   }
   frame(t,x,y,4.15*s,4.15*s,4190.64,4193.81,edge,3.85)
   if(t<4204.55)return
   const a=win(t,4217.36,4224.07,.641)
   const columns=win(t,4258.52,4263.83,.72)
   if(columns>0)box(x-s,y-1.993*s,2*s,3.986*s,G,.115*columns,4)
   for(let [i,u] of [[5,4205.49],[15-1,4207.41]]){
     const [p,h]=rc(i,x,y,s),k=E(t,u,u+.632)
     const touch=win(t,u-.34,u+1.42,.476)
     if(k<.001)continue
     ring(p,h,23,W,4.25,1,k)
     disk(p,h,13+3*touch,colors[i>>2],k)
   }
   mark('fti2',x-s*.5,y-358,53,t,4210.29,4211.43)
   mark('fti3',x+s*.5,y-358,53,t,4214.94,4216.01)
   mark(key(1),x-359,y-s*.5,55,t,4211.65,4212.52)
   mark(key(3),x-359,y+s*1.5,55,t,4213.46,4214.62)
   const hot=win(t,4222.17,4225.31,.511)
   if(hot>0)along(x-s*.61,y-319,x+s*.61,y-319,E(t,4222.04,4223.41),Y,4.24,hot)
   if(t<4225.81)return
   letters('total distance',x,830,53,G,t,4226.13,4229.21)
   pathBetween(t,14,4230.19,4232.53)
   mark('ftw3',x+147,y+76,50,t,4232.74,4235.55)
   for(let [i,dx,dy,a,b] of [[12,-195,79,4238.75,4241.18],[8,-187,1,4242.05,4243.87],[0,-183,-146,4244.42,4246.85]]){
     if(t<=a)continue
     const [p,q]=rc(i,x,y,s)
     const z=win(t,a-.12,b+.419,.281)
     pathBetween(t,i,a,b)
     ring(p,q,21,edge,4.31,1,E(t,b-.31,b+.39))
     mark('ftw'+(i>>2),x-436,y+dy,53,t,a+.23,b,z)
   }
 })
}
function draw(t){
 if(t>=4052.69&&t<4192.5)tour(t)
 if(t>=4119.44&&t<4275.13)transfer(t)
 if(t>=4190.58&&t<4275.93)mileage(t)
}
module.exports={draw}
