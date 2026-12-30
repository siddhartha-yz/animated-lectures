// MacKay L09, pp.54 and 57, and the question at 44:19.
const S=require('./ink.cjs'),I=require('./integrate.cjs'),A=require('./gauss.cjs'),Bayes=require('./bayes.cjs')
const {W,C,Y,R,G,V,O,B,T,c,mix,E,win,scope,mark,local,slip,ink,letters,along,slant,line,row,layout,paint,under,disk}=S
const data={hypPrior:['P(H)',O],hyp:['H',R],notSame:['\\ne',W]}
function prior(t){
 const a=win(t,2659.13,2668.41,1.25)
 scope(a,()=>{
    letters('a prior on the priors?',605,759,65,O,t,2659.44,2662.53)
    slant(592,823,515,t,2664.54,2665.72,O,win(t,2664.42,2667.34))
 })
 const h=win(t,2679.91,2694.05,1.49)
 scope(h,()=>{
    const r=row(t,590,772,76,[['hypPrior',2684.16,2685.88],['dEv',2690.59,2691.93,1,2.02]],.17)
    letters('prior',r[0].x,690,47,O,t,2685.96,2687.59)
    letters('evidence',r[1].x,690,47,R,t,2689.74,2691.04)
 })
}
function model(t){
 const p=E(t,2585.11,2588.03)
 const second=win(t,2646.34,2659.21,1.56)
 const cx=1438,cy=373,ux=96,uy=431
 if(t>2581.45)mark('hyp',1126,134,71,t,2581.71,2583.37)
 along(1099,cy,1786,cy,E(t,2584.73,2586.77),W,3.3,1,17)
 mark('x',1825,cy,54,t,2586.79,2587.55)
 // Same representative member (0,.8) of the family from p.17. The
 // parameters are deliberately unnumbered, since H does not fix them.
 A.density(0,.8,G,{cx,y:cy,ux,uy,start:-3.45,end:3.47,progress:p,width:5.0+1.08*second,fill:.08+.09*second})
 const peak=cy-uy*A.pdf(0,0,.8),s=cy-uy*A.pdf(.8,0,.8)
 along(cx,cy,cx,peak,E(t,2587.21,2588.04),C,3.4)
 mark('mu',cx,peak-58,64,t,2587.72,2588.74)
 along(cx,s,cx+ux*.8,s,E(t,2588.63,2589.83),Y,4.2,1,15)
 mark('sigma',cx+42,s+56,53,t,2589.27,2590.24)
}
function name(t){
 // He writes "Evi" first, turns back, and returns to finish the name later.
 const start=1195,y=673
 letters('Marginal likelihood of',1368,542,53,W,t,2575.01,2581.65)
 mark('hyp',1654,542,64,t,2582.51,2583.88)
 c.font=S.textFont(63)
 const w=c.measureText('Evi').width,Wd=c.measureText('Evidence for').width
 letters('Evi',start,y,63,R,t,2603.22,2607.05,1,{align:'left'})
 letters('dence',start+w,y,63,R,t,2629.35,2631.22,1,{align:'left'})
 c.font=S.textFont(63)
 letters('for',start+c.measureText('Evidence ').width,y,63,R,t,2631.32,2632.75,1,{align:'left'})
 mark('hyp',start+Wd+51,y,74,t,2632.83,2634.16)
 slant(1369,592,606,t,2627.48,2628.74,W,win(t,2627.16,2630.07))
 slant(1402,y+67,478,t,2638.60,2639.85,R,win(t,2638.11,2644.02))
}
function evidence(t){
 let q
 const cx=588
 const xx=u=>cx+(u-960)*.87,yy=v=>476+(v-680)*.87
 scope(E(t,2571.83,2574.30),()=>{
    slip(cx,476,.87,()=>{
       q=I.lower(t)
       under(q.r[1],t,2593.28,2595.45,O)
       under(q.den[0],t,2611.47,2614.20,R)
       under(q.den[0],t,2618.20,2624.47,R)
       under(q.den[0],t,2673.09,2679.21,R)
       under(q.den[0],t,2690.36,2692.98,R)
    },960,680)
    const p=I.integral(t,633,187,63)
    under(p[3],t,2592.09,2593.98,O)
    const r=q.r[0]
    I.arrow([[xx(r.l)+25,yy(r.y)-44],[426,271],[229,341],[p[0].l-16,p[0].y+38]],V,-2,-1,t,.91,3.5)
    const d=q.den[0]
    I.arrow([[1088,521],[1042,520],[1080,yy(d.y)+33],[xx(d.r)+18,yy(d.y)]],R,2572.62,2574.83,t)
 })
 if(t>=2574.64)name(t)
 if(t>=2581.45)model(t)
 if(t>=2659.10)prior(t)
}
function closing(t) {
 const a=1-E(t,2693.55,2694.54)
 if(a>0)scope(a,()=>evidence(t))
 if(t>=2693.94&&t<2711.98)scope(win(t,2693.94,2711.98,.87),()=>{
   const {r,topY,den}=Bayes.draw(t)
   for(let [j,a,b,col] of [[0,2696.35,2697.96,G],[3,2697.95,2699.62,Y],[0,2703.07,2707.60,G]]){
     slant((r[j].l+r[j+2].r)*.5,topY+68,r[j+2].r-r[j].l,t,a,a+.65,col,win(t,a,b))
   }
   slant((den[0].l+den[2].r)/2,den[0].y+65,den[2].r-den[0].l,t,2699.47,2700.35,V,win(t,2699.34,2702.47))
 })
 if(t>=2711.48&&t<2715.52)scope(win(t,2711.48,2715.52,.92),()=>A.profile(859.42))
}
module.exports={data,closing}
