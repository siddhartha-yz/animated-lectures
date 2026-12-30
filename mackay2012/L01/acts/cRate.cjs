// 43:16–46:47. Original board, Exercise 1.3 and Fig 1.12.
// The coordinates at 2808.65 and after are shared with the two lecture plots in d.
const {c,W,K,Y,C,G,V,B,T,R,E,mix,scope,win,load,mark,at,label,disk,ring,box,line,arrow,stroke,brace,along,slant,ink,rgb}=require('./cInk.cjs')
const X=r=>216+672*r, Yp=p=>727-5600*p
// Odd-length majority decoder; successive terms use p(k+1)/p(k).
function pb(n,f=.1){
 if(!Number.isInteger(n)||n<1||!(n%2)||f<0||f>1)throw Error('odd repetition length')
 if(f>.5)return 1-pb(n,1-f)
 let v=(1-f)**n,s=0
 for(let k=1;k<=n;k++){v*=(n-k+1)/k*f/(1-f); if(k>n/2)s+=v}
 return s
}
async function init(){
 await load({
  'rate':'\\text{Rate}',
  'rProb':'\\text{Probability}', 'rof':'\\text{of}', 'rerr':'\\text{bit error}',
  'r1':['R_1',C], 'r3':['R_3',G], 'rn':['R_N',Y],
  rf:['f',C],rEquals:['=',C],r01:['0.1',C],r1tick:'1', rthird:['\\tfrac13',G],
  rlead:['\\simeq 3f^2',G], rpb:'P_b', rd:['10^{-15}',Y],rd2:['10^{-18}',Y],
  rEq:['\\simeq',W],rN:['N',Y],rq:['?',Y],rAppr:['\\simeq',Y],rNum:['61',Y],
  rOne:['1\\,\\mathrm{GB}',K],rReal:['61\\,\\mathrm{GB}',Y],
  rOut:['\\hat{s}',G],
  rwhat:'\\text{What}', ris:'\\text{is}',rneeded:'\\text{needed to deliver}',
 })
 if(Math.abs(pb(3)-.028)>1e-14||Math.abs(pb(61)-1.1003005e-15)>1e-22)throw Error('binomial check')
}
function graph(t){
 // Original axes are drawn first. The chart narrows to make room for the homework.
 const p=E(t,2672.05,2675.21),x0=mix(729,216,p),w=mix(897,672,p)
 const y0=727,x1=x0+w,x3=x0+w/3,y1=Yp(pb(1)),y3=Yp(pb(3))
 const final=E(t,2807.12,2808.65)
 const guide=1-final,s=mix(67,58,p)
 const tick=(x,y,h)=>line(x,y-h,x,y+h,W,3.3)
 along(x0,90,x0,y0+15,E(t,2597.38,2598.44),W,3.6)
 along(x0-18,y0,x1+76,y0,E(t,2598.42,2599.97),W,3.6)
 along(x1+55,y0-10,x1+76,y0,E(t,2605.1,2605.37),W,3.6)
 along(x1+76,y0,x1+55,y0+10,E(t,2605.33,2605.56),W,3.6)
 mark('rate',(x0+x1)*.5,y0+108,57,t,2601.79,2604.25)
 scope(E(t,2605.94,2606.24),()=>tick(x1,y0,12))
 mark('r1tick',x1,y0+53,55,t,2606.23,2606.96)
 along(x0-10,111,x0,90,E(t,2607.18,2607.55),W,3.6)
 along(x0,90,x0+10,111,E(t,2607.50,2607.93),W,3.6)
 // Preserve the hand-written full name until he specifically abbreviates it.
 const abr=E(t,2718.01,2720.19)
 const lx=mix(x0-320,x0-84,p), ly=361,fs=mix(59,31,p)
 scope(1-abr,()=>{
   mark('rProb',lx,ly-fs,fs,t,2609.11,2613.37)
   mark('rof',lx,ly+fs*.17,fs,t,2613.53,2614.47)
   mark('rerr',lx,ly+fs*1.35,fs,t,2614.53,2618.26)
 })

 mark('rpb',lx,ly,67,t,2720.01,2721.97)
 const m1=win(t,2631.03,2637.53,.64)
 const m3=win(t,2647.14,2653.19,.78)
 scope(guide,()=>{
   along(x1,y1,x0-10,y1,E(t,2619.01,2620.29),C,3.3,.87)
   const f=E(t,2622.62,2624.15)
   mark('rf',mix(x0-57,x0-211,f),y1,mix(68,56,f),t,2620.42,2621.78,1-E(p,.02,.33))
   mark('rEquals',x0-157,y1,56,t,2623.61,2624.23,1-E(p,.02,.33))
   mark('r01',x0-65,y1,54,t,2624.06,2625.09)
   along(x1,y1+16,x1,y0-15,E(t,2631.1,2632.51),C,3,.27+.66*m1)
   slant(x1,y0+83,51,t,2631.39,2632.43,C,m1,4)
   scope(E(t,2640.31,2641.06),()=>tick(x3,y0,12))
   mark('rthird',x3,y0+61,60,t,2641.22,2643.11)
   slant(x3,y0+111,57,t,2647.24,2648.12,G,m3)
   along(x3,y0-14,x3,y3+13,E(t,2653.70,2654.95),G,3,.54)
   along(x3,y3,x0-11,y3,E(t,2655.11,2656.14),G,3.3,.86)
   mark('rlead',x0-mix(162,90,p),y3,mix(64,40,p),t,2656.31,2659.99)
 })
 function point(x,y,u,col,hot){
   if(u>0){disk(x,y,12*u+3*hot,K);disk(x,y,(10+3*hot)*u,col)}
 }
 point(x1,y1,E(t,2625.44,2627.96),C,m1)
 mark('r1',x1-40,y1-54,s,t,2628.65,2631)
 const go=E(t,2653.46,2655.62)
 mark('r3',mix(x3,x3+55,go),mix(y0-116,y3-45,go),s,t,2644.43,2645.9)
 point(x3,y3,E(t,2654.76,2655.55),G,win(t,2665.77,2668.76,.49))
 // The two readings compare heights then abscissae; never join data by a false curve.
 const low=win(t,2663.26,2669.03,.78)
 along(x3+189,y1+22,x3+189,y3-18,E(t,2665.72,2667.5),G,5,low,16)
 along(x1-9,y0-63,x3+9,y0-63,E(t,2668.93,2670.72),Y,5,win(t,2668.67,2672.2,.52),16)
}
function task(t){
 const hide=1-E(t,2732.9,2734.72)
 const q=E(t,2686.84,2689.44)

 const ans=E(t,2732.63,2735.78)
 const word=1-E(t,2731.33,2733.01)
 scope(hide,()=>{
   const v=mix(1450,1345,q)
   mark('rd',v,mix(330,545,q),88,t,2680.44,2682.87,1-E(t,2696.98,2698.35))
   mark('rd2',1450,581,83,t,2683.49,2685.58,1-q)
   mark('rn',1240,170,107,t,2693.56,2695.13)
   along(1415,86,1338,177,E(t,2695.72,2696.29),Y,4,word,15)
   scope(word,()=>{
      mark('rwhat',1192,293,58,t,2698.53,2700.51)
      mark('rN',1314,293,65,t,2700.69,2701.69)
      mark('ris',1393,293,58,t,2701.82,2702.8)
      mark('rneeded',1461,395,58,t,2702.92,2708.06)
      mark('rd',1501,550,87,t,2708.49,2712.5)
      mark('rq',1688,551,86,t,2715.25,2716.61)
      mark('rpb',1196,552,82,t,2712.8,2715.05)
      mark('rEq',1320,548,74,t,2712.96,2713.67)
      slant(1196,611,109,t,2718.07,2720.21,C,win(t,2718.04,2724.17,.5))
   })
 })
 const x=mix(1503,1439,ans),y=mix(726,91,ans),z=mix(92,72,ans)
 scope(1-E(t,2746.49,2748.19),()=>{
   at('rN',x-1.4*z,y,z,t,2726.84,2727.57)
   at('rAppr',x-.09*z,y,z,t,2727.63,2728.5)
   at('rNum',x+1.17*z,y,z,t,2728.89,2730.47)
 })
}
function poly(pts,fill,col,w=2.4){
 c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath()
 if(fill){c.fillStyle=fill;c.fill()}
 if(col)stroke(col,w)
}
// One rectangular drive with a platter, spindle and pivoting read head,
// oblique projection. All 61 drive fronts remain countable in the stack.
function stack(t){
 const rack=E(t,2742.12,2746.33),wrap=E(t,2748.94,2751.64),inside=win(t,2753.54,2757.41,.59)
 const more=E(t,2798.11,2801.69)
 const factor=mix(1.41,1,rack),depth=mix(29,8.51,rack)
 const xc=1402,yc=mix(572,792,rack), sl=72,h=110
 const n=1+E(t,2741.67,2742.42)+E(t,2743.56,2744.21)+58*E(t,2745.09,2748.3)+10*more
 const copy=E(t,2759.12,2764.19)
 const w=318, l=-w/2, r=w/2
 const top=-n*depth
 scope(E(t,2736.9,2738.26)*(1-E(t,2807.09,2808.62)),()=>{
  c.save();c.translate(xc,yc);c.scale(factor,factor)
  const front=rgb('#123E58','#056474',copy)
  poly([[r,0],[r+sl,-h],[r+sl,-h+top],[r,top]],'#152F4B',B,2.7)
  box(l,top,w,-top,front)
  c.save();c.beginPath();c.rect(l-2,top,w+sl+5,-top+h+12);c.clip()
  for(let i=0;i<Math.ceil(n);i++){
    const y=-i*depth
    const a=Math.min(1,(n-i))
    const done=i<61?E(copy*61,i,i+1):1
    line(l,y,r,y,C,1.85,a)
    line(r,y,r+sl,y-h,B,1.4,a*.88)
    if(done>0)box(l+2,y-depth+1,done*(w-4),depth-2,G,.62)
    const wd=mix(9,2.9,rack)
    line(l+23,y-.47*depth,l+40,y-.47*depth,done>.8?W:Y,wd,a)
    line(r-83,y-.47*depth,r-16,y-.47*depth,K,wd,a)
  }
  c.restore()
  line(l,top,l,0,C,3.4);line(r,top,r,0,C,3.4)
  c.save();c.translate(0,top);c.transform(1,0,-sl/h,1,0,0)
  box(l,-h,w,h,'#145579',1,6)
  c.beginPath();c.roundRect(l,-h,w,h,6);stroke(C,3.7)
  for(const x of [l+10,r-10])for(const y of [-h+11,-11])disk(x,y,3.6,W)
  c.save();c.translate(-45,-h/2);c.scale(1.79,1)
  disk(0,0,47,'#99DEFB');ring(0,0,47,C,2)
  for(let j=18;j<44;j+=7)ring(0,0,j,'#1370AC',1.6,.62)
  disk(0,0,12,'#072B53');disk(0,0,6,W);c.restore()
  c.save();c.translate(94,-37);c.rotate(-.07-.24*copy)
  poly([[0,-11],[-80,-29],[-91,-24],[0,10]],Y,'#182940',2.4)
  disk(0,0,14,Y);disk(0,0,6,K);c.restore()
  c.restore()
  // MacKay wraps a single device label around a bundle, then points out the hidden volume.
  const band=wrap*(1-inside)*(1-E(t,2758.61,2760.79)+E(t,2767.36,2769.26))*(1-E(t,2779.84,2782.43))
  scope(band,()=>{
    const m=top*.5
    box(l-3,m-65,w+6,130,Y)
    poly([[r+3,m-65],[r+sl+3,m-65-h],[r+sl+3,m+65-h],[r+3,m+65]],'#ED9B25')
  })
  c.restore()
  mark('rOne',xc,yc+top*.5,69,t,2751.48,2753.32,band)
  mark('rReal',xc+17,86,70,t,2753.65,2755.41,inside)
  scope(E(t,2746.35,2748.14)*(1-E(t,2797.41,2798.75)),()=>{
    const a=band
    const u=1-a*(1-E(t,2779.05,2781.52))
    let x=1174
    ink('M '+x+' '+(yc+top)+' h -32 v '+(-top)+' h 32',C,3.6,1,u)
    mark('rNum',1078,yc+top*.5,62,t,2748.02,2749.19,u)
  })
  scope(win(t,2763.87,2779.25,.65),()=>{
    along(1662,527,1758,527,E(t,2764.29,2765.54),G,4.6,1,16)
    mark('rOut',1810,521,88,t,2765.70,2767.73)
    mark('rpb',1260,91,62,t,2770.57,2771.07)
    mark('rEq',1351,90,54,t,2771.04,2771.31)
    mark('rd',1481,88,69,t,2771.29,2773.03)
  })
 })
}
function draw(t){
 graph(t)
 if(t>=2675&&t<2748.2)task(t)
 if(t>=2736.88&&t<2808.7)stack(t)
}
module.exports={init,draw,pb,X,Yp,graph,stack}
