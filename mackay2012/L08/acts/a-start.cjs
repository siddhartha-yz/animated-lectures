// L08 title, pp.1–3, original audio. The course diagram remains attached
// to its central pair of vertices as the channel definition takes over.
const S=require('./board.cjs')
const {c,scope,E,mix,math,load,letters,label,hand,W,C,G,V,B,T,Y,R,ink,rule,at,dot,ring,layout,row,paint,under,local,frame,slant,underline}=S
const tree=require('./tree.cjs')
async function init(){
 await load({eight:['8',C],X:['X',C],Y:['Y',Y],x:['x',C],y:['y',Y],px:[math`P_X`,V],py:[math`P(y\mid x)`,T],pxx:[math`P(x)`,V],
 Cap:['C',G],eq:'=',ident:math`\equiv`,maxp:[math`\max_{P_X}`,V],mi:[math`I(X;Y)`,W],R:['R',C],arrow:math`\longrightarrow`,
 optimum:[math`P_X^*`,V],Q:['?',Y],Le:math`\leq`})
}
function opening(t){
 const move=E(t,13.03,17.24),end=E(t,33.25,41.4),off=1-E(t,32.67,36.9)
 const z=E(t,11.14,22.28),pulse=E(t,27,32.3)
 local(464-15*move+26*end,438,1+.026*z,()=>{
   // Trace the same eight levels backwards to leave just the root edge.
   const time=3.5+Math.min((t-2.5)*1.13,8.7-7.16*end)
   scope(1-E(t,39.53,42.71),()=>tree(time))
 })
 const l={align:'left'}
 scope(1-E(t,12.1,15.42),()=>{
   letters('David MacKay',865,189,57,C,t,2.56,4.61,1,l)
   letters('Lecture',864,310,63,W,t,4.15,6.03,1,l)
   dot('eight',1128,310,70,t,5.89,7.36)
   letters('Noisy Channel',863,460,85,G,t,6.12,8.44,1,l)
   letters('Coding (III)',863,561,85,G,t,7.93,10.36,1,l)
 })
 scope(off,()=>{
  const q=E(t,22.82,26.52)
  local(885,438-140*q,1-.107*q,()=>{
   letters("Shannon’s",0,-145,72,Y,t,14.61,17.53,1,l)
   letters('Noisy-Channel',0,-20,92,G,t,16.28,20.37,1,l)
   letters('Coding Theorem',0,99,92,G,t,19.06,23.25,1,l)
  })
  letters('partial proof',892,584,63,W,t,26.29,29.29,1,l)
  letters('special case',892,702,63,C,t,30.04,31.85,1,l)
  rule(t,1352,702,1465,702,30.24,31.37,C,4,1,16)
  letters('complete proof',1490,702,50,W,t,30.44,32.05,1,l)
 })
}
function channel(t){
 const s=E(t,44,51),u=E(t,53.17,61.15),q=E(t,66.4,70.55),drop=E(t,90.43,95.48)
 const delta=E(t,98.84,102.27)
 const scale=1-.10*q
 scope(1-delta,()=>{
  local(458-53*q,443-23*q,scale,()=>{
   const ax=-206-14*s,bx=205+14*s
   const nf=E(t,39.8,42.01)
   dot('X',ax,-238,79,t,42.34,43.53)
   dot('Y',bx,-238,79,t,45.18,46.76)
   const px=E(t,48.7,52.32)
   for(let j=-1;j<=1;j++){
    const v=j*151
    for(let k=-1;k<=1;k++){
     // Schematic, no numerical probabilities. Emphasise a single conditional row.
     const event=43.88+(j+1)*.69+(k+1)*.23
     const a= j===0?1:1-.59*E(t,46.77,48.7)+.45*u
     rule(t,ax+39,v,bx-40,k*151,event,event+1.32,j===0?T:B,j===0?4:3,a,14)
    }
    const draw=42.51+(1+j)*.32
    if(t>draw)ring(ax,v,36,C,5,1,E(t,draw,draw+.84))
    if(t>draw+2)ring(bx,v,36,Y,5,1,E(t,draw+2,draw+2.76))
   }
   dot('py',0,259,55,t,45.32,48.16)
   dot('pxx',ax-48,-327,50,t,49.4,52.21)
  })
  const y=397-173*q+42*drop
  const r=layout(1300,y,96-8*q,['Cap','ident','maxp','mi'],.19)
  const m=E(t,55.72,59.29)
  dot('Cap',mix(1280,r[0].x,E(t,49.7,55.3)),y,112-16*u,t,39.19,41.44)
  letters('Capacity',1285,y-151,67,G,t,37.95,40.15,1-E(t,54.6,57.28))
  paint(t,[{...r[1],a:59.5,b:61.6},{...r[2],a:56.86,b:61.68}])
  at('mi',mix(1391,r[3].x,m),y,r[3].s,t,53.14,56.49)
  under(t,r[2],59.23,61.64,V,1.28,1-E(t,62.72,65.25))
  under(t,r[0],64.98,66.42,G,.71,1-E(t,70.54,73.36))
  scope(1-drop,()=>{
    letters('Virtually error-free',1300,447,67,W,t,71.28,75.47)
    letters('communication',1300,533,67,W,t,74.08,77.84)
    row(t,1300,687,81,[['R',72.7,74.6],['Le',75.41,76.38],['Cap',76.2,78.25]],.19)
    scope(E(t,79.71,80.68)*(1-E(t,84.6,87.4)),()=>{
      hand('something',267,793,.75,t,79.86,81.36,Y)
      hand('for',518,793,.75,t,81.13,81.93,Y)
      hand('nothing',719,793,.75,t,81.7,83.22,Y)
    })
  })
  scope(drop,()=>{
    letters('Optimal input distribution',1288,491,61,W,t,92.87,96.55)
    dot('optimum',1288,622,89,t,95.56,97.29)
    dot('Q',1395,621,75,t,98.23,99.88)
  })
 })
}
function draw(t){
 if(t<42.78)opening(t)
 if(t>36.5&&t<102.39)channel(t)
}
module.exports={init,draw}
