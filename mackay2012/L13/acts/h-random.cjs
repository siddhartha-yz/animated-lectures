// Recovered Propp & Wilson run. A site is a pair of visible outgoing
// bonds; never synthesize the other side of the window or wrap the grid.
// color[k*6:...] = shown RGB, cluster color and spin reveal frames, spin.
const D=require('./h-rc-data.cjs'),S=require('./ink.cjs')
const {c,E,mix,clamp,stroke,W,Y,G,C,V,R,K,disk,ring,scope,box,line,along,win}=S
const {createCanvas}=require('@napi-rs/canvas'),{inflateSync}=require('zlib')
const N=180,pale='#F7FBFF',dark='#0E1727'
const unpack=p=>inflateSync(Buffer.from(p,'base64'))
const steps=D.states.map(([t,p])=>[t,unpack(p)]),bonds=steps[steps.length-1][1]
const rgb=unpack(D.color)
function color(i){const k=6*i;return '#'+rgb.toString('hex',k,k+3)}
const on=i=>6075.48+.04*rgb[6*i+3]
const off=i=>6090+.04*rgb[6*i+4]
const bit=i=>rgb[6*i+5]?dark:pale
let beds=new Map()
function bed(j) {
 if(beds.has(j))return beds.get(j)
 // Six-pixel cells. Rasterise the site and the two outgoing
 // half-open bars on a common lattice to avoid antialias seams.
 const m=6*N,plane=createCanvas(m,m),d=plane.getContext('2d')
 const img=d.createImageData(m,m)
 const z=new Uint32Array(img.data.buffer)
 const es=j<0?null:steps[j][1]
 const ink=j<0?0xFF5251F2:0xFF27170E
 for(let i=0;i<N*N;i++){
    const a=(Math.floor(i/N)*6+2)*m+(i%N)*6+2
    z[a]=z[a+1]=z[a+m]=z[a+m+1]=ink
    const e=es?es[i]:((i%N<N-1?1:0)|(i+N<N*N?2:0))
    if(e&1)for(let k=2;k<6;k++)z[a+k]=z[a+m+k]=ink
    if(e&2)for(let k=2;k<6;k++)z[a+k*m]=z[a+k*m+1]=ink
 }
 d.putImageData(img,0,0)
 beds.set(j,plane)
 if(beds.size>3)beds.delete(beds.keys().next().value)
 return plane
}
let colors,last
function shade(t) {
 const p=Math.floor((t-6075.48)*25),q=Math.floor((t-6090)*25)
 const id=q>=32?'spin':q<0&&p>=32?'all':p+':'+q
 if(id===last&&colors)return colors
 last=id
 const plane=createCanvas(N,N),d=plane.getContext('2d'),m=d.createImageData(N,N)
 const a=m.data
 for(let i=0;i<N*N;i++){
   const f=6*i,k=4*i
   if(q>=rgb[f+4]){
     const flip=rgb[f+5]
     a[k]=flip?14:247;a[k+1]=flip?23:251;a[k+2]=flip?39:255
   }else if(p>=rgb[f+3]){
     a[k]=rgb[f];a[k+1]=rgb[f+1];a[k+2]=rgb[f+2]
   }else continue
   a[k+3]=255
 }
 d.putImageData(m,0,0)
 colors=plane
 return plane
}
function outline(x,y,s,col=W,w=2.9){
 c.beginPath();c.rect(x-s/2,y-s/2,s,s);stroke(col,w)
}
function graph(t,x,y,s){
 const left=x-s/2,top=y-s/2
 if(t<6076.87)box(left,top,s,s,pale)
 let j=steps.length-1
 while(j>=0&&steps[j][0]>t)j--
 if(t<6077.09){
   const a=j<0?0:E(t,steps[j][0]-.10,steps[j][0]+.20)
   if(a<1&&j>=0)scope(1-a,()=>c.drawImage(bed(j-1),left,top,s,s))
   if(j>=0)scope(a,()=>c.drawImage(bed(j),left,top,s,s))
   if(j<0)c.drawImage(bed(-1),left,top,s,s)
 }
 if(t>=6075.48){
   scope(1,()=>{
      c.imageSmoothingEnabled=false
      c.drawImage(shade(t),left,top,s,s)
   })
   if(t<6090.31)scope(.64*win(t,6076.78,6090.31,.34),()=>c.drawImage(bed(j),left,top,s,s))
 }
 outline(x,y,s,'#BDCFDC',2.3)
}
function inset(t,x,y,s){
 const appear=E(t,6065.46,6068.35)
 if(appear<.001||t>=6096.06)return
 const retract=E(t,6093.85,6096.06)
 const i0=124,j0=54,n=8
 const ux=x+s*((i0+4)/N-.5),uy=y+s*((j0+4)/N-.5),l=n*s/N
 const p=E(t,6065.82,6068.31)*(1-retract)
 const cx=mix(ux,1406,p),cy=mix(uy,465,p)
 const d=mix(l,646,p)/n
 const spread=E(t,6080.06,6082.27)
 scope(Math.min(1,appear*4)*(1-retract),()=>{
   outline(ux,uy,l+3,K,7.36);outline(ux,uy,l+3,Y,4.95)
   box(cx-4*d,cy-4*d,8*d,8*d,'#0A1427')
   outline(cx,cy,8*d,Y,3.7)
   let cards=[]
   for(let j=0;j<n;j++)for(let i=0;i<n;i++){
     const x0=cx+(i-3.5)*d,y0=cy+(j-3.5)*d
     const k=(j+j0)*N+i+i0
     const active=E(t,on(k)-.07,on(k)+.21)
     const flip=E(t,off(k)-.21,off(k)+.29)
     const shade=active?color(k):C
     const r=E(t,6066.16+j*.146+i*.064,6066.57+j*.146+i*.064)
     // The edges and the final spins belong to exactly the same sites.
     if(active&&flip<1)box(x0-d*.493,y0-d*.493,d*.986,d*.986,shade,.34+.66*spread)
     if(flip)box(x0-d*.5,y0-d*.5,d+.43,d+.43,bit(k),flip)
     cards.push({i,j,k,x0,y0,active,flip,r,shade})
   }
   for(let {i,j,k,x0,y0,active,flip,r,shade} of cards){
     const h=1-flip
     const lambda=E(t,6069.41+(j+i)*.111,6070.08+(j+i)*.111)
     const early=1-spread
     for(let [mask,dx,dy] of [[1,1,0],[2,0,1]]){
       if((bonds[k]&mask)&&i+dx<n&&j+dy<n){
          along(x0,y0,x0+dx*d,y0+dy*d,lambda,active?shade:C,d*.09,h*early)
          if(spread>.001)along(x0,y0,x0+dx*d,y0+dy*d,1,dark,d*.078,h*spread)
       }
     }
   }
   for(let {i,j,k,x0,y0,active,flip,r,shade} of cards){
     const sel=win(t,6071.10,6074.24,.73)
     const compare=(j===3&&(i===2||i===3))||(i===3&&j===4)
     if(compare&&sel)ring(x0,y0,.22*d,Y,3.14,sel)
     const rr=d*(.12+.021*active-.044*spread)*r
     if(rr>.001)disk(x0,y0,rr,spread>.57?dark:W,1-flip)
   }
 })
}
module.exports={graph,inset,outline}
