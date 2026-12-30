// The dotted ink is the conjecture as sketched on the board (not a numerical model).
// The yellow locus is the book's Fig 1.19, calculated at f=.1 for every sample.
const {c,W,K,Y,C,G,V,B,T,R,E,mix,scope,win,load,mark,at,row,layout,paint,label,disk,ring,box,line,arrow,stroke,brace,along,slant,ink,rgb,pulse,tex,write,arc,hand}=require('./cInk.cjs')
const {X,Yp,XL,YL,bit,base,axes2,scatter,dot}=require('./dPlot.cjs')
function entropy(x){return x<=0||x>=1?0:-x*Math.log2(x)-(1-x)*Math.log2(1-x)}
const cap=1-entropy(.1),limit=p=>cap/(1-entropy(p))
async function init(){
 if(Math.abs(cap-.5310044064107188)>1e-13||limit(.1)!==1||!(4/7<limit(bit)&&1/3<limit(.028)))throw Error('capacity')
 await load({zAch:['\\text{Achievable}',G],zNot:'\\text{not achievable}',zOrigin:['0',W],
 zCap:['C',Y],zTop:['\\text{Capacity}',Y],zBsc:['C_{\\mathrm{BSC}}(f)',Y],zEq:'=',z1:'1',zSub:'-',
 zEnt:['H_2(f)',C],zIntro:['f',C],zEntA:'f\\log_2\\frac{1}{f}',zEntB:'(1-f)\\log_2\\frac{1}{1-f}',zAdd:'+',
 z010:['0.1',C],zC1:['C_{\\mathrm{BSC}}(0.1)',Y],zH1:['H_2(0.1)',C],
 zSim:'\\simeq',z053:['0.53',Y],zGT:'>',zLT:'<',zHalf:['\\frac12',G],zR:['R',G],zRate:'\\text{Rate}',
 zLTcap:['R < C',G],zPB:['P_b',C],zTo:'\\longrightarrow',zZero:'0',zN:['N',W],zOO:['\\infty',W],
 zTarget1:['10^{-15}',Y],zTarget2:['10^{-18}',Y],zTarget3:['10^{-60}',Y],
 z2:['2',G],z61:['61',Y],zLim:'\\leq',zeps:['\\varepsilon',Y],zEnc:['\\text{Encoder}',C],zDec:['\\text{Decoder}',G],
 zLong:'\\text{blocklength}',zFlip:['f=0.1',C]})
}
// Parameterizing by distortion avoids ever inverting the entropy function near zero.
function shannon(t,x0,w,y0,h,u,strokeDone,tint,log=false){
 if(strokeDone<.001||u<.001)return
 const a=log?1e-15:0
 const y=v=>y0-h*v,p=v=>log?10**(-15+14*v):v*.1,x=v=>x0+limit(p(v))*w
 const path=()=>{
  c.beginPath();c.moveTo(x(0),y0)
  for(let i=1;i<=220;i++){const v=strokeDone*i/220;c.lineTo(x(v),y(v))}
 }
 scope(u,()=>{
  if(tint>0){
   path();c.lineTo(x0,y(strokeDone));c.lineTo(x0,y0);c.closePath()
   scope(tint,()=>{c.fillStyle='#073E34';c.fill()})
  }
  path();stroke(Y,6)
 })
}
function conventional(t,x,y,w,h){
 // No axis labels are attached to the lecturer's tentative dotted curve.
 const fade=1-E(t,3467.6,3471.85)
 const q=E(t,3442.96,3447.44)*fade
 if(q>0){
  c.save();c.translate(x,y);c.scale(w/1110,h/560)
  for(let j=0;j<50;j++){
    const p=(j+.31)/50,d=1-p
    const xx=3*d*d*p*341+3*d*p*p*645+p**3*1110
    const yy=3*d*d*p*9+3*d*p*p*106+p**3*560
    const u=E(q,d-.03,d+.01)
    if(u>.001)disk(xx,-yy,3.61,W,.97*u)
  }
  c.restore()
 }
 scope(fade,()=>mark('dQ',x+55,y-49,67,t,3446.16,3447.82))
}
function axis(t){
 const board=E(t,3388.83,3391.6),room=E(t,3491.7,3497.92)
 const x0=mix(216,396,board)-201*room,w=mix(672,1110,board)-435*room
 const x=r=>x0+r*w
 const y=727
 const u=E(t,3471.68,3474.41),paint=E(t,3475.56,3478.96)
 const answer=E(t,3467.3,3472.73)
 const conjecture=win(t,3417.55,3425.12,1.21)
 const toZero=win(t,3424.41,3433.71,1.46)
 shannon(t,x0,w,y,560,1,u,.80*paint)
 const top=90
 const horiz=E(t,3388.4,3390.19),vert=E(t,3390.33,3392.34)
 // The finite-code plot opens into the board. Trace MacKay's axes along the existing strokes.
 along(x0,top,x0,y+15,1,W,3.6)
 along(x0-18,y,x(1)+76,y,1,W,3.6)
 along(x0,y+13,x0,top,vert,C,4.2,win(t,3390.32,3393.33,.6))
 along(x0-14,y,x(1)+76,y,horiz,C,4.2,win(t,3388.39,3391.54,.6))
 along(x0-10,111,x0,90,1,W,3.6);along(x0,90,x0+10,111,1,W,3.6)
 along(x(1)+55,y-10,x(1)+76,y,1,W,3.6);along(x(1)+76,y,x(1)+55,y+10,1,W,3.6)
 line(x(1),y-12,x(1),y+12,W,3.3)
 mark('r1tick',x(1),780,55)
 const tb=E(t,3402.6,3403.39)
 if(tb)line(x(1/3),y-12*tb,x(1/3),y+12*tb,W,3.3)
 mark('rthird',x(1/3),y+57,62,t,3403.06,3404.14)
 const labels=1-E(t,3387.45,3389.63)
 const lx=x0-84,ly=mix(361,197,board)
 mark('dPb',lx,ly,67,t,3396.42,3398.64,1-labels)
 mark('dPb',lx,ly,67,t,-2,-1,labels)
 mark('rate',x(.5),835,57,t,-2,-1,labels)
 mark('zRate',x(.83),830,61,t,3392.81,3395.51,1-labels)
 scope(1-E(t,3387.47,3388.85),()=>{
   // Scatter outside the two base points is removed as he goes from slide to board.
   scatter(2830,true,false,true)
 })
 const points=1-E(t,3389.61,3393.36)+win(t,3399.14,3418.5,1.28)+E(t,3515.3,3517.64)
 scope(points,()=>{
  dot(x(1),167,10,C);mark('r1',x(1)-40,113,58)
  dot(x(1/3),Yp(.028),10,G);mark('r3',x(1/3)+55,Yp(.028)-45,58)
  if(t>3397){dot(x(4/7),Yp(bit),10,V);mark('dH',x(4/7)+49,Yp(bit)-55,47)}
 })
 const boundary=E(t,3482.22,3485.62)
 conventional(t,x0,y,w,560)
 // The first gesture goes down the error axis, and back along the rate axis.
 if(conjecture){
   line(x0-14,y,x0+14,y,W,4.7,conjecture)
   mark('zOrigin',x0-38,y+41,52,t,3421.18,3422.57,conjecture)
 }
 const toward=E(t,3424.94,3427.08),back=E(t,3427.21,3429.46)
 scope(toZero,()=>{
  const xb=x(.65-.6336*back),yb=245+473*toward
  along(xb,243,xb,yb,1,G,4.1,1-back,13)
  along(x(.66),y-51,x(.017),y-51,back,G,5,1,17)
  line(xb,yb-9,xb,y+9,Y,4,1-back)
  dot(xb,yb,10,Y)
 })
 const known=E(t,3434.32,3439.64)
 if(known>0){
  const z=1-E(t,3514.84,3516.78)
  const xLabel=x(.258+.038*paint),height=345+49*paint
  scope(z,()=>{
   c.translate(xLabel,height)
   c.rotate(-.65*(1-room));c.translate(-xLabel,-height)
   mark('zAch',xLabel,height,80-23*room,t,3434.15,3439.39,1)
  })
 }
 // The small error at a nonzero rate is introduced verbally first, with no formula.
 const small=win(t,3459.78,3472.77,1.06)
 if(small){
   const px=x(.50),py=mix(345,y-2,E(t,3461.21,3464.37))
   line(px,py,px,y,G,3.9,small*.88)
   dot(px,py,9,G,small)
   along(x0+2,699,px-3,699,E(t,3464.51,3466.74),G,4.8,small*(1-E(t,3467.1,3468.9)),16)
 }
 if(boundary)dot(x(cap),y,11,Y,boundary)
 const h=E(t,3487.21,3489.29)
 const offset=mix(67,19,room)
 if(h)along(x(cap)+offset*.79,y+84,x(cap)+8,y+20,h,Y,3.8,1-room,14)
 mark('zCap',x(cap)+offset,845-room*55,74-9*room,t,3489.95,3492.59)
 const gap=E(t,3494.22,3497.88)
 if(gap)mark('zNot',x(.887),628,42,t,3496.81,3498.38,gap)
 if(t>3514.83)mark('zAch',x(.29),389,53,t,3515.74,3517.63)
}
function equation(t){
 const y=337,x=1393,fs=77
 const tighten=E(t,3510.74,3515.37),yBase=y-52*tighten
 const caprow=row(t,x,yBase,fs,[['zBsc',3498.46,3504.55],['zEq',3504.76,3505.36],['z1',3505.3,3506.28],['zSub',3506.47,3507.64],['zEnt',3507.76,3510.32]],.18)
 const k=caprow[0]
 scope(1-E(t,3510.78,3513.17),()=>{
  mark('zTop',k.x,157,63,t,3493,3496.53)
  const q=E(t,3496.74,3498.24)
  if(q)brace(k.x,234,k.w*q,-24,Y,q)
 })
 const m=caprow[4]
 slant(m.x,m.y+65,m.w,t,3510.48,3511.4,C,1-E(t,3515.56,3516.55))
 if(t>=3514){
  row(t,1391,540,55,[['zEnt',3514.9,3515.62],['zEq',3515.58,3515.89],['zEntA',3515.79,3516.84],['zAdd',3516.69,3517.05],['zEntB',3517.01,3518.75]],.14)
 }
}
function draw(t){
 if(t<3391.51)scope(1-E(t,3387.54,3389.12),()=>{axes2(2830);scatter(2830,false,true,true)})
 axis(t)
 if(t>=3492.65)scope(1-E(t,3522.48,3524.17),()=>equation(t))
}
module.exports={init,draw,shannon,entropy,limit,cap,axis}
