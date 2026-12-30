// Lecture 12, pp. 56–58. Keep the old Metropolis plot until "two dimensions".
// In the two updates the same handwritten x1, x2 grow a time superscript.
const {c,W,C,T,Y,G,V,K,B,R,M,load,scope,mark,paint,layout,move,at,row,letters,ink,slant,along,
       E,ramp,win,mix,clamp,rgb,line,disk,fly,local}=require('./ink.cjs')
const {clause}=require('./e-location.cjs')
const {box,trace,P}=require('./density.cjs')
const {fast}=require('./e-trial.cjs')
const {limit}=require('./e-rule.cjs')
const old=require('./e.cjs'),chart=require('./c-chart.cjs')
const a=require('./f-chart.cjs')
const {extend}=require('./extend.cjs')
async function init(){
 await old.init()
 await a.init()
 await load({
   fBegin:[M`x^{(t)}`,Y],f1:['x_1',C],f2:['x_2',V],f3:['x_3',V],f4:['x_4',V],f5:['x_5',V],
   f2t:['x_2^t',V],f1n:['x_1^{t+1}',C],f2n:['x_2^{t+1}',V],
   fP:['P',R],fbar:M`\mid`,fleft:'(',fright:')',fAnd:M`\&`,fsim:M`\sim`,
   fK:['K',Y],fkx:['x_K',T],fdots:M`\cdots`,fto:M`\rightarrow`
 })
}
function intro(t){
 const strip=E(t,4099.26,4100.65),change=E(t,4116.08,4119.31)
 const m=box(621,674,892,494,3)
 scope(1-change,()=>{
   chart.scale(t,m,{v:3843.68,u:3846.76,yOffset:141,step:.5})
   trace(m,P,R,1,6.91)
   fast(t,m)
 })
 scope(1-strip,()=>{
   limit(t,1501,484,{a:4043.46})
   slant(1623,554,82,t,4092.63,4094.14,R)
 })
 const x=1501+19*change

 scope(1-E(t,4143.44,4148.55),()=>{

   letters('Markov chain Monte Carlo',x,537-118*change,47.3,W,t,4112.61,4115.52)
   row(t,x,562,77,[['fMu',4127.21,4128.28],['fSig',4128.66,4129.83]],1.52)
   clause(t,x,702,52,[['@fN',4131.01,4131.97],['points',4131.76,4133.18]],1)
 })
 if(t<4116.3)return
 const lift=E(t,4119.32,4125.91)
 const cam=a.camera(.2*(1-lift),1,.1+.72*E(t,4123.11,4143.8))
 const data=a.coords(161,758,963)
 const retreat=E(t,4144.44,4154.22)
 scope(1-E(t,4152.03,4156.69),()=>{
   a.wire(cam,a.small,ramp(t,4119.39,4126.19)*(1-retreat),1,lift*(1-retreat))
   a.frame(cam,E(t,4119.04,4123.49),{ticksOn:lift})
 })
 scope(1-E(t,4148.42,4152.11),()=>{
   a.graph(data,E(t,4128.68,4131.48))
   a.stars(data,a.five,{p:ramp(t,4130.88,4133.94),r:12})
 })
}
const outer='M 374 604 C 330 691 196 626 202 491 C 209 320 329 161 510 149 C 664 132 699 254 578 320 C 412 412 409 530 374 604'
const inner='M 321 547 C 302 585 248 552 254 475 C 266 370 369 229 500 214 C 586 204 595 259 529 277 C 384 309 353 430 321 547'
function shape(t){
 const x=126,y=703
 along(x,y,x,93,E(t,4163.22,4164.89),W,4,1,20)
 mark('f2',81,147,54,t,4164.38,4165.46)
 along(x,y,765,y,E(t,4164.93,4166.41),W,4,1,20)
 mark('f1',728,759,55,t,4166.01,4167.17)
 ink(outer,R,5.76,ramp(t,4194.73,4197.04),1)
 ink(inner,R,5.76,ramp(t,4196.86,4198.98),1)
 const active=E(t,4199.97,4202.49)
 const y1=495
 const s=E(t,4218.81,4220.31),r=E(t,4232.72,4234.46)
 const second=1-E(t,4244.37,4246.41)
 const vx=313
 along(x,y1,693,y1,active,C,4.7,1-.7*s+.7*r-.7*(1-second))
 along(vx,y,vx,143,s,V,4.7,1-.73*r+.73*(1-second))
 if(t<4213){
   const b=win(t,4202.94,4212.78,1.15)
   scope(b,()=>{
     row(t,447,803,42,[['f2',4203.51,4204.61],['f3',4204.66,4205.62],
                         ['f4',4205.56,4206.58],['f5',4206.41,4207.42]],.67)
     letters('fixed',675,803,42,W,t,4207.08,4208.34)
     along(173,y1,678,y1,E(t,4208.28,4211.55),C,8,1,18)
   })
 }
 // A sample drawn from the horizontal conditional sets the vertical slice.
 const run=E(t,4234.85,4238.94)
 const u=E(t,4245.36,4249.81)
 const hot=E(t,4228.53,4229.94)
 const j=E(t,4258.54,4262.5)
 const x0=mix(401,vx,run),y0=mix(y1,317,u)
 disk(401,y1,9.3,Y,hot*(1-run))
 along(401,y1,vx,y1,run,C,7.4,1,19)
 along(vx,y1,vx,317,u,V,7.4,1,19)
 disk(x0,y0,9.9,Y,hot)
 along(x,y0,681,y0,j,C,4.45,.94)
}
function assumption(t){
 const r=E(t,4225.54,4228.37)
 const x=1321
 scope(1-r,()=>{
   letters('Assume that',x,174,63,W,t,4167.31,4171.74)
   const q=clause(t,x,286,57,[['we',4174.63,4175.41],['can',4175.35,4176.21,Y],
                                  ['sample from',4176.1,4179.17]])
   slant(q[1].x,327,q[1].w+5,t,4176.64,4177.66,Y)
   letters('conditional distributions',x,396,63,W,t,4179.22,4185.87)
   const k=win(t,4187.17,4191.95,.73)
   scope(k,()=>{
     clause(t,x,558,53,[['one',4187.48,4188.67,C],['dimension',4188.67,4190.1,C]])
     letters('given all the others',x,661,52,V,t,4190.18,4191.46)
   })
   mark('fP',x,619,100,t,4191.94,4192.89,win(t,4191.71,4195.37,.78))
 })
}
function conditional(t,i,options={}){
 const {x=1321,size=70,gap=.128,y=i===1?555:716,phase=0}=options
 const z=i===1?4214.62:4218.92
 const w=i===1?4234.28:4244.58
 const vars=[i===1?'f1':'f2',i===1?'f2':'f1']
 const terms=[['fP',z,z+.78],['fleft',z+.39,z+.92],[vars[0],z+.68,z+1.66],
   ['fbar',z+1.34,z+2.13],[vars[1],z+2.02,z+3.08],['fright',z+2.82,z+3.26]]
 const before=layout(x,y,size,terms,gap)
 const moving=E(t,4225.63,4230.68)
 const addAt=i===1?4240.09:4250.88
 const b=E(t,addAt,addAt+1.88)
 const k=i===1?'f1n':'f2n',j=i===1?'f2t':'f1n'
 const after=layout(1346,i===1?302:539,76,
   [[k,w,w+2.74],['fsim',w+2.55,w+3.46,1,.32],['fP',z,z+.78,1,.23],...terms.slice(1)],.121)
 const full=layout(1346,i===1?302:539,76,
   [k,['fsim',0,1,1,.32],['fP',0,1,1,.23],...terms.slice(1,4),j,'fright'],.121)
 const all=after.map((a,i)=>move(a,full[i],b))
 for(let n=0;n<before.length;n++){
   const v=move(before[n],all[n+2],moving)
   if(n!==4)paint(t,[v])
   else extend(t,v,j,addAt,addAt+2.71)
 }
 paint(t,all.slice(0,2))
 return all
}
function cycle(t){
 const one=conditional(t,1),two=conditional(t,2)
 letters('Start at',1244,122,57,W,t,4228.21,4229.79)
 mark('fBegin',1456,116,69,t,4229.75,4232.42)
 if(t<4253.72)return
 const a=one[0],b=two[6],h=two[0]
 fly([[a.x,a.y+59],[a.x+4,435],[b.x-11,338],[b.x,b.y-82]],E(t,4254.01,4257.01),C,4.72,18)
 const end=E(t,4258.38,4262.67)
 fly([[h.x,h.y+55],[h.x,671],[b.x+48,600],[b.x+48,699]],end,V,4.72,18)
 const shift=E(t,4265.39,4267.16)
 mark('f2n',b.x+48,765,60,t,4261.52,4262.84,1-shift)
 scope(shift*(1-E(t,4278.44,4280.48)),()=>{
   row(t,1332,774,55,[['f1',4266.57,4267.23],
     ['fto',4267.12,4267.72],['f2',4267.71,4268.33],['fto',4268.33,4268.93],['fdots',4268.99,4269.59],
     ['fto',4269.62,4270.13],['fkx',4270.24,4271.2]],.28)
   const p=E(t,4271.04,4273.2)
   fly([[1532,817],[1532,867],[1132,867],[1132,817]],p,T,3.42,14)
 })
}
function draw(t){
 if(t<4156.74)intro(t)
 const change=E(t,4116.08,4119.31),step=E(t,4160.84,4165.7)
 const x=mix(1501+19*change,960,E(t,4150.2,4155.72))+361*step,y=mix(401-127*change,400,E(t,4148.12,4154.3))-332*step
 const endName=1-E(t,4166.71,4168.19)
 letters('Gibbs sampling',x,y,76-19*step,Y,t,4100.08,4102.29,endName)
 slant(x,y+59-14*step,436-123*step,t,4107.66,4109.21,Y,endName)
 if(t<4156.77)return
 const end=1-E(t,4281.71,4282.69)
 scope(end,()=>{

   assumption(t);shape(t)
   if(t>4214.61)cycle(t)
 })
}
module.exports={init,draw}
