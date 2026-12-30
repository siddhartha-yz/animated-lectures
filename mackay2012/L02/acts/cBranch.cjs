// The branch selected on the first weighing: left high, right low.
// Lecture board around 1716–1913 seconds. All student proposals are alternatives.
'use strict'
const {c,W,Y,C,G,V,R,mix,E,win,scope,ink,hand,label,along,line,box}=require('./cInk.cjs')
const {tilt,x0,s0,order,proposals,positions,rest}=require('./cBalance.cjs')
const {scale,ball}=require('./b-scale.cjs')
function source(t){
 const k=E(t,1788.32,1793.04),x=mix(960,518,k),y=mix(467,445,k),s=mix(.965,.56,k),r=42.26*s
 const q=scale(x,y,s,tilt)
 const slots=[
  [q[0][0],q[0][1]-46.66*s,'L',1717.47,1720.28,'possibly light',V],
  [q[1][0],q[1][1]-46.66*s,'H',1720.47,1722.82,'possibly heavy',R],
  [x,y+368*s,'G',1730.88,1733.81,'good',G]
 ]
 for(let j=0;j<3;j++){
  const [u,v,m,a,b,str,col]=slots[j],span=(b-a)/4
  for(let i=0;i<4;i++){
   let dx=(i-1.5)*(j===2?92.55*s:r*2.18)
   ball(u+dx,v,r,m,E(t,a+i*span,a+(i+.96)*span))
  }
  let nx=j<2?u:u+mix(286,196,k),ny=j<2?v-r-mix(58,56,k):v
  label(str,nx,ny,mix(55,40,k),col,E(t,a+.17,b))
  let active=[
   [[1827.61,1830.48],[1834.52,1836.08],[1844.01,1847.4],[1881.39,1884.34],[1893.3,1895.17]],
   [[1870.42,1873.54],[1879.52,1881.56],[1887.68,1892.37]],
   [[1818.19,1826.77],[1836.14,1837.83],[1842.51,1844.4]]
  ][j]
  let act=Math.max(...active.map(([l,h])=>win(t,l,h,.39)))
  if(j<2)along(u-r*4.2,v-r-17,u+r*4.2,v-r-17,act,col,4.5,act)
  else along(u-r*4.2,v+r+14,u+r*4.2,v+r+14,act,col,4.5,act)
 }
 line(x-203.1*s,y+421*s,x+203.1*s,y+421*s,'#8BBCED',4)
 // Trace the lecturer's two successive gestures (left rises, right drops).
 along(152,386,152,210,E(t,1741.66,1743.21),C,7,win(t,1741.58,1749.89),29)
 along(1768,230,1768,406,E(t,1744.24,1745.62),C,7,win(t,1744.2,1749.89),29)
}
function second(t){
 // Written from 1793 to 1798 while the class discusses in pairs.
 const m=1.19,x=1431,y=361
 hand('se',x-106*m,y,m,t,1792.79,1793.28,Y)
 c.save();c.translate(x-54*m,y-45*m);c.scale(m,m)
 ink('M35 39 C24 19 2 42 3 60 C4 82 29 78 44 62',Y,5.6,E(t,1793.28,1793.63))
 c.restore()
 hand('ond',x+75*m,y,m,t,1793.63,1794.75,Y)
 hand('weighing',x,y+124,m,t,1795.22,1798.66,Y)
}
const slots=[
 [[1821.02,1822.99],[1828.46,1829.94],[1831.05,1833.93]],
 [[1843.11,1844.72],[1846.03,1847.08],[1847.29,1850.11]],
 [[1871.25,1882.45],[1889.65,1894.64],[1894.73,1896.46]]
]
function candidate(j,t){
 const step=E(t,1837.58,1841.62),all=E(t,1866.81,1870.98),u=E(t,1895.72,1899.07)
 let x=mix(1440,x0+423,u),y=mix(j===0?mix(440,276,step):j===1?566:714,order[j],all)
 let q=positions(x,y,s0,...proposals[j])
 const [l,h,b]=slots[j]
 let whole=E(t,...b)
 // Bars grow down from the pan rims with the chalk. He draws the lower
 // left tray several seconds before placing the lower right set.
 if(whole>0||j===2&&t>1882.45){
  const y0=q.l[0].y+q.r-12
  c.save();c.beginPath()
  if(whole)c.rect(x-376,y0,752,248*whole)
  if(j===2)c.rect(x-376,y0,237,34*E(t,1882.45,1883.35))
  c.clip();scale(x,y,s0)
  c.restore()
 }
 function place(v,a,b){
  const p=E(t,a,b)
  scope(E(t,a-.24,a+.12),()=>ball(v.x,v.y-9*(1-p),v.r,v.m,p))
 }
 for(let [n,list] of [q.l,q.h].entries()){
  const [a,b]=[l,h][n],dt=(b-a)/list.length
  list.forEach((v,i)=>{
   if(j<2)return place(v,a+i*dt,a+(i+.94)*dt)
   const times=n===0?[[1871.32,1872.51],[1880.36,1881.31],[1881.62,1882.43]]:[[1889.74,1890.66],[1890.73,1891.61],[1893.73,1894.66]]
   place(v,...times[i])
  })
 }
 const t0=[1909.2,1899.26,1904.28][j],dt=[.4,.53,.73][j]
 rest(q,E(t,t0-.32,t0+.4))
 q.off.forEach((v,i)=>place(v,t0+i*dt,t0+(i+.99)*dt))
}
function draw(t){
 scope(1-E(t,1894.88,1896.33),()=>{
  source(t)
  scope(1-E(t,1818.39,1820.6),()=>second(t))
  along(963,440,mix(1138,1052,E(t,1817.34,1820.54)),440,E(t,1798.87,1800.41),Y,5,1,20)
 })
 for(let j=0;j<3;j++)candidate(j,t)
}
module.exports={draw}
