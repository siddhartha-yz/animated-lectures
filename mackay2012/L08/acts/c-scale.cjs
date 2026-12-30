const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
// p.31, a weighing machine for the whole population. Only the implication
// MacKay actually wrote is on screen. The remarks following it are in the track.
const {bracket}=require('./b-matrix.cjs'),{huge}=require('./c-method.cjs')
const {Path2D}=require('@napi-rs/canvas')
async function init(){
 await load({wE:['1\\,\\text{kg}',Y],wT:[math`\text{total weight}`,W],
  wQ:[math`\text{number of children}`,C],wEps:[math`\epsilon`,Y]})
}
const people=[[-216,-211,.61,.07],[186,-208,.64,-.15],[-112,-236,.65,-.05],[71,-251,.67,.16],
 [-297,-121,.74,-.39],[-155,-122,.76,.04],[0,-149,.73,-.05],[151,-137,.78,.14],[307,-135,.72,.26],
 [-227,5,.88,-.09],[220,5,.92,.19],[2,7,1,0]]
const fp=['M-76 -61 Q-119 -13 -63 21 Q-22 48 42 26 Q99 11 84 -53 Q76 -90 28 -98 Q-44 -120 -76 -61Z','M-82 -139 Q-85 -216 2 -219 Q81 -215 76 -140 C72 -61 -76 -55 -82 -139Z',
'M-83 -130 C-99 -141 -112 -120 -100 -107 Q-92 -97 -79 -103','M74 -137 Q104 -151 94 -116 Q89 -105 76 -111']
const fill='#080A11',forms=fp.map(u=>new Path2D(u))
function trace(d,col,w,k=1){
 if(k<=0)return
 const p=typeof d==='string'?new Path2D(d):k>.998?d:new Path2D(d)
 if(k>.015){c.fillStyle=fill;c.fill(p)}
 c.strokeStyle=col;c.lineWidth=w;c.stroke(k>.998?p:p.trim(0,k,false))
}
function child(t,x,y,s,r,i,f=1){
 const col=[V,C,T,O,B,G,P][i%7]
 const q=E(t,1886.34,1889.81)
 const u=E(t,1864.54+i*.11,1866.68+i*.11)
 const look=win(t,1850.1,1853.56,1.3)*.75+u*.42+win(t,1874.46,1878.31,1.1)*.54
 local(x,y,s,()=>{
  // Individual folds, asymmetric hands, inked toes and a little forelock.
  trace(forms[0],col,6,clamp(1.72*f))
  ink('M-66 -61 Q-22 -16 48 -7 M43 -83 Q-11 -51 -38 -37',col,4.1,clamp(2*f-.33))
  for(const k of [-1,1]){
   local(k*38,4,.87,()=>{
    trace('M-20 10 C-30 -32 -2 -47 14 -20 Q36 14 8 24 Q-17 31 -20 10Z',W,5.5,clamp(2.1*f-.5))
    if(f>.79)for(let a=0;a<3;a++)disk(-12+a*8,-13+(a-1)*1.2,2.4,col)
   },k*.15)
  }
  local(0,-137,1,()=>{
   c.translate(0,137)
   const k=clamp(1.45*f-.28)
   trace(forms[2],col,5,k);trace(forms[3],col,5,k);trace(forms[1],W,6,k)
   const z=clamp(4*f-3)
   if(i%3===0)ink('M-29 -207 Q-22 -263 1 -239 Q14 -222 -4 -222 Q-8 -227 4 -231 M2 -214 Q26 -251 44 -229',col,6,z)
   if(i%3===1)ink('M-20 -210 L-28 -238 M-2 -218 Q-10 -231 3 -246 M12 -214 Q16 -238 26 -239',col,6,z)
   if(i%3===2)ink('M-24 -214 Q-82 -222 -61 -250 Q-42 -267 -37 -240 Q-32 -225 -55 -232',col,6,z)
   if(z<=.005)return
   scope(z,()=>{
    const blink=1-.956*(win(t,1825.79+i*.014,1826.07+i*.014,.119)+win(t,1836.27,1836.53,.117)+win(t,1844.44,1844.74,.117)+win(t,1858.02+(i*7%11)*.53,1858.34+(i*7%11)*.53,.14)+win(t,1870.41+i*.619,1870.74+i*.619,.147)+win(t,1881.2+i*.31,1881.55+i*.31,.15))
    for(const j of [-1,1]){
     local(j*31-4,-149,1,()=>{
      c.scale(.86,blink)
      disk(0,0,22.7,W)
      disk(1+9*look,-1+Math.sin(i)*3,14,'#03070B')
      disk(-4+9*look,-7,4.7,W)
     })
    }
    ink(i%2?'M-11 -109 q8 3 16 -1':'M-9 -109 q5 -5 15 0',col,3.8,1)
   })
  },.07*Math.sin(i*7.2)-.066*look)
 },r)
}
function scale(t,x,y,s,load,dc=0){
 local(x,y,s,()=>{
  const v=E(t,1834.22,1839.42)
  const k=load,down=36*k
  ink('M-296 284 L-174 45 Q-160 33 -132 33 L132 33 Q160 33 174 45 L296 284 Q0 297 -296 284',C,6,v)
  const base=down-39
  rule(t,-34,32,-34,base,1838.28,1838.88,W,6)
  rule(t,34,32,34,base,1838.28,1838.88,W,6)
  local(0,base,1,()=>{
   ink('M-438 -90 C-405 -31 -331 0 -268 0 H265 Q397 0 438 -90',T,8,smooth(t,1838.81,1840.94))
  })
  const dial=E(t,1840.17,1841.68)
  if(dial>0)local(0,171,1,()=>{
   c.scale(1.52,1)
   ring(0,0,93,W,3.8,1,dial)
   for(let j=0;j<=22;j++){
    const p=-2.09+j*4.18/22
    const len=j%2?73:66
    rule(t,len*Math.sin(p),-len*Math.cos(p),82*Math.sin(p),-82*Math.cos(p),1840.97+j*.043,1841.31+j*.043,j===11?Y:W,2.7)
   }
   const theta=-2+2.93*k
   rule(t,0,12,63*Math.sin(theta),12-63*Math.cos(theta),1841.6,1842.83,Y,4.2,1,13)
   disk(0,12,7.5,Y,E(t,1842,1842.61))
  })
 },0)
}
// Three staggered rows meet the pan. Deflection is determined by the seated
// ensemble. This is a sketch without numbers, as on MacKay's projected page.
function scaleScene(t){
 const gather=E(t,1853.63,1857.98),loss=1-E(t,1888.6,1899.2)
 const panY=541
 const x=559
 const gs=people.map((_,i)=>i===11?gather:E(t,1853.92+i*.265,1856.04+i*.265))
 const load=gs.reduce((x,u)=>x+u,0)/people.length+.065*E(t,1842.4,1843.28)*(1-gather)
 const uniform=E(t,1859.12,1861.68)
 const pos=people.map(([dx,dy,s,r],i)=>{
   const m=gs[i]
   if(i===11)return [mix(x+9,x+dx,m),mix(671,panY-39+36*load+dy-33,m)-38*Math.sin(m*Math.PI),mix(1.92,s,m),-.08*(1-m)]
   return [x+dx*(1+.24*(1-m)),panY-39+36*load+dy-31-108*(1-m),s*(.79+.21*m),r-.09*(1-m)]
 })
 const dissolve=i=>E(t,1889.62+.27*i,1891.34+.31*i)
 const bridge=E(t,1893.01,1899.94)
 scope(loss,()=>scale(t,x,panY,1,load))
 for(let i=0;i<people.length;i++){
   const [X,Y0,s,r]=pos[i]
   const first=i===11?E(t,1818.24,1822.19):gs[i]
   const settled=E(t,1828.7,1835.3)
   const size=i===11?mix(1.89,mix(1.33,1,gather),settled):s
   const h=i===11?mix(671,mix(460,Y0,gather),settled):Y0
   const q=dissolve(i)
   scope((1-q)*first,()=>child(t,X,h,size,r,i,i===11?smooth(t,1818.24,1822.19):1))
   const a=1892.35+.375*i
   const dx=i%4,dy=Math.floor(i/4)
   const xp=251+205*dx,yp=159+191*dy
   if(t>a)scope(q,()=>{
    const v=.99+.09*win(t,1897.57+i*.183,1898.97+i*.183,.56)
    local(xp,yp,v,()=>{
     bracket(t,-85,-65,65,1,a,a+.66,G,3.8,16)
     bracket(t,85,-65,65,-1,a+.25,a+1,G,3.8,16)
     dot('Hmat',0,0,65,t,a+.54,a+1.16)
    })
   })
 }
 const left={align:'left'}
 scope(1-E(t,1851.94,1854.33),()=>{
  letters('one child',1378,231,82,C,t,1828.93,1832.8)
  letters('weight',1272,426,70,W,t,1839.11,1841.08)
  row(t,1521,422,68,[['sylt',1841.42,1842.21],['wE',1842.21,1843.46]])
  underline(t,1378,293,312,1847.68,1850.67,Y,4)
 })
 const avg=E(t,1861.9,1866.86)
 const second=E(t,1872.46,1875.61)
 const go=E(t,1888.25,1894.94)
 scope(1-go,()=>{
  const x0=1425
  letters('all the children',x0,172-40*avg,69,C,t,1854.32,1857.62,1-E(t,1862.3,1865.03))
  const r=E(t,1865.47,1869.63)
  scope(1-r,()=>{
    dot('wT',x0,326-68*avg,68,t,1861.71,1863.63)
    rule(t,x0-339,338,x0+339,338,1863.84,1864.81,W,4)
    dot('wQ',x0,411,62,t,1864.36,1866.27)
  })
  const cv=E(t,1872.4,1875.8)
  letters('average weight',x0,570-361*cv,72,G,t,1864.72,1867.31)
  const y1=683-355*cv
  dot('sylt',x0-94,y1,74,t,1867.99,1868.69)
  dot('wE',x0+47,y1,72,t,1868.71,1869.72,1-E(t,1873.47,1875.26))
  dot('sye',x0+16,y1,95,t,1874.97,1876.57)
  rule(t,x0,416,x0,498,1872.88,1874.4,W,4,1,19)
  letters('at least one',x0,589,74,Y,t,1874.12,1876.5)
  letters('weight',x0-65,708,68,W,t,1875.48,1876.45)
  row(t,x0+132,707,73,[['sylt',1876.04,1876.36],['sye',1876.37,1876.88]])
  underline(t,x0,652,370,1883.7,1886.11,Y,3.7)
 })
}
module.exports={init,scaleScene}
