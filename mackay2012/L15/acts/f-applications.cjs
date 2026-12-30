'use strict'
// pp.116–120. The four cases occupy the same space as the four
// constructions used to explain them. There is no "Applications" card.
const prev=require('./f-regression.cjs')
const Forge=require('./f-forge.cjs')
const Mirror=require('./f-mirror.cjs')
const N=require('./d-network.cjs')
const layouts=require('./f-supports.cjs')
const {Path2D,c,E,mix,ramp,win,scope,local,math,load,at,row,layout,paint,hand,letters,rule,rect,underline,under,line,arrow,arrowPath,ink,enter,stroke,disk,graph,wrap,G,Y,O,C,L,B,R,W,V,rgb}=require('./ink.cjs')
const masks=layouts.map(([w,rows])=>rows.map(arr=>{
 const path=new Path2D()
 for(let j=0;j<arr.length;j++)for(let i=0;i<w;i++){
   if(arr[j]>>>(w-i-1)&1) path.rect(i,j,.911,.923)
 }
 return path
}))
async function init(){await prev.init()}
const cue='This is the input'
function writing(t,x,y,s,b1,b2,b3,b4,b5,b6){
 local(x,y,s,()=>{
   c.translate(-696,-465)
   ink('M530 405 C550 342 701 417 587 458 C542 471 714 473 672 534 C653 564 550 554 525 538',Y,23.57,E(t,b1,b2))
   ink('M779 369L774 455L876 463 M855 359L846 580',C,21.41,E(t,b3,b4))
   ink('M438 396Q690 414 965 533 M437 571Q501 542 591 506 M695 415L961 416 M876 402L952 379',W,8.76,E(t,b5,b6))
 })
}
function gallery(t){
 const u=E(t,4734.53,4738.67),v=E(t,4746.89,4750.44),p=E(t,4746.67,4748.61)
 const x=mix(mix(378,537,u),976,v),y=mix(mix(249,439,u),685,v)
 const f=mix(mix(26.2,38.4,u),82,v)
 const inText=1-E(t,4747.28,4749.86)
 // Keep the letter under the seven-wide window in place from here on.
 for(let j=0;j<cue.length;j++){
   if(cue[j]===' ')continue
   const col=j===6?Y:W
   const a=4720.83+j*.067
   letters(cue[j],x+f*(j-8),y,f*(.926+.37*(1-v)),col,t,a,a+.73)
 }
 letters('Nettalk',mix(378,537,u),mix(112,282,u),58+24*u,C,t,4722.38,4723.89,inText)
 scope(1-E(t,4734.71,4736.86),()=>{
   writing(t,1517,176,.814,4722.02,4723.11,4723.06,4724.13,4724.11,4725.01)
   letters('LeNet',1517,316,58,C,t,4724.18,4725.44)
   Forge.spool(t,378,593,.821,4724.29,4727.64)
   letters('weld toughness',378,787,53,C,t,4726.78,4728.46)
   Mirror.mirror(t,1517,589,.607,4726.97,4731.83,.504)
   letters('Roger Angel',1517,787,53,C,t,4729.33,4731.24)
 })
 scope(1-p,()=>N.fan(t,{x:960+503*u,y:443,s:.957+.198*u,start:4718.76,span:4.11}))
 letters('Sejnowski and Rosenberg',537,561,53,W,t,4736.82,4740.15,1-p)
 letters('“read aloud”',537,721,71,Y,t,4745.81,4747.55,1-E(t,4747.54,4749))
}
function talk(t){
 gallery(t)
 const x=812,y=685
 const input=win(t,4764.85,4768.03,.506)+win(t,4771.22,4773.52,.492)
 const output=win(t,4766.99,4770.06,.573)+win(t,4772.64,4775.59,.591)

 rule(t,267,y,133,y,4750.39,4751.89,C,4.42,1,17)
 for(let i=-3;i<=3;i++){
   const a=4751.82+(i+3)*.327,q=4754.93+(i+3)*.189
   const u=win(t,4774.09+(i+3)*.093,4775.37+(i+3)*.093,.478)
   const p=win(t,4755.02+(i+3)*.17,4757.77,.41)
   rect(t,x-38+i*82,y-40,76,80,a,a+.823,i===0?Y:rgb(C,Y,p),i===0?5.49:3.66+input*2.21)
   rule(t,x+i*82,641,x+i*55,488,q,q+.959,rgb(C,G,Math.max(u,p)),3.49+u*1.47,1,15)
 }
 rect(t,x-254,378,508,106,4755.23,4756.54,G,4.61)
 letters('Hidden units',x,431,61,G,t,4755.34,4757.21)
 for(let i=-1;i<=1;i++){
  const a=4757.39+(i+1)*.307
  const u=win(t,4775.21+i*.093,4776.41+i*.093,.382)
  rule(t,x+91*i,375,x+32*i,234,a,a+1.14,rgb(G,Y,u),4.16+1.39*u,1,16)
 }
 rect(t,x-157,121,314,108,4758.83,4760.57,Y,4.45+2.31*output)
 letters('\\ z \\',x,176,77,Y,t,4762.89,4764.74)
 letters('Output units',1333,143,57,W,t,4760.15,4761.87)
 letters('(phoneme code)',1333,219,54,Y,t,4761.74,4764.39)
 if(input>0)underline(t,x,769,564,4764.99,4766.43,C,4.23,input)
 if(output>0)underline(t,1333,279,372,4767.28,4768.79,Y,4.29,output)
 const leave=E(t,4781.37,4784.02)
 letters('Nettalk',319,155,66,C,t,4776.79,4778.65,1-leave)
}
function onward(t){
 enter(t,4781.53,4784.39,talk,z=>N.fan(z,{x:960,y:432,s:1.273,start:4780.47,span:6.27}),1)
}
// Reconstruct the demonstration using measured coarse supports.
// The cells indicate position only; no weights or activation scale.
function bitmap(i,j,x,y,s,color,a=1){
 if(a<.001)return
 local(x,y,s,()=>scope(a,()=>{c.fillStyle=color;c.fill(masks[i][j])}))
}
function leNet(t){
 const v=E(t,4798.5,4802.27)
 const m=win(t,4822.71,4827.59,.62)
 const s=1.27-.193*E(t,4807.77,4809.17)
 const y=484+49*E(t,4807.77,4809.17)
 const x=605-94*E(t,4807.77,4809.17)
 letters('LeNet',mix(960,509,v),mix(348,105,v),99-20*v+m*9,C,t,4793.54,4795.79)
 letters('Yann LeCun and colleagues at AT&T',mix(960,509,v),mix(519,199,v),58-10*v,W,t,4796.1,4799.87)
 writing(t,x,y,s,4802.93,4805.49,4805.25,4806.76,4806.58,4807.84)
 const p=E(t,4807.89,4808.53)
 rule(t,839,528,1015,528,4807.85,4808.52,W,4.29,1,17.9)
 if(!p)return
 const dims=[[1039,208,8.32,111],[1352,208,7.39,41.08],[1541,208,6.07,20.55]]
 for(let i=0;i<3;i++){
   const [x0,y0,d,dy]=dims[i]
   const [w,list]=layouts[i]
   const N=list.length
   for(let j=0;j<N;j++){
    const b=4808.09+i*.494+j*.49/N
    const u=E(t,b,b+.517)
    if(!u)continue
    const v=win(t,4826.33+.69*i+.43*j/N,4828.18+.61*i+.42*j/N,.417)
    const x=x0,y=y0+dy*j
    bitmap(i,j,x,y,d,rgb([C,G,V][i],W,v),u)
   }
 }
 for(let i=0;i<9;i++){
   const b=4810.05+.09*i
   const x=1057+i*67,y=67
   const goal=i===1||i===2?3:i>=6?4:0
   const col=goal===3?Y:goal===4?C:W
   const a=E(t,b,b+.569)
   bitmap(3,i,x,y,5.477,col,a)
   if(goal)letters(''+goal,x+23,37,38,col,t,b+.319,b+.863)
 }
 rule(t,1618,511,1686,511,4809.64,4810.59,V,3.89)
 arrowPath(t,[[1686,511],[1748,506],[1787,104],[1665,104]],4810.39,4811.57,V,4.05,15.3)
 letters('3',481,336,81,Y,t,4811.97,4812.89)
 letters('4',539,336,81,C,t,4812.71,4813.77)
 const h=win(t,4811.78,4815.81,.677)
 underline(t,511,384,134,4813.29,4814.38,W,4.31,h)
 underline(t,504,156,214,4822.86,4824.23,C,4.61,m)
}
function digits(t){
 enter(t,4793.41,4795.44,onward,leNet)
}

