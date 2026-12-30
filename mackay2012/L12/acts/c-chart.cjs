// Coordinate system of the dark laboratory projections, pp. 25–43.
const {c,scope,W,C,R,G,V,Y,T,K,M,mix,E,ramp,clamp,along,line,mark,row,letters,load,stroke,disk}=require('./ink.cjs')
const {box,P,Q,phi,axis,trace,stem}=require('./density.cjs')
async function init(){
 const list={
  xLab:['x',W],pLab:[M`P^*(x)`,R],pNo:[M`P(x)`,R],phiLab:[M`\phi(x)`,C],
  qLab:[M`Q(x)`,G],qSLab:[M`Q^*(x)`,G],qQ:['Q',G],qS:[M`Q^*`,G],
  eLab:[M`\hat\Phi`,V],pHat:[M`\Phi`,V],cX:['x',Y]
 }
 for(const v of [-4,-2,0,.5,1,1.5,2,2.5,3,3.5,4,5,10,15,20,25,30,35,40,45,50])list['v'+v]=String(v)
 await load(list)
}
function scale(t,m,opt={}){
 const {v=0,u=1,sy=1,step=.5,ticks=[-4,-2,0,2,4],baseline=0,yOffset=48,xSize=38,ySize=38,
     axisCol=W,width=3,hasX=true,hasY=true,axp=1,top=m.top,grid=true,offset=0,baselineOn=true}=opt
 const {a,b,X,Y,y}=m
 const p=ramp(t,v,u),px=E(p,0,.78),py=E(p,.15,.9)
 if(baselineOn)along(X(a),Y(baseline),X(b)+23,Y(baseline),px,axisCol,width,1,14)
 scope(sy,()=>{
   along(X(a),Y(baseline),X(a),Y(top)-17,py,axisCol,width,1,14)
   if(hasY&&grid)for(let j=0;j<=top+.01;j+=step){
     const yy=Y(j),k=.26+.43*j/top
     along(X(a),yy,X(a)-11,yy,E(p,k,k+.14),axisCol,width*.83)
     mark('v'+j,X(a)-53,yy,ySize,p,k,k+.26)
   }
 })
 if(grid)for(const j of ticks){
   const xx=X(j),k=.12+.54*(j-a)/(b-a)
   along(xx,Y(baseline),xx,Y(baseline)+11,E(p,k,k+.17),axisCol,width*.85)
   mark('v'+j,xx,Y(baseline)+yOffset,xSize,p,k,k+.32)
 }
 if(hasX)mark('xLab',X(b)+54,Y(baseline)-2,xSize*1.29,p,.67,.99)
}
function asterisk(x,y,r=10.6,col=Y,p=1,width=3){
 if(p<.001)return
 const len=r*p
 c.beginPath()
 for(let i=0;i<4;i++){
    const theta=i*Math.PI/4,u=Math.cos(theta)*len,v=Math.sin(theta)*len
    c.moveTo(x-u,y-v)
    c.lineTo(x+u,y+v)
 }
 stroke(col,width,p)
}
function projection(m,xs,y=m.y+23,r=10.6,col=Y,width=3.2){
 for(const v of xs){
   const [x,p=1]=Array.isArray(v)?v:[v]
   asterisk(m.X(x),y,r,col,p,width)
 }
}
function lineplot(m,points,p=1,col=V,w=5.5){
 if(points.length===0||p<=.0001)return
 const {X,Y}=m,b=p*points.length
 const a=Math.max(1,Math.floor(b)),i=Math.min(points.length-1,a-1)
 c.beginPath();c.moveTo(X(1),Y(points[0]))
 for(let j=1;j<=i;j++)c.lineTo(X(j+1),Y(points[j]))
 if(i+1<points.length && b>1)c.lineTo(X(b),Y(mix(points[i],points[i+1],b-a)))
 stroke(col,w)
 disk(X(i===points.length-1?i+1:Math.max(1,b)),Y(i===points.length-1?points[i]:mix(points[i],points[i+1],clamp(b-a))),w*.69*clamp(b),col,1)
}
function estimates(t,m,values,opt={}){
 const {a=0,b=1,p=1,name=true,y0=0,xTitle=28,text='number of samples',font=39,step=1,
   ticks=[0,10,20,30,40,50],xLabel=true,cap=m.top,axis=true,col=V,alpha=1}=opt
 if(axis)scale(t,m,{v:a,u:b,step,ticks,xSize:34,ySize:35,yOffset:38,hasX:false,top:cap,baseline:y0,width:2.6})
 if(name)mark('eLab',m.X(3.5),m.Y(cap*.82),51,t,a+.41*(b-a),b)
 if(xLabel)letters(text,m.X(xTitle),m.Y(cap*.83),font,W,t,a+.15*(b-a),b,1)
 scope(alpha,()=>lineplot(m,values,p,col,5.1))
}
module.exports={init,scale,asterisk,projection,lineplot,estimates}
