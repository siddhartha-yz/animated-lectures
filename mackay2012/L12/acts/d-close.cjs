// Audience discussion. Two orientations are alternatives, never an invented
// sample state. The final change in height is schematic; c is not specified.
const {W,C,G,Y,V,R,T,B,K,c,scope,load,mark,M,row,layout,paint,move,at,E,win,mix,clamp,slant,letters,geom,
       ramp,pulse,ink,hand,fly,line,along,disk,local,stroke,underline,rgb}=require('./ink.cjs')
const {P,Q,phi,box,trace,axis,stem}=require('./density.cjs')
const {rejection}=require('./d-samples.cjs')
const {magnet}=require('./b-lattice.cjs')
const chart=require('./c-chart.cjs')
const board=require('./d-board.cjs')
const {all,square}=require('./d-rejection.cjs')
const {fill}=require('./d-importance.cjs')
const comp=require('./d-compare.cjs')
async function init(){
 await load({
   mXn:['x_n',Y],mN:[M`N`,Y],mMinus:M`-1`,mPlus:M`+1`,
   cMu1:[M`\mu_1`,C],cMu2:[M`\mu_2`,Y],dmAll:[M`x_1,x_2,\ldots,x_N`,Y]
 })
}
function audience(t){
 if(t<3105.85){
   scope(1-E(t,3103.57,3105.84),()=>{
      comp.compare(t,true)
      const p=win(t,3093.16,3099.08,.97)
      ink('M 1536 134 Q 1517 134 1517 156 L 1517 230 Q 1517 261 1501 261 Q 1517 262 1517 290 L 1517 351 Q 1518 378 1537 378',W,3.69,E(t,3093.16,3095.53),p)
      slant(1721,568,181,t,3095.33,3097.77,comp.hues[4],1-E(t,3098.96,3100.28))
   })
 }
 const go=E(t,3105.84,3108.61),stand=E(t,3116.41,3119.39)
 scope(1-E(t,3157.31,3159.94),()=>{
    const x=mix(mix(765,442,go),1399,stand)
    const y=mix(mix(148,406,go),156,stand)
    const p=layout(x,y,73+29*win(t,3103.6,3119.16,1.21),[['xLab',3105.26,3106.21],['dSim',3106.07,3106.82],['wQ',3104.02,3104.99]],.34)
    paint(t,p)
    slant(p[2].x,y+86,92,t,3107.46,3108.88,G,1-E(t,3109.69,3110.76))
 })
 scope(1-E(t,3115.76,3117.42),()=>{
   const m=box(1332,641,813,407,1,[-3.4,3.4]),s=E(t,3112.74,3115.14)
   axis(m,E(t,3108.17,3110.12))
   const bell=(x,u)=>Math.exp(-.5*((x-u)/.92)**2)
   // Reuse the pair of bells on p.29. Display their components without
   // assigning made-up mixture weights.
   for(let j=0;j<=1;j++){
     const v=(j?.997:-.997)*s,u=ramp(t,3109.23,3112.63)
     const col=j?Y:C
     trace(m,x=>bell(x,v),rgb(G,col,s),u,6.72,j?s:1)
     mark(j?'cMu2':'cMu1',m.X(v),m.y+63,54,t,3113.36+j*.65,3115.16+.61*j)
   }
 })
}
function coin(t){
 const k=E(t,3116.82,3123.43),s=win(t,3116.82,3155.91,1.38)
 scope(s,()=>{
   const yaw=mix(-.35,.44,E(t,3118.22,3146.71))
   const pair=win(t,3143.83,3151.66,1.92)
   magnet(t,516,435,43,{yaw,pitch:-.352,build:k,edge:E(t,3116.82,3121.19),constant:false,pair})
   const spread=E(t,3132.13,3133.19)
   const x=1395,y=419
   mark('mXn',x,y,75,t,3122.88,3125.66,1-spread)
   mark('dmAll',x,y,62,t,3133.18,3135.72,spread)
   scope(1-E(t,3127.42,3128.88),()=>{
     mark('mN',432,812,61,t,3125.62,3126.54)
     letters('spins',553,813,56,W,t,3126.27,3127.92)
   })
   scope(1-E(t,3136.58,3139.27),()=>{
     letters('biased coin',x,289,54,W,t,3127.68,3130.49)
     for(let z of [1,-1]){
       const side=z===1?1:-1
       const a=z===1?3130.19:3131.42
       const u=E(t,a,a+1.12),xs=x+side*(236+61*spread)
       const l=x+side*(78+132*spread)
       along(l,y,xs-side*51,y,u,W,3.45,1-spread)
       along(xs,y+side*45,xs,y-side*45,u,z===1?G:Y,5.3,1,16)
       mark(z===1?'mPlus':'mMinus',xs,y+119,56,t,a+.32,a+1.45)
     }
     letters('independently',x,706,58,G,t,3132.63,3135.08)
   })
   scope(pair,()=>letters('simple correlations',x,596,54,W,t,3147.66,3150.32))
   slant(x,502,414,t,3140.06,3142.96,Y,1-E(t,3143.59,3145.56))
 })
}
function condition(t,x,y,s){
 const eq=board.condition(t,x,y,s,{a:3165.43,b:3169.21})
 const question=1-E(t,3175.61,3176.76)
 letters('?',eq.at(-1).r+67,y,71,Y,t,3168.87,3170.45,question)
 board.every(t,x+31,y+122,.72,3176.13,3178.85)
 slant(eq[0].x,y+51,eq[0].w+14,t,3179.26,3180.66,Y,1-E(t,3195.14,3196.53))
}
function loose(t){
 const h=E(t,3155.01,3158.12),s=win(t,3178.97,3212.48,3.18),v=E(t,3207.41,3211.68)
 const m=box(574,670,860,397+93*s,4)
 const green=x=>2*Q(x,3)
 const red=x=>P(x)*mix(1,.131,s)
 axis(m,E(t,3156.04,3157.71))
 const p=win(t,3158.86,3167.31,1.56)
 fill(m,red,C,.35*p,E(t,3158.54,3160.17))
 trace(m,red,R,ramp(t,3156.81,3159.83),6.66)
 trace(m,green,G,ramp(t,3157.79,3161.41),6.7)
 mark('dcQ',830,m.Y(4)+6,56,t,3163.57,3166.17)
 mark('pLab',568,m.Y(red(-1.69))+.14*s*m.height,51,t,3166.34,3169.03,1-E(t,3178.22,3179.48))
 scope(1-E(t,3207.67,3209.54),()=>condition(t,1428,340,66))
 // Four spoken rejections. The four x positions and heights below the
 // envelope are those of four yellow squares in the first projection.
 const sample=rejection[0][1]
 const dead=1-E(t,3195.86,3198.53)
 for(let [i,a] of [[5,3184.79],[8,3185.22],[15,3185.65],[20,3186.04]]){
   const [x,u]=sample[i],v=E(t,a,a+.29)
   const y=m.Y(u),xs=m.X(x)
   scope(dead,()=>{
     square(xs,y,11.7,v)
     along(xs-14,y+14,xs+14,y-14,E(t,a+.18,a+.58),Y,3.52)
   })
 }
 scope(win(t,3181.71,3197.74,1.43),()=>letters('REJECT',1428,660,60,Y,t,3182.02,3184.1))
 scope(v,()=>{
   all(m,0,{accept:E(t,3212.47,3213.63),reject:E(t,3212.47,3213.63),project:E(t,3212.77,3214.38),scale:.92})
   mark('xLab',m.X(5)+54,m.y,53,t,3209.33,3210.97)
 })
 letters('rejection sampling',574,793,53,W,t,3212.74,3215.33)
 letters('Metropolis',1438,349,68,Y,t,3219.61,3221.88)
 letters('Gibbs sampling',1438,568,63,G,t,3221.92,3224.21)
 slant(574,848,413,t,3224.32,3227.58,C)
}
function draw(t){
 if(t<3159.94)audience(t)
 if(t>3116.82&&t<3156.76)coin(t)
 if(t>=3155.01)loose(t)
}
module.exports={init,draw,loose}
