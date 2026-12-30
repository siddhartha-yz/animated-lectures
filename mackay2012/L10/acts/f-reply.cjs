'use strict'
// The question comes after "thanks". The room microphone still carries
// the end of it. Recall the already computed example, sketch a single
// likelihood, then follow his two names for the theorem in the Saturn story.
const {c,E,win,mix,scope,math,load,at,row,rule,line,disk,stroke,letters,label,ink,rgb,curve,tip,underline,under,C,G,Y,R,W,L,T,B,O}=require('./chalk.cjs')
const {pan}=require('./c-sum.cjs'),D=require('./e-decay.cjs'),M=require('./window.cjs')
const {single}=require('./f-contours.cjs'),{compare}=require('./f-compare.cjs')
const A=require('./f-marginal.cjs'),Q=require('./f-lastset.cjs'),P=require('./d-prior.cjs')
function many(t){
 const source=Math.min(3837.11,3817.03+(t-4421.31)*1.09)
 A.draw(source)
}
function alone(t){
 const progress=E(t,4448.85,4450.27)
 const u=E(t,4457.2,4462.34)
 const tf=4213.39+Math.max(0,t-4444.43)*.925
 if(tf<4218.68)return Q.gallery(tf)
 // Re-sketch the actual likelihood by hand, in the same coordinates as
 // 4220. Do not refit a different example beneath his spoken answer.
 const {x,w,y}=require('./f-evidence.cjs').sample(4222.22)
 const left=355,wide=1227,base=495
 const a=4449.82
 const h=343
 M.axes(t,[left,base,wide+36,h+29],a,a+1.14)
 at('em.ten-7',left-8,base-h-64,39,t,a+.32,a+1.07)
 at('el.like',left+wide*.5,base-h-73,52,t,a+.46,a+1.92)
 at('el.L',left+wide+80,base+25,51,t,a+.63,a+1.45)
 const vis=E(t,a+.28,a+1.67)
 for(let k=0;k<=5;k++){
   const yy=base-h*k/5,xx=left+wide*k/5
   line(left-8,yy,left+6,yy,W,2.48,vis)
   if(k)label(k,left-17,yy,36,W,vis,{align:'right'})
   line(xx,base-7,xx,base+9,W,2.49,vis);label(2*k,xx,base+44,36,W,vis)
 }
 M.trace(t,left,wide,u=>base-h*single.f(u*10)/5e-7,4451.69,4455.18,Y,5.77)
 if(t>=4457.05){
   const sample=E(t,4457.14,4462.08)
   const l0=single.ml
   const v=left+wide*l0/10,p=base-h*single.peak/5e-7
   rule(t,v,p,v,base,4457.16,4459.37,G,3.36,sample)
   disk(v,p,8.59*sample,G)
   at('el.max',v+73,p+17,51,t,4458.37,4459.85)
 }
}
function opinions(t){
 // Both names apply to methods, never to H1 or H2.
 const l=539,r=1391
 letters('other methods',r,294,68,C,t,4467.85,4470.69)
 const phrase='“objective”'
 const q=win(t,4477.56,4488.25,1.27)
 letters(phrase,r,476,84,W,t,4477.06,4479.27)
 letters('Bayesian methods',l,294,68,L,t,4479.02,4480.56)
 letters('“subjective”',l,476,84,W,t,4480.41,4482.18)
 underline(t,r,550,345,4479.41,4480.32,C,3.99,q)
 underline(t,l,550,407,4482.22,4483.48,L,3.99,q)
 at('fs.question',r,677,78,t,4484.94,4486.84)
}
// A banded oblate planet and its tilted annulus. Far arcs disappear
// behind the disk. Near arcs occlude the southern latitudes. No pins
// on the orbit — no observations were supplied in this anecdote.
function planet(x,y,r,p){
 if(p<.001)return
 c.save()
 c.translate(x,y);c.rotate(-.282)
 const h=.896*r
 const rings=[[1.268,.035,'#FEDBA0'],[1.349,.074,'#EDBA78'],[1.508,.201,'#FFF1CA'],[1.655,.064,'#F3D995'],[1.748,.041,'#FFF5C5'],[1.896,.158,'#DDB583'],[2.011,.041,'#FFDA9D']]
 const annulus=(behind)=>{
  const q=E(p,.14,1)
  if(q<.001)return
  for(const [a,w,col] of rings){
   const x=r*a,y=x*.272,start=behind?Math.PI:0
   c.beginPath();c.ellipse(0,0,x,y,0,start,start+Math.PI*q)
   stroke(col,r*w*.67)
  }
 }
 annulus(true)
 c.beginPath();c.ellipse(0,0,r,h,0,0,Math.PI*2)
 c.fillStyle='#000000';c.fill()
 c.beginPath();c.ellipse(0,0,r,h,0,-1.6,-1.6+Math.PI*2*E(p,0,.65))
 stroke('#FFDDA4',3.2)
 scope(E(p,.2,.86),()=>{
  c.beginPath();c.ellipse(0,0,r,h,0,0,Math.PI*2);c.clip()
  c.fillStyle='#FFE8AF';c.fillRect(-r,-h,2*r,2*h)
  const bands=[[-1,'#C39773'],[-.89,'#E8B979'],[-.73,'#F9D29D'],[-.61,'#EDBD84'],[-.48,'#F4D8A7'],[-.35,'#E1A565'],[-.32,'#FFD593'],[-.24,'#FFE0A4'],[-.06,'#FFF1BF'],[.17,'#F7CF8B'],[.24,'#EFBE7D'],[.34,'#DBA77A'],[.46,'#DEAD7D'],[.52,'#C09276'],[.69,'#DDAC80'],[.81,'#F0BA81']]
  for(const [a,col] of bands){
   const y=a*h
   c.beginPath();c.moveTo(-r,y)
   c.quadraticCurveTo(0,y+r*(.48-.34*a*a),r,y)
   c.lineTo(r,h);c.lineTo(-r,h);c.closePath();c.fillStyle=col;c.fill()
  }
  // A single terminator, without halo.
  c.beginPath();c.moveTo(.27*r,-h)
  c.bezierCurveTo(.95*r,-h*.43,.63*r,h*.53,-.19*r,h)
  c.lineTo(r,h);c.lineTo(r,-h);c.closePath();c.fillStyle='#724F4C63';c.fill()
 })
 annulus(false)
 c.restore()
}
function orbit(t){
 const a=E(t,4517.18,4523.46)
 const m=E(t,4518.63,4539.81)
 const q=E(t,4517.75,4520.58)
 const x=1260,y=439
 const rx=429,ry=243
 const at=.59-2.66*m
 if(a>.001){
   c.beginPath();c.ellipse(x,y,rx,ry,0,.59-Math.PI*2*a,.59)
   stroke('#63DFFA',3.52)
 }
 planet(x+rx*Math.cos(at),y+ry*Math.sin(at),83.1,q)
}
function names(t){
 const z=E(t,4515.57,4518.35)
 const old=1-E(t,4511.25,4512.85)
 const x=mix(960,440,z)
 const b=win(t,4521.58,4523.99,.69)
 const returnToLaplace=1-b
 const historical=E(t,4531.35,4532.39)
 if(old>.001)letters('Laplace',960,453-154*E(t,4510.43,4511.98),108,Y,t,4507.43,4509.39,old)
 const fade=1-E(t,4530.42,4531.36)
 scope(fade,()=>{
  const y=mix(430,426,z)
  const ref=1-E(t,4513.67,4514.91)+b
  const lift=E(t,4513.19,4515.28)*(1-b)
  const nameSize=90-17*z
  const stem=x+30
  letters('Bayes’',stem-17,y-119*lift,nameSize,C,t,4511.67,4512.86,Math.min(1,ref),{align:'right'})
  letters('Laplace’s',stem-17,y+119*(1-lift),nameSize,Y,t,4513.73,4514.76,returnToLaplace,{align:'right'})
  letters('theorem',stem+8,y,nameSize,W,t,4512.63,4513.74,1,{align:'left'})
 })
 letters('Bayesian inference',440,423,69,L,t,4531.32,4534.72,historical)
 orbit(t)
}
function draw(t){
 if(t<4443.58)return many(t)
 if(t<4446.33)return pan(E(t,4443.58,4446.33),()=>many(t),()=>alone(t))
 if(t<4467.14)return alone(t)
 if(t<4469.85)return pan(E(t,4467.14,4469.85),()=>alone(t),()=>opinions(t))
 if(t<4488.81)return opinions(t)
 if(t<4491.45)return pan(E(t,4488.81,4491.45),()=>opinions(t),()=>compare(4185.07+(t-4488.81)*1.35))
 if(t<4501.68)return compare(4185.07+(t-4488.81)*1.35)
 if(t<4507.72)return compare(4202.38)
 if(t<4510.05)return pan(E(t,4507.72,4510.05),()=>compare(4202.38),()=>names(t))
 names(t)
}
module.exports={draw,names,orbit,planet}
