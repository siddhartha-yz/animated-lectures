const S=require('./ink.cjs')
const {W,C,Y,G,V,B,R,T,c,M,E,win,mix,pulse,letters,scope,ink,hand,along,fly,slant,clamp,ramp,
   mark,row,at,layout,paint,move,line,ring,disk,brace,load,geom}=S
const {box,P,Q,phi,laplace,mode,trace,axis,stem,accepted}=require('./density.cjs')
const graph=require('./a-plot.cjs')
const left={align:'left'}
async function init(){
 await graph.init()
 await load({
  intro12:['12',W],
  big:['10{,}000{,}000',Y],
  n11:['11',B],n12:['12',C],n13:['13',G],n14:['14',V],
  inG:[M`\mathcal N`,G]
 })
}
function check(t,x,y,a,k=1){
 ink('M '+x+' '+y+' l 13 16 Q '+(x+22)+' '+(y-8)+' '+(x+46)+' '+(y-28),G,5.6,E(t,a,a+.54),k)
}
function intro(t){
 const open=E(t,9.6,13.32),next=E(t,111,114.42),map=E(t,118.82,121.4)
 const m=box(485-19*open-35*next,610-28*open+50*next,725+22*open-120*next,374+12*open-48*next)
 scope(1-E(t,133.22,135.23),()=>{
   axis(m,ramp(t,.98,2.31))
   trace(m,P,R,ramp(t,1.45,5.22),7.6)
   const u=(1-E(t,11.4,15.31))+E(t,118.68,120.91)
   trace(m,phi,C,ramp(t,2.67,5.45),5.1,u)
   trace(m,Q,G,ramp(t,3.42,6.55),5.5,u)
   scope(win(t,26.43,43.54,1.07),()=>{
    const x=m.x
    row(t,x,718,68,[['big',29.21,32.22]])
    letters('hypotheses',x,803,53,W,t,30.62,32.76)
   })
   scope(win(t,52.64,68.45,.82),()=>{
    // Draw outwards from the mode. Both sides keep the same peak as P*.
    const a=(mode+5)/10,k=E(t,52.85,57.39)
    trace(m,laplace,G,mix(a,.813,k),6.2,1,.001+(a-.001)*(1-k))
    letters('Gaussian',m.x,716,53,G,t,55.63,57.81)
   })
   scope(win(t,74.49,104.86,1.01),()=>{
    for(let i=0;i<accepted.length;i++){
     const [x,y]=accepted[i],a=74.67+i*.211
     const p=E(t,a,a+.36),q=E(t,a+.46,a+2.08)
     const xx=m.X(x),yy=m.Y(y)
     disk(xx,yy,5.8*p,C,1-E(t,a+2,a+3.82))
     along(xx,yy,xx,m.y+25,q,C,2.3,1-E(t,a+1.9,a+3.49))
     along(xx,m.y+15,xx,m.y+35,q,C,3.8)
    }
   })
   scope(1-E(t,10.43,11.72),()=>{
     letters('David MacKay',951,255,65,C,t,1.05,3.35,1,left)
     letters('Lecture',951,358,59,W,t,2.42,3.93,1,left)
     mark('intro12',1186,355,58,t,3.37,4.15)
     letters('Monte Carlo Methods',945,520,86,G,t,3.52,6.98,1,left)
   })
 })
}
function tools(t){
 const n=E(t,80.3,82.95)
 const xy=(i)=>[987+55*(i>1?n:0),[206,340,481,621][i]+(i===3?98*n:0)]
 const label=['Complete enumeration','Laplace’s method','Monte Carlo methods','Variational methods']
 scope(1-E(t,109.4,111.83),()=>{
   for(let i=0;i<4;i++){
    const [x,y]=xy(i)
    const on=[24.41,43.36,66.87,99.59][i]
    const off=[43.57,67.77,99.6,110.58][i]
    const alpha=.928+.072*win(t,on,off,.8)
    const size=i===2?63-9*n:i===3?60-6*n:59
    letters(label[i],x,y,size,[W,W,C,V][i],t,12.23+1.93*i,14.64+1.93*i,alpha,left)
    check(t,893,y,[34.43,48.13,79.05,102.48][i])
    const w=[555,395,525,428][i]-(i===2?72*n:i===3?48*n:0)
    slant(x+w/2,y+48,w,t,on,on+1.33,[Y,G,C,V][i],1-E(t,off-.68,off))
   }
   scope(E(t,80.5,81.54),()=>{
    mark('n12',996,481,47,t,81.95,83.03)
    mark('n13',996,598,47,t,86.88,87.91)
    letters('Advanced Monte Carlo methods',1043,598,52,G,t,87.14,90.33,1,left)
    mark('n14',996,719,47,t,99.95,101.65)
   })
 })
 scope(1-E(t,118.48,120.75),()=>{
   const x=846
   letters('Information Theory, Pattern Recognition',x,156,49,W,t,110.85,112.58,1,left)
   letters('and Neural Networks',x,222,49,W,t,111.71,113.46,1,left)
   letters('www.inference.phy.cam.ac.uk/itprnn/',x,312,48,C,t,112.51,114.43,1,left)
   letters('Information Theory, Inference,',x,502,49,W,t,113.77,115.46,1,left)
   letters('and Learning Algorithms',x,567,49,W,t,114.62,116.47,1,left)
   letters('www.inference.phy.cam.ac.uk/itila/',x,657,48,G,t,115.54,117.63,1,left)
 })
}
function map(t){
 // Curves grow from the same branches when the lecturer returns to the red line.
 scope(1-E(t,152.98,155.26),()=>{
  function branch(y,Y,a,items,col){
   const x=862
   const v=E(t,a,a+1.42)
   ink('M '+x+' '+(y+44)+' V '+Y+' q 0 21 25 21 H '+(x+67),col,3.9,ramp(t,a,a+1.49))
   for(let i=0;i<items.length;i++){
    const [msg,h,s]=items[i]
    if(i<items.length-1)along(x,h,x+67,h,E(t,a+.31*i,a+.46+.31*i),col,3.9)
    letters(msg,x+91,h,47,W,t,s,s+1.27,1,left)
   }
  }
  letters('Simple Monte Carlo methods',813,75,52,C,t,119.93,122.41,1,left)
  branch(75,180,122.46,[
    ['Importance sampling',137,122.87],['Rejection sampling',201,124.07]
  ],C)
  letters('Markov-chain Monte Carlo methods',813,301,52,G,t,125.53,127.77,1,left)
  branch(301,490,126.98,[
    ['Metropolis method',366,127.25],['Gibbs sampling',430,128.03],['Slice sampling',511,128.76]
  ],G)
  letters('Reducing random-walk behaviour',813,608,52,V,t,129.44,131.12,1,left)
  branch(608,715,130.34,[
    ['Hamiltonian Monte Carlo',674,130.77],['Overrelaxation',736,131.44]
  ],V)
  letters('Exact sampling',813,825,52,Y,t,132.23,133.65,1,left)
  along(791,472,1764,472,E(t,142.64,144.91),R,6)
  slant(1150,397,375,t,146.05,147.28,Y,1-E(t,148.5,149.11))
  slant(1102,461,291,t,147.34,148.65,Y,1-E(t,149.11,149.73))
 })
 scope(win(t,133.29,139.89,.68),()=>{
   const seq=['Clustering','Monte Carlo methods','Advanced Monte Carlo']
   for(let i=0;i<3;i++){
    const a=133.38+.97*i,y=286+145*i
    mark('n'+(11+i),192,y,65,t,a,a+.61)
    letters(seq[i],273,y,47,[B,C,G][i],t,a+.12,a+1.56,1,left)
   }
 })
 scope(win(t,139.08,143.28,.77),()=>graph.plot(t,386,411,530,ramp(t,139.03,141),{values:.92}))
 scope(1-E(t,153.42,155.44),()=>{
   for(let i=0;i<2;i++){
    const a=i?149:143.94,y=i?696:272,x=349
    letters('Lecture',x-33,y,66,W,t,a,a+1.07)
    mark(i?'n13':'n12',x+128,y,69,t,a+.79,a+1.43)
    const h=i?170:212
    ink('M 726 '+(y-h+20)+' Q 701 '+(y-h+20)+' 701 '+(y-h+57)+' V '+(y-32)+' Q 701 '+y+' 659 '+y+' Q 701 '+(y+1)+' 701 '+(y+32)+' V '+(y+h-34)+' Q 701 '+(y+h)+' 732 '+(y+h),i?G:C,5,ramp(t,a+.32,a+2.15))
   }
 })
}
function draw(t){if(t<135.4)intro(t);if(t<121)tools(t);if(t>118.4)map(t)}
module.exports={init,draw}
