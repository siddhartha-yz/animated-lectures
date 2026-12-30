// MacKay pp.4–8. The annulus identifies neighbouring letters modulo 27.
// The lines drawn at the board are actual choices P(y|x), not independent samples.
const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win}=S
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ_',tau=Math.PI*2
const cols=[C,Y,G,V,O,B,P,T,R]
async function init(){
 const a={three:['3',Y],total:['27',G],third:[math`\tfrac13`,Y],hy:[math`H(Y)`,G],hyx:[math`H(Y\mid X)`,Y],
 minus:'-',equals:'=',maxx:[math`\max_{P_X}`,V],info:math`I(X;Y)`,log3:[math`\log 3`,Y],log27:[math`\log 27`,G],log9:[math`\log 9`,C],bits:math`\mathrm{bits}`,
 pl:[math`P_X^*`,V],open:math`\{`,close:math`\}`,p27:[math`\frac1{27}`,G],p9:[math`\frac19`,C],z:'0',ellipsis:math`\ldots`,comma:',',
 bA:['A',C],bB:['B',C],bC:['C',C],bD:['D',C],fn:[math`\log 9\,\mathrm{bits}`,C]}
 for(const a0 of 'FGH')a['say'+a0]=[math`P(y=\mathrm{`+a0+math`}\mid x=\mathrm G)`,W]
 await load(a)
}
function endpoint(i,r){
 const a=(i-1)*tau/27-Math.PI/2
 return [r*Math.cos(a),r*Math.sin(a)]
}
function edge(i,j,r,R,p,col,w,u=1){
 if(p<.001||u<.001)return
 const [a,b]=endpoint(i,r),[x,y]=endpoint(j,R)
 arrow(a,b,mix(a,x,p),mix(b,y,p),col,w,u*Math.min(1,6*p),Math.min(11,37*p))
}
function letter(i,r,s,col,t,a,b,u=1){
 const [x,y]=endpoint(i,r)
 if(i===26)rule(t,x-s*.36,y+s*.17,x+s*.36,y+s*.17,a,b,col,4,u)
 else letters(alphabet[i],x,y,s,col,t,a,b,u)
}
function wheel(t,x,y,s,mode=0,focus=-1){
 // At 27 equiprobable inputs, three arrows of weight 1/81 arrive per output.
 // At nine spaced inputs the lone incoming arrow has weight 1/27.
 local(x,y,s,()=>{
  const on=mode?E(t,323.5,330.6):0
  const spin=mode?E(t,355.61,364.4):0
  for(let i=0;i<27;i++){
   const a=mode?230:100.02+3.26*i/27
   const v=mode?on:E(t,104.33,106.82)
   const keep=mode?(i%3===1?1:1-on):i===6?1:1-.55*v
   const hue=mode?rgb(T,cols[Math.floor(i/3)],on):i===6?Y:T
   for(let d=-1;d<=1;d++)edge(i,(i+d+27)%27,249,333,E(t,a+.55+(d+1)*.1,a+1.77+(d+1)*.1),hue,i===6&&!mode?4.8:2.5+1.4*on,keep)
  }
  for(let i=0;i<27;i++){
   const a=mode?230:100.02+3.26*i/27,j=Math.floor(i/3),selected=i%3===1
   const u=mode?(selected?1:1-on):1
   const col=mode?rgb(C,cols[j],on):i===6?Y:C
   const dst=mode?rgb(W,cols[j],on):i>=5&&i<=7?Y:W
   letter(i,217,39+6*on,col,t,a,a+.82,u)
   letter(i,365,44,dst,t,a+1.48,a+2.24)
   if(mode&&selected&&on>.001){
    const k=E(t,326.8+(j<3?j*.35:j===8?1.46:1.05),327.68+(j<3?j*.35:j===8?1.46:1.05))
    const glow=win(t,371.2+j*.45,373.4+j*.45,.62)
    const theta=(i-1)*tau/27-Math.PI/2
    if(k>.001){
     c.beginPath();c.arc(0,0,407,theta-.309,theta-.309+.618*k)
     S.stroke(col,3.4+3.2*glow,on)
    }
   }
  }
  if(mode){
   scope(1-on,()=>dot('total',0,0,108))
   scope(on,()=>{letters('9',0,-29,93,C,t,333.96,335.95);letters('inputs',0,54,51,W,t,335.5,337.16)})
  }else{
   letters('Noisy',0,-36,53,W,t,104.24,105.82)
   letters('typewriter',0,36,51,W,t,105.42,107.73)
  }
 })
}
function boardNet(t){
 // 123–166 s. First column, second column, taps for A, B, C.
 // One input yields three equally likely neighbours. Ellipses follow the board.
 const y0=134,gap=82
 const shift=E(t,169.15,178.9)
 const first=E(t,250.04,251.95)*(1-E(t,256.53,259.15))
 const all=E(t,257.22,260.85)
 const traceY=E(t,243.65,246.4),enlarge=E(t,229.07,232.82)*(1-E(t,244.82,248.1))
 const c1=176,c2=523
 const points=[[123.3,124.06,124.85,125.37,126.1,126.81,127.42],[130,130.53,131.35,132.08,132.9,133.62,134.33]]
 for(let j=0;j<2;j++){
  const x=j?c2:c1
  const end=points[j]
  for(let i=0;i<7;i++){
   const u=E(t,end[i],end[i]+.26),v=i<3
   const a=i<3&&j?Math.max(enlarge,first):0
   disk(x,y0+i*gap,6.4*u+4*u*a,v?(j?rgb(W,Y,a):i===1?C:W):B)
  }
  for(let i=0;i<3;i++)disk(x,675+i*31,4*E(t,128.45+.18*i+6*j,128.62+.18*i+6*j),T)
  disk(x,809,6.5*E(t,129.11+6*j,129.57+6*j),W)
 }
 for(let i=0;i<3;i++){
  dot('b'+'ABC'[i],126,y0+i*gap,47,t,135.53+i*.81,136.29+i*.81)
  const a=1-first*(i===1?0:1)
  if(i===0)continue
  for(let z=-1;z<=1;z++){
   const lo=[0,138.78,142.12][i]+1.08*(z+1)
   const tint=i===1?rgb(C,Y,enlarge):V
   rule(t,c1+13,y0+i*gap,c2-15,y0+(i+z)*gap,lo,lo+.87,tint,3.6,i===1?1:(.85-.53*enlarge)*a,12)
  }
 }
 // Short dotted chalk strokes to indicate continuation, just below C.
 for(let j=0;j<3;j++)for(let i=0;i<6;i++)rule(t,193+i*42,y0+3*gap+j*i*3.9,213+i*42,y0+3*gap+j*(i+.48)*3.9,144.8+.72*j+.065*i,145.04+.72*j+.067*i,B,3,.9*(1-first))
 const y1=y0+gap*2
 rule(t,681,y0,681,809,154,157.17,G,3.5)
 rule(t,681,y0+16,681,y0-6,154.2,155.42,G,4,1,13)
 rule(t,681,782,681,817,157.06,157.63,G,4,1,13)
 dot('total',754,464,64,t,157.86,159.6)
 rule(t,566,y0,566,y1,162.64,164.54,Y,3.6)
 rule(t,566,y0+14,566,y0-9,163.04,164.19,Y,3.6,1,12)
 rule(t,566,y1-17,566,y1+5,164.13,164.99,Y,3.6,1,12)
 dot('three',610,y0+gap,51,t,165.09,166.67)
 if(enlarge>0||first>0){
  for(let j=0;j<3;j++)scope(Math.max(enlarge,first),()=>{
   const x=385,y=y0+gap+(j-1)*56
   disk(x,y,26,S.K)
   dot('third',x,y,41)
  })
 }
}
function intro(t){
 if(t<125)scope(1-E(t,119.63,123.32),()=>wheel(t,472,446,1))
 if(t<180)scope(1-E(t,169.1,176.01),()=>{
  for(let i=0;i<3;i++){
   const y=201+i*104,w=107.07+1.12*i
   row(t,1344,y,53,[['say'+'FGH'[i],w,w+2.19],['equals',w+1.61,w+2.11],['third',w+1.92,w+2.77]],.21)
  }
  letters('Optimal input distribution?',1344,588,65,C,t,109.37,113.15)
  letters('Capacity?',1344,710,67,G,t,113.69,115.16)
 })
 if(t>121.5&&t<266)scope(1-E(t,256.5,263.28),()=>boardNet(t))
}
function proof(t){
 const shift=E(t,285.47,288.16),justify=E(t,195.51,201.54)
 const atX=1336
 const py=247-81*justify
 scope(1-shift,()=>{
  letters('Capacity',atX-281,py,60,G,t,176.1,179.12)
  row(t,atX+133,py,63,[['equals',179.21,179.63],['maxx',179.82,182.74],['info',182.81,186.67]],.19)
  const v=row(t,atX+12,344,62,[['equals',209.24,209.63],['maxx',204.63,207.49],['hy',210.05,212.72],['minus',212.88,213.36],['hyx',213.51,218.22]],.18)
  under(t,v[1],218.45,220.6,V,1.22,1-E(t,223.48,226.13))
  const h=v.at(-1),sy=417,x=h.x-h.w*.53,e=h.x+h.w*.53
  ink('M'+x+' '+sy+' q 1 13 18 13 l '+(h.w*.53-34)+' 0 q 15 0 16 16 q 2 -16 15 -16 l '+(h.w*.53-33)+' 0 q 15 0 16 -14',Y,3.2,smooth(t,224.28,227.21))
  let l=v[2]
  at('equals',v[0].x,542,62,t,224.26,225.59)
  at('log27',l.x,542,64,t,272.34,276.76)
  at('minus',v[3].x-5,542,64,t,241.32,242.91)
  at('log3',h.x,542,64,t,237.06,241.14)
  under(t,l,244.8,246.84,G,.91,1-E(t,272.15,276.7))
 })
 const answer=layout(atX+19,731,67,'equals log9 bits',.21)
 const final=layout(atX,181,78,'Cap equals log9 bits',.19)
 const p=E(t,287.62,294.5),q=E(t,355.52,362.11)
 if(t>279){
  const rec=layout(atX,421,90,'Cap equals log9 bits',.19)
  dot('Cap',mix(final[0].x,rec[0].x,q),mix(181,421,q),mix(78,90,q),t,287.51,292.03,p)
  for(let i=0;i<3;i++){
   const d=S.slide(S.slide(answer[i],final[i+1],p),rec[i+1],q)
   at(d.k,d.x,d.y,d.s,t,[279.48,280.74,282.55][i],[280.52,282.46,284.72][i])
  }
  underline(t,atX,521,524,375.26,378.92,C,4,win(t,375,396,1.1))
 }
}
function distribution(t){
 const v=E(t,256.79,264.36)
 scope(v,()=>wheel(t,467,451,.953,1))
 const show=1-E(t,352.35,357.2)
 const y=362
 scope(show,()=>{
   row(t,1355,y,56,[['pl',298.55,300.35],['equals',300.38,300.95],['open',301,301.65],
    ['p27',301.74,303.35],['comma',303.35,303.54],['p27',303.58,304.64],['comma',304.68,304.87],
    ['p27',304.89,305.79],['comma',305.86,306.09],['ellipsis',306.1,307.08],['comma',307.1,307.22],
    ['p27',307.23,308.75],['close',308.8,309.62]],.1)
   dot('Q',1350,596,79,t,315.26,317.69,1-E(t,323.61,325.28))
   const q=row(t,1355,565,56,[['pl',330.25,331.61],['equals',331.71,332.09],['open',332.15,332.96],
    ['z',332.97,333.53],['comma',333.54,333.78],['p9',334,336.38],['comma',336.41,336.59],['z',336.62,337.14],['comma',337.15,337.29],
    ['z',337.3,337.76],['comma',337.77,337.98],['p9',338.01,339.53],['comma',339.53,339.71],['z',339.72,340.25],
    ['comma',340.25,340.36],['ellipsis',340.37,341.1],['close',341.19,342.44]],.084)
   under(t,q[5],340.94,342.03,C,.99);under(t,q[11],342.11,343.07,C,.99)
   letters('uniform output',1355,749,62,Y,t,346.03,350.94)
 })
 scope(1-E(t,393.5,400.98),()=>{
   letters('Non-confusable inputs',1340,236,73,T,t,359.72,365.35)
   letters('Reliable communication',1340,617,69,W,t,366.42,369.42)
   letters('per channel use',1340,721,60,C,t,376.6,379.42)
 })
}
function draw(t){
 if(t<267)intro(t)
 if(t>172)scope(1-E(t,400.12,406.18),()=>proof(t))
 if(t>256.2)scope(1-E(t,409.3,420.51),()=>distribution(t))
}
module.exports={init,draw,wheel}
