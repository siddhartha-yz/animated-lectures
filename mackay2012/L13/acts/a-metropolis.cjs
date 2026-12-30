// The five observed Metropolis steps and the separate rapid run of 25.
// Horizontal coordinates measured on the actual 720-wide projection in this
// lecture. No. 8 from the same demonstration (L12 at 3998.96 s).
const S=require('./ink.cjs'),D=require('./density.cjs')
const {P,Q,phi,box,trace}=D
const {star,axes}=require('./a-demo.cjs')
const {W,C,G,B,V,Y,T,R,O,K,c,E,mix,clamp,scope,slip,letters,slant,mark,line,along,stroke,win,ink,row,layout,paint,under,disk,ring,rgb}=S
const data={mCur:['x_t',V],mPro:["x'",Y],mRel:['x_t',G],mHalf:'0.5',mOne:'1',mTwo:'2'}
const slow=[
 [533.10,553.36,557.92,332.7],[558.66,559.00,559.68,346.8],
 [559.96,560.21,560.76,342.8],[561.06,561.32,561.96,443.7],[562.30,562.60,563.28,455.1]
]
const quick=[
 [564.16,564.28,406.4],[564.32,564.38,378.7],[564.40,564.46,410.6],
 [564.48,564.56,323.1],[564.60,564.66,356.3,0],[564.68,564.72,275.8],
 [564.80,564.86,320.7],[564.88,564.92,(493.9-396.54)/52.18*52.1+397.7,0],[564.96,565.02,248.1,0],
 [565.04,565.10,210.5,0],[565.16,565.20,356.3,0],[565.27,565.31,303.8],
 [565.36,565.40,282.7,0],[565.44,565.51,387.1,0],[565.52,565.60,389.9,0],
 [565.64,565.70,273.0],[565.72,565.79,208.9,0],[565.80,565.90,254.6,0],
 [565.92,565.96,277.5],[566.00,566.07,228.3,0],[566.12,566.20,221.8,0],
 [566.28,566.32,475.4],[566.32,566.40,572.3,0],[566.44,566.52,494.2],
 [566.52,566.60,381.9]
].map(([start,stop,z,accept])=>[start-.025,start,stop,z,accept])
function read(arr){
 let x=0,pile=0
 return arr.map(([q,a,b,z,accept=1])=>{
   const candidate=z===null?null:(z-397.7)/52.1
   const from=x
   if(accept){pile=0;x=candidate}else pile++
   return {q,a,b,x,from,candidate,pile}
 })
}
const five=read(slow),next=read(quick)
function run(t){
 const fast=t>=564.15,sequence=fast?next:five
 const i=sequence.findIndex(it=>it.b>t),n=i<0?sequence.length:i
 const current=i<0?sequence.at(-1).x:sequence[i].from
 return {fast,sequence,n,current,pending:i<0?null:sequence[i]}
}
function chart(t){
 const {fast,sequence,n,current:x,pending}=run(t)
 const split=E(t,613.38,618.48)
 const u=E(t,525.92,531.05)
 const m=box(764,738-97*u,1197,580-83*u)
 const {X,Y:fy}=m
 const entry=E(t,522.73,523.55),past=E(t,523.32,525.20)
 const h=fy(3)
 axes(t,m,entry,past,true,83+59*u)
 trace(m,P,R,E(t,524.10,528.98),6.7)
 const height=E(t,530.99,534.39)
 const curX=X(x)
 along(curX,m.y-4,curX,h,height,V,4)
 const curY=fy(P(x))
 ring(curX,curY,12*height,Y,4.0,height)
 if(pending){
    const {q,a,b,candidate}=pending
    const bar=q===533.1
    const v=fast?1:E(t,q,q+(bar?2.68:.28))
    trace(m,z=>Q(z-x,1.5),G,v,5.43)
    if(candidate!==null){
       const px=X(candidate),py=fy(P(candidate))
       const prop=fast?+(t>=a):E(t,a,a+(bar?.65:.14))
       const attach=fast?prop:E(t,bar?555.52:a+.15,bar?555.82:a+.31)
       along(px,m.y-8,px,h,prop,Y,4.1,1)
       ring(px,py,12*attach,Y,4.3,attach)
    }
 }
 const brace=win(t,543.62,550.86,.95)
 scope(brace,()=>{
    const k=E(t,543.63,544.73)
    for(let d of [-1,1])along(curX,233,X(x+d*1.5),233,k,G,3.51,1,15)
    S.hand('width',curX,181,.73,t,544.43,545.75,G,6.5)
 })
 const move=win(t,567.01,580.99,1.57)
 for(let j=0;j<n;j++){
   const {x:state,b,pile}=sequence[j]
   const p=E(t,b,b+(fast?.072:.18))*(fast?1:1-E(t,563.91,564.14))
   const y=m.y+24+pile*20
   star(X(state),y,9.81*p,pile?rgb(C,Y,move):C,2.8)
 }
 if(fast&&n===25&&move>.001)scope(move,()=>{
   // Only the repeated observations are called out. The single fifth run
   // was discarded before the fast run and is not shown in this stack.
   const a=X(next[9].x),y=m.y+102
   const x0=a+289
   along(a+15,y,x0-112,y,E(t,567.17,568.50),Y,3.5)
   letters('rejections',x0,y,42,Y,t,568.06,569.42)
 })
 const tease=win(t,571.34,576.43,1.15)
 const compare=win(t,635.09,654.32,1.97)
 const visible=tease+compare
 if(visible>0)trace(m,z=>Q(z-x,1.5),G,1,6.39,visible)
 if(compare>.001)scope(compare,()=>{
    const w=E(t,640.38,641.61)
    for(let d of [-1,1])along(curX,240,X(x+d*1.5),240,w,G,5.0,1,19)
    mark('dQQ',1087,329,60,t,637.49,639.75)
 })
}
function metro(t){
 const shrink=E(t,613.37,618.48)
 const {fast,n,current:x,pending}=run(t)
 scope(1-E(t,665.32,669.64),()=>{
   slip(764-279*shrink,441-9*shrink,1-.366*shrink,()=>chart(t),764,441)
   letters('Metropolis method',485,115,63,C,t,614.45,617.02)
   letters('step size',487,781,59,G,t,640.77,642.52)
 })
 scope(1-E(t,612.25,614.99),()=>{
   mark('aPstar',1615,202,62,t,528.14,530.80)
   mark('dQQ',1615,330,59,t,535.12,537.72,1-E(t,563.82,564.19))
   mark('mCur',1615,463,69,t,537.63,539.45,1-E(t,589.97,592.10))
   mark('mPro',1615,575,64,t,553.33,554.15,1-E(t,557.84,558.31))
   if(t>=557.92){
      letters(n+' sample'+(n===1?'':'s'),1615,702,50,C,t,557.92,558.54,1-E(t,583.69,585.73))
   }
   const ahead=win(t,584.85,591.42,.81)
   scope(ahead,()=>{
     letters('almost any',1576,325,51,G,t,584.88,586.74)
     mark('dQ',1749,325,61,t,587.20,588.26)
   })
   letters('asymptotically',1615,590,53,Y,t,591.36,593.22,win(t,591.26,603.76,1))
   mark('mCur',1615,463,69,t,597.17,598.96)
   scope(win(t,603.87,611.81),()=>{
      letters('poor choice of',1573,340,48,W,t,607.20,608.82)
      mark('dQ',1768,340,61,t,609,609.77)
   })
 })
}
module.exports={data,metro}
