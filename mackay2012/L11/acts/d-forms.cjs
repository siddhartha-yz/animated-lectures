const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S

const prev=require('./c.cjs')
const mix1=require('./c-weight.cjs')
const snap=require('./c-demo.cjs')
const {plane}=require('./c-screen.cjs')
const quiet='#BACEE0'
async function init(){
 await prev.init()
 await load({
  dfamily:[math`\{\pi_k\}_{k=1}^K`,O], dindex:[math`i=1,\ldots,I`,W],
  dsi:[math`\sigma_i^{(k)}`,Y],dsi2:[math`\left(\sigma_i^{(k)}\right)^2`,Y],
  dsik:[math`\sigma^{(k)}`,Y],dsk:[math`{}^{(k)}`,Y], dscript:[math`{}_i`,Y],
  dxi:[math`x_i^{(n)}`,C],dmi:[math`m_i^{(k)}`,R], dx:[math`x^{(n)}`,C],dm:[math`m^{(k)}`,R],
  dis:[math`\displaystyle\sum_i`,W],dns:[math`\displaystyle\sum_n`,W],
  dks:[math`\displaystyle\sum_{k'}`,W], dhalf:math`\tfrac12`,
  dprod:[math`\displaystyle\prod_i\sigma_i^{(k)}`,Y], dscale:[math`\dfrac{1}{\prod_i\sigma_i^{(k)}}`,Y],
  dpi:[math`\pi_k`,O], dpip:[math`\pi_{k'}`,O],
  dnum:[math`\left(x_i^{(n)}-m_i^{(k)}\right)^2`,V],
  dGauss:[math`\mathcal{N}\!\left(\mathbf x^{(n)};\mathbf m^{(k)},\mathbf\Sigma_k\right)`,W],
  dGaussP:[math`\mathcal{N}\!\left(\mathbf x^{(n)};\mathbf m^{(k')},\mathbf\Sigma_{k'}\right)`,W],
  dbook:[math`\mathcal N_k(\mathbf x^{(n)})`,C],dbookp:[math`\mathcal N_{k'}(\mathbf x^{(n)})`,C],
  dinv:[math`\dfrac{1}{N}`,W],dminusone:[math`-1`,quiet]
 })
}
function leaf(t,x,y,w,h,a,b,col,alpha=1){
 const z=E(t,a,b)
 if(z<.001)return
 c.beginPath();c.ellipse(x,y,w,h,0,-1.47,-1.47+z*2*Math.PI);stroke(col,5.4,alpha)
 disk(x,y,6.5,col,E(t,b-.25,b+.16)*alpha)
}
function pair(t){
 leaf(t,660,507,80,230,2618.05,2620.65,C)
 leaf(t,1190,483,257,96,2620.43,2622.55,T)
}
function start(t){
 const z=E(t,2546.94,2551.2),d=E(t,2555.83,2562.38)
 const x=mix(1391,981,z),y=mix(218,244,z)
 if(!z)return prev.draw(t)
 scope(1-d,()=>frame(500,413,1-.23*z,()=>{
   scope(1-E(t,2546.94,2548.38),()=>plane(t,'lozenge'))
 },500,413))
 scope(1-z,()=>{
   kcard(t,1394,218,'bn2',2517.11,2521.46,79)
   const xx=1391,yy=539,rx=71.04,ry=219.04
   c.beginPath();c.ellipse(xx,yy,rx,ry,0,-Math.PI*.5,Math.PI*1.5);stroke(G,5)
   disk(xx,yy,6.5,W)
   arrow(xx,yy,xx+rx,yy,Y,4.1,1,14.6);arrow(xx,yy,xx,yy-ry,C,4.1,1,14.6)
 })
 scope(1-E(t,2563.2,2568.14),()=>frame(960,mix(437,166,d),1-.29*d,()=>{
   hand('soft',601,438,1.16,t,2548.11,2551.52,C)
   at('bK',819,438,101,t,2551.43,2552.21)
   letters('means',1036,438,102,W,t,2552.14,2553.72)
   letters('II',1301,438,85,Y,t,2554.6,2555.82)
   underline(t,951,523,851,2555.53,2557.09,C,4.3)
 }))
}
function kcard(t,x,y,n,a,b,s){row(t,x,y,s,['bK','beq',n],.22)}
function old(t){
 const q=E(t,2566.21,2572.77)
 const u=E(t,2572.72,2579.45)
 const v=E(t,2588.05,2591.59)
 const see=E(t,2621.93,2627.14)
 const x=mix(960,470,u)+490*see
 const y=mix(481,627,q)+26*see
 const target=E(t,2625.6,2631.35)
 scope((E(t,2559.75,2563.64)*(1-win(t,2614.34,2628.28,3.0))*(1-E(t,2673.06,2676.19))),()=>{
  frame(x,y,mix(.782,.525,Math.max(u,target))-.013*see,()=>mix1.update(2009.82))
  const rise=E(t,2567.07,2571.25)
  if(t<2592.66){
   const x2=533,y2=257
   const z=1-E(t,2587.24,2592.66)
   scope(z,()=>{
     letters('Update',mix(733,356,u),y2,71,W,t,2566.62,2568.27)
     at('csig2',mix(1086,683,u),y2,89,t,2568.17,2571.18)
   })
  }
 })
 if(t>=2571&&t<2628.2){
  scope(1-E(t,2614.28,2618.7),()=>{
   const center=mix(1365,514,v)
   frame(center,mix(448,343,v),.76,()=>{
    row(t,960,419,84,[['cbeta',2574.94,2576.29],['bd',2575.82,2577.49,.026],['bl',2577.28,2577.63,.04],['bmk',2577.5,2579.02,.06],['bc',2578.93,2579.38,.04],['bx',2579.39,2580.84,.08],['br',2580.91,2581.58,.03]],.13)
    underline(t,961,520,657,2581.99,2584.61,C,4.1,1-v)
    rule(t,669,511,806,303,2589.84,2592.68,R,5.3)
   },960,419)
  })
  // Replace the one common beta by the indices spoken and chalked.
  const v1=E(t,2600.82,2602.98)
  const v2=E(t,2614.12,2618.22)
  const q1=E(t,2608.73,2611.71)
  const x2=mix(1348,962,v2),y2=mix(342,158,v2)
  scope(1-E(t,2626.99,2628.18),()=>{
   const z=E(t,2599.48,2602.41)
   at('csig',x2-35,y2,111,t,2592.2,2594.6)
   at('dsk',x2+36,y2-25,83,t,2595.13,2598.1)
   at('dscript',x2+8,y2+31,91,t,2601.91,2603.1)
   at('dindex',1347,625,74,t,2603.29,2607.32,1-v2)
   underline(t,x2+8,y2+89,68,2608.91,2611.02,Y,4.3,win(t,2608.75,2613.21,1.11))
   underline(t,x2+44,y2-23,84,2612.32,2614.15,Y,4.1,win(t,2612.17,2616.13,.83))
  })
  scope(1-E(t,2622.92,2625.26),()=>pair(t))
 }
}
function variance(t){
 const x=948,y=291
 const sup=E(t,2651.01,2653.89)
 const p=layout(x,y,72,[['dsi2',2628.12,2632.23],['beq',2635.31,2636.54,.26],['dns',2636.65,2638.62,.59],['bresp',2638.57,2641.49,.12],['bl',2641.46,2642.7,.13],['dx',2642.76,2644.42,.07],['bmin',2644.44,2645.36],['dm',2645.48,2648.11],['br2',2648.09,2649.28,.07]],.11)
 const q=layout(x,y,72,['dsi2',['beq',-1,0,.26],['dns',-1,0,.59],['bresp',-1,0,.12],['bl',-1,0,.13],['dxi',-1,0,.07],'bmin','dmi',['br2',-1,0,.07]],.11)
 for(let i=2;i<p.length;i++)p[i].y=q[i].y=y-123
 morph(t,p,q,sup,[0,1,2,3,4,-1,6,-1,8])
 rule(t,q[2].l-35,y,q.at(-1).r+23,y,2654.13,2655.35,W,4.5)
 const xx=(q[2].l+q.at(-1).r)*.5
 const z=row(t,xx,y+92,72,[['dns',2655.16,2656.38],['bresp',2656.31,2659.2]],.13)
 at('dminusone',z[1].r+91,y+92,59,t,2666.09,2667.6,win(t,2665.91,2671.16,1.46))
 rule(t,z[1].r+29,y+159,z[1].r+148,y+34,2669.36,2670.48,R,4.6,win(t,2669.32,2672.17,.86))
}
function sigma(t){
 const a=E(t,2682.44,2688.89)
 const h=E(t,2703.61,2707.17)
 const x=mix(776,1008,a),y=372
 at('cep',x-91,y+61,135,t,2688.81,2689.83)
 at('bmin',x+9,y-33,73,t,2690.98,2692.04)
 at('dhalf',x+75,y-33,64,t,2694.78,2696.02)
 at('dis',x+159,y-33,74,t,2695.89,2697.55)
 at('dnum',x+423,y-104,58,t,2697.43,2698.38)
 rule(t,x+236,y-32,x+623,y-32,2698.32,2698.88,W,3.8)
 at('dsi2',x+423,y+35,60,t,2698.64,2700.43)
 // The component normalising factor is retained from assign.m.
 at('dscale',x-270,y+65,65,t,2700.41,2703.43)
}
function form(t,weight=false){
 const z=E(t,2740.22,2742.43)
 const x=1079,y=431
 const left=layout(603,y,91,['bresp','beq'],.23,1)
 paint(t,left)
 const xt=1137
 row(t,xt,y-134,91,[['dpi',2740.86,2742.39],['dbook',-1,0,.18]],.12)
 rule(t,622,y,1585,y,-1,0,W,4.7)
 row(t,xt,y+139,87,['dks',['dpip',2743.08,2744.91],['dbookp',-1,0,.18]],.17)
}
function weight(t){
 at('dpi',438,443,106,t,2750.08,2751.71)
 at('beq',579,443,94,t,2751.46,2752.21)
 row(t,939,308,98,[['dns',2752.16,2753.32],['bresp',2753.31,2755.51]],.14)
 rule(t,683,443,1214,443,2755.14,2756.33,W,5.6)
 at('bN',946,553,111,t,2756.43,2757.66)
 ink('M669 124 C 949 85 1043 139 1217 161 Q 1354 178 1367 299 C 1384 437 1359 555 1398 665 Q 1234 781 835 713 Q 650 692 438 724 Q 278 749 290 498 Q 273 326 321 316 Q 364 119 669 124',O,4.6,E(t,2757.67,2761.08))
}


