const S=require('./ink.cjs'),A=require('./a-gibbs.cjs'),F=require('./c-goals.cjs'),P=require('./d-plot.cjs')
const {W,C,Y,G,R,V,O,c,E,win,mark,scope,slip,letters,along,slant,line,disk,ring,hand,ink,mix,clamp,stroke}=S
const data={...F.data,...P.data}
function intro(t){
 const u=E(t,2557.84,2562.08)
 if(t<2562.08)scope(1-u,()=>F.scene(t))
 scope(u*(1-E(t,2609.27,2612.62)),()=>A.walk(686))
 const fade=1-E(t,2612.04,2617.01)
 scope(fade,()=>{
   const l=E(t,2576.68,2583.54)
   letters('Hamiltonian Monte Carlo',1322,437-237*l,73,C,t,2572.09,2575.68)
   scope(win(t,2565.85,2572.11,1.41),()=>letters('efficient Monte Carlo methods',1322,428,64,W,t,2566.01,2568.89))
   letters('Metropolis',1322,369,63,W,t,2583.73,2585.48)
   slant(1322,262,830,t,2598.74,2601.03,C,win(t,2598.26,2606.39,1.66))
   const p=E(t,2586.71,2588.84)
   if(p<=.001)return
   const y=741,x=1322
   along(955,y,1703,y,p,W,3,1,16)
   mark('jX',1752,y,61,t,2587.65,2588.9)
   const r=E(t,2589.03,2592.51)
   const s=E(t,2592.25,2595.07)
   disk(x,y,8*r,G)
   for(let d of [-1,1])along(x+d*5,y+41,x+d*74,y+41,r,G,4,1,14)
   if(s>.001){
      c.beginPath()
      for(let j=0;j<=160;j++){
        const a=(2*j*s/160-1)*342,h=242*Math.exp(-.5*(a/75)**2)
        if(!j)c.moveTo(x+a,y-h);else c.lineTo(x+a,y-h)
      }
      stroke(G,5.1)
   }
 })
}
function project(t){
 const slide=E(t,2612.83,2620.61)
 const apart=E(t,2647.52,2652.42)
 const centre=E(t,2675.84,2681.08)
 const left=E(t,2715.06,2721.96)
 const zoom=win(t,2681.29,2716.48,3.31)
 const x=466+494*slide-418*apart+418*centre-439*left-401*zoom
 const f=P.frame(x,467-40*slide,638+101*slide)
 scope(E(t,2611.72,2614.27)*(1-E(t,2726.92,2728.37)),()=>{
   P.axes(f,1)
   P.contour(f,E(t,2615.94,2627.17))
   const colour=win(t,2634.82,2644.76,2.14)
   if(colour>0)scope(colour,()=>P.contour(f,E(t,2634.81,2639.26),'#FF7550',6.68))
   P.pointer(f,P.initial[0],E(t,2643.34,2645.24))
   P.blueTrace(t,f)
 })
 const p=win(t,2649.91,2678.73,2.16)
 if(p>.001)scope(p,()=>{
    letters('Metropolis',1428,137,64,W,t,2649.92,2651.37)
    const z=pt=>[1420+(pt[0]+.459)*779,565-(pt[1]-.18)*779]
    // Detail of the first seven steps. The green rings are a proposal
    // centred on the current location, not rejected trial points.
    const a=E(t,2651.1,2654.6)
    c.save()
    c.beginPath();c.rect(1058,206,754,642);c.clip()
    P.contour(z,a,P.burn,3.82)
    P.blueTrace(t,z,true,1.71)
    c.restore()
    let y=win(t,2669.84,2676.67,.97)
    const [X,Z]=z(P.initial[7])
    along(X-17,Z-17,X-144,Z-144,E(t,2670.1,2671.98),R,4.5,y,18)
    letters('uphill',X-21,Z-217,48,R,t,2671.36,2672.86,y)
 })
 if(t>2681.92&&t<2716.32){
   const k=win(t,2683.66,2714.66,2.14)
   const p=E(t,2700.81,2704.62)
   const cx=-.208-.514*p, cy=-.178-.552*p
   const [ax,ay]=f([cx,cy])
   const size=.60*f.k
   const side=582,xx=1445,yy=426
   const z=([x,y])=>[xx+(x-cx)*side/.60,yy-(y-cy)*side/.60]
   scope(k,()=>{
      c.save();c.beginPath();c.rect(xx-side/2,yy-side/2,side,side);c.clip()
      P.contour(z,1,P.burn,4.4)
      P.blueTrace(t,z,true,1.44)
      c.restore()
      for(let d of [-1,1])along(ax+size/2,ay+d*size/2,xx-side/2,yy+d*side/2,1,C,2.16,.64)
      P.square([ax,ay],C,size,1,2.8)
      P.square([xx,yy],C,side,1,2.8)
   })
 }
 if(t>2715){
   letters('Hamiltonian Monte Carlo',1378,423,72,C,t,2718.72,2723.23,1-E(t,2724.55,2726.71))
 }
}
function scene(t){
 if(t<2617.04)intro(t)
 if(t>2610&&t<2728.37)project(t)
}
module.exports={scene,data}
