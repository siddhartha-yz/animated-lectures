// 5287–5447, blackboard photos 89 and 90. Backward arrows indicate
// how far back to start; every trial itself is drawn forward in time.
const S=require('./ink.cjs'),A=require('./g-first.cjs'),B=require('./g-walk.cjs')
const {W,K,C,G,Y,V,O,R,c,letters,E,scope,along,mark,mix,slip,slant,ink,line,win,disk,hand,curve,tip,ring,clamp,stroke,row}=S
const data={h100:['100',Y],h200:['200',Y],h400:['400',Y],hCount:['21',G],hPower:['2^n',Y],hN:['n',Y]}
const {left,right,top,bottom}=A
const {contour}=B
const xx=right
const y=i=>bottom-(bottom-311)*i/20
function f(t){
 const a=E(t,5345.21,5347.69),b=E(t,5360.73,5363.31)
 const m=E(t,5380.20,5386.05)
 const width=1118-396*a-339*b-101*m
 const last=xx-49*m
 return {x:n=>last-n*width,last,width,m}
}
function column(t,x,a,b,col=C,op=1){
 for(let i=0;i<=20;i++){
   const p=E(t,mix(a,b-.16,i/20),mix(a+.16,b,i/20))
   if(p<=.001)continue
   const Y=y(20-i)
   along(x-8,Y,x+8,Y,p,col,3.98,op)
 }
}
function rewind(t,k,q,col,hi=0){
 const {x,last}=q
 const fl=1-E(t,5382.78,5386.12)
 const cy=179
 const l=x(k),r=last-16
 const h=k===1?79:k===2?145:204
 const path=[[r,cy],[r-(r-l)*.236,cy-h],[l+(r-l)*.23,cy-h],[l,cy]]
 const [start,end,i,j]=k===1?[5288.21,5289.44,5296.47,5297.71]:k===2?[5346.38,5347.93,5348.38,5349.37]:[5361.60,5363.52,5363.90,5365.02]
 const p=E(t,start,end)
 let a=k===4?1:1-.59*E(t,k===2?5362.15:5347.14,k===2?5365.17:5349.62)
 if(k!==4)a*=fl
 curve(path,col,4.33,a,p)
 if(p>.02)tip(path,col,18,a,p)
 mark('h'+(k*100),l,244,58,t,i,j,a)
 if(hi>0)slant(l,278,114,1,0,1,Y,hi)
}
function common(t,q){
 const {x,last}=q
 const whole=E(t,5365.06,5371.43)
 const second=E(t,5350.54,5355.53)
 const left=x(1+second+2*whole)
 const old=1-E(t,5381.08,5385.51)
 along(left,784,last-28,784,E(t,5325.29,5326.62),C,4.33,1,15)
 letters('random numbers',(left+last)/2,840,52,C,t,5326.74,5329.78)
 if(t>5330&&t<5338)slant((left+last)/2,873,337,t,5330.21,5331.72,Y,win(t,5330.3,5335.96))
 const v=E(t,5286.19,5287.96)
 along(83+434*q.m,bottom,last+98,bottom,v,W,3.36,1,15)
 along(last,775,last,98,E(t,5287.02,5287.92),W,3.55)
 mark('hT0',last+31,831,57,t,5339.52,5340.66)
 for(let k of [1,2,4])rewind(t,k,q,k===4?Y:W)
 if(t<5387){
    column(t,x(1),5298.99,5302.76,C,old)
    along(x(1),264+27,x(1),bottom+28,E(t,5303.01,5304.05),C,3.15,old)
    column(t,x(2),5352.16,5354.93,C,old)
 }
 const remark=win(t,5307.31,5312.95,1.41)
 if(remark>0)for(let j of [0,20])disk(x(1),y(j),8.82*remark,Y,remark)
}
const high100=[20,20,16,18,18,15,16,14,11.4,13,16.3,12,14,17,18,16,15,18,13,14,14]
const low100=[0,2,6,6,3,4,8,3,3,5,8,6,5,4,5,4.5,4,4.6,3.8,4,4]
const middle=[11,11,11,10,9,11,8,10,7,10,8,9,7,11,9.7,10.8,7,10,8.2,10,9]
const hi200=[20,20,17,19.6,19,14,13,17,19,17,11.3,12.7,16,11,12,14,16.6,15,13,13,14]
const lo200=[0,3,2,2,3,4,5.8,6.3,8,8,4.7,5,7,7,6.9,5.6,5.5,4,5,5.3,6]
const hi400=[20,20,15.8,18,20,9.6,10,12,6.9,6.3,14,17.8,13.9,13,15,16,14,14,11.3,13.8,14]
const lo400=[3,2,.62,.16,0,.19,.41,1,2.5,3.6,6.9,8.3,8.6,7.5,6.5,7.2,8.7,9,8.4,9.3,10]
function mixList(a,b,p){return a.map((v,i)=>mix(v,b[i],p))}
const hi200last=mixList(middle,high100,.5),lo200last=mixList(middle,low100,.52)
const single=[11.4,10.8,10.1,10.2,11.3,9.1,10.3,8.4,9.1,9,11.4,8.5,10.4,11.3,9.1,11.1,9.6,9.2,10.4,9.3,10.2]
function piece(q,n,m,list){return list.map((v,i)=>[q.x(mix(n,m,i/(list.length-1))),y(v)])}
function point(x,v,p,col,a=1,r=8.65){
 if(p>.001){disk(x,y(v),r+2.23,K,p*a);disk(x,y(v),r,col,p*a)}
}
function hundred(t,q){
 const {x,last}=q
 const o=(1-.56*E(t,5352.12,5356.14))*(1-E(t,5378.25,5382.57))
 if(o<.001)return
 const show=win(t,5341.22,5345.61,1.12)
 scope(o,()=>{
   contour(piece(q,1,0,high100),Y,5.15,E(t,5313.30,5315.41))
   contour(piece(q,1,0,low100),G,5.15,E(t,5315.49,5317.04))
   point(last,low100.at(-1),E(t,5317.27,5317.96),G,1,8.7+show*3.11)
   point(last,high100.at(-1),E(t,5318.08,5318.89),Y,1,8.7+show*3.11)
   // Two intermediate initial conditions sit on one track from the
   // first ring onward. Keep that same path through the whole suffix.
   const m=piece(q,1,0,middle),hit=m[4]
   contour([[x(1),y(12)],[x(.91),y(11.9)],hit],C,4.93,E(t,5331.17,5332.31))
   contour([[x(1),y(8)],[x(.91),y(9.1)],hit],C,4.93,E(t,5332.39,5333.54))
   const p=E(t,5333.50,5334.37)
   ring(hit[0],hit[1],12.62,C,4.25,1,p)
   contour(m.slice(4),C,5.01,E(t,5334.47,5336.18))
   point(last,middle.at(-1),E(t,5336.24,5336.69),C,1,8.7+show*3.11)
 })
}
function two(t,q){
 const {x,last}=q
 const a=(1-.58*E(t,5364.49,5367.69))*(1-E(t,5379.29,5382.94))
 if(a<=.001)return
 scope(a,()=>{
   contour(piece(q,2,1,hi200),Y,4.83,E(t,5355.09,5356.78))
   contour(piece(q,2,1,lo200),G,4.83,E(t,5356.85,5357.98))
   const d=hi200last.slice(),e=lo200last.slice()
   d[0]=hi200.at(-1);e[0]=lo200.at(-1)
   contour(piece(q,1,0,d),Y,4.83,E(t,5358.31,5359.93))
   contour(piece(q,1,0,e),G,4.83,E(t,5360.11,5361.49))
   point(last,d.at(-1),E(t,5359.65,5360.12),Y)
   point(last,e.at(-1),E(t,5361.29,5361.64),G)
 })
}
function bundle(q){
 const c=piece(q,2,1,single)
 const hi=piece(q,4,2,hi400),lo=piece(q,4,2,lo400.map((v,j)=>v*(j<4?1-q.m:1)))
 const a=[hi.at(-1),[q.x(1.91),y(14.5)],[q.x(1.80),y(12.89)],c[6]]
 const b=[lo.at(-1),[q.x(1.91),y(8.62)],[q.x(1.83),y(10.95)],c[6]]
 const d=piece(q,1,0,middle)
 c[c.length-1]=d[0]
 return {hi,lo,a,b,c:c.slice(6),d}
}
function final(t,q,reach,glow=1){
 const {last}=q
 const {hi,lo,a,b,c,d}=bundle(q)
 const [p1,p2,p3,p4,p5,p6]=reach
 contour(hi,Y,5.31,p1);contour(lo,G,5.31,p2)
 contour(a,Y,5.22,p3);contour(b,G,5.22,p3)
 contour(c,W,5.81,p4);contour(d,W,5.81,p5)
 point(last,middle.at(-1),p6,G,glow,12.43)
 const show=E(t,5375.02,5376.52)
 along(last+114,y(9),last+28,y(9),show,G,4.41,p6*glow,16)
}
function four(t,q){
 const reach=[E(t,5365.35,5367.69),E(t,5367.93,5369.49),E(t,5369.52,5370.83),E(t,5370.86,5371.91),E(t,5371.99,5373.67),E(t,5373.72,5374.65)]
 final(t,q,reach)
}
// Once he asks what it costs to run every initial condition, hold just
// the two outer trajectories. The interval between them visibly closes.
function expense(t,q){
 const {x,last}=q
 const u=win(t,5385.96,5400.27,1.63)
 if(u>0){
   const v=E(t,5388.45,5388.95)
   mark('hCount',268,376,91,t,5386.56,5387.31,(1-v)*u)
   mark('hPower',268,367,90,t,5388.95,5390.03,u*v)
   letters('initial conditions',265,487,52,W,t,5387.26,5388.34,u)
   column(t,x(4),5386.07,5388.51,C,u)
 }
 const named=win(t,5400.46,5444.33,1.61)
 if(named<=0)return
 const sort=E(t,5419.58,5421.85)
 const n=1-E(t,5403.33,5406.98)+win(t,5412.29,5424.97,.72)
 if(n>0)column(t,x(4),5400.01,5401.65,C,n*named)
 const left=x(4)-31
 const bounded=win(t,5411.95,5419.66,1.78)+win(t,5426.68,5433.76,1.44)
 for(let j=0;j<2;j++){
   const t0=j?5406.37:5405.03
   const a=j?0:20,p=E(t,t0,t0+.69),co=j?G:Y
   const key=j?'leftmost':'rightmost',word=j?'lowest':'highest'
   point(x(4),a,p,co,named,9.85)
   letters(key,left,y(a),55,co,t,t0,t0+1.08,named*(1-sort),{align:'right'})
   letters(word,left,y(a),55,co,t,j?5426.11:5424.21,j?5427.04:5425.22,named*sort,{align:'right'})
 }
 const order=win(t,5420.69,5426.23,1.14)
 if(order>0)along(left-106,y(0)-52,left-106,y(20)+62,E(t,5420.96,5423.53),C,4.22,order,16)
 if(bounded>0){
   const {hi,lo,a,b}=bundle(q)
   const part=(arr)=>{
    for(let i=1;i<arr.length-1;i++){
      const [u,v]=arr[i],[s,t]=arr[i+1]
      c.quadraticCurveTo(u,v,(u+s)/2,(v+t)/2)
    }
    c.lineTo(...arr.at(-1))
   }
   // Coalescence is the end of this envelope, not the sample to return.
   const progress=t<5420?E(t,5412.33,5416.35):E(t,5427.04,5429.71)
   scope(bounded,()=>{
     c.beginPath();c.rect(x(4),y(20),q.width*(4-1.70)*progress,bottom-y(20));c.clip()
     c.beginPath();c.moveTo(...hi[0]);part(hi);part(a);part(b.slice().reverse());part(lo.slice().reverse())
     c.closePath();c.fillStyle='#16465A';c.fill()
     contour(hi,Y,5.36,1);contour(a,Y,5.36,1)
     contour(lo,G,5.36,1);contour(b,G,5.36,1)
   })
 }
 const t0=win(t,5431.87,5435.09,.77)
 if(t0>0)slant(last+31,869,128,t,5432.03,5432.82,Y,t0,4.71)
 const direct=win(t,5408.01,5412.82,.73)+win(t,5428.74,5433.18,.66)
 if(direct>0){
    const {c}=bundle(q)
    ring(...c[0],15.15,C,3.66,direct)
 }
}
function scene(t){
 const q=f(t)
 common(t,q)
 if(t>5313)hundred(t,q)
 if(t>5355)two(t,q)
 if(t>5365){
   if(t<5435.67)four(t,q)
   else{
      // Same random numbers. Rerun the two extremal paths, not a new pair.
      const z=clamp((5437.66-t)/1.99)*4
      const a=E(t,5441.49,5442.33),b=E(t,5442.33,5442.60),d=E(t,5442.92,5443.39)
      const s=clamp(z),p=clamp(z-1),r=clamp(z-2),w=clamp(z-3)
      final(t,q,[s+a,s+a,p+b,r+E(t,5442.60,5442.92),w+d,clamp(7*w-6)+clamp(7*d-6)])
      if(t<5439.51){
        const p=win(t,5437.25,5439.47,.46)
        slant((q.x(4)+q.last)/2,873,361,t,5437.4,5438.72,Y,p)
      }
   }
 }
 if(t>5385.90)expense(t,q)
}
module.exports={data,scene}
