// Random-cluster demonstration and the three zooms of slide 100.
// The live run is another sample; the printed zoom never claims to
// enlarge that run. Preserve the instructor's "roughly 800" qualifier.
const S=require('./ink.cjs'),P=require('./h-square-source.cjs'),M=require('./h-random.cjs')
const {W,G,C,R,Y,K,V,c,mix,clamp,scope,E,win,line,along,letters,mark,ring,disk,slant,slip,stroke}=S
const data={rSize:['\\simeq 800\\times 800',C],rt:['T_c',Y]}
for(let i=0;i<=32;i++)data['rNow'+i]=[String(-i),Y]
const starts=[
 [6038.17,6038.39],
 [6038.50,6038.65,6038.76],
 [6038.91,6039.06,6039.22,6039.31,6039.53],
 [6039.63,6039.79,6039.87,6040.03,6040.29,6040.49,6040.66,6040.89,6041.06],
 [6041.21,6041.31,6041.49,6041.62,6041.85,6041.99,6042.23,6042.39,6042.57,6042.67,6042.86,6043.03,6043.22,6043.35,6043.51,6043.75,6044.00],
 [6044.08,6044.26,6044.34,6044.51,6044.65,6044.90,6045,6045.23,6045.51,6045.63,6045.84,6046,6046.18,6046.34,6046.48,6046.67,6046.89,6047.07,6047.21,6047.39,6047.55,6047.71,6047.87,6047.98,6048.18,6048.34,6048.51,6048.68,6048.8,6049,6049.19,6049.31,6049.55]
]
// The laboratory window's counter runs to -32. Its plot is narrower.
// At its left edge (-16), the -32 attempt is already a thin line.
function progress(seq,t){
 const n=seq.length-1
 if(t<seq[0])return 0
 for(let i=1;i<=n;i++){
    if(t<seq[i])return i-1+clamp((t-seq[i-1])/(seq[i]-seq[i-1]))
 }
 return n
}
function trace(t){
 const cx=1410,cy=302
 const X=n=>cx+319-n*39.875
 const y=(d,rank)=>{
   // Read off the two strokes about y=82 in the projected plot.
   const z=[1,.194,.082,.041,.023,.017,.012]
   const j=Math.floor(d)
   const gap=j+1<z.length?mix(z[j],z[j+1],d-j):z[z.length-1]
   return Math.max(rank===5?0:3.5,189*gap)
 }
 let first=0,now=0
 for(let i=0;i<starts.length;i++){
   const seq=starts[i]
   if(t<seq[0])break
   const n=seq.length-1
   const d=progress(seq,t)
   first=n;now=n-Math.floor(d)
   const active=i===5||t<starts[i+1][0]
   const old=active?1:.56
   if(i===5){
      const u=clamp((d-16)/16)
      along(X(16),cy,X(0),cy,u,Y,5.6)
      if(u>.001)disk(X(32-d),cy,8.37,Y)
   }else{
     for(let sign of [-1,1]){
       const hi=sign<0,co=hi?G:V
       const x0=X(n),y0=cy+sign*y(0,i)
       const s=E(t,seq[0],seq[0]+.18)
       disk(x0,y0,6.44*s,co,old)
       c.beginPath();c.moveTo(x0,y0)
       for(let k=1;k<=Math.ceil(d);k++){
          const v=Math.min(k,d)
          c.lineTo(X(n-v),cy+sign*y(v,i))
       }
       stroke(co,active?4.93:3.83,old)
       if(active)disk(X(n-d),cy+sign*y(d,i),6.7,co)
     }
   }
 }
 if(t<6038.17)return
 letters('topmost',1211,61,46,G,t,6045.17,6046.70)
 letters('bottommost',1241,540,46,V,t,6047.46,6049.19)
 letters('Start',1243,663,50,W,t,6038.13,6038.86)
 letters('Time',1243,757,50,W,t,6038.41,6039.16)
 mark('rNow'+first,1510,661,64,t,6038.33,6038.66)
 mark('rNow'+now,1510,753,64,t,6038.69,6039.01)
 slant(1510,707,151,t,6052.39,6053.30,G,win(t,6052.15,6057.78,.8),4.39)
}
function run(t){
 const x=561,w=766,y=440,r=1410
 const launch=E(t,6037.85,6038.65)
 const sample=E(t,6000.61,6002.35)
 const move=E(t,6004.73,6007.42)
 if(t<6038.39)scope(sample*(1-E(t,6037.49,6038.38)),()=>{
   P.paint(mix(960,x,move),y,mix(664,807,sample)-41*move)
   const v=1-E(t,6026.77,6029.35)
   mark('rSize',r,309,87,t,6006.68,6009.57,v)
   mark('rt',r,472,97,t,6011.42,6013.46,v)
   letters('perfect sample',r,635,63,G,t,6017.49,6019.48,v)
   letters('Propp and Wilson',r,373,66,C,t,6032.61,6033.94)
   letters('exact sampling',r,503,57,G,t,6034.19,6035.91)
 })
 if(t<6037.86)return
 const exit=E(t,6107.37,6108.93)
 scope(launch*(1-exit),()=>{
   M.graph(t,x,y,w)
   scope(1-E(t,6058.82,6062.03),()=>trace(t))
   const name=E(t,6064.88,6067.12)
   letters('random cluster model',r,393-311*name,58,C,t,6063.28,6065.48,1-E(t,6089.56,6090.98))
   M.inset(t,x,y,w)
   scope(1-E(t,6105.81,6107.16),()=>{
      letters('perfect sample',r,365,69,G,t,6096.29,6099.46)
      mark('rt',r,524,83,t,6099.98,6102.02)
   })
 })
}
function zoom(t){
 const q=E(t,6107.02,6108.41)
 if(q<.001)return
 scope(q,()=>{
    const f=E(t,6113.18,6115.13)
    const scale=1+E(t,6114.77,6116.54)+2*E(t,6119.02,6121.37)+4*E(t,6125.54,6127.93)
    const s=798
    const bigX=960+365*f+420*(1-E(t,6108.35,6110.71))
    const littleX=960-398*f,r=798-180*f
    if(f>0)scope(f,()=>{
       P.paint(littleX,440,r)
       const x=littleX-r/2,y=440-r/2,u=r/scale
       M.outline(x+u/2,y+u/2,u,K,8.6)
       M.outline(x+u/2,y+u/2,u,Y,5.06)
    })
    P.paint(bigX,440,s,scale)
    if(f>.001)scope(f,()=>M.outline(bigX,440,s,Y,4.46))
 })
}
function scene(t){if(t<6109.26)run(t);if(t>6107)zoom(t)}
module.exports={data,scene,zoom}
