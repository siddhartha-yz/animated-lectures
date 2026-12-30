'use strict'
const S=require('./b-ink.cjs')
const {W,E,mix,win,scope,swipe,trace,line,brace,rect,disk,ink,smooth,label,say,put,write,symbols,probs,lengths,bits,baseys,letter,A,Y,G,R,L,T,O,table,result6,ellipse}=S
const end=require('./b-end.cjs')
// Lecture 04 at 1772.12, slide 29: fourteen visible circles after the 1, no further 1 is supplied.
function stream(t,x){
 const at=[1756.08,1758.54,1763.54,1765.26,1765.72,1766.07,1766.38,1766.78,1767.12,1767.56,1768.05,1768.49,1768.89,1769.31,1769.77]
 const dx=64
 bits(t,'1'+'0'.repeat(14),844,205,82,at,.44,dx/82,0)
 // Three candidate boundaries, all sharing the same received prefix.
 const a=[1760.97,1776.59,1777.26]
 for(let i=0;i<3;i++){
  const p=E(t,a[i],a[i]+.78),y=363+i*154
  if(!p)continue
  const mid=844+.5*dx*i
  const color=i===0?Y:i===1?G:L
  scope(p,()=>{
   const start=844-dx*.5,stop=start+dx*(i+1)
   bits(t,S.words[7][i],844,y-32,65,-1,0,dx/65,0)
   swipe(mid,y+4,stop-start-9,color,1,1,4)
   trace(stop+14,y-32,1166,y-32,color,1,3,16)
   put(letter(i),1239,y-32,74)
   put('q',1307,y-32,68)
   swipe(x-99,baseys[i]+44,46,color,1,1)
  })
 }
 const u=win(t,1762.59,1772.93,.68)
 if(u){
   scope(u,()=>{
    brace(844+2*dx,260,170,20,A,E(t,1763.88,1765.74))
    put('d',1458,331,67,t,1762.71,1763.49)
    put('q',1510,331,62,t,1763.49,1763.93)
   })
 }
}
function reverse(t,x1,x2,ys){
 // The copy of each codeword leaves its source row in reverse order;
 // vertically separated arcs keep middle digits and endpoints distinct.
 const s=93,dx=s*.71
 for(let i=0;i<4;i++){
  const word=S.words[7][i],start=1796.57+.32*i
  const p=E(t,start,start+2.27)
  if(!p)continue
  for(let j=0;j<word.length;j++){
   const a=869+dx*(j-1.5),b=x2+dx*(word.length-j-2.5)
   const offset=(j-(word.length-1)*.5)*44
   const phase=Math.sin(Math.PI*p),z=phase**.49
   put('d'+word[j],mix(a,b,p),ys[i]+z*offset,93-47*z,t,start,start+.49)
  }
 }
}
function proof(t,ys){
 const early=win(t,1804.55,1830.01,.91)
 if(!early)return
 scope(early,()=>{
  write(t,475,631,66,[['x',1812.13,1812.51],['ne',1812.52,1812.89],['y',1812.91,1813.3]],.25)
  const statement=(id,x,a,u,v,spacing=.122)=>{
   const arr=[id,'lp',u,'rp','eq',id,'lp',v,'rp']
   const first=arr.map((k,i)=>[k,a+i*.232,a+i*.232+.37])
   return write(t,x,766,70,first,spacing)
  }
  const lhs=statement('c7',475,1813.44,'x','y')
  // A reversed code stream also reverses the order of the input symbols.
  const z=win(t,1816.37,1826.29,1.16)
  trace(803,721,1075,721,L,z,4,19)
  write(t,1410,631,66,[['xr',1818.1,1818.91],['ne',1818.91,1819.35],['yr',1819.41,1820.21]],.23)
  const expr=statement('c6',1410,1820.77,'xr','yr')
  const q=smooth(t,1825.81,1826.86)
  if(q){
   const cx=expr[4].x
   line(cx-24,797,cx-24+48*q,797-61*q,R,5,q)
   swipe(1410,835,517,R,q)
   const p=smooth(t,1828.24,1829.10),left=lhs[4].x
   if(p)line(left-24,797,left-24+48*p,797-61*p,R,5,p)
  }
 })
}
function draw(t){
 const move=E(t,1735.83,1742.21),compress=E(t,1802.71,1808.45)-E(t,1829.46,1832.78)
 const x7=1337-502*move-360*E(t,1751.83,1755.92)
 const ys=baseys.map((v,i)=>v-compress*(52+i*22)),size=93-17*compress,top=85-19*compress
 const close=E(t,1839.59,1844.76)
 const x6=1410-935*close
 if(t<1736.14){
  scope(1-E(t,1730.67,1735.67),()=>{
   table(t,6,475,{s:93})
   lengths(t,6,781)
   result6(t,475)
  })
 }
 symbols(t,173+360*(move-E(t,1751.83,1755.92)),ys,86-8*compress)
 if(t<1840.10)scope(1-E(t,1838.55,1840.08),()=>{
  const rows=table(t,7,x7,{s:size,ys,top})
  const p=win(t,1734.24,1741.42,.71)
  if(p){
   for(let i=0;i<3;i++){
    const v=smooth(t,[1734.78,1737.97,1739.11][i],[1735.68,1738.72,1739.78][i])
    const a=rows[i][0]
    swipe(a.x,a.y+45,61,Y,v,p)
   }
  }
  scope(1-compress,()=>{
   say('Not a prefix code',x7,759,63,R,t,1741.05,1747.15)
   say('Uniquely decodable',x7,837,51,G,t,1834.82,1838.07)
  })
 })
 if(t>1755.99&&t<1794.89)scope(1-E(t,1790.93,1794.86),()=>stream(t,x7))
 if(t>1795.47&&t<1844.81){
  const complete=t>=1799.85
  scope(E(t,1799.81,1801.52),()=>table(t,6,x6,{s:size,ys,top,fn:g=>g.alpha=0}))
  if(t<1799.85)reverse(t,x7,x6,ys)
  if(complete)for(let i=0;i<4;i++){
   bits(t,S.words[6][i],x6-size*.71*1.5,ys[i],size,-2,-1,.71,0)
  }
  proof(t,ys)
  scope(win(t,1801.86,1806.62,.89),()=>say('Uniquely decodable',1410,755,57,G,t,1802.07,1803.83))
  scope(E(t,1842.26,1844.75),()=>{
    lengths(t,6,x6+306)
    result6(t,x6)
  })
 }
 if(t>1841.79)scope(E(t,1842.96,1844.76),()=>end.goals(t))
}
module.exports={draw,init:S.init}
