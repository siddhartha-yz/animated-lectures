// Clustering and the revised definition of theta. The four runs of symbols
// move, without respelling, from individual lists to a single brace.
const {W,C,Y,G,V,B,R,T,c,M,E,win,mix,pulse,letters,scope,ink,hand,along,fly,slant,clamp,ramp,
   mark,row,at,layout,paint,move,line,ring,disk,brace,load,geom}=require('./ink.cjs')
const graph=require('./a-plot.cjs')
const {centres}=require('./a-points.cjs')
async function init(){
 await graph.init()
 await load({
  cmu:[M`\boldsymbol{\mu}_1,\boldsymbol{\mu}_2,\ldots,\boldsymbol{\mu}_K`,C],
  csd:[M`\boldsymbol{\sigma}_1,\boldsymbol{\sigma}_2,\ldots,\boldsymbol{\sigma}_K`,V],
  cpi:[M`\pi_1,\pi_2,\ldots,\pi_K`,Y],
  cca:[M`c_1,c_2,c_3,\ldots,c_N`,G],
  cone:[M`c_1`,G],cset:[M`\in\{1,2,3,\ldots,K\}`,W],
  cdata:[M`\mathbf{x}_1,\mathbf{x}_2,\ldots,\mathbf{x}_N`,W],
  cmixture:[M`\mathbf{x}\sim`,W],
  ctheta:[M`\theta`,C],cct:[M`\mathbf{c}`,G],
  cthousand:[M`1{,}000`,Y]
 })
}
function bracket(x0,x1,y,t,a,b,color,p=1){
 if(p<=0)return
 const l=x1-x0,x=(x0+x1)*.5
 ink('M '+x0+' '+y+' C '+x0+' '+(y-21)+' '+(x0+.07*l)+' '+(y-18)+' '+(x0+.18*l)+' '+(y-18)+
 ' H '+(x-.065*l)+' Q '+x+' '+(y-17)+' '+x+' '+(y-41)+
 ' Q '+x+' '+(y-17)+' '+(x+.065*l)+' '+(y-18)+' H '+(x1-.18*l)+
 ' C '+(x1-.07*l)+' '+(y-18)+' '+x1+' '+(y-21)+' '+x1+' '+y,
 color,4.3,ramp(t,a,b),p)
}
function lists(t){
 const u=E(t,228.67,233.12),v=E(t,231.58,235.22)
 const s=1-E(t,312.33,315.83)+E(t,364.83,366.83)
 const separate=E(t,405.81,407.83)
 const entries=[['cmu',182.15,187.14],['csd',188.01,193.67],['cpi',195.07,200.86],['cca',205.14,213.31]]
 const short=E(t,378.56,381.88)
 const yy=215-27*short
 const dest=layout(960,yy,52-1*short,entries,1.23)

 const ps=dest.map((q,i)=>({...q,
    x:mix(1307,q.x,u),y:mix(152+i*157,q.y,v), size:mix(65,q.size,u)
 }))
 scope(s,()=>{
  for(let i=0;i<4;i++){
   const x=ps[i].x,y=ps[i].y
   const [name,a,b]=entries[i]
   const hints=['means','standard deviations','weights','assignments']
   letters(hints[i],x,y-78,45,W,t,[181.35,187.44,194.2,202.42][i],a+.77,1-E(t,227.2,229.98))
  }
  paint(t,ps)
  const a=ps[3]
  const k=1-E(t,376.89,379.68)
  const c1=layout(a.x+10,a.y+121,50,[['cone',215.5,217.19,k],['cset',218.25,224.69,k]],.23)
  paint(t,c1)
  const x=c1[0].x,y=c1[0].y
  fly([[x,y-36],[x+6,y-47],[x+6,y-65],[x+3,y-75]],E(t,225.08,226.49),G,3.3,13,k)
  for(let i=0;i<4;i++){
    const q=ps[i],a=[304,305.81,306.32,308.05][i]
    slant(q.x,q.y+49,q.w,t,a,a+1,[C,V,Y,G][i],1-E(t,a+1.94,a+2.6))
  }
  const x0=ps[0].l,x1=ps[3].r,cmax=mix(x1,ps[2].r,separate)
  if(t>247.1){
   letters('Posterior probability of',960,78,54,C,t,248.52,256.38,1-E(t,369.74,373.69))
   bracket(x0,cmax,yy-58,t,256.26,259.92,C)
   bracket(ps[3].l,x1,yy-58,t,407.54,409.68,G)
   mark('ctheta',(x0+cmax)/2,yy-132,67,t,374.16,376.04)
   mark('cct',(ps[3].l+x1)/2,yy-132,67,t,410.29,412.94)
  }
  scope(1-E(t,372.33,376.47),()=>{
   letters('given',774,502,58,W,t,235.11,238.64)
   mark('cdata',1222,502,68,t,239.09,244.42)
   bracket(958,1486,446,t,261,262.71,Y)
   letters('Data',1222,364,53,Y,t,262.64,264.56)
   letters('& given the assumption that',1128,636,50,W,t,265,274.4)
   mark('cmixture',872,753,64,t,275.46,277.82)
   letters('mixture of Gaussians',1291,753,62,C,t,278.72,291.47)
   slant(1291,807,546,t,292.06,294.5,V,1-E(t,297.43,299.86))
   slant(1222,556,496,t,309.99,311.77,Y)
  })
 })
}
function data(t){
 const s=E(t,162.04,170.94),u=E(t,229.14,235.11),v=win(t,314.17,359.2,4.02)
 const x=960-524*s-97*u+111*v,y=406+9*s+178*u-162*v,h=687-106*s-196*u+182*v
 const k=ramp(t,153.26,160.92),lift=E(t,243.02,247.81)
 scope(1-E(t,345.43,348.49)+win(t,366.6,375.12,1.99),()=>{
  graph.plot(t,x,y,h,k,{lift,axes:1-.1*u})
  if(t>=181&&t<228){
   for(let i=0;i<4;i++){
    const [a,b]=centres[i],xx=x+(a/10-.5)*h,yy=y+(.5-b/10)*h
    const active=win(t,182.44+i*1.03,184.97+i*1.03,.64)
    disk(xx,yy,7.6,C,active)
    const dir=i===0||i===1?-1:1
    const z=win(t,218.99+i*.78,220.73+i*.78,.38)
    along(xx+dir*50,yy-57,xx+dir*22,yy-22,E(t,219+i*.78,219.51+i*.78),graph.cols[i],4,z,15)
   }
  }
 })
 scope(win(t,169.32,181.73,.88),()=>{
   letters('K means clustering',1304,397,65,C,t,170.38,173.75)
   slant(1304,463,542,t,173.71,174.48,C)
 })
}
function draw(t){
 if(t<352||t>364)data(t)
 if(t<316||t>364)lists(t)
}
module.exports={init,draw,lists,data,bracket}
