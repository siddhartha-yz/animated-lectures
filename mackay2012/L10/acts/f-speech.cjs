'use strict'
// pp.77–78. Match the four sets of plotted points, the four markers,
// twelve utterances per class and the held-out words. Neither the image
// of the slide nor any new utterance is used here.
const {c,E,win,mix,scope,math,load,at,row,rule,line,disk,ring,stroke,letters,label,ink,rgb,curve,tip,underline,under,C,G,Y,R,W,L,T,B,O}=require('./chalk.cjs')
const {createCanvas}=require('../../core/base.cjs')
const M=require('./window.cjs')
const spectra=require('./f-spectra.cjs')
const clamp=v=>Math.min(1,Math.max(0,v))
const levels=['#102661','#14338B','#1E45BF','#235AE4','#1C75FA','#168CFF','#10A2FF','#12B6FF','#16C9FF','#16DEFA','#18EDED','#27F3DA','#37F2BD','#55F6A9','#82F582','#ACF75D','#CFF64F','#E3F343','#FCEF3D','#FFDF35','#FFCA2D','#FFB72A','#FFA522','#FF8E23','#FF7527','#FF5B2B','#FF492C','#FF3730','#F42C32','#D51B2C','#B01825','#930F1C']
function recover(group){
 const [span,rows]=group
 const n=rows.length,m=rows[0].length
 const plane=createCanvas(m,n),ctx=plane.getContext('2d')
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
  ctx.fillStyle=levels[parseInt(rows[i][j],32)]
  ctx.fillRect(j,n-1-i,1,1)
 }
 return {span,plane,m,n}
}
const fields=spectra.map(group=>group.map(recover))
// Half-unit lattice on the source's axes. One slightly displaced lower
// cross (x = 1.95) is visibly separate from x = 2 on the projection.
const samples=[
 [[1,1],[1,2],[1,3],[1.5,1.5],[1.5,2.5],[1.5,3.5],[1.95,1.5],[2,2],[2,3],[2.5,2.5],[2.5,3.5]],
 [[2,4],[2,5],[2.5,4.5],[2.5,5.5],[3,4],[3,5],[3,6],[3.5,3.5],[3.5,4.5],[3.5,5.5],[5,6]],
 [[5.5,6.5],[6.5,7],[7,6],[7,7.5],[7,8],[7.5,6.5],[7.5,8.5],[8,8]],
 [[6,4],[7,2],[7,4],[7.5,2.5],[8,3],[8,4],[8.5,3.5],[8.5,4.5],[8.5,5]]
]
// Circle centres are measured separately. A raster cannot recover
// the multiplicity of coincident marks. In particular the lower-right
// circle is a little below the mean of the nine visible diamonds.
const centres=[[1.67,2.37],[3.04,4.86],[7,7.25],[7.65,3.51]]
const cols=[C,G,B,O]
function mark(j,x,y,r,col,p=1,shift=1,u=1){
 if(r<=.001||u<=.001||p<=.001)return
 scope(u,()=>{
  const a=clamp(1.95*p),b=clamp(2.04*p-1.04)
  if(j<2){
   c.translate(x,y);c.rotate(j===1?-Math.PI/4*shift:0)
   line(-r,-r,-r+2*r*a,-r+2*r*a,col,3.63)
   if(b>.001)line(-r,r,-r+2*r*b,r-2*r*b,col,3.63)
  }else{
   c.translate(x,y)
   const m=shift
   // Open the diagonals into four sides without losing their centre.
   c.rotate((j===3?Math.PI/4:0)*m)
   const dx=r*.946
   for(let s of [1,-1]){
    line(-dx,-dx*s,dx*(2*a-1),-dx*s+2*a*dx*s*(1-m),col,3.39)
    if(m>.001&&b>.001)line(dx*s,-dx,dx*s,-dx+2*dx*b,col,3.39,m)
   }
   disk(0,0,2.8*m,col)
  }
 })
}
function clusters(t,start=4346.25,again=false){
 const x=541,w=846,y=798,h=763
 const X=u=>x+w*u/10,Y=v=>y-h*v/9
 const d=again?.53:1
 const f=E(t,start,start+1.18*d)
 M.axes(t,[x,y,w+46,h+7],start,start+1.37*d)
 const u=E(t,start+.49*d,start+1.68*d)
 for(const k of [0,2,4,6,8,10]){
   line(X(k),y-8,X(k),y+9,W,2.61,u);label(k,X(k),y+44,35,W,u)
   if(k>0&&k<9){line(x-8,Y(k),x+9,Y(k),W,2.6,u);label(k,x-19,Y(k),35,W,u,{align:'right'})}
 }
 for(let j=0;j<samples.length;j++){
  const points=samples[j],col=cols[j]
  const a=start+(again?1.36+.26*j:6.43+.81*j)
  const assign=E(t,a,a+1.31*d)
  const p=centres[j],x0=X(p[0]),y0=Y(p[1])
  for(let i=0;i<points.length;i++){
   const [px,py]=points[i],xx=X(px),yy=Y(py)
   const b=start+d*(1.04+4.01*((i*13+7*j)%41)/41)
   const show=E(t,b,b+.6*d)
   mark(j,xx,yy,11.9,rgb(W,col,assign),show,assign)
  }
  const show=E(t,a+1.43*d,a+4.11*d)
  if(show>.001){
   ring(x0,y0,23,col,3.83,1,show)
   for(let a=0;a<4;a++){
    const u=Math.cos(Math.PI*a/4)*12.8,v=Math.sin(Math.PI*a/4)*12.8
    line(x0-u,y0-v,x0+u,y0+v,W,2.45,show)
   }
  }
 }
}
// Coordinates use a common 0.8 s × 6 kHz extent for all 26 spectra.
// A short utterance stays short, including when enlarged.
function spectrum(t,q,x,y,w,h,a,d,s=1,details=1){
 if(t<=a)return
 const u=E(t,a,a+.32*d),v=E(t,a+.19*d,a+d)
 const right=x+w,bottom=y+h
 rule(t,x,y,x,bottom,a,a+.26*d,W,2.54,1)
 rule(t,x,bottom,right,bottom,a+.18*d,a+.41*d,W,2.54,1)
 const extent=q.m/q.span
 const r=q.m*v
 if(r>.01){
  c.save()
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
  c.drawImage(q.plane,0,0,r,q.n,x+2,y+1,(w-3)*extent*v,h-3)
  c.restore()
 }
 const ticks=details!==false&&details>0
 for(const k of [0,2,4,6]){
   const yy=bottom-h*k/6
   line(x-6*s,yy,x,yy,W,2.11,u)
   if(ticks)label(k,x-13*s,yy,29*s,W,u*details,{align:'right'})
 }
 for(const k of [0,.5]){
   const xx=x+w*k/.8
   line(xx,bottom,xx,bottom+6*s,W,2.16,u)
   if(ticks)label(k,xx,bottom+24.6*s,29*s,W,u*details)
 }
}
function axisWords(t,x,y,s,a,u){
 if(u<.001)return
 c.save();c.translate(x,y);c.rotate(-Math.PI/2)
 letters('Frequency (kHz)',0,0,s,W,t,a,a+1.57,u)
 c.restore()
}
function sound(t){
 const start=4364.58
 const z=E(t,4370.06,4372.49)
 const x0=164,y0=59,w=204,h=99,dx=253,dy=133,step=896
 const xl=j=>x0+j*step
 const mid=j=>xl(j)+dx+w/2
 const marked=win(t,4373.32,4382.02,.98)
 const title=win(t,4384.73,4392.02,.68)
 for(let j=0;j<2;j++){
  for(let i=0;i<12;i++){
   const x=xl(j)+dx*(i%3),y=y0+dy*Math.floor(i/3)
   if(i===0&&j===0)continue
   const a=4372.47+.142*i+.48*j
   spectrum(t,fields[j][i],x,y,w,h,a,.94,.86,false)
  }
 }
 // The isolated word at first is the actual upper-left observation.
 // The same time-frequency pattern is carried into the training set.
 const x=mix(539,x0,z),y=mix(148,y0,z)
 const width=mix(841,w,z),height=mix(532,h,z)
 spectrum(t,fields[0][0],x,y,width,height,start,5.1,mix(1.36,.86,z),1-z)
 axisWords(t,x-109,y+height*.5,46,4365.92,1-E(z,.05,.74))
 letters('Time (s)',x+width/2,y+height+101,46,W,t,4367.05,4368.7,1-E(z,.05,.74))
 if(z<.005)return
 for(let j=0;j<2;j++){
  const u=E(t,4372.81,4374.63)
  const xx=xl(j)
  axisWords(t,xx-78,295,32,4373.32+.23*j,u)
  for(let k of [0,2,4,6]){
   label(k,xx-15,y0+h*(1-k/6),26,W,u,{align:'right'})
  }
  for(const k of [0,.5]){
   label(k,xx+w*(k/.8),y0+3*dy+h+23,26,W,u)
  }
  letters('Time (s)',xx+104,y0+3*dy+h+53,28,W,t,4373.54+j*.16,4375.33)
  if(j===0)underline(t,mid(j)+99,587,442,4373.55,4375.44,C,4.1,marked)
  letters(j?'zero?':'one?',mid(j)+91,607,51,j?G:R,t,j?4385.27:4387.16,j?4386.92:4388.18,title)
 }
 // His question refers to the groups first. Reveal the names of the
 // held-out examples only when the projector does, at 4397.96 s.
 for(let j=0;j<2;j++){
   const x=522+530*j,y=671
   const a=4389.91+j*.43
   spectrum(t,fields[2][j],x,y,304,147,a,2.16,.99,1)
   const left=!j,tx=x+(left?-165:494),col=left?R:G
   at('fs.question',tx,y+69,73,t,4393.02+.12*j,4394.38+.28*j,1-E(t,4396.87,4397.85))
   const b=4397.62+1.15*j
   letters(left?'One':'Zero',tx,y+73,68,col,t,b,b+1.18)
 }
}
module.exports={clusters,samples,centres,fields,sound,spectrum}
