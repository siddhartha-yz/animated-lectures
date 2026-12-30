// From the side-by-side comparison to Adler's chalk diagrams, p.67.
const S=require('./ink.cjs'),P=require('./d-plot.cjs'),D=require('./d-runs.cjs'),M=require('./e-points.cjs')
const {c,W,K,G,C,Y,V,O,R,E,win,scope,letters,mark,along,clamp,mix,disk,ring,line,stroke,slip,slant,hand,ink,curve,tip,rgb}=S
const data={eP:['p',C],eFirst:['x_1',C],eSecond:['x_2',Y]}
function gibbs(f,q=1,w=4.25){
 for(let j=0;j<M.g.length;j++)P.path(f,M.g[j],clamp(q*M.g.length-j),O,w)
}
function rect(f){
 c.beginPath();c.rect(f.X,f.Y-f.s,f.s,f.s);c.clip()
}
function cut(f,pt,q,u,both=false){
 if(q<=.001)return
 const [x,y]=f(pt)
 scope(q,()=>{
   const a=both?1:1-u,b=both?1:u
   if(a>0){
     along(f.X,y,f.X+f.s,y,1,C,4.5,a)
   }
   if(b>0){
     along(x,f.Y,x,f.Y-f.s,1,Y,4.5,b)
   }
   disk(x,y,11.35,W)
 })
}
function intr(t){
 const p=E(t,3460.33,3462.86)
 const f=P.frame(518,376,661)
 if(p<1){
    scope(1-p,()=>{
       c.save();c.beginPath();c.rect(947,0,972,890);c.clip();D.match(t);c.restore()
       letters('Metropolis',518,829,57,P.blue)
    })
 }
 P.axes(f)
 P.contour(f,1,rgb(P.burn,G,p),4.35)
 scope(1-p,()=>P.blueTrace(3349.89,f,false))
 gibbs(f,E(t,3467.36,3473.48))
 let shift=E(t,3468.31,3471.02),x=1391
 letters('Overrelaxation',x,429-246*shift,82-8*shift,C,t,3462.62,3465.17,1-E(t,3496.63,3499.92))
 letters('Gibbs sampling',x,409-181*E(t,3497.52,3501.24),62,W,t,3470.16,3472.11)
 scope(win(t,3474.09,3483.42,1.36),()=>hand('no parameters',x,592,.91,t,3474.15,3478.04,Y))
 const place=M.g[0][1]
 cut(f,place,win(t,3478.26,3482.73,1.25),E(t,3480.21,3480.99))
 let q=win(t,3483.31,3489.81,1.16)
 mark('eP',x-50,582,98,t,3483.71,3484.89,q)
 mark('Q',x+54,582,88,t,3485.51,3487.15,q)
 letters('Adler',x,603,63,Y,t,3490.24,3491.79,1-E(t,3496.63,3499.62))
 slant(x,244,441,t,3492.44,3493.66,C,win(t,3492.45,3497.17,.66))
 if(t<3498)return
 // The two possible axis directions from the Gibbs example. Show each
 // conditional in turn rather than claiming another realised draw.
 const u=E(t,3508.31,3510.86)
 const z=E(t,3502.75,3504.64)
 cut(f,place,z,u)
 const yy=625,v=1342
 for(let j of [0,1]){
   let a=j?E(u,.45,1):1-E(u,0,.55)
   if(!a)continue
   scope(a,()=>{
     const col=j?Y:C
     let b=E(t,3503.35,3505.96)
     along(1052,yy,1631,yy,z,W,3.81,1,17)
     mark(j?'eSecond':'eFirst',1703,yy,64,t,j?3508.22:3504.34,j?3509.93:3505.66)
     if(b>0){
       c.beginPath()
       for(let i=0;i<=126;i++){
         let dx=(i*b/126-.5)*518
         c.lineTo(v+dx,yy-239*Math.exp(-.5*(dx/71.7)**2))
       }
       stroke(col,5.28)
     }
   })
 }
}
// The long contour is traced from the chalk, not a fitted Gaussian.
const bean='M1278 639 C1200 634 1181 493 1228 344 C1270 211 1348 134 1469 132 C1582 131 1650 223 1569 288 C1514 333 1442 331 1398 365 C1323 421 1340 488 1338 556 C1337 617 1314 639 1278 639'
const x0=1290,slice=341
function axes(t){
 along(931,632,1665,632,E(t,3521.67,3522.19),W,3.8)
 along(1084,750,1084,160,E(t,3521.82,3522.31),W,3.9)
 ink(bean,G,5.53,E(t,3522.06,3523.69))
 along(970,slice,1780,slice,E(t,3524.18,3524.96),C,4.29)
 disk(x0,slice,12.25*E(t,3541.43,3542.06),W)
}
function density(u,centre,sigma,hue,dashed=false){
 if(u<.001)return
 c.save()
 c.beginPath()
 const h=278*100/sigma
 for(let i=0;i<=226;i++){
   const dx=(i/226*u-.5)*7.24*sigma
   c.lineTo(centre+dx,633-h*Math.exp(-.5*(dx/sigma)**2))
 }
 if(dashed)c.setLineDash([19,14])
 stroke(hue,5.94)
 c.restore()
}
function lines(t){
 const ax=E(t,3517.74,3519.69)
 along(81,633,872,633,ax,W,4.03,1,21)
 density(E(t,3527.4,3529.71),469,100,C)
 along(342,662,342,458,E(t,3539.17,3540.58),W,4.85)
 const move=win(t,3527.84,3532.78,1.28)
 if(move>0){
   // Carry the same horizontal cut across to the horizontal conditional.
   const u=E(t,3527.99,3530.78)
   along(mix(1174,297,u),mix(slice,633,u),mix(1481,630,u),mix(slice,633,u),1,C,5.8,move)
 }
 const redraw=win(t,3565.41,3576.88,1.25)+win(t,3576.88,3582.25,.51)
 const cover=E(t,3565.41,3566.89)-E(t,3569.64,3571.87)+E(t,3576.07,3577.4)-E(t,3578.02,3579.58)
 const squeeze=E(t,3570.05,3570.91)-E(t,3576.06,3577.21)+E(t,3577.46,3578.12)
 const flip=E(t,3570.86,3572.09)-E(t,3576.06,3577.21)+E(t,3578,3579.33)
 scope(1-clamp(cover),()=>density(E(t,3550.01,3552.49),561.6,68.44,Y,true))
 if(redraw>0){
   // The two replays merely move and narrow the overlaid chalk curve.
   // Keep the area of the Gaussian the same as the standard one.
   const width=100-31.56*squeeze
   const taper=1-E(t,3572.43,3574.38)+E(t,3576.22,3577.36)-E(t,3579.63,3581.39)
   scope(redraw*taper,()=>density(1,469+92.6*flip,width,Y))
 }
 const arc=[[327,409],[333,269],[407,125],[544,204]]
 const a=E(t,3552.67,3553.98)
 curve(arc,W,4.56,1,a)
 if(a>.6)tip(arc,W,19,(a-.6)/.4,a)
}
function script(t){
 const rise=E(t,3853.11,3856.9)
 const y=600-rise*76
 letters('Adler’s overrelaxation',571,y,69,C,t,3584.38,3592.72)
 letters('for conditional distributions that are',902,y+129,60,W,t,3593.36,3604.61)
 letters('Gaussians.',1548,y+129,63,Y,t,3604.66,3609.1)
 slant(1548,y+182,253,t,3612.37,3613.71,Y,win(t,3611.88,3617.51,1.39))
 slant(571,y+57,619,t,3632.42,3633.84,C,win(t,3632.31,3636.49,.69))
}
function board(t){
 const up=E(t,3580.71,3584.91)
 const erase=E(t,3868.21,3873.4)
 const show=1-erase
 if(show<=.001)return
 scope(show,()=>{
   const lift=E(t,3853.11,3856.9)
   const y=mix(440,252,up)-37*lift
   slip(960,y,1-.316*up-.12*lift,()=>{
      lines(t);axes(t)
      const q=win(t,3622.23,3624.97,.7)
      along(968,slice,1780,slice,E(t,3622.23,3623.46),Y,6.05,q)
      ink(bean,Y,6.83,E(t,3624.66,3626.08),win(t,3624.51,3629.17,1.07))
   })
   script(t)
 })
}
function scene(t){
 if(t<3522.2){
  scope(1-E(t,3515.66,3519.22),()=>intr(t))
  if(t>3515.66)letters('Gibbs sampling',1391,228,62,W,1,0,1,E(t,3515.66,3519.22)*(1-E(t,3519.78,3522.12)))
 }
 if(t>3517.62&&t<3648.35){
   const v=E(t,3635.18,3640.3)
   scope(1-E(t,3644.88,3647.23),()=>slip(960-474*v,440,1-.486*v,()=>board(t)))
 }
}
module.exports={data,scene,gibbs,rect,cut,board}
