// pp.73 and 75. Coordinates measured on the blackboard, not a code generated
// from a random seed. The sketch on p.75 has 20 columns, three ticks apiece.
const {c,W,C,T,Y,G,V,R,B,scope,load,mark,E,win,mix,ramp,rgb,clamp,along,fly,
       curve,line,letters,ink,slant,M,layout,paint,move,geom,local,hand}=require('./ink.cjs')
const {orange,chalk}=require('./g-law.cjs')
const spots=[
 [138,201],[271,182],[381,206],[585,122],
 [159,318],[210,328],[267,344],[436,302],[514,277],
 [165,481],[208,486],[339,443],[488,436],[588,380],
 [129,557],[401,525],[459,514],[600,530]
]
const columns=[
 [222,348,499],[275,382,560],[168,299,473],[292,428,597],[175,302,451],
 [272,404,539],[303,376,509],[145,284,399],[259,361,496],[213,318,463],
 [173,291,424],[314,416,561],[191,317,512],[200,358,497],[144,400,528],
 [282,420,600],[128,277,451],[190,335,486],[297,430,548],[134,330,452]
]
async function init(){
 await load({hmH:['H',C],hm1:['1',C],hmD:['1',G],hmA:['1',Y],hmP:['1',W]})
 if(columns.length!==20||columns.some(q=>q.length!==3))throw Error('LDPC sketch')
}
function bracket(x,y,w,h,p,col=W){
 if(p<=0)return
 const l=x-w*.5,r=x+w*.5,u=y-h*.5,v=y+h*.5,q=w*.052
 for(let [a,k]of [[l,1],[r,-1]]){
   const path='M '+(a+q*k)+' '+u+' H '+a+' V '+v+' H '+(a+q*k)
   ink(path,col,Math.max(3.7,.00436*w),p)
 }
}
function head(x,y,w,h,t,a,b,base=0,p=1){
 const s=clamp(w/1080)*54+35
 const x0=x-w*.5
 mark('hmH',x0-1.82*s,y,s,t,a,a+(b-a)*.312,p)
 mark('gEq',x0-.662*s,y,s*.917,t,a+.16*(b-a),a+.405*(b-a),p)
 bracket(x,y,w,h,E(t,a+.32*(b-a),b),base?chalk:W)
}
function generators(t,x,y,w,h,start=5353.58,opts={}){
 const {left=0,right=0}=opts
 head(x,y,w,h,t,start,start+3.56)
 const sz=.085*h
 const u=1+right*.117
 for(let i=0;i<8;i++){
   let xx=x+w*(.095+.0509*i),yy=y+h*(-.407+.1162*i)
   let a=start+4.83+i*.211
   mark('hmD',xx,yy,sz*u,t,a,a+.39)
 }
 for(let [i,p]of [[1,[.176,.182]],[0,[.367,-.193]]]){
   const a=start+5.74+i*.313
   const [X,Y0]=[x+w*p[0],y+h*p[1]]
   const r=.139*h
   ink('M '+(X-8)+' '+(Y0-r)+' c '+(-1.41*r)+' 0 '+(-1.02*r)+' '+(2.1*r)+' '+r*.18+' '+(2*r)+
       ' C '+(X+r*1.325)+' '+(Y0+r*.964)+' '+(X+r*1.206)+' '+(Y0-r)+' '+(X+6)+' '+(Y0-r),rgb(chalk,G,right),3.66,E(t,a,a+.642))
 }
 const rev=1+left*.145
 for(let [i,[p,q]]of spots.entries()){
   const xx=x+w*((p-54)/1054-.5)
   const top=145-88*(p-54)/1054
   const yy=y+h*((q-top)/515-.5)
   const a=start+7.39+i*.141
   mark('hm1',xx,yy,sz*rev,t,a,a+.609)
 }
 if(left>0)slant(x-w*.187,y+h*.543,w*.49,t,-2,-1,C,left,4.1)
 if(right>0)slant(x+w*.27,y+h*.543,w*.365,t,-2,-1,G,right,4.1)
}
function sparse(t,x,y,w,h,start=5545.95,opts={}){
 // All coordinates remain in their actual vertical order. A single
 // common horizontal spacing makes the third tick unambiguous.
 const {trace=0,read=-1,peek=0,label=1}=opts
 if(label)head(x,y,w,h,t,start,start+1.84,0,label)
 else bracket(x,y,w,h,E(t,start,start+1.84))
 for(let [i,ys]of columns.entries()){
  const a=start+1.46+i*.131
  const x1=x+(i-9.5)*w/21.58
  const hot=read===i?peek:0
  const flash=win(t,5549.37+i*.112,5550.18+i*.112,.318)
  const k=Math.max(hot,trace*flash)
  if(k>.001)scope(.19*k,()=>{c.fillStyle=Y;c.fillRect(x1-w*.0197,y-h*.482,w*.0394,h*.964)})
  for(let [j,v]of ys.entries()){
   const ay=(v-(107-i*2.41))/551-.5
   const ty=y+h*ay
   const size=h*.081*(1+.164*k)
   mark('hm1',x1,ty,size,t,a+j*.16,a+.451+j*.16,1-.79*k)
   if(k>.001)mark('hmA',x1,ty,size,t,a+j*.16,a+.451+j*.16,k)
  }
 }
}
// Only two letters in the photographed questions are not in the shared chalk hand.
const widths={a:51,b:48,c:45,d:52,e:48,f:40,g:49,h:50,i:24,l:30,m:73,n:50,o:46,p:50,r:39,s:43,t:38,u:52,w:68,' ':25,'-':36,'?':42}
function cursive(t,word,x,y,k,a,b,col=W){
 if(t<=a)return
 const width=[...word].reduce((a,z)=>a+widths[z]+4,0)
 if(!Number.isFinite(width))throw Error('hand '+word)
 let j=0
 const p=ramp(t,a,b)
 const shape={
  b:'M19 4 Q10 32 5 71 C10 43 34 19 39 40 C44 59 19 90 8 70 Q18 62 44 68',
  c:'M36 43 C39 27 14 29 7 53 Q-2 89 42 67',
  '-':'M3 55 L32 50',
  '?':'M7 21 C2 6 42 -6 37 20 C32 38 15 36 16 54 M14 72 l 0 2'
 }
 for(let z of word){
   const w=widths[z],pos=x+k*(j-width*.5)
   if(p*width<=j)break
   if(shape[z])local(pos,y-45*k,k,()=>ink(shape[z],col,6.06,clamp((p*width-j)/w)))
   else hand(z,pos+w*k*.5,y,k,t,mix(a,b,j/width),mix(a,b,(j+w)/width),col,6.06)
   j+=w+4
 }
}
module.exports={init,bracket,generators,sparse,cursive}
