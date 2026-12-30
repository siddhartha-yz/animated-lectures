const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
// L14 pp. 5–8. Always colour P and Q by their role, even when their
// positions are exchanged. The four heights share a common vertical unit.
async function init(){
 await load({
  akD:[math`D_{\mathrm{KL}}(`,C],akd:['D(',C],akpar:[math`\Vert`,C],akr:[')',C],akP:['P',R],akQ:['Q',G],
  akL:math`\log`,akSum:math`\sum`,ak0:'0',akge:math`\geq`,akgt:'>',aklt:'<',akq:[math`\frac14`,G],
  akp:[math`\simeq\frac13`,R],ake:[math`\epsilon`,R],akzz:math`\geq 0`,akqm:['?',Y],
  akD0:[math`D_{\mathrm{KL}}`,C],akcond:math`\Longrightarrow`
 })
}
function sym(q,full=true){
 return [q?'akQ':'akP',q?'akP':'akQ',q?(full?'aQx':'akQ'):(full?'aP':'akP'),q?(full?'aP':'akP'):(full?'aQx':'akQ')]
}
function head(t,q,x,y,s,a=-2,b=-1,short=false){
 const A=sym(q)
 const keys=[short?'akd':'akD',A[0],'akpar',A[1],'akr']
 return row(t,x,y,s,keys.map((k,i)=>[k,a+(b-a)*i*.166,a+(b-a)*(.335+i*.166),[0,.03,.12,.1,.05][i]]))
}
function ratio(t,q,x,y,s,full=true,t0=-2,t1=-1){
 const [,,a,b]=sym(q,full),dur=t1-t0
 at(a,x,y-.704*s,s,t,t0,t0+dur*.47)
 const w=(full?1.158:.539)*s
 rule(t,x-w,y,x+w,y,t0+.383*dur,t0+.585*dur,W,Math.max(2.4,s*.05))
 at(b,x,y+.712*s,s,t,t0+dur*.51,t1)
}
function sum(t,q,x,y,s,full=true,t0=-2,t1=-1,highlight=0){
 const [,,a]=sym(q,full),d=t1-t0
 const r=row(t,x,y,s,[[full?'aSum':'akSum',t0,t0+.234*d],[a,t0+.13*d,t0+.411*d,.15],['akL',t0+.35*d,t0+.59*d,.24]],.1,0)
 const end=r[2].r+(full?1.41:.816)*s
 ratio(t,q,end,y,s,full,t0+.51*d,t1)
 if(highlight)under(t,r[0],-2,-1,Y,full?1.38:1.01,highlight)
 return {r,end:end+s*(full?1.16:.54)}
}
function discrete(t,alpha=1){
 // In the talk three 1/3's are leading-order values as epsilon approaches 0.
 // The tiny last bar is intentionally unscaled in its label, not a stated value.
 scope(alpha,()=>{
  for(let i=0;i<2;i++){
   const col=i?G:R,y=i?763:370,lo=i?300.18:287.58,b=i?302:290.27
   const x0=138,w=148,h=524
   at(i?'akQ':'akP',101,y-97,59,t,lo,lo+1.38)
   rule(t,x0,y,x0+4*w+22,y,lo+.59,b,W,3.1,1,13)
   const eps=.0114-.0094*E(t,377.35,380.93)
   for(let j=0;j<4;j++){
    const a=(i?302.26:291.18)+j*(i?.31:.86),x=x0+w*j
    const height=h*(i?.25:j===3?eps:(1-eps)/3)
    const u=E(t,a,a+1.09)
    if(u<.0002)continue
    box(x+2,y-height*u,w-4,height*u,col,.17)
    ink('M'+x+' '+y+'v-'+height+'h'+w+'v'+height,col,4,u)
    const tag=i?'akq':j===3?'ake':'akp'
    at(tag,x+w/2,y-height-62,i?57:j===3?62:48,t,a+.16,a+1.09)
   }
   if(i){
    const u=win(t,372.44,385.62,1.44)
    wrap(t,x0+3.5*w,448,w+9,712,373.46,375.64,Y,u,3.2)
   }
  }
 })
}
function sign(t,x,y,s){
 const time=E(t,334.2,337.37)
 scope(time*(1-E(t,353.24,356.21)),()=>{
  at('akgt',x,y-70,s,t,338.41,339.67)
  at('aklt',x,y+70,s,t,340.24,341.13)
  at('akqm',x,y+213,s,t,341.21,342.38,1-E(t,345.14,346.82))
  underline(t,x,y-16,89,346.59,348.9,G,5.6)
 })
 scope(E(t,354.64,356.64),()=>{
  at('akgt',x,y,s)
  ink('M'+(x+64)+' '+(y-73)+'l13 19l32 -49',G,5,E(t,355.67,357.24))
 })
}
function eqs(t){
 const start=E(t,210.8,217.55)
 const sh=E(t,279.92,286.54),votes=E(t,325.58,330.21)
 const x=mix(960,1316,sh),y=440,sk=mix(1,.701,sh)
 const col=win(t,251,261.06,1.79)
 const read=E(t,218.26,224.55)
 for(let i=0;i<2;i++){
  const q=i===0
  const y0=y+(i?1:-1)*(156+17*sh)-72*win(t,234.24,279.99,3.88)
  const begin=i?222.25:219.46
  const nx=mix(733+554*i,488,read)
  const X=x+sk*(nx-960),Y0=y0
  head(t,q,mix(X,1098+455*i,votes),mix(Y0,418,votes),mix(80*sk,65,votes),begin,begin+3.75)
  scope(1-E(votes,.0,.31),()=>{
   at('aEq',x-207*sk,y0,80*sk,t,begin+3.5,begin+4.82)
   sum(t,q,x-110*sk,y0,79*sk,true,i?229.13:225.13,i?231.93:229.28,col)
  })
 }
 scope(E(t,235.44,238.57)*(1-E(t,249.41,252.76)),()=>{
  row(t,960,753,74,[['akP',236.14,237.52],['aEq',237.32,238.18],['akQ',237.96,238.82],['akcond',238.55,239.75,.52],['akD0',238.86,239.9,.31],['aEq',239.56,240.27,.15],['ak0',239.88,240.67,.15]],.2)
  for(let i=0;i<2;i++)at('akzz',1707,i?524:212,64,t,241.04+i*.4,242.76+i*.4)
 })
 scope(1-E(t,276.79,280.08),()=>{
  const l=layout(960,758,66,[['aSum',267.41,269.2],['aPhi',269.09,270.99],['aP',270.91,272.62]],.165)
  paint(t,l);at('aAsk',l[2].r+58,758,67,t,272.77,274.33)
  for(let i=0;i<2;i++)at('akqm',1691,i?525:212,66,t,274.1+i*.25,276.15+i*.25)
 })
 if(sh){
  if(t<358)discrete(t)
  for(let i=0;i<2;i++){
   const u=win(t,i?315.39:313.77,i?320:317.75,1.02)
   underline(t,x-329,y+(i?1:-1)*173+54,310,313.95+i*1.55,315.27+i*1.55,Y,4.7,u)
   underline(t,1098+455*i,475,273,331.05+i*1.7,332.65+i*1.7,i?R:G,4.7,1-E(t,335.8,338.4))
  }
  at('aAsk',1316,441,70,t,316.64,318.53,1-E(t,325.78,327.91))
  sign(t,1326,418,68)
 }
}
function draw(t){
 scope(1-E(t,218.05,222.6),()=>{
   const a=E(t,209.07,214.21)
   letters('How close',1372-439*a,288+113*a,75,W,t,207.4,209.3)
   at('akqm',1588-419*a,283+118*a,81,t,209.04,210.21)
   const l=row(t,1354-419*a,470+89*a,84,[['akQ',209.46,210.28],['akP',210.24,211.46,1.62]])
   rule(t,l[0].r+23,l[0].y,l[1].l-21,l[1].y,210.16,211.67,C,4,1,17)
   rule(t,l[1].l-21,l[1].y,l[0].r+23,l[0].y,211.29,212.77,C,4,1,17)
 })
 scope(1-E(t,358.61,361.87),()=>eqs(t))
}
module.exports={init,draw,head,sum,ratio,discrete}
