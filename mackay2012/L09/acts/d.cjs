// MacKay L09, original clock. The question after the first "thank you" stays in.
const S=require('./ink.cjs')
const A=require('./gauss.cjs'),Bayes=require('./bayes.cjs')
const F=require('./field.cjs'),L=require('./levels.cjs')
const I=require('./integrate.cjs'),M=require('./marginal.cjs'),U=require('./evidence.cjs'),X=require('./window.cjs'),Q=require('./freedom.cjs')
const {W,C,Y,R,G,V,O,B,T,c,mix,E,win,scope,mark,local,slip,ink,letters,along,slant,line,row,layout,paint,under,disk}=S
async function init(){await S.init({...A.data,...Bayes.data,...L.data,...I.data,...M.data,...U.data,...X.data,...Q.data})}
function draw(t){
 if(t<2258.23)question(t)
 if(t>2251.21&&t<2439.10)I.twoSteps(t)
 if(t>2435.89&&t<2573.91)scope(1-E(t,2571.55,2573.91),()=>M.pair(t))
 if(t>=2571.84&&t<2715.52)U.closing(t)
 if(t<2714.56)return
 if(t<2810.29)return X.exercise(t)
 if(t>=2813.24)return Q.draw(t)
 // He turns back to the earlier plot for a question from the room.
 const shift=E(t,2810.29,2813.24)
 c.save();c.beginPath();c.rect(52,0,1816,886);c.clip()
 local(-1920*shift,0,1,()=>X.exercise(t))
 local(1920*(1-shift),0,1,()=>Q.draw(t))
 c.restore()
}
module.exports={init,draw}
function question(t){
 const before=1-E(t,2203.51,2206.72)
 const erase=E(t,2240.81,2244.17)
 if(before>0)L.board(t)
 if(before<1&&erase<1){
   // Keep the original five points in view while he asks about the noise.
   if(before===0){
      c.save();c.beginPath();c.rect(0,0,1111,890);c.clip()
      L.board(t);c.restore()
   }
   S.box(1111,0,783,890,S.K,1-before)
   S.box(0,0,1111,887,S.K,erase)
 }
 slant(1018,849,86,t,2198.88,2201.66,C,win(t,2198.50,2206.15,1.24))
 scope(win(t,2205.61,2257.52,2.17),()=>{
   const p=E(t,2224.27,2228.64)
   const x=1456-96*E(t,2241.72,2246.81),y=410-172*p
   mark('sigma',x-105,y,102,t,2206.53,2207.79)
   S.hand('noise',x+83,y,.92,t,2207.44,2209.91,Y)
   const a=win(t,2212.70,2217.91)
   slant(624,781,639,t,2213.44,2215.73,G,a)
   slant(x,y+77,472,t,2244.89,2246.87,Y,win(t,2244.57,2249.75))
   slant(99,557,91,t,2209.45,2210.81,Y,win(t,2208.92,2213.20))
 })
 // A finite uniform prior becomes broader. No unlabelled improper-prior limit.
 const k=E(t,2233.46,2239.54)
 scope(win(t,2227.73,2253.42,2.25),()=>{
    const cx=1456-96*E(t,2241.72,2246.81)
    const w=156+131*k,y=686,top=y-26700/w
    mark('pMu',cx,400,70,t,2228.82,2230.72)
    along(cx-358,y,cx+342,y,E(t,2230.87,2232.66),W,3.3,1,15)
    mark('mu',cx+314,y+57,58,t,2232.53,2233.23)
    F.penpath([[cx-w,y],[cx-w,top],[cx+w,top],[cx+w,y]],O,4.8,1,E(t,2233.51,2236.59),.09)
 })
}
