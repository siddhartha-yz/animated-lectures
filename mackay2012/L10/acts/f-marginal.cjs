'use strict'
// pp.65–68. Follow one lattice in the seventh pancake back down into
// the stack. The two peaks after the sum interchange under reflection.
const {c,E,win,mix,scope,math,load,at,row,rule,line,disk,stroke,letters,label,ink,rgb,curve,tip,underline,C,G,Y,R,W,L,T,B,O}=require('./chalk.cjs')
const A=require('./e-stack.cjs'),J=require('./e-mesh.cjs'),D=require('./e-decay.cjs'),H=require('./f-contours.cjs')
const S=require('./e-sheets.cjs'),M=require('./window.cjs'),P=require('./d-prior.cjs')
const {third}=D,{K}=require('./e-colours.cjs')
async function init(){
 await load({
  'fm.32x':['32',Y],'fm.32y':['32',O],'fm.about':math`\simeq`,
  'fm.n':[math`256\,000`,C],'fm.1000':[math`1\,000`,C],
  'fm.sample':[math`P(\{x\}\mid\lambda_1,\lambda_2,\mathbf{k})`,W],
  'fm.marg':[math`P(\{x\}\mid\lambda_1,\lambda_2)`,W],
  'fm.sigma':[math`\frac{1}{256}\sum_{\mathbf{k}}`,K],
  'fm.small':[math`\lambda_1<\lambda_2`,Y],'fm.big':[math`\lambda_1>\lambda_2`,O],
  'fm.same':[math`\lambda_1=\lambda_2`,W],
 })
}
function grid(t){
 const m=E(t,3823.32,3827.79),back=E(t,3848.7,3852.29)
 const open=m*(1-back)
 if(open<.001)return
 const x=mix(1462,542,open),y=mix(218.5,473,open)
 const p=J.camera({x,y,w:mix(439,426,open),h:mix(66,426,open),z:0,theta:.592*(1-open)})
 J.edge(p,{col:C,width:3.44})
 const v=E(t,3825.11,3828.29),w=E(t,3828.31,3830.89)
 const focus=win(t,3838.83,3848.77,1.69)
 const gridPos=j=>.91*(j/31-.5)
 for(let j=0;j<32;j++){
   const a=gridPos(j)
   const u=E(v,j/72,.55+j/72),z=E(w,j/72,.55+j/72)
   if(u>.001)line(...p(a,-.455),...p(a,-.455+.91*u),'#2A90B8',1.66,open)
   if(z>.001)line(...p(-.455,a),...p(-.455+.91*z,a),'#2A90B8',1.66,open)
 }
 if(w>.001){
  c.beginPath()
  for(let j=0;j<32;j++){
   const r=2.1*E(w,j/72,.55+j/72)
   if(r<.01)continue
   for(let i=0;i<32;i++){
    const [x,y]=p(gridPos(i),gridPos(j))
    c.moveTo(x-0.2,y);c.lineTo(x+0.2,y)
   }
  }
  stroke('#7AEAFF',3.44,open)
 }
 const show=1-E(t,3837.74,3839.36)
 M.bracket(t,340,213,404,3828.54,3829.81,Y,show)
 at('fm.32x',542,178,49,t,3829.07,3829.77,show)
 c.save();c.translate(287,473);c.rotate(-Math.PI/2);c.translate(-542,-213)
 M.bracket(t,340,213,404,3829.82,3830.64,O,show)
 c.restore()
 at('fm.32y',229,473,49,t,3830.21,3830.94,show)
 scope(show,()=>row(t,542,755,53,[['fm.about',3830.83,3831.36],['fm.1000',3831.25,3832.49]],.21))
 if(focus>.001){
  const f=third.data[7],arr=f.bits,idx=f.z.indexOf(f.peak)
  const [xx,yy]=p(gridPos(idx%32),gridPos(Math.floor(idx/32)))
  const e=gridPos(0),l=p(e,0),b=p(0,e)
  rule(t,xx,b[1]+18,xx,yy,3839.21,3840.42,Y,3.71,focus)
  rule(t,l[0]-19,yy,xx,yy,3840.05,3841.34,O,3.71,focus)
  disk(xx,yy,9.42*focus,W)
  at('ec.a',xx,b[1]+55,46,t,3839.13,3839.89,focus)
  at('ec.b',l[0]-64,yy,46,t,3840.02,3840.81,focus)
  scope(focus,()=>S.bits(t,arr,542,202,49,3839.4,1.94,1))
  at('fm.sample',542,792,59,t,3842.06,3846.52,focus)
 }
}
function layers(t){
 const m=E(t,3819.11,3822.37),g=E(t,3823.32,3827.79)
 if(m<=.0001)return A.board(t)
 if(m<.999)scope(1-m,()=>{
   c.beginPath();c.rect(0,0,1141,880);c.clip();A.board(t)
 })
 const squeeze=E(t,3858.49,3862.39)
 const floors=A.layers(t).floors
 const drawn=1-E(t,3861.05,3862.45)
 if(drawn>.001){
   const pos=floors.map((p,j)=>J.camera({x:mix(p.x,1123,squeeze),
       y:mix(p.y,516,squeeze),w:mix(p.w,804,squeeze),h:mix(p.h,244,squeeze),
       z:mix(p.z,14,squeeze),theta:mix(.592,.531,squeeze)}))
   scope(drawn,()=>A.blobs(t,pos))
 }
 const u=1-E(t,3854.55,3858.34)
 if(u>.001)scope(m*u,()=>{
   A.bracket(t,1)
   const to=E(t,3821.71,3824.45),b=E(t,3847.66,3850.89)
   const x=566,y=96,q=1-b
   const p=row(t,x,y,58,[['el.256',3822.98,3824.19,0,q],['cb.times',3824.21,3824.85,.119,q],['fm.32x',3829.52,3830.04,.143,q],
      ['cb.times',3830.07,3830.42,.13,q],['fm.32y',3830.33,3830.79,.12,q],['fm.about',3833.46,3834.17,.17,q],['fm.n',3834.16,3836.65,.17,q]],.16)
   rule(t,843,385,p[0].x,144,3823.15,3824.67,K,2.95,(1-g)*to,12)
   underline(t,p.at(-1).x,146,p.at(-1).w+9,3839.61,3841.14,C,3.86,win(t,3839.48,3847.81,1.21))
 })
 if(t<3852.41)grid(t)
}
function count(t){
 layers(t)
 if(t<=3850.58)return
 const a=E(t,3859.44,3862.53),b=E(t,3865.95,3868.38)
 const x=mix(428,324,a),y=mix(316,250,a)
 const s=60-6*a
 P.cond(t,x,y,s,'set | L1 , L2',3851.71,3857.22)
 if(t>3857.09){
   scope(1-b,()=>{
    at('cb.eq',x-217,y+161,s,t,3857.54,3858.34)
    at('fm.sigma',x-44,y+161,s,t,3858.37,3860.88)
    at('fm.sample',x+6,y+320,s,t,3859.72,3862.29)
   })
 }
 if(t>=3860.07){
   const z=E(t,3861.42,3865.43)
   const p=J.camera({x:mix(1123,1260,z),y:mix(516,524,z),w:mix(804,779,z),h:mix(244,256,z),z:mix(75,357,z),theta:.531})
   scope(E(t,3861.06,3862.43),()=>{
      J.axes(t,p,3862.34,{zmax:3,exp:-4,alpha:z})
      J.mesh(p,third,{max:3e-4,lift:z,width:1.52})
   })
 }
}
function view(t){
 const a=E(t,3866.61,3870.64),v=E(t,3886.61,3890.06),r=E(t,3890.37,3894.77)
 const p=J.camera({x:mix(mix(1260,1032,a),1247,r),y:mix(524,398,r),w:mix(mix(779,971,a),690,r),h:mix(256+24*v,690,r),
       z:mix(357+26*v,0,r),theta:(.531-1.185*v)*(1-r)})
 H.project(t,p,third,3862.34,r,3,-4,v)
 const xx=mix(mix(324,1010,E(t,3867.36,3870.64)),432,r),yy=mix(mix(250,77,E(t,3866.61,3868.38)),163,r)
 P.cond(t,xx,yy,mix(54,61,a),'set | L1 , L2',0,1)
 if(t<3868.38)scope(1-E(t,3865.95,3868.38),()=>{
   at('cb.eq',107,411,54)
   at('fm.sigma',280,411,54)
   at('fm.sample',330,570,54)
 })
 if(t<3896.02)return
 const cases=[['fm.small',3898.77,3901.94,third.ml],['fm.big',3902.15,3903.34,[third.ml[1],third.ml[0]]]]
 const fade=1-E(t,3905.72,3908.22)
 for(const [j,[k,a,b,vals]] of cases.entries()){
  const col=j?O:Y
  const ux=Math.log(vals[0])/10,uy=Math.log(vals[1])/10
  const q=p(ux,uy),ll=p(-.5,uy),bb=p(ux,-.5)
  const m=win(t,a-.21,j?3908.48:3903.16,.73)
  line(q[0],q[1],bb[0],bb[1],Y,3.67,m)
  line(q[0],q[1],ll[0],ll[1],O,3.67,m)
  disk(...q,8.58*E(t,a,a+.54),W,fade)
  at(k,432,346+140*j,66,t,a,b,fade)
  disk(...q,11.8,col,m)
  line(bb[0],bb[1]-7,bb[0],bb[1]+9,Y,5.39,m)
  line(ll[0]-9,ll[1],ll[0]+9,ll[1],O,5.39,m)
  underline(t,432,393+140*j,269,a+.11,b+.05,col,4.31,m)
 }
 at('fm.same',432,576,65,t,3908.27,3910.19)
 const lt=p(-.5,-.5),rt=p(.5,.5)
 rule(t,...lt,...rt,3910.47,3913.01,W,3.98)
}
function draw(t){if(t<3866.61)return count(t);view(t)}
module.exports={init,draw}