function draw(t){
 if(t<2568.18)start(t)
 if(t>2559&&t<2682)old(t)
 if(t>=2624&&t<2688){
  const rise=E(t,2675.28,2678.5)
  scope(1-E(t,2682.81,2688.44),()=>frame(mix(960,1468,rise),mix(291,421,rise),1-.33*rise,()=>variance(t),960,291))
 }
 const leave=E(t,2699.67,2703.13)
 if(t>2677&&t<2703.17){
  const p=E(t,2677.21,2681.03)
  scope(p*(1-leave),()=>frame(mix(542,478,p),446,.7,()=>{
   mix1.formula(2029)
   underline(t,1221,237,136,2682.63,2684.7,Y,4.9)
  },1187,348))
 }
 const compact=E(t,2705.87,2710.23)
 const widen=E(t,2701.22,2706.33)
 const lose=E(t,2732.91,2736.75)
 const wrap=E(t,2735.23,2739.43)
 if(t>2684&&t<2739.44){
  scope(1-wrap,()=>frame(mix(1419,944,widen),mix(432,181,compact)-63*wrap,.72+.28*widen-.32*compact-.13*wrap,()=>sigma(t),1153,371))
  const shift=E(t,2721.12,2726.17)
  scope((1-lose)*compact,()=>frame(mix(960,554,shift),558,.74,()=>pair(t),960,486))
  if(t>2720.17){
   scope((1-lose)*shift,()=>{
    at('cpri',1411,444,70)
    rule(t,1206,523,1602,385,2723.56,2726.11,R,5)
    at('dfamily',1410,619,82,t,2729.26,2734.37)
   })
  }
 }
 if(t>2734){
  const v=E(t,2746.29,2751.11)
  const grow=E(t,2735.19,2739.07)
  const h=E(t,2737.79,2741.34)
  const i=E(t,2766.57,2769.33)
  const f=E(t,2764.67,2766.94)
  scope(grow*(1-f),()=>frame(mix(960,492,v),mix(563,439,h),.81+.19*h-.38*v,()=>form(t,true)))
  scope(1-i,()=>frame(1390,431,.675,()=>weight(t),821,435))
 }
}
module.exports={init,draw,variance,weight,pair,form,sigma,kcard}
