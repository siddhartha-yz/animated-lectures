// Histogram at 1552.04, +40 samples every second to n = 1200.
// Curves are counts of the projected states, not a re-simulation. Unlike
// the cropped gnuplot window we can fit the true tallest bin in each view.
const S=require('./ink.cjs'),{walk,histogram}=require('./b-observed.cjs')
const {W,K,G,C,Y,V,R,B,O,c,E,mix,clamp,scope,slip,letters,label,slant,mark,line,along,disk,ring,stroke,box,hand,win}=S
const data={h20:'20',h5:'5',h10:'10',h15:'15'}
const palette=[Y,'#AFF368',G,C,'#66AEFF','#F083FF',O]
const hit=k=>1551+k+(k<=6?.04:k<=19?.08:.12)
const at=j=>hit(j)-.11
const width=59,x=i=>519+width*i,base=756,left=446
const color=(k,j)=>k===1||k<=j-6?W:palette[(k-2)%7]
function frame(t){
 let j=0
 while(j<30&&t>=at(j+1))j++
 const v=j?E(t,at(j),at(j)+.47):0
 const high=20+20*E(t,1554.24,1555.16)+20*E(t,1559.88,1560.98)+20*E(t,1569.04,1570.22)+30*E(t,1573.81,1575.25)
 return {j,v,high,z:i=>base-618*i/high}
}
function axes(t,{j,v,high,z}){
 const p=E(t,1549.65,1551.61)
 along(left,base,1789,base,p,W,3.4,1,16)
 along(left,base,left,102,E(t,1550.07,1551.90),W,3.5,1,16)
 for(let k=0;k<=20;k++){
   const u=E(t,1550.4+.018*k,1551.25+.018*k)
   along(x(k),base,x(k),base+(k%5?8:15),u,W,k%5?1.93:3.1)
   if(k%5)continue
   if(k===0||k===20){
     if(t>=1551)mark(k?'h20':'zero',x(k),812,42)
   }else mark('h'+k,x(k),812,42,t,1550.77+.016*k,1551.58+.016*k)
 }
 for(let k=0;k<=110;k+=5){
   const show=E(t,1550.79+k*.01,1551.59+k*.01)
   const visible=(k%10?1-E(high,20,32):k%20?1-E(high,79,105):1)*show*E(high,k-3,k)
   if(visible>.001){
     along(left,z(k),left-12,z(k),visible,W,2.84,visible)
     label(k,left-36,z(k),38,W,visible,{align:'right'})
   }
 }
}
function drop(t,{z}){
 // Recover the first forty samples from their x positions. Collapse
 // vertical time, retaining the same x scale for histogram and walk.
 const count=Array(21).fill(0)
 for(let k=1;k<=40;k++){
   const i=walk[k],rank=count[i]++
   const appear=win(t,1549.12,1552.48,.47)
   const q=E(t,1549.53+k*.027,1550.96+k*.027)
   const px=mix(1127+27.3*i,x(i),E(t,1546.53,1549.29))
   const py=mix(104+652*k/1200,z(rank+.5),q)
   if(appear>0)disk(px,py,(4.62+3.68*q)*appear,C)
 }
}
function bars(t,{j,v,z}){
 const s=Math.max(1,j-6)
 for(let k=s;k<=j;k++){
   let col=color(k,j)
   const top=histogram[k],bottom=k>s?histogram[k-1]:null
   for(let i=0;i<=20;i++){
     const lo=bottom?bottom[i]:0
     if(lo===top[i])continue
     const high=k===j?mix(lo,top[i],v):top[i]
     if(high<=lo+.003)continue
     const x0=x(i)-25.5,w=51,h=z(lo)-z(high)
     const alpha=k===j?.21:.107
     box(x0,z(high),w,h,col,alpha)
     c.beginPath()
     c.moveTo(x0,z(lo));c.lineTo(x0,z(high));c.lineTo(x0+w,z(high));c.lineTo(x0+w,z(lo))
     stroke(col,k===j?4.05:2.85)
     // Only the one retiring increment loses its colour; the old
     // cumulative part underneath it stays white as in the projection.
     if(k===s&&j>7&&v<.999){
       const last=histogram[k-1][i],tr=color(k,j-1)
       if(last===high)continue
       const divider=z(last)
       c.beginPath();c.moveTo(x0,divider);c.lineTo(x0+w,divider)
       stroke(W,2.85,1-v)
       box(x0,z(high),w,divider-z(high),tr,.109*(1-v))
       c.beginPath()
       c.moveTo(x0,divider);c.lineTo(x0,z(high));c.lineTo(x0+w,z(high));c.lineTo(x0+w,divider)
       stroke(tr,3.02,1-v)
     }
   }
 }
}
function legend(t,{j,v}){
 const rise=E(t,1594.04,1597.87)
 for(let k=Math.max(1,j-7);k<=j;k++){
   let col=color(k,j)
   if(j>7&&k===j-6)col=S.rgb(color(k,j-1),W,v)
   const alpha=k===j?v:k<j-6?1-v:1
   const y=570-(k-1)*61+61*(Math.max(j-7,0)-(j>=8?1-v:0))-81*rise
   const width=59,u=E(t,hit(1)-.16,hit(1)+.36)
   label(40*k,209,y,45,col,alpha,{align:'right'})
   box(236,y-12,59*u,24,col,alpha*.21)
   scope(alpha,()=>{c.beginPath();c.rect(236,y-12,59*u,24);stroke(col,3.5)})
 }
 const n=40*j
 if(n)letters(n+' iterations',1108,55,54,Y,t,1551.87,1552.56)
 const p=win(t,1598.70,1606.95,.77)
 if(p>0)slant(1108,98,349,t,1598.70,1599.69,Y,p)
 if(t>=1594.23)scope(1-E(t,1612.13,1615.97),()=>{
   letters('independent',201,613,46,W,t,1595.56,1597.44)
   letters('samples',201,678,46,W,t,1597.42,1598.57)
   mark('one',117,778,69,t,1600.97,1601.58)
   letters('or',203,778,54,W,t,1601.51,1601.93)
   mark('two',284,778,69,t,1601.91,1602.69)
   slant(204,838,216,t,1603.47,1604.17,Y,win(t,1603.43,1607.60))
 })
}
function hist(t){
 const state=frame(t)
 axes(t,state)
 if(t<1552.6)drop(t,state)
 if(state.j){bars(t,state);legend(t,state)}
}
module.exports={data,hist}
