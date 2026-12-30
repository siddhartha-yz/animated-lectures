// p.71–76, same axes as the gnuplot demonstration. For the second
// statistic read the two new projected curves (not the square of pixels).
const S=require('./ink.cjs'),P=require('./d-plot.cjs'),A=require('./e-first.cjs'),M=require('./e-points.cjs'),B=require('./e-pair.cjs'),T=require('./e-trace.cjs')
const {c,W,K,G,C,Y,V,O,R,E,win,scope,letters,mark,along,clamp,mix,disk,ring,line,stroke,slip,slant,hand,ink,curve,tip,rgb,local}=S
const data={eX:'x_1',eSq:'2'}
for(let i of [-3,-2,-1,0,1,2,3,4,6,8,10,...Array.from({length:10},(_,i)=>200*(i+1))])data['eScale'+i]=String(i)
const saffron='#FFBE49',red='#FF6563',X=169,Y0=684,H=562,w=1615
function project(t,f,pts,col){
 const u=win(t,3767.39,3780.62,1.61)
 if(u<.001)return
 // Project visible points. The cloud of marks on this axis is not a
 // histogram; no inter-point time interval is inferred here.
 scope(u,()=>{
   for(let j=0;j<pts.length;j++){
     const [x,y]=f(pts[j]),a=3767.92+10.32*j/pts.length
     let p=E(t,a,a+1.43)
     if(p<=0)break
     const limit=f.Y-22
     const y1=mix(y,limit,p)
     const k=win(t,a,a+1.73,.31)
     if(k>0){
       disk(x,y,5.4,W,k)
       c.save();c.setLineDash([8,11]);line(x,y,x,y1,W,2.8,k*.77);c.restore()
     }
     along(x,y1-6.66,x,y1+6.66,1,col,4.51)
   }
 })
}
function trace(q,t,a,b,color,width=3.43){
 if(t<=a)return
 const f=clamp((t-a)/(b-a)),n=q.length-1
 let live=false
 c.beginPath()
 for(let j=0;j<=f*n;j++){
   if(q[j]===null){live=false;continue}
   const x=X+w*j/n,y=Y0-H*(1-q[j]/315)
   if(live)c.lineTo(x,y);else c.moveTo(x,y)
   live=true
 }
 stroke(color,width)
}
function axes(t,sq){
 const a=E(t,3780.35,3783.34)
 const xx=mix(187.5,X,a),yy=mix(706.5,Y0,a)
 const inPlace=E(t,3779.46,3780.36)
 along(xx,yy,xx+mix(661,w,a),yy,1,W,3.53,inPlace)
 along(xx,yy,xx,yy-mix(661,H,a),1,W,3.53,inPlace)
 for(let j=0;j<=10;j++){
   const x=X+j*w/10
   const v=E(t,3781.45+.132*j,3782.49+.124*j)
   along(x,Y0,x,Y0+11,v,W,3.43)
   mark('eScale'+j*200,x,Y0+48,37,t,3781.69+.132*j,3782.71+.128*j)
 }
 for(let i of [0,1]){
   const u=i?E(sq,.53,1):1-E(sq,0,.46)
   if(!u)continue
   const n=i?5:6
   for(let j=0;j<=n;j++){
     const y=Y0-j*H/n
     along(X,y,X-11,y,E(t,3781.53+.203*j,3782.18+.203*j),W,3.2,u)
     mark('eScale'+(i?2*j:j-3),X-52,y,39,t,3781.63+.197*j,3782.4+.197*j,u)
   }
 }
 mark('eX',X+7,Y0-H-64,66,t,3783.25,3785.21)
 mark('eSq',X+27,Y0-H-92,39,t,3808.25,3808.95)
}
function picture(t){
 let first=1-E(t,3779.01,3780.51)
 const left=P.frame(518,376,661),right=P.frame(1430,376,661)
 if(first>.001)scope(first,()=>{
   P.axes(left);P.contour(left,1,G);A.gibbs(left)
   B.full(right)
   project(t,left,M.g.flat(),saffron)
   project(t,right,M.red,red)
 })
 const k=E(t,3779.67,3782.84)
 const hidden=E(t,3792.83,3793.66)-E(t,3796.7,3797.59)+E(t,3816.57,3817.91)-E(t,3820.47,3821.74)
 const a=E(t,3780.05,3781.68)-E(t,3793.68,3794.66)+E(t,3806.51,3807.89)-E(t,3817.36,3818.7)
 letters(B.methods[0],518,829,57,rgb(O,saffron,k),1,0,1,1-hidden)
 letters(B.methods[1],1430,829,56,rgb(R,red,k),1,0,1,1-a)
 if(t<3779.46)return
 const p=E(t,3806.56,3808.54)
 axes(t,p)
 scope((1-p)*(1-a),()=>trace(T.adler,t,3793.55,3796.88,red,3.55))
 scope((1-p)*(1-hidden),()=>trace(T.ordinary,t,3784.67,3790.93,saffron,3.64))
 if(t>3807.56){
   scope(1-a,()=>trace(T.adlerSq,t,3817.49,3821.39,red,3.5))
   scope(1-hidden,()=>trace(T.ordinarySq,t,3807.92,3812.09,saffron,3.55))
 }
 slant(518,873,262,t,3792.27,3792.97,saffron,win(t,3792.29,3793.53,.36),3.21)
 slant(1430,873,501,t,3802.86,3804.12,red,win(t,3802.75,3806.82,.67),3.22)
 slant(1430,873,501,t,3826.53,3827.7,red,win(t,3826.32,3830.85,.76),3.2)
}
function scene(t){
 const compress=E(t,3829.16,3831.55)
 if(t<3833.63)scope(1-E(t,3831.94,3833.55),()=>slip(960,440+256*compress,1-.609*compress,()=>picture(t)))
 if(t>3830.18){
   const cut=E(t,3831.46,3832.73)
   c.save()
   c.beginPath();c.rect(0,0,1920,482+370*E(t,3832.9,3834.94));c.clip()
   scope(cut,()=>A.board(t));c.restore()
   const u=win(t,3836.84,3843.12,.9)
   slant(1548,781,266,t,3836.91,3838.19,Y,u)
   // He jokes about being "far more interesting" himself. No character
   // or fictional answer is added to the chalk diagram.
   const v=win(t,3842.56,3852.31,1.64)
   scope(v,()=>local(408,821,.82,()=>hand('interesting',0,0,1,t,3842.59,3844.18,Y,5.32),-.06))
 }
}
module.exports={data,scene}
