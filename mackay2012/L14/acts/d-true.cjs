const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
const A=require('./d-wells.cjs'),D=require('./d-pitch.cjs')
async function init(){
 await load({dtP:[math`P(\mathbf{x})`,R],dtQ:[math`Q(\mathbf{x})`,G],
 dVar:[math`\mathrm{var}[E]`,Y],dtN:[math`N`,G]})
}
const cells=[[1,1],[-1,-1],[1,-1],[-1,1]]
function grid(t,x,y,d,b,opt={}){
 const {a=0,order=[0,1,2,3],grid=1,sc=1,green=0,approx=0,mark=[],show=1,w=1,delay=1,axes=true}=opt
 const x1=x-d,x2=x+d,y1=y-d,y2=y+d,off=63*sc
 const prob=1/(1+Math.exp(-2*b))*.5,q=A.best(b)
 const X=k=>x+k*d,H=j=>y-j*d
 scope(show,()=>{
  if(axes){
   rule(t,x1-off*1.64,y2+off*1.59,x2+off*1.71,y2+off*1.59,a,a+.7,C,3.6*sc)
   rule(t,x1-off*1.55,y2+off*1.76,x1-off*1.55,y1-off*1.64,a+.55,a+1.31,V,3.66*sc)
  }
  if(grid>0)for(const i of [1,-1]){
   line(x1-off*.92,H(i),x2+off*.92,H(i),W,2.91*sc,.67*grid)
   line(X(i),y1-off*.92,X(i),y2+off*.92,W,2.91*sc,.67*grid)
  }
  for(let i=0;i<4;i++){
   const [u,v]=cells[i],px=X(u),py=H(v),r=119*sc*Math.sqrt(i<2?prob:.5-prob)
   const k=a+(axes?1.04:.39)+order.indexOf(i)*delay,prog=E(t,k,k+1.4*delay)
   if(prog>0)disk(px,py,r*Math.sqrt(prog),R,w)
   if(green>0){
    const z=i===0?q:i===1?1-q:Math.sqrt(q*(1-q))
    // Both the solid disk and the hollow circle encode area.
    const draw=E(t,approx+.494*i,approx+.98+.494*i)
    ring(px,py,119*sc*z,'#090708',7.15*sc,green,draw)
    ring(px,py,119*sc*z,G,4.6*sc,green,draw)
   }
   const mi=mark[i]||0
   if(mi>.002){
    const outer=i===0&&green?Math.max(119*sc*q,r):r
    ring(px,py,outer+22*sc,Y,3.48*sc,mi)
   }
  }
 })
}
function three(t){
 const first=E(t,2325.33,2330.12),last=E(t,2367.72,2373.62)
 const k=E(t,2362.78,2363.94),l=E(t,2364.17,2365.37),g=E(t,2365.67,2367.01)
 const high=.068,low=2
 const b=.699*(1-k)+high*k+.631*l+1.301*g
 if(last<1){
  scope(1-E(t,2367.71,2369.99),()=>{
   const r=win(t,2336.67,2339.84,1),s=win(t,2339.76,2341.66,.74)
   grid(t,329,432,111,high,{a:2327.51,grid:0,sc:1.13,delay:1.64,order:[3,0,1,2],mark:[r,r,s,s]})
   letters('High temperature',329,734,52,W,t,2326.15,2329.22)
   const j=win(t,2348.52,2351.09,.79),m=win(t,2350.86,2353.46,.75)
   grid(t,1587,432,111,low,{a:2344.44,grid:0,sc:1.13,delay:1.17,mark:[j,j,m,m]})
   letters('Low temperature',1587,734,52,W,t,2341.52,2344.66)
   rule(t,541,437,655,437,2363.93,2365.28,Y,4.7,1-E(t,2366.29,2368.37),16)
   rule(t,1242,437,1352,437,2365.4,2366.58,Y,4.7,1-E(t,2367.15,2369.23),16)
  })
 }
 const x=960-505*last,d=157-33*first+29*last,yy=458+32*last
 dot('dtP',x,92,67,t,2319.8,2321.62)
 grid(t,x,yy,d,b,{sc:1.35-.15*first-.145*last,axes:false})
 dot('cpFirst',x,yy+d+119,72,t,2320.09,2321.79)
 dot('cpSecond',x-d-127,yy,72,t,2320.24,2321.94)
 scope(E(t,2370.87,2373.62),()=>D.pitch(t,1382,443,1.012,{b:2,reveal:last}))
}
function approx(t){
 const show1=E(t,2384.75,2387.24),show2=E(t,2393.69,2397.51),show3=E(t,2402.05,2403.74),show4=E(t,2403.77,2407.26)
 const b=2-show1-.28*show2+.28*show3+show4
 const x=455,y=490,shift=E(t,2389.5,2393.61)
 const emph=[win(t,2410.58,2412.77,.64),win(t,2414.35,2417.52,.94),win(t,2411.95,2413.13,.4),win(t,2412.85,2414.34,.53)]
 dot('dtP',x-131*shift,92,67)
 dot('dtQ',x+122,92,67,t,2394.37,2397.22)
 grid(t,x,y,153,b,{sc:1.055,axes:false,green:1,approx:2395.42,mark:emph})
 dot('cpFirst',x,762,72);dot('cpSecond',x-280,490,72)
 const sp=win(t,2371.98,2376.82,1.45)+win(t,2382.76,2389.38,1.54)+win(t,2434.47,2444.66,1.7)
 const rev=1-E(t,2426.81,2431.27)
 const r=D.pitch(t,1382,443,1.012,{b:rev?b:null,reveal:rev,em:sp,name:1})
 if(t>=2384.6&&t<2429.53)scope(win(t,2384.6,2429.53,2.17),()=>A.value(t,1258,832,b,56,0))
 if(t>2430.2){
  underline(t,x-131,154,180,2430.23,2432.08,R,4.2,1-E(t,2434.21,2437.35))
  underline(t,x+122,154,180,2434.22,2436.31,G,4.2,1-E(t,2441.36,2443.59))
 }
}
function draw(t){
 scope(E(t,2319.53,2320.71)*(1-E(t,2456.48,2460.6)),()=>{
  if(t<2373.62)three(t);else approx(t)
 })
}
module.exports={init,draw,grid}
