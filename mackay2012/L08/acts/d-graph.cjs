const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
const F=require('./d-event.cjs')
const {ticket}=require('./c-tickets.cjs')
const {chalk}=S
async function init(){
 await load({gCl:[math`\mathbf H(\mathbf n-\tilde{\mathbf n})=\mathbf 0`,Y],
 gNE:[math`\tilde{\mathbf n}\ne\mathbf n`,Y],gIN:[math`\tilde{\mathbf n}\in \mathrm{bag}`,Y],
 gN:[math`\mathbf n\in\mathrm{bag}`,C],gW:[math`1`,Y],
 gPlus:['+',Y],g0:['0',Y],gDs:[math`\cdots`,Y],gEx:math`\exists`})
}
function graph(t){
 const ox=367,oy=793,dx=195,dy=97
 rule(t,ox-49,oy,1098,oy,2651.92,2654.87,B,3,1,17)
 rule(t,ox,oy+17,ox,449,2650.11,2652.45,B,3,1,17)
 for(let i=0;i<=3;i++){
  let x=ox+i*dx,a=2654.55+i*.63
  rule(t,x,oy-9,x,oy+8,a,a+.25,B,3.3)
  dot(['h0','dW','dTwo','dTr'][i],x,839,54,t,a+.11,a+.63)
  const p=E(t,[2657.15,2660.32,2663.12,2664.16][i],[2658.29,2661.85,2663.92,2665.34][i])
  if(p>.0001)disk(x,oy-(i?dy:0),10.2*p,W)
 }
 rule(t,ox-9,oy-dy,ox+9,oy-dy,2661.65,2662.08,W,3.1)
 dot('dW',ox-48,oy-dy,53,t,2661.87,2662.91)
 scope(1-E(t,2719.25,2722.86),()=>F.countText(t,1106,842,45,2665.04))
 // Counts live on integer abscissas; the connecting stroke follows the board.
 const d=`M`+ox+' '+oy+' Q '+(ox+dx*.77)+' '+oy+' '+(ox+dx)+' '+(oy-dy)+' H 1068'
 ink(d,W,5.2,smooth(t,2673.04,2678.25))
 rule(t,ox,oy,ox+3.5*dx,oy-3.5*dy,2683.39,2686.09,Y,5.7)
 scope(1-E(t,2719.25,2722.86),()=>{
 F.countText(t,1429,643,60,2688.22,Y)
 rule(t,1243,640,958,514,2690.18,2691.85,Y,3.9,1,19)
 // He sweeps the white line again as he says "Zhoop!".
 ink(d,W,9,smooth(t,2695.93,2696.45),win(t,2695.92,2697.04,.21))
 rule(t,1195,744,1069,700,2695.86,2696.63,W,3.4,1,17)
 dot('dInd',1253,753,73,t,2696.69,2698.14)
 F.par(t,1306,1784,753,53,2698.15,2700.8)
 F.countText(t,1471,753,51,2700.84)
 row(t,1667,753,51,chalk('dGe dW',2703.37,2704.76))
 })
 // Show equality at 1; then point to the excess at the next two integers.
 for(let i=1;i<=3;i++){
  const a=2707.16+.84*i
  const x=ox+i*dx,u=win(t,a,2716.92,1.05)
  if(i>1){
   rule(t,x,oy-dy-13,x,oy-i*dy+15,a,a+1.09,Y,3.2,u,14)
   disk(x,oy-i*dy,9,Y,u)
  }else disk(x,oy-dy,12,Y,u)
 }
}
function compact(t,x,y,s,a=0,from=0){
 const finish=from||a+9.35
 dot('dSigY',x,y,s,t,a,a+1.14)
 dot('gNE',x,y+s*1.014,s*.493,t,a+1.21,a+5.51)
 dot('gIN',x,y+s*1.65,s*.49,t,a+5.58,finish)
}
function bound(t){
 const p=E(t,2719.25,2726.39),q=E(t,2728.71,2734.29)
 const shift=E(t,2865.6,2874.18)
 scope(1-E(t,2864.7,2868.59),()=>frame(960,440-46*p,1-.043*p,()=>F.event(t,t>=2864.7)))
 if(t>=2864.7)F.pi(t,mix(298.713,380,shift),mix(197.815,123,shift),mix(86.13,76,shift))
 scope(1-p,()=>F.graphTitle(t))
 const leave=E(t,2816.37,2821.61)
 scope(1-leave,()=>frame(mix(690,353,p),mix(650,604,p),mix(1,.643,p),()=>graph(t),690,650))
 const x=mix(1812,690,E(t,2730.54,2734.29)),y=mix(177,586,E(t,2728.76,2731.96))
 frame(mix(1260,1096,shift),mix(586,123,shift),1-.057*shift,()=>{
 dot('dLe',x,y,75,t,2727.23,2728.91)
 F.sumN(t,835,586,86,2737.65,2738.87,2738.92,2740.34)
 F.prob(t,1004,586,67,2740.3,2742.49)
 underline(t,1213,652,135,2745.35,2746.76,Y,4,win(t,2745.27,2755.58,1))
 compact(t,1213,586,90,2754.41,2767.19)
 rule(t,517,426,454,502,2748.17,2750.02,Y,3.8,win(t,2748.17,2754.36,.9),18)
 // There is a single test per rival, without any extra factor of P(n-tilde).
 dot('dIndY',1373,586,83,t,2774.46,2776.68)
 F.walls(t,1427,1830,527,641,2776.62,2778.17,Y)
 dot('gCl',1626,586,51,t,2778.16,2784.2)
 },1260,586)
 if(t>2768.03&&t<2778.22){
  const turn=E(t,2772.09,2773.97)
  scope(win(t,2768.04,2778.22,1.13),()=>ticket(t,1614,453,.377,0,turn,1,{outline:O,
   front:()=>dot('cwTilde',0,0,111),back:()=>row(t,0,0,94,'Hmat cwTilde heq Hz hQ')}))
 }
 const b1=win(t,2785.96,2806.02,1.86)
 underline(t,690,661,76,2786.06,2786.93,Y,4,b1)
 underline(t,298,273,300,2789.64,2791.93,V,4,b1)
 underline(t,1440,792,756,2792.78,2794.63,Y,4,b1)
 underline(t,1372,651,64,2810.49,2811.36,Y,3.9,win(t,2810.47,2817.69,1.13))
 underline(t,1214,780,178,2815.38,2817.58,Y,4,win(t,2815.36,2845.61,2.1))
 if(t>2816.3){
  const K=require('./c-tickets.cjs')
  scope(leave*(1-E(t,2861.21,2865.67)),()=>{
   local(352,488,.711,()=>K.count(t,0,0,1,2819.1))
   for(let i=0;i<4;i++){
    const a=2820.16+i*1.04,b=2836.72+.65*i
    const test=win(t,b,b+1.54,.47)
    const x=353+test*62,y=585+i*76
    if(t>a)scope(E(t,a,a+.83),()=>ticket(t,x,y,.337,0,E(t,b,b+.54),i,{outline:test>.3?Y:O,
      front:()=>dot('cwTilde',0,0,106),back:()=>row(t,0,0,92,'Hmat cwTilde heq Hz hQ')}))
   }
   // MacKay asks if any among the many terms match. Keep the question
   // until he describes the ones that would appear.
   for(let i=0;i<3;i++)dot(i===1?'gW':'gDs',1492+114*i,755,68,t,2839.72+.47*i,2840.61+.48*i)
  })
 }
 underline(t,1034,273,89,2826.71,2827.74,W,3.8,win(t,2826.71,2834.61,1))
 underline(t,690,662,76,2842.55,2843.78,Y,4,win(t,2842.51,2849.77,1.5))
 underline(t,297,274,288,2857.16,2858.99,V,4,win(t,2857.1,2863.89,1.13))
}
module.exports={init,graph,compact,bound}
