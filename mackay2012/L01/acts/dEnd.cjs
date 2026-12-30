// 59:55–1:01:48. The book and the weighing puzzle both occur in MacKay's own closing remarks.
// No picture of the author, raster book cover, university crest or imported artwork.
const {c,W,K,Y,C,G,V,B,T,R,E,mix,scope,win,load,mark,at,row,layout,paint,label,disk,ring,box,line,arrow,stroke,brace,along,slant,ink,rgb,pulse,tex,write,arc,hand}=require('./cInk.cjs')
const navy='#002844',mint='#63EAC5',edge='#C6FBEF',indigo='#153665',steel='#409AF4',brass='#FFC95B'
async function init(){
 await load({endI:['1',C],endII:['2',G],end12:['12',C],endOne:['1',Y]})
}
function poly(pts,fill,col,w=3){
 c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath()
 if(fill){c.fillStyle=fill;c.fill()}
 if(col)stroke(col,w)
}
function book(t){
 const come=E(t,3595.96,3598.39),turn=E(t,3600.22,3603.48)
 const out=E(t,3621.95,3624.4),leave=E(t,3651.4,3653.76)
 scope(come*(1-leave),()=>{
  c.translate(565-123*turn-76*out,452+43*(1-come))
  c.rotate(-.078*(1-turn)-.022*turn)
  const scale=(.91+.09*come)*(1-.084*out);c.scale(scale,scale)
  c.transform(1,0,0,1,-12,0)
  const left=-261,right=257,y=-338,b=328,skew=44,h=30
  poly([[left,y],[left+skew,y-h],[right+skew,y-h],[right,y]],'#76C1BB',mint,3)
  poly([[right,y],[right+skew,y-h],[right+skew,b-h],[right,b]],'#D5F7ED',mint,4)
  for(let i=4;i<skew;i+=5.5){
   const x=right+i
   line(x,y-h*i/skew,x,b-h*i/skew,'#92C4C0',1.55)
  }
  const cover='#86ECD0'
  box(left,y,518,666,cover,1,4)
  box(left,y,19,666,'#199D96',1,3);line(left+24,y,left+24,b,'#5ABFAA',3)
  // An original family of parallel binary trees wraps around the lower cover.
  c.save();c.beginPath();c.rect(-235,1,492,267);c.clip()
  box(-235,1,492,270,'#46C9BD')
  function tree(x,a,l,depth,tilt,dir){
   const dx=Math.sin(tilt)*l,dy=-Math.cos(tilt)*l
   if(depth<0)return
   const col=[navy,'#E9FF84','#006F83',mint,navy,edge][depth]
   const xx=x+dx,yy=a+dy
   line(x,a,xx,yy,col,depth*.62+1.65)
   tree(xx,yy,l*.72,depth-1,tilt+.59*dir,-dir)
   tree(xx,yy,l*.72,depth-1,tilt-.56*dir,dir)
   if((depth&1)===0)box(xx-4,yy-4,8,8,col)
   else disk(xx,yy,4.1,col)
  }
  for(let i=0;i<5;i++)tree(i*118-225,283,103,5,i%2?.41:-.39,1)
  c.restore()
  const type=(text,x,y,size,opt=400)=>label(text,x,y,size,navy,1,{align:'left',weight:opt,maxWidth:442})
  type('David J. C. MacKay',-206,-276,36)
  type('Information Theory,',-209,-177,51,600)
  type('Inference, and',-209,-117,51,600)
  type('Learning Algorithms',-209,-57,51,600)
  type('Cambridge University Press',-206,300,31)
 })
}
function reading(t){
 const shift=E(t,3621.86,3623.77)
 const x=1275
 scope(E(t,3599.32,3602.5)*(1-shift),()=>{
  const upper=E(t,3615.32,3617.97)
  const y=329-82*upper
  label('Chapter',x-51,y,65,C)
  mark('endI',x+105,y,73,t,3600.47,3602.85)
  label('Introduction to Information Theory',x,y+107,66,W,E(t,3601.12,3603.36),{maxWidth:1069})
  slant(x,y+163,380,t,3615.92,3617.83,C)
  const online=win(t,3603.66,3616.65,1.13)
  label('Free online',x,604,58,mint,online)
  slant(x,657,299,t,3611.96,3614.36,mint,online)
  label('Chapter',x-51,563,65,G,E(t,3617.96,3619.42))
  mark('endII',x+105,563,73,t,3619.12,3620.04)
  label('Probability, Entropy, and Inference',x,670,65,W,E(t,3619.49,3621.66),{maxWidth:1069})
  slant(x,734,361,t,3620.18,3621.85,G)
 })
}
function outline(t){
 // The course's two actual themes branch out of the same spine.
 const go=E(t,3622.16,3625.02)
 if(!go)return
 scope(1-E(t,3649.63,3651.19),()=>{
  const ox=702
  const seg=(x,y,x2,y2,a,b,col,w=3.6)=>along(x,y,x2,y2,E(t,a,b),col,w)
  seg(616,440,ox,440,3622.24,3623.69,T,4)
  seg(ox,440,ox,201,3623.45,3624.76,T,4)
  seg(ox,201,775,201,3624.66,3625.36,T,4)
  disk(ox,440,7.5,T,E(t,3622.91,3623.75))
  const say=(s,x,y,size,col,a,b,max)=>label(s,x,y,size,col,E(t,a,b),{maxWidth:max||1390})
  say('Information theory',1048,202,65,G,3624.53,3626.94,502)
  ink('M1325 202 Q1361 204 1361 237 L1361 273 Q1361 304 1402 304',G,3.6,E(t,3627.27,3628.73))
  say('Noisy-channel',1625,276,55,W,3628.11,3629.67)
  say('coding',1625,340,55,W,3629.23,3630.66)
  ink('M1325 202 Q1361 202 1361 170 L1361 138 Q1361 103 1402 103',G,3.6,E(t,3632.08,3633.42))
  say('Data compression',1625,106,56,W,3633.1,3635.34,439)
  slant(1625,164,mix(423,255,E(t,3635.66,3637.86)),t,3635.07,3636.06,Y,1-E(t,3638.27,3639.59))
  seg(ox,440,ox,573,3638.27,3639.47,T,4)
  seg(ox,573,775,573,3639.23,3639.99,T,4)
  say('Data modelling,',1058,483,58,C,3639.1,3640.45)
  say('pattern recognition,',1058,571,58,C,3640.24,3641.49)
  say('learning and memory',1058,659,58,C,3641.32,3642.92,522)
  ink('M1338 572 Q1366 572 1366 539 L1366 512 Q1366 483 1401 483',C,3.6,E(t,3642.67,3643.88))
  say('Inference',1612,482,53,W,3643.09,3644.41)
  seg(1338,572,1401,572,3645.23,3646.39,C)
  say('Approximate inference',1626,571,48,W,3646.16,3647.67,437)
  ink('M1338 572 Q1366 572 1366 608 L1366 635 Q1366 663 1401 663',C,3.6,E(t,3647.42,3648.54))
  say('Neural networks',1615,665,54,W,3648.09,3649.61,424)
 })
}
function ball(x,y,r){
 // Identical, opaque in every position: no advance hint about the odd ball.
 disk(x,y,r,'#39BFAE')
 c.save();c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.clip()
 disk(x-.19*r,y-.22*r,.988*r,'#74E3C9')
 c.beginPath();c.arc(x,y,.74*r,-2.63,-1.96);stroke('#CBFFF0',Math.max(2,.087*r))
 c.restore()
 ring(x,y,r,'#9EF9E9',2.7)
}
const arm=524,hinge=448,offset=122,pan=266
function angle(t){return .146*(E(t,3680.19,3680.89)-2*E(t,3681.04,3681.67)+E(t,3681.95,3682.71))}
function pin(x,y,r,col){
 disk(x,y,r+3,K);disk(x,y,r,col);disk(x,y,r*.52,indigo);disk(x-1,y-1,r*.21,edge)
}
function scale(t,theta){
 const u=E(t,3671.75,3673.11)
 if(!u)return
 const dx=arm*Math.cos(theta),dy=arm*Math.sin(theta)
 scope(u,()=>{
  // A parallelogram linkage (Roberval balance). The end posts remain vertical and its trays horizontal.
  const foot=E(t,3671.11,3672.24)
  poly([[960-252*foot,724],[876,642],[1044,642],[960+252*foot,724]],indigo,steel,4)
  line(960-255*foot,724,960+255*foot,724,C,8)
  line(960,644,960,hinge-36,steel,24)
  line(960-58,642,1018,642,C,4.8)
  poly([[954,hinge+3],[966,hinge+3],[960+109*Math.sin(theta),hinge-109*Math.cos(theta)]],Y)
  for(let i=-2;i<=2;i++){
   const d=i*.07
   line(960+116*Math.sin(d),hinge-116*Math.cos(d),960+130*Math.sin(d),hinge-130*Math.cos(d),W,i?2.7:4.1)
  }
  for(const base of [hinge,hinge+offset]){
    const v=E(t,3671.43+(base-hinge)/930,3672.66+(base-hinge)/930)
    line(960-dx*v,base-dy*v,960+dx*v,base+dy*v,'#D58E32',16)
    line(960-dx*v,base-dy*v-3,960+dx*v,base+dy*v-3,brass,8)
    pin(960,base,17,C)
  }
  for(const d of [-1,1]){
    const x=960+d*dx,h=d*dy
    const v=E(t,3671.96,3673.25)
    scope(v,()=>{
     line(x,pan+h+3,x,hinge+offset+h,steel,11)
     line(x-2,pan+h+3,x-2,hinge+offset+h,C,4)
     for(const base of [hinge,hinge+offset])pin(x,base+h,12,C)
     const m=188*v
     poly([[x-m,pan+h],[x-m+27,pan+h+21],[x+m-27,pan+h+21],[x+m,pan+h]],'#1466A6',B,3)
     line(x-m,pan+h-18,x-m,pan+h,C,6)
     line(x-m,pan+h,x+m,pan+h,C,6)
     line(x+m,pan+h,x+m,pan+h-18,C,6)
    })
  }
 })
}
function weighing(t){
 const move=E(t,3671.02,3673.13)
 const theta=angle(t),r=51-6*move
 scale(t,theta)
 const text=1-E(t,3670.98,3671.83)
 scope(text,()=>{
  const c0=E(t,3659.38,3661.33)
  if(c0)brace(960,345,1468*c0,-57,C,c0)
  mark('end12',960,210,91,t,3660.33,3661.93)
  label('One has a different weight',960,637,69,W,E(t,3664.29,3666.89))
  label('heavier',775,759,71,Y,E(t,3668.53,3669.61))
  label('or',958,759,63,W,E(t,3669.37,3669.93))
  label('lighter',1135,759,71,Y,E(t,3669.60,3670.27))
 })
 // The same twelve balls appear first in a row, then in two groups of six.
 // Two lift off from each group, leaving exactly eight spare balls.
 for(const i of Array.from({length:12},(_,i)=>i)){
  const side=i<6?-1:1,idx=side<0?i:11-i
  const top=idx===2||idx===3
  const p=E(t,3651.08+(11-i)*.36,3652.24+(11-i)*.36)
  if(p<.001)continue
  const a=[960+(i-5.5)*124,448]
  const groundX=960+side*(838-104*idx),groundY=718
  const staging=[groundX,groundY]
  const [u,v]=arc(a,staging,move,top?-41:0)
  const lift=side<0?E(t,3673.35,3676.28):E(t,3676.05,3678.72)
  // The left pair and right pair each land on the running tray position.
  const delta=side*(idx===2?56:-56)
  const dest=[960+side*arm*Math.cos(theta)+delta,pan+side*arm*Math.sin(theta)-r-4]
  const [x,y]=arc([u,v],dest,top?lift:0,-217,-side*58)
  ball(x,y,r*p)
 }
 const qq=E(t,3683.09,3685.47)
 label('Which ball?',960,122,77,W,qq)
 const end=E(t,3686.15,3688.71)
 label('Heavier or lighter?',960,236,60,Y,end)
 label('As few weighings as possible',960,826,63,T,E(t,3688.83,3691.94))
}
function draw(t){
 if(t<3653.79){book(t);reading(t);outline(t)}
 if(t>=3650.63)weighing(t)
}
module.exports={init,draw,angle}
