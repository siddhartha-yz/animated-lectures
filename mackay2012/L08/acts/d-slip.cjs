const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
// The same two faces as in the preceding board. The diagram explains what
// belongs in the indicator. It never assigns numerical syndromes.
const {ticket,bag}=require('./c-tickets.cjs')
function card(t,x,y,u,which,rot=0,s=.58){
 ticket(t,x,y,s,rot,u,0,{outline:which?O:Y,
 front:()=>dot(which?'cwTilde':'Hn',0,0,109),
 back:()=>dot('Hz',0,0,107)})
}
function slips(t){
 if(t<2494.2||t>=2646.4)return
 const last=1-E(t,2641.63,2646.4),q=win(t,2541.21,2559.26,3.21)
 scope(last*(1-q),()=>{
  bag(t,384,641,.526,{a:2494.84,b:2498.15,pile:2496.18,step:.327,flip:i=>E(t,2564.28+i*.22,2565.3+i*.22),back:()=>row(1,0,0,94,'Hmat Hn',.1),focus:2564.4})
  const u=E(t,2503.26,2506.43),v=E(t,2512.86,2514.86),away=E(t,2540.33,2544)
  const [xx,yy]=arc([384,551],[877,567],u,-39)
  scope(u*(1-away),()=>card(t,xx,yy,E(t,2536.58,2538.01),0,0,.315+.261*u))
  const [x2,y2]=arc([357,592],[877,728],v,-8)
  scope(v*(1-away),()=>card(t,x2,y2,E(t,2537.12,2538.76),1,0,.315+.261*v))
  scope(win(t,2514.86,2525.61,1.13),()=>{
   const y=647
   rule(t,1162,y,1301,y,2514.83,2515.58,T,4,1,21)
   dot('dW',1389,y,79,t,2515.39,2516.33)
   letters('or',1489,y,49,W,t,2516.09,2516.51)
   dot('h0',1594,y,79,t,2516.39,2517.39)
  })
  // The three quick comparisons happen at his three spoken checks.
  for(let i=0;i<3;i++){
   const a=2567.82+i*.67,u=E(t,a,a+.59),v=E(t,a+.72,a+2.08)
   scope(Math.min(1,u*6)*(1-v),()=>{
    const [x,y]=arc([399,577],[846,566+19*i],u,-23)
    ticket(t,x+362*v,y+137*v,.31+.25*u,.09*(1-u)+.17*v,1,i,{outline:B,back:()=>row(1,0,0,83,'dNe Hz')})
   })
  }
  const exit=E(t,2588.19,2591.21),enter=E(t,2571.91,2573.7)
  scope(enter*(1-exit),()=>{
   for(const i of [0,1]){
    const a=i?2575.59:2571.91,p=E(t,a,a+1.57)
    const [x,y]=arc([374,577],[884,557+174*i],p,-55)
    const excite=win(t,i?2576.91:2573.32,i?2577.73:2574.34,.35)
    scope(Math.min(1,p*4),()=>card(t,x,y-18*excite,1-E(t,2574.19+i*4.08,2575.18+i*4.08),i,0,.31+.29*p))
   }
   row(t,1390,715,79,S.chalk('Hn dNe cwTilde',2578.82,2581.1),.17)
   dot('hQ',1629,715,78,t,2587.1,2588.1)
  })
  const choose=E(t,2593.87,2596.73),two=E(t,2614.44,2616.58),one=win(t,2609.15,2614.07,.94)
  const [x,y]=arc([375,559],[882,632],choose,-30)
  scope(choose*(1-.65*one),()=>card(t,x,y-81*two,1-E(t,2600.05,2601.17)+E(t,2606.31,2607.47)-E(t,2621.45,2623.41),0,0,.309+.32*choose))
  scope(one,()=>row(t,1410,711,67,S.chalk('Hn faOut dBag',2609.21,2610.95)))
  const [xx2,yy2]=arc([375,559],[882,726],two,-49)
  scope(two,()=>{
    card(t,xx2,yy2,1-E(t,2622.1,2623.91),1,0,.31+.32*two)
    row(t,1415,702,64,S.chalk('Hmat Hn heq Hmat cwTilde',2616.5,2619.4),.104)
    underline(t,1414,769,347,2627.89,2629.97,V,3.1,win(t,2627.85,2634.66,1.2))
  })
 })
}
module.exports={slips}
