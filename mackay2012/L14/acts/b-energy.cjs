const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
// Marks follow the two actual circles in the film, not the order in the PDF.
const earlier=require('./a.cjs'),O1=require('./a-objective.cjs')
async function init(){
 await earlier.init()
 await load({bf:[math`\widetilde F(\theta)`,C],bln:math`\ln`,b1:['1',G],
 bq:[math`Q_{\theta}(x)`,G],blogz:math`\log Z`,btheta:[math`\theta`,G],bminuslog:math`-\log Z`})
}
function circle(t,x,y,w,h,a,b,col){
 local(x,y,1,()=>{
  ink('M 0 '+h+' C '+(-w*1.41)+' '+h+' '+(-w*1.22)+' '+(-h)+' 0 '+(-h)+' S '+(w*1.36)+' '+h+' 0 '+h,col,4,E(t,a,b))
 },-.042)
}
function rearrange(t){
 const k=E(t,755.43,756.76),u=E(t,756.78,762.25),v=E(t,765.89,769.33)
 scope(1-k,()=>{
  O1.draw(t)
  circle(t,1436,522,183,198,748.21,750.01,G)
  circle(t,578,524,261,211,751.64,754.29,Y)
 })
 if(t<=755.43)return
 scope(k,()=>{
  const y=mix(486,372,u)-118*v,s=mix(79,75,u)
  const m=[[399.629,708,563.895],[553.087,851,718.38],[729.849,1039,902.49],[1224.445,1222,1028.19],[1436.176,1427,1240]]
  const x=m.map(([x1,x2,x3])=>mix(mix(x1,x2,u),x3,v))
  const z=E(t,774.46,776.26),h=E(t,769.25,774.43)
  const xx=334.545+127*(1-v)
  at('bf',xx,y,75,t,760.86,764.35)
  at('aEq',xx+123.525,y,75,t,766.45,768.35)
  scope(1-h,()=>{
   at('aSum',x[0],y,s)
   at('aQx',x[1],y,s)
   at('aEn',x[2],y,s)
  })
  scope(1-z,()=>{
   at('aMinus',x[3],y,s)
   at('ahGreen',x[4],y+115*z,s)
  })
  scope(1-v,()=>{
   O1.check(t,x[1]+25,y+173-33*u,0,1)
   O1.check(t,x[4],y+164-24*u,0,1)
  })
 })
}
function free(t,y=245,s=75,showlabel=true){
 const a=layout(960,y,s,[
 ['bf',760.86,764.35],['aEq',766.45,768.35,.26],
 ['aSum',768.42,770.84,.3],['bq',771.27,772.68,.06],['aEn',772.45,774.81,.12],
 ['aMinus',775.38,776.11,.23],['aSum',776.07,777.45,.21],['bq',777.57,779.05,.07],
 ['bln',779.01,780.42,.18],['bq',783.27,785.43,.19]],.17)
 scope(E(t,769.25,774.43),()=>{for(let i of [2,4])at(a[i].k,a[i].x,y,s)})
 scope(E(t,774.46,776.26),()=>at('aMinus',a[5].x,y,s))
 for(let i of [6,8])paint(t,[a[i]])
 if(t>=779.5){at('bf',a[0].x,y,s);at('aEq',a[1].x,y,s)}
 for(let [i,l,h] of [[3,788.72,789.99],[7,790.2,791.66],[9,792.18,793.61]]){
  const r=a[i],x=r.x,yy=i===9?y+.78*s:y
  if(i===9){
    at('b1',x,y-.62*s,s,t,780.33,781.35)
    rule(t,r.l-5,y,r.r+5,y,781.62,782.71,W,4)
  }
  scope(i===3?E(t,769.25,774.43):E(t,r.a-.03,r.a+.15),()=>{
   if(t<h){
    const u=E(t,l-.25,h+.22)
    const q=layout(x,yy,s,[['akQ',i===3?-2:r.a,i===3?-1:r.a+.45],['bpar',i===3?-2:r.a+.33,i===3?-1:r.b,.055+u*.34]],0)
    paint(t,q)
    at('btheta',q[0].x+s*.485,yy+s*.362,s*.665,t,l,h)
   }else at('bq',x,yy,s)
  })
 }
 if(showlabel){
  const q=E(t,810.24,813.84)
  local(952,y+220,.915-.11*q,()=>{
   // Cursive v followed by the same single-line alphabet used for the board asides.
   local(-503,0,1,()=>{
    ink('M 0 -10 Q 5 -20 9 -12 Q 21 36 24 28 Q 45 1 41 -12 Q 39 -16 36 -11',Y,5.2,E(t,801.74,802.13))
    hand('ariational',275,0,1,t,802.12,804.76,Y,5.2)
    hand('free energy',789,0,1,t,804.82,808.52,Y,5.2)
   })
  })
 }
 under(t,a[4],878.21,880.72,R,.8,1-E(t,881.26,883.44))
 for(let i of [3,7])under(t,a[i],883.27,884.86,G,.82,1-E(t,887.05,888.86))
 return a
}
function bound(t){
 const k=E(t,811.2,815.1),m=E(t,820.02,823.08),n=E(t,833.81,839.29)
 const y=735-39*n
 const p=layout(960,y,77,['bf',['aEq',-1,0,.32],['akD',-1,0,.32],['akQ',-1,0,.05],['akpar',-1,0,.15],['akP',-1,0,.15],['akr',-1,0,.035],['aMinus',-1,0,.38],['blogz',-1,0,.09]])
 const start=layout(960,y+42,77,['akD',['akQ',-1,0,.05],['akpar',-1,0,.15],['akP',-1,0,.15],['akr',-1,0,.035]])
 const end=layout(960,y,77,[['bf',822,824.41],['akge',825.47,827.45,.36],['aMinus',828.17,828.82,.43],['blogz',828.68,831.21,.09]])
 scope(k*(1-m),()=>{
  paint(t,start)
  ink('M 758 637 q 4 -21 48 -18 h 115 q36 -2 39 -25 q 4 23 39 25 h 115 q44 1 48 18',C,3.6,E(t,814.1,815.87))
  at('akzz',960,535,63,t,816.12,818.19)
 })
 morph(t,end,p,n,[0,-1,7,8])
 const x=p[2].l,w=p[6].r-x
 underline(t,x+w/2,y+69,w,836.99,838.97,C,4.6,1-E(t,841.14,843.82))
 underline(t,p[0].x,y+69,p[0].w,843.38,845.49,Y,4.4,1-E(t,849,851))
 under(t,p[8],846.04,848.43,R,.88,1-E(t,851.53,853.81))
}
async function ready(){await init();await load({bpar:[math`(x)`,G]})}
function draw(t){
 if(t<779.5)rearrange(t)
 if(t>=769.25){
  const v=E(t,810.25,813.85),u=E(t,818.29,821.9)
  scope(1-E(t,892.34,893.76),()=>{
   const y=254-104*v+39*u
   frame(960,440-105*E(t,891.33,893.81),1-.13*E(t,891.33,893.81),()=>{
    free(t,y,75)
    if(t>810.2)bound(t)
   })
  })
 }
}
module.exports={init:ready,draw,free}
