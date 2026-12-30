const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
const A=require('./d-wells.cjs')
async function init(){
 await load({pd1:[math`q_1`,C],pd2:[math`q_2`,V],pd1s:[math`q_1^{*}`,C],pd2s:[math`q_2^{*}`,V],
 pdA:[math`q_1^*`,W],pdB:[math`q_2^*`,W],pdComma:',',pdH:math`\tfrac12`,pdB4:[math`\beta=0.4`,Y],pdB2:[math`\beta=2`,Y]})
}
// This view is also the top of the 3D box. Change scale with the same square.
function square(t,x,y,size,b,hot,style={}){
 const {label=1,levels=0,spot=1,pen=3.5,tick=true,live=false,mark=b}=style
 const project=(u,v)=>[x+(u-.5)*size,y+(.5-v)*size]
 const l=x-size/2,r=l+size,bot=y+size/2,top=y-size/2
 const a=hot?2165.09:2151.54,st=hot?2187.07:2156.62
 const f=size/500
 if(levels>0)scope(levels,()=>A.levels(b,project,1.25*f))
 for(const [i,p] of [[0,[l,bot,l,top,V]],[1,[l,bot,r,bot,C]],[2,[l,top,r,top,W]],[3,[r,top,r,bot,W]]]){
  const u=a+i*(hot?.56:.59)
  rule(t,...p.slice(0,4),u,u+.733,p[4],pen,.93)
 }
 if(!hot){
  dot('dAxis1',r+48*f,bot+17*f,51*f,t,2154.16,2155.43,label)
  dot('dAxis2',l-53*f,top-8*f,51*f,t,2155.08,2156.14,label)
 }
 if(tick&&hot){
  rule(t,l,y,r,y,2187.19,2188.21,W,2,.72)
  rule(t,x,bot,x,top,2188.37,2189.8,W,2,.72)
  dot('pdH',l-47*f,y,53*f,t,2188.11,2189.03)
  dot('pdH',x,bot+49*f,53*f,t,2189.27,2190.16)
 }
 const pre=hot?2184.65:2161.79
 if(live)A.value(t,x-94*f,bot+100*f,b,51*f,pre)
 else dot(hot?'pdB4':'pdB2',x,bot+115*f,56*f,t,pre,pre+1.38,label)
 if(spot>0){
  if(live)A.minima(b,project,t,spot,f)
  else for(const side of hot?[0]:[1,-1]){
   const q=.5+side*(A.best(mark)-.5),a=hot?2191.59:(side<0?2156.76:2157.86)
   const [u,v]=project(q,q)
   disk(u,v,10.8*f,P,E(t,a,a+.65)*spot)
   ring(u,v,23*f,P,4*f,spot,E(t,a+.18,a+.99))
  }
 }
 return project
}
const rootPath=[]
for(let i=0;i<=249;i++){
 const v=1+Math.pow(i/249,2)*1.14
 rootPath.push([v,A.best(v)])
}
function pitch(t,cx,cy,s=1,opt={}){
 const {b=null,em=0,name=0,reveal=true,showStar=true}=opt
 const x=cx-359*s,y=cy+8*s,h=494*s,unit=343*s
 const X=v=>x+unit*v,Yq=m=>y-h*(m-.5)
 const base=2200.54
 rule(t,x,y+.62*h,x,y-.62*h,base,2202.12,W,3.7*s)
 rule(t,x-38*s,y,X(2.29),y,2202.32,2203.81,W,3.5*s,1,18*s)
 // Ticks placed as they are added on the board. q* comes later.
 dot(opt.axisBeta||'dBA',X(2.25),y+73*s,60*s,t,2203.54,2204.44)
 for(const [v,k,a] of [[.4,'dHot',2204.68],[2,'dCold',2206.56],[1,'dOne',2208.23]]){
  rule(t,X(v),y-12*s,X(v),y+13*s,a,a+.36,W,3.38*s)
  dot(k,X(v)-(v===1?37*s*E(t,2277.11,2278.87):0),y+57*s,49*s,t,a+.25,a+1.08)
 }
 if(showStar){
  dot('pd1',x-39*s,y-353*s,58*s,t,2251.28,2252.53)
  dot('pd2',x+81*s,y-353*s,58*s,t,2252.71,2254.16)
  dot('pdComma',x+24*s,y-333*s,48*s,t,2252.55,2252.91)
  for(let i of [0,1])dot('dStar',x+(-7+i*120)*s,y-380*s,56*s,t,2255.2+i*1.12,2256.08+i*1.29)
 }
 const xx=X(1)
 dot('pdH',x-49*s,y+2*s,69*s,t,2267.28,2271.78)
 rule(t,x,y,xx,y,2273.16,2278.69,G,6.4*s)
 for(const side of [1,-1]){
  const v=side===1?E(t,2279.07,2284.83):E(t,2281.36,2283.9)
  // Draw the chalk fork in increasing arc length near the singular slope.
  c.save();c.strokeStyle=G;c.lineCap='round';c.lineJoin='round';c.lineWidth=5.87*s
  c.beginPath();c.moveTo(xx,y)
  for(let i=0;i<=249*v;i++){
   const [beta,m]=rootPath[i]
   c.lineTo(X(beta),Yq(.5+side*(m-.5)))
  }
  c.stroke();c.restore()
 }
 if(em>0)ring(xx,y,29*s,Y,4.35*s,em)
 if(b!==null){
  const v=A.best(b)
  rule(t,X(b),Yq(-.015),X(b),Yq(1.025),0,1,Y,3.39*s,reveal===true?.75:reveal*.75)
  for(const q of v===.5?[v]:[v,1-v]){
   disk(X(b),Yq(q),13.4*s,'#000',reveal===true?1:reveal)
   disk(X(b),Yq(q),9.6*s,P,reveal===true?1:reveal)
  }
 }
 if(name){
  // Slant and downward arrow follow drawing 53.
  const a=2440.58
  local(xx+114*s,y-243*s,s,()=>{
   letters('Bifurcation',0,-22,53,Y,t,a,a+2.53,name)
  },-.414)
  rule(t,xx-35*s,y-176*s,xx-6*s,y-25*s,2443.02,2444.33,Y,4.24*s,name,17*s)
 }
 return {x,y,xx,X,Yq}
}
module.exports={init,pitch,square}
