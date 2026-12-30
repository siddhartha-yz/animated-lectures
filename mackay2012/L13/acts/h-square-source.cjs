const S=require('./ink.cjs'),M=require('./h-nested.cjs')
const {W,C,c,E,stroke,scope,mix,letters,mark,along}=S
const {createCanvas}=require('@napi-rs/canvas'),{inflateSync}=require('zlib')
let whole,corner
function unpack(q){return inflateSync(Buffer.from(q,'base64'))}
function table(q,n,bg,fg){
 const bytes=unpack(q)
 const plane=createCanvas(n,n),d=plane.getContext('2d')
 d.fillStyle=bg;d.fillRect(0,0,n,n);d.fillStyle=fg
 for(let j=0;j<n;j++){
    let a=-1
    for(let i=0;i<=n;i++){
       const k=j*n+i,v=i<n&&(bytes[k>>3]>>(7-k%8)&1)
       if(v&&a<0)a=i
       if(!v&&a>=0){d.fillRect(a,j,i-a,1);a=-1}
    }
 }
 return plane
}
function prepare(){
 if(whole)return
 whole=table(M.blackRuns,547,W,'#111829')
 corner=table(M.upper,320,W,'#111829')
}
function paint(x,y,s,mag=1,detail=true){
 prepare()
 const X=x-s/2,Y0=y-s/2
 scope(1,()=>{
   c.beginPath();c.rect(X,Y0,s,s);c.clip()
   if(mag<2)c.drawImage(whole,X,Y0,s*mag,s*mag)
   const side=mag*s/2
   if(mag>=2&&detail)c.imageSmoothingEnabled=false
   c.drawImage(corner,X,Y0,side,side)
 })
 c.beginPath();c.rect(X,Y0,s,s)
 stroke('#AFC6D8',2.63)
}
module.exports={paint,table}
