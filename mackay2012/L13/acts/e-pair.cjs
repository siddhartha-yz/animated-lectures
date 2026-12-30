// The same Gaussian in pp.68–70. Gallery view and the board use a
// single position space; zooming never rescales a step independently.
const S=require('./ink.cjs'),P=require('./d-plot.cjs'),D=require('./d-runs.cjs'),M=require('./e-points.cjs'),A=require('./e-first.cjs')
const {c,W,K,G,C,Y,V,O,R,E,win,scope,letters,mark,along,clamp,mix,disk,ring,line,stroke,slip,slant,hand,ink,curve,tip,rgb,local}=S
const {frame,path,contour,axes,interpol,progress}=P
const data={e08:'-0.8',e06:'-0.6',e04:'-0.4',e02:'-0.2'}
const left=518,right=1430,h=376,size=661
const methods=['Gibbs sampling','Adler’s overrelaxation']
function label(j,f,t,a,b,u=1){
 letters(methods[j],f.x,829,j?56:57,j?R:O,t,a,b,u)
}
function crop(f,fn){
 c.save();A.rect(f);fn();c.restore()
}
function zoom(f,g,col=C,u=1){
 // Connect only the diagonally opposed zoom boxes. No frame surrounding
 // the main graph beyond the coordinate axes in the original.
 let [x,y]=f([-g.l,-g.l]),s=f.k*g.w
 P.square([x+s/2,y-s/2],col,s,u,2.73)
 along(x+s,y-s,g.X,g.Y-g.s,u,col,2.22,.74)
 along(x+s,y,g.X,g.Y,u,col,2.22,.74)
 P.square([g.x,g.y],col,g.s,u,2.73)
}
function at(t){
 const center=E(t,3647.57,3650.83)
 const move=E(t,3657.6,3661.69)
 return frame(mix(right,960,center)+(left-960)*move,h,size)
}
function hmc(t){
 const u=1-E(t,3646.08,3647.57),v=E(t,3639.46,3643.78)
 if(v>.001&&u>.001)scope(u*v,()=>{
   c.save();c.beginPath();c.rect(960,0,960,889);c.clip()
   D.match(3435.53)
   c.restore()
 })
 const f=at(t)
 const q=E(t,3646.02,3647.5)
 if(q>.001)scope(q,()=>{
    axes(f);contour(f,1,G)
    A.gibbs(f,E(t,3647.63,3651.51))
    label(0,f,t,3647.45,3649.49)
 })
}
function magnify(t){
 const f=at(t)
 const v=win(t,3659.11,3684.84,1.85)
 if(v<.001)return
 // The narrow width is common to both conditionals. Inset centred on
 // the intersection of the axes, just below the orange sample cluster.
 const g=frame(right,435,638,.392,.392,.196)
 scope(v,()=>{
   const U=E(t,3675.44,3677.93)
   scope(1-U,()=>zoom(f,g,W,E(t,3659.18,3660.95)))
   scope(U,()=>P.square([g.x,g.y],W,g.s,1,2.73))
   crop(g,()=>{
      contour(g,1,G,5.54)
      A.gibbs(g,1,4.08)
   })
   const z=E(t,3661.96,3664.13)
   const q=E(t,3664.77,3666.45)
   const x=g.x,y=g.y
   const highlight=1-E(t,3671.87,3674.82)
   along(g.X,y,g.X+g.s,y,z,C,3.65,highlight*.92)
   along(x,g.Y,x,g.Y-g.s,q,Y,3.65,highlight*.92)
   const gap=g.k*.06315
   for(let d of [-1,1]){
     along(x,y,x+d*gap,y,z,C,6.75,highlight,19.36)
     along(x,y,x,y+d*gap,q,Y,6.75,highlight,19.36)
   }
   disk(x,y,8.47,W,highlight*z)
   const end=E(t,3672.21,3675.18)
   if(end>0){
      const [u,v]=g([-.062,-.062])
      for(let d of [-1,1])along(u,v,u+d*gap*.5,v+d*gap*.5,end,C,5.88,1,16)
      mark('jSmall',u-72,v-96,69,t,3680.81,3681.64)
   }
 })
}
function length(t){
 const f=at(t)
 const a=win(t,3677.08,3685.25,1.62)
 if(a>0)scope(a,()=>{
    const [x,y]=f([-.91,-.91]),[u,v]=f([.91,.91])
    along(x+36,y+36,u+36,v+36,E(t,3677.13,3679.55),O,4.55)
    for(let [p,q] of [[x,y],[u,v]])along(p+25,q+25,p+47,q+47,E(t,3677.22,3679.66),O,4.67)
    mark('jL',f.x+116,f.y+107,74,t,3679.33,3680.25)
 })
 const q=win(t,3685.53,3695.35,1.18)
 if(q>.001)scope(q,()=>{
    const x=1410,y=428
    mark('jLeft',x-97,y,113,t,3686.12,3687.52)
    mark('jL',x,y-63,94,t,3687.54,3688.21)
    along(x-63,y,x+63,y,E(t,3688.21,3688.44),W,5)
    mark('jSmall',x,y+65,104,t,3688.41,3688.97)
    mark('jRight',x+97,y,113,t,3688.8,3689.27)
    mark('jSq',x+155,y-117,77,t,3689.11,3689.72)
 })
}
function sampling(t){
 hmc(t)
 if(t>=3659.11)magnify(t)
 if(t>=3677.08)length(t)
}
function full(f,q=1){
 axes(f);contour(f,1,G,4.61);path(f,M.red,q,R,4.17)
}
function pair(t){
 const f=frame(left,h,size),g=frame(right,h,size)
 axes(f);contour(f,1,G);A.gibbs(f);label(0,f,t,3647.45,3649.49)
 full(g);label(1,g,t,3693.57,3695.97)
}
const steps=M.yellow[0].slice(1)
function move(t,f,v,appear,pen=Y,r=11.65,width=6.31){
 if(appear<.001)return
 path(f,steps,v/(steps.length-1),pen,width)
 const pt=interpol(steps,v)
 const pos=f(pt)
 disk(...pos,r+3.23,K,appear)
 disk(...pos,r,W,appear)
}
function opposite(t){
 const z=E(t,3706.68,3709.85)
 const s=E(t,3695.36,3698.13)
 const f=frame(right,h,size,mix(.292,2.2,z),mix(.292,2.2,z),mix(1.054,1.1,z))
 label(1,f,t,3693.57,3695.97)
 if(s<.001)return
 scope(s,()=>{
   crop(f,()=>{
     contour(f,1,G,4.61)
     const v=progress(t,[3699.3,3704.68],1.73)
     scope(1-z,()=>move(t,f,v,E(t,3697.43,3698.5)))
     let k=E(t,3707.92,3709.42)
     const n=k*(.075+.925*E(t,3709.57,3715.24))
     path(f,M.red,n,R,4.17)
   })
   axes(f,E(t,3708.47,3709.95))
 })
}
function zoomTicks(f,v){
 if(v<=.001)return
 const ids=['gLow','e08','e06','e04','e02','zero']
 for(let j=0;j<6;j++){
   const [x,y]=f([-.2*(5-j),-.2*(5-j)])
   along(x,f.Y,x,f.Y+10,1,W,3,v)
   along(f.X,y,f.X-10,y,1,W,3,v)
   mark(ids[j],x,f.Y+44,37,1,-1,0,v)
   mark(ids[j],f.X-48,y,37,1,-1,0,v)
 }
}
function focused(t){
 const a=E(t,3715.65,3718.94)
 const v=E(t,3722.76,3726.3)
 const close=E(t,3756.41,3760.51)
 const amount=a*(1-close)
 const size0=size+19*amount
 const x=mix(right,mix(960,left,v),amount)
 const f=frame(x,h,size0,2.2-amount)
 if(!a||close){
    const g=frame(left,h,size),k=1-E(t,3715.61,3717.51)+E(t,3759.26,3760.51)
    scope(k,()=>{axes(g);contour(g,1,G);A.gibbs(g);label(0,g,t,3647,3650)})
 }else if(a<1){
    const g=frame(left,h,size)
    scope(1-E(t,3715.61,3717.51),()=>{axes(g);contour(g,1,G);A.gibbs(g);label(0,g,t,3647,3650)})
 }
 const old=1-E(amount,0,.14)
 if(old>.001)axes(f,1,old)
 const primary=1-old
 if(primary>.001)scope(primary,()=>{
    line(f.X,f.Y,f.X+f.s,f.Y,W,3.3)
    line(f.X,f.Y,f.X,f.Y-f.s,W,3.3)
    zoomTicks(f,E(amount,.78,1))
 })
 crop(f,()=>{
    contour(f,1,G,4.61)
    path(f,M.red,1,R,4.17)
    const q=E(t,3717.21,3719.14)*(1-E(t,3754.73,3757.27))
    for(let a of M.yellow)path(f,a,1,Y,3.36,q)
 })
 label(1,f,t,3693.57,3695.97)
 if(t<3724.44||t>=3756.51)return
 const g=frame(right,383,636,.545,.545,1.043)
 const k=win(t,3724.46,3756.51,1.43)
 scope(k,()=>{
   zoom(f,g,W,E(t,3724.46,3725.76))
   crop(g,()=>{
      contour(g,1,G,5.78)
      const pace=[3734.12,3739.33,3742.15,3742.74,3743.11,3743.48,3744.19,3744.82]
      let n=0
      for(let i=0;i<pace.length;i++)n+=E(t,pace[i],pace[i]+[1.91,1.43,.5,.31,.31,.37,.6,.67][i])
      move(t,g,n,E(t,3726.49,3727.56))
      if(t>=3745.85){
        const q=E(t,3745.85,3749.8)
        path(g,M.spine.slice(0,5),q,R,5.76)
        for(let j=0;j<=4;j++)disk(...g(M.spine[j]),10.13,R,clamp(q*5-j))
      }
   })
 })
}
function scene(t){
 if(t<3715.61)sampling(t)
 if(t>3692&&t<3715.61)opposite(t)
 if(t>=3715.61&&t<3760.51)focused(t)
 if(t>=3760.51)pair(t)
}
module.exports={data,scene,pair,label,methods,full}
