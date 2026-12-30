'use strict'
// 4557–4719, pp.109,111–115. Compute the mean and both curves at
// ± one sample s.d. from the *same* twelve displayed functions.
const prev=require('./f-projection.cjs')
const S=require('./f-series.cjs')
const B=require('./e-bayes.cjs')
const H=require('./e-langevin.cjs')
const N=require('./d-network.cjs')
const D=require('./d-regression.cjs')
const M=require('./d-functions.cjs')
const dots=require('./d-down.cjs')
const {steps,samples}=require('./f-network-data.cjs')
const {c,E,mix,ramp,clamp,win,scope,local,math,load,at,row,layout,paint,letters,rule,rect,underline,under,line,arrow,arrowPath,ink,enter,stroke,disk,graph,wrap,G,Y,O,C,L,B:blue,R,W}=require('./ink.cjs')
let paths
const size=384
function compute(){
 const sum=[],spread=[],ensemble=samples.map(()=>[])
 for(let i=0;i<=size;i++){
   const x=12*i/size-6
   const a=samples.map(w=>M.f(w,x))
   const b=a.reduce((r,u)=>r+u,0)/a.length
   const sd=Math.sqrt(a.reduce((r,u)=>r+(u-b)**2,0)/(a.length-1))
   a.forEach((u,k)=>ensemble[k].push(u))
   sum.push(b);spread.push(sd)
 }
 return {sum,spread,ensemble}
}
function atX(values,x){
 const n=clamp((x+6)/12)*size,i=Math.floor(n)
 return mix(values[i],values[Math.min(size,i+1)],n-i)
}
async function init(){
 await prev.init()
 if(!paths)paths=compute()
 await load({'fr.one':[math`\pm 1`,Y]})
}
function preview(t){
 const next=z=>M.curves(Math.min(2822,2814.11+(z-4558.94)*.955),'early')
 enter(t,4558.94,4561.39,prev.draw,next,-1)
}
function fan(t){
 N.fan(t,{x:1519,y:383,s:1.048})
 row(t,1527,709,69,['dn.H',['cl.eq',-1,0,.24],['dn.25',-1,0,.24]])
}
function position(t){
 // During the flickering iteration burst only the function moves.
 // Never manufacture unseen intermediate iteration counts.
 let j=0
 for(let k=1;k<steps.length;k++){
  const d=Math.min(.543,(steps[k][0]-steps[k-1][0])*.92)
  if(t<steps[k][0]-.45*d)break
  if(t<steps[k][0]+.55*d){
    return [j,k,E(t,steps[k][0]-.45*d,steps[k][0]+.55*d)]
  }
  j=k
 }
 return [j,j,0]
}
function current(t){
 const [j,k,u]=position(t)
 const old=dots.at(-1)[2]
 const intro=E(t,4585.07,4587.71)
 const miss=win(t,4579.56,4584.51,1.13)
 const q=1-E(t,4624.52,4626.24)
 const p=M.chart
 p.grid(t)
 if(q>.001){
  const blue=steps[j][4]||steps[j-1][3]
  const next=steps[k][4]||steps[k-1][3]
  const cold=1-.43*win(t,4613.6,4618.36,.55)
  if(intro>.001)p.graph(x=>mix(M.f(blue,x),M.f(next,x),u),M.sky,5.03,1,intro*q*cold)
  const a=steps[j][3],b=steps[k][3]
  p.graph(x=>mix(M.f(old,x),mix(M.f(a,x),M.f(b,x),u),intro),D.green,6.6+1.5*miss,1,q)
 }
 for(let i=0;i<5;i++){
  const z=win(t,4580.37+i*.253,4582.68+i*.207,.49)
  D.target(t,p,i,-2,1+.48*z)
 }
 const show=1-E(t,4586.08,4588.17)
 if(show>.001)scope(show,()=>fan(t))
 const propose=win(t,4601.47,4609.67,.84)
 if(propose>.001)scope(E(propose,.42,1),()=>{
   const v=E(t,4604.97,4606.77)
   local(1512,404,.912,()=>{
     c.translate(-1534,-363)
     c.beginPath();c.rect(1257,48,553,802);c.clip()
     H.proposals(4078.53+4.71*v)
   })
 })
 const active=E(t,4588.21,4589.38)*(1-E(propose,0,.4))*q
 if(active>.001)scope(active,()=>{
   const n=steps[u<.5?j:k][1]
   const fixed=1-win(t,4613.86,4618.52,.32)
   const settled=E(t,4617.89,4618.92)
   if(fixed<.009)scope(win(t,4614.17,4618.22,.47),()=>fan(t))
   if(fixed>.001)scope(fixed,()=>D.tally(t,n,1521,404-settled*183))
   if(settled>.001){
    const [_,total,yes]=steps.at(-1)
    letters(String(yes),1521,477,62,C,t,4618.54,4619.31)
    letters('accepts',1521,542,44,W,t,4618.79,4619.68)
    letters(String(total-yes),1521,680,62,O,t,4619.31,4620.07)
    letters('rejects',1521,745,44,W,t,4619.59,4620.37)
   }
 })
}
function chalk(t){
 const q=B.objective(t,960,215,99)
 B.posterior(t,960,571,75,{revisit:true})
 const a=win(t,4590.88,4594.94,.62),b=win(t,4592.19,4599.17,.74)
 underline(t,(q[3].l+q[4].r)/2,303,q[4].r-q[3].l,4590.89,4592.13,G,4.54,a)
 underline(t,(q[6].l+q[8].r)/2,303,q[8].r-q[6].l,4592.13,4593.22,Y,4.54,b)
 arrowPath(t,[[q[3].x+71,322],[q[3].x+172,431],[1148,331],[1238,441]],4593.16,4595.41,G,4.67,16.41)
 arrowPath(t,[[q[7].x,322],[1465,388],[1541,322],[1628,440]],4595.13,4596.87,Y,4.67,16.41)
}
const points=[
 [4655.38,-3.91],[4656.64,-3.53],[4657.66,-3.08],[4658.68,2.23],[4659.41,3.09],[4659.93,4.5],
 [4660.73,5.73],[4661.37,5.69],[4662.18,.54],[4662.89,-1.06],[4663.57,-.28],[4664.31,-.24],[4665.78,-.33]
]
function indicate(t,p){
 const u=win(t,4655.18,4666.5,.939)
 if(!u)return
 let x=points[0][1]
 for(let i=1;i<points.length;i++){
   const [e,q]=points[i],[a,z]=points[i-1]
   x=mix(z,q,E(t,a,e))
   if(t<e)break
 }
 const v=atX(paths.sum,x),d=atX(paths.spread,x)
 const X=p.x(x),y=p.y(v+d),Y=p.y(v-d)
 scope(u,()=>{
   for(const [col,w] of [['#090901',8.85],[W,4.14]]){
     line(X,y,X,Y,col,w)
     line(X-11,y,X+11,y,col,w)
     line(X-11,Y,X+11,Y,col,w)
   }
   disk(X,p.y(v),7.6,G)
 })
}
function family(t,p=M.chart,opt={}){
 const {mean=E(t,4648.42,4651.55)-E(t,4697.37,4699.46),std=E(t,4651,4653.96)-E(t,4697.21,4699.39),cursor=true,grid=true,marks=true}=opt
 if(grid)p.grid(t)
 const {sum,spread,ensemble}=paths
 if(mean<1){
   for(let j=0;j<12;j++){
    const start=4624.94+.248*j
    const p0=E(t,start,start+1.45)
    if(p0<.001)continue
    const hot=win(t,4637.73+.327*j,4638.65+.327*j,.38)
    p.graph(x=>mix(atX(ensemble[j],x),atX(sum,x),mean),hot>.25?'#C9FFF2':'#58E6F6',4.11+1.51*hot,p0,1-mean,size)
   }
 }
 if(mean>.001)p.graph(x=>atX(sum,x),D.green,6.79,1,mean,size)
 if(std>.001)for(const h of [-1,1])p.graph(x=>atX(sum,x)+atX(spread,x)*std*h,'#FFE563',5.05,1,std,size)
 if(cursor)indicate(t,p)
 if(marks)for(let i=0;i<5;i++){
   const hot=win(t,4693.39+.183*i,4695.7+.134*i,.39)
   D.target(t,p,i,-2,1+.43*hot)
 }
}
function dozen(t){
 const front=E(t,4624.41,4626.68)
 if(front<1)current(t)
 const u=E(t,4648.33,4650.39)
 const alpha=win(t,4676.91,4699.03,1.36)
 const sigma=E(t,4651.18,4653.73)
 const p=M.chart
 family(t,p,{grid:front>=1,marks:front>=1})
 const count=1-E(u,0,.61)+E(t,4698.83,4700.06)
 if(count>.001)scope(count,()=>{
   letters('12',1528,391,96,C,t,4626.77,4627.69)
   letters('samples',1528,487,62,W,t,4627.31,4628.5)
 })
 const visible=E(u,.61,1)*(1-E(t,4696.93,4697.45))*(1-E(alpha,0,.4))
 if(visible>.001)scope(visible,()=>{
   rule(t,1366,335,1491,335,4648.95,4650.57,D.green,6.07)
   letters('mean',1638,335,58,D.green,t,4649.37,4651.13)
   rule(t,1366,503,1491,503,4651.21,4652.42,Y,5.13)
   rule(t,1366,569,1491,569,4651.48,4652.73,Y,5.13)
   at('fr.one',1604,539,54,t,4651.49,4652.73)
   letters('s.d.',1738,537,54,Y,t,4652.13,4653.37)
 })
 if(alpha>.001)scope(E(alpha,.41,1),()=>{
  N.fan(t,{s:.963,x:1538,y:330})
  const x=[1342,1540,1741],colors=[N.bias,N.red,N.grey]
  const order=[4679.67,4680.42,4681.26]
  for(let j=0;j<3;j++){
   const a=order[j],h=win(t,4691.28+.711*j,4692.66+.719*j,.46)
   at('eg.a'+(j+1),x[j],674,70+h*11,t,a,a+1.06)
   underline(t,x[j],748,111,4691.33+.693*j,4692.17+.69*j,colors[j],4.49,h)
  }
 })
}
function reprise(t){
 const clock=Math.min(2823,2815.63+(t-4709.14)*.944)
 M.curves(clock,'early')
}
function draw(t){
 if(t<4558.94)return prev.draw(t)
 if(t<4571.39)return preview(t)
 if(t<4590.64)return enter(t,4571.39,4572.52,preview,current,1)
 if(t<4599.03)return enter(t,4590.64,4592.45,current,chalk)
 if(t<4624.41)return enter(t,4599.03,4601.19,chalk,current)
 if(t<4703.47)return dozen(t)
 if(t<4709.11)return enter(t,4703.47,4705.18,dozen,S.cost)
 enter(t,4709.11,4711.31,S.cost,reprise)
}
module.exports={init,draw,family,reprise}
