const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
const {target,normal,bandwidth,trace,axis}=require('./a-curve.cjs')
const {five}=require('./a-samples.cjs')
async function init(){
 await load({aP:[math`P(x)`,R],aPe:[math`P^\star(x)`,R],aE:[math`e^{-E(x)}`,R],aZ:[math`\frac{1}{Z}`,R],
 aQ:[math`Q(x`,G],aTheta:[math`;\theta`,G],aThetas:[math`;\theta^\star`,G],aShr:[')',G],
 aEq:'=',aApp:math`\simeq`,aSum:math`\sum_x`,aPhi:[math`\phi(x)`,V],ax:'x',
 aQx:[math`Q(x)`,G],aEn:[math`E(x)`,R],aAsk:['?',Y]})
}
function first(t){
 const z=layout(960,126,73,[
  ['aP',84.02,86.76],['aEq',87.71,88.59,.27],['aZ',90.77,92.87,.19],['aPe',88.5,90.74,.15],
  ['aEq',92.69,93.48,.28],['aZ',93.31,94.23,.21],['aE',93.74,95.92,.12]],.18)
 paint(t,z)
 under(t,z[2],91.63,93.1,Y,1.01,1-E(t,96.1,98.07))
 const y=z[6]
 underline(t,y.x+22,128,114,95.93,97.65,Y,4,1-E(t,104.05,107.55))
}
const ep=(x,y,s)=>layout(x,y,s,[['aSum',108.3,109.97],['aPhi',109.58,111.62],['aP',111.15,113.39]],.13)
function compare(t){
 const shrink=E(t,114.02,118.52),shift=E(t,154.91,160.93)
 const x=mix(960,559,shrink)+36*shift
 const left=ep(x,767,68)
 paint(t,left)
 dot('aAsk',left.at(-1).r+62,766,80,t,112.89,114.25,1-E(t,116.7,119.19))
 const q=layout(1363-31*shift,767,68,[
  ['aSum',127.4,128.6],['aPhi',128.16,129.6],['aQ',129.19,130.19],['aTheta',130.02,131.08,.015],['aShr',130.97,131.42,.028]],.125)
 const r=layout(1363-31*shift,767,68,['aSum','aPhi','aQ',['aThetas',151.59,153.86,.015],['aShr',-1,0,.028]],.125)
 morph(t,q,r,E(t,150.42,153.83),[0,1,2,-1,4])
 at('aApp',960,767,82,t,154.7,157.71)
 under(t,left[1],156.99,159.27,V,.81,1-E(t,160.5,164.37))
 under(t,r[2],160.51,162.4,G,.81,1-E(t,163.4,166.15))
}
function samples(t,z){
 const left=E(t,163.66,168.75)
 scope(left*(1-E(t,192.32,196.27)),()=>{
   letters('Monte Carlo',1330,277,66,C,t,168.82,171.46)
   letters('random numbers',1330,396,59,Y,t,171.22,173.48)
   const a=[0,...five.map(row=>row[3])],u=clamp((t-173.71)/4.73)*5
   for(let i=0;i<u;i++){
    const k=E(u,i,i+1),x=z.X(a[i]),X=z.X(a[i+1]),Y=z.y-10-i*6
    const v=X-x
    ink('M'+x+' '+Y+' Q'+((x+X)/2)+' '+(Y-Math.abs(v)*.63-58)+' '+X+' '+(Y-6),Yell,3.1,k)
    disk(x,Y,6,Yell)
    if(k>.97)disk(X,Y-6,6.8,Yell)
   }
   at('aAsk',1613,393,73,t,178.03,179.94)
   letters('data',1320,547,58,W,t,181.69,184.52)
   rule(t,1320,601,1320,681,184.84,186.6,C,3.8,1,15)
   letters('inference',1320,746,63,W,t,186.55,189.27)
 })
 scope(E(t,193.09,195.62),()=>{
   letters('Variational methods',1342,333,57,G,t,192.47,194.72)
   letters('random numbers',1342,511,54,W,t,194.36,196.51)
   rule(t,1107,546,1572,480,195.98,197.94,Y,5.1)
 })
}
const Yell=Y
function draw(t){
 const come=E(t,78.35,82.73)
 const move=E(t,163.44,168.77)
 const leave=E(t,198.1,204.91)
 const z=bandwidth(956-468*move+153*leave,574-27*move+10*leave,1120-383*move+88*leave,336)
 scope(1-E(t,81.38,85.67),()=>letters('Variational methods',960,454,76,G,t,78.47,81.46))
 scope(1-E(t,206.4,212.39),()=>{
  scope(1-move,()=>{first(t);compare(t)})
  axis(t,z,81.7,83.8)
  trace(target,z,R,E(t,83.71,87.36))
  const drift=E(t,132.06,137.87),tune=E(t,138.23,143.04)
  const mu=1.21-2.56*drift+.61*tune,sigma=1.13+.67*drift-.33*tune
  const q=normal(mu,sigma)
  trace(q,z,G,E(t,115.48,119.28),(1-move)+leave,5.8)
  at('ax',z.X(z.r)+54,z.y+4,56,t,85.54,87.13)
  scope(1-move,()=>{
   const x=1430
   const a=layout(x,288,62,[['aQ',118.44,120.12],['aTheta',120.22,122.6,.02],['aShr',122.52,123.29,.02]])
   const b=layout(x,288,62,['aQ',['aThetas',151.56,153.86,.02],['aShr',-1,0,.02]])
   morph(t,a,b,E(t,150.42,153.83),[0,-1,2])
   under(t,a[1],132.59,134.27,G,.79,1-E(t,142.56,145.75))
   scope(1-E(t,149.66,152.25),()=>letters('‘best’ ?',1430,414,67,Y,t,145.26,147.95))
  })
  scope(1-leave,()=>samples(t,z))
  scope(leave,()=>{
   at('aP',392,187,66,t,200.36,202.38)
   at('aQx',902,269,66,t,201.61,203.71)
   at('aAsk',1392,449,109,t,201.06,203.84,1-E(t,207.23,209.53))
  })
 })
}
module.exports={init,draw,ep}
