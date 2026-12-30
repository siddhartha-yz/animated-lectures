'use strict'
// pp.69,75. A pancake gives one posterior mass, not one data point.
// The 256 squares use the normalised mass of each true 32×32 field.
const {c,E,win,mix,scope,math,load,at,row,rule,line,disk,stroke,letters,label,ink,rgb,curve,tip,underline,C,G,Y,R,W,L,T,B,O}=require('./chalk.cjs')
const J=require('./e-mesh.cjs'),D=require('./e-decay.cjs'),H=require('./f-contours.cjs')
const S=require('./e-sheets.cjs'),M=require('./window.cjs')
const {third}=D,{K}=require('./e-colours.cjs')
const green='#69F683'
async function init(){
 await load({
   'fl.post':[math`P(k_1,\ldots,k_N\mid\{x\})`,G],
   'fl.prop':math`\propto`,'fl.sum':[math`\sum_{\lambda_1,\lambda_2}`,Y],
   'fl.lhs':[math`P(\mathbf{k}\mid\{x\})`,G],'fl.114':['114',K],'fl.141':['141',K],'fl.255':['255',G],'fl.2':[math`2^8=256`,K]
 })
}
function square(x,y,r,col,width=3.3,alpha=1){
 if(r<.03||alpha<.001)return
 c.beginPath();c.rect(x-r,y-r,2*r,2*r)
 stroke(col,width,alpha)
}
function coord(t,last){
 const a=last?4276.29:3913.2
 const x=last?273:773,w=last?1361:941
 const y=704,h=525
 const top=last?.014:.25,low=last?.002:0
 const X=k=>x+w*k/255,Y=v=>y-h*(v-low)/(top-low)
 return {a,x,w,y,h,top,low,X,Y}
}
function axes(t,p,last){
 const {a,x,w,h,y,X,Y}=p
 const span=last?.76:1.5
 M.axes(t,[x,y,w+56,h+41],a+.15,a+span)
 const u=E(t,a+span*.3,a+span+.38)
 const yt=last?[.002,.004,.006,.008,.01,.012,.014]:[0,.05,.1,.15,.2,.25]
 for(const v of yt){
  const yy=Y(v)
  line(x-8,yy,x+8,yy,W,2.42,u);label(v,x-22,yy,35,W,u,{align:'right'})
 }
 for(const k of [0,50,100,150,200,250]){
  const xx=X(k)
  line(xx,y-9,xx,y+9,W,2.61,u);label(k,xx,y+46,36,W,u)
 }
 at('es.k',x+w/2,y+117,48,t,last?a+.41:3918.04,last?a+1.24:3919.65)
 at('fl.post',x+w/2,77,57,t,last?a+.06:3914.04,last?a+1.51:3917.06)
}
function dots(t,p,last=false){
 const {a,x,w,h,y,X,Y}=p,f=last?H.fourth:third
 const begin=last?a+.5:3919.31
 if(t<=begin)return
 const bright=last?0:win(t,3937.98,3964.61,.9)
 const spread=last?1:E(t,3919.29,3922.56)
 for(let k=0;k<256;k++){
  const v=E(t,begin+k*(last?.0092:.0082),begin+k*(last?.0092:.0082)+(last?.39:.51))
  if(v<.001)continue
  const xx=X(k),yy=Y(f.posterior[k])
  const selected=!last&&(k===114||k===141)
  const r=v*(last?9.44:mix(1.9,7.54,spread)+bright*(selected?4:0))
  const col=selected?rgb(green,K,bright):green
  square(xx,yy,r,col,last?2.88:selected?3.34:2.71)
 }
}
function illustration(t,p){
 const x=365,target=114
 const f=third.data[target],xs=f.bits
 const v=E(t,3930.14,3933.48),u=1-E(t,3934.72,3937.85)
 if(u<.001)return
 const start=E(t,3920.88,3923.58)
 at('fl.2',x,221,62,t,3919.58,3921.56,1-E(t,3921.51,3922.26))
 scope(u,()=>{
   S.bits(t,xs,x,145,62,3922.13,1.67,1)
   at('fl.lhs',x,604,48,t,3922.56,3924.05)
   row(t,x,741,45,[['fl.prop',3924.22,3924.85],['fl.sum',3924.85,3926.42],['fm.sample',3925.77,3927.58]],.21)
 })
 if(v>=1)return
 const xx=mix(x,p.X(target),v),yy=mix(458,p.Y(third.posterior[target]),v)
 const shrink=E(t,3929.35,3932.03)
 const cam=J.camera({x:xx,y:yy,w:mix(352,15,shrink),h:mix(131,15,shrink),z:145*(1-shrink),theta:.531*(1-shrink)})
 J.mesh(cam,f,{progress:start,lift:Math.min(1,start*1.34),width:1.28})
 const m=E(t,3925.24,3927.69)
 J.edge(cam,{progress:m,col:rgb(C,green,m),width:3.78})
}
function mirrors(t,p){
 if(t<3937.63)return
 const x=422,cap=61
 const flash=win(t,3950.79,3955.44,.7)
 for(const [j,id] of [114,141].entries()){
  const a=j?3944.95:3942.14
  const pair=j?141:114,xx=p.X(id),yy=p.Y(third.posterior[id])
  const ypos=217+j*227
  const tw=win(t,a-.49,a+2.97,.68)
  const arrow=[[xx-16+32*j,yy-17],[xx-96+192*j,yy-79],[xx-96+192*j,yy-79],[xx-147+294*j,yy-81]]
  const d=3939.32+j*1.06
  curve(arrow,K,3.6,E(t,d-.03,d+.67),E(t,d,d+.86))
  at('fl.'+pair,xx-201+j*402,yy-81,47,t,d+.57,d+1.41)
  const q=third.data[id].bits
  for(let i=0;i<8;i++){
    const b=q[i]
    const n=a+i*(j?.141:.199)
    const left=x+(i-3.5)*.763*cap
    at(b?'es.w':'es.r',left,ypos,cap,t,n,n+.51)
    const u=E(t,n+.02,n+.48)
    disk(left,ypos+72,u*10.68,b?W:R)
    const v=E(t,3952.85+i*.109,3953.86+i*.109)
    if(v>.001&&j===0){
      rule(t,left,318,left,388,3952.85+i*.109,3953.86+i*.109,b?R:W,3.25,flash,10.11)
    }
  }
  at('fl.'+pair,99,ypos,46,t,a-.13,a+.88)
  at('cb.eq',178,ypos,46,t,a+.43,a+1.05)
  at('dh.two',611,ypos+23,34,t,a+1.45,a+1.98)
  underline(t,x,ypos+105,355,a+.62,a+1.58,K,3.91,tw)
 }
 const v=E(t,3947.08,3948.76)
 const mid=p.X(127.5)
 if(v>.001){
   c.save();c.setLineDash([19,14])
   line(mid,p.y,mid,p.y-v*(p.h+25),C,3.24,v)
   c.restore()
 }
 row(t,355,703,64,[['fl.114',3955.21,3955.86],['dm.plus',3955.91,3956.26],
  ['fl.141',3956.33,3957.08],['cb.eq',3957.26,3957.77],['fl.255',3957.77,3958.64]],.175)
 const m=win(t,3958.89,3962.25,.81)
 for(const k of [13,82,112,114]){
   const dx=p.X(k),dy=p.Y(third.posterior[k])
   line(dx+7,dy,p.X(255-k)-7,dy,K,2.64,m)
   for(const i of [k,255-k])square(p.X(i),dy,11.4,K,3.27,m)
 }
}
function draw(t,last=false){
 const p=coord(t,last)
 axes(t,p,last)
 dots(t,p,last)
 if(!last){
  illustration(t,p)
  mirrors(t,p)
 }
}
module.exports={init,draw}
