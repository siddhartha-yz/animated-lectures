// The same channel is read from the two ends. Coordinates centred on the board:
// the endpoints stay in place as the transition probabilities turn into f, 1-f.
const S=require('./ink.cjs')
const {W,C,Y,R,G,V,O,B,T,c,mix,E,win,scope,mark,local,slip,ink,letters,along,slant,line}=S
const data={
  muA:['\\mu',C],sigA:['\\sigma',Y],X:'x',y:'y',
  n9:['0.9',G],n1:['0.1',R],p0:['p_0',C],p1:['p_1',Y],bitQ:['?',R],
  f:['f',R],ok:['1-f',G],parenOK:['(1-f)',G],
  sender:['\\mathbf{s}',C],receiver:['\\hat{\\mathbf{s}}',Y],
}
function open(t) {
 scope(1-E(t,22.2,23.62),()=>{
  const p=E(t,8.55,9.79)
  scope(1-p,()=>{
   letters('David MacKay',450,355-45*p,87,C,t,5.20,7.16)
   letters('Lecture 9',450,491-45*p,61,W,t,6.49,8.40)
  })
  letters('Inference',450,342,98,W,t,9.06,11.45,1-E(t,21.98,22.90))
  letters('of parameters',450,474,78,Y,t,11.58,13.60,1-E(t,21.98,22.90))
  const cx=1320,unit=84,bar=706,u=E(t,14.9,18.52)
  along(cx-523,bar,cx+525,bar,E(t,5.32,6.95),W,3.5,.89,15)
  along(cx-504,bar+14,cx-504,140,E(t,5.48,6.63),W,3.5,.89,15)
  for(let i=-6;i<=6;i++)along(cx+unit*i,bar,cx+unit*i,bar+11,E(t,6.37+i*.06,7.20+i*.06),W,2.7,.85)
  const pdf=(x,m,s)=>Math.exp(-.5*((x-m)/s)**2)/(s*Math.sqrt(2*Math.PI))
  const bell=(m,s,col,a,b)=>{
    let f=E(t,a,b)
    if(!f)return
    c.beginPath()
    for(let j=0;j<=256;j++){
      let x=-6+j*f*12/256
      c[j?'lineTo':'moveTo'](cx+unit*x,bar-pdf(x,m,s)*650)
    }
    S.stroke(col,5.8)
  }
  // Lecture notes p.17, seven Gaussian densities, no synthetic observations.
  for(let [m,s,col,j] of [[-3,2,V,0],[3,1.6,R,1],[-1,1.5,T,2],[1,1.2,'#EAFA6F',3],[-2,.7,B,4],[2,.5,O,5]]){
    bell(m,s,col,14.65+j*.88,17.0+j*.88)
  }
  bell(0,.8,G,6.34,9.85)
  scope(1-u,()=>{
    const top=bar-pdf(0,0,.8)*650
    along(cx,bar-4,cx,top,E(t,9.5,10.8),C,3)
    mark('muA',cx,bar+52,67,t,10.28,11.11)
    const y=bar-pdf(.8,0,.8)*650
    along(cx,y,cx+.8*unit,y,E(t,11.51,12.46),Y,4,1,11)
    mark('sigA',cx+34,y+40,54,t,12.29,13.04)
  })
 })
}
function channel(t,x,y,z,o={}){
 const {born=23,g=0,inputs=0,outputs=1,p0=115.68,p1=116.75,replace=124.05,focus=[],retrace=[]}=o
 const [u,v,w,r]=[0,1,2,3].map(i=>focus[i]||0)
 slip(x,y,z,()=>{
   for(let i=0;i<2;i++){
     const sign=2*i-1,py=440+sign*216,a=born+1.8*i
     const hi=i?w:u,lo=i?r:v,co=i?Y:C
     mark('bit'+i,790,py,91+14*Math.max(hi,lo),t,a,a+.76)
     mark('bit'+i,1182,py,91+14*hi,t,a+1.09,a+1.72,outputs)
     mark('p'+i,663,py,82,t,i?p1:p0,(i?p1:p0)+.84,inputs)
     along(836,py,1137,py,E(t,a+.4,a+1.31),co,5.6+hi*3.4,1,20)
     along(832,py-sign*19,1141,440+sign*21,E(t,a+1.36,a+2.65),R,4.2+lo*3.5,1,19)
     const b=replace+i*2.55
     mark('n9',984,py+sign*59,63,t,a+1.54,a+2.35,1-E(t,b-.61,b+.06))
     mark('ok',984,py+sign*59,63+hi*5,t,b,b+1.15)
     mark('n1',1048,440+sign*145,61,t,a+2.41,a+3.13,1-E(t,b+.42,b+1.0))
     mark('f',1056,440+sign*145,62+lo*5,t,b+1.05,b+1.98)
     const vv=retrace[i]||0
     if(vv)along(1137,py-sign*20,836,py-sign*20,vv,co,3.5,1,16)
   }
   mark('bitQ',1182,440,99+14*Math.max(v,r),t,born+2.68,born+3.40,outputs)
   const a=1-E(t,109,111.2)
   mark('X',652,440,66,t,32.8,33.5,a)
   mark('y',1282,440,66,t,33.5,34.2,a)
 })
}
function chain(t,x,y,z,o={}){
 const {a=49.63,notes=446,fb=489.06,flabel=480.60,strong=[0,0,0],feedback=1,broken=false,notesAlpha=1}=o
 slip(x,y,z,()=>{
  const item=(str,cx,col,p,start,desc,time)=>{
    const hi=p||0
    const path='M '+(cx-174)+' 440 l 0 -72 348 0 0 144 -348 0 0 -72'
    ink(path,col,3.8+3*hi,E(t,start,start+1.18))
    letters(str,cx,440,61,col,t,start+.17,start+1.19)
    letters(desc,cx,613,42,W,t,time,time+1.75,notesAlpha)
    if(hi)slant(cx,556,298,t,-1,0,col,hi,5)
  }
  item('Encoder',441,C,strong[0],a+.70,'Adds redundancy',notes+3.73)
  item('Channel',960,G,strong[1],a-.15,'Adds noise',notes+.26)
  item('Decoder',1479,Y,strong[2],a+1.56,'Performs inference',notes+6.75)
  mark('sender',121,440,78,t,a+.12,a+.76)
  mark('receiver',1799,440,78,t,a+2.78,a+3.52)
  for(let [l,r,v] of [[175,250,.61],[632,769,1.70],[1151,1288,2.19],[1670,1745,2.92]]){
    along(l,440,r,440,E(t,a+v,a+v+.59),W,4.3,1,18)
  }
  scope(feedback,()=>{
    along(1218,440,1218,208,E(t,fb,fb+1.43),R,5.2)
    along(1218,208,441,208,E(t,fb+1.43,fb+4.94),R,5.2)
    along(441,208,441,354,E(t,fb+4.94,fb+7.57),R,5.2,1,22)
    letters('Feedback',829,139,60,R,t,flabel,flabel+1.65)
    if(broken){
     S.box(778,184,104,46,'#000000')
     mark('bitQ',830,210,81,t,805.71,806.55)
    }
  })
 })
}
module.exports={data,open,channel,chain}