// Material properties. The schematic on the left transforms into the
// placement of the wire, electrodes and components on the shop floor.
function recipe(t){
 const p=E(t,4857.03,4860.14)
 const q=E(t,4869.01,4876.04)
 const m=E(t,4876.01,4878.63)
 const u=E(t,4881.96,4885.05)
 const n=E(t,4882.19,4884.18)
 const k=E(t,4840.83,4843.39)
 const x=mix(485,407,u),y=mix(429-51*k,223,u)
 const s=mix(1.356-.346*k,.851,u)
 Forge.spool(t,x-134*k,y+28*k,s,4831.38,4835.03)
 const h=win(t,4862.51,4868.59,.653)
 const X=mix(955,1164,u),Y0=mix(457-210*q,698,u),S=mix(1.29+.113*p-.439*q,.976,u)

 letters('weld toughness',1222,419,82,C,t,4832.86,4835.75,1-k)
 if(k>.001)scope(k*(1-n),()=>{
   letters('impurities',351,656,54,O,t,4842.39,4845.17)
   letters('annealing temperatures',351,735,50,O,t,4845.12,4847.51)
   rule(t,605,509-123*q,686+26*q,492-182*q,4847.21,4848.24,O,4.34,1,17.34)
 })
 if(u===0){
   Forge.shell(t,X,Y0,S,4847.38,4850.16,h)
   const interp=E(t,4868.92,4871.83),yy=431-75*interp
   const al=1-E(t,4870.13,4873.73)
   const hot=win(t,4872.86,4877.92,.749)
   const arrowX=1232+10*p-64*q
   const destY=[yy-98,yy+8,yy+106]
   for(let i=0;i<3;i++){
    const x=1540,cy=destY[i]
    const a=[4849.99,4851.86,4854.29][i]
    const v=i?al:1
    rule(t,arrowX,492-225*q,1310,cy,a,a+.64,C,3.95,v,14)
    letters(['toughness','yield strength','ultimate tensile strength'][i],x+(i===2?54:0),cy,[57+9*hot,49,44][i],i===0?Y:C,t,a+.13,a+1.63,v)
   }
   N.fan(t,{x:934,y:643,s:.851,start:4876.47,span:3.21})
   if(m>.001){
    rule(t,640,711,788,749,4876.93,4878.46,O,3.73,1,14)
    arrowPath(t,[[972,465],[1104,403],[1174,586],[1330,333]],4878.41,4879.97,Y,3.73,15.1)
   }
   letters('Harry Bhadeshia',1487,625,53,W,t,4879.91,4881.47)
   letters('and David MacKay',1487,689,51,W,t,4881.25,4882.08)
 }else{
   const a=1-E(u,0,.57)
   if(a>.001)scope(a,()=>{
    letters('toughness',1540,258,57,Y)
    rule(t,1178,267,1310,258,4849.99,4850.63,C,3.95,1,14)
    N.fan(t,{x:934,y:643,s:.851})
    rule(t,640,711,788,749,4876.93,4878.46,O,3.73,1,14)
    arrowPath(t,[[972,465],[1104,403],[1174,586],[1330,333]],4878.41,4879.97,Y,3.73,15.1)
    letters('Harry Bhadeshia',1487,625,53,W,t,4879.91,4881.47)
    letters('and David MacKay',1487,689,51,W,t,4881.25,4882.08)
   })
   Forge.machine(t,4883.48,4887.85)
   Forge.shell(t,X,Y0,S,4847.38,4850.16,h+win(t,4894.07,4897.11,.61))
   Forge.boxStack(t,666,679,.988,4885.99,4889.78)
   hand('welding wire',269,435,.687,t,4886.93,4889.63,Y,6.27)
   arrowPath(t,[[310,394],[314,370],[214,376],[207,346]],4889.42,4890.38,Y,3.52,13.3)
   letters('electrodes',284,594,47,C,t,4890.21,4892.03)
   arrowPath(t,[[357,638],[423,727],[458,619],[513,653]],4891.97,4893.38,C,3.65,13.4)
   letters('to be welded',978,334,50,Y,t,4893.81,4895.99)
   arrowPath(t,[[1018,386],[989,436],[1094,461],[1086,523]],4895.64,4896.93,Y,3.81,14.3)
   Forge.worker(t,4898.26,4900.49)
   letters('practice weld',1601,691,47,C,t,4900.24,4902.06)
   arrowPath(t,[[1574,640],[1503,551],[1585,469],[1510,438]],4901.58,4903.91,C,3.78,14.28)
   local(892,111,1,()=>letters('Siemens',0,0,46,'#DFFAFD',t,4904.32,4907.13),.072)
 }
}
function test(t){
 const u=E(t,4922.38,4925.76)
 const v=E(t,4925.69,4928.82)
 const scale=1+.08*u
 const x=621-67*v
 const y=388+55*u
 const hot=win(t,4916.08,4917.48,.418)+win(t,4917.67,4919.17,.454)
 Forge.shell(t,x,y,1.33*scale,0,1,hot)
 const a=1-E(u,0,.81)
 if(a>.001)scope(a,()=>{
  letters('make a weld',x,677,58,O,t,4915.76,4916.91)
  letters('test it',1322,415,78,C,t,4916.97,4917.71)
  arrowPath(t,[[914,257],[1153,179],[1335,219],[1351,334]],4916.42,4917.52,C,4.93,17.22)
  arrowPath(t,[[1338,495],[1292,634],[1122,676],[941,553]],4917.49,4918.57,O,4.93,17.23)
  const h=win(t,4918.59,4921.84,.719)
  if(h>0){
   arrowPath(t,[[914,257],[1153,179],[1335,219],[1351,334]],4918.59,4920.14,Y,5.11,16.53,h)
   arrowPath(t,[[1338,495],[1292,634],[1122,676],[941,553]],4920.08,4921.91,Y,5.11,16.41,h)
  }
 })
 N.fan(t,{x:1329,y:432,s:1.189,start:4925.01,span:3.49})
 letters('toughness',x,757,54,Y,t,4928.77,4930.25)
 letters('yield strength',964,757,50,C,t,4929.59,4931.47)
 letters('ultimate tensile strength',1471,757,48,C,t,4930.74,4933.29)
}
function weld(t){
 if(t<4914.11)return recipe(t)
 enter(t,4914.11,4916.18,recipe,test,1)
}
function draw(t){
 if(t<4719.45)return prev.draw(t)
 if(t<4748.16)return enter(t,4719.45,4721.45,prev.draw,gallery,1)
 if(t<4781.53)return talk(t)
 if(t<4830.86)return digits(t)
 if(t<4934.34)return enter(t,4830.86,4832.87,digits,weld,1)
 enter(t,4934.34,4936.93,weld,Mirror.telescope,1)
}
module.exports={init,draw}
