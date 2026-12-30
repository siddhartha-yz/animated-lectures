// The counter and the two lamps share one event per spoken number.
// This sequence is the row order of the cursor at 1718–1731 in the lecture.
const {c,W,C,T,Y,G,V,R,E,mix,ramp,clamp,rgb,scope,win,pulse,ring,along,fly,slant,mark,row}=require('./ink.cjs')
const {mem,col,pixels,pt,dot,block,silver,diff}=require('./pixels.cjs')
const {trials,hue,image,name,patterns}=require('./c-live.cjs')
const {state}=require('./c-state.cjs')
const {clause}=require('./script.cjs')
const tst=trials[23]
const errors=diff(tst.initial,mem[1])
const spoken=[1718.22,1719.24,1719.96,1720.72,1722.18,1724.4,1725.76,1728.08,1730.74]
if(errors.map(n=>n+1).join()!=='1,2,4,5,6,9,11,16,19'||tst.f.length!==8)throw Error('noisy C')
const amber='#FFA35B'
function marks(t,i){
 const j=errors.indexOf(i)
 if(j<0)return [0,0]
 const a=spoken[j],b=spoken[j+1]||1731.91
 const live=win(t,a-.036,b-.035,.185),held=E(t,a-.047,a+.205)
 return [held*(1-E(t,1735.41,1737.35)),live]
}
function paired(t,side,x,y,s,old){
 const src=side?mem[1]:tst.initial
 const col=side?Y:G
 const focus=(i,h,b)=>{
   const [held,live]=marks(t,i)
   const prior=!side&&tst.f.includes(i)?rgb(h,R,old):h
   if(!held)return prior
   return rgb(prior,rgb(R,W,.94*live),held)
 }
 const visit=(i,u,v,b,h)=>{
   const [held,live]=marks(t,i)
   const p=tst.f.includes(i)&&!side?old:0
   if(!b&&(p||held))dot(u,v,s,h,1+.49*p+.663*held)
   if(held&&!b)ring(u,v,.306*s,R,3.4,held)
   if(live){
     const z=live*s*.381
     along(u-z,v+s*.526,u+z,v+s*.526,1,W,4.75,live)
     along(u-z,v-s*.526,u+z,v-s*.526,1,W,4.75,live)
   }
 }
 pixels(src,x,y,s,col,{focus,visit})
}
function tally(t){
 const rise=E(t,1732.09,1733.45)
 for(let j=0;j<9;j++){
   const x=171+72*j,y=726,a=spoken[j]
   if(j===8)continue
   const show=1-E(t,1731.32+j*.043,1731.96+j*.043)
   mark('lcCount'+(j+1),x,y,57,t,a,a+.32,show)
   slant(x,y+45,34,t,a+.06,a+.369,R,show,4.96)
 }
 const v=E(t,1736.88,1740.1)
 const x=mix(445,531,v),y=mix(726,667,v)
 mark('lcCount9',mix(747,x-55,rise),y,57,t,1730.74,1731.06)
 slant(mix(747,x-55,rise),771,34,t,1730.84,1731.36,R,1-rise,4.96)
 clause(t,x+20,y,51,[['flips',1733.29,1734.36]])
}
function seeds(t){
 const edge=E(t,1760.56,1765.13)
 if(edge<=.001)return
 // Revisit the last six initial states already printed. No fresh random data.
 const keep=[18,19,20,21,22,23]
 for(let i=0;i<6;i++){
   const q=trials[keep[i]],r=i/3|0,a=1763.35+i*.758
   const anchor=E(t,1773.76,1776.68)
   const x=214+(i%3)*262,y=260+350*r+anchor*(256-114*r)
   const p=E(t,1768.98+i*.39,1770.67+i*.39)
   pixels(q.initial,x,y,36+6*p-11*anchor,rgb(hue[q.j],T,p),{p:ramp(t,a,a+1.29)})
 }
}
function draw(t){
 if(t<1679.58||t>=1779.09)return
 const arrive=E(t,1679.58,1684.29)
 const reveal=E(t,1707.86,1713.8)
 const restore=E(t,1736.88,1740.1)
 const place=reveal-restore
 const depart=1-E(t,1760.11,1763.57)
 const maps=win(t,1682.67,1777.72,2)
 state(t,1271,435,.843,maps)
 scope(1-E(t,1777.56,1778.97),()=>seeds(t))
 scope(depart,()=>{
   const x=mix(266,257,arrive),y=mix(621,174,arrive)
   const u=mix(910,537-308*place,arrive)
   const v=mix(621,421,arrive)
   const m=mix(1530,789-98*place,arrive),n=mix(621,676-255*place,arrive)
   const s=mix(45.8,39.64+22.56*place,arrive)
   const old=1-E(t,1707.26,1712.21)+E(t,1739.74,1741.37)
   const on=1-E(t,1707.27,1709.56)+E(t,1738.23,1740.47)
   image(t,2,x,y,mix(45.8,39.64,arrive),-1,0,{alpha:on})
   name(t,2,x-155,y,69,1683,1684.25,on)
   paired(t,0,u,v,s,old)
   paired(t,1,m,n,s,0)
   name(t,1,m+158,n,68,1683.24,1684.43,1-E(t,1707.56,1709.06)+E(t,1739,1740.59))
   scope(on,()=>{
    fly([[257,308],[247,321],[360,353],[412,382]],E(t,1684.09,1686.61),G,4.85,20)
    clause(t,266,436,50,[['@lcCount8',1687.96,1689.07],['flips',1689.14,1690.38]])
    const emphasis=E(t,1699.39,1702.18)
    fly([[556,556],[558,600],[613,602],[656,622]],emphasis,Y,4.86,21)
    mark('lcQm',531,667,58,t,1700.73,1702.04,1-E(t,1733.8,1734.75))
   })
   if(t>=1718.08)tally(t)
   const compare=win(t,1742.29,1751.31,1.26)
   scope(compare,()=>{
    row(t,271,724,56,[['lcCount9',1742.39,1742.73],['lcMinus',1742.73,1743.09],
       ['lcCount8',1743.11,1743.52],['lcEq',1743.54,1743.83],['lcCount1',1743.86,1744.32]],.2)
    slant(355,764,36,t,1744.41,1745.56,R)
   })
 })
}
module.exports={draw}
