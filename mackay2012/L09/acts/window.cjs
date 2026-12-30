// Projection at 2716 and 2776. The same plot appears on L10 pp.2–3.
// Use exactly the visible positions that open L10, never a random simulation.
const S=require('./ink.cjs'),{marks}=require('./decaymarks.cjs')
const {W,C,Y,R,G,V,O,B,T,c,mix,E,win,scope,mark,local,slip,ink,letters,along,slant,line,row,layout,paint,under,disk}=S
const data={
 low:['x_{\\min}',V],high:['x_{\\max}',V],un:['1',W],twenty:['20',W],
 lam:['\\lambda',Y],units:['(1,20)\\,\\mathrm{cm}',C],bounds:['(a,b)',V],xs:['\\{x_1,\\ldots,x_N\\}',C],
 lLo:['(x_{\\min},x_{\\max})',V],qL:['\\lambda\\,?',Y],exN:['N',C],
}
function graph(t){
 const x=240,w=1440,l=x+w*.041,r=x+w*.959
 const up=E(t,2734.59,2738.66),up2=E(t,2773.92,2776.65)
 const y=229-94*up-64*up2,h=279-24*up2,v=y+h
 // His eye goes to the horizontal coordinate; he explicitly dismisses
 // the other coordinate, so separate the same overplotted x's in place.
 const dy=1-.92*E(t,2745.87,2748.21)+.92*E(t,2749.00,2751.26)
 const grow=E(t,2715.03,2717.90)
 const u=win(t,2752.91,2768.28,1.4)
 const carry=E(t,2715.27,2717.23),edge=mix(762,v,carry)
 along(mix(158,x,carry),edge,mix(1388,x+w,carry),edge,E(t,2714.88,2715.31),W,3.4)
 along(x,y,x+w,y,grow,W,3.4)
 along(x,y,x,v,E(t,2717.11,2718.02),W,3.4)
 along(x+w,v,x+w,y,E(t,2717.43,2718.51),W,3.4)
 for(let [i,xx] of [l,r].entries()){
    let start=2717.71+i*.41
    along(xx,v-12,xx,v+11,E(t,start,start+.41),W,4.1)
    mark(i?'twenty':'un',xx,v+53,53,t,start+.24,start+1.13)
    along(xx,y+3,xx,v-3,E(t,2754.16+i*.56,2755.87+i*.56),V,3.5,u*.88)
    mark(i?'high':'low',xx,y-45,54,t,2757.38+i*.85,2758.34+i*.85,u)
    slant(xx,v+94,68,t,2759.52+i*.97,2760.18+i*.97,C,win(t,2759.44+i*.97,2762.89))
 }
 const sy=h*.72*dy
 // Delay by a stride coprime to the number of marks, purely as pen order.
 // The top and bottom observations have no extra significance.
 c.beginPath()
 for(let [i,[ix,iy]] of marks.entries()){
   const q=(137*i%marks.length)/marks.length
   const a=2718.94+q*8.15,f=E(t,a,a+.53)
   if(f<=0)continue
   const xx=mix(l,r,ix),yy=y+h/2+sy*iy
   c.moveTo(xx,yy-2.05*f);c.lineTo(xx,yy+2.05*f)
 }
 S.stroke(C,6.4)
 if(t>2730.1&&t<2737.10){
    // Demonstrate the lecturer's "locations which we measure" at three
    // plotted locations, keeping the rest of the measured cloud fixed.
    for(let [j,i] of [75,199,296].entries()){
       const [ix,iy]=marks[i],xx=mix(l,r,ix),yy=y+h/2+sy*iy,a=2731.39+j*.88
       const u=win(t,a,2734.45+j*1.12,.64)
       along(xx,yy+8,xx,v,E(t,a+.79,a+1.79),Y,3.6,u)
       disk(xx,yy,6.3,Y,u)
    }
 }
 along(x+w+13,v,1771,v,E(t,2743.69,2744.81),W,3.3,1,19)
 mark('x',1814,v,58,t,2744.30,2745.56)
}
function exercise(t){
 graph(t)
 const old=1-E(t,2729.50,2731.97)
 scope(old,()=>{
   letters('Exercise 3.3',865,661,59,W,t,2716.79,2718.61)
   letters('p. 47',1125,661,47,C,t,2718.62,2720.12)
   letters('Cambridge physics',799,758,51,W,t,2722.50,2725.72)
   letters('1980 or so',1196,757,51,O,t,2726.12,2728.18)
 })
 const show=1-E(t,2753.56,2756.13)
 scope(show,()=>{
    letters('exponentially distributed',700,647,60,C,t,2736.12,2738.73)
    letters('length scale',1274,647,59,W,t,2738.76,2739.73)
    mark('lam',1486,647,75,t,2739.51,2740.23)
    slant(1487,705,88,t,2740.12,2741.37,Y,win(t,2739.85,2744.72))
 })
 const move=E(t,2774.43,2777.57),apart=E(t,2773.19,2776.41)
 const p=row(t,960,563-105*move,63,[['lLo',2756.63,2758.89],['eq',2758.89,2759.19],['bounds',2759.09,2759.68],['eq',2759.64,2759.90],['units',2759.75,2761.83]],.18)
 const cx=960-295*apart,yy=680-108*move
 mark('xs',cx,yy,68,t,2764.74,2766.79)
 if(t>2766.80){
    const x=960+291*apart,y=790-218*move
    letters('What is',x-67,y,60,W,t,2766.92,2767.64)
    mark('qL',x+89,y,66,t,2767.51,2768.22)
 }
 if(t>2774.80){
    letters('How would you have solved this problem before you heard about',960,711,52,W,t,2776.80,2781.52)
    letters('likelihood functions and Bayes’ theorem?',960,796,59,Y,t,2781.73,2787.01)
    slant(1288,851,374,t,2791.74,2793.27,Y,win(t,2791.44,2796.62))
    slant(1346,759,508,t,2799.85,2802.74,W,win(t,2799.47,2806.41))
 }
}
module.exports={data,exercise}
