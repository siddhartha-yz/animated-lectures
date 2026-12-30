'use strict'
// pp.63–65. He refers to two possible conventions for the labels.
// Keep the two blocks unassigned while he describes their sizes. Write
// 1 <-> lambda_1 only as he checks the code on the all-ones surface.
const {c,E,win,mix,scope,math,load,at,row,under,rule,underline,line,disk,stroke,letters,label,hand,curve,tip,ink,rgb,C,T,G,Y,W,R,L,V,B,O,wrap}=require('./chalk.cjs')
const J=require('./e-mesh.cjs'),A=require('./e-colours.cjs'),D=require('./e-decay.cjs'),M=require('./window.cjs')
const {third}=D,{K}=A
async function init(){
 await J.init()
 await load({
  'es.k':[math`k_1\ldots k_N`,K],'es.eq':'=','es.0':'0','es.1':'1',
  'es.g':[math`\mathbf{k}`,K],'es.L1':[math`\log\lambda_1`,Y],'es.L2':[math`\log\lambda_2`,O],
  'es.f':[math`P(\{x\}\mid\lambda_1,\lambda_2,\mathbf{k})`,W],
  'es.both':[math`\longleftrightarrow`,W],'es.w':['1',W],'es.r':['0',R],
  'es.v':[math`\mathbf{k}=`,K],
 })
}
function bits(t,b,x,y,s,a=-1,d=1,col=0,opt={}){
 const gap=opt.gap??.671
 for(let i=0;i<8;i++){
  const n=b[i],u=a+d*i/8
  const m=opt.move?.[i]??0
  at(col?(n?'es.w':'es.r'):('es.'+n),x+gap*s*(i-3.5)+m,y,s,t,u,u+d/5.04,opt.opacity??1)
 }
}
const curveY=[512,761]
function separate(t,f,i,visible=1){
 const a=i===0?3730.03:3738.67
 if(t<a||visible<.001)return
 const col=i===0?Y:O,data=i===0?f.u:f.v
 const y=curveY[i]
 const x=124,w=319,h=118
 scope(visible,()=>{
  M.axes(t,[x,y,w+35,h+22],a,a+.92)
  at('es.L'+(i+1),x+w*.54,y+56,40,t,a+.82,a+1.86)
  const u=E(t,a+.73,a+3.46)
  const fn=i===0?f.f:f.g,max=Math.max(...data)
  if(u>.001)M.trace(t,x,w,v=>y-h*fn(Math.exp(10*v-5))/max,a+.71,a+3.41,col,4.48)

 })
}
// The first and last modes stay on screen. In between, the original
// projects nearly 30 different surfaces per second. Use a clocked scan
// through every actual grid, not an interpolated fictitious labelling.
function shown(t){
 if(t<3703.65)return Math.max(0,Math.min(7,Math.floor((t-3700.56)*2.31)))
 if(t<3757.32)return 7
 return Math.min(255,7+Math.floor((t-3757.32)*248/9.02))
}
function glider(t,p,frame,i,a,b){
 const amp=win(t,a,b,1.21)
 if(amp<.0001)return
 const pos=i===1?frame.v:frame.u
 const j=pos.indexOf(Math.max(...pos)),normal=(2*j/31-1)*J.lim/10
 const data=i===1?frame.u:frame.v
 const d=E(t,a,a+1.82)
 J.section(p,data,i,{h:frame.peak/(frame.k===7?4e-5:6e-6),normal,
  offset:.009+Math.sin(d*Math.PI)*.081,col:i===1?'#FFF4AF':'#FFAD6F',alpha:amp,width:5.76,progress:d})
}
function surface(t,dim=1){
 const k=shown(t),f=third.data[k],arr=f.bits
 const scan=t>=3757.32&&t<3766.35
 const moving=win(t,3708.33,3757.55,3)

 const turn=E(t,3786.48,3793.46)
 const p=J.camera({x:1187,y:531,w:835,h:247+15*moving,z:313,
   theta:.531-.19*E(t,3726.96,3735.95)+.38*E(t,3738.35,3747.05)-.19*E(t,3749.03,3757.03)+.207*turn})

 const max=k===7?4e-5:k===0||k===255?6e-6:f.peak*1.087
 const stable=(k===7||k===255)&&!scan
 const start=k===255?3766.35:3701.11
 J.axes(t,p,3700.01,{duration:1.45,zmax:k===7?4:6,exp:0,zticks:[],size:48,alpha:dim})
 if(stable){
  const exp=k===7?-5:-6,zmax=k===7?4:6,v=E(t,start,start+1.15)
  for(const n of [0,zmax/2,zmax]){
   const [x,y]=p(-.5,-.5,n/zmax)
   line(x-8,y,x,y,W,2.52,v)
   label(n,x-20,y,32,W,v,{align:'right'})
  }
  const [x,y]=p(-.5,-.5,1)
  at('em.ten'+exp,x-4,y-48,38,t,start,start+1.17)
 }
 J.mesh(p,f,{max,progress:E(t,3700.04,3701.23),lift:E(t,3700.61,3701.91),width:1.53})
 at('es.f',1182,78,57,t,3700.39,3703.62)
 const x=293
 at('es.k',x,159,58,t,3704.41,3707.04)
 bits(t,arr,x,262,68,3704.76,2.45,t>=3779)
 for(const [j,a,b] of [[1,3721.19,3727.48],[0,3724.47,3727.48]]){
  const v=win(t,a,b,.79)
  underline(t,x+(j?2.5:-1.5)*.671*68,306,(j?2.84:4.8)*.671*68,a,a+.95,K,4.57,v)
 }
 if(t<3757.4){
   glider(t,p,f,1,3733.47,3738.24)
   glider(t,p,f,2,3740.7,3746.79)
   glider(t,p,f,1,3751.5,3757.32)
   glider(t,p,f,2,3752.38,3757.32)
 }
 const vis=1-E(t,3755.63,3757.47)
 const final=E(t,3783.65,3785.56)
 separate(t,f,0,vis+final)
 separate(t,f,1,vis+final)
 if(t>3776.62)row(t,x,346,48,[['es.w',3777.49,3778.39],['es.both',3778.41,3779.64],['ec.a',3779.68,3780.54]],.23)
 if(t>3785.53){
   const v=win(t,3785.63,3793.89,1.31)
   const j=f.u.indexOf(Math.max(...f.u)),pos=(2*j/31-1)*J.lim/10
   J.section(p,f.u,1,{h:f.peak/max,normal:-J.lim/10,offset:.004,col:'#FFF49F',alpha:v,width:4.62,progress:E(t,3785.72,3787.44)})
   J.section(p,f.v,2,{h:f.peak/max,normal:pos,offset:.007,col:'#FFF4BC',alpha:v,width:4.42,progress:E(t,3787.54,3789.51)})
 }
}
module.exports={init,bits,shown,surface}
