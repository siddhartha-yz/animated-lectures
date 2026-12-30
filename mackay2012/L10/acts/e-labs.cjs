'use strict'
// pp.52–62. Keep the observed numbers on the same x-axis. Lambda lives
// on a different horizontal axis, which bends into log spacing as he
// changes the gnuplot scale. The peak of the yellow curve selects the
// green trace. Bars are counts divided by N (unit-width bins here).
const {c,E,win,mix,scope,math,load,layout,paint,row,at,under,rule,underline,line,disk,stroke,letters,label,hand,curve,tip,ink,rgb,C,T,G,Y,W,R,L,V,B,O,wrap}=require('./chalk.cjs')
const J=require('./e-mesh.cjs'),A=require('./e-colours.cjs'),D=require('./e-decay.cjs'),S=require('./e-sheets.cjs'),M=require('./window.cjs')
const {blue,K}=A
async function init(){
 await load({
   'el.k':[math`\mathbf{k}`,K],'el.like':[math`P(\{x\}\mid\lambda,H_1)`,Y],
   'el.fit':[math`P(x\mid\hat\lambda,H_1)`,G],
   'el.21':[math`\times 10^{-21}`,W],'el.6':[math`\times 10^{-6}`,W],
   'el.max':[math`\hat\lambda`,G],'el.L':[math`\lambda`,Y],
   'el.w':[math`\propto\frac{1}{\sqrt N}`,L],
   'el.pow':[math`2^8`,K],'el.256':[math`256`,K],
   'el.W':[math`\{x\}`,C],
 })
}
const schedule=[
 {start:3476.9,n:0,range:1.6,xt:[0,.2,.4,.6,.8,1,1.2,1.4,1.6],like:3518.24,log:3521.92,fit:3530.17,bar:3560.76,end:3568.39,ylim:.03,ymax:1.2},
 {start:3569.02,n:1,range:12,xt:[0,2,4,6,8,10,12],like:3574.89,log:3580.97,fit:3595.19,bar:3625.5,end:3644.24,ylim:6e-21,ymax:.6},
 {start:3645.06,n:2,range:8,xt:[0,1,2,3,4,5,6,7,8],like:3675.68,log:3680.78,fit:3683.71,bar:3693.59,end:3702.74,ylim:6e-6,ymax:.6}
]
const hx=268,width=1378
const count=D.sets.map(xs=>Array.from({length:16},(_,k)=>xs.reduce((n,x)=>n+(x>=k&&x<k+1),0)))
const XTicks=[0,2,4,6,8,10,12,14,16]
function base(t,q){
 const {start,n,range,xt,like,log,fit,bar,end,ymax}=q
 const raise=E(t,like-1.36,like+.54)
 const green=E(t,fit,fit+2.33)
 const ys=n===0?mix(474,682,E(t,3482.86,3486.36)):n===2?600:529
 const lim=mix(range,16,green)
 const pos=n===0?ys:mix(709,ys,E(t,start+.52,start+1.91))
 const baseline=mix(mix(pos,776,raise),709,green)
 const top=mix(ymax,.7,E(t,bar-.62,bar+.8)*(n===2?1:0))
 const x=hx,w=width,h=503
 const X=v=>x+v*w/lim,Y=v=>baseline-v*h/top
 return {x,w,y:baseline,h,X,Y,lim,top,green,raise}
}
function ticks(t,q,p){
 const {x,w,y,lim,X,green}=p
 const {start,xt,n}=q
 const u=E(t,start+.54,start+1.87)
 const v=1-E(green,.03,.48)
 rule(t,x-16,y,x+w+62,y,n?0:start,n?1:start+1.44,W,3.79,n?E(t,start,start+.46):1,15)
 for(const [spans,a] of [[xt,v],[XTicks,E(green,.58,1)]]){
  if(a<.001)continue
  for(const v of spans){
   if(v>lim)continue
   const X0=X(v)
   line(X0,y-8,X0,y+9,W,2.8,u*a)
   label(v,X0,y+51,38,W,u*a)
  }
 }
 at('cb.x',x+w+93,y+31,60,t,start+1,start+1.92)
}
function marker(t,x,y,s,a,b,col=C,alpha=1,width=4.5){
 const d=(b-a)*.52
 rule(t,x-s,y-s,x+s,y+s,a,a+d,col,width,alpha)
 rule(t,x-s,y+s,x+s,y-s,a+d*.95,b,col,width,alpha)
}
function observed(t,q,p){
 const {n,start}=q
 const xs=D.sets[n],j=D.jitters[n]
 const large=1-p.green
 const u=win(t,3545.36,3548.38,.86)
 const yscale=n===0?1.24:n===1?2.13:1.54
 const xwidth=([15,9,11][n]+3*large)*.86
 for(let k=0;k<xs.length;k++){
  const x=p.X(xs[k]),y=p.y-16-j[k]*(yscale+.62*large)
  const when=start+1.01+k*(n===0?.186:n===1?.035:.145)
  const col=n===0?rgb(C,W,u):C
  const size=xwidth*(1+.22*u)
  marker(t,x,y,size,when,when+(n===0?.44:.36),col,1,n===1?3.96:5.16)
 }
}
function models(t){
 if(t<3484.21||t>=3518.83)return
 const v=1-E(t,3515.79,3518.46)
 scope(v,()=>{
  const x=1311
  const y=175
  const p=row(t,x,y,60,[['dm.H2',3485.34,3486.56],['dm.to',3486.66,3487.62],['ec.a',3487.71,3488.56],['dh.comma',3488.59,3488.82,.02],['ec.b',3488.82,3489.46,.08],['dh.comma',3489.48,3489.73,.02],['el.k',3489.79,3490.49,.09]],.24)
  for(let j=0;j<4;j++){
   const a=3491.22+j*.54
   const p=J.camera({x,y:282+j*69,w:234,h:37,theta:.68})
   J.edge(p,{progress:E(t,a,a+.81),col:C,width:3.46})
  }
  const x0=605
  row(t,x0,y,60,[['dm.H1',3497.32,3499.24],['dm.to',3499.28,3500.13],['el.L',3500.21,3501.19]],.24)
  rule(t,x0-167,444,x0+167,444,3501.36,3502.89,W,3.75,1,14.3)
  at('el.L',x0+187,480,45,t,3502.88,3503.61)
  const focus=win(t,3507.53,3515.76,1.08)
  underline(t,x0,y+68,361,3508.34,3509.83,Y,4.1,focus)
  underline(t,x,y+68,434,3513.64,3514.68,O,4.1,focus)
 })
}
// A broad concentration of points is easier to see by carrying the
// first unit of the existing axis to the space just vacated by the inset.
function clump(t,p){
 if(t<=3611.67||t>=3625.82)return
 const v=win(t,3611.68,3625.78,2.22)
 const x0=920,x1=1620,y=396
 const a=p.X(.014),b=p.X(1)
 const x=mix(a,x0,v),X=mix(b,x1,v),h=mix(p.y,y,v)
 const alpha=E(v,.08,.79)
 if(alpha<.001)return
 line(a,p.y-88,x,h+66,L,2.55,v*.75)
 line(b,p.y-88,X,h+66,L,2.55,v*.75)
 scope(alpha,()=>{
  line(x,h,X,h,W,3.61)
  for(const z of [0,.2,.4,.6,.8,1]){
   const tx=mix(x,X,z)
   line(tx,h-7,tx,h+8,W,2.87)
   label(z,tx,h+43,34,W)
  }
  for(let j=0;j<D.sets[1].length;j++){
   const z=D.sets[1][j]
   if(z>=1)continue
   const xx=mix(x,X,z),yy=h-19-(4+4*v)*D.jitters[1][j]
   marker(t,xx,yy,9.8,0,1,C,1,4.3)
  }
 })
}
function extra(t){
 if(t<3651.28||t>3676.04)return
 const v=1-E(t,3672.01,3675.48)
 scope(v,()=>{
  const x=960,y=239
  at('ec.N8',x-213,y,72,t,3655.63,3658.95)
  const r=row(t,x+123,y,72,[['el.pow',3659.36,3660.23],['cb.eq',3660.22,3660.55],['el.256',3660.64,3661.73]],.18)
  const s=1-E(t,3670.52,3673.57)
  const z=E(t,3666.59,3668.67)
  // All eight markers lose their labels; use the very labelling
  // shown when he opens pancake 7, not a made-up ground truth.
  const arr=D.third.data[7].bits
  for(let i=0;i<8;i++){
   const a=3662.46+i*.267
   marker(t,x+(i-3.5)*70,393,14.6,a,a+.59,rgb(arr[i]?R:W,C,z),s,5.16)
  }
 })
}
// Two x coordinates for the same lambda. Carry each sampled value
// horizontally at constant likelihood, including the moving peak.
function likeplot(t,q,p){
 const {n,like,log,ylim,fit,bar}=q
 if(t<like)return
 const shown=n===1?1-E(t,3609.41,3612.95):1
 if(shown<.001)return
 scope(shown,()=>{
  const l=D.fitted[n],m=p.green,warp=E(t,log,log+1.48)
  const x=mix(hx,1061,m),w=mix(width,553,m),y=mix(531,431,m),h=mix(377,238,m)
  const X=val=>x+w*mix(val/10,Math.log10(val/.01)/4,warp)
  const Y0=f=>y-h*f/ylim
  const scale=1-m*.22
  const tiny=m>.63
  const expo=n===1?21:n===2?6:0
  const linear=1-E(warp,.11,.49),loglabels=E(warp,.54,1)
  M.axes(t,[x,y,w+51*scale,h+17],like,like+1.03)
  const size=38*scale,ink=E(t,like+.34,like+1.27)
  const ticks=tiny?[0,5,10]:[0,2,4,6,8,10]
  for(const [arr,u] of [[ticks,linear],[[.01,.1,1,10,100],loglabels]]){
   if(u<.001)continue
   for(const v of arr){
    const X0=v===0?x:X(v)
    if(X0>x+w+4)continue
    line(X0,y-7*scale,X0,y+8*scale,W,2.46,ink*u)
    label(v,X0,y+size*1.24,size,W,ink*u)
   }
  }
  at('el.L',x+w+82*scale,y+31*scale,54*scale,t,like+1,like+1.59)
  const yt=n===0?[.01,.02,.03]:[2,4,6]
  for(const k of yt){
   const yy=Y0(k/10**expo)
   line(x-9*scale,yy,x+8*scale,yy,W,2.44,ink)
   label(k,x-22*scale,yy,size,W,ink,{align:'right'})
  }
  if(expo)at('el.'+expo,x-13,y-h-69*scale,42*scale,t,like+.45,like+1.41)
  at('el.like',x+w*.53,y-h-72*scale,53*scale,t,like+.34,like+1.94)
  const a=E(t,like+.58,like+2.04)
  if(a>.001){
   c.save();c.beginPath();c.rect(x-1,y-h-8,w+2,h+14);c.clip()
   c.beginPath()
   for(let j=0;j<=488;j++){
    const v=.01*Math.pow(10000,a*j/488),xx=X(v),yy=Y0(l.f(v))
    if(j===0)c.moveTo(x,y);c.lineTo(xx,yy)
   }
   const u=n===0?win(t,3547.47,3550.11,.73):0
   stroke(rgb(Y,'#FFF99F',u),5.94*scale+u*1.94)
   c.restore()
  }
  const mark=n===0?3532.89:n===1?3578.35:3685.23
  const xx=X(l.ml),yy=Y0(l.peak)
  const z=E(t,mark,mark+1.31)
  if(z>.001){
   rule(t,xx,yy,xx,y,mark+.23,mark+1.75,G,3.61)
   disk(xx,yy,8.25*z,G)
   const v=n===1?1-E(t,3583.29,3585.11):1
   at('el.max',xx+67*scale,yy+32*scale,54*scale,t,mark+.76,mark+1.77,v)
  }
  if(n===1&&t>3583.45){
   const v=1-E(t,3594.21,3595.48)
   const u=1/Math.sqrt(l.xs.length)
   const a=X(l.ml*Math.exp(-u)),b=X(l.ml*Math.exp(u)),h0=Y0(l.peak*.61)
   M.bracket(t,a,h0,b-a,3584.57,3586.16,L,v,12)
   at('el.w',xx+254,h0-15,69,t,3589.12,3591.82,v)
   rule(t,xx+121,h0,b+8,h0,3591.73,3592.57,L,3.14,v,11)
  }
 })
}
function fitplot(t,q,p){
 const {n,fit,bar}=q
 if(t<=fit)return
 const {x,y,w,h,top,X,Y:Y0,green}=p
 const l=D.fitted[n]
 rule(t,x,y,x,y-h-27,fit+.44,fit+1.82,W,3.73,1,15.5)
 at('el.fit',x+276,96,55,t,fit+1.26,fit+2.55)
 for(const k of (n===0?[.2,.4,.6,.8,1,1.2]:[.1,.2,.3,.4,.5,.6,.7])){
  if(k>top+.0001)continue
  const yy=Y0(k),u=E(green,.52,1)*(k===.7&&n!==0?E(t,bar+.66,bar+1.16):1)
  line(x-8,yy,x+7,yy,W,2.68,u)
  label(k,x-21,yy,36,W,u,{align:'right'})
 }
 if(t>=bar){
  const items=count[n],N=D.sets[n].length
  for(let j=0;j<16;j++){
   const b=items[j]
   if(!b)continue
   const a=bar+j*.111
   M.bar(t,X(j),y,X(j+1)-X(j),y-Y0(b/N),a,a+1.73,'#408BFF',.353,3.74)
  }
 }
 const amp=n===0?win(t,3549.88,3555.62,.79):0
 M.trace(t,x,w,v=>Y0(D.density(v*p.lim,l.ml)),fit+1.02,fit+3.02,rgb(G,'#B9FFC9',amp),6+1.46*amp)
 if(n===1&&t>3634.71&&t<3641.47){
  for(let j=6;j<11;j++){
   const u=3635.13+(j-6)*.267
   at('dm.zero',X(j+.5),y-47,42,t,u,u+.56,1-E(t,3638.93,3641.41))
  }
 }
}
function plot(t,q){
 const p=base(t,q)
 ticks(t,q,p)
 if(q.n===0)models(t)
 if(q.n===2)extra(t)
 fitplot(t,q,p)
 likeplot(t,q,p)
 observed(t,q,p)
 if(q.n===1)clump(t,p)
}
function draw(t){
 for(const q of schedule){
  if(t<q.start||t>=q.end+1.46)continue
  const a=q.n===2?1:1-E(t,q.end,q.end+1.43)
  scope(a,()=>plot(t,q))
 }
}
module.exports={init,draw,plot,schedule,base,ticks,marker,observed,fitplot}
