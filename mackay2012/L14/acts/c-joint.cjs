const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
const P2=require('./c-pair.cjs')
async function init(){}
const delta=134, cells=[[1,1],[-1,-1],[-1,1],[1,-1]]
function table(t){
 const k=E(t,1997.77,2004.76),w=E(t,2054.96,2059.47)
 const x=960+48*k-485*w,y=472-26*k
 const X=i=>x+delta*i,gy=j=>y-delta*j
 const p=0.5+.246*E(t,2034.58,2037.65)-.22*E(t,2076.31,2078.59)+.095*E(t,2078.59,2081.84)
 const q=0.5+.246*E(t,2038.56,2040.51)-.107*E(t,2076.88,2079.73)-.28*E(t,2079.83,2082.81)
 const ch=E(t,2016.85,2021.26)
 const left=X(-1)-176,base=gy(-1)+165
 for(const sign of [-1,1]){
  const u=X(sign),v=gy(sign)
  const a=1954.43+(sign+1)*.74,b=1958.47+(sign+1)*.61
  rule(t,u,gy(-1)+47,u,gy(1)-43,a,a+1.21,W,3.2,.83)
  dot(sign>0?'cuPlus':'cuMinus',u,base+85,51,t,a+.69,a+1.57)
  rule(t,X(-1)-43,v,X(1)+44,v,b,b+1.24,W,3.16,.83)
  dot(sign>0?'cuPlus':'cuMinus',left-114,v,51,t,b+.48,b+1.67)
 }
 dot('cpFirst',x,base+85,66,t,1956.22,1958.15)
 dot('cpSecond',left-114,y,66,t,1959.38,1961.51)
 for(let i=0;i<4;i++){
  const [x1,x2]=cells[i],xx=X(x1),yy=gy(x2)
  const a=[1973.41,1978.03,1979.94,1981.19][i],b=i?1.27:2.61,pr=E(t,a,a+b)
  const r=i<2?39:18.3
  if(pr>.001)disk(xx,yy,r*Math.sqrt(pr),R)
  if(i<2)ring(xx,yy,r+16,Y,4,win(t,1966.62,1971.65,1.25),E(t,1966.92+i,1968.38+i))
  if(i===0||i===3){
   const m=i===0?1994.48:1995.78
   ring(xx,yy,r+17,Y,4.29,1-E(t,m+1.09,m+1.88),E(t,m,m+.74))
  }
  // The areas of the green circles are proportional to Q1(x1)*Q2(x2).
  const a0=[2043.46,2046.76,2048.94,2050.95][i],r0=130*Math.sqrt((x1>0?p:1-p)*(x2>0?q:1-q))
  ring(xx,yy,r0,G,5.3,1,E(t,a0,a0+(i===0?2.63:1.48)))
 }
 rule(t,X(-1)-80,base,X(1)+88,base,2005.47,2007.52,G,2.73)
 rule(t,left,gy(-1)+45,left,gy(1)-47,2012.65,2014.58,G,2.76)
 for(let i of [-1,1]){
  const xx=X(i),yy=gy(i),a=i<0?2008.66:2010.56,b=i<0?2014.11:2015.39
  const h=base-101*(i>0?p:1-p),l=left+108*(i>0?q:1-q)
  rule(t,xx,base,xx,h,a,a+1.42,G,6)
  disk(xx,h,7.5,G,E(t,a+1.01,a+1.32))
  rule(t,left,yy,l,yy,b,b+1.22,G,6)
  disk(l,yy,7.5,G,E(t,b+.82,b+1.16))
 }
 dot('cpQx1',X(1)+210,base,61,t,2022.64,2026.78)
 dot('cpQx2',left-21,gy(1)-94,61,t,2027.32,2032.18)
 for(const [a,b,xx,yy,W,H] of [[2018.56,2021.32,x,base-25,378,88],[2020.98,2022.87,left+29,y,92,364]]){
  wrap(t,xx,yy,W,H,a,a+1.22,G,1-E(t,b-.54,b+.22),3.24)
 }
 const mark1=win(t,2062.89,2069.76,1.34),mark2=win(t,2069.45,2076.43,1.32)
 ring(X(1),base-101*p,21,Y,4.5,mark1,E(t,2062.89,2064.8))
 ring(left+108*q,gy(1),21,Y,4.5,mark2,E(t,2069.72,2071.26))
 return [p,q]
}
function plane(t,p,q){
 const z=(u,v)=>[1109+417*u+230*v,528+141*u-269*v]
 const o=z(0,0),u=z(1,0),v=z(0,1)
 rule(t,...o,...z(1.11,0),2056.29,2059.11,C,4.3,1,18)
 rule(t,...o,...z(0,1.12),2059.56,2061.6,V,4.3,1,18)
 dot('cpLittle1',u[0]+44,u[1]+80,73,t,2058.58,2060.18)
 dot('cpLittle2',v[0]-59,v[1]-28,73,t,2060.72,2062.14)
 let lo=E(t,2063.63,2066.73),hi=E(t,2070.41,2073.48)
 rule(t,...o,...z(p,0),2063.09,2066.74,G,6.37)
 rule(t,...o,...z(0,q),2070.11,2073.8,G,6.37)
 disk(...z(p,0),9,Y,lo)
 disk(...z(0,q),9,Y,hi)
 rule(t,...z(0,q),...z(p,q),2073.33,2076.35,C,3.1)
 rule(t,...z(p,0),...z(p,q),2073.31,2076.35,V,3.1)
 disk(...z(p,q),12.1,G,E(t,2075.43,2076.42))
}
function draw(t){
 P2.formula(t)
 const [p,q]=table(t)
 if(t>2055.66)plane(t,p,q)
}
module.exports={init,draw}
