// Fig. 31.4, p.99. Use the textbook temperature scale and the
// original order of the four graphs. Temperature ticks are not
// uniformly spaced. Read each abscissa on the original log scale.
const S=require('./ink.cjs'),D=require('./h-graphs.cjs'),H=require('./h-squares.cjs')
const {c,C,Y,G,R,W,K,V,E,mix,clamp,scope,letters,label,mark,win,along,stroke,slant,ring,disk,rgb,hand,ink,line,box,slip,row}=S
const data={pT:'T',pTc:['T_c',Y],p23:['2.3',Y],pN:['N=4096',C],pJ:['J=1',V],pT23:['T\\simeq 2.3',Y]}
const ticks=[2,2.5,3,3.5,4,4.5,5]
const left=[219,219,1113,1113],top=[100,530,100,530],w=670,h=253
const co=[C,Y,G,V],names=['Mean energy','Fluctuations in energy','Mean square magnetisation','Heat capacity']
const ys=[[[-2,161],[-1,80.5],[0,0]],[['0.015',169],['0.025',120.72],['0.035',72.43],['0.045',24.14]],[[0,169],['0.5',84.5],[1,0]],[[0,169],['0.6',112.67],['1.2',56.33],['1.8',0]]]
for(let p of ys.flat())data['stamp'+p[0]]=String(p[0])
for(let y of ticks)data['stamp'+y]=String(y)
const refT=t=>38.48+234.34*Math.log(t/2)
const traces='abcd'.split('').map((m,i)=>{
 const z=D[m]
 const x=left[i],y=top[i]
 const xx=k=>x+k*w/261.3,yy=v=>y+v*h/169
 const pts=z.map(q=>q.map((v,k)=>[xx(k),yy(v)]))
 const mid=pts[0].map(([x,y],k)=>[x,(y+pts[1][k][1])/2])
 return {x,y,i,xx,yy,pts,mid}
})
function axes(t,a,b,id){
 const n=E(t,a,b),{x,y,i,xx,yy}=traces[id]
 if(n<=0)return
 const xt=id===0?5934.73:a+.45
 along(x,y+h,x+w,y+h,n,W,3.4)
 along(x,y+h,x,y,n,W,3.4)
 for(let [txt,v] of ys[i]){
   const Yd=yy(v)
   along(x,Yd,x-9,Yd,n,W,2.4)
   mark('stamp'+txt,x-(String(txt).length===1?30:String(txt).length===2?40:64),Yd,35,t,a+.39,b+.34)
 }
 for(let j=0;j<ticks.length;j++){
   const v=ticks[j],u=xx(refT(v)),q=E(t,xt+j*.21,xt+j*.21+.41)
   along(u,y+h,u,y+h+9,q,W,2.35)
   mark('stamp'+v,u,y+h+39,34,t,xt+j*.21,xt+j*.21+.61)
 }
 mark('pT',x+w+38,y+h,46,t,a+.74,b+.58)
}
function title(t,i,a,b){
 const {x,y}=traces[i]
 letters(names[i],x+w/2,y-53,i===2?44:45,co[i],t,a,b)
}
function trace(t,id,a,b){
 const n=E(t,a,b)*253,{i,x,y,mid,pts}=traces[id]
 if(n<.02)return
 const path=(list,width)=>{
   c.beginPath();c.moveTo(...list[0])
   for(let j=1;j<=n;j++)c.lineTo(...list[j])
   if(n<253){
     const prev=Math.floor(n),p=n-prev
     c.lineTo(mix(list[prev][0],list[prev+1][0],p),mix(list[prev][1],list[prev+1][1],p))
   }
   stroke(co[i],width)
 }
 if(i===0){
    path(mid,4.51)
    for(let j=1;j<n;j+=4){
       const [u,v]=pts[0][j],h=pts[1][j][1]
       line(u,v,u,h,co[i],1.82)
       line(u-3,v,u+3,v,co[i],1.82)
       line(u-3,h,u+3,h,co[i],1.82)
    }
 }else{
    for(let j=0;j<2;j++)path(pts[j],2.83)
 }
 if(n<252.95)disk(...mid[Math.floor(n)],6.11,W)
}
function pin(i,k,a=1){
 if(a<.001)return
 const {x,y,xx,mid}=traces[i]
 const j=clamp(k/253)*253
 const low=Math.floor(j),p=j-low
 const [x0,y0]=mid[low],[x1,y1]=mid[Math.ceil(j)]
 const X=mix(x0,x1,p),Y0=mix(y0,y1,p)
 scope(a,()=>{
   line(X,y-7,X,y+h,Y,2.93)
   disk(X,Y0,10,K);disk(X,Y0,7.52,co[i])
   ring(X,Y0,13.61,W,3.2)
 })
}
function scene(t){
 if(t<5928.33){
    const u=E(t,5923.77,5926.79)
    scope(1-u,()=>{
       const q=E(t,5921.91,5923.62)
       H.grid(665,439,746-237*u,H.get(5921))
       scope(1-q,()=>H.bar(1181,419,598,304,5900,5811.62))
    })
 }
 const phase=E(t,5923.85,5926.21)
 const exit=E(t,5967.48,5969.42)
 if(phase>0&&exit<1)scope(1-exit,()=>{
   const x=1439
   mark('pN',x,165,73,t,5924.84,5926.72)
   mark('pJ',x,315,72,t,5926.49,5927.83)
   const compare=E(t,5953.23,5954.89)
   mark('pTc',x,583,98,t,5928.40,5929.94,1-compare)
   mark('pT23',x,583,80,t,5954.91,5956.51,compare)
   if(t<5950){
     const p=win(t,5930.12,5938.11,1.09)
     mark('Q',x+124,583,79,t,5930.54,5931.98,p)
   }
 })
 axes(t,5926.20,5928.13,0)
 const v=win(t,5936.82,5944.97,1.13)
 if(v>0)along(239,305,841,305,E(t,5937.09,5939.87),R,4.45,v*(1-E(t,5940.16,5941.54)),17)
 title(t,0,5940.93,5942.28)
 trace(t,0,5942.02,5944.92)
 axes(t,5945.38,5947.68,1)
 title(t,1,5945.19,5947.81)
 trace(t,1,5947.61,5951.03)
 const until=1-E(t,5968.56,5970.61)
 const k=refT(2.3)
 const show=E(t,5952.51,5954.11)*until
 if(show>0){
   const u=E(t,5953.26,5956.19)
   const p=mix(12,k,u)
   pin(1,p,show)
   pin(0,p,show)
   if(t>=5958.83&&t<5964.01){
     const cmp=win(t,5958.81,5964.03,1.15)
     const range=E(t,5959.11,5962.31)
     pin(1,mix(k+22,236,range),cmp)
   }
 }
 axes(t,5969.53,5972.19,2)
 title(t,2,5975.86,5978.35)
 trace(t,2,5973.73,5978.96)
 axes(t,5970.23,5973.13,3)
 title(t,3,5971.11,5973.68)
 trace(t,3,5972.82,5975.93)
 const detail=win(t,5979.73,5999.76,1.32)
 if(detail>0){
   const temp=E(t,5987.67,5993.02)
   const j=mix(11,k,temp)
   pin(2,j,detail)
   const p=detail*temp
   if(p>.001)for(let i of [0,1,3])pin(i,j,p)
 }
}
module.exports={data,scene}
