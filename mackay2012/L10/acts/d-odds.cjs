'use strict'
// pp.45–47. The two denominators on the upper board are the two
// evidence factors on the lower one. Track their actual ink positions,
// including the late addition of I. The first red contour is smooth.
// The other is frilly: he has just lost his green chalk.
const {c,E,win,mix,scope,math,load,layout,paint,row,at,under,rule,underline,line,disk,stroke,letters,label,hand,curve,tip,ink,rgb,C,T,G,Y,W,R,L,V,B,O,wrap}=require('./chalk.cjs')
const P=require('./d-prior.cjs'),D=require('./d-mixture.cjs'),S=require('./c-sum.cjs')
const {cond}=P
async function init(){await D.init()}
function ellipse(t,x,y,rx,ry,a,b,col=R,width=3.65){
 const v=E(t,a,b)
 if(v<.001)return
 c.beginPath()
 for(let j=0;j<=120;j++){
  const u=v*j/120,m=-.75*Math.PI+Math.PI*2.06*u
  const xx=x+Math.cos(m)*rx,yy=y+Math.sin(m)*ry-3*Math.cos(m)
  if(j)c.lineTo(xx,yy);else c.moveTo(xx,yy)
 }
 stroke(col,width)
}
function frill(t,x,y,rx,ry,a,b,col=R,width=3.54){
 const f=v=>{
  const p=-.73*Math.PI+2*Math.PI*v
  const X=Math.cos(p),Y=Math.sin(p)
  return [x+rx*Math.sign(X)*Math.pow(Math.abs(X),.651),y+ry*Math.sign(Y)*Math.pow(Math.abs(Y),.651)]
 }
 const n=16,q=E(t,a,b)
 if(q<.0001)return
 let path='M '+f(0).join(' ')
 for(let j=1;j<=n;j++){
   const u=f((j-1)/n),v=f(j/n)
   const dx=v[0]-u[0],dy=v[1]-u[1]
   const r=Math.hypot(dx,dy)
   const l=Math.min(21,r*.53)
   const Q1=[u[0]+.12*dx+dy/r*l,u[1]+.12*dy-dx/r*l]
   const Q2=[u[0]+.91*dx+dy/r*l,u[1]+.91*dy-dx/r*l]
   path+=' C '+[...Q1,...Q2,...v].join(' ')
 }
 ink(path,col,width,q)
}
const lift=t=>E(t,2935.35,2938.03)
function p2(t,split=0){
 const v=E(t,2883.13,2886.01)
 const y=mix(418,180,lift(t))
 const n=y-82*v
 const s=mix(87,61,v)
 const x0=mix(951,1391,split)
 const zoom=1-.447*split
 c.save();c.translate(x0+9*(1-split),y);c.scale(zoom,zoom);c.translate(-960,-y)
 const lhs=cond(t,mix(960,394,v),y,s,'L1 , L2 | set , H',2874.21,2884.67,{
   index:2,subAt:2914.83,subEnd:2916.07,
   detail:[[2874.25,2875.59],[2875.48,2876.47],[2876.35,2876.62],[2876.53,2877.72],[2878.26,2878.8],[2880.74,2882.63],[2882.52,2882.74],[2882.83,2883.82],[2883.85,2884.86]]
 })
 at('cb.eq',707,y,s,t,2885.17,2885.84)
 const lh=cond(t,1016,n,s,'set | L1 , L2 , H',2885.98,2896.73,{
   index:2,subAt:2914.08,subEnd:2914.82,
   detail:[[2886.09,2887.42],[2887.41,2889.12],[2889.32,2890.14],[2890.32,2891.28],[2891.27,2891.44],[2891.47,2892.51],[2894.69,2895.14],[2895.19,2895.95],[2895.96,2896.79]]
 })
 const pr=cond(t,1558,n,s,'L1 , L2 | H',2903.28,2907.74,{
   index:2,subAt:2913.58,subEnd:2914.23,
   detail:[[2903.24,2904.22],[2904.24,2904.83],[2904.82,2905.08],[2905.05,2905.84],[2905.91,2906.32],[2906.4,2907.03],[2907.1,2907.49]]
 })
 rule(t,781,y,1789,y,2908.41,2909.77,W,3.47)
 const ev=cond(t,1285,y+79,s,'set | H',2909.93,2914.92,{
   index:2,subAt:2914.15,subEnd:2914.93,detail:[[2909.97,2910.82],[2910.91,2912.07],[2912.1,2912.63],[2912.71,2913.39],[2913.38,2913.99]]
 })
 const d=win(t,2892.96,2897.08,.75)
 underline(t,lh.mid,n+57,lh.r-lh.l,2893.43,2894.57,C,3.62,d)
 const p=win(t,2923.18,2926.38,.77)
 for(let j=0;j<2;j++)under(t,lhs[1+2*j],2923.72+.36*j,2924.26+.36*j,j?O:Y,.72,p)
 const q=win(t,2926.11,2935.53,.91)
 underline(t,ev.mid,y+134,ev.r-ev.l,2926.25,2928.37,L,3.75,q)
 if(t>=3033.19)ellipse(t,ev.mid,y+79,(ev.r-ev.l)/2+27,56,3033.22,3035.34,R,3.57+split)
 c.restore()
 if(t>=2896.77&&t<2909.36){
   const v=win(t,2896.77,2909.36,1.32)
   scope(v,()=>row(t,1001,689,54,[['dh.pi1',2897.28,2898.12],['cb.eq',2899.25,2900],['dm.half',2900.31,2902.14]],.14))
 }
 return {x:x0+9*(1-split)+zoom*(ev.mid-960),y:y+79*zoom,rx:zoom*((ev.r-ev.l)/2+27),s:zoom}
}
function p1(t,split){
 if(split<.001)return
 const s=43,y=180
 scope(E(split,.927,.999),()=>{
   c.translate(-57,0)
   cond(t,258,y,s,'λ | set , H',0,1,{index:1})
   at('cb.eq',428,y,s)
   cond(t,587,y-57,s,'set | λ , H',0,1,{index:1})
   cond(t,836,y-57,s,'λ | H',0,1,{index:1})
   rule(t,471,y,940,y,0,1,W,3.18)
   const ev=cond(t,703,y+67,s,'set | H',0,1,{index:1})
   frill(t,ev.mid,y+71,(ev.r-ev.l)*.5+21,39,3066.33,3069.12,R,3.52)
 })
}
function equation(t,index){
 const second=index===2,y=second?746:492,s=58
 const lhs0=second?2948.34:2942.59
 const lhs1=second?2952.99:2947.37
 const lhs=cond(t,422,y,s,'H | set',lhs0,lhs1,{
   index,subAt:lhs0+1.59,subEnd:lhs0+2.09,add:second?2991.47:2989.48,
   detail:[[lhs0,lhs0+.98],[lhs0+1,lhs0+1.61],[lhs0+2.12,lhs0+2.54],[lhs0+2.52,lhs1-.45],[lhs1-.42,lhs1]]
 })
 const when=second?2967.39:2953.67
 at('cb.eq',710,y,s,t,when,when+.75)
 const a=second?2968.17:2954.77
 const b=second?2972.51:2959.92
 const ev=cond(t,1044,y-70,s,'set | H',a,b,{
   index,subAt:b-1.07,subEnd:b-.36,add:second?2997.86:2993.27
 })
 const pr=cond(t,1488,y-70,s,'H',second?2972.84:2960.09,second?2976.37:2963.1,{
   index,subAt:second?2974.27:2961.14,subEnd:second?2975.41:2962.1,add:second?2999.22:2995.06
 })
 const bar=second?2976.61:2963.28
 rule(t,805,y,1681,y,bar,bar+1.13,W,3.51)
 const ev0=cond(t,1244,y+71,s,'set',second?2977.76:2964.63,second?2980.93:2967.21,{add:second?3010.37:3008.37})
 if(second){
  const f=win(t,3054.69,3057.19,.6)
  underline(t,ev[1].x,y-26,ev[1].w,3054.72,3056.04,C,3.47,f)
 }else{
  frill(t,ev.mid,y-74,(ev.r-ev.l)*.5+17,41,3074.13,3076.76,R,3.48)
 }
 return ev
}
function join(t,p,ev){
 // The route turns down outside both fraction bars, then bends left
 // through the gap between the two rows.
 const from=[p.x+p.rx-2,p.y]
 const a=[from,[1834,p.y-81],[1871,518],[1745,584]]
 const b=[a[3],[1616,643],[1194,580],[ev.mid,625]]
 const u=E(t,3049.16,3053.49)
 curve(a,R,3.36,1,Math.min(1,1.959*u))
 curve(b,R,3.36,1,Math.max(0,(u-.51)/.49))
 tip(b,R,13.53,E(t,3053.01,3053.52))
}
function board(t){
 const v=E(t,3056.71,3061.09)
 const anchor=p2(t,v)
 if(t<2935.34)return
 letters('Model comparison',419,390,50,L,t,2937.27,2942.64)
 const a=equation(t,1),b=equation(t,2)
 const d=win(t,3001.93,3008.36,.93)
 if(d>.001)for(const p of [a,b]){
  const i=p.at(-2)
  under(t,i,3002.48,3004.17,R,.707,d)
 }
 if(t>=3041.25){
  letters('Parameter',312,77-30*v,45,R,t,3041.55,3044.61)
  letters('inference',532,77-30*v,45,R,t,3044.63,3046.48)
 }
 if(t>=3049)join(t,anchor,b)
 if(t>3056)p1(t,v)
 if(t>3080.01){
  const u=win(t,3081.48,3085.99,.87)
  underline(t,422,82,419,3081.83,3083.79,R,3.23,u)
  underline(t,417,430,431,3087.51,3089.67,L,3.52,1-E(t,3091.25,3092.63))
 }
}
function draw(t){
 if(t<2873.94)return D.draw(t)
 if(t<2876.63)return S.pan(E(t,2873.94,2876.63),()=>D.board(t),()=>board(t))
 board(t)
}
module.exports={init,draw,board,frill,ellipse}
