// Lecture boards, pp.4–8. Shared geometry for the hand-built decoder,
// the one-pass version and the repeated tug of a winning memory.
// The camera opens new room on the right as fresh hardware is added.
const {c,Y,W,C,T,G,B,V,R,K,scope,load,letters,mark,row,at,hand,slant,ink,win,E,mix,clamp,ramp,rgb,box,
       line,along,fly,stroke,disk,local,curve,ring,M,beam}=require('./ink.cjs')
const {data,mem,col,pixels,diff,silver}=require('./pixels.cjs')
const {clause}=require('./script.cjs')
const N='#FFA86C',string='#D6E0ED',xs=['D','J','C']
const regY=i=>220+i*168,subY=i=>251+i*168
async function init(){
 await load({
  maD:['D',C],maJ:['J',Y],maC:['C',G],maX:['X',V],
  addr0:'1',addr1:'2',addr2:'3',addr3:'4',
  segX:'-',am:[M`\arg\min`,W],mAny:['M',V],maT:[M`\ldots`,W],allN:[M`1,\ldots,M`,W],
  star:[M`\ast`,Y]
 })
}
// Perimeter stroke with a separate return on the bottom edge, corresponding
// to the two chalk contacts. A line of memory centres never moves relative
// to its row address.
function frame(t,x,y,w,h,beg,end,color=W,d=3.75,alpha=1){
 if(t<=beg||alpha<.001)return
 const a=.721,u=ramp(t,beg,end)
 const l=x-w/2,r=x+w/2,b=y+h/2,o=y-h/2
 ink('M '+l+' '+b+' V '+o+' H '+r+' V '+b,color,d,clamp(u/a),alpha)
 along(l,b,r,b,clamp((u-a)/(1-a)),color,d,alpha)
}
function camera(t){
 const steps=[
   [0,1,602.8,-157.4,1.52],
   [273.94,277.56,194,-107.22,1.501],
   [330.1,334.1,123,-95,1.409],
   [359.47,363.71,46,-41,1.211],
   [378.78,381.59,5,-13.1,1.113],
   [398.29,400.76,8,2,1.015],
   [453.32,457.72,0,0,1]
 ]
 let x=602.8,y=-157.4,k=1.52
 for(const [a,b,p,q,s] of steps){
   const u=E(t,a,b)
   x=mix(x,p,u);y=mix(y,q,u);k=mix(k,s,u)
 }
 return [x,y,k]
}
const blink=(t,a,b,d=.426)=>win(t,a,b,d)
function xmark(t,x,y,r,a,b,alpha=1){
 const m=mix(a,b,.52)
 along(x-r,y-r,x+r,y+r,ramp(t,a,m),R,5.78,alpha)
 along(x+r,y-r,x-r,y+r,ramp(t,m,b),R,5.78,alpha)
}
function memories(t){
 const damage=1-E(t,544.29,549.91)
 const count=E(t,257.68,261.78)
 for(let i=0;i<3;i++){
   const y=regY(i),idx=[258.56,259.82,260.72][i]
   const a=[262.17,266.12,267.78][i],b=[264.15,267.56,269.28][i]
   const l=[265.07,271.77,273.01][i],r=[265.97,272.47,273.87][i]
   const j=E(t,l-.8,l+.16)
   const m=blink(t,[270.33,271.74,272.85][i],[271.72,272.87,274.34][i],.34)
   const walk=blink(t,436.35+.75*i,437.37+.75*i,.3)
   const h=Math.max(m,walk,blink(t,623.27+i*.57,626.68+i*.57),blink(t,661.38+i*.67,665.07+i*.67),blink(t,506.82+i*.57,508.5+i*.57),blink(t,526.65+i*.67,530.08+i*.67))
   frame(t,235,y,218,104,a,b,rgb(string,col[i],h),3.74+3.1*h)
   mark('addr'+i,83,y,61+8*Math.max(m,walk),t,idx,idx+[.42,.61,.83][i])
   pixels(mem[i],235-60*j,y,mix(40/1.52,13.6,count),col[i])
   mark('ma'+xs[i],275,y,68,t,l,r)
 }
 frame(t,827,175,191,85,277.4,279.97,V,4.13)
 const showJ=win(t,415.91,420.18,.61)+win(t,449.98,453.13,.62)+win(t,551.52,555.11,.77)
 const showC=win(t,427.14,430.3,.59)+win(t,524.4,528.55,.59)
 const signs=win(t,638.87,645.46,.95)
 const x=827+44*Math.max(showJ,showC,signs)
 mark('maX',x,175,63,t,280.55,281.49)
 pixels(data.J,783,175,11.76,Y,{alpha:showJ,p:showJ})
 pixels(data.C,783,175,11.76,G,{alpha:showC,p:showC})
 xmark(t,762,175,11,524.73,525.45,1-E(t,527.84,528.51))
 const noise=new Set([13,17,19])
 pixels(data.d,783,175,11.76,C,{alpha:signs,focus:(i,h)=>noise.has(i)?R:h})
 // Four direct strikes on the board, in exactly this order.
 xmark(t,275,220,32,510.13,510.68,damage)
 xmark(t,318,220,14,510.9,511.32,damage)
 xmark(t,321,416,14,511.44,511.94,damage)
 xmark(t,151,559,18,512.04,512.65,damage)
 scope(win(t,454.59,611.73,1.3),()=>{
  hand('memory',235,102,.624,t,456.35,458.39,C,5.7)
 })
}
function wire(t,i,a,b,colA,colB,w=3.45){
 const y=regY(i)-45,Y=y+76
 const u=ramp(t,a,b)
 along(344,y+34,501,y,u,colA,w)
 const p=E(t,b+.13,b+.74)
 ring(526,y,22,string,3.25,p,p)
 along(517,y,535,y,ramp(t,b+.43,b+.92),string,3.03)
 along(526,y+22,526,Y-39,ramp(t,b+.83,b+1.34),string,w)
 const end=[303.82,313.5,322.9][i]
 const start=[302.78,311.91,321.66][i]
 const path=i===0?'M548 175 H731.5':i===1?'M548 343 H682 V206 H731.5':'M548 511 H707 V217 H731.5'
 ink(path,colB,w,ramp(t,start,end))
}
function subtractions(t){
 const op=win(t,537.47,543.78,.94)
 for(let i=0;i<3;i++){
  const y=subY(i)
  const stamp=[
    [289.47,291.63,292.20,293.07,293.57,294.12,294.21,295.14,299.81,300.93],
    [314.21,316.4,316.49,317.05,317.13,317.52,317.56,318.04,309.56,310.41],
    [323.97,326.1,326.19,326.57,326.67,327.04,327.1,327.49,319.1,320.38]
  ][i]
  const [beg,end,d1,d2,e1,e2,f1,f2,s1,s2]=stamp
  const focus=Math.max(blink(t,306+i*5,309+i*5),blink(t,462.83+i*.69,465.07+i*.69),blink(t,440.16+i*.48,441.32+i*.48),i===0?win(t,636.21,646.23,.77):i===2?win(t,518.21,523.87,.93):0)
  wire(t,i,s1,s2,rgb(col[i],R,op),rgb(V,R,op),3.5+focus*2)
  frame(t,526,y,220,78,beg,end,rgb(rgb(string,col[i],focus),R,op),3.3+3*op)
  row(t,526,y,51.5,[['ma'+xs[i],d1,d2],['segX',e1,e2],['maX',f1,f2]],.215)
  if(op>.01){
   const j=blink(t,539.1+i*.6,540.94+i*.6,.64)
   xmark(t,526,y,17,539+i*.6,539.52+i*.6,j)
  }
 }
}
function norms(t){
 for(let i=0;i<3;i++){
   const y=subY(i)
   const on=[333,335.09,336.51][i],off=[334.86,336.23,337.47][i]
   const z=Math.max(blink(t,343.77+i*1.13,345.57+i*1.13),blink(t,442.09+i*.51,443.15+i*.51),
            blink(t,628.13+i*.25,636.01+i*.25,.9))
   const g=i===0?win(t,636.98,646.84,1.01):0
   const hue=rgb(rgb(N,Y,z),C,g)
   // Output crosses two vertical leads. A small black break keeps
   // the channels electrically separate as on the original board.
   let e=E(t,on,off)
   along(638,y,932,y,e,K,14,1,16)
   along(638,y,932,y,e,hue,3.95+2*z,1,17)
   const a=[337.87,339.51,340.63][i],k=[.36,.23,.28][i]
   for(let j=0;j<4;j++){
     const x=1000+[-35,-27,27,35][j]
     const f=a+k*j
     along(x,y-25,x,y+25,E(t,f,f+k*.92),hue,3.8+z*1.7)
   }
   const p=E(t,354.51+1.35*i,355.89+1.35*i)
   ring(1000,y,66,hue,3.64+2.9*Math.max(z,g),p,p)
 }
}
function comparison(t){
 const fade=1-E(t,607.62,610.62)
 // The two text strokes are the lecturer's actual annotation, p.6.
 letters('Compare',1323,148,49,W,t,362.53,365.8,fade)
 letters('& find',1323,204,47,W,t,365.86,368.41,fade)
 scope(fade,()=>hand('the minimum',1308,260,.545,t,368.59,372.24,Y,5.92))
 for(let i=0;i<3;i++){
  const y=subY(i),pt=i-1,g=pt*12
  const a=[374,375.53,376.06][i],b=[375.43,376.01,377.14][i]
  const u=E(t,a,b)
  const curr=[[1066,y],[1155,y],[1138,419+g],[1219,419+g]]
  const z=blink(t,445.22+.14*i,448.37,1.16)
  curve(curr,string,3.62+1.41*z,1,u)
  const yLamp=419+215*pt
  const out=[[1404,419+g],[1493,419+g],[1478,yLamp],[1566,yLamp]]
  const start=[380.31,381.97,382.78][i],stop=[381.87,382.69,384.06][i]
  curve(out,string,3.75,1,E(t,start,stop))
  const p=E(t,384.24+.49*i,384.69+.49*i)
  ring(1599,yLamp,30,col[i],4.2,p,p)
 }
 const u=E(t,377.16,378.16)
 ring(1311,419,90,V,4.15,u,u)
 mark('am',1311,419,46,t,378.19,379.47)
}
function signal(t){
 const path=[[1404,419],[1493,419],[1478,419],[1566,419]]
 const k=win(t,394.1,403.92,.81),g=win(t,448.54,451.88,.68)
 const light=Math.max(k,g,win(t,547.23,554.06,.79))
 const star=1-E(t,517.05,519.7)
 curve(path,Y,5.76,Math.max(k,g),E(t,393.75,394.94))
 disk(1599,419,22,Y,light)
 disk(1599,634,22,G,Math.max(win(t,423.21,429.6,.77),win(t,522.65,527.51,.62)))
 mark('star',1664,419,52,t,395.01,396.72,star)
 // The continuous lead is control; the short dashes show the separate copy
 // path. The small gaps in the actual soundtrack are part of the chalk work.
 const signal='M 1694 419 H 1740 Q 1763 419 1763 393 V 114 Q 1763 87 1734 87 H 854 V 128'
 const e=E(t,399.63,405.27)
 ink(signal,Y,3.8+3.4*Math.max(g,win(t,548.59,553.37,.79)),e)
 along(854,109,854,129,E(t,405.27,406.35),Y,4,1,16)
 const p=E(t,412.14,416.49)
 const j='M 345 393 H 376 V 100 Q 376 77 403 77 H 797 V 127'
 if(p>.001)scope(1,()=>{
   c.setLineDash([15,15])
   ink(j,Y,4+2.2*g,p)
 })
 along(797,107,797,129,E(t,416.64,417.96),Y,4.17,1,15)
 const h=E(t,420.96,426.92)
 ink('M 1636 634 H 1784 Q 1820 634 1820 602 V 76 Q 1820 43 1790 43 H 879 V 129',G,3.7+3.6*win(t,523.21,527.51,.62),h)
 along(879,111,879,129,E(t,426.92,427.64),G,4.1,1,15)
}
function fourth(t){
 mark('addr3',83,737,61,t,480.27,481.32)
 frame(t,235,737,218,99,481.48,483.51,string,3.58)
 frame(t,526,805,219,75,485.12,487.14,string,3.68)
 along(642,805,930,805,E(t,490.28,491.33),N,4.02,1,20)
 const e=E(t,491.34,492.18)
 ring(1000,805,54,N,3.5,e,e)
 curve([[1054,805],[1156,805],[1167,500],[1242,478]],V,3.6,1,E(t,492.2,494.42))
}
function labels(t){
 const alpha=1-E(t,539.06,541.29)
 if(alpha<.001)return
 letters('distance',526,676,47,N,t,459.38,461.91,alpha)
 letters('vector',526,727,44,N,t,462.06,464.31,alpha)
 letters('distances',1000,698,48,N,t,470.79,473.31,alpha)
}
function closing(t){
 // The same two tokens, first as a single replacement and then as a
 // progressive pull. This is a direction diagram; there is no scale or time step.
 const enter=E(t,566.29,568.67),exit=1-E(t,601.37,605.21)
 scope(enter*exit,()=>{
  const one=win(t,571.78,576.27,1.54)
  const step=.26*E(t,581.23,583.87)+.22*E(t,585.67,588.04)+.16*E(t,589.02,590.74)
            +.36*E(t,591.91,597.49)
  const x=411+836*Math.max(one,step)
  mark('maX',x,770,69,t,567.11,567.92)
  mark('maJ',1428,770,70,t,568.42,569.77)
  const a=E(t,570.1,571.66)
  along(x+66,770,1361,770,a,Y,4.57,1,20)
  disk(1599,419,20,Y,win(t,570.21,573.96,.51)+win(t,579.42,597.2,.94))
 })
 const end=1-E(t,651.04,654.82)
 letters('brute-force decoder',960,780,63,W,t,620.15,622.73,end)
 letters('codewords',230,113,49,C,t,623.07,625.83,1-E(t,666.84,670.68))
 slant(230,150,205,t,664.25,665.83,C,1-E(t,666.5,668.83),4.7)
 letters('log likelihood',1222,159,49,V,t,632.29,634.62,1-E(t,636.15,638.83))
 letters('binary symmetric channel',960,852,47,C,t,644.02,646.76,1-E(t,650.71,653.72))
 letters('error-correcting code',1282,160,46,G,t,653.03,655.33,1-E(t,666.81,670.76))
 letters('content-addressable memory',960,780,59,C,t,658.11,661.34)
}
function draw(t){
 local(...camera(t),()=>{
  memories(t)
  if(t>=288.7)subtractions(t)
  if(t>435.97&&t<450)scope(1-E(t,447.95,450),()=>mark('allN',235,735,54,t,436.06,439.17))
  if(t>=332.7)norms(t)
  if(t>=361.8)comparison(t)
  if(t>=393.2)signal(t)
  if(t>=459.31)labels(t)
  if(t>=479.71)scope(1-E(t,542.94,548.64),()=>fourth(t))
  if(t>=566)closing(t)
 })
}
module.exports={init,draw,frame,camera,memories,regY,subY,comparison,subtractions,norms,signal}
