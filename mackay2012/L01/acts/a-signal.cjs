const {c,K,W,prep,say,local,ink,line,scope,E,trace,mix,smooth,poly,win,write,gold,green,aqua,red,teal,copper,sky,lav,rgb}=require('./a-ink.cjs')
const {drive,voice,phone}=require('./a-channels.cjs')
async function init(){
 for(const [k,v] of [['aclose','\\simeq'],['aplus','+'],['aeq','=']])await prep(k,v,W)
}
const wave=z=>Math.sin(z*Math.PI)*(.81*Math.sin(11*z-.5)+.41*Math.sin(31*z)+.22*Math.cos(59*z))
const noise=z=>Math.sin(z*Math.PI)**.61*(.24*Math.sin(391*z)+.17*Math.sin(172*z)+.16*Math.cos(627*z))
function drawTrace(x,y,s,h,f,col,alpha=1,p=1){
 poly(z=>[x+s*(z-.5),y+h*f(z)],400,col,4.6,alpha,p)
}
function signal(t){
 const pan=E(t,238.67,244.74),on=E(t,235.5,237.76)
 const general=E(t,269,273.1)-E(t,280.75,284.34)
 const noiseLevel=E(t,239.65,242.97)
 const stacked=E(t,301.17,306.68),out=E(t,322.2,326.1)
 const h=1-.24*stacked,plus=E(t,263.36,267.75)
 const y=464+16*pan-177*stacked,ys=y-221+43*stacked
 const x1=mix(687,348,pan),x2=mix(1211,1010,pan)+240*(E(t,270.5,273.3)-E(t,280.76,283.43))
 const op=1-E(t,268.77,270.6)+E(t,283.39,285.29)
 scope(1-out,()=>{
  // In the simple additive model the red trace is the pointwise sum of blue and gold.
  drawTrace(x1,y,463,118*h,z=>wave(z)+noise(z)*noiseLevel,red,on)
  drawTrace(x2,y,463,118*h,wave,aqua,on)
  if(plus>0)drawTrace(1617,y,416,118*h,noise,gold,plus*op,plus)
  if(t>244){
   say('Received signal',x1,ys,66,red,t,244.54,253.03)
   write('aclose',660,ys,83,t,255.06,256.41,op)
   say('Transmitted signal',x2,ys,62,aqua,t,256.89,262.96)
   write('aplus',1360,ys,80,t,263.67,264.25,op)
   say('noise',1617,ys,67,gold,t,264.45,266.77,op)
  }
  scope(general,()=>trace(x2-262,y,616,y,W,1,4.5,24))
  scope(win(t,285.5,290),()=>{
   const z=smooth(t,286.32,289.14)
   drawTrace(x2+(x1-x2)*z,y,463,118*h,wave,aqua,.7*Math.sin(Math.PI*z))
  })
  scope(win(t,295.69,304.94,1.4),()=>drawTrace(x1,y,463,118*h,wave,aqua,.91))
 })
 const lift=E(t,326.69,330.58),y2=695-373*lift
 scope(1-E(t,355.37,357.81),()=>{
 say('We would like',257,511,61,gold,t,307.4,312.72,1-E(t,324,326.5),'left')

 say('received',376+79*lift,y2-46,82,green,t,313.31,317.25)
 say('message',376+79*lift,y2+50,82,green,t,319.99,322.48)
 write('aeq',909,y2,108,t,322.93,324.31)
 say('transmitted',1412-47*lift,y2-46,82,aqua,t,324.48,328.61)
 say('message',1412-47*lift,y2+50,82,aqua,t,328.62,331.12)
 })
 if(t>328)for(const [j,a] of [[0,329.28],[1,331.86],[2,334.12]]){
  const x=[590,921,1252][j]
  scope(E(t,a,a+1.26),()=>local(x,685-50*lift,.86,()=>{
   if(j===0)phone(true)
   if(j===1)drive(13+2*E(t,332,335))
   if(j===2)voice(Math.min(t,339.73))
  }))
 }
}
function copperWire(t){
 const u=E(t,379.6,382.65)
 for(let i=0;i<7;i++){
  let x0=-261+18*i
  ink('M '+x0+' '+(i*15-48)+' Q-145 '+(i*6-6)+' -92 '+(i*7-21)+' L 260 '+(i*7-21),i%2?copper:gold,5)
 }
 line(-59,0,260,0,sky,59)
 if(u>0)line(260-352*u,0,260,0,aqua,61+35*u)
}
function solve(t){
 const hold=1-E(t,424.72,429.76)
 scope(hold,()=>{
  say('Solutions',310,399,83,W,t,356.33,360.52)
  ink('M625 134 C538 140 608 376 532 393 C607 403 539 709 626 717',W,5.2,smooth(t,360.77,363.07))
  say('Physical solutions',990,215,78,aqua,t,366.32,371.18)
  say('System solutions',985,550,78,green,t,393.33,399.06)
  scope(win(t,371.57,374.98,.84),()=>{
   const p=E(t,373.11,374.99)
   local(1587+135*p,215+293*p,1.1-.42*p,()=>drive(12+p,1,red),p*1.31)
  })
  scope(win(t,374.1,377.48,.9),()=>local(1587,215,1.19,()=>drive(14.9,1,green)))
  scope(win(t,376.95,383.59,.7),()=>local(1587,215,.83,()=>copperWire(t)))
  scope(E(t,383.68,384.63),()=>{
   const a=E(t,384.28,387.31)
   local(1587,215,1,()=>drive(13+1.56*E(t,383,388),1,rgb(copper,aqua,a)))
   for(const x of [1428,1746])for(let k=0;k<5;k++){
    const p=(k/5+.46*t)%1
    poly(z=>[x+12*Math.sin(6*z+p*6),254-104*z-32*p],35,aqua,4,a*.86*Math.sin(p*Math.PI))
   }
  })
  scope(E(t,387.73,390.93),()=>drawTrace(995,354,481,118*(1-.68*E(t,388.6,391)),noise,gold))
 })
 const sys=E(t,402,403.6)
 if(!sys)return
 const lift=E(t,429.44,434.59),x=1249-289*lift,y=692-250*lift
 local(x,y,1+.18*lift,()=>{
  const e=E(t,404.68,406.83),d=E(t,406.83,408.79)
  const al=E(t,409.33,411.91)
  const k=E(t,429.98,435.76)


  scope(sys,()=>{
   drawTrace(0,0,345,73,z=>.55*wave(z)+noise(z),red)
   scope(e,()=>{trace(-242,0,-191,0,W,e,4);drawTrace(-361,0,164,59,wave,aqua)})
   scope(d,()=>{trace(191,0,242,0,W,d,4);drawTrace(361,0,164,59,wave,green)})
   scope(al*(1-k),()=>ink('M-478 -70 V-100 H478 V-70 M-478 74 V95 H478 V74',green,4.4))
   scope(k,()=>ink('M-456 -96 H472 M-456 96 H472',aqua,3.6,1,1-E(t,435,437.88)))
  })
 })
}
module.exports={init,signal,solve,wave,noise,drawTrace}
