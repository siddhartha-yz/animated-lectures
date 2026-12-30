'use strict'
// pp.11–13. The observation, the bin, and the density are registered to
// the same x axis throughout. The continuous quantity is a density, not
// a probability mass or a count.
const {c,E,mix,win,pulse,scope,stroke,letters,label,math,at,row,layout,paint,load,line,rule,brace,curve,tip,underline,under,hand,ink,ring,disk,box,rgb,C,Y,G,W,L,O,B,T}=require('./chalk.cjs')
const M=require('./window.cjs')
async function init(){
 await M.init()
 await load({
  'pdf.times':math`\times`,'pdf.eq':'=','pdf.prop':math`\propto`,
  'pdf.what':[math`\lambda\;?`,Y],'pdf.F':['F_b',C],
  'pdf.P':math`P(`,'pdf.cond':math`\mid`,'pdf.ab':math`,a,b)`,
  'pdf.exp':['e',G],'pdf.minus':['-',G],'pdf.x':['x',C],
  'pdf.overλ':[math`/\lambda`,Y],'pdf.z':['Z',Y],'pdf.zargs':[math`(\lambda,a,b)`,Y],
  'pdf.inside':[math`x\in(a,b)`,C],'pdf.zero':'0',
  'pdf.integral':math`\int_a^b`,'pdf.d':[math`\,\mathrm{d}x`,C],
  'pdf.N':['N',C],'pdf.f':[math`\langle F\rangle`,O],
  'pdf.close':math`\approx`,'pdf.fixed':math`\log`,
  'pdf.neg':'-','pdf.frac':[math`\frac{x}{\lambda}`,Y],
  'pdf.slope':[math`-\frac{1}{\lambda}`,Y],'pdf.dx':[math`\Delta x`,L],
  'pdf.xy':[math`x,\;\Delta x`,L],'pdf.Px':[math`P(x\mid\lambda,a,b)`,G],
  'pdf.samples':[math`\{x_1,\ldots,x_N\}`,C]
 })
}
const rect=[145,149,667,160],left=145,width=667,base=710
const f=x=>base-225*Math.exp(-2.61*x)
function gaussians(t){
 const d=E(t,484.05,487.08)
 const y0=498
 const x0=mix(960,372,d)
 const w=mix(614,404,d)
 letters('Gaussian',x0,681-d*89,52,C,t,475.63,478.34)
 const x=[x0,960,1548]
 const starts=[477.22,487.75,489.85],ends=[481.41,489.45,491.52]
 for(let i=0;i<3;i++){
  const a=starts[i],b=ends[i]
  if(t<=a)continue
  const y=y0+20
  const h=217
  rule(t,x[i]-w*.57,y,x[i]+w*.57,y,a,a+.54,W,2.8,1,12)
  M.trace(t,x[i]-w/2,w,q=>y-h*Math.exp(-(i===2?38:19)*(q-.5)**2),a+.35,b,[C,O,G][i],5)
 }
 letters('Gaussian',960,592,52,O,t,487.91,489.61)
 letters('Gaussian',1548,592,52,G,t,489.97,491.69)
 at('pdf.times',667,447,69,t,487.22,488.57)
 at('pdf.prop',1254,447,69,t,489.42,490.46)
 letters('What is',901,787,54,W,t,482.67,483.85)
 at('pdf.what',1054,787,66,t,483.78,484.97)
}
function detector(t){
 M.strip(t,rect,496.7,2.32)
 M.dots(t,rect,498.17,4.22,C,2.48)
 rule(t,left,rect[1]+rect[3]-9,left,rect[1]+rect[3]+8,500.14,500.51)
 rule(t,left+width,rect[1]+rect[3]-9,left+width,rect[1]+rect[3]+8,501.25,501.69)
 at('win.a',left,362,51,t,511.6,512.68)
 at('win.b',left+width,362,51,t,513.8,514.91)
 at('pdf.samples',left+width/2,85,55,t,500.48,502.28,1-E(t,649.7,652))
 if(t>=516.1){
  M.axes(t,[left,base,width+50,286],516.18,517.93)
  M.trace(t,left,width,f,517.95,519.99,G,5.1)
  at('pdf.Px',560,490,49,t,521.61,525.75)
  rule(t,left+width,f(1),left+width,base,533.66,534.27,G,3)
  rule(t,left,base-7,left,base+10,529,529.8)
  rule(t,left+width,base-7,left+width,base+10,533.39,534.27)
  at('win.a',left,754,48,t,529.24,530.26)
  at('win.b',left+width,754,48,t,533.55,534.65)
  rule(t,left-51,base,left,base,536.08,537.1,G,5)
  rule(t,left+width,base,left+width+33,base,538.15,539.18,G,5)
 }
}
function P(t,x,y,s,a,b,no_n=0,u=1){
 const d=b-a
 const tag=no_n>.5?'win.x':'win.xn'
 const pieces=['pdf.P',tag,'pdf.cond','win.λ','pdf.ab']
 const tab=[[0,.21,0],[.2,.32,.015],[.34,.4,.09],[.4,.56,.09],[.56,1,.04]]
 const ps=layout(x,y,s,pieces.map((k,i)=>[k,a+d*tab[i][0],a+d*tab[i][1],tab[i][2],u]),.04,0)
 if(no_n>.001&&no_n<.999){
  // Erase the n while retaining the x exactly where he wrote it.
  const left=ps[1].l
  const p0=layout(left,y,s,['win.xn'],0,0)[0],p1=layout(left,y,s,['win.x'],0,0)[0]
  const dd=mix(p0.r,p1.r,no_n)-ps[1].r
  for(let i=2;i<ps.length;i++){for(const k of ['l','r','x'])ps[i][k]+=dd}
  ps[1]={...p0,u:u*(1-no_n)}
  at('win.x',p1.x,p1.y,s,t,-1,0,no_n*u)
 }
 paint(t,ps)
 return ps.at(-1).r
}
function exp(t,x,y,s,a,b,sgn=0){
 at('pdf.exp',x-s*.84,y,s*1.17,t,a,a+(b-a)*.31)
 const f=(b-a),z=y-s*.57
 const ps=row(t,x+s*.24,z,.73*s,[['pdf.minus',a+.31*f,a+.44*f],['pdf.x',a+.46*f,a+.62*f],['pdf.overλ',a+.62*f,b,.02]],.04)
 return ps[1]
}
function distribution(t){
 // He writes the density on the lower line, then realises the cases are
 // reversed. The condition stays attached to its expression.
 const r=P(t,903,330,57,508.36,515.71)
 at('pdf.eq',r+48,330,61,t,515.69,516.44)
 let cx=1487
 exp(t,cx,373,54,518.87,524.29)
 rule(t,cx-77,416,cx+77,416,524.25,525.45)
 at('pdf.z',cx,461,54,t,525.58,527.08)
 at('pdf.inside',1728,413,47,t,529.08,534.5)
 const p=E(t,527.16,529.78)
 if(p>.001)ink('M1395 146 C1357 146 1357 177 1357 227 Q1357 323 1325 329 Q1357 336 1357 434 Q1357 502 1395 502',W,3.7,p)
 at('pdf.zero',1487,206,55,t,535.29,537.24)
 letters('otherwise',1722,206,46,W,t,538.05,541.71)
 at('pdf.z',1077,675,70,t,544.8,546.3)
 at('pdf.eq',1160,675,66,t,546.47,547.1)
 at('pdf.integral',1298,675,71,t,547.11,549.38)
 exp(t,1478,678,72,549.3,551.69)
 at('pdf.d',1658,675,62,t,551.6,552.81)
 underline(t,1487,503,138,553.1,554.68,G,3.5,1-E(t,557.64,559.66))
}
function counting(t){
 const d=win(t,561.61,585.99,1.03)
 scope(d,()=>{
   M.shade(t,rect,.4,.5,562.61,565.44,L,.16)
   const v=E(t,565.63,569.24)
   let n=0
   for(let [a,b,j] of M.marks){
    if(j<40||j>=50)continue
    const p=E(v,n*.044,n*.044+.12)
    disk(left+a*width,229+b*115,4.55*p,Y);n++
   }
   const q=[[left+.45*width,321],[598,433],[825,448],[1037,372]]
   curve(q,L,3.2,1,E(t,565.7,568.31));tip(q,L,15,E(t,567.86,568.64))
   at('pdf.F',1109,372,63,t,567.98,569.73)
 })
 const x=1089,w=658,y=698
 M.axes(t,[x,y,w+43,270],569.71,572.11)
 at('pdf.F',x+w+60,y+47,49,t,572.27,573.24)
 const bin=24
 const pdf=u=>Math.exp(-23*(u-.5)**2)
 for(let i=1;i<bin;i++){
  const u=i/bin,a=572.68+2.14*u
  const z=x+w*u
  rule(t,z,y,z,y+10,a,a+.29,W,2.3)
  const p=E(t,a+.13,a+.97)
  if(p>.001){
   line(z,y-4,z,y-210*pdf(u)*p,C,3.17)
   disk(z,y-210*pdf(u)*p,5.23,C)
  }
 }
 M.trace(t,x,w,u=>y-210*pdf(u),576.07,578.68,O,4.8)
 letters('Gaussian',1463,389,57,O,t,577.04,578.89)
}
function physics(t){
 // Return from the count to the original equation. The rising height of
 // the right end is the graph being straightened, not new observations.
 const x=1130,w=565,y=667
 const q=E(t,608.07,613.11)
 letters('physics',1408,145,55,G,t,592.02,593.27,1-E(t,607.17,610.4))
 at('pdf.samples',1424,262,66,t,604.27,606.88)
 M.axes(t,[x,y,w+56,307],607.25,608.77)
 M.trace(t,x,w,u=>y-241*mix(Math.exp(-2.61*u),1-.8*u,q),608.21,609.71,rgb(G,Y,q),5)
 underline(t,1439,325,251,610.35,611.67,C,3,1-E(t,614.63,616.71))
}
function draw(t){
 if(t<500)scope(1-E(t,495.88,498.94),()=>gaussians(t))
 if(t>=496.7)detector(t)
 if(t>=508&&t<567)scope(1-E(t,559.89,564.15),()=>distribution(t))
 if(t>=561&&t<591)scope(1-E(t,585.67,590.92),()=>counting(t))
 if(t>=591&&t<627)scope(1-E(t,620.6,626),()=>physics(t))
}
module.exports={init,P,exp,draw,detector,rect,left,width,base,f}
