'use strict'
// pp.42–43. The events return to their original positions. The two
// predictions here are the limiting choices among the curves on p.32,
// not estimates fitted to the data. No new data have been introduced.
const {c,E,win,mix,scope,math,load,layout,paint,row,at,under,rule,underline,line,disk,stroke,letters,label,hand,curve,tip,ink,rgb,C,T,G,Y,W,R,L,V,B,O}=require('./chalk.cjs')
const Q=require('./c-plots.cjs'),S=require('./c-sum.cjs'),D=require('./d-window.cjs'),P=require('./c-board.cjs'),M=require('./window.cjs')
async function init(){
 await D.init()
 await load({
  'dh.one':['1',L],'dh.two':['2',L],
  'dh.L1':[math`\lambda_1`,Y],'dh.L2':[math`\lambda_2`,O],
  'dh.pi1':[math`\pi_1`,Y],'dh.pi2':[math`\pi_2`,O],
  'dh.I':['I',R],'dh.comma':',','dh.pos':[math`\lambda>0`,Y],
  'dh.ten0':['0.1',Y],'dh.ten1':['1',Y],'dh.ten2':['10',Y],'dh.ten3':['100',Y],
  'dh.exp':[math`e^{-x/\lambda}`,G]
 })
}
function setup(t){
 const rect=[309,140,1302,137]
 M.strip(t,rect,2558.77,1.42)
 M.dots(t,rect,2559.76,2.88,C,3.6)
 at('cg.a1',344,335,49,t,2561.32,2562.77)
 at('cg.b20',1588,335,49,t,2561.88,2563.44)
 const pair=E(t,2583.82,2586.87)
 const move=E(t,2573.77,2577.44)
 letters('parameters',634,491-70*move,64,C,t,2571.57,2573.45)
 letters('models',1286,491-70*move,64,L,t,2572.86,2574.17)
 at('dp.λ?',634,630,82,t,2578.4,2579.71)
 const q=win(t,2587.61,2591.35,.72)+win(t,2594.41,2599.55,.56)
 const x=989,w=589,y=777,h=262
 const YP=l=>v=>y-h*(Q.density(1+19*v,l)/.504)
 if(t>=2576.89){
   M.axes(t,[x,y,w+36,h+24],2576.91,2578.15)
   at('win.x',1639,811,49,t,2577.95,2578.58)
   M.trace(t,x,w,YP(2),2578.01,2579.85,Y,5.53,pair?1-.035*pair:1)
   M.trace(t,x,w,YP(10),2584.44,2586.83,O,5.53)
   const z=win(t,2589.87,2598.11,1.73)
   underline(t,1287,462,199,2588.34,2590.34,L,4.16,q)
   if(z>.001){
    const focus=win(t,2594.31,2596.13,.46)
    for(let i=0;i<2;i++){
     const a=1047+i*270
     const p=YP(i?10:2)((a-x)/w)
     rule(t,a+(i?-15:57),p-(i?125:98),a+4,p-9,2594.22+i*.16,2595.24+i*.16,i?O:Y,3.28,focus,12)
    }
   }
 }
}
// Build a conditional from independently addressable pieces. When a new
// hypothesis subscript or a background assumption is written, open up
// just that slot. The neighbouring symbols remain in place.
const token={P:'cb.(',')':'cb.)','|':'cb.|',x:'cb.x',set:'cb.set',λ:'cb.λ',H:'cb.H',L1:'dh.L1',L2:'dh.L2',pi1:'dh.pi1',pi2:'dh.pi2',I:'dh.I',',':'dh.comma'}
function cond(t,x,y,s,src,a,b,opt={}){
 const {index=0,subAt=-1,subEnd=0,detail=null,add=-1,stop=add+1.01,align=.5}=opt
 const visible=E(t,subAt,subEnd)
 const extra=add<0?0:E(t,add-.58,add+.18)
 const keys=['P',...src.split(' '),')']
 const spans=[0]
 const before=keys.map((k,j)=>{
  let pad=k==='|'?.123:k===','?.027:k===')'?.024:keys[j-1]===','?.08:keys[j-1]==='|'?.125:.025
  if(keys[j-1]==='H'&&index)pad+=.38*visible
  const code=token[k]
  spans.push(spans.at(-1)+(k==='|'?.47:k===','?.41:k===')'?.62:k==='set'||k==='P'?1.48:1))
  return [code,0,1,pad,1]
 })
 const slots=before.map(([k,_a,_b,pad,alpha],i)=>[k,detail?.[i]?.[0]??mix(a,b,spans[i]/spans.at(-1)),detail?.[i]?.[1]??mix(a,b,spans[i+1]/spans.at(-1)),pad,alpha])
 const plain=layout(x,y,s,slots,.04,align)
 let poses=plain
 if(extra>.001){
  const last=[...slots.at(-1)]
  const has=keys.includes('|'),reserve=keys.at(-2)==='H'&&index?.38*visible:0
  last[3]=.03
  const more=layout(x,y,s,[...slots.slice(0,-1),[has?'dh.comma':'cb.|',add,add+.31,reserve+(has?.034:.111),extra],['dh.I',add+.18,stop,has?.06:.12,extra],last],.04,align)
  const xshift=(more.at(-1).x-plain.at(-1).x)*(1-extra)
  poses=more.map((p,i)=>{
    const dx=i===more.length-1?-xshift:(plain[0].x-more[0].x)*(1-extra)
    return {...p,l:p.l+dx,r:p.r+dx,x:p.x+dx}
  })
 }
 paint(t,poses)
 const p=poses[keys.indexOf('H')]
 if(p&&index&&t>p.a)at(index===1?'dh.one':'dh.two',p.r+s*.14,y+s*.424,s*.61,t,Math.max(p.a,subAt),Math.max(p.a+.51,subEnd))
 poses.l=poses[0].l;poses.r=poses.at(-1).r;poses.mid=(poses.l+poses.r)/2
 return poses
}
function posterior(t,q=0){
 const x0=mix(960,636,q),zoom=mix(1,.658,q)
 c.save();c.translate(x0,446);c.scale(zoom,zoom);c.translate(-960,-421)
 const y=526,s=65,top=375
 const lhs=cond(t,446,y,s,'λ | set , H',0,1,{index:1,subAt:2623.36,subEnd:2624.45})
 at('cb.eq',726,y,s)
 P.prod(t,881,top,s*1.03)
 P.factor(t,1068,top,s)
 ink('M 804 240 C 805 213 1046 240 1081 206 C 1116 240 1357 213 1358 240',G,3.76)
 const lh=cond(t,1081,top-226,53,'set | λ , H',0,1,{index:1,subAt:2625.23,subEnd:2626.73})
 at('cb.times',1432,top,s*.86)
 const pr=cond(t,1624,top,s*.94,'λ | H',0,1,{index:1,subAt:2629.29,subEnd:2630.48})
 rule(t,789,y,1805,y,0,1,W,3.54)
 const ev=cond(t,1297,y+99,s,'set | H',0,1,{index:1,subAt:2630.56,subEnd:2631.49})
 under(t,lhs[1],2636.13,2638.32,Y,.73,1-E(t,2642.73,2645.11))
 under(t,lh[3],2639.78,2641.18,Y,.86,1-E(t,2642.73,2645.11))
 underline(t,pr.mid,top+52,pr.r-pr.l,2645.27,2647.16,Y,3.87,1-E(t,2652.27,2654.35))
 const a=[[1843,186],[1738,143],[1748,264],[1685,311]]
 curve(a,L,3.93,1,E(t,2648.4,2650.37));tip(a,L,16,E(t,2650.01,2650.41))
 c.restore()
}
// The camera comes back to the already-written board. Erase the old
// graph in alternating runs while leaving all of Bayes' theorem intact.
function erase(t){
 const u=1-E(t,2612.27,2616.66)
 posterior(t,u)
 if(t>2612.56)return
 c.save()
 const l=1224,r=1798,top=173,dy=74
 c.beginPath()
 for(let i=0;i<7;i++){
  const off=2605.44+i*.905,q=E(t,off,off+1.24)
  const y=top+i*dy
  const x=i%2?l:l+(r-l)*q
  c.rect(x,y,(r-l)*(1-q),dy+.3)
 }
 c.clip()
 const rect=[1330,597,390,282]
 const p=Q.geometry(rect,'pred')
 M.axes(t,[p.x,p.y,p.w+22,p.h+18],0,1)
 Q.graph(t,p,x=>Q.density(x,2),0,1,G,4.15)
 Q.shade(t,p,0,0,1,G,.18)
 Q.graph(t,p,x=>Q.density(x,10),0,1,Y,4.15)
 at('cp.P',1526,236,48)
 at('win.x',1749,642,46)
 c.restore()
}
function prior(t){
 const collapse=E(t,2645.61,2654.74)
 posterior(t,collapse)
 if(t<2654.72)return
 const x=1284,y=292,w=484,h=149
 rule(t,x-42,y,x+w+40,y,2655.18,2657.87,W,3.75,1,15)
 const u=win(t,2658.85,2663.01,.66),v=win(t,2662.75,2665.62,.42)
 rule(t,x+64,y-57,x-19,y-57,2659.14,2660.16,R,3.63,u,14)
 rule(t,x+w-40,y-57,x+w+38,y-57,2662.91,2664.11,R,3.63,v,14)
 for(let i=0;i<2;i++){
  const a=x+(i?.925:.075)*w
  const t0=i?2667.75:2666.71
  rule(t,a,y-12,a,y+16,t0,t0+.57,W,3.33)
 }
 // Broad, only roughly flat, with short shoulders as in the sketch.
 const X=x+.075*w,span=.85*w
 const flat=`M `+X+' '+y+' C '+X+' '+(y-h)+' '+(X+27)+' '+(y-h)+' '+(X+104)+' '+(y-h)+' Q '+(x+w*.5)+' '+(y-h-2)+' '+(X+span-94)+' '+(y-h)+' C '+(X+span-21)+' '+(y-h)+' '+(X+span)+' '+(y-h)+' '+(X+span)+' '+y
 ink(flat,T,5.3,E(t,2674.09,2677.35))
 at('dp.logλ',1721,376,50,t,2686.42,2688.94)
 const a=win(t,2692.63,2697.05,.67)+win(t,2709.19,2714.4,1)
 underline(t,1721,417,129,2694.17,2695.44,Y,3.4,a)
 at('dh.pos',1512,607,62,t,2704.69,2706.91,1-E(t,2713.69,2716.7))
 if(t<2717.76)return
 const low=724,start=x+39,range=w-59,down=281
 const f=u=>low-down/(1+10*u)
 rule(t,x-28,low,x+w+40,low,2718.73,2719.82,W,3.78,1,15)
 at('win.λ',1789,788,55,t,2719.91,2720.61)
 rule(t,start,low,start,low-down,2721.08,2721.88,T,5.74)
 M.trace(t,start,range,f,2721.86,2723.73,T,5.16)
 rule(t,start+range,f(1),start+range,low,2723.59,2723.94,T,4.04)
 if(t>=2723.67){
  c.save()
  c.beginPath();c.moveTo(start,low)
  for(let j=0;j<=100;j++)c.lineTo(start+range*j/100,f(j/100))
  c.lineTo(start+range,low);c.closePath();c.clip()
  let trace='M '+start+' '+low
  for(let j=0;j<23;j++){
   const xj=start+j*range/23
   trace+=' L '+(xj+13)+' '+(f(j/23)-5)+' L '+(xj+12)+' '+(low+2)
  }
  ink(trace,T,3.68,E(t,2723.78,2725.62))
  const a=win(t,2735.48,2742.49,1.2)
  scope(.25*a,()=>{c.fillStyle=Y;c.fillRect(start,low-down,range*.12,down)})
  c.restore()
 }
 for(let j=0;j<4;j++){
  const a=[2728.59,2729.83,2730.63,2731.39][j]
  const z=x+90+j*86
  rule(t,z,y-13,z,y+13,a,a+.37,W,3.2)
  at('dh.ten'+j,z,y+51,39,t,a+.05,a+.62)
 }
 const focus=win(t,2743.64,2748.77,.85)
 underline(t,x+11,768,151,2744.52,2746.16,T,3.53,focus)
}
function draw(t){
 if(t<2558.5)return D.draw(t)
 if(t<2561.84)return S.pan(E(t,2558.5,2561.84),()=>D.alternate(t),()=>setup(t))
 if(t<2602.21)return setup(t)
 if(t<2605.84)return S.pan(E(t,2602.21,2605.84),()=>setup(t),()=>erase(t))
 if(t<2616.66)return erase(t)
 prior(t)
}
module.exports={init,cond,posterior,draw,prior}
