const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
async function init(){await load({dnLP:math`\Biggl(`,dnRP:math`\Biggr)`,dnJ:[math`J`,Y]})}
// Form the equivalent fixed point as the two equations are taken
// together, keeping each term on the page. PDF 55–56.
function equivalence(t,x,y,s){
 return layout(x,y,s,[
  ['cuXM',2563.13,2564.84],['aEq',2564.36,2564.95,.22],['cTan',2564.72,2566.18,.24],
  ['dnLP',2565.79,2566.74,.05],['cuB',2566.45,2567.31,.06],['chm',2567.07,2568.34,.065],
  ['cplus',2568.08,2568.66,.17],['cuB',2568.46,2569.26,.18],['cgs',2568.92,2569.81,.075],
  ['cJ',2569.52,2570.71,.14],['cuX',2570.07,2571.44,.16],['dnRP',2570.95,2571.8,.06]
 ])
}
function names(t){
 const move=E(t,2636.44,2642.18),x=960-509*move
 const rows=[['Mean field theory',2607.75,2614.11,C],['Curie–Weiss',2615.12,2620.39,V],
   ['Feynman trick',2624.03,2628.54,Y],['Feynman–Bogoliubov',2630.03,2635.78,G]]
 rows.forEach(([str,a,b,col],i)=>{
  const y=175+168*i
  letters(str,x,y,82-13*move,col,t,a,b,1-E(t,2662.81,2666.84),{maxWidth:1098-411*move})
 })
 const mid=1345
 const carry=E(t,2662.34,2668.73)
 dot('cfA',mid-385*carry,301+138*carry,104,t,2642.38,2645.45)
 scope(move*(1-E(t,2661.57,2663.56)),()=>{
  rule(t,mid,424,mid,522,2647.76,2649.31,Y,4.64,1,18)
  letters('Minimise',mid,610,69,Y,t,2648.03,2649.78)
 })
 const out=E(t,2657.74,2662.51)
 underline(t,mid,391,290,2653.16,2655.51,C,4.4,1-out)
}
function draw(t){
 if(t>=2553.41&&t<2591.46){
  const k=E(t,2581.27,2584.93),m=E(t,2585.01,2591.83)
  scope(E(t,2554.48,2556.11)*(1-E(t,2579.72,2581.98)),()=>{
   const a=row(t,960,171,73,[['cuBias',2555.03,2555.88],['aEq',2555.74,2556.24,.26],['cuB',2556.97,2557.72,.17],['cuLpar',2557.24,2558.21,.06],
    ['cgs',2557.41,2558.91,.08],['cJ',2558.14,2559.46,.12],['cuX',2558.77,2560.21,.17],['cplus',2559.56,2560.41,.18],['chm',2560.11,2561.12,.18],['cuRpar',2560.86,2561.77,.05]])
   const d=row(t,960,378,73,[['cuX',2560.68,2561.73],['aEq',2561.32,2562.07,.25],['cTan',2561.92,2562.93,.23],
    ['ctleft',2562.21,2562.91,.049],['ca',2562.52,2563.43,.054],['ctright',2562.91,2563.91,.056]])
   under(t,a[5],2573.2,2575.47,Y,.78,1-E(t,2577.54,2579.84))
   rule(t,960,479,960,559,2563.75,2565.47,W,3.86,1,15)
  })
  const eq=paint(t,equivalence(t,960,689-446*k,81-4*k))
  under(t,eq[9],2573.51,2575.91,Y,.81,1-E(t,2577.54,2580.23))
 }
 if(t>=2582.71&&t<2610.93){
  const f=1-E(t,2606.14,2610.93),k=E(t,2591.21,2597.87)
  if(t>=2591.46)scope(1-k,()=>paint(t,equivalence(t,960,243,77)))
  const y=491-133*k
  letters('Mean field theory',960,y,92,C,t,2584.33,2586.22,1-E(t,2605.15,2607.74))
  scope(f,()=>{
   scope(1-E(t,2588.51,2590.37),()=>letters('Mean field approximation',960,675,75,G,t,2586.28,2588.04))
   letters('is a variational method',960,y+158,84,G,t,2589.27,2591.52)
   underline(t,960,y+225,844,2598.54,2601.03,G,4.23,1-E(t,2601.48,2604.68))
  })
 }
 if(t>=2607.75&&t<2668.73)names(t)
}
module.exports={init,draw}
