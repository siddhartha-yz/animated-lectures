// p.80 on a logarithmic probability axis. Digitised centres in the
// enlarged graph, not invented measurements or a fit to the scatter.
// Touching ink near (440,140) is unresolved; do not infer multiplicity.
const {c,W,C,T,Y,G,V,R,B,scope,load,mark,E,win,mix,ramp,rgb,clamp,along,fly,
       curve,line,letters,ink,slant,M,stroke,brace,disk}=require('./ink.cjs')
const pluses=[
 [219,907],[144,879],[196,834],[190,791],[228,787],[239,760],[205,753],[245,731],[219,715],
 [241,699],[185,695],[253,679],[261,653],[236,646],[249,610],[269,580],[212,556],[276,556],
 [262,534],[231,514],[265,514],[276,487],[257,475],[289,464],[291,456],[284,438],[284,411],
 [307,406],[294,391],[329,386],[345,375],[302,375],[288,368],[311,368],[311,342],[338,341],
 [335,326],[319,329],[324,315],[347,310],[337,295],[439,290],[377,290],[368,290],[333,286],
 [351,275],[341,273],[351,260],[374,260],[365,240],[400,240],[447,244],[480,241],[363,229],
 [378,229],[425,226],[426,221],[395,217],[371,202],[386,195],[376,195],[409,194],[450,187],
 [423,183],[384,187],[395,173],[411,171],[398,164],[412,164],[441,175],[443,167],[477,175],
 [470,204],[526,206],[563,182],[563,167],[614,194],[594,158],[625,152],[642,158],[655,144],
 [682,141],[710,138],[722,145],[423,141],[432,140],[435,137],[444,137],[457,143],[461,137],
 [471,141],
]
const squares=[[100,870],[108,781],[116,694],[127,603],[144,515],[171,425],[218,332],[329,237],[526,179],[881,136]]
const f=.075
const entropy=p=>p>0&&p<1?-p*Math.log2(p)-(1-p)*Math.log2(1-p):0
const C0=1-entropy(f)
const limit=p=>C0/(1-entropy(p))
const yRef=115,dy=(871-115)/5
function exponent(y){return -1-(y-yRef)/dy}
async function init(){
 if(Math.abs(52+828*C0-563)>2||limit(f)!==1||exponent(801)>-5)throw Error('p.80 axes')
 const d={hpGV:['\\mathrm{GV}',V],hpEmp:[M`10^{-5}`,Y]}
 for(let i=0;i<=5;i++){
   d['hpX'+i]=String(i/5)
   d['hpY'+i]='10^{-'+(i+1)+'}'
 }
 await load(d)
}
function plus(x,y,size,col,w,p){
 if(p<=0)return
 along(x-size,y,x+size,y,E(p,0,.63),col,w)
 along(x,y-size,x,y+size,E(p,.27,1),col,w)
}
function asterisk(x,y,r,col,w,p=1){
 for(let i=0;i<3;i++){
   let a=i*Math.PI/3,dx=Math.cos(a)*r,dy=Math.sin(a)*r
   along(x-dx,y-dy,x+dx,y+dy,E(p,i*.141,i*.141+.70),col,w)
 }
}
function dashed(x,y,X,Y,p,col,w=3,alpha=1){
 if(p<=0)return
 scope(alpha,()=>{
  c.setLineDash([9,10])
  along(x,y,X,Y,p,col,w)
 })
}
function chart(t,u){
 const x0=951-669*u,y0=745
 const W0=811+193*u,H0=604
 const x=r=>x0+r*W0
 const X=j=>x((j-52)/828),yy=p=>y0-H0*(951-p)/(951-72)
 const y=j=>yy(115+dy*j)
 const hit=win(t,5667.85,5673.21,.893)
 const compare=win(t,5678.83,5687.77,1.25)
 // Grow both axes from the same baseline while the received vector moves left.
 along(x0,y0,x(1.092),y0,E(t,5652.96,5655.49),W,3.88,1,19)
 along(x0,y0,x0,92,E(t,5653.13,5655.27),W,3.88,1,19)
 letters('Probability of decoder error',x(.43),54,50,W,t,5654.12,5656.57)
 letters('Rate',x(.83),848,53,C,t,5657.43,5658.62)
 for(let i=0;i<6;i++){
   const a=5654.06+.236*i,xx=x(i/5),b=5654.16+.227*(5-i)
   along(xx,y0-11,xx,y0+10,E(t,a,a+.33),W,3.1)
   mark('hpX'+i,xx,y0+51,43,t,a+.25,a+.91)
   along(x0-12,y(i),x0+11,y(i),E(t,b,b+.48),W,3.12)
   if(i===4)mark('hpEmp',x0-83,y(i),44+5*hit,t,b+.22,b+.92,hit)
   mark('hpY'+i,x0-83,y(i),44+5*hit,t,b+.22,b+.92,i===4?1-hit:1)
 }
 const tell=win(t,5658.57,5666.37,1.17)+win(t,5675.34,5680.67,.882)
 dashed(X(466),y0,X(466),yy(838),1,Y,3.44,tell)
 dashed(x0,y(4),X(467),y(4),E(t,5668.53,5670.47),Y,3.34,hit)
 // The p.80 channel is f=.075. Draw the same locus as L01, with
 // C(f) recomputed here instead of using the .1 flip probability there.
 const progress=E(t,5660.02,5665.75)
 const b=exponent(951)
 if(progress>.001){
   c.beginPath()
   for(let j=0;j<=220;j++){
      const l=mix(b,Math.log10(f),progress*j/220)
      const p=10**l
      if(j===0)c.moveTo(x(limit(p)),y0)
      else c.lineTo(x(limit(p)),yy(yRef+dy*(-l-1)))
   }
   stroke(Y,4.7+1.6*win(t,5673.16,5679.43,1.71))
 }
 mark('hrC',x(C0)+37,y0-39,48,t,5673.23,5674.48)
 const near=win(t,5675.65,5680.67,.98)
 mark('hsRate',x(.5),y0+53,32,t,5675.76,5676.72,near)
 along(x(.5)+11,y0-43,x(C0)-9,y0-43,E(t,5676.22,5678.63),G,3.79,near,16)
 const rise=E(t,5673.33,5675.93)
 letters('Shannon',x(.852),413,46,Y,t,5673.38,5674.99)
 letters('limit',x(.852),474,46,Y,t,5674.77,5675.93)
 fly([[x(.833),520],[x(.81),558],[x(.728),565],[x(C0)+15,580]],rise,Y,3.81,16)
 if(t>5655.27){
   const path=[[97,951],...squares.slice(0,8)]
   for(let j=1;j<path.length;j++){
     const [u,v]=path[j-1],[m,n]=path[j],a=5655.67+j*.169
     dashed(X(u),yy(v),X(m),yy(n),E(t,a,a+.31),V,2.49,.79)
   }
   for(let [i,[u,v]]of squares.entries()){
     const a=5655.81+i*.199
     const d=10.04
     ink('M '+(X(u)-d)+' '+(yy(v)-d)+' h '+(2*d)+' v '+(2*d)+' h '+(-2*d)+' Z',V,3.5,E(t,a,a+.523))
   }
   along(X(374),y0,X(374),yy(909),E(t,5657.53,5657.93),V,3.5)
   mark('hpGV',X(374)-5,yy(868),40,t,5657.76,5658.46)
   for(let [i,[u,v]]of pluses.entries()){
     const a=5656.48+.0228*i
     const strength=win(t,5682.71+.0217*i,5684.45+.0217*i,.789)
     plus(X(u),yy(v),7.7+.88*compare+2.4*strength,rgb(C,W,strength),2.88+.91*compare,E(t,a,a+.46))
   }
 }
 const star=win(t,5663.82,5673.54,1.14)+win(t,5687.19,5694.98,1.37)
 const a=5658.15
 for(let v of [766,837])along(X(466)-10,yy(v),X(466)+10,yy(v),E(t,a+.52,a+1.17),G,3.38)
 along(X(466),yy(766),X(466),yy(837),E(t,a+.28,a+.89),G,3.18)
 asterisk(X(466),yy(801),18.2+3.6*star,G,4.68,E(t,a,a+.83))
 if(t>5676){
   // Distinguish the two proper names already identified on p.77.
   // Keep the spoken slip in the captions, without relabelling the code.
   const q=1-E(t,5685.19,5686.57)
   scope(q,()=>{
     plus(1399,302,15,C,5,E(t,5679.75,5680.6))
     letters('textbook codes',1630,302,55,C,t,5680.35,5682.98)
   })
   const h=E(t,5685.77,5688.71)
   asterisk(1404,495-197*h,20,G,4.89,E(t,5678.09,5678.79))
   letters('low-density',1643,454-197*h,54,G,t,5677.86,5679.2)
   letters('parity-check code',1643,532-197*h,54,G,t,5678.93,5680.57)
   letters('Bob Gallager',1615,466,64,W,t,5687.94,5689.52)
   mark('hj62',1612,583,70,t,5689.42,5690.72)
 }
}
function draw(t){
 if(t<5652.91||t>5698.65)return
 const u=E(t,5675.51,5679.43)
 scope(1-E(t,5695.53,5698.64),()=>chart(t,u))
}
module.exports={init,draw}
