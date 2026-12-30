// 1622.50–1684. Blackboard p.33: the printed integers are percentages.
// The input coordinate indexes columns. Every outward proposal maps to
// the current state. The graph for the next scene uses this same table.
const S=require('./ink.cjs'),H=require('./b-hist.cjs')
const {W,K,Y,G,C,O,R,V,c,mark,scope,box,letters,slant,along,hand,E,win,mix,disk,row,ring}=S
const {createCanvas}=require('../../core/base.cjs')
const data={...H.data,t0:['0','#829CC4'],t50:['50',Y],t100:['100',Y],
 tX:['x',C],tP:["x'",G],t10:['10',C],t20:['20',C],t11:['11',G],t09:['9',G],
 t19:['19',G],tEnd:['20',G],tHalf:['\\tfrac12',G],tAt:['t',O],tP0:['P',R]}
const X=i=>157+43.25*i,Z=i=>56+35.5*i
const zeroStep=k=>Array.from({length:21},(_,i)=>+(i===k))
const matrix=zeroStep(0).map((_,j)=>{
 const col=zeroStep(Math.max(0,j-1)),up=zeroStep(Math.min(20,j+1))
 return col.map((p,i)=>.5*(p+up[i]))
})
function evolve(k){
 const history=[zeroStep(k)]
 for(let i=1;i<=500;i++){
   const v=history[i-1]
   const p=matrix.map((_,r)=>v.reduce((a,u,j)=>a+u*matrix[j][r],0))
   if(Math.abs(p.reduce((a,b)=>a+b)-1)>1e-9)throw Error('Lost mass at '+i)
   history.push(p)
 }
 return history
}
const both=[evolve(10),evolve(17)]
let base=null
function typeset(){
 const ctx=(base=createCanvas(1079,803)).getContext('2d')
 ctx.imageSmoothingQuality='high'
 matrix.forEach((col,j)=>col.forEach((p,i)=>{
   const b=S.book.get('m13_'+(p?'t50':'t0')),sz=p?32:25
   ctx.drawImage(b.plane,X(j)-b.w*sz*.5,Z(i)-b.h*sz*.5,b.w*sz,b.h*sz)
 }))
}
function paint(t){
 if(t>1634.12){
   if(!base)typeset()
   c.drawImage(base,0,0)
 }else matrix.forEach((col,j)=>col.forEach((p,i)=>{
   const a=1628.58+.201*j+.041*i
   mark(p?'t50':'t0',X(j),Z(i),p?32:25,t,a,a+(p?.57:.27))
 }))
}
function axisMove(t){
 const in1=E(t,1627.85,1631.65),out=E(t,1681.28,1685.78)
 if(t<1629.87){
   scope(1-E(t,1626.14,1628.74),()=>{
     if(t>1626.14){
       c.beginPath();c.rect(0,0,1920,779);c.clip()
     }
     H.hist(t)
   })
 }
 if(t>1626.14){
   for(let j=0;j<=20;j+=5){
     const x=mix(mix(519+59*j,X(j),in1),226+73*j,out)
     const y=mix(812+23*in1,813,out)
     mark(j?'h'+j:'zero',x,y,42-3*in1+3*out)
   }
 }
}
function brackets(t){
 for(let k of [0,1]){
   const d=1-2*k,b=X(20*k)-d*38
   const a=1628.34+k*4.18
   along(b+17*d,26,b,26,E(t,a,a+.27),W,3.45)
   along(b,26,b,797,E(t,a+.24,a+.99),W,3.45)
   along(b,797,b+17*d,797,E(t,a+.89,a+1.18),W,3.45)
 }
}
function active(t){
 const change=E(t,1649.71,1650.98)
 const count=win(t,1642.91,1657.85,.74)
 const point=win(t,1671.05,1676.25,.99)
 const sweep=win(t,1675.04,1682.48,1.21)
 const j=10+10*change,xx=X(j)
 if(count>.0001){
   const slide=win(t,1649.64,1651.05,.38)
   box(xx-20,27,40,766,C,.20*count,4)
   for(let d of [-1,1])along(xx+d*21.1,790,xx+d*21.1,33,E(t,1642.96,1645.8),C,2.92,count)
   const column=change>.5?20:10
   for(let r of [column-1,Math.min(20,column+1)]){
     const X0=X(column)
     mark('t50',X0,Z(r),32,t,1645.4,1646.23,count*(1-slide))
     const p=E(t,1645.65,1646.57),sel=count*(1-slide)
     along(X0-19,Z(r)-17,X0+19,Z(r)-17,p,C,2.72,sel)
     along(X0+19,Z(r)+17,X0-19,Z(r)+17,p,C,2.72,sel)
     const lead=win(t,1646.06,1649.89,.46)+win(t,1650.81,1655.32,.43)
     if(lead>0)mark(r===20?'tEnd':r===9?'t09':r===11?'t11':'t19',79,Z(r),32,1,0,1,lead)
   }
 }
 if(point>.001){
   box(X(10)-21,27,42,766,Y,point*.20,4)
   slant(X(10),871,48,t,1671.44,1672.84,Y,point)
 }
 if(sweep>.001){
   for(let j=0;j<=20;j++){
     const v=win(t,1674.78+.149*j,1677.45+.149*j,.94)
     if(v>0)box(X(j)-21,27,42,766,C,.18*v*sweep)
   }
 }
 for(let j=0;j<=20;j++){
    const v=win(t,1639.29+.06*j,1641.14+.06*j,.41)
    if(!v)continue
    along(X(j),798,X(j),812,v,G,4.7,v)
 }
}
function column(t){
 const x=1465
 scope(1-E(t,1655.85,1658.57),()=>{
   letters('transition',x,153,66,W,t,1631.45,1632.51)
   letters('probabilities',x,246,66,W,t,1632.48,1633.64)
   row(t,x,380,89,[['times',1634.93,1635.63],['t100',1635.63,1636.62]],.2)
 })
 scope(1-E(t,1642.12,1644.11),()=>{
  letters('21 states',x,565,68,C,t,1639.53,1641.24)
 })
 const alpha=win(t,1643.05,1658.54,.64)
 if(alpha>.001)scope(alpha,()=>{
   const v=E(t,1649.93,1650.90)
   const a=1643.36
   mark('tX',1217,553,65,t,a,a+.57)
   mark('tP',1727,553,65,t,a+.67,a+1.41)
   mark('t10',1217,681,66,t,a+1.17,a+1.89,1-v)
   mark('t20',1217,681,66,1,0,1,v)
   for(let i=0;i<2;i++){
     const y=626+110*i,s=1645.42+.29*i
     const term=i?'t11':'t09',later=i?'tEnd':'t19'
     along(1276,681,1645,y,E(t,s,s+.86),W,3.69,1,17)
     mark(term,1727,y,67,t,s+.74,s+1.47,1-v)
     mark(later,1727,y,67,1,0,1,v)
     mark('tHalf',1454,i?778:584,56,t,1647.02+.28*i,1647.93+.28*i)
     const pp=i?win(t,1647.98,1648.75,.34)+win(t,1652.41,1653.45,.31):win(t,1648.64,1649.66,.38)+win(t,1653.36,1654.75,.38)
     if(pp>0)slant(1727,y+46,75,t,s,s+.3,G,pp)
   }
 })
}
function initial(t){
 scope(1-E(t,1679.59,1683.64),()=>{
   letters('Q1',1205,110,62,C,t,1663.16,1664.11)
   hand('roughly',1483,110,.88,t,1663.81,1665.11,O)
   letters('how long until',1455,219,56,W,t,1664.61,1665.85)
   letters('this chain generates',1455,310,56,W,t,1665.77,1666.89)
   letters('a',1179,406,56,W,t,1666.86,1667.11)
   hand('good',1313,399,.85,t,1667.02,1667.86,Y)
   letters('sample from',1579,406,53,W,t,1667.77,1668.93)
   mark('tP0',1765,406,59,t,1668.86,1669.33)
   letters('?',1823,406,56,W,t,1669.26,1669.68)
   const down=E(t,1674.68,1676.37)
   row(t,1457,579,69,[['tX',1671.61,1672.43,1-down],['eq',1672.56,1672.92,1-down],['t10',1672.94,1673.46,1-down]],.18)
   letters('any starting position',1457,579,54,C,t,1676.21,1678.23)
   row(t,1457,720,69,[['tAt',1673.26,1673.69],['eq',1673.72,1673.97],['zero',1673.99,1674.39]],.18)
 })
}
function scene(t){
 if(t<=1626.14)return H.hist(t)
 axisMove(t)
 if(t<1628.20)return
 scope(1-E(t,1679.91,1684.23),()=>{
    brackets(t); paint(t);active(t)
    if(t<1658.80)column(t)
    if(t>1662.92)initial(t)
 })
}
module.exports={data,scene,matrix,both}
