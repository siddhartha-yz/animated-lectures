// Same milled rim as the bent coin in lecture 4. Here the faces are a and b.
const S=require('./ink.cjs'),A=require('./a-symbol.cjs')
const {c,load,C,G,W,Y,V,B,O,E,mix,scope,win,layout,paint,letters,mark,along,local,slant,row,ring,disk,line,box,hand}=S
async function init(){
 await load({coinA:['a',C],coinB:['b',Y],coinP:['0.99',Y],coinQ:['0.01',Y],coinH:['0.08',V],coinR:['1',G],ratio:['12',Y],ratioTen:['10',Y]})
}
function coin(x,y,radius,turn=0,p=1){
 const a=Math.cos(turn*Math.PI),u=Math.abs(a),v=Math.abs(Math.sin(turn*Math.PI))
 const front=a>=0,main=front?C:Y,dark=front?'#0A293D':'#3C2411'
 if(p<.001)return
 local(x,y,radius/100,()=>{
  const edge=11*v
  if(p>.7)for(let j=0;j<3;j++)local(0,edge*(1-j),1,()=>{
   c.scale(1,Math.max(.03,u))
   disk(0,0,99,j===2?dark:main,E(p,.70,1))
  })
  c.translate(0,-edge)
  if(u<.03)return
  c.scale(1,u)
  ring(0,0,96,main,5,1,E(p,0,.71))
  ring(0,0,77,main,2.6,1,E(p,.34,.92))
  for(let j=0;j<60;j++){
   const a=2*Math.PI*j/60
   const r=j%5===0?81:84
   line(r*Math.sin(a),r*Math.cos(a),90*Math.sin(a),90*Math.cos(a),main,2.4,E(p,j/110+.17,j/110+.31))
  }
  c.translate(-200,-202)
  if(p>=1)mark(front?'coinA':'coinB',200,200,128)
  else mark('coinA',200,200,128,p,.52,.98)
 })
}
function split(t){
 const move=E(t,474.02,476.69)
 const show=E(t,463.76,467.15)
 const shift=E(t,494.88,497.88)
 const off=E(t,532.67,537.31)
 const prop=E(t,477.84,481.95)
 const yy=461-94*shift
 const turn=E(t,472.98,474.62)+E(t,476.13,477.29)
 coin(493-move*102,yy,134-35*shift,turn,show)
 letters('Bent coin',493-move*102,yy+195-30*shift,66,W,t,469.24,473.44)
 for(let j=0;j<2;j++){
   const lineY=yy+(j?1:-1)*(137-33*shift)
   const pin=j===0?466.13:467.31
   const prob=j===0?475.60:477.34
   const ch=j===0?491.82:493.35
   const a=j===0?486.11:487.10
   const edge=j===0?489.93:490.70
   const x=949-227*prop
   const width=83-8*shift
   const pick=win(t,484.61+j*.38,489.37,.53)
   mark(j===0?'coinA':'coinB',x,lineY,width+13,t,pin,pin+.89)
   mark(j===0?'coinP':'coinQ',1223,lineY,84,t,prob,prob+1.44)
   slant(1223,lineY+62,163,t,484.73+j*.36,485.49+j*.36,C,pick)
   along(1350,lineY,1647,yy,E(t,a,a+.94),W,4.3)
   mark('bit'+j,1512,mix(lineY,yy,.53)+(j?1:-1)*46,65,t,edge,edge+.57)
   along(x+64,lineY,887,lineY,E(t,ch,ch+.49),W,4,1,20)
   mark('bit'+j,957,lineY,width,t,ch+.38,ch+1.11)
   const hi=win(t,515.90+j*.39,521.81,.67)
   slant(845,lineY+63,318,t,516+j*.52,517+j*.53,j?Y:C,hi)
 }
 mark('one',1710,yy,88,t,488.37,489.57)
}
function compare(t){
 const q=E(t,508.05,511.27)
 const x=960-422*q
 const L=row(t,x,607,78,[['L',497.65,499.20],['eq',499.24,499.91],['coinR',499.92,500.94]],.25)
 const h=row(t,x-56,757,78,[['H',503.06,504.55],['eq',504.79,505.63],['coinH',505.62,508.55]],.22)
 letters('bits',x+187,757,59,V,t,508.53,509.76)
 const show=E(t,510.01,513.13)
 if(show>0){
   const length=836
   const x0=856
   // MacKay rounds the entropy on the board. Use the unrounded value for the bar.
   const H=-.99*Math.log2(.99)-.01*Math.log2(.01)
   box(x0,592,length*show,32,G)
   box(x0,742,length*show*H,32,V)
   const a=win(t,512.35,527.24,1.15)
   scope(a,()=>{
    for(let i=1;i<=12;i++){
      const pin=x0+length*i*H
      const start=512.40+i*.121
      along(pin,588,pin,631,E(t,start,start+.28),'#06211D',4.5)
    }
    row(t,1337,755,63,[['L',512.66,513.06],['approx',513.06,513.46],['ratio',513.45,514.02],['H',514.16,514.51]],.16)
   })
   row(t,1337,755,63,[['L',528.05,528.60],['gt',529.66,530.30],['ratioTen',530.29,530.85],['H',530.90,531.54]],.16)
 }
}
function draw(t){
 const v=E(t,536.20,540.53)
 scope(1-E(t,532.90,536.66),()=>{split(t);compare(t)})
 if(t>=463.50)A.bound(t,960,182-72*E(t,494.73,497.63)+331*v,72+41*v,-4,1-E(t,470.92,474.00)+E(t,545.96,547.18))
}
module.exports={init,coin,draw}
