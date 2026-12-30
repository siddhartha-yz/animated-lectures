// pp.37-40 and 44. Separate the green multiplier, both endpoints of
// the vertical coordinate and the condition. Use the lecturer's own pail.
const {W,C,G,Y,V,R,T,B,K,c,scope,load,mark,M,row,layout,paint,move,at,E,win,mix,clamp,slant,letters,geom,
       ramp,pulse,ink,hand,fly,line,along,disk,local,stroke,underline,rgb,bez}=require('./ink.cjs')
const {P,Q,phi,box,trace,axis,stem}=require('./density.cjs')
const chart=require('./c-chart.cjs')
const compare=require('./d-compare.cjs')
const weight=require('./c-weight.cjs')
async function init(){
 await load({
  dcQ:[M`cQ(x)`,G],dcQs:[M`cQ^*(x)`,G],dc:[M`c`,G],dQ:[M`Q(x)`,G],dGe:M`\geq`,
  dxu:[M`(x,u)`,W],du:['u',V],dSim:M`\sim`,dLt:M`<`,
  dUniform:M`\operatorname{Uniform}`,dA:'(',dB:')',dOrigin:M`0,`,dXblue:['x',C],
  dBucket:[M`\{x^{(r)}\}`,C],drX:[M`x^{(r)}`,C],dU1:M`1`,dCount:[M`R`,C]
 })
}
function prep(t){
 const p=win(t,2706.95,2747.07,1.74)
 scope(1-E(t,2705.83,2707.12),()=>compare.compare(t))
 const u=E(t,2707.11,2708.65)
 scope(E(t,2705.86,2706.34)*(t<2709.25?1:0),()=>{
   along(mix(202,273,u),mix(766,753,u),mix(1501,1744,u),mix(766,753,u),1,W,3,1,15)
   along(mix(202,273,u),mix(766,753,u),mix(202,273,u),mix(103,132,u),1,W,3,1,15)
 })
 if(p<.001)return
 const g=E(t,2725.08,2729.88),b=E(t,2738.81,2743.89)
 const m=box(997-447*g,753-99*g-69*b,1448-663*g,604-143*g,4)
 scope(p,()=>{
   if(t<2709.25){
      chart.scale(t,m,{v:2708.65,u:2709.25,step:1,sy:0,baselineOn:false})
      for(let i=0;i<=4;i++){
         const dt=2708.65+i*.053
         along(m.X(-5),m.Y(i),m.X(-5)-11,m.Y(i),E(t,dt,dt+.17),W,2.53)
         mark('v'+i,m.X(-5)-53,m.Y(i),38,t,dt,dt+.353)
      }
   }else chart.scale(t,m,{step:1})
   trace(m,u=>2*Q(u,3),G,ramp(t,2709.72,2715.53),7.65)
   mark('dcQs',m.X(3.58),m.Y(3.95),54,t,2712.47,2716.33)
   trace(m,P,R,ramp(t,2721.15,2724.98),6.68)
   mark('pLab',m.X(3.53),m.Y(3.22),53,t,2721.17,2724.51)
   slant(m.X(3.58),m.Y(3.95)+49,154,t,2716.98,2719.47,G,1-E(t,2719.94,2721.44))
   weight.drawing(t,1446,388,1.12,win(t,2731.12,2740.79,1.73))
 })
}
function condition(t,x,y,s,opt={}){
 const {a=2763.11,b=2769.93,cut=0,only=false}=opt
 const p=layout(x,y,s,[['dc',a,a+.12*(b-a)],['dQ',a+.09*(b-a),a+.41*(b-a),1,.03],
   ['dGe',a+.37*(b-a),a+.59*(b-a),1,.3],['pLab',a+.58*(b-a),b,1,.3]],.12)
 paint(t,p)
 if(cut>0){
    const q=p[2]
    along(q.x-s*.46,y+s*.55,q.x+s*.51,y-s*.55,cut,Y,4.4)
 }
 return p
}
function every(t,x,y,s,a=2769.71,b=2773.21,alpha=1){
 // The original chalk has a single handwritten “everywhere.”. The common
 // hand only lacks lowercase v in this word.
 if(t<=a||alpha<.001)return
 const left=x-265*s
 scope(alpha,()=>{
   hand('e',left+26*s,y,s,t,a,a+(b-a)*.104,Y,5)
   local(left+54*s,y-45*s,s,()=>ink('M 6 33 Q 12 116 45 31 Q 45 45 54 47',Y,5,ramp(t,a+(b-a)*.103,a+(b-a)*.198)))
   hand('erywhere',left+321*s,y,s,t,a+(b-a)*.197,b,Y,5)
 })
}
function ordinate(x,p){
 let a=0,b=1
 for(let j=0;j<32;j++){const u=(a+b)/2;if(bez(p,u)[0]<x)a=u;else b=u}
 return bez(p,a)[1]
}
const marker=444
const greenY=ordinate(marker,[[315,206],[374,72],[426,33],[502,33]])
const redY=ordinate(marker,[[390,212],[424,212],[450,330],[490,366]])
function chalk(t){
 const shrink=E(t,2782.92,2789.72)
 const l=mix(133,86,shrink),top=mix(107,194,shrink),scale=mix(1.24,.796,shrink)
 const X=u=>l+scale*u,Y0=v=>top+scale*v
 local(l,top,scale,()=>{
   ink('M 1 488 Q 461 475 1005 485',W,3.92,ramp(t,2745.12,2747.54))
   ink('M 6 443 C 165 415 225 412 315 206 C 374 72 426 33 502 33 C 573 33 616 90 671 205 C 762 390 802 412 993 436',G,5.6,ramp(t,2747.56,2750.71))
   ink('M 165 458 C 218 452 303 432 338 290 C 352 224 371 212 390 212 C 424 212 450 330 490 366 C 536 413 548 337 580 347 C 637 371 638 429 790 451',R,5.66,ramp(t,2754.71,2757.38))
 })
 mark('pLab',X(574),Y0(246),mix(61,49,shrink),t,2757.37,2759.43)
 const s=mix(73,60,shrink)
 const y=mix(216,96,shrink)
 // First advance the chalk above the plot. Slide it only when clear.
 const v=E(t,2785.29,2789.94)
 const x=mix(1341,433,v)
 const eq=layout(x,y,s,[['dcQ',2750.63,2753.19],['dGe',2764.23,2765.93],['pLab',2766.58,2769.27]],.36)
 paint(t,eq)
 every(t,mix(1567,719,v),mix(335,169,shrink),mix(.786,.56,shrink))
 const x0=X(marker),y0=Y0(481),yg=Y0(greenY),yr=Y0(redY)
 const count=E(t,2822.51,2823.84)
 along(x0,y0,x0,Y0(554),count,W,3.3)
 mark('xLab',x0,Y0(619),55,t,2823.67,2825.21)
 along(x0,y0,x0,yg,E(t,2823.32,2824.21),W,4.38)
 disk(x0,y0,8.1*E(t,2825.69,2826.74),W)
 disk(x0,yg,8.1*E(t,2826.62,2827.97),W)
 const high=Y0(155),low=Y0(389)
 const choice=win(t,2834.61,2868.56,.87)
 scope(1-choice,()=>{
   const p=E(t,2830.52,2832.62)
   along(x0+72,high,x0+14,high,p,V,4.43,1,15)
   mark('du',x0+103,high,52,t,2831.82,2833.62)
 })
 scope(choice,()=>{
   along(x0-53,low,x0-14,low,E(t,2834.87,2835.89),V,4.58,1,16)
   mark('du',x0-78,low,51,t,2835.11,2836.45)
   const k=E(t,2841.98,2844.83)
   disk(x0,yr,8.4*k,R)
   along(x0,low,x0,yr+4,k,C,4.18)
   chart.asterisk(x0,low,13,C,E(t,2849.96,2851.37),3.9)
   chart.asterisk(x0,y0,13,C,E(t,2853.07,2854.03),3.8)
 })
 const reject=win(t,2870.53,2878.29,1.01)
 scope(reject,()=>{
   const r=12
   ink('M '+(x0-r)+' '+(high-r)+' h 24 v 24 h -24 Z',Y,3.5,E(t,2870.81,2871.98),1-E(t,2874.52,2876.46))
   along(x0+14,high-12,x0-14,high+14,E(t,2874.58,2875.64),Y,4.47,1-E(t,2876.07,2877.37))
 })
}
function uniform(t,x,y,s,opt={}){
 const {a=2806.78,b=2816.46}=opt
 const f=p=>mix(a,b,p)
 const q=row(t,x,y,s,[['du',a,f(.143)],['dSim',f(.141),f(.263),1,.244],
   ['dUniform',f(.267),f(.525),1,.26],['dA',f(.507),f(.582),1,.062],
   ['dOrigin',f(.567),f(.692),1,.037],['dc',f(.69),f(.773)],['dQ',f(.755),f(.975),1,.023],
   ['dB',f(.922),b,1,.038]],.12,0)
 return q
}
function bucket(t){
 const u=E(t,2854.48,2856.52)
 ink('M 1443 606 C 1512 609 1534 552 1519 514 C 1507 483 1513 447 1554 441',C,4.35,u)
 ink('M 1532 432 L 1559 440 L 1538 455',C,4.35,E(t,2856.19,2856.78))
 letters('Put in',1580,392,46,W,t,2856.83,2858.34)
 const x=1733,y=531
 local(x,y,1,()=>{
   ink('M -98 -54 Q 6 -84 99 -42 Q 51 -25 -95 -44 L -98 -54',W,4.27,ramp(t,2858.37,2859.81))
   ink('M -93 -41 L -88 95 Q -24 95 79 119 L 99 -42',W,4.42,ramp(t,2859.58,2861.19))
   ink('M -76 -77 C -45 -123 65 -176 92 -60',W,4.29,ramp(t,2861.18,2862.34))
 })
 mark('dBucket',x,y+28,53,t,2862.55,2865.91)
 slant(x,612,117,t,2877.51,2879.42,C,1-E(t,2881.16,2882.72))
}
function steps(t){
 const x=1092,s=55
 mark('v1',984,139,55,t,2799.53,2800.37)
 row(t,x,139,59,[['xLab',2800.18,2801.42],['dSim',2801.35,2802.23],['wQ',2802.15,2803.69]],.31,0)
 mark('v2',984,291,55,t,2804.94,2806.31)
 const q=uniform(t,x,291,s)
 slant(q[0].x,347,42,t,2829.94,2831.18,V,1-E(t,2833.18,2834.84))
 mark('v3',984,440,55,t,2837.13,2838.52)
 letters('if',1106,440,54,W,t,2838.61,2839.41)
 const p=row(t,1164,440,54,[['du',2839.43,2840.16],['dLt',2840.18,2840.78],['pLab',2840.71,2844.94]],.21,0)
 letters('then',1133,605,52,W,t,2846.26,2848.41)
 letters('ACCEPT',1290,605,46,C,t,2849.67,2853.08)
 mark('dXblue',1413,605,53,t,2853.12,2854.07)
 bucket(t)
 letters('else',1133,739,52,W,t,2870.58,2872.18)
 letters('REJECT',1290,739,46,Y,t,2872.01,2874.78)
 slant(1290,788,179,t,2874.61,2875.69,Y,1-E(t,2876.81,2877.94))
 scope(win(t,2882.14,2890.86,.83),()=>{
    row(t,484,798,66,[['drX',2883.61,2885.39],['dSim',2885.42,2886.63],['dP',2886.37,2887.96]],.33)
 })
}
function draw(t){
 if(t<2747.07)prep(t)
 if(t>=2745.12){chalk(t);steps(t)}
}
module.exports={init,prep,chalk,steps,draw,condition,every,uniform}
