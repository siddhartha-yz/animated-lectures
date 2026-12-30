const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
const A=require('./d-wells.cjs'),D=require('./d-pitch.cjs')
async function init(){
 await load({dmEff:[math`4\beta`,Y],dmJ:[math`J`,Y],dmOne:[math`+1`,Y],dmTwo:[math`2`,Y],dmFour:[math`4`,Y],
 dmS:[math`x_m`,C],dmN:[math`x_n`,V],dmL:[math`\langle x_m\rangle`,C]})
}
const moves=[[-1,0],[1,0],[0,-1],[0,1]]
function lattice(t){
 const z=E(t,2491.24,2508.55),u=E(t,2513.05,2517.04)
 const x=mix(500,499,z),y=430,dist=235-130*z+25*u
 const r=dist*(.246-.1*z+.06*u),m=E(t,2480.33,2482.01)*(1-E(t,2484.29,2485.96))
 const show=E(t,2490.51,2498.84)
 if(show>.001){
  // Uniform interior of the square lattice. Indicate neighbours beyond
  // the crop by partial bonds and never impose a boundary condition.
  c.save();c.beginPath();c.rect(98,63,802,742);c.clip()
  for(let pass of [0,1]){
   for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){
    const X=x+dist*i,Y=y+dist*j
    if(X<45||X>969||Y<-90||Y>971)continue
    const l=Math.abs(i)+Math.abs(j)
    const k=E(t,2491.13+l*1.39,2494.06+l*1.39)
    if(k<.002||l===0)continue
    if(pass===0)for(const [a,b] of moves){
     if(i+a===0&&j+b===0)continue
     const col=l===1?B:'#3FAEDB'
     line(X+r*a,Y+r*b,X+.5*dist*a,Y+.5*dist*b,col,3.42,k)
    }
    else if(l!==1)ring(X,Y,r,l%2?V:C,3.6,k)
   }
  }
  c.restore()
 }
 for(let i=0;i<4;i++){
  const [a,b]=moves[i],X=x+a*dist,Y=y+b*dist,q=2462.7+i*.81
  const alpha=i<2?1:1-m
  rule(t,x+r*a,y+r*b,X-r*a,Y-r*b,q,q+1.12,S.Y,5.1,alpha)
  ring(X,Y,r,V,4.67,alpha,E(t,q+.64,q+1.69))
  if(i===0)dot('dmN',X,Y,r*.78,t,q+1.01,q+2.26,alpha*(1-z))
  const gain=win(t,2515.09+i*.31,2521.18,1)
  ring(X,Y,r+12,S.Y,4.36,gain)
 }
 ring(x,y,r,C,5.2,1,E(t,2458.02,2460.53))
 dot('dmS',x,y,r*.87,t,2459.36,2461.91,1-z)
}
function diagram(t){
 const m=E(t,2476.9,2480.46),s=E(t,2486.89,2491.42)
 const y=390-134*m
 scope(1-s,()=>{
  row(t,1382,y,92,[['dmJ',2467.68,2469.37],['aEq',2469.45,2470.49,.29],['dmOne',2470.62,2472.65,.25]])
  const r1=layout(1382,y+247,85,[['cm',2477.46,2478.24],['cb',2478.01,2478.93,.09],['cpFirstBar',2478.68,2479.62,.11],['cpSecondBar',2479.36,2480.33,.13]])
  const r2=['dmTwo','dmFour'].map(k=>layout(1382,y+247,85,['cm',k,'cb','cpFirstBar','cpSecondBar'],.089))
  const g=E(t,2482.04,2483.21),f=E(t,2484.76,2485.98)
  morph(t,r1,r2[0].map((v,i)=>({...v,u:i===1?1-f:1})),g,[0,2,3,4])
  if(f>.001)at('dmFour',r2[1][1].x,y+247,85,t,2484.73,2485.97,f)
 })
 const on=E(t,2489.37,2492.36)
 if(on>0)scope(on,()=>{
  D.pitch(t,1371,469,.87,{axisBeta:'dmEff',name:E(t,2524.89,2529.42),em:win(t,2525.77,2534.77,2.5)})
 })
}
function draw(t){
 const k=E(t,2552.88,2556.85)
 scope(1-k,()=>{
  lattice(t);diagram(t)
  letters('Ising model',498,851,50,C,t,2512.61,2515.24,1)
 })
}
module.exports={init,draw}
