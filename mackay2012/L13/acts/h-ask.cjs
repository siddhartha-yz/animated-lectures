// pp. 82–83, 106. MacKay comes back to the cut on the right of the board
// and draws a square and two new directions immediately to its left.
const S=require('./ink.cjs'),A=require('./a-gibbs.cjs'),B=require('./f-board.cjs')
const {W,C,Y,G,V,K,R,c,E,mix,clamp,scope,win,along,line,letters,mark,slip,slant,disk,ring,curve,tip,stroke,hand}=S
const data={qDist:['x',Y],qXT:['X_t',C],qT:['t',W],q0:'t=0',qInf:['\\infty',Y]}
const X=u=>199+538*u,Y0=v=>102+521*v
const U=[.3581,.5320],Q=[.5637,.4142],T=[.6844,.7085]
const alongX=x=>[X(x),Y0(U[1]+(x-U[0])*(Q[1]-U[1])/(Q[0]-U[0]))]
const alongY=y=>[X(Q[0]+(y-Q[1])*(T[0]-Q[0])/(T[1]-Q[1])),Y0(y)]
function current(t){
 const [x,y]=alongX(U[0])
 const p=E(t,6340.19,6340.85),repeat=E(t,6349.63,6350.74)
 if(p<=.001)return
 disk(x,y,14.72*p,K)
 for(let i=0;i<3;i++){
   const a=.09+i*Math.PI/3
   const dx=(12.5+5*repeat)*Math.cos(a),dy=(12.5+5*repeat)*Math.sin(a)
   along(x-dx,y-dy,x+dx,y+dy,clamp(3*p-i),W,4.72)
 }
}
function wander(t){
 const a=6364.24
 if(t<a||t>6367.37)return
 // MacKay moves his chalk back and forth along the first diagonal.
 // The coordinate is a pointer location. No trial sites are left behind.
 const keys=[[a,.07],[6364.73,.52],[6364.98,.33],[6365.21,.53],[6365.39,.21],[6365.66,.54],
 [6365.91,.20],[6366.12,.33],[6366.36,.14],[6366.62,.63],[6366.96,.53],[6367.20,.57]]
 let s=keys[0][1]
 for(let i=1;i<keys.length;i++){
   const [start,x]=keys[i-1],[end,y]=keys[i]
   if(t>=start)s=mix(x,y,E(t,start,end))
 }
 const q=win(t,a,6367.31,.35)
 const [x,y]=alongX(s)
 const B=alongX(Math.max(-.04,s-.064)),D=alongX(s+.064)
 along(...B,...D,1,Y,8.42,q)
}
function interval(t){
 // His second gesture evaluates, steps out, and shrinks down. The
 // yellow interval has no numerical calibration. The new point is
 // measured at the location of his final chalk mark.
 const show=win(t,6378.14,6383.32,.47)
 if(show<.001)return
 const hit=E(t,6378.13,6378.65)
 const a=E(t,6378.51,6379.21),b=E(t,6379.25,6379.84)
 const extend=E(t,6380.34,6381.09)
 const close=E(t,6381.04,6381.74)
 const finish=E(t,6381.65,6382.52)
 const l=Q[1]-.071*hit-.149*a-.11*extend+.210*close+.09*finish
 const r=Q[1]+.088*hit+.127*b+.229*extend-.116*close
 const v1=alongY(l),v2=alongY(r)
 scope(show,()=>{
    along(...v1,...v2,1,Y,7.47)
    for(const [x,y] of [v1,v2])line(x-16,y+6.8,x+16,y-6.8,Y,5)
 })
}
function dot(t,at,st){
 const [x,y]=at
 const p=E(t,st,st+.76)
 if(!p)return
 disk(x,y,17.42*p,K);disk(x,y,13.2*p,C)
 ring(x,y,13.53,W,3.19,p,p)
}
function board(t){
 const xl=X(0),xr=X(1),a=Y0(0),b=Y0(1)
 along(xl,a,xr,a,E(t,6337.31,6337.84),W,4.46)
 along(xl,a,xl,b,E(t,6337.84,6338.39),W,4.46)
 along(xl,b,xr,b,E(t,6338.36,6338.69),W,4.46)
 along(xr,a,xr,b,E(t,6338.86,6339.30),W,4.46)
 if(t<6340.09)return
 const p=E(t,6348.18,6349.09)
 const trace1=win(t,6360.51,6363.61,.79)+win(t,6393.26,6396.96,1.52)
 along(...alongX(-.047),...alongX(1.13),p,C,4.14+2.69*trace1)
 const dir=E(t,6357.83,6358.73)
 along(X(.3259),Y0(.479),X(.679),Y0(.2767),dir,Y,4.23,1,17)
 mark('qDist',X(.70),Y0(.166),64,t,6358.71,6359.67)
 current(t)
 if(t>=6364.17)wander(t)
 if(t>=6368.5){
   const v=E(t,6374.87,6375.78)
   const trace2=win(t,6376.19,6378.23,.83)+win(t,6394.76,6397.64,1.18)
   along(...alongY(-.052),...alongY(1.431),v,G,4.42+2.07*trace2)
   interval(t)
   dot(t,alongX(Q[0]),6368.96)
   dot(t,alongY(T[1]),6383.12)
 }
}
function gibbs(t){
 const X=x=>1048+3.39*(x-625),fy=y=>175+3*(y-234)
 const times=[6390.48,6391.32,6392.23,6392.69]
 // The first four visible directions of the earlier p.21 example.
 const coords=[[670,263],[729,263],[729,312.5],[739,312.5],[739,292.5]]
 const u=E(t,6386.96,6388.99)
 slip(1393,430,1.015,()=>{
   scope(1,()=>{
      c.beginPath();c.rect(957,150,902,438);c.clip()
      A.gibbs(615.87+6.12*u)
   })
   const x0=X(670),y0=fy(263)
   disk(x0,y0,7.04*E(t,6389.41,6390.56),C)
   let active=[x0,y0]
   for(let j=0;j<4;j++){
      const q=E(t,times[j],times[j]+[.69,.76,.41,.40][j])
      if(!q)break
      const [a,b]=coords[j],[d,e]=coords[j+1]
      along(X(a),fy(b),X(d),fy(e),q,j%2?G:C,6.31)
      active=[X(mix(a,d,q)),fy(mix(b,e,q))]
   }
   if(t>=6390.48){disk(...active,10.9,K);disk(...active,7.6,W)}
 },1438,365)
 letters('Gibbs sampling',1393,718,55,G,t,6387.15,6388.88)
}
function first(t){
 const st=E(t,6319.42,6321.16)
 const push=E(t,6332.57,6336.98)
 const left=490
 const take=E(t,6385.49,6387.47)
 const back=E(t,6396.75,6398.11)
 const boardAlpha=st*(1-take+back)*(1-E(t,6408.91,6410.29))
 if(boardAlpha>.001)scope(boardAlpha,()=>{
   const sx=.642-.10*push
   slip(1372+12*push,440,sx,()=>B.scene(4514.62))
   const q=win(t,6321.54,6326.01,.9)
   slant(1372+34*sx,440+375*sx,102,t,6321.69,6322.82,C,q)
 })
 const what=1-E(t,6325.43,6327.89)
 mark('qDist',left,322,104,t,6321.52,6322.39,what)
 letters('one-dimensional?',left,476,63,W,t,6322.16,6324.52,what)
 letters('many-dimensional',left,420,66,G,t,6327.52,6329.49,1-push)
 if(t>=6337.20)board(t)
 if(t>6386.81&&t<6397.17)scope(1-E(t,6394.91,6397.15),()=>gibbs(t))
}
function continuum(t){
 // Diagram of his closing hand gesture, not a quantitative chain.
 // The column from the 21-state walk becomes an interval. It stays
 // connected while its ends meet, then follows a single line to t=0.
 const v=E(t,6413.55,6417.34)
 const spread=E(t,6418.87,6424.31)
 const x=mix(1151,317,spread),y=428
 const a=221,b=639
 const open=win(t,6434.19,6446.08,1.75)
 const scale=1+.22*open
 const h=(b-a)*scale*.5
 const low=y-h,high=y+h
 const away=E(t,6453.76,6456.46)
 scope(1-E(t,6417.91,6419.31),()=>{
    letters('exact sampling',591,332,70,G,t,6411.65,6413.11)
    mark('Q',874,487,68,t,6416.19,6416.95,1-E(t,6417.48,6419.07))
 })
 const lift=E(t,6418.41,6420.94)
 const drift=E(t,6420.65,6424.63)
 const lower=E(t,6424.04,6427.72)
 letters('continuous values',591+372*drift,484-357*lift+301*lower,61,C,t,6413.15,6416.58,1-E(t,6429.17,6431.89))
 for(let j=0;j<=20;j++){
    const p=E(t,6410.04+.066*j,6410.57+.066*j)
    if(p>0)disk(x,mix(low,high,j/20),6.95*p,C,1-v)
 }
 if(v>0)along(x,high,x,low,v,C,12.36)
 if(spread<=.001)return
 const end=1651
 const u=E(t,6422.61,6426.51)
 along(210,745,1784,745,u,W,4.53,1,18.5)
 along(end,729,end,761,E(t,6425.12,6426.21),W,4.2)
 mark('qT',1821,745,63,t,6425.65,6426.82)
 mark('q0',end,806,55,t,6425.61,6427.28)
 const bend=E(t,6441.59,6445.32)
 letters('coalescence',1148+106*bend,428-159*bend,63,G,t,6431.76,6433.93)
 const lead=[[1253,318],[1241,353],[1194,363],[1128,411]]
 const reveal=E(t,6446.72,6447.98)
 curve(lead,G,3.8,1,reveal)
 if(reveal>.2)tip(lead,G,16,1,reveal)
 mark('qInf',201,y,85,t,6434.38,6436.32,win(t,6434.08,6446.16,1.83))
 // A band has no arbitrarily invented seed or sampled sequence.
 const advance=E(t,6438.13,6443.93),hit=E(t,6444.70,6447.32)
 const xt=mix(x,831,advance)+274*hit
 const w=h*(1-hit)
 if(advance>.001){
    c.beginPath();c.moveTo(x,low)
    c.lineTo(xt,y-w);c.lineTo(xt,y+w);c.lineTo(x,high);c.closePath()
    c.fillStyle='#103855';c.fill()
    line(x,low,xt,y-w,C,4.72)
    line(x,high,xt,y+w,C,4.72)
    line(xt,y-w,xt,y+w,Y,7.47)
 }
 if(hit>.001){
   const contact=E(t,6446.11,6447.24)
   const go=E(t,6449.86,6454.41)
   disk(xt,y,13.82*contact,Y)
   if(go>0){
     const x0=mix(xt,end,go)
     line(xt,y,x0,y,Y,5.57)
     disk(x0,y,14.25*clamp(5*go),G)
     ring(x0,y,14.48,W,3.53,go)
   }
 }
 if(away>0){
   letters('coupling from the past',1249,645,58,Y,t,6454.83,6456.77)
   const a=E(t,6454.72,6455.49)
   if(a>0)along(317,709,end,709,E(t,6454.79,6456.48),Y,4.17,a,17)
 }
}
function scene(t){
 if(t<6411.86)scope(1-E(t,6410.28,6411.85),()=>first(t))
 if(t>=6410.04)continuum(t)
}
module.exports={data,scene}
