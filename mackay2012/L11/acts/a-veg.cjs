const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
// 18: measured variables for an automatic vegetable sorter. The spirals
// follow the chalk (right first). No invented colour ↔ class assignments.
async function init(){
 await load({vx1:['x_1',C],vx2:['x_2',G],vR:[math`\mathbb{R}`,V],vx:['x',W],vin:math`\in`,
   vw:[math`600\,\mathrm{nm}`,Y]})
}
function spud(t,a){
 const p=E(t,a,a+1.51)
 ink('M -114 22 Q -124 -4 -105 -42 C -83 -86 -27 -86 2 -70 C 40 -50 65 -80 97 -46 C 128 -11 108 43 69 61 Q 50 75 7 74 C -30 73 -94 72 -114 22 Z','#F2C67D',5.6,p)
 for(const [i,[x,y,r]] of [[-74,-19,1],[-35,29,.7],[3,-31,.8],[61,11,1.1],[22,41,.6],[65,-37,.7]].entries()){
   local(x,y,r,()=>ink('M -6 3 Q -4 -6 6 -2',O,5.1,E(t,a+.83+.12*i,a+1.31+.12*i)))
 }
}
function carrot(t,a){
 ink('M -37 -71 C -52 -53 -28 19 -4 97 Q 1 112 7 96 C 36 7 54 -55 37 -70 Q 9 -92 -37 -71 Z',O,5.8,E(t,a,a+1.39))
 for(let j=0;j<4;j++){
   const y=-42+j*32,d=j%2?1:-1
   local(d*(40-j*6),y,1,()=>ink('M 0 0 q '+(-d*8)+' -3 '+(-d*(18-j))+' 0',O,4.6,E(t,a+.79+.12*j,a+1.26+.12*j)))
 }
 for(const [i,ang] of [-.64,0,.68].entries()){
   local(0,-84,i===1?1.05:.81,()=>ink('M 0 2 Q -28 -25 0 -68 Q 22 -35 0 2 Z',G,5.2,E(t,a+.87+.18*i,a+1.43+.18*i)),ang)
 }
}
function spiral(x,y,w,h,angle,t,a,b){
 const p=clamp((t-a)/(b-a))
 if(!p)return
 local(x,y,1,()=>{
   const end=p*5.72*Math.PI
   c.beginPath()
   for(let j=0;j<=Math.ceil(300*p);j++){
     const phi=Math.min(end,5.72*Math.PI*j/300)
     const u=mix(1,.12,phi/(5.72*Math.PI))
     c[j?'lineTo':'moveTo'](w*Math.cos(-phi)*u,h*Math.sin(-phi)*u)
   }
   stroke(T,4.4)
 },angle)
}
function draw(t){
 // Leave the professor time to rub out the old work.
 const d=E(t,674.68,679.25),g=E(t,681.05,684.71)
 const cl=1-E(t,680.16,686.95)
 if(cl>.001){
   const x=1322-d*348
   scope(cl,()=>{
    letters('real-valued data',x,338,75,W,t,666.87,670.23)
    row(t,x,487,92,[['vx',669.24,670.37],['vin',670.95,671.65],['vR',671.74,673.15]],.26)
   })
 }
 // The two observed attributes are named as he writes them; no numeric samples.
 scope(1-E(t,689.35,693.9),()=>{
  letters('vegetable sorting',962,763,68,G,t,677.35,681.48)
 })
 const X=611,Y0=632
 rule(t,471,Y0,1564,Y0,683.48,686.43,W,4.25,1,19)
 rule(t,X,724,X,74,685.44,687.49,W,4.2,1,19)
 at('vx1',1514,701,79,t,687.27,688.98)
 at('vx2',521,117,79,t,688.97,690.71)
 underline(t,1516,749,91,697.67,698.09,C,4.4,win(t,697.61,700.36,.42))
 underline(t,520,166,91,698.15,698.74,G,4.4,win(t,698.09,700.87,.51))
 letters('reflectance at',1030,793,62,C,t,708.65,712.76)
 at('vw',1381,797,62,t,711.18,715.11)
 letters('ellipticity',340,230,62,G,t,717.12,721.45)
 // Keep the vegetable drawings clear of the chalk loops. Their relative
 // positions are not point observations. Neither is attached to a cluster.
 local(282,503,.91,()=>carrot(t,723.32),.4)
 local(1683,268,.88,()=>spud(t,725.31),-.2)
 spiral(1194,489,239,96,-.34,t,723.38,725.23)
 spiral(848,292,194,81,-1.26,t,725.51,727.82)
}
module.exports={init,draw,carrot,spud,spiral}
