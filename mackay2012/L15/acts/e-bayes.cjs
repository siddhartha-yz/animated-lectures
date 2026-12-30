'use strict'
// pp.83–86, coordinates in the original 25fps lecture. The two
// normalizers are written LAST. Equation (39.11) defines G as the
// negative log probability. Keep that sign when exponentiating it.
const E0=require('./e-extrapolation.cjs')
const D=require('./c-decay.cjs')
const A=require('./c-loss.cjs')
const {c,E,mix,ramp,clamp,win,scope,local,math,load,at,row,layout,paint,letters,rule,rect,underline,under,line,arrow,arrowPath,ink,enter,stroke,disk,graph,wrap,G,Y,O,C,L,B,R,W}=require('./ink.cjs')
const sea='#67EDC0'
async function init(){
 await E0.init();await D.init()
 await load({
   'eb.M':['M',L],'eb.w':[math`\underline w`,O],
   'eb.P':['P',R],'eb.pt':[math`P(\{t\}\mid\underline{w})`,sea],
   'eb.pw':[math`P(\underline{w}\mid\ldots)`,Y],
   'eb.p':[math`P(\underline{w}\mid\{t\},\ldots)`,R],
   'eb.bar':math`\mid`,'eb.data':[math`\{t\}`,L],
   'eb.more':math`,\ldots`,'eb.z':'Z','eb.z1':'1','eb.z2':'2',
   'eb.e':'e','eb.Mf':[math`-M(\underline w)`,L],
   'eb.Gf':[math`-G(\underline w)`,sea],
   'eb.Wf':[math`-\alpha E_W(\underline w)`,Y],
   'eb.39':math`(39.11)`,'eb.w2':[math`w^2`,O],
   'eb.P0':[math`P(w)`,Y],'eb.Normal':math`\mathrm{Normal}`,
   'eb.sig':[math`\sigma_w^2`,C],'eb.s':[math`\sigma_w`,C],
   'eb.scalar':['w',O],'eb.mu':[math`\mu`,O],
   'eb.var':[math`\frac{1}{\alpha}`,C]
 })
}
function old(t){
 // His board eraser removes the objective, then the definition and
 // arrows, but leaves the top two lines in place.
 const shift=E(t,3726.4,3731.32)
 if(shift>=1)return
 local(0,-419*shift,1,()=>{
   A.heading(t,495,153,88)
   letters('with',845,153,77,W)
   letters('regularization',1228,153,82,C)
   letters('or',932,280,67,W)
   letters('“weight decay”',1268,280,76,Y)
 })
 if(t<3701.5){
  const r=E(t,3691.91,3695.23),p=E(t,3694.02,3699.48)
  c.save()
  c.beginPath();c.rect(44+1834*r,364,1834,161);c.clip()
  D.objective(t,942,439,88)
  c.restore()
  c.save()
  c.beginPath();c.rect(44+1834*p,529,1834,339);c.clip()
  D.definition(t,1074,670,82)
  c.restore()
 }
}
function inference(t){
 const y=548-406*E(t,3726.36,3731.33)
 const clear=1-E(t,3740.8,3744.19)
 if(clear<=.001)return
 scope(clear,()=>{
  letters('Learning',677,y,88,sea,t,3712.58,3715.72)
  letters('as',926,y,78,W,t,3715.84,3716.88)
  letters('Inference',1189,y,89,C,t,3716.83,3719.45)
  underline(t,944,y+75,956,3719.89,3720.74,W,4.78)
 })
}
function objective(t,x=960,y=322,s=88){
 return row(t,x,y,s,[
   ['eb.M',3731.04,3731.61],['dr.w',3731.62,3732.63,.05],
   ['cl.eq',3732.7,3733.32,.24],['cl.G',3733.47,3734.02,.24],
   ['dr.w',3734.01,3734.81,.041],['cl.plus',3734.75,3735.34,.255],
   ['eg.alpha',3735.32,3735.86,.236],['eg.EW',3735.91,3737.22,.138],
   ['dr.w',3737.18,3738.41,.041]
 ])
}
// The order is base, exponent, bar, Z. The exponent's baseline is
// close enough to the base to read as a single exponential.
function ratio(t,x,y,s,kind,writes){
 const [e,f,bar,z]=writes
 const arg=['eb.Mf','eb.Gf','eb.Wf'][kind]
 const width=[3.12,2.97,4.05][kind]*s
 const w=[3.323,3.058,4.474][kind]
 const u=x-s*(.25+.679*w)/2
 const v=u+s*(.316+.679*w/2)
 at('eb.e',u,y-.49*s,s,t,...e)
 at(arg,v,y-.932*s,.679*s,t,...f)
 rule(t,x-.5*width,y,x+.5*width,y,...bar,W,4.44)
 const sub=kind===1?[3805.06,3805.55]:[3805.68,3806.34]
 const m=kind===0?0:E(t,...sub)
 at('eb.z',x-m*s*.097,y+.666*s,.861*s,t,...z)
 if(kind!==0)at(['eb.z','eb.z1','eb.z2'][kind],x+.332*s,y+.926*s,.54*s,t,...sub)
}
function posterior(t,x=960,y=620,s=77,opt={}){
 const {revisit=false}=opt
 const a=E(t,3755.71,3759.68)
 const dx=revisit?0:348*(1-a)
 local(x+dx,y,s/77,()=>{
   c.translate(-960,-620)
   row(t,361,620,77,[
     ['eb.P',3743.19,3744.02],['cl.L',3744.1,3744.58,.032],['eb.w',3744.7,3745.44,.032],
     ['eb.bar',3745.46,3746.11,.083],['eb.data',3770.52,3772.18,.084],
     ['eb.more',3772.23,3773.73,.058],['cl.R',3750.52,3751.03,.04]
   ],.064)
   at('cl.eq',646,620,77,t,3751.06,3751.67)
   ratio(t,818,620,79,0,[[3751.78,3752.57],[3752.57,3754.15],[3754.17,3754.79],[3754.87,3755.65]])
   at('cl.eq',1017,620,77,t,3756.92,3757.63)
   const up=E(t,3774.25,3776.29)
   at('eb.pt',1267,620-up*68,70,t,3757.83,3763.88)
   if(t<=3842.74||revisit)at('eb.pw',1644,620-up*68,70,t,3764.14,3768.93)
   rule(t,1097,620,1815,620,3774.91,3775.81,W,4.3)
   at('eb.z',1455,675,67,t,3775.79,3776.98)
 })
}
function lifted(t){
 const h=win(t,3785.67,3792.82,.91)+win(t,3818.76,3828.97,1.13)
 arrowPath(t,[[1269,486],[1190,421],[1242,369],[1292,345]],3777.64,3779.91,sea,4.51+2*h,16)
 ratio(t,1271,223,88,1,[[3787.48,3788.47],[3788.51,3791.81],[3804.04,3804.47],[3804.39,3805.39]])
 at('eb.39',1277,55,37,t,3792.04,3793.65)
 arrowPath(t,[[1641,486],[1579,424],[1620,383],[1664,345]],3793.44,3795.3,Y,4.76,16.9)
 if(t<=3842.74)ratio(t,1649,223,88,2,[[3796.25,3797.83],[3797.91,3801.39],[3801.58,3802.15],[3802.16,3802.93]])
 // The subscripts come after both standalone Z's have been put down.
}
function fromY(t){
 at('cl.say',247,322,84,t,3833.42,3834.82)
 letters('data',773,322,77,L,t,3830.81,3832.89)
 rule(t,307,322,664,322,3834.73,3835.63,W,4.69,1,17)
 letters('bent coin',477,398,53,C,t,3835.67,3837.87)
 letters('of bias',433,458,52,C,t,3838.16,3840.05)
 at('cl.say',541,458,59,t,3840.6,3841.47)
}
function learning(t){
 if(t<3731.37)old(t)
 if(t<=3744.12)inference(t)
 const compact=E(t,3740.93,3744.03)
 const side=E(t,3775.98,3780.11)
 const target=E(t,3829.1,3830.91)
 if(t>3730.93){
   const s=88-14*side-6*target
   const r=objective(t,960-439*side,388-138*compact-78*side-58*target,s)
   const hot=win(t,3780.22,3785.76,.71)
   if(hot>.001)underline(t,(r[0].l+r[1].r)/2,235,r[1].r-r[0].l,3780.26,3781.79,L,4.9,hot)
 }
 if(t>3743.08)posterior(t)
 if(t>3777.62)lifted(t)
 if(t>3830.54)fromY(t)
}
function prior(t){
 if(t>3842.74&&t<3844.02)scope(1-E(t,3842.74,3843.93),()=>learning(t))
 gaussian(t)
}
function density(t){
 const a=E(t,3860.7,3864.85)
 if(a<=.001)return
 const x=509,base=707,width=734,sigma=117
 rule(t,x-width/2,base,x+width/2,base,3860.74,3862.45,W,3.98,1,16.27)
 at('eb.scalar',922,base,57,t,3862.31,3863.15)
 graph(t,x-width/2,width,q=>base-313*Math.exp(-.5*((q-.5)*width/sigma)**2),3861.62,3865.47,Y,7.38)
 rule(t,x,base-6,x,base+14,3863.82,3864.66,W,3.91)
 at('cl.0',x,base+52,51,t,3864.02,3864.98)
}
function gaussian(t){
 const u=E(t,3853.26,3858.21)
 const y=401-214*u
 const m=E(t,3843.74,3847.85)
 at('eb.pw',mix(1644,291,m),mix(552,y,m),70+m*5)
 arrowPath(t,[[480,y],[535,y-35],[598,y-35],[651,y]],3847.24,3848.97,Y,4.06,17)
 ratio(t,mix(1649,864,m),mix(223,y,m),88-2*m,2,[[3796.25,3797.83],[3797.91,3801.39],[3801.58,3802.15],[3802.16,3802.93]])
 row(t,1413,185,84,[
  ['eg.EW',3853.71,3855.27],['cl.eq',3855.29,3855.92,.26],
  ['dr.half',3855.92,3856.89,.25],['eb.w2',3856.8,3858.53,.15]
 ])
 const p=row(t,1381,409,76,[
   ['eb.P0',3858.73,3860.44],['eg.order',3860.44,3861.12,.237],
   ['eb.Normal',3861.17,3863.42,.236],['cl.L',3863.32,3863.96,.044],
   ['cl.0',3863.94,3864.64,.036],['cl.comma',3864.64,3865.36,.037],
   ['eb.sig',3865.78,3868.84,.22],['cl.R',3868.94,3869.46,.067]
 ])
 const z=row(t,1428,651,92,[
   ['eb.sig',3868.73,3870.65],['cl.eq',3870.61,3871.58,.236],
   ['eb.var',3871.64,3873.41,.24]
 ])
 wrap(t,1428,651,463,226,3873.6,3875.03,C)
 const r=win(t,3879.76,3885.59,.97)
 underline(t,z[2].x,752,118,3880.04,3881.51,C,4.38,r)
 density(t)
}
function draw(t){
 const pre=t=>enter(t,3689.91,3692.55,E0.draw,learning,1)
 if(t<=3842.74)return pre(t)
 prior(t)
}
module.exports={init,draw,posterior,objective,ratio,learning,gaussian}
