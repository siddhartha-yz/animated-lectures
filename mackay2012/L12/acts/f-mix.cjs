// One set of thirteen observations, initially assigned at random. The failures
// at 4505 and 4512 are reflected on the canvas as well as in the soundtrack.
const {c,W,C,G,V,R,Y,T,K,M,load,mark,row,letters,label,scope,stroke,ink,along,line,
       rgb,mix,E,win,ramp,clamp,ring,fly,disk,slant}=require('./ink.cjs')
const a=require('./f-chart.cjs')
const {curves,predictions}=require('./f-curves.cjs')
const {clause}=require('./e-location.cjs')
const note=require('./notation.cjs')
const O='#FF8A3D',L='#FFE454',D='#48CCFF',S='#CA85FF'
const y0=568
const mu=x=>(x-229.6)*3/430.4-.5,sig=h=>32.91/h
// Hold the equal-width pair actually shown at 4794.44 as it is discussed.
const states=curves.filter(d=>d[0]<=4794.44||d[0]>4802).map(([b,x,u,y,v,bits],j)=>j?[b,mu(x),sig(u),mu(y),sig(v),bits]:[b,1.1,.9,1.4,1,bits])
async function init(){
 await note.init()
 await load({fMean:[M`\mu`,T],fSd:[M`\sigma`,V],fC:[M`\mathbf c`,C],fAlt:[M`\longleftrightarrow`,W],
   fMore:[M`?`,W]})
}
function info(t){
 const i=Math.max(0,states.findLastIndex(q=>q[0]<=t))
 const q=states[i],r=i?states[i-1]:q
 const span=i===1?1.62:i===2?1.05:t>4676?.49:.295
 const p=E(t,q[0],q[0]+span)
 const [m,s,n,u]=[1,2,3,4].map(j=>mix(r[j],q[j],p))
 const first=x=>a.bell(x,m,s),second=x=>a.bell(x,n,u)
 return {m,s,n,u,p,bits:q[5],prev:r[5],first,second,i}
}
function data(t,m,delta,stepping=1,active=1){
 const count=a.thirteen.length
 const focus=win(t,4547.23,4549.48,.41)
 const y=m.y+delta
 a.stars(m,a.thirteen,{r:7.55+focus*.52,dy:delta,col:D,width:3.4+.26*focus})
 letters('Data',155,y,42,D,t,4499.92,4501.97,active)
}
function assignments(t,m,state,draw,visible=1){
 const {bits,prev,p}=state
 const ref=win(t,4550.91,4557.44,.73)+win(t,4603.65,4606.74,.83)
 const r=win(t,4653.18,4656.21,.61)+win(t,4664.46,4669.38,.74)
 const z=win(t,4659.11,4663.68,.94)+win(t,4762.62,4767.31,.86)
 const figure=(x,y,who,q)=>{
   if(q<.001)return
   const weight=who==='1'?r:z
   const d=5.99+1.94*weight
   if(who==='1'){
      c.save()
      c.fillStyle=O
      c.fillRect(x-d*q,y-d*q,2*d*q,2*d*q)
      c.restore()
   }else ring(x,y,6.05+weight*1.17,L,2.93+.71*weight,1,q)
 }
 scope(visible,()=>{
   a.thirteen.forEach((x,i)=>{
     const xx=m.X(x),k=E(draw,.68*i/13,.32+.68*i/13)
     const fy=bits[i]==='1'?683:758
     const fy0=prev[i]==='1'?683:758
     const a0=prev[i]===bits[i]?1:p
     const y=mix(fy0,fy,a0)
     if(ref>0)along(xx,822,xx,y+13,ref,bits[i]==='1'?O:L,1.86,.81)
     if(a0<1)figure(xx,y,prev[i],k*(1-a0))
     figure(xx,y,bits[i],k*a0)
   })
 })
}
function controls(t,m,state){
 const {m:u,s,n:v,u:d,first,second}=state
 const join=win(t,4540.61,4547.53,.61)
 if(join>.001){
   const w=mix(-.34,2.32,E(t,4540.61,4547.21))
   const x=m.X(w)
   const h=32.91*3.18
   const y=m.y-h*first(w)
   along(x,m.y,x,y,1,O,6.09,join)
   along(x,y,x,y-h*second(w),1,L,6.09,join)
 }
 if(t<4625||t>4649.17)return
 // Responsibility of each observed x. The two components have equal priors.
 // Draw the fractions directly below the measured likelihoods for this step.
 const r=win(t,4627.68,4649.16,.72)
 const q=E(t,4627.73,4632.24)
 const flip=E(t,4642.64,4646.84)
 scope(r,()=>{
    a.thirteen.forEach((x,i)=>{
       const a0=first(x),b0=second(x)
       const f=a0/(a0+b0)
       const y=585,h=65
       const g=E(q,i*.63/13,i*.63/13+.37)
       const len=(4.21+1.07*E(flip,i*.65/13,i*.65/13+.33))*g
       const xx=m.X(x)
       c.fillStyle=O;c.fillRect(xx-len,y,2*len,h*f)
       c.fillStyle=L;c.fillRect(xx-len,y+h*f,2*len,h*(1-f))
    })
 })
}
function caption(t,x,y,left='Current',right='hypothesis'){
 letters(left,x,y-26,37,W,t,4501.18,4502.38)
 letters(right,x,y+26,37,W,t,4502.16,4503.61)
}
function sum(t,m,state,scale=3.18,fail=false){
 const {m:u,s,n:v,u:d,first,second}=state
 const born=fail?4504.95:4522.74
 const growth=E(t,born,born+.74)
 const k=scale*32.91
 const orange=win(t,4538.43,4540.71,.6)+win(t,4664.21,4669.51,.64)
 const yellow=win(t,4537.31,4539.41,.51)+win(t,4658.8,4663.83,.81)
 const mixture=win(t,4542.19,4547.46,.77)+win(t,4730.71,4734.49,.62)
 const bars=win(t,4534.63,4536.91,.42)+win(t,4606.28,4609.42,.57)+win(t,4616.21,4619.71,.82)
 const relevance=1-.31*win(t,4735.51,4757.41,1.52)
 scope(relevance,()=>{
    a.gaussian(m,u,s,O,k,fail?0:growth,growth,5.24+2.04*orange,bars)
    a.gaussian(m,v,d,L,k,fail?0:growth,growth,5.24+2.04*yellow,bars)
    if(fail)return
    a.series(m,x=>k*(first(x)+second(x)),S,5.49+1.93*mixture,E(t,born+.16,born+.84))
 })
 if(!fail)controls(t,m,state)
}
function key(t){
 const a=predictions.findLastIndex(s=>s[0]<=t)
 if(a<0)return null
 const left=predictions[a],right=predictions[a+1]||left
 const v=a===predictions.length-1?0:E(t,left[0],right[0])
 return left[1].map((k,j)=>mix(k,right[1][j],v))
}
function forecast(t,m,scale){
 const ys=key(t)
 if(!ys)return
 const r=win(t,4727.62,4757.61,1.63)
 const active=1-E(t,4816.98,4820.26)
 const h=x=>{
   const p=clamp((x+.5)/3)*60,j=Math.min(59,Math.floor(p))
   const v=p-j,a=ys[j],b=ys[j+1],c=ys[Math.max(0,j-1)],d=ys[Math.min(60,j+2)]
   const arc=(b-c)*.5,e=(d-a)*.5
   return scale*(a+v*(arc+v*(3*(b-a)-2*arc-e+v*(2*(a-b)+arc+e))))
 }
 a.series(m,h,G,5.51+r*1.84,E(t,4672.56,4673.21))
 const y=411
 if(r>.001)scope(r,()=>{
   letters('Average',155,220,42,G,t,4730.53,4732.94)
   const v=E(t,4737.81,4740.56)
   letters('prediction',155,277,39,G,t,4739.13,4741.97)
   along(95,247,209,247,v,G,2.75)
 })
 const w=win(t,4750.89,4754.98,.54),z=win(t,4754.49,4756.98,.51)
 for(let j=0;j<2;j++){
   const x=j?1.29:.13
   const u=j?z:w
   if(u<.001)continue
   const px=m.X(x),py=m.y-h(x)
   fly([[px-80,py-97],[px-42,py-98],[px-13,py-56],[px,py-15]],u,G,4.1,18,u)
 }
}
function rules(t){
 if(t<4558.13||t>4595.45)return
 const s=E(t,4574.2,4577.76)
 const left=mix(739,490,s),right=mix(1180,1425,s)
 const y=mix(171,92,s)
 scope(1-E(t,4591.83,4595.38),()=>{
   letters('Assign',right,y,62,C,t,4561.04,4564.24)
   letters('Update',left,y,62,T,t,4564.81,4567.89)
   const x0=739,x1=1180
   fly([[x0+93,139],[837,67],[1093,65],[x1-95,139]],E(t,4565.24,4568.38),W,3.35,16,1-s)
   fly([[x1-95,212],[1086,272],[837,272],[x0+93,212]],E(t,4567.68,4569.87),W,3.35,16,1-s)
   scope(1-s,()=>{
      clause(t,521,326,48,[['Soft',4568.11,4568.85],['@fK',4568.82,4569.24],['-means',4569.18,4569.91,W,0]])
      letters('Gibbs sampling',1359,326,49,Y,t,4572.67,4574.99)
   })
   if(s>.001)scope(s,()=>{
     row(t,490,205,60,[['f1n',4575.51,4576.45],['fsim',4576.23,4576.91],
          ['fP',4576.62,4577.01],['fleft',4576.83,4577.16],['f1',4576.97,4577.49],
          ['fbar',4577.34,4577.68],['f2t',4577.58,4578.25],['fright',4578.04,4578.47]])
     row(t,1425,205,60,[['f2n',4578.19,4578.94],['fsim',4578.73,4579.16],
          ['fP',4579.04,4579.37],['fleft',4579.21,4579.56],['f2',4579.47,4579.96],
          ['fbar',4579.72,4580.13],['f1n',4579.98,4580.65],['fright',4580.52,4580.89]])
     row(t,490,327,61,[['dMu0',4580.12,4581.17],['dComma',4581,4581.41],['dsigma',4581.29,4582.7]])
     mark('dCc',1425,327,61,t,4583.92,4585.57)
     slant(right,145,152,t,4586.76,4587.72,C,1-E(t,4589.19,4590.33))
     slant(left,145,185,t,4587.97,4589.31,T,1-E(t,4590.09,4591.46))
   })
 })
}
function hint(t){
 if(t>4601&&t<4649){
   const u=win(t,4601.07,4624.56,.81)
   scope(u,()=>{
     letters('Update',960,83,58,T,t,4605.83,4607.78)
     for(let i=0;i<2;i++){
       const x=i?1345:519,b=i?4616.29:4606.36
       const q=E(t,b,b+.86)
       for(let j=0;j<3;j++){
          const r=69-18*j
          c.beginPath()
          c.ellipse(x,137+11*j,r*1.33*q,r*.91*q,0,0,Math.PI*2)
          stroke(W,2.5,q)
       }
       if(i)along(x-23,64,x-23,215,E(t,4616.93,4617.86),V,4.5)
       else along(x-121,132,x+121,132,E(t,4607.39,4608.28),C,4.5)
       if(i)mark('fGa',x-23,256,53,t,4618.09,4619.38)
       else mark('fNormal',x+165,132,53,t,4609.18,4610.68)
     }
   })
   scope(win(t,4625.08,4649.17,1.11),()=>{
     letters('Assign',960,63,55,C,t,4625.23,4627.5)
     letters('responsibilities',960,148,51,W,t,4628.09,4631.18)
     slant(960,190,365,t,4635.77,4637.84,C,1-E(t,4640.64,4642.36))
   })
 }
 if(t>4757&&t<4795){
   const left=win(t,4768.54,4795.21,.96)
   const right=win(t,4762.67,4795.21,.96)
   letters('Mr. Orange',577,86,55,O,t,4769.67,4771.19,left)
   letters('Mr. Yellow',1343,86,55,L,t,4762.76,4764.36,right)
   scope(left,()=>{
      along(807,67,1111,67,E(t,4771.56,4772.81),W,3.33,1,16)
      along(1111,95,807,95,E(t,4772.56,4773.67),W,3.33,1,16)
      mark('fMore',960,145,44,t,4773.2,4774.34)
   })
 }
}
function draw(t){
 const fail=t<4511.99
 const phase=fail?E(t,4499.39,4500.02)*(1-E(t,4511.36,4511.73)):E(t,4521.39,4521.75)
 if(phase<.001)return
 const state=info(t)
 const start=fail?4500.49:4521.72
 const settle=E(t,start,start+1.07)
 const base=mix(794,y0,settle)+226*E(t,4510.31,4511.42)*(fail?1:0)
 const m=a.coords(255,base,1368)
 const scale=mix(3.18,1.56,E(t,4666.26,4670))
 scope(phase,()=>{
   a.graph(m)
   scope(fail?1-E(t,4511.03,4511.57):1,()=>data(t,m,844-base,1,E(t,start+.13,start+1.68)))
   const shown=fail?1-E(t,4510.06,4510.78):1
   scope(shown*E(t,start,start+.67),()=>caption(t,145,470))
   const from=fail?4505.01:4522.66
   scope(shown,()=>{
     assignments(t,m,state,ramp(t,from,from+.91))
     sum(t,m,state,scale,fail)
   })
   if(t>4672.44)forecast(t,m,scale)
   if(t>4558.04)rules(t)
   hint(t)
 })
}
module.exports={init,draw,info,forecast,assignments,sum}
