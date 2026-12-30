// Original board, 517–943 s. Alphabet sizes and typical-set cardinalities
// use distinct brackets. The ordering of the fans is schematic, as drawn by MacKay.
const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win}=S
const {wheel}=require('./a-type.cjs')
async function init(){
 const a={twoN:[math`2^N`,C],twoNy:[math`2^N`,B],eN:'N',fN:[math`fN`,Y],pm:math`\pm`,rootN:[math`\sqrt N`,T],szY:[math`2^{NH(Y)}`,G],szX:[math`2^{NH(Y\mid X)}`,Y],szXY:[math`2^{NI(X;Y)}`,C],szC:[math`2^{NC}`,V],szA:[math`\lvert\mathcal A_Y\rvert^N`,B],ncb:[math`NC`,V],hash:[math`\#`,V],nine:['9',C],eqq:'=',eeLe:math`\leq`,epx:[math`P_X`,V],eix:[math`I(X;Y)`,C],epi:[math`P_X^*`,V]}
 for(let j=0;j<2;j++){
  const col=j?G:C
  for(const k of ['00','01','10','11'])a['word'+j+k]=[(k==='11'?'11':'00')+'\\cdots'+k,col]
 }
 await load(a)
}
function measure(t,x,a,b,beg,end,col,w=3.4){
 const p=smooth(t,beg,end),q=mix(a,b,p)
 if(p<.001)return
 line(x,a,x,q,col,w)
 const d=14*Math.min(1,9*p)
 for(const [v,k] of [[a,1],[q,-1]])for(const z of [-1,1])line(x,v,x+z*d*.52,v+k*d,col,w)
}
function across(t,x,y,a){
 rule(t,x-127,y,x+127,y,a,a+.79,W,3,1,11)
 rule(t,x-89,y,x-129,y,a+.81,a+1.06,W,3,1,11)
 dot('eN',x,y-34,50,t,a+1,a+1.75)
}
function begin(t){
 const q=E(t,526.2,537.04)
 const u=E(t,551,561.9)
 const r=E(t,595.4,601.8)
 const title=1-E(t,582,590.64)
 const x=mix(963,557,q),y=mix(407+152*(1-E(t,520.3,524.77)),121,q)
 scope(title,()=>{
  letters('Extended channel',x,y,90-30*q,G,t,517.55,524.06)
  letters('BSC',1150,121,63,W,t,528.21,530.18)
  dot('eN',1370,121,61,t,531.36,532.88)
  letters('uses',1483,121,63,W,t,532.88,534.29)
 })
 const v=E(t,633.54,642.67)
 const x1=551-175*r, x2=1320-368*r
 const y1=287-108*r
 const y2=769+7*r
 const input=[y1,y1+90,y1+180,y2]
 const records=['00','01','10','11']
 for(const j of [0,1]){
  const k=j?x2:x1
  across(t,k,y1-58,j?569.51:539.39)
  const time=j?[563.1,566.32,567.87,572.8]:[538.26,545.14,547.51,550.81]
  for(let i=0;i<4;i++)dot('word'+j+records[i],k,input[i],62,t,time[i],time[i]+[3.6,1.38,1.48,2.33][i])
  for(let i=0;i<5;i++){
    const a=(j?570.91:549.36)+.28*i
    disk(k,mix(input[2]+48,y2-41,(i+.5)/5),3.8*E(t,a,a+.24),j?G:C)
  }
 }
 measure(t,x1-197,y1-20,y2+25,553.02,555.67,C)
 dot('twoN',x1-265,(y1+y2)/2,62,t,555.28,557.19)
 // Possible outputs are much wider than the typical family.
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  const b=581.95+.41*i+.17*j
  rule(t,x1+154,input[i],x2-155,input[j],b,b+1.23,B,2.8,(1-E(t,585.94,591.04))*.78,13)
 }
 const xx=x1+148,xx2=x2-147
 fan(t,xx,xx2,y1,y1-24,y1+219,Y,589.78,595.76,1,6)
 fan(t,xx,xx2,y1+90,y1+20,y1+256,V,618.2,626.83,1,4)
 fan(t,xx,xx2,y1+180,y1+91,y1+336,T,626.74,628.95,1,3)
 fan(t,xx,xx2,y2-179,y2-370,y2-138,B,628.53,630.49,1,3)
 fan(t,xx,xx2,y2,y2-205,y2+9,O,632.25,634.12,1,3)
 dot('fN',1378,337,91,t,603.94,605.88)
 letters('flips',1595,337,82,W,t,606.38,608.65)
 row(t,1485,507,84,[['pm',608.94,609.88],['rootN',610.55,613.48]],.19)
 measure(t,1150,y1-22,y1+219,613.62,615.65,Y)
}
function fan(t,x,X,origin,lo,hi,col,a,b,u=1,n=4){
 if(t<=a||u<=.001)return
 // Outer strokes first, then the inner hatching, keeping the chalk endpoint attached.
 for(let j=0;j<n;j++){
  const frac=j===0?0:j===1?1:(j-1)/(n-1)
  const h=(b-a)/(n+.48),beg=a+j*h
  rule(t,x,origin,X,mix(lo,hi,frac),beg,beg+1.46*h,col,j<2?4:2.35,u*(j<2?1:.71))
 }
 const v=E(t,b-.75,b+.44)
 if(v>.001)line(X+2,lo,X+2,hi,col,6.7,v*u)
}
const palette=[C,P,V,G,B,Y,O]
function family(t){
 const blend=E(t,694.76,699.54)*(1-E(t,714.61,721.52))
 const shift=E(t,718.4,729.4)
 const q=E(t,646,662.18)
 const x=420-86*blend-214*shift, X=1200-336*blend-464*shift-93*E(t,668.3,675.2)*(1-E(t,696,700))
 const select=E(t,722.61,730.24)

 const y0=147,y1=782
 const step=(y1-y0)/5
 const cols=[C,B,Y,P,G,T,V,B,O]
 const on=E(t,638.72,645.89)
 const s=E(t,679.65,687.71)*(1-E(t,695.1,698.2))
 for(let j=0;j<9;j++){
  const d=x-33,frac=j/8
  const f=j%2===0,center=mix(y0+step/2,y1-step/2,frac)
  const base=f?1:1-select
  const u=base*(j===2||j===3?1:1-.58*s)
  const off=E(t,718.5,725.5)
  const lo=mix(Math.max(y0,center-90),y0+.5*j*step+7,select)
  const hi=mix(Math.min(y1,center+90),y0+(.5*j+1)*step-9,select)
  const a=j===8?645.19:638.4+j*.72
  fan(t,x,X,center,lo,hi,cols[j],a,a+1.78,u,f?4:2)
  disk(d,center,Math.min(1,E(t,a-.42,a+.25))*(10+3*select),cols[j],u)
 }
 dot('epx',x-28,92,64,t,657.45,660.16,1-E(t,780.64,784.5))
 dot('epi',x-28,92,64,t,780.91,784.49,1-E(t,833.08,838.56))
 const hi=E(t,747.62,753.48),lo=E(t,751.28,757.8)
 const ax=X+102,bb=X+36
 measure(t,ax,y0,y1,649.85,653.63,G,4)
 const yb=mix(245,y0+step+8,select),ye=mix(425,y0+2*step-8,select)
 measure(t,bb,yb,ye,682.12,685.36,Y,4)
 scope(1-E(t,694.85,697.79)+E(t,718.21,720.71),()=>{
  const p=E(t,720.76,728.68)
  const X0=mix(1568,1315,p)
  const h0=mix(342,329,p)
  const h1=mix(577,573,p)
  // Temporary labels on the two measured spans travel to the fraction.
  const f0={x:mix(X0,1127,hi),y:mix(h0,292,hi),s:mix(84-15*p,85,hi)}
  const f1={x:mix(X0,1127,lo),y:mix(h1,447,lo),s:mix(84-15*p,79,lo)}
  dot('szY',f0.x,f0.y,f0.s,t,674.34,678.5)
  dot('szX',f1.x,f1.y,f1.s,t,686.43,694.29)
  // Colour links each cardinality to its span. Pulse the span while counting.
  const hg=win(t,746.7,753.98,1.1),hy=win(t,751.67,763.88,1.2)
  line(ax,y0,ax,y1,G,10,hg)
  line(bb,yb,bb,ye,Y,10,hy)
 })
 if(t>694&&t<722){
  scope(win(t,697.46,718.5,1.83),()=>{
   wheel(372,1441,379,.74,1)
   dot('total',1300,721,61,t,703.96,705.88)
   rule(t,1230,764,1364,764,706,707.12,W,4)
   dot('three',1300,815,66,t,707.02,708.11)
   dot('eqq',1460,764,67,t,708.13,708.8)
   dot('nine',1561,764,80,t,708.84,709.65)
  })
 }
}
function count(t){
 const on=E(t,728.37,738.44)
 const x=1369
 dot('hash',966,174,66,t,731.74,733.27)
 letters('non-confusable inputs',1408,174,69,W,t,732.94,739.16)
 local(1265,76,1,()=>{
  hand('almost',-180,0,.78,t,739.51,742.35,Y)
  ink('M -13 -7 C -30 -31 -62 38 -18 20 L -6 12',Y,4.1,E(t,742.33,742.83))
  hand('ertainly',135,0,.78,t,742.66,745.68,Y)
 },-.035)
 rule(t,1051,191,1051,105,740.41,741.42,Y,3.4,1,13)
 rule(t,947,372,1306,372,750.48,753.88,W,4.6)
 dot('eqq',1377,372,77,t,765.27,766.43)
 dot('szXY',1600,372,86,t,766.49,770.98)
 const show=win(t,771.2,781.46,1.38)
 scope(show,()=>row(t,1358,591,58,[['eix',771.32,772.65],['eqq',772.61,773.06],['hy',773,773.92],['minus',773.96,774.27],['hyx',774.29,775.76]],.16))
 underline(t,1600,437,326,782.26,786.06,C,4,1-E(t,790.65,793.72))
 dot('eeLe',1377,557,80,t,790.24,791.73)
 dot('szC',1550,557,94,t,791.88,796.87)
 const x0=935
 dot('ncb',x0+95,714,76,t,805.29,808.37)
 letters('bits per',x0+305,714,64,W,t,809,813.05)
 dot('eN',x0+460,714,67,t,813.13,814.04)
 letters('channel uses',x0+690,714,59,W,t,814,817.61)
 letters('Q.E.D.',1344,823,58,Y,t,820.79,821.77,1-E(t,823.1,824.38))
 letters('plausibility argument',1344,823,58,Y,t,824.08,826.37)
}
function question(t){


 const bent=E(t,882.46,888.16)
 const uniform=E(t,927.95,935.32)
 const amount=bent*(1-uniform)
 const posY=mix(190,312,amount)
 const endY=mix(741,529,amount)

 const inp=E(t,890.57,898.19)*(1-uniform)
 for(let j=0;j<=18;j++){
  const y=190+551*j/18
  const ux=1-inp*(j<=1||j>8?.71:0)
  const uy=1-amount*(y<posY||y>endY?.71:0)
  disk(499,y,7.5,C,ux)
  disk(1008,y,7.5,G,uy)
  if(j%3===0){
   const a=842.02+j*.25
   const yy=mix(posY+29,endY-29,j/18)
   fan(t,525,986,mix(y,mix(252,434,j/18),inp),Math.max(posY,yy-46),Math.min(endY,yy+46),palette[j/3],a,a+2.2,1,3)
  }
 }
 scope(1-E(t,866.12,872.78),()=>{
   dot('word000',319,190,54)
   dot('word100',1195,190,54)
 })

 dot('word011',319,741,54)
 dot('word111',1195,741,54)
 rule(t,194,766,440,717,903.53,905.45,R,4,1-uniform)
 rule(t,1072,766,1315,717,910.07,912.6,R,4,1-uniform)
 dot('epx',497,99,65,t,877.51,881.39)
 measure(t,1058,posY,endY,841.04,843.97,G,4.2)
 measure(t,1402,176,755,845.25,853.53,B,4.2)
 dot('szY',1220,429,65,t,842.04,844.93)
 dot('twoNy',1585,461,93,t,845.12,847.83,1-E(t,861.26,866.71))
 dot('szA',1614,461,78,t,866,871.8)
 measure(t,451,mix(251,190,uniform),mix(433,741,uniform),895.18,899.76,C,3.4)
 letters('bent coin',297,353,58,C,t,898.1,901.41,1-E(t,921.39,924.27))
 letters('uniform',1217,543,61,G,t,932.56,935.94)
}
function draw(t){
 if(t<642.76)scope(1-E(t,635.36,641.74),()=>begin(t))
 if(t>636.48&&t<844.6)scope(1-E(t,837.43,842.71),()=>{family(t);if(t>730)count(t)})
 if(t>839.1)scope(E(t,839.21,842.98),()=>question(t))
}
module.exports={init,draw,question,fan,measure}
