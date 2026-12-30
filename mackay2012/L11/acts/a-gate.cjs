const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
// pp. 9–11, professor's Gaussian channel and posterior. 1 and 2 are
// the two values of x. Both conditional densities have the same width.
async function init(){
 const d={
  gaX:['x',C],gaY:['y',T],gaR:[math`\in\mathbb R`,W],gaI1:['1',O],gaI2:['2',G],
  gaP1:[math`\pi_1`,O],gaP2:[math`\pi_2`,G],gaM1:['m_1',O],gaM2:['m_2',G],
  gaPos:[math`P(x=1\mid y)`,C],gaL:[math`P(y\mid x=1)`,O],gaK:[math`P(y\mid x=k)`,W],
  gaPk:[math`\pi_k`,Y],gaSum:math`\sum_{k=1}^{2}`,gaE:'=',gaPlus:'+',gaOne:'1',gaD:math`1+e`,gaA:[math`-a(y)`,V],
  gaCond:[math`P(y\mid x)`,T],gaNorm:[math`\dfrac1{\sqrt{2\pi\sigma^2}}`,Y],gaEx:'e',gaPw:math`-\dfrac{(y-m_x)^2}{2\sigma^2}`,
  gaN:'-',gaM:'?',gaS:math`\sigma`,gaLin:[math`a(y)`,V],gaB1:[math`P(y\mid x=1)`,O],gaB2:[math`P(y\mid x=2)`,G],
  gaNum2:[math`(y-m_2)^2`,G],gaNum1:[math`(y-m_1)^2`,O],gaDen:math`2\sigma^2`,gaLog:math`\log`,
  gaSq1:[math`A^2`,G],gaSq2:[math`B^2`,O],gaDif:[math`(A-B)`,Y],gaAdd:[math`(A+B)`,C],
  gaFrac:[math`\dfrac1{\sigma^2}`,W],gaMid:[math`y-\dfrac{m_1+m_2}{2}`,C],
  gaLp:math`\biggl(`,gaRp:math`\biggr)`,gaSl:[math`(m_1-m_2)`,Y],gaDiv:math`\dfrac{\pi_1}{\pi_2}`,
 }
 await load(d)
}
function lineGraph(t,x,y,u,v,start,end,fn,col,w=5,opacity=1){
 const p=E(t,start,end)
 if(p<.001||opacity<.001)return
 c.beginPath()
 for(let k=0;k<=240;k++){
  const a=-1+2*p*k/240
  c[k?'lineTo':'moveTo'](x+u*a,y-v*fn(a))
 }
 stroke(col,w,opacity)
}
function given(t,x,y,w,h,mx=.264,sd=.252,beg=177.65,q=0){
 const v=E(t,beg-3.29,beg-.71)
 rule(t,x-w-13,y,x+w+28,y,beg-3.29,beg-.71,W,3.25,1,14)
 at('gaY',x+w+65,y,53,t,beg-2.1,beg-.55)
 for(let j=0;j<2;j++){
  const a=beg+j*1.11,mu=(j?1:-1)*mx,col=j?G:O
  lineGraph(t,x,y,w,h,a,a+2.28,z=>Math.exp(-.5*((z-mu)/sd)**2),col,4.98)
  const X=x+w*mu
  rule(t,X,y-10,X,y+10,a+1,a+1.55,col,4)
  at(j?'gaM2':'gaM1',X,y+52,49,t,a+1.4,a+2.63)
  if(q>0)rule(t,X,y,X,y-h,a+2,a+2.96,col,2.74,q)
 }
}
function intro(t){
 const u=E(t,171.67,174.21)
 scope(1-u,()=>{
   letters('Clustering',960+480*E(t,166.03,170.78),326,79,G,t,156.68,159.11)
   letters('Noisy channel',960+480*E(t,166.03,170.78),526,85,Y,t,160.7,165.64)
 })
 const shift=E(t,208.06,212.16)
 const cx=mix(1247,503,shift),y=mix(420,322,shift)
 const w=mix(420,348,shift),h=mix(238,201,shift)
 scope(1-E(t,206.19,209.11),()=>{
  at('gaX',430,141,76,t,168.77,171.47)
  scope(1-E(t,182.47,184.08),()=>at('gaR',1812,420,53,t,175.43,177.52))
  for(let i=0;i<2;i++){
   const ry=233+i*188,a=i?172.58:171.93,col=i?G:O
   at(i?'gaI2':'gaI1',430,ry,81,t,a,a+.93)
   at(i?'gaP2':'gaP1',217,ry,76,t,i?201.54:199.57,i?203.56:201.43)
   const v=E(t,177.89+i*1.56,180.78+i*2.02)
   ink('M 504 '+ry+' C 555 '+ry+' 504 '+(ry-46)+' 573 '+(ry-46),col,4.2,v)
   at(i?'gaB2':'gaB1',694,ry-47,42,t,181.28+1.1*i,184.23+1.13*i,1-E(t,206.16,208.19))
   under(t,layout(430,ry,81,[i?'gaI2':'gaI1'])[0],181.75+i*1.34,182.32+i*1.36,col,.65,1-E(t,188.39,190.67))
  }
 })
 given(t,cx,y,w,h,.276,.244,177.64,win(t,180.95,187.35,1))
 const lift=E(t,212.78,216.17)
 // p.9 gives the density explicitly during the question.
 const yy=mix(699,237,lift)
 const dx=mix(956,1381,E(t,211.89,215.33))
 const size=76-9*lift
 const top=layout(dx-93,yy,size,[['gaCond',186.62,190.63],['gaE',190.14,191.84],['gaNorm',191.58,195.52],['gaEx',195.07,196.23]],.19)
 paint(t,top)
 at('gaPw',top[3].r+size*1.66,yy-size*1.06,size*.57,t,195.52,199.64)
}
function sigmoid(t,x,y,s,a,optional=false){
 const k=optional?1.43:1.07
 const w=s*(optional?2.54:1.84)
 at('gaOne',x,y-.86*s,s,t,a,a+.63)
 rule(t,x-w,y,x+w,y,a+.26,a+1.12,W,4.1)
 at('gaD',x-.60*s*k,y+1.04*s,.91*s,t,a+.93,a+2.46)
 if(optional){
  at('gaN',x+.61*s,y+.52*s,.54*s,t,a+2.21,a+2.84)
  hand('something',x+1.75*s,y+.56*s,.35,t,a+2.49,a+4.07,V,6.3)
 }else at('gaA',x+1.17*s,y+.49*s,s*.59,t,a+2.17,a+4.38)
}
function bayes(t){
 const expand=E(t,248.81,254.53),shift=E(t,279.89,285.05)
 const x=mix(660,508,expand)-183*shift
 const y=640-22*shift
 const z=mix(94,81,expand)-15*shift
 const a=row(t,x,y,z,[['gaPos',215.63,221.41],['gaE',223.39,224.83]],.25)
 if(t<250.79)scope(1-E(t,245.95,250.79),()=>sigmoid(t,1293,640,87,224.49,true))
 if(t<=249.21)return
 const X=mix(1218,881,shift)
 const size=81-17*shift
 const top=layout(X,y-1.04*size,size,[['gaL',253.14,260.78],['gaP1',260.9,263.78]],.21)
 paint(t,top)
 rule(t,X-4.03*size,y,X+4.03*size,y,264.07,265.78,W,4)
 const sum=layout(X,y+1.39*size,size,[['gaSum',266.01,271.51],['gaK',273.74,278.67],['gaPk',279.03,280.76]],.21)
 paint(t,sum)
 at('gaE',1258,y,70,t,281.74,282.94)
 sigmoid(t,1516,y,89,284.59)
}
function ratio(t,x,y,size,a){
 at('gaPlus',x-2.67*size,y,size,t,a,a+.43)
 at('gaLog',x-1.31*size,y,size*.88,t,a+.32,a+1.18)
 at('gaP1',x,y-.62*size,size*.73,t,a+.82,a+1.74)
 rule(t,x-.57*size,y,x+.57*size,y,a+1.6,a+2.26,W,3.5)
 at('gaP2',x,y+.73*size,size*.73,t,a+2.11,a+3.44)
}
function squares(t){
 const q=E(t,337.36,342.21),v=E(t,347.72,352.74)
 const y=mix(323,250,q),s=85-1*q
 const head=layout(341,y,s,[['gaLin',295.06,297.16],['gaE',297.44,298.42]],.24)
 const keep=E(t,368.27,369.48)
 paint(t,[{...head[0],y:mix(y,599,keep)}])
 scope(1-keep,()=>{
 paint(t,[head[1]])
 for(let j=0;j<2;j++){
  const x=763+438*j,a=j?307.10:300.23
  at(j?'gaNum1':'gaNum2',x,y-.82*s,s*.89,t,a,a+3.21)
  rule(t,x-169,y,x+169,y,a+2.89,a+3.87,W,3.68)
  at('gaDen',x,y+.78*s,s*.86,t,a+3.97,a+5.98)
 }
 at('gaN',981,y,s,t,306.18,307.26)
 ratio(t,1675,y,s,313.74)
 wrap(t,1578,y,345,242,320.53,322.74,Y,1-E(t,326.57,328.96),3.55)
 scope(win(t,326.94,334.76,1.46),()=>{
   for(let j=0;j<2;j++){
     const x=951,yy=538+198*j
     dot('gaNorm',x,yy,55,t,327.62+j*.53,330.27+j*.46)
     rule(t,x-104,yy+69,x+103,yy-59,331.29+j*.29,331.96+j*.26,R,4.2)
   }
   rule(t,794,636,1108,636,328.43,329.95,W,3.9,1,0)
 })
 under(t,layout(752,y-.82*s,s*.89,['gaNum2'])[0],333.65,334.47,G,-.85,1-E(t,338.49,339.94))
 under(t,layout(1205,y-.82*s,s*.89,['gaNum1'])[0],334.36,335.37,O,-.85,1-E(t,338.52,339.94))
 scope(1-E(t,347.96,350.55),()=>{
  const parts=layout(960,616,82,[['gaSq1',344.18,345],['gaN',345,345.47],['gaSq2',345.28,345.86],['gaE',345.68,346.22],['gaDif',345.96,346.67],['gaAdd',346.39,347.56]],.21)
  paint(t,parts)
 })
 })
 const end=layout(head[1].x-25,599,67,[['gaE',349.04,349.83],['gaFrac',349.77,352.43,.37],['gaLp',352.25,353.5],['gaMid',353.13,359.61,.1],['gaRp',359.47,360.58,.09],['gaSl',360.4,364.17,.1]],.1,0)
 end[0].x=head[1].x
 paint(t,end)
 ratio(t,1741,599,72,363.54)
}
function draw(t){
 if(t<297.43){
   scope(1-E(t,294.97,297.43),()=>{
     scope(1-E(t,291.78,294.96),()=>intro(t))
     bayes(t)
   })
 }
 if(t>=294.61&&t<373.29)scope(1-E(t,370.89,373.29),()=>squares(t))
}
module.exports={init,draw,lineGraph,given,sigmoid}
