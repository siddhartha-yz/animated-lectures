// pp.44–45, plus the disk analogy spoken at 2126–2144.
// The arcs on a platter indicate a fraction, not an error pattern on
// a particular sequence. No encoding scheme is implied by the arrows.
const {W,c,K,Y,C,V,G,T,R,E,M,mix,win,pulse,ramp,mark,at,load,geom,row,layout,paint,move,along,box,
       scope,slant,ink,hand,letters,underline,fly,arc,local,line,disk,ring,tau,curve}=require('./ink.cjs')
const P=require('./c-proof.cjs'),F=require('./c-graph.cjs')
async function init(){
 await load({
   cr10:[M`10\%`,R],cf0:['f=0.1',Y],cr47:['0.47',G],cr0:'0'
 })
}
function retaining(t){
 const shift=E(t,2045.37,2051.08)
 scope(1-E(t,2044.67,2047.79),()=>{P.distribution(t);P.expression(t)})
 scope(1-E(t,2126.28,2129.91),()=>{
   const x=114*shift,y=37*shift,s=1-.131*shift
   local(x,y,s,()=>{
    P.binary(t)
    if(t>2112.17){
     const ax=170,ay=618,q=.1,b=F.entropy(q),xx=ax+434*q,yy=ay-b*360
     along(xx,ay,xx,yy,E(t,2115.42,2117.32),Y,3.8)
     along(ax-10,yy,xx,yy,E(t,2117.51,2118.52),G,3.6)
     disk(xx,yy,8.4*E(t,2117.04,2117.91),Y)
     mark('cr47',ax-68,yy,48,t,2118.68,2120.77)
     mark('bf',xx,ay+70,50,t,2115.83,2117.42)
    }
   })
   P.capacity(t,mix(1244,431,shift),mix(732,731,shift),65)
 })
}
function theorem(t){
 const x=1315
 const top=row(t,x,134,72,[['cC',2046.89,2047.78],['nq',2047.79,2048.36],['cMax',2048.37,2049.49],['ni',2049.44,2051.27]],.19)
 mark('cIn',top[2].x,199,47,t,2049.17,2050.42)
 mark('cOpt',1010,296,51,t,2050.44,2051.97)
 letters('optimal input distribution',1345,296,48,V,t,2051.33,2054.54)
 // The rate axis and the same C transition from the general result to
 // the statement used on the projector. Only the lecture's own words.
 const l=931,r=1685,y=765
 along(l,y,r+100,y,E(t,2055.14,2058.76),W,3.3,1,18)
 mark('cr0',l,y+51,44,t,2057.63,2058.74)
 along(r,y-14,r,y+14,E(t,2058.19,2059.05),C,4.5)
 mark('cC',r,y+56,54,t,2058.61,2059.66)
 letters('reliably communicate',x,541,59,W,t,2057.34,2058.98,1-E(t,2063.24,2066.21))
 const advance=Math.max(E(t,2056.11,2059.69)*(1-E(t,2063.54,2066.46)),E(t,2077.34,2082.92))
 along(l,y,r,y,advance,C,11)
 const credit=1-E(t,2074.02,2075.76)
 letters('Shannon’s',x,411,55,C,t,2068.93,2070.13,credit)
 letters('noisy-channel coding theorem',x,485,51,T,t,2069.98,2072.22,credit)
 const rise=E(t,2075.07,2077.75),ya=610-178*rise
 letters('Reliable',x-215,ya,56,W,t,2072.24,2073.22)
 letters('(virtually error-free)',x+123,ya,51,Y,t,2073.21,2075.05)
 letters('communication',x,ya+84,60,W,t,2074.63,2076.01)
 letters('is possible at rates up to',x-38,ya+171,55,W,t,2076.56,2079.36)
 mark('cC',x+289,ya+171,59,t,2080.89,2082.89)
}
function number(t){
 const shift=E(t,2126.58,2131.82)
 const x=mix(1317,1392,shift),y=mix(410,95,shift),z=mix(88,76,shift)
 const v=row(t,x,y,z,[['cC',2117.37,2118.39],['capprox',2122.27,2123.01,1,.35],['c53',2123.05,2125.09]],.25)
 mark('cBscsub',v[0].x,y+z*.87,z*.49,t,2118.55,2119.99)
 mark('cf0',v[0].x,y+z*1.49,z*.46,t,2120.02,2121.78)
}
function platter(t,x,y,r,start,bad,phase=0){
 const u=E(t,start,start+1.31)
 if(u<.001)return
 const arc0=-Math.PI*.81+phase
 const col=bad?C:G
 scope(u,()=>{
  for(let i=0;i<6;i++){
   const h=E(t,start+.07*i,start+1.38+.105*i),rr=r*(1-.107*i)
   ring(x,y,rr,col,i===0?5.2:i===5?3.8:2.3,i===0?1:.81,h,arc0)
  }
  const hub=E(t,start+.38,start+1.25)
  ring(x,y,r*.246,col,4.3,1,hub,arc0)
  ring(x,y,r*.105,W,3.4,1,hub,arc0)
  // A tenth of the circumference, with a clear physical gap on both ends.
  if(bad){
    const p=E(t,start+1.12,start+2.28)
    ring(x,y,r+12,R,9.3,1,p*.1,arc0)
    const mid=arc0+Math.PI*.1
    const t1=x+(r+25)*Math.cos(mid),t2=y+(r+25)*Math.sin(mid)
    const xx=x-r-99
    along(t1,t2,xx+53,t2,E(t,start+1.5,start+2.52),R,3.2)
    mark('cr10',xx-14,t2,50,t,start+1.91,start+2.87)
  }
  // A paired line is the arm. Its tip seeks a track without changing
  // the fraction depicted at the outer rim.
  const q=E(t,start+.62,start+1.98)
  const px=x+1.14*r,py=y+.68*r
  const a=3.87+.13*E(t,start+1.91,start+3.44)
  const ex=px+.94*r*Math.cos(a),ey=py+.94*r*Math.sin(a)
  disk(px,py,r*.132*q,K)
  const h=.081*r,dx=Math.sin(a)*h,dy=-Math.cos(a)*h
  along(px,py,ex,ey,q,K,h*2.36)
  ring(px,py,r*.125,W,3.1,1,q)
  for(let sign of [-1,1]){
   const x1=px+Math.cos(a)*r*.11+sign*dx,y1=py+Math.sin(a)*r*.11+sign*dy
   along(x1,y1,ex+sign*dx*.28,ey+sign*dy*.28,q,W,3.1)
  }
  along(ex+dx*.53,ey+dy*.53,ex-dx*.53,ey-dy*.53,E(t,start+1.7,start+2.27),Y,5)
 })
}
function disks(t){
 const u=E(t,2132.93,2134.95)
 platter(t,445,mix(451,240,u),mix(218,161,u),2129.92,true)
 platter(t,445,661,161,2133.72,true,-.24)
 const l=E(t,2135.06,2137.83)
 const p=[[677,242],[811,247],[800,458],[947,458]]
 const q=[[677,661],[807,661],[813,458],[947,458]]
 if(l>.001){
  curve(p,V,4,1,l)
  curve(q,V,4,1,l)
 }
 along(947,458,1096,458,E(t,2137.78,2138.84),V,4,1,18)
 platter(t,1386,494,227,2138.81,false)
}
function draw(t){
 if(t<2130)retaining(t)
 P.wipe(t,2097.26,2110.74,773,1,1114,888,()=>theorem(t))
 if(t>=2117.17)number(t)
 if(t>2129.72)disks(t)
}
module.exports={init,draw,number,disks,platter}
