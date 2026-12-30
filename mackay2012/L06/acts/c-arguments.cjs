'use strict'
const {hypothesis,choices}=require('./c-cards.cjs')
const S=require('./c-kit.cjs'),{E,mix,win,scope,letters,row,dot,rule,underline,ink,wrap,face,pair,card,trio,marks,values,vote,brace,C,W,G,R,V,Y,O,T,B,c,slot}=S
// Two cards, then three ways of getting white. The lower row is never a
// second draw. It is the set of candidate orientations of these same cards.
function cards(t,upper=true){
 if(t<1806.72)scope(1-E(t,1804.95,1806.68),()=>{hypothesis(t,1,1);choices(t)})
 const first=E(t,1804.95,1809.92)

 const back=E(t,1875.43,1879.47)
 const x=mix(538,960,first)-437*back
 const y=mix(170,216,first)-15*back
 const s=mix(120,159,first)-31*back
 const gap=mix(316,521,first)-193*back


 const at=(a,b,d=.35)=>win(t,a,b,d)
 const prob=[at(1854.43,1855.23,.23)+at(1860.54,1861.66,.25),at(1855.21,1856.08,.22)+at(1861.67,1862.71,.24),
  0,0,0,at(1856.11,1857.31,.25)+at(1862.78,1863.81,.25)]
 const other=[at(1871.17,1872.41,.31),at(1870.21,1871.22,.21),0,0,at(1868.65,1870.14),0]
 const glow=at(1808.44,1812.38,.63)+at(1841.77,1844.32,.59)+at(1857.74,1859.86,.68)
 const focus=prob.map((p,i)=>Math.min(1,p+other[i]+([0,1,5].includes(i)?glow:0)))
 const exclude=win(t,1808.08,1878.99,1.09)
 if(upper)trio(t,y,s,x,gap,focus,[1,1-exclude*.62,1])
 const a1=x-gap,a2=x+gap
 if(exclude>0){
   rule(t,x-s-20,y+s*.62,x+s+20,y-s*.62,1808.88,1810.51,R,5.4,exclude)
 }
 // First student's argument deliberately remains a conjecture at this point.
 const firstAnswer=win(t,1810.62,1841.30,1.21)
 if(firstAnswer>0)scope(firstAnswer,()=>{
   const rr=win(t,1819.66,1830.71,1.08)
   const xx=win(t,1821.26,1823.06,.41),zz=win(t,1822.65,1824.78,.55)
   for(let i=0;i<2;i++){
    const X=i===0?a1:a2, begin=i===0?1811.15:1813.19
    const hot=i===0?xx:zz
    brace(X,y+s*.84,s*2.08,s*.23,i?T:C,E(t,begin,begin+.81))
    dot(i?'cB':'cW',X,y+1.61*s,s*.72,t,i?1813.81:1812.37,i?1815.17:1813.92)
    rule(t,X,y+2.65*s,X,y+2.21*s,1816.98,1817.39,i?T:C,5.2,hot,18)
   }
   const a=row(t,960,666,131,[['p',1814.83,1815.54],['cmp',1815.53,1816.24],['halfW',1816.05,1817.25]],.21)
   underline(t,a[2].x,782,126,1826.79,1828.05,V,4,win(t,1826.72,1836.81,.90))
   dot('vC',612,666,86,t,1827.32,1828.38,rr)
 })
 const positions=[[a1-s*.5,y],[a1+s*.5,y],[a2+s*.5,y]]
 const sx=mix(513,298,back)
 const Y0=mix(558,531,back)
 const w=mix(1.19,.95,back)
 if(t<1838.47)return
 for(let i=0;i<3;i++){
   const [px,py]=positions[i]
   const shown=E(t,[1844.12,1845.71,1847.77][i],[1845.52,1847.74,1849.45][i])
   if(shown<=0)continue
   const X=x+(i-1)*sx
   const point=prob[[0,1,5][i]]
   const z=win(t,1844.11,1865.08,1.20)

   const col=i===2?T:C
   rule(t,px,py+s*.78,X,Y0-w*127,1844.13+i*1.71,1845.33+i*1.71,col,3.7+1.8*point,z*.87,16)
   const turn0=[1870.98,1869.98,1868.17][i]
   const ta=E(t,turn0,turn0+1.08)
   card(mix(px,X,shown),mix(py+123,Y0,shown),w,'W',i===2?'B':'W',ta,{alpha:shown,high:point+other[[0,1,4][i]]})
 }
 const k=E(t,1872.57,1874.52)
 if(k>0){
  scope(1-E(t,1875.73,1877.05),()=>{
   brace(x-sx*.5,Y0+150,sx+221,27,G,k)
   dot('a23',x-sx*.5,Y0+264,99,t,1873.26,1874.89)
  })
 }
 scope(E(t,1878.31,1879.58),()=>{
   vote(t,1311,208,78,{late:true})
   underline(t,1311,267,216,1890.01,1890.68,O,4.1,win(t,1890.01,1891.67,.45))
 })
}
// Reveal exactly what changes between the prior and the observation.
// Colour chips stay in the order of the original cards throughout.
function bet(t){
 const q=E(t,1892.00,1896.92)

 scope(1-E(t,1891.88,1893.57),()=>cards(1891.90,false))
 const state=E(t,1899.87,1904.31)-E(t,1907.84,1912.13)+E(t,1929.35,1932.31)
 const x=960,y=189
 const s=145
 trio(t,mix(201,y,q),mix(128,s,q),mix(523,x,q),mix(328,531,q),[state,state,0,0,0,state],[1,1-state*.59,1])
 scope(q,()=>{

  const a=win(t,1912.48,1926.36,1.21)
  // Six equally possible *faces*. Before the reveal the two colours are
  // equally represented. Once a face shows, keep its partner directly below.
  let n=0
  for(let k=0;k<3;k++){
   const col=['WW','BB','BW'][k]
   for(let j=0;j<2;j++){
     const X=x+(k-1)*531+(j-.5)*s
     const chosen=col[j]==='W'

     const light=col[1-j]==='W'
     const h=win(t,1914.29+(light?0:.93),1915.38+(light?0:1.02),.42)
     const f=E(t,1894.71+n*.48,1895.78+n*.48)
     const alive=chosen?1:1-state*.88
     const value=col[1-j]
     if(f>0){
      rule(t,X,312,X,412,1894.71+n*.48,1895.44+n*.48,chosen?C:O,3.6,alive*f,15)
      face(t,value,X,511,126,1895.29+n*.48,1896.48+n*.48,alive,h)
     }
     n++
   }
  }
  letters('front',179,190,51,C,t,1929.69,1931.93)
  letters('back',179,511,51,Y,t,1912.65,1914.42)
  const v=win(t,1897.23,1902.74,.73)+win(t,1916.72,1936.91,.83)
  const prior=row(t,960,733,112,[['p',1896.11,1896.97],['eq',1896.91,1897.51],['halfW',1897.41,1898.53]],.22)
  const see=win(t,1902.16,1910.21,.91)+win(t,1930.90,1965.64,.91)
  if(see>0){
    const mark=E(t,1934.92,1937.20)
    const yy=733
    const p=prior[1]
    const p2=E(t,1903.33,1906.42)-E(t,1908.86,1912.51)
    rule(t,p.x-46,yy+66,p.x+46,yy-65,1904.12,1905.09,R,5,see*p2)
    rule(t,p.x-46,yy+66,p.x+46,yy-65,1934.68,1936.83,R,5,see)
    if(p2>0)scope(p2,()=>{
      const r=row(t,1502,733,99,[['p',1904.52,1905.17],['gt',1905.15,1905.94],['halfW',1905.91,1906.94]],.21)
    })
    if(t>1930.21)dot('qm',1278,733,93,t,1931.74,1934.19,1-mark)
    if(t>1940.51){
     const u=win(t,1940.51,1945.18,.95)
     for(const x of [429-s*.5,429+s*.5,1491+s*.5])rule(t,x,316,x,410,1940.78,1942.72,Y,5.8,u,19)
    }
  }
  underline(t,prior[2].x,824,109,1924.52,1926.34,W,4.5,win(t,1924.52,1929.93,.77)*v)
 })
}
function draw(t){
 if(t<1891.88)cards(t)
 else bet(t)
}
module.exports={draw}
