const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
// Follow the two-column board of the previous scene into the definition of P_II.
const Q=require('./c-failure.cjs')
const K=require('./c-tickets.cjs')
const {chalk}=S
async function init(){
 await load({
 dRow:[math`\mathbf h`,G],dTo:[math`\to 0`,C],dBig:['N',V],dSig:math`\displaystyle\sum`,dSigY:[math`\displaystyle\sum`,Y],
 dX:[math`\mathbf x`,T],dLe:[math`\leq`,W],dGe:math`\geq`,dEx:[math`\exists`,O],
 dInd:math`\mathbf{1}`,dIndY:[math`\mathbf{1}`,Y],dW:'1',dTwo:'2',dTr:'3',dP:'P',
 dIn:math`\in`,dNe:math`\ne`,dBar:math`\mid`,dBag:[math`\mathrm{bag}`,C],dDots:math`\ldots`,
 dColon:':',dHash:math`\#`,dHy:[math`\mathbf{H}`,Y],dArr:[math`\Longrightarrow`,V],
 dTilde:[math`\tilde{\mathbf n}`,O],dBNe:[math`\ne`,O],dNeZ:math`\ne\mathbf 0`,
 dPi:[math`\langle P_{\mathrm{II}}\rangle`,V],dPis:[math`\langle P_{\mathrm{II}}\rangle_{\mathbf H}`,V]})
}
function before(t){
 Q.board(2416.5)
 const left=win(t,2418.55,2426.48,.85),right=win(t,2420.11,2426.48,.88)
 underline(t,985,203,139,2418.55,2419.9,C,4.5,left)
 underline(t,1534,204,316,2420.11,2421.49,V,4.5,right)
 const hi=win(t,2428.47,2434.73,1.4)
 underline(t,1008,537,294,2428.47,2430.46,C,4,hi)
 const repl=E(t,2430.83,2433.6)
 box(678,547,553,312,'#000000',repl)
 row(t,967,604,78,[['dTo',2434.26,2435.64]])
 letters('by picking',926,699,54,W,t,2435.02,2437.97)
 dot('dBig',1097,699,71,t,2438.1,2439.05)
 letters('large',967,778,55,C,t,2438.88,2440.13)
 // The little extra term has already appeared on p.29. Do not lose the plus.
 if(t>=2443.6)scope(1-win(t,2466.03,2482.5,2),()=>local(393,729,.811,()=>K.count(t,0,0,1,2443.62)))
 underline(t,566,731,175,2453.92,2454.9,C,4,win(t,2453.92,2457.33,.87))
 underline(t,1097,746,59,2458.5,2459.51,V,4,win(t,2458.47,2462.18,.74))
 underline(t,1545,205,329,2461.25,2462.91,V,4.6,win(t,2461.24,2484.8,1.11))
 underline(t,1621,208,82,2463.87,2465.06,G,4,win(t,2463.85,2468.98,1.27))
 underline(t,1525,828,466,2472.6,2475.14,V,4,win(t,2472.5,2481.47,1.73))
 // Repeated rows: show the same h in every row. No numerical matrix is assumed.
 const show=win(t,2466.03,2482.5,2)
 if(show>.001){
  scope(show,()=>{
   dot('Hmat',173,700,81,t,2466.93,2468.23)
   const x=407
   for(let i=0;i<3;i++){
    const a=2469.05+.8*i
    const y=620+77*i
    rule(t,x-118,y,x-44,y,a,a+.36,G,4)
    dot('dRow',x,y,58,t,a+.17,a+.66)
    rule(t,x+44,y,x+118,y,a+.5,a+.86,G,4)
   }
   walls(t,259,554,566,835,2467.86,2469.55,G)
  })
 }
}
function walls(t,l,r,a,b,start,end,col=W){
 const d=(end-start)/2
 for(const i of [0,1]){
  let x=i?r:l,s=i?-1:1,p=E(t,start+i*d,start+(i+1)*d)
  ink('M '+(x+s*23)+' '+a+' H '+x+' V '+b+' H '+(x+s*23),col,4.4,p)
 }
}
function par(t,l,r,y,h,a,b,col=W){
 const d=(b-a)/2
 for(const i of [0,1]){
  const x=i?r:l,v=i?-1:1
  ink('M '+(x+v*32)+' '+(y-h)+' C '+(x-v*14)+' '+(y-h*.59)+' '+(x-v*14)+' '+(y+h*.59)+' '+(x+v*32)+' '+(y+h),col,4.9,E(t,a+i*d,a+(i+1)*d))
 }
}
function countText(t,x,y,s,a,col=W){
 letters('#clashes',x,y,s,col,t,a,a+2.56)
}
function prob(t,x,y,s,a=0,b=1,k='Hn'){
 return row(t,x,y,s,chalk('dP hopen '+k+' hclose',a,b),.045)
}
function member(t,x,y,s,k,a,b){return row(t,x,y,s,chalk(k+' dIn dBag',a,b),.117)}
function sumN(t,x,y,s,a,b,c0,d){
 dot('dSig',x,y,s,t,a,b)
 member(t,x,y+s*1.022,s*.505,'Hn',c0,d)
}
function pi(t,x,y,s,a=0,b=1){
 return row(t,x,y,s,chalk('faII hopen Hmat hclose',a,b),.06)
}
function clash(t,x,y,s,a,b){
 return row(t,x,y,s,chalk('Hmat hopen Hn hNeg cwTilde hclose heq zeroB',a,b),.067)
}
function event(t,omitPI=false){
 if(!omitPI&&t>=2491.25)pi(t,269,235,90)
 underline(t,269,311,321,2490.31,2491.43,V,4,win(t,2490.31,2493.22,.82))
 dot('heq',476,235,84,t,2491.42,2492.31)
 sumN(t,632,235,102,2492.28,2494.27,2494.42,2501.77)
 prob(t,849,235,78,2503.11,2506.82)
 dot('dInd',1042,235,111,t,2518.29,2520.54)
 par(t,1113,1780,235,157,2520.37,2525.71)
 row(t,1229,232,66,chalk('dEx cwTilde dColon',2526.6,2529.69),.09)
 row(t,1538,128,61,chalk('cwTilde dNe Hn',2529.86,2532.93),.16)
 member(t,1538,232,59,'cwTilde',2533.08,2536.49)
 clash(t,1534,332,56,2536.69,2542.22)
 const u=win(t,2559.88,2589.95,2.12)
 underline(t,1540,279,197,2560.54,2563.62,C,4,u)
 const v=win(t,2609.68,2613.94,1.22)
 underline(t,630,385,180,2610.13,2611.81,Y,3.8,v)
 underline(t,1540,378,325,2614.09,2617.65,G,3.5,win(t,2613.97,2624.08,1.93))
}
function graphTitle(t){
 const u=E(t,2649.98,2654.15)
 local(mix(1445,1390,u),mix(531,487,u),mix(1,.89,u),()=>{
  countText(t,-57,0,58,2547.28)
  row(t,136,0,62,chalk('dGe dW',2550.46,2553.01),.185)
  underline(t,-58,52,242,2645.12,2647.37,W,3.2,win(t,2645.05,2651.4,1.36))
 })
}
function continuity(t){
 if(t<2482.33)return before(t)
 const u=E(t,2482.33,2485.5)
 if(u<1){
  before(t)
  box(0,0,1920,890,'#000000',u)
  box(1350,60,485,149,'#000000')
 }
 const g=S.glyph('faII')
 const src=[{k:'faII',x:1452-96*g.dx,y:135-96*g.dy,s:96,a:-1,b:0,u:1},...layout(1622,133,80,'hopen Hmat hclose',.05)]
 const dst=layout(269,235,90,'faII hopen Hmat hclose',.06)
 paint(t,src.map((p,i)=>slide(p,dst[i],E(t,2485.26+.075*i,2489.72+.105*i))))
}
module.exports={init,before,continuity,event,graphTitle,countText,member,prob,sumN,pi,par,clash,walls}
