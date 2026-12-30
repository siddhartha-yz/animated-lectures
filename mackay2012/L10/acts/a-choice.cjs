'use strict'
// pp.2–7. The detector stays in the same coordinates until MacKay
// replaces it by the chalk sketch with only three events.
const {c,E,mix,win,pulse,scope,stroke,letters,label,math,at,row,load,line,rule,brace,curve,tip,underline,hand,ink,ring,disk,box,rgb,C,Y,G,W,L,O,B,T}=require('./chalk.cjs')
const M=require('./window.cjs')
async function init(){
 await M.init()
 await load({
 'ex.data':[math`\{x_1,\ldots,x_N\}`,C],'ex.q':[math`\lambda\;?`,Y],
 'ex.window':[math`(a,b)`,L],'ex.cm':[math`(1,20)\,\mathrm{cm}`,C],
 'ex.eq':'=','ex.d':[math`P(x\mid\lambda)`,Y],
 'ex.f1':['F_1',C],'ex.f2':['F_2',C],'ex.f3':['F_3',C],'ex.fb':['F_B',C],
 'ex.fd':[math`\cdots`,C],'ex.avg':[math`\langle F_b\rangle`,O],'ex.given':math`\mid`
 })
}
function exam(t){
 const sh=E(t,70.3,76.2),up=E(t,12,18)
 const x=mix(240,965,sh),w=mix(1440,790,sh)
 const y=mix(mix(265,135,up),190,sh),h=mix(267,195,sh)
 const rect=[x,y,w,h],gap=.041*w,axis=[x+gap,y,w-2*gap,h]
 const l=x+gap,r=x+w-gap
 M.strip(t,rect,5.51,2.86)
 scope(1-E(t,106.1,109.7),()=>{
  M.dots(t,axis,7.61,16.81,C,mix(3.5,2.5,sh))
  rule(t,l,y+h-16,l,y+h+12,6.52,7.05,W,3.5)
  rule(t,r,y+h-16,r,y+h+12,7.16,7.75,W,3.5)
  at('win.1',l,y+h+52,47,t,6.64,7.63)
  at('win.20',r,y+h+52,47,t,7.39,8.61)
  const f=win(t,28.66,39.65,.82)
  if(f>.001){
   line(l,y+14,l,y+h-8,L,4,f)
   line(r,y+14,r,y+h-8,L,4,f)
   M.bracket(t,l,y-25,r-l,28.76,31.34,L,f)
  }
 })
 // The question is the projector's exercise, not an episode heading.
 scope(1-E(t,22.11,23.69),()=>{
  letters('Steve Gull',960,603,59,Y,t,13.4,15.45)
  letters('Exercise 3.3',960,705,51,W,t,15.67,17.8)
  letters('p. 47',960,781,39,C,t,18.57,19.73)
 })
 const cx=x+w/2
 scope(1-E(t,97.3,100.12),()=>{
  const sr=1-sh*.18
  letters('exponential',cx-58*sr,553,59*sr,W,t,23.82,27.06,1-E(t,33.5,34.44))
  at('ex.q',cx+173*sr,553,64*sr,t,27.47,28.73,1-E(t,33.5,34.44))
  const q=E(t,33.7,35.35)
  row(t,cx,mix(694,634,q)-sh*47,57*sr,[['ex.window',28.92,31.25],['ex.eq',31.28,31.51],['ex.cm',31.52,33.63]],.22)
  at('ex.data',cx,512-sh*4,62*sr,t,34.13,36.69)
  letters('What is',cx-60*sr,756-sh*52,59*sr,W,t,36.72,37.97)
  at('ex.q',cx+105*sr,756-sh*52,65*sr,t,37.79,38.78)
  const f=win(t,41.8,69.74,1.1)
  scope(f,()=>{
    letters('Before hearing about Bayesian inference',960,66,48,L,t,41.88,45.61)
    letters('classical',390,601,57,G,t,47.7,49.23)
    letters('statistics',390,682,57,G,t,49.24,50.82)
    letters('seat-of-the-pants',1525,642,52,O,t,55.44,58.07)
    underline(t,390,738,201,61.65,62.72,G,3.7,1-E(t,66,68.9))
    underline(t,1525,704,347,63.7,64.89,O,3.7,1-E(t,66,68.9))
  })
 })
}
function gradient(t){
 const m=E(t,97.9,100.2),q=1-E(t,176.5,179.5)
 scope(q,()=>{
  letters('Optimise',mix(268,427,m),260,63,W,t,82.1,85.06)
  letters('by',198,486,59,W,t,87.28,88.3)
  letters('Gradient descent',472,486,61,G,t,77.02,81.86)
  const dx=mix(579,427,m),w=mix(324,632,m),y=mix(288,409,m)
  if(t>=85.2){
    rule(t,dx-w/2,y-20,dx-w/2,y,85.22,85.45,L,3.5)
    rule(t,dx-w/2,y,dx+w/2,y,85.42,86.68,L,3.5)
    rule(t,dx+w/2,y,dx+w/2,y-20,86.68,86.94,L,3.5)
  }
  letters('a measure of',273,354,56,L,t,99.75,103.27)
  letters('discrepancy',592,354,56,L,t,103.27,107.47)
  const f=E(t,107,109.6)
  letters('between',435,610,48,W,t,107.4,109.48)
  const ps=[[[570,602],[801,591],[748,262],[934,263]],[[570,610],[695,618],[735,654],[934,654]]]
  for(const a of ps){
    curve(a,L,3,f*.96,E(t,109.43,112.2))
    if(t>111.5)tip(a,L,14,E(t,111.5,112.28))
  }
  underline(t,592,391,249,147.19,149.19,Y,4,1-E(t,155,158.2))
 })
}
const samples=[[.066,.53],[.299,.61],[.66,.38]]
function detector(t){
 const move=E(t,176.35,182.43)
 const x=mix(965,139,move),w=mix(790,681,move)
 const y=mix(190,262,move),h=mix(195,146,move),z=[x,y,w,h]
 // The projector rectangle is now redrawn with the lecturer's chalk.
 M.strip(t,z,109.54,4.67,W)
 const y0=745,x0=x+w
 const dx=w/11
 for(let i=0;i<3;i++){
  const [xx,yy]=samples[i],start=[114.26,115.1,116.2][i]
  const v=pulse(t,137.42+i*.54,1.3)+pulse(t,150.9+i*.77,1.41)
  M.cross(t,x+xx*w,y+yy*h,12+5*v,start,start+.52,rgb(C,W,v))
 }
 M.axes(t,[x,y0,w+57,270],117.6,120.9)
 const k=3.1-.97*E(t,141.85,143.4)+.4*E(t,143.55,145.08)
 const amp=205*k/(1-Math.exp(-k))*(1-Math.exp(-3.1))/3.1
 M.trace(t,x,w,u=>y0-amp*Math.exp(-k*u),121,124.76,Y,5)
 rule(t,x0,y0-13,x0,y0+10,126.31,126.59)
 at('win.1',x,y0+52,47,t,125.07,125.68)
 at('win.20',x0,y0+52,47,t,126.6,127.28)
 at('ex.d',x+w*.62,562,67,t,127.53,132.34)
 underline(t,x+w*.62+91,617,59,142.4,143.77,Y,3,1-E(t,145.3,147))
 if(t<162.4)return
 const a=x+dx/2
 M.shade(t,z,0,1/11,163.15,165.29,L,.24,1-E(t,174.1,175.9))
 M.bracket(t,x,y-23,dx,163.48,165.37,L)
 at('win.Δ',a,y-67,48,t,165.6,168.45)
 for(let i=1;i<6;i++)M.bracket(t,x+dx*i,y-23,dx,168.4+.46*i,168.92+.46*i,L)
 at('win.Δ',x+4.5*dx,y-67,46,t,171.04,172.72)
 for(let i=1;i<11;i++){
  rule(t,x+dx*i,y,x+dx*i,y+h,169.3+i*.37,170.8+i*.37,L,2.2,.78)
 }
 if(t>=172.78){
  for(let i of [0,3,7]){
   const s=173+i*.24,q=win(t,s,s+1.5,.42)
   if(q>.001)box(x+i*dx,y,dx,h,C,.32*q)
  }
 }
 const f=E(t,211.44,213.31)
 if(f>.001){
  ring(a,y-67,50,L,3.6,1,f,.32)
  const q=[[515,99],[479,119],[271,80],[a+48,y-91]]
  curve(q,L,3.6,1,E(t,213.29,215.19));tip(q,L,14,E(t,214.88,215.37))
  letters('Had to be chosen',536,78,51,L,t,215.1,220.62)
 }
}
function count(t){
 const tr=E(t,289.23,295.11)
 const x=mix(1062,163,tr),w=mix(693,580,tr),dx=w/7,y1=mix(402,382,tr),y2=mix(692,682,tr)
 const to=[51,35,25,16,14]
 const fg=1-E(t,291.2,294.82)
 letters('Put data in',x+w*.42,84,48,W,t,179.71,182.33,fg)
 letters('bins',x+w*.42+181,84,55,C,t,182.35,184.2,fg)
 const link=[[844,313],[961,313],[905,109],[1050,88]]
 const flow=1-E(t,286,289.1)
 curve(link,C,3.25,flow,E(t,184.7,187.1))
 tip(link,C,14,flow*E(t,186.5,187.14))
 M.axes(t,[x,y1,w+46,218],193.55,196.34)
 for(let i=0;i<to.length;i++){
  const a=[196.38,197.36,198.14,198.92,199.46][i]
  M.bar(t,x+i*dx,y1,dx,to[i]*2.8,a,a+.74,C,.32)
 }
 letters('Count',x-8,y1-240,44,W,t,201.32,202.8)
 M.axes(t,[x,y2,w+46,174],203.49,205.62)
 for(const [i,start] of [[1,205.66],[4,206.43],[5,206.94]])M.bar(t,x+i*dx,y2,dx,67,start,start+.63,C,.32)
 for(const [i,key,s] of [[0,'ex.f1',224.5],[1,'ex.f2',225.65],[2,'ex.f3',226.97],[4,'ex.fd',229.27],[6,'ex.fb',231.69]]){
  at(key,x+(i+.5)*dx,y1-193,46,t,s,s+(i===6?2.4:1.12))
 }
 const a0=x+w*.37
 row(t,a0,y2+104,61,[['ex.avg',251.8,256.84],['ex.given',256.9,257.69],['win.λ',257.76,259.54]],.09)
 const v=[126,103,81,65,49,36,28]
 for(let j=0;j<v.length;j++){
  const a=[266.35,267.06,267.71,268.37,269.03,269.56,270.18][j]
  const u=E(t,a,a+.38)
  const z=x+dx*(j+.5),y0=y2-v[j],yb=y2-([1,4,5].includes(j)?67:0)
  const draw=E(t,276.4+j*.63,277.65+j*.63)
  if(draw>.001){
   const f=1-E(t,288.9,290.15)
   line(z,y0,z,mix(y0,yb,draw),Y,3.3,f)
   line(z-7,yb,z+7,yb,Y,3.3,f*draw)
  }
  if(u>0)disk(z,y0,8.8*u,O)
 }
 const q=[[a0-112,y2+97],[x-127,y2+82],[x-94,y2-145],[x+dx*.5-17,y2-v[0]]]
 curve(q,O,3.5,1,E(t,271.74,274.69));tip(q,O,14,E(t,274.3,274.83))
}
function draw(t){
 if(t<110)scope(1-E(t,106.9,110),()=>exam(t))
 if(t<179.5)gradient(t)
 if(t>109.4&&t<293.4)scope(1-E(t,286.7,292.37),()=>detector(t))
 if(t>179&&t<349)scope(1-E(t,343.61,346.04),()=>count(t))
}
module.exports={init,draw}
