// At the lecture projector the 32 × 32 grid and its temperature bar
// use different units from the textbook's graphs in Fig. 31.4. The bar
// here simply follows the measured height of the red strip.
const S=require('./ink.cjs'),Q=require('./h-spins.cjs')
const {c,C,Y,G,R,W,K,V,E,mix,clamp,scope,letters,label,mark,win,along,stroke,slant,ring,disk,rgb,hand,ink,line,box}=S
const data={sT:['T',R],sT0:'0',sT1:'1',sT2:'2',sYear:['1996',Y],sTc:['T_c',Y],sUp:['+1',C],sDown:['-1',W]}
const blue='#325BE7',white='#EAF2F7'
const states=Q.map(([t,row,q])=>{
 const spins=new Uint8Array(1024)
 for(let j=0;j<256;j++){
   let s=parseInt(q[j],16)
   for(let i=0;i<4;i++)spins[j*4+i]=s>>(3-i)&1
 }
 return {t,row,spins}
})
function step(t){
 let lo=0,hi=states.length
 while(hi-lo>1){const mid=(lo+hi)>>1;if(states[mid].t<=t)lo=mid;else hi=mid}
 const v=states[lo],u=states[Math.max(0,lo-1)]
 // During the Swendsen–Wang burst the whole square flips between
 // almost all white and almost all blue. Keep three separate changes
 // with gentle transitions, not the original 25 Hz screen flicker.
 const next=states[lo+1]?.t??v.t+2
 const slow=lo&&v.t>=5885.34&&v.t<5889.11
 const d=slow?Math.min(.52,.91*(next-v.t)):Math.min(.23,.86*(next-v.t))
 return [u,v,E(t,v.t,v.t+d)]
}
function series(t){
 const [u,v,p]=step(t)
 return [u.spins,v.spins,p,mix(u.row,v.row,p)]
}
const get=t=>step(t)[1].spins
const initial=states[0].spins
function grid(x,y,s,a,b=a,p=0,show=1){
 const d=s/32,px=x-16*d,py=y-16*d,w=Math.max(.58,s*.00124)
 const seq=[[white,white],[blue,blue]]
 if(a!==b&&p>.0001){
   seq[0][1]=rgb(white,blue,p);seq[1][0]=rgb(blue,white,p)
 }else{seq[0][1]=white;seq[1][0]=blue}
 if(show===1){
   for(let j=0;j<1024;j++){
     let i=j%32,k=j>>5
     c.fillStyle=seq[a[j]][b[j]]
     c.fillRect(px+d*i+w/2,py+d*k+w/2,d-w,d-w)
   }
   return
 }
 for(let j=0;j<1024;j++){
   const i=j%32,k=j>>5,dist=Math.hypot(i-15.5,k-15.5)/22
   const size=(d-w)*E(show,dist*.69,dist*.69+.31)
   if(size<.09)continue
   c.fillStyle=seq[a[j]][b[j]]
   c.fillRect(px+d*(i+.5)-size/2,py+d*(k+.5)-size/2,size,size)
 }
}
function bar(x,y,s,row,t,a=5821,alpha=1){
 scope(alpha,()=>{
   const p=E(t,a,a+1.34)
   const y0=y+s/2,hh=(421-row)/190
   const w=37
   const line=(x0,y0,x1,y1,w)=>along(x0,y0,x1,y1,p,W,w)
   line(x-w*.50,y0,x-w*.50,y0-s,2.52)
   line(x+w*.50,y0,x+w*.50,y0-s,2.52)
   line(x-w*.50,y0-s,x+w*.50,y0-s,2.52)
   line(x+w*.50,y0,x-w*.50,y0,2.52)
   const level=y0-s*hh*p
   if(p>.01)box(x-w/2+4,level+2,w-8,y0-level-5,R)
   for(let j=0;j<=10;j++){
     const Y=y0-s*j/10
     along(x+w*.5,Y,x+w*.5+(j%5?11:20),Y,p,W,j%5?2.25:3.4)
     if(j%5===0)mark('sT'+j/5,x+74,Y,47,t,a+.1+j*.06,a+.56+j*.06)
   }
   mark('sT',x+74,y0+s*.11,59,t,a+.28,a+1.55)
   const q=E(t,a+.63,a+1.77)
   along(x-44,level,x+22,level,q,R,4.9)
 })
}
function numeral(t,alpha,x=1400,y=323){
 const old=1-E(t,5752.64,5754.1)
 const r=E(t,5709.11,5710.37)
 const d=1-E(t,5716.46,5717.83)
 mark('sYear',x,y,83,t,5709.64,5711.08,alpha)
 scope(alpha*old,()=>along(x-119,y,x-296,y,r,Y,4.66,1,18))
 const q=win(t,5753.29,5756.97,1)
 if(q>0)slant(x,y+71,220,t,5753.29,5754.81,Y,q)
}
function sampling(t){
 const x=665,y=439,z=1433
 const [a,b,p,temp]=series(t)
 grid(x,y,746,a,b,p)
 bar(1181,419,598,temp,t,5811.62)
 const sw=win(t,5884.58,5889.13,.43)
 const keep=1-E(t,5890.45,5891.51)
 const rise=win(t,5858.21,5873.51,1.66)
 letters('Metropolis',1558,396-202*rise,55,C,t,5823.19,5824.53,(1-E(t,5883.72,5884.44)+E(t,5889.21,5889.90))*keep)
 letters('Swendsen–Wang',1578,396,52,C,t,5884.42,5885.88,sw)
 const q=win(t,5825.26,5830.89,.47)+win(t,5832.03,5837.88,.57)+win(t,5839.31,5846.76,.68)
 letters('low',1512,527,51,G,t,5825.95,5826.89,q)
 const hot=win(t,5846.75,5849.64,.74)+win(t,5855.51,5859.83,.84)
 letters('high',1512,527,51,R,t,5846.75,5847.67,hot)
 const p1=win(t,5851.99,5855.65,.88)
 letters('intermediate',1558,527,49,Y,t,5852.04,5853.67,p1)
 const u=win(t,5841.72,5846.10,.73)
 if(u>0)scope(u,()=>{
   box(1367,630,76,76,white)
   hand('or',1512,664,.82,t,5842.51,5843.36,Y)
   box(1581,630,76,76,blue)
 })
 const blobs=win(t,5860.26,5871.94,1.15)
 if(blobs>0)scope(blobs,()=>clusters(t,1559,502,get(5860.24),0,5860.91,5866.77))
 const dry=win(t,5876.42,5883.61,.96)
 if(dry>0)scope(dry,()=>letters('watching paint dry',1560,542,50,Y,t,5876.42,5878.01))
 const question=win(t,5894.65,5906.43,1.32)
 letters('How long?',1561,407,63,W,t,5895.11,5896.27,question)
 mark('sTc',1501,554,65,t,5896.62,5898.11,question)
 mark('Q',1614,554,57,t,5898.13,5898.91,question)
 const len=win(t,5911.51,5919.97,1.24)
 letters('length scales',1558,199,56,C,t,5913.51,5914.87,len)
 if(len>0)scope(len,()=>clusters(t,1558,502,get(5913.68),1,5914.21,5916.99))
}
module.exports={states,series,grid,bar,numeral,sampling,initial,get,blue,white,data}
// A pause beside the live display. Isolate components of one
// observed configuration without changing a single spin.
const comps=new Map()
function clusters(t,x,y,a,sign,start,end){
 let groups=comps.get(a)
 if(!groups){
   groups=[]
   const seen=new Set()
   for(let j=0;j<1024;j++){
     if(a[j]!==sign||seen.has(j))continue
     const q=[j];seen.add(j)
     for(let k=0;k<q.length;k++){
        const i=q[k],u=i%32
        for(let g of [u>0?i-1:-1,u<31?i+1:-1,i-32,i+32]){
          if(a[g]===sign&&!seen.has(g)){seen.add(g);q.push(g)}
        }
     }
     groups.push(q)
   }
   groups.sort((g,h)=>g.length-h.length)
   comps.set(a,groups)
 }
 const s=13.24
 const ink=sign?C:white
 for(let i=0;i<groups.length;i++){
   const g=groups[i],u=g.length/groups.at(-1).length
   const stagger=mix(start,end,Math.sqrt(u)*.61+i/groups.length*.32)
   if(t<=stagger)continue
   const co=rgb(sign?blue:V,ink,.17+.82*u)
   c.fillStyle=co
   for(let k=0;k<g.length;k++){
     const j=g[k]
     const d=E(t,stagger,stagger+.41+k/g.length*.45)
     const w=d*(s-.75)
     if(w<=.09)continue
     c.fillRect(x+s*(j%32-15.5)-w/2,y+s*((j>>5)-15.5)-w/2,w,w)
   }
 }
}
