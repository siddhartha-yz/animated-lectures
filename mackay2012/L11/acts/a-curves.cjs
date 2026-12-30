const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
// pp.12–15. Same conditional means in the upper and lower plot.
// A shift of prior log odds shifts the 1/2 crossing, not the density crossing.
const {given,lineGraph}=require('./a-gate.cjs')
async function init(){
 await load({cpHalf:[math`\tfrac12`,Y],cpY:[math`P(y)`,C],cpA:['a',V],cpRel:[math`\pi_1=\pi_2`,Y],
 cpNe:[math`\pi_1\ne\pi_2`,Y],cpLn:[math`\log\dfrac{\pi_1}{\pi_2}`,Y],cpSy:[math`\dfrac1{1+e^{-a(y)}}`,V],
 cpSign1:[math`m_1>m_2`,Y],cpSign2:[math`m_1<m_2`,Y],
 cpG:[math`P(y\mid x=2)`,G],cpW:[math`P(y\mid x=1)`,O]})
}
function dashed(t,x,y,X,H,a,b,col=W,u=.9){
 const p=E(t,a,b)
 if(p<=0)return
 c.save();c.setLineDash([14,16]);line(x,y,mix(x,X,p),mix(y,H,p),col,3,u);c.restore()
}
function sign(t){
 // Two possible slopes. Keep the one belonging to the channel he drew.
 const move=E(t,406.78,412.73)
 const k=E(t,384.84,393.23)
 const q=E(t,392.31,396)
 const y1=214,y2=628-19*k
 const m=E(t,387.43,389.42)
 const xm=E(t,409.85,417.6)
 const center=mix(1209,923,move)
 scope(1-E(t,407.79,411.16),()=>{
  for(let j=0;j<2;j++)scope(j?1:1-E(t,388.88,395.64),()=>{
    const a=j?377.55:369.24
    const y=j?y2:y1,sgn=j?1:-1
    const x0=1090
    rule(t,x0-446,y,x0+446,y,a+1.13,a+3.92,W,3.1,1,13)
    rule(t,x0,y+167,x0,y-163,a,a+2.84,W,3.1,1,13)
    at('gaY',x0+483,y,54,t,j?392.42:373.23,j?393.62:374.53)
    at('cpA',x0-51,y-149,55,t,j?390.73:369.31,j?391.87:371.76)
    const beg=j?378.65:375.63
    rule(t,x0-313,y-156*sgn,x0+279,y+144*sgn,beg,beg+1.94,j?V:C,5.3)
    at(j?'cpSign2':'cpSign1',383,y,60,t,j?386.17:381.17,j?388.88:383.66)
  })
  scope(1-E(t,385.12,388.26),()=>{
   at('gaSl',392,425,67,t,381.86,384.51)
   underline(t,394,477,281,383.21,384.86,Y)
  })
 })
 // As the lecturer says "winner" and "loser", highlight the two
 // half-lines on opposite sides of the same zero.
 const focus=E(t,395.46,399.19)
 if(focus>0)scope(focus*(1-E(t,406.35,408.73)),()=>{
   const x=1090,y=y2
   rule(t,x-313,y-156,x-5,y,399.31,402.11,O,7.2)
   rule(t,x-5,y,x+279,y+144,404.5,406.17,G,7.2)
   letters('winner',819,389,57,O,t,400.73,402.33)
   letters('loser',1402,691,57,G,t,405.69,407.16)
 })
}
function posterior(t){
 const change=E(t,476.58,481.12)
 const p=E(t,445.32,448.39)
 const m=.282,s=.272
 const x=988,w=588,w1=547,y=310
 const dist=2*m/(s*s)
 const logOdds=-.91*(1-E(t,455.3,462.5))+1.4*E(t,466.8,470.2)-2.31*E(t,470.62,473.73)
 const shift=logOdds/dist
 const Y0=764,h=228
 given(t,x,y,w,210,m,s,410.24)
 rule(t,x-w-14,Y0,x+w+28,Y0,414.53,418.15,W,3.6,1,15)
 at('gaY',x+w+67,Y0,50,t,417.56,418.71)
 rule(t,x-w,Y0+9,x-w,Y0-h-44,418.19,419.95,W,3.6,1,15)
 dot('gaPos',254,Y0-h/2,51,t,419.76,422.91)
 const f=z=>1/(1+Math.exp(dist*z-logOdds))
 dashed(t,x,62,x,Y0+35,422.48,425.74,W,.63)
 lineGraph(t,x,Y0,w,h,425.75,429.85,f,V,6.1)
 at('cpSy',1730,526,51,t,430.76,435.45,1-E(t,436.9,441.2))
 // The two conditional densities meet at the same y for either prior.
 const inside=x
 const v=E(t,437.03,438.79)
 if(v>.001)disk(x,y-210*Math.exp(-.5*(m/s)**2),9*v,Y)
 const X=x+w*shift
 rule(t,x-w,Y0-h/2,X,Y0-h/2,445.68,447.56,Y,3.6)
 rule(t,X,Y0+17,X,Y0-h/2,447.39,448.51,Y,3.5)
 dot('cpHalf',x-w+47,Y0-h/2-46,57,t,447.53,449.61)
 if(p>0)disk(X,Y0-h/2,8*p,Y)
 const eq=win(t,462.52,466.82,.47)
 dot('cpRel',1356,510,59,t,462.53,463.78,eq)
 dot('cpNe',1356,510,59,t,452.32,454.54,1-E(t,454.88,455.3)+E(t,467.85,468.56))
 at('cpLn',1667,579,48,t,468.01,470.81)
}
function mixture(t){
 const x=mix(1005,1214,E(t,517.42,539.72)),w=551
 const m=.368,s=.272
 const turn=E(t,499.45,503.89)
 const x0=983+(x-1005)
 const y1=447-127*turn,y2=751
 const col=[O,G]
 const den=(z,i)=>Math.exp(-.5*((z+(i?-m:m))/s)**2)
 const expand=E(t,521.48,526.34)
 const infer=E(t,534.29,543.23)
 for(let j=0;j<2;j++){
  const a=j?501.6:480.15
  const prior=j?.317:.5
  const scale=411
  const y=j?y2:y1
  const rise=j?E(t,500.95,504.18):1
  if(!rise)continue
  rule(t,x0-w-22,y,x0+w+27,y,a,a+1.72,W,3.1,1,13)
  at('gaY',x0+w+63,y,50,t,j?506.32:482.55,j?507.47:484.15)
  const f=z=>prior*den(z,0)+(1-prior)*den(z,1)
  for(let i=0;i<2;i++){
    let weight=i?1-prior:prior
    const start=j?536.43+i*1.17:523.22+i*1.23
    const u=j?infer:expand
    lineGraph(t,x0,y,w,scale*weight,start,start+3.41,z=>den(z,i),col[i],4.2,.88)
    const mx=x0+(i?1:-1)*m*w
    rule(t,mx,y,mx,y-scale*weight,539.53+j*.71+i*.41,541.14+j*.71+i*.41,col[i],3.14,.87)
    if(infer>.01)at(i?'gaM2':'gaM1',mx,y+51,55,t,539.97+i*.68+j*.33,541.26+i*.68+j*.33)
  }
  const z=j?503.05:483.74,e=j?507.67:490.52
  lineGraph(t,x0,y,w,scale,z,e,f,j?V:C,5.42)
  at('cpY',x0-w-111,y-39,57,t,j?507.26:495.61,j?508.81:497.58)
  if(!j){
   at('cpRel',x0+w-100,110,58,t,510.62,514.15)
  }
 }
 scope(1-E(t,500.17,502.29),()=>letters('mixture of 2 Gaussians',984,603,65,C,t,489.42,494.69))
 letters('Clustering',311,369,63,G,t,531.73,534.17)
 letters('Inference',311,474,61,C,t,539.28,542.21)
}
function draw(t){
 if(t<411.4)sign(t)
 if(t>404.5&&t<483.56)scope(1-E(t,481.17,483.56),()=>posterior(t))
 if(t>=480.09&&t<560.76){
   const pan=E(t,557.34,560.76)
   c.save();c.beginPath();c.rect(0,0,1920,882);c.clip()
   c.translate(0,-888*pan);mixture(t);c.restore()
 }
}
module.exports={init,draw}
