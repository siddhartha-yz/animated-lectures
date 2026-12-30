'use strict'
// pp.37 and 41. Keep x=12 fixed while the window widens. Its location
// relative to the centre and its likelihood are computed from one width.
const {c,E,win,mix,scope,math,load,at,row,under,rule,underline,line,disk,stroke,letters,label,hand,curve,tip,ink,rgb,C,T,G,Y,W,R,L,V,B,O}=require('./chalk.cjs')
const Q=require('./c-plots.cjs'),S=require('./c-sum.cjs'),D=require('./d-peak.cjs'),A=require('./c-code.cjs'),M=require('./window.cjs')
const {data,density,hues,mode,product,axes,geometry,graph,point,guide}=Q
const xs=[1.7,1.5,2],col=[T,B,L],l2=Q.peak((1.7+1.5+2)/3)
async function init(){
 await D.init()
 const dict={
  'dw.inf':[math`\lambda\to\infty`,Y],'dw.19':[math`\frac{1}{19}`,Y],
  'dw.19cm':[math`19\,\mathrm{cm}`,W],'dw.190cm':[math`190\,\mathrm{cm}`,W],
  'dw.mid':[math`\frac{a+b}{2}`,L],
  'dw.low':[math`\{`,C],'dw.high':[math`\}`,C],'dw.,':',',
  'dw.l':[math`P(\{x\}\mid\lambda)`,B],
 }
 data.forEach((x,j)=>{
   dict['dw.like'+j]=[math`P(x=`+x+math`\mid\lambda)`,hues[j]]
   dict['dw.x'+j]=[String(x),hues[j]]
   const s=xs[j].toFixed(1)
   dict['dw.new'+j]=[s,col[j]]
   dict['dw.p'+j]=[math`\mathtt{p(`+s+',l)}',col[j]]
 })
 for(let k=0;k<=14;k+=2)dict['dw.log'+k]=[k===0?'1':'10^{-'+k+'}',W]
 await load(dict)
}
const hi=[221,379,975,303],lo=[221,748,975,252]
function upper(t,w){
 const h=E(t,2440.79,2444.51)
 const p=geometry(hi,'like',{xmax:140*Math.pow(1000/140,h)})
 const {x,y,X,Y:yy}=p
 axes(t,p,0,1.25,{xticks:[1,10,100],yticks:[.1,.15,.2],text:34})
 const accent=win(t,2435.19,2479.77,1.12)
 const horizon=win(t,2444.44,2493.87,.85)
 const target=1/w
 if(horizon>.001){
  c.save();c.setLineDash([13,11])
  rule(t,x,yy(target),x+p.w,yy(target),2445.18,2448.14,W,2.73,.84*horizon)
  c.restore()
 }
 for(let j=0;j<3;j++){
   const s=2420.31+j*.36
   const f=l=>density(data[j],l,1,1+w)
   const color=hues[j]
   graph(t,p,f,s,s+1.98,color,5.28+(j===2?2.04*accent:0))
   const y0=96+j*93
   at('dw.like'+j,1553,y0,49,t,s,s+1.16)
   if(j===2){
     underline(t,1553,y0+46,379,2435.92,2437.89,color,3.76,accent)
     at('dw.inf',1553,414,52,t,2442.33,2444.64,1-E(t,2457.21,2459.74))
   }
   if(w>160){
    const u=(j===2?win(t,2477.16,2494.13,.64):win(t,2479.57+.42*j,2485.78,.68))*E(w,160,189)
    // The stationary point is a zero of E_l[x]−x_observed.
    let a=1e-6,b=1e4
    for(let k=0;k<45;k++){
     const mid=(a+b)/2
     if(mid-w/Math.expm1(w/mid)<data[j]-1)a=mid;else b=mid
    }
    disk(X(b),yy(f(b)),8.7*u,color)
   }
 }
 if(w<20)at('dw.19',149,yy(target),47,t,2449.38,2452.96,(1-E(t,2473.55,2475.13))*E(t,2450.29,2451.61))
 // This marker represents the exact limit.
}
function total(t){
 const p=geometry(lo,'product')
 axes(t,p,0,1.25,{text:31})
 graph(t,p,product,0,1,B,5.65)
 at('dw.l',1551,612,51,t,0,1)
}
function lower(t,w){
 const x=226,y=721,m=974,h=191
 const q=E(t,2457.14,2460.97)
 const v=E(t,2473.59,2477.47)*(1-E(t,2487.93,2489.55))+E(t,2491.48,2493.16)
 const u=E(t,2481.21,2483.23)
 const X=k=>x+m*(k-1)/w
 const Z=X(12)
 const left=x+m*.5
 const t0=2452.77
 rule(t,x-32,y,x+m+62,y,t0,t0+1.7,W,3.4,1,14)
 at('win.x',x+m+76,y+46,49,t,t0+1.1,t0+1.87)
 for(let j=0;j<2;j++){
  const a=x+m*j
  rule(t,a,y+9,a,y-13,2453.08+j*.42,2453.87+j*.42,W,3.4)
  at(j?'win.b':'win.a',a,y+44,49,t,2453.61+j*.44,2454.44+j*.44)
 }
 M.bracket(t,x,y-85,m,2453.25,2455.41,W,1-E(t,2456.14,2457.92))
 // The limiting density is uniform. Its height drops by ten as the
 // same screen width goes from representing 19 cm to 190 cm.
 const yt=y-h*q*19/w
 if(q>.001){
  c.beginPath();c.moveTo(x,y);c.lineTo(x,yt);c.lineTo(x+m,yt);c.lineTo(x+m,y)
  stroke(G,4.86)
  scope(.17,()=>{c.fillStyle=G;c.fillRect(x,yt,m,y-yt)})
 }
 const a=win(t,2457.87,2473.7,1)
 at('dw.19',x-55,y-h,52,t,2458.39,2460.06,a)
 const grip=E(t,2470.48,2472.26)
 M.cross(t,Z,y-15,8.1,0,1,hues[2],grip)
 const z=Z+80*(1-v)+33*v
 const yt0=477+32*v
 rule(t,z-12,yt0+41,Z,y-39,2470.34,2472.89,Y,3.61,1,15)
 at('dw.x2',z,yt0,52,t,2470,2472.26)
 rule(t,left,y+17,left,499,2481.3,2482.96,L,3.4)
 at('dw.mid',left,808,49,t,2482.13,2484.32)
 if(u>.001){
  const k=E(t,2482.23,2483.53)
  const low=Z<left?Z+12:left+5,high=Z<left?left-5:Z-12
  if(high>low)M.bracket(t,low,y-74,high-low,2482.16,2484.34,L,k*Math.min(1,(high-low)/68),9)
 }
 M.bracket(t,1543-47-153*v,712,94+306*v,2454.06,2455.81,W,1,12)
 const alpha=E(v,0,.036),alpha2=E(v,.96,.997)
 const initial=1-alpha,final=alpha2
 at('dw.19cm',1543,627,63,t,2453.52,2455.18,initial)
 at('dw.190cm',1543,627,63,t,0,1,final)
 if(initial+final<.999)label(Math.round(w)+' cm',1543,627,60,W,1-initial-final)
}
function compare(t){
 const narrow=1-E(t,2473.59,2477.47)+E(t,2487.93,2489.55)-E(t,2491.48,2493.16)
 const w=19*Math.pow(10,1-narrow)
 if(t<2496.14)scope(1-E(t,2494.12,2496.14),()=>upper(t,w))
 if(t<2452.58)scope(1-E(t,2449.47,2452.58),()=>total(t))
 if(t>2452.35&&t<2495.16)scope(1-E(t,2493.45,2495.16),()=>lower(t,w))
 if(t>2494.7){
  // Return to the same three observations and their product.
  scope(E(t,2494.7,2495.56),()=>{
    const p=geometry(Q.interp(lo,[248,698,1346,462],E(t,2495.97,2498.6)),'product')
    axes(t,p,0,1.31,{text:35})
    graph(t,p,product,2494.7,2497.67,B,5.72)
    at('dw.l',p.x+p.w/2,119,54,t,2496.27,2498.44)
    const q=win(t,2503.29,2512.47,.96)
    point(t,p,mode,product(mode),2503.27,2504.11,B,8.85,q)
    letters('unimodal',1353,291,54,L,t,2503.42,2505.46,1-E(t,2510.52,2513.08))
  })
 }
}
function alternate(t){
 const u=E(t,2515.12,2518.39)
 const hold=1-E(t,2517.95,2519.31)
 const x=1128,y=426,w=643,h=109
 const x0=228
 const rec=Q.interp([248,698,1346,462],[x0,362,724,259],u)
 const domain={xmin:.03,xmax:140,max:.14}
 const s=E(t,2519.13,2522.36)
 const p=geometry(rec,'product',s>0?domain:{})
 axes(t,p,0,1.23,{text:33,yticks:s>0?[.04,.08,.12]:[.0001,.0002,.0003],xticks:s>0?[.1,1,10,100]:[1,10,100],ticks:hold+E(t,2520.71,2522.31)})
 at('dw.l',mix(921,x0+362,u),mix(119,55,u),54-10*u,t,0,1)
 graph(t,p,product,0,1,B,5.72,hold)
 graph(t,p,l=>product(l,xs),2521.39,2526.35,B,5.72)
 if(t>=2516.4){
  const scale=46,top=226
  const r=row(t,1450,top,scale,[
   ['cb.set',2517.13,2517.86],['cb.eq',2517.86,2518.52,.22],
   ['dw.low',2518.48,2518.86,.22],['dw.new0',2519.47,2520.36,.03],
   ['dw.,',2520.34,2520.55,.01],['dw.new1',2520.46,2521.22,.15],
   ['dw.,',2521.06,2521.36,.01],['dw.new2',2521.27,2522.27,.15],['dw.high',2522.11,2522.54,.02]
  ],.08)
  M.strip(t,[x,y,w,h],2516.57,1.33)
  at('cg.a1',x+9,y+h+55,44,t,2517.6,2518.74)
  at('cg.b20',x+w-19,y+h+55,44,t,2517.95,2519.18)
  for(let j=0;j<3;j++){
   const xj=x+w*(xs[j]-1)/19,yj=y+h*[.53,.24,.76][j]
   const a=[2519.57,2520.34,2521.35][j]
   M.cross(t,xj,yj,8.5,a,a+.77,col[j])
   const v=win(t,2531.2+j*.66,2536.58,.77)
   under(t,r[3+2*j],a,a+.7,col[j],.72,v)
   if(v>.001)disk(xj,yj,6.9*v,col[j])
  }
  // Same ten equal cells as the early coarse histogram. One cell can no
  // longer distinguish any of the three locations.
  const bins=win(t,2538.54,2546.34,1.73)+win(t,2551.76,2555.37,.72)
  if(bins>.001){
   for(let j=1;j<M.wide.length;j++)rule(t,x+w*j/M.wide.length,y,x+w*j/M.wide.length,y+h,2538.75+j*.31,2539.29+j*.31,W,2.85,bins)
   M.shade(t,[x,y,w,h],0,1/M.wide.length,2541.64,2543.48,O,.22,bins)
  }
  const a=2523.67
  for(const [j,parts] of [['cg.like','cg.eq','dw.p0'],['cg.*','dw.p1','cg.*','dw.p2']].entries()){
   const b=a+2.26*j
   row(t,1453,692+82*j,42,parts.map((k,i)=>[k,b+i*.64,b+i*.64+.79]),.13)
  }
  if(t>=2554.36){
   hand('hurrah',1491,334,.96,t,2554.67,2556.12,Y)
   ink('M 1656 292 Q 1647 328 1648 347 M 1645 363 L 1646 366',Y,5.5,E(t,2556.02,2556.27))
  }
 }
 if(t<2523.76)return
 const f=geometry([x0,754,724,253],'product',domain)
 axes(t,f,2523.76,1.42,{text:33,xticks:[.1,1,10,100],yticks:[]})
 const YL=k=>f.y-f.h*(14-k)/14
 for(const k of [0,4,8,12]){
  const yc=YL(k)
  rule(t,x0-8,yc,x0+7,yc,2524.98,2525.34,W,2.7)
  at('dw.log'+k,x0-56,yc,34,t,2525.14+k*.079,2525.72+k*.079)
 }
 c.save();c.beginPath();c.rect(f.x-2,f.y-f.h-1,f.w+5,f.h+1);c.clip()
 M.trace(t,f.x,f.w,v=>YL(-Math.log10(product(f.val(v),xs))),2525.46,2529.65,B,5.53)
 c.restore()
 const focus=win(t,2529.09,2538.66,1.14)+win(t,2545.34,2552.17,1.22)
 if(focus>0){
  const b0=t<2540?2529.13:2545.64
  rule(t,p.X(l2),p.Y(product(l2,xs)),p.X(l2),p.y,b0,b0+1.46,T,3.23,focus)
  rule(t,f.X(l2),f.y-f.h,f.X(l2),f.y,b0+1.17,b0+2.87,T,3.15,focus)
  point(t,p,l2,product(l2,xs),b0,b0+.73,T,8,focus)
  disk(f.X(l2),YL(-Math.log10(product(l2,xs))),7.84*focus,T)
 }
}
function draw(t){
 if(t<2420.15)return D.draw(t)
 if(t<2422.55)return S.pan(E(t,2420.15,2422.55),()=>D.fit(t),()=>compare(t))
 if(t<2515.12)return compare(t)
 alternate(t)
}
module.exports={init,draw,alternate}
