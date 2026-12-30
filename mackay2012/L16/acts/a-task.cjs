// pp.2,17. One continuously visible set of *three* fixed points.
// The right-hand matrix is a tally of the 300 adjustable parameters, not
// the weight matrix. No values or learnt parameters have been assigned yet.
const {c,Y,W,C,T,G,B,V,R,K,scope,load,letters,mark,at,hand,slant,ink,win,E,mix,clamp,ramp,rgb,box,
       line,along,fly,stroke,disk,local,curve}=require('./ink.cjs')
const {data,mem,col,pixels,diff,silver,pt,dot,block}=require('./pixels.cjs')
const {clause}=require('./script.cjs')
async function init(){
 await load({n25:['25',Y],n300:['300',V],n4:['4',V],nHalf:[String.raw`\frac12`,R]})
}
const left={align:'left'},noisy=[data.d,data.j,data.c]
const bad=mem.slice(0,3).map((v,i)=>diff(v,noisy[i]))
function state(t){
 const v=E(t,79.7,85.5),h=E(t,95.03,99.47),flat=win(t,98.18,109.33,2.8),
   u=E(t,104.95,108.66)
 const x0=1230,y0=512-54*v
 const d=bad[0]
 const order=i=>E(t,68.26+i*.093,68.98+i*.093)
 for(let i=0;i<25;i++){
  const j=d.indexOf(i)
  const [a,b]=pt(i,x0,y0,66-13*h)
  const x=mix(a,x0+(i-12)*36.55,flat),y=mix(b,y0,E(flat,.963,1)),s=66-13*h-17*flat
  const flag=(j<0?1:E(t,72.1+.25*j,72.67+.25*j))
  const turn=j>=0?win(t,76.75+j*.31,86.7+j*.22,.46):0
  const fill=(turn>.5?noisy[0]:data.D)[i]==='1'
  const p=order(i)*flag*(1-u)
  const cur=ramp(t,100.14+i*.115,100.21+i*.115)*(1-E(t,103.06,104.1))
  if(p<=.001)continue
  const on=rgb(turn>.5?R:C,Y,cur),off=rgb(turn>.5?R:silver,Y,cur)
  const w=s*Math.abs(Math.cos(turn*Math.PI))
  if(w<.08)continue
  if(fill)block(x,y,w,on,p)
  else dot(x,y,w,off,p)
 }
 const alpha=1-E(t,105.1,107.63)
 letters('dynamical system',x0,227,66,T,t,84.92,87.61,alpha)
 clause(t,x0,696,50,[['@n25',95.63,97.58],['variables',97.23,98.81,W]],1-E(t,111.77,116.55))
}
function fixed(t){
 const at=E(t,133.79,136.41),g=E(t,117.09,120.54)
 const alpha=1-E(t,139.21,141.71)
 const x=1246,y=432-278*g
 const u=E(t,127.58,132.48)
 letters('fixed points',x+128*at,y,63,W,t,107.53,110.3,alpha)
 letters('attracting',x-172,y,61,R,t,134.13,136.52,alpha)
 slant(x,y+56,295,t,115.39,117.37,Y,1-E(t,117.95,120.16),3.5)
 for(let i=0;i<3;i++){
  const xp=473,yp=177+256*i
  const jt=110.29+i*.51
  const q=E(t,jt,jt+1.35)
  const v=win(t,130.26+i*.42,133.98+i*.42,.79)
  const geom=[[xp+126,yp-64],[xp+283,yp-107],[xp+268,yp+130],[xp+126,yp+66]]
  fly(geom,q,rgb(col[i],W,v),5+2*v,20,1-E(t,138.25,139.84))
  if(t>=136.77&&t<142.52){
    for(let k=-1;k<=1;k+=2){
      const kt=136.86+.29*(i+(k+1)*.5)
      const d=E(t,kt,kt+1.72)
      along(xp-307,yp+112*k,xp-130,yp+22*k,d,col[i],5,1-E(t,140.72,142.52),21)
    }
  }
 }
}
const scatter=Array.from({length:300},(_,i)=>i)
let seed=122041
for(let i=299;i>0;i--){
 seed=(seed*48271)%2147483647
 const j=(seed%(i+1));[scatter[i],scatter[j]]=[scatter[j],scatter[i]]
}
// A count, as seen edge-on: change the same entries in place. Never
// allocate a fourth grid when a memory is added incrementally.
function parameters(t){
 const end=1-E(t,241.1,246.7)
 if(end<.001||t<119.2)return
 const u=E(t,138.08,143.21),x=1244+249*u
 const y=427+11*u
 const pitch=24.4+1.5*u
 scope(end,()=>{
  for(let i=0;i<300;i++){
   const r=Math.floor(i/20),j=i%20,k=scatter[i]
   const x0=x+(j-9.5)*pitch,y0=y+(r-7)*pitch
   const h=E(t,119.49+r*.226+j*.031,119.94+r*.226+j*.031)
   const by=E(t,125.31+k*.0103,126.18+k*.0103)
   const newMem=k<47?E(t,185.17+k*.038,185.57+k*.038):0
   const mode=k<71?win(t,190.13+k*.008,196.98+k*.008,.58):0
   const hue=rgb(rgb(B,V,by),G,Math.max(newMem,mode))
   const del=k>=150?0:E(t,222.12+k*.015,222.58+k*.015)
   const d=(.64-.11*mode)*pitch
   if(h>.001&&del<1){
    const s=d*h*(1-del)
    box(x0-s/2,y0-s/2,s,s,rgb(hue,R,ramp(del,0,.24)))
   }
  }
  const w=win(t,128.22,140.63,1.34)
  clause(t,x,693+22*u,56,[['@n300',126.43,127.6],['parameters',120.79,122.92,W]],1)
  clause(t,x,780,44,[['@n4',128.23,129.04],['-bit precision',128.71,130.78,W,0]],w)
  letters('Dixons',x,122,67,C,t,179.56,181.88,win(t,179.3,184.23,.67))
  ink('M '+(x-110)+' 148 L '+(x+106)+' 99',R,5.36,E(t,181.67,182.26),1-E(t,182.87,184.23))
  letters('added incrementally',x,131,55,G,t,185.15,188.36,1-E(t,207.22,210.13))
  slant(x+79,173,308,t,205.64,207.82,G,1-E(t,207.79,209.52),4)
  letters('robust to corruption',x,131,55,V,t,209.27,212.72)
  slant(x+97,179,243,t,213.62,215.11,R,1-E(t,216.15,218.49),4.33)
  clause(t,x,812,51,[['@nHalf',223.48,224.55],['deleted',224.51,226.07,R]])
 })
}
function targets(t){
 // Keep D,J,C in their original address order. MacKay points to D,C,J
 // during the example, so the three links are inked in that order.
 const a=E(t,140.59,145.24),v=E(t,244.36,250.93),end=E(t,257.68,261.78)
 for(let i=0;i<3;i++){
  const x=471+477*a+12*v,y=177+256*i
  const s=mix(40,36+4*v,a)
  const beg=59.28+1.78*i
  pixels(mem[i],x,y,mix(s,23.1,end),col[i],{p:ramp(t,beg,beg+2.57)})
 }
}
function recall(t){
 if(t<142.4||t>245.2)return
 const x=345,off=1-E(t,240,245.2)
 for(let i=0;i<3;i++){
  const y=177+256*i,source=noisy[i],dest=mem[i],f=bad[i]
  const a=[152.76,161.72,159.3][i]
  const show=ramp(t,a,a+[1.58,1.17,.81][i])
  const sample=i===0?win(t,142.42,149.13,.91):0
  const arrowBeg=[155.16,163.07,160.22][i],arrowEnd=[158.64,164.95,161.62][i]
  const prog=E(t,arrowBeg,arrowEnd)
   const opts={p:show,alpha:off,target:dest,flipCol:R,flipOff:R}
  if(sample>.001){
    pixels(source,x,y,36,col[i],{p:1,alpha:sample,target:dest,flipCol:R,flipOff:R})
    along(x+143,y,817,y,E(t,144.56,146.47),W,4.35,sample,20)
  }
  if(show<=0)continue
  pixels(source,x,y,36,col[i],opts)
  const repeat=E(t,229.86+.36*i,232.26+.36*i)
  const q=repeat>0&&repeat<1?repeat:prog
  const q1=win(q,.14,.86,.12)
  const x0=mix(516,778,E(q,.11,.89))
  if(q1>.001){
    const turn=j=>E(q,.19+f.indexOf(j)*.09,.48+f.indexOf(j)*.09)
    pixels(source,x0,y,25+5*q1,col[i],{...opts,p:1,blend:turn,alpha:q1})
  }
  const angle=1-win(q,.01,.99,.134)
  along(x+140,y,806,y,prog,col[i],5.07,off*angle,20)
  if(i===0){
    for(const [j,k] of f.entries()){
      const [a,b]=pt(k,x,y,36)
      const p=win(t,153.65+j*.27,156.12,.28)
      if(p>.001)ink('M '+(a-17)+' '+(b-20)+' h34 v40 h-34 Z',Y,2.9,p,p)
    }
  }
 }
}
function draw(t){
 if(t<111.02)state(t)
 if(t>=107.19&&t<146.83)fixed(t)
 parameters(t)
 targets(t)
 recall(t)
}
module.exports={init,draw,targets}
