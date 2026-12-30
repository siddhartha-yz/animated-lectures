const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
const {groups,centres}=require('./points.cjs')
const colors=[C,G,B,O],left={align:'left'}
async function init(){
 const d={ksK:['K',Y],ksD:[math`\dfrac{\mathrm d}{\mathrm dx}`,C]}
 for(let k=0;k<=10;k++)d['ks'+k]=String(k)
 await load(d)
}
function mark(j,x,y,col,q=1,r=7.5){
 if(q<.002)return
 local(x,y,1,()=>{
  if(j<2){
   line(-r,0,mix(-r,r,clamp(q*1.6)),0,col,3.3)
   if(q>.36)line(0,-r,0,mix(-r,r,clamp((q-.36)*1.57)),col,3.3)
  }else{
   ink('M '+(-r)+' '+(-r)+' h '+(2*r)+' v '+(2*r)+' h '+(-2*r)+' Z',col,3.3,q)
  }
 },(j===0||j===3)?Math.PI/4:0)
}
function plot(t){
 const x=160,y=780,unit=77
 const a=E(t,616.28,618)
 const clear=E(t,665.84,676.38)
 const k=win(t,621.98,631.06,1.45)
 scope(1-clear,()=>{
  rule(t,x,y,x+10*unit,y,615.24,617.94,W,3.2)
  rule(t,x,y,x,y-9*unit,615.21,617.86,W,3.2)
  for(let j=0;j<=10;j+=2){
   const X=x+j*unit,Yi=y-j*unit
   const start=617.78+j*.067
   rule(t,X,y,X,y+12,start,start+.27,W,2.55)
   at('ks'+j,X,y+46,37,t,start,start+.96)
   if(j>0&&j<=8){
    rule(t,x,Yi,x-11,Yi,start,start+.31,W,2.55)
    at('ks'+j,x-43,Yi,37,t,start,start+.96)
   }
  }
 })
 const X=v=>x+v*unit,Yi=v=>y-v*unit
 for(let j=0;j<4;j++){
  const col=colors[j]
  for(let [i,[u,v]] of groups[j].entries()){
   const start=616.05+.33*j+.095*i
   const z=E(t,664.02+(9-v)*.67+j*.58,668.13+(9-v)*.67+j*.58)
   scope(1-z,()=>mark(j,X(u),Yi(v),col,E(t,start,start+.76)))
  }
  const [dx,dy]=centres[j],a=619.65+j*.31
  const bb=E(t,a,a+1.07),out=E(t,663.34+j*.9,666.7+j*.9)
  scope(bb*(1-out),()=>{
    const r=win(t,625.55+j*.8,627.78+j*.8,.66)
    disk(X(dx),Yi(dy),5.7+r*2,W)
    ring(X(dx),Yi(dy),18+4*r,col,3.3+r*1.3,1,bb)
  })
 }
}
function terms(t){
 const d=E(t,639.16,645.52)
 const out=1-E(t,646.01,648.94)
 const x=1122
 const a=E(t,621.65,624.42)*(1-E(t,627.54,630.52))
 scope(out,()=>{
  dot('ksK',x,257,99+22*a,t,618.66,619.88)
  letters('means',x+94,260,87,W,t,619.67,620.75,1,left)
  letters('clustering',x-36,375,86,C,t,620.47,621.84,1,left)
  underline(t,x,327,97,622.62,623.82,Y,4.4,a)
  const w=win(t,625.34,632,1)
  letters('number of means',x-34,536,64,Y,t,625.57,629.3,w,left)
  // His joke about a name for calculus.
  const v=win(t,631.48,641.45,1.33)
  letters('calculus',x-25,600,68,W,t,631.58,634.25,v,left)
  rule(t,1388,600,1525,600,634.3,635.57,Y,4.4,v,17)
  at('ksD',1652,600,77,t,634.68,636.88,v)
 })
}
function terminal(t){
 // Actual Octave session and the first three choices from the projected DEMO menu.
 const m=E(t,659.41,664.98)
 const keep=1-E(t,669.96,675.37)
 scope(keep,()=>{
  letters('octave',1116,195,66,C,t,647.96,649.11,1-m,left)
  letters('DEMO',1387,195,69,Y,t,650.15,651.34,1-m,left)
  for(let j=0;j<3;j++){
   const a=651.14+j*.34
   const y=366+j*114
   const p=j===0?1-E(t,663.95,666.64):1-E(t,661.43+j,664.14+j)
   dot('ks'+(j+1),1131,y,57,t,a,a+.47,p)
   letters(['select data points','view data points','run K means'][j],1210,y,61,j?W:G,t,a+.12,a+1.31,p,left)
  }
 })
}
function draw(t){
 if(t<=676.38){
   c.save();c.beginPath();c.rect(0,0,1920,882);c.clip()
   c.translate(0,888*(1-E(t,615.56,618.94)))
   plot(t);c.restore()
 }
 if(t<649)terms(t)
 if(t>=647.96&&t<675.37)terminal(t)
}
module.exports={init,draw,plot,mark,colors}
