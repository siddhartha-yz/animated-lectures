// Three fixed points of the unperturbed system. Reuse the same physical
// lamps at the splice before resolving them into the 25 bits of D.
const {c,W,C,T,Y,G,V,R,B,K,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,box,disk,along,fly,
       curve,ring,line,local,letters,ink,hand,slant,M,beam,stroke,layout,paint,move,pulse}=require('./ink.cjs')
const {mem,col,pixels,diff,pt,dot,block,silver}=require('./pixels.cjs')
const {hue,view,keys,tick,cross,image,name}=require('./c-live.cjs')
const {clause}=require('./script.cjs')
const {state}=require('./c-state.cjs')
const b=require('./b-weights.cjs'),board=require('./a-circuit.cjs'),hebb=require('./b-hebb.cjs')
function wipe(t){
 // The actual microphone picks up the long erasure before the new table.
 const q=win(t,1304.93,1320.74,1.48)
 if(q<.001)return
 scope(q,()=>view(491,437,.483,()=>{
   const p=ramp(t,1308.97,1320.73)
   c.beginPath()
   c.moveTo(0,0)
   const x=2180-p*2420
   for(let i=0;i<=32;i++){
     const y=i*28
     c.lineTo(x+76*Math.cos(y*.0073+18*p)+20*Math.sin(y*.039+13*p),y)
   }
   c.lineTo(0,911);c.closePath();c.clip()
   board.draw(672.14)
 }))
}
function start(t){
 const end=1-E(t,1337.94,1340.33)
 if(end<=.001)return
 scope(end,()=>{
  scope(1-E(t,1301.8,1305),()=>{
   b.step(t)
   const {activation}=require('./b-rule.cjs')
   activation(t,489,249,70,1264.38)
  })
  wipe(t)
  const turn=E(t,1300.8,1307.51),v=E(t,1316.76,1323.83)
  const cols=[1072,1384,1696]
  const t0=E(t,1327.55,1330.57)

  for(let i=0;i<25;i++){
    const [a,b]=pt(i,1384,435,137,1.07)
    const [X,Y0]=pt(i,1384-312*v,435,93-49*v)
    const x=mix(a,X,turn),y=mix(b,Y0,turn)
    const shift=E(t,1301.36+.114*i,1302.94+.114*i)
    const z=1-E(t,1325.92+.027*i,1327.06+.027*i)
    const r=48*(1-shift)
    if(r>.23){
     disk(x,y,r*.959,C,.134)
     ring(x,y,r,C,4.44*(1-shift))
    }
    if(+mem[0][i])block(x,y,(93-49*v)*z,C,shift*z)
    else dot(x,y,(93-49*v)*z,silver,shift*z)
  }
  for(let i=1;i<3;i++)image(t,i,cols[i],435,44,1321.87+i*.558,1323.71+i*.438,{alpha:1-E(t,1326.21+i*.27,1327.63+i*.27)})
  name(t,0,1384-312*v,763-111*v,74,1304.09,1305.71,1-E(t,1325.82,1327.27))
  for(let i=1;i<3;i++)name(t,i,cols[i],652,74,1323.42+.22*i,1324.8+.22*i,1-E(t,1326.11+i*.27,1327.76+i*.27))
  // The only surviving parameters are the weights.
  const r=E(t,1321.49,1325.43)
  scope(r,()=>hebb.equation(962.4,492+464*t0-248*E(t,1332.66,1336.87),422,.982))
 })
}
function repeat(t,j,a,beg,end,out){
 const x=454,y=651,hue=col[j],wait=win(t,a,out,.62)
 scope(wait,()=>{
  const p=clamp((t-beg)/(end-beg))
  const s=39.8
  pixels(mem[j],x,y,s,hue,{visit:(i,u,v,h,z)=>{
     if(p<=0||p>=1)return
     const k=p*25,lit=win(k,i-.37,i+1.37,.56)
     if(lit>.001)along(u-14,v-23,u+14,v-23,lit,W,4.69)
   }})
  fly([[x+127,y-78],[x+256,y-71],[x+244,y+84],[x+124,y+76]],p,hue,5.6,21)
  letters('fixed point',x+429,y,55,W,t,end,end+Math.min(.946,(out-end)*.54))
  if(j===0)slant(x+361,y+39,109,t,1383.21,1384.4,Y,1-E(t,1388.31,1390.44),4.38)
 })
}
function open(t){
 start(t)
 const u=1-E(t,1409.33,1413.97)
 if(t>=1331)scope(u,()=>{
   // An initial D, J, C are positions, not labelled attracting basins yet.
   for(let j=0;j<3;j++){
    const q=1-E(t,1349.24+j*.38,1351.56+j*.487)
    const g=E(t,1343.12+j*.829,1344.11+j*.81)
    const x=1210+205*j
    image(t,j,x,410,32.83,1337.56+j*.669,1338.71+j*.682,{alpha:q,focus:(i,h,b)=>b?rgb(col[j],W,.62*(g-E(t,1343.97+j*.829,1345.14+j*.829))):h})
   }
   if(t>=1351.32){
    state(t,1230,531,.884)
    scope(1-E(t,1370.13,1372.75),()=>{
     image(t,0,382,645,42.76,1360.07,1362.64)
     const d=E(t,1362.02,1364.5)
     const p=[[540,649],[746,640],[992,417],[1294,352]]
     fly(p,d,C,4.77,23)
    })
    repeat(t,0,1371.11,1373.38,1378.35,1397.31)
    repeat(t,1,1397.37,1398.28,1400.59,1402.63)
    repeat(t,2,1402.73,1403.13,1405.32,1409.97)
   }
 })
}
module.exports={open,draw:open}
