// The fourth question is MacKay's spoken addition to page 70. It has no
// solution in the three green entries on the slide. Keep those rows distinct.
const {W,C,G,V,R,Y,T,B,K,M,c,scope,load,mark,at,letters,row,layout,paint,move,
       mix,E,win,along,line,slant,ink,stroke,disk,ramp,clamp,fly,local}=require('./ink.cjs')
const {clause}=require('./e-location.cjs')
const {axis,box,trace,P,Q}=require('./density.cjs')
const note=require('./notation.cjs'),chart=require('./f-chart.cjs')
const {asterisk}=require('./c-chart.cjs')
const {limit}=require('./e-rule.cjs')
const chain=require('./f-chain.cjs'),runs=require('./f-measured.cjs')
const O='#FF914C'
async function init(){
 await load({
   fProb:M`P(`,fGiven:M`\mid \{\mathbf x\})`,fComma:',',fQ:['Q',G],fqX:['x',W],
   fNormX:[M`\mathbf x`,C],fneg:M`-1`,fnegHalf:M`-0.5`,fzero:'0',fhalf:'0.5',fone:'1',
   fFourth:['4.',R],fThird:['3.',R],fSecond:['2.',R],fFirst:['1.',R],
 })
}
function many(t){

 const q=E(t,4848.41,4852.13)
 const y=93+294*E(t,4831.73,4834.71)-220*E(t,4835.48,4837.86)-59*q
 letters('How many clusters?',960,y,71-17*q,Y,t,4826.34,4829.18,1-E(t,4889.88,4893.12))
 if(t<4835.54)return
 const eqY=mix(454,246,q)
 const s=mix(89,66,q)
 const args=[['fProb',4837.53,4839.08],['dMu0',4843.11,4844.07],['fComma',4843.91,4844.37],
      ['dsigma',4844.31,4845.23],['fComma',4845.19,4845.67],['dCc',4845.53,4846.29],
      ['fComma',4846.34,4846.79],['fK',4846.79,4847.88],['fGiven',4839.53,4842.05,1,.19]]
 const vals=layout(960,eqY,s,args,.084)
 scope(1-E(t,4892.29,4894.26),()=>paint(t,vals))
 const hot=win(t,4863.69,4868.24,.68)
 slant(vals[7].x,eqY+53,65,t,4864.14,4865.14,Y,hot,4.23)
 const v=E(t,4854.31,4857.29)
 const ratio=note.ratio(646.41+(t-4850.67)*1.74,mix(960,503,v),555,76)
 if(t<4851)return
 const emphasis=win(t,4859.07,4862.7,.81)+win(t,4868.96,4872.05,.48)
 slant(ratio.cen,675,75,t,4859.51,4860.5,Y,emphasis,4.55)
 letters('normalizing constant',503,755,47,Y,t,4854.22,4856.81)
 scope(1-E(t,4870.55,4873.84),()=>{
    letters('Markov chain Monte Carlo',1342,462,52,W,t,4855.37,4857.59)
    letters('Metropolis',1342,570,53,C,t,4857.51,4858.69)
    letters('Gibbs sampling',1342,666,53,T,t,4858.41,4859.95)
 })
 if(t>4872.38){
    const ob=win(t,4872.49,4894.17,1.58)
    scope(ob,()=>{
       letters('normalizing constants',1359,398,47,W,t,4874.38,4877.32)
       for(let i=0;i<2;i++){
          const x=1168+390*i
          mark(i?'dZ7':'dZ4',x,520,65,t,4875.38+i*.78,4876.86+i*.78)
          mark(i?'dA7':'dA4',x,704,65,t,4879.22+i*.83,4880.35+i*.83)
       }
       along(1168,650,1168,575,E(t,4880.39,4881.88),C,3.5,1,16)
       along(1558,650,1558,575,E(t,4881.17,4882.31),C,3.5,1,16)
       mark('fAlt',1362,707,68,t,4878.65,4880.31)
    })
 }
}
function recall(t){
 const camera=chart.camera(),data=chart.coords()
 const labels=E(t,4905.67,4907.52)
 const p=E(t,4903.62,4906.61)+1-E(t,4895.08,4898.29)
 const s=mix(.77,.52,p)
 local(mix(189,825,p),mix(99,219,p),s,()=>{
    chart.frame(camera)
    chart.contours(camera,chart.small)
    const u=E(t,4896.04,4901.32)
    let prev
    for(let [j,d]of runs.five.path.entries()){
       const xy=camera.at(d[1],d[2])
       if(prev)along(...prev,...xy,E(u,(j-1)/13,j/13),V,4.05)
       if(j%2===0)asterisk(...xy,14,Y,E(u,j/13,(j+1)/13),4)
       prev=xy
    }
    chart.graph(data)
    chart.stars(data,chart.five,{r:14})
    chart.gaussian(data,.745,1.18,Y,50,1,1,6.9)
 })
 scope(labels*(1-E(t,4910.18,4911.44)),()=>{
    for(const [j,txt]of ['Importance sampling','Rejection sampling','Metropolis','Gibbs sampling'].entries()){
       const start=4905.71+j*.74
       letters(txt,467,207+130*j,53,j<2?W:Y,t,start,start+1.72)
    }
    slant(467,657,397,t,4908.47,4910.21,Y)
 })
}
// Page 70. Reconstruct the existing orange polyline projected on a very thin
// bivariate density. Occluded crossings are branches, not a guessed time order.
const visible=[
 [[176,526],[176,539],[190,523],[190,507]],
 [[176,526],[176,519],[184,504],[198,504],[205,494],[214,494]],
 [[184,511],[195,505],[197,495],[188,494],[187,503]],
 [[185,510],[196,506],[202,510],[198,496],[205,494],[205,500],[200,503]],
 [[192,505],[204,485],[217,483],[216,495],[208,480],[225,482]],
 [[207,480],[214,495],[219,501],[220,481],[215,471],[229,477]],
 [[204,493],[221,493],[222,477],[228,470],[220,484],[213,480]],
 [[186,510],[201,509],[199,497],[209,493],[221,493],[221,480]],
 [[218,482],[223,490],[223,477],[227,475],[218,474],[223,486]]
]
const X=x=>190+2.58*(x-50),Y0=y=>753+2.41*(y-644)
function walk(t,full=false){
 const p=full?1:E(t,4911.48,4914.71)
 const axis=full?1:E(t,4910.77,4913.73)
 along(X(50),Y0(644),X(322),Y0(644),axis,W,3.1,1,15)
 along(X(50),Y0(644),X(50),Y0(373),axis,W,3.1,1,15)
 for(let [j,k]of ['fneg','fnegHalf','fzero','fhalf','fone'].entries()){
    const a=E(axis,.1+j*.06,.6+j*.09)
    const y=Y0(644-j*63.75),x=X(62+j*61.25)
    along(X(50),y,X(50)-11,y,a,W,2.74)
    along(x,Y0(644),x,Y0(644)+9,a,W,2.74)
    mark(k,X(50)-61,y,35,a,.1,.99)
    mark(k,x,Y0(644)+49,35,a,.1,.99)
 }
 if(p<.001)return
 c.beginPath()
 for(let j=0;j<=254*p;j++){
    const a=Math.PI*j/127,b=Math.cos(a),d=Math.sin(a)
    const x=X(184.5+122.5*b+4.65*d),y=Y0(516.5-127.5*b+4.9*d)
    if(j)c.lineTo(x,y);else c.moveTo(x,y)
 }
 stroke(G,4.18)
 const q=full?1:ramp(t,4923.04,4929.59)
 visible.forEach((branch,j)=>{
    const step=E(q,.059*j,.515+.059*j)
    if(step<.001)return
    c.beginPath()
    branch.forEach(([x,y],n)=>{if(n)c.lineTo(X(x),Y0(y));else c.moveTo(X(x),Y0(y))})
    stroke(O,4.17,step)
 })
 if(!full){
    const v=win(t,4930.32,4937.58,1.33)
    const x=X(185),y=Y0(514)
    fly([[x-131,y-78],[x-127,y-53],[x-84,y-48],[x-52,y-33]],E(t,4933.62,4936.7),O,4.38,18,v)
 }
}
function step(t){
 const a=4938.79
 const m=box(522,700,752,449,3)
 axis(m,E(t,a,a+1.78),W,3.4)
 trace(m,P,R,ramp(t,a+.48,a+3.02),5.92)
 const width=mix(1.5,.43,E(t,4945.34,4948.32))+2.87*E(t,4953.75,4957.4)
 const x=-1.77
 const birth=E(t,4942.05,4945.18)
 trace(m,z=>Q(z-x,width),G,birth,5.8)
 const p=E(t,4943.28,4944.5)
 along(m.X(x),m.y,m.X(x),m.Y(P(x)),p,Y,3.6)
 disk(m.X(x),m.Y(P(x)),7.4,Y,p)
 mark('fQ',354,139,58,t,4943.36,4944.75)
 slant(354,192,65,t,4944.77,4945.83,G)
 const emphasis=win(t,4946.88,4961.83,.84)
 along(Math.max(m.X(-5),m.X(x)-width*75),m.Y(1.213),m.X(x)+width*75,m.Y(1.213),1,G,3.6,emphasis)
}
function problems(t){
 const a=win(t,4938.12,4963.16,1.06)
 const w=1-win(t,4938.12,4963.91,.88)
 if(w>.001)scope(w,()=>walk(t))
 if(a>.001)scope(a,()=>step(t))
 const x=1044,centres=[169,334,499,664],nums=['fFirst','fSecond','fThird','fFourth']
 const issues=['Random walk behaviour','Sensitivity to step size','When to stop','Model comparison']
 const times=[4926.41,4938.52,4962.1,4916.31]
 const answers=['Efficient methods','Slice sampling','Exact sampling'],when=[4975.41,4979.02,4986.43]
 const shift=E(t,4971.31,4974.51)
 for(let i=0;i<4;i++){
   const op=i===3?1-shift:1
   if(op<.001)continue
   const y=centres[i]+shift*(i*69-41)
   const b=times[i]
   mark(nums[i],x-58,y,48,t,b,b+.81,op)
   letters(issues[i],x,y,55,R,t,b+.26,b+(i===3?2.93:2.55),op,{align:'left'})
   if(i===3)continue
   letters(answers[i],x+89,y+92,54,G,t,when[i],when[i]+2.95,op,{align:'left'})
 }
 const z=win(t,4968.48,4972.94,.78)
 letters('Asymptopia',523,67,54,Y,t,4969.22,4970.86,z)
 slant(1326,746,361,t,4991.94,4993.74,G,1-E(t,5007.04,5010.46))
 scope(win(t,4995.63,5007.76,1.05),()=>{
   row(t,1319,822,65,[['fNormX',4996.84,4997.91],['fsim',4998.05,4999.05],['fP',4999.24,5000.13]],.34)
 })
}
function draw(t){
 if(t<4895.55)scope(1-E(t,4894.49,4895.55),()=>many(t))
 if(t>4894.31&&t<4915.47)scope(win(t,4894.31,4915.47,.81),()=>recall(t))
 if(t>4910.34)problems(t)
}
module.exports={init,draw}
