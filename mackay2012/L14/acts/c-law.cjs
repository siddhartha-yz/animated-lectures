const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
// L14 PDF 28–30. The preceding graph continues until the lecturer switches.
const last=require('./b.cjs')
async function init(){
 await last.init()
 await load({cE:[math`E(\mathbf{x};\mathbf J)`,R],cEn:[math`E(\mathbf{x})`,R],cP:[math`P(\mathbf{x})`,R],
 ce:['e',R],cZ:['Z',R],cZb:[math`(\beta)`,Y],cb:[math`\beta`,Y],cm:['-',R],cf:[math`\widetilde F(\theta,\beta)`,C],
 csum:[math`\sum_{m,n}`,R],csn:[math`\sum_n`,R],cJ:[math`J_{mn}`,Y],cxm:[math`x_m`,C],cxn:[math`x_n`,V],
 cJ0:[math`J`,Y],ch:[math`h_n`,R],chm:[math`h_m`,R],chalf:[math`\tfrac{1}{2}`,R],
 cQ:[math`Q(\mathbf{x};\mathbf a)`,G],cZq:[math`\frac{1}{Z_Q}`,G],cg:['e',G],ca:[math`a_n`,Y],cam:[math`a_m`,Y],
 csq:[math`\sum_n`,G],csp:[math`\sum_{\mathbf x}`,W],cqtheta:[math`Q_\theta(\mathbf x)`,G],
 clen:[math`\ln`,G],cnq:[math`\frac{1}{Q_\theta(\mathbf x)}`,G],cNeg:math`-\log Z`,
 cnorm:math`x_m,x_n\in\{-1,+1\}`,cprod:[math`\prod_{n=1}^{N}`,G],cX:math`\mathbf x`,cexpn:math`N`,cmu:math`\mu`
 })
}
function pair(t,x,y,s,a,opt={}){
 const {value=1,other=-1,connect=1,more=1,alpha=1}=opt
 // Positive and negative directions are genuine two-state on-screen examples.
 scope(alpha,()=>local(x,y,s,()=>{
  rule(t,-212,0,212,0,a+2.28,a+4.62,Y,6.2,connect)
  dot('cJ',0,-64,76,t,a+3.57,a+5.59,connect)
  for(let i=0;i<2;i++){
   const k=i?V:C,xx=i?297:-297,lo=a+.75*i
   const d=i?other:value
   ring(xx,0,84,k,5.1,1,E(t,lo,lo+1.53))
   const p=E(t,lo+.93,lo+2.52)
   if(p>.032)arrow(xx,43*p*d,xx,-43*p*d,k,7,p,21)
   dot(i?'cxn':'cxm',xx,151,73,t,lo+1.28,lo+2.88)
   if(opt.field){
    const off=i?420:-420,col=opt.approx?G:R
    rule(t,off,36*d,off,-36*d,0,1,col,5.6,opt.field,17)
    dot(opt.approx?(i?'ca':'cam'):(i?'ch':'chm'),off,-116,65,t,-2,-1,opt.field)
   }
  }
 }))
}
function energy(t,x,y,s,origin,hand=false){
 let a=hand?1410.5:origin,first=hand?'cEn':'cE'
 const r=layout(x,y,s,[
 [first,a,a+(hand?1.74:1.42)],['aEq',a+1.31,a+2,.32],['cm',a+1.85,a+2.41,.25],
 ['chalf',a+2.25,a+3.48,.082],['csum',a+3.7,a+(hand?5.72:4.89),.18],
 ['cJ',hand?1420.34:a+4.76,hand?1424.4:a+6.12,.12],['cxm',hand?1417.87:a+5.55,hand?1418.91:a+6.91,.22],
 ['cxn',hand?1419.16:a+6.01,hand?1420.31:a+7.23,.14],['cm',hand?1424.81:a+7.01,hand?1425.76:a+7.53,.39],
 ['csn',hand?1425.39:a+7.46,hand?1427.04:a+8.72,.21],['ch',hand?1427.15:a+8.28,hand?1428.43:a+9.37,.17],
 ['cxn',hand?1428.35:a+8.93,hand?1429.88:a+10.14,.15]
 ],.14)
 return r
}
function qlamp(t,x,y,s,a,live=false){
 const r=layout(x,y,s,[['cQ',a,a+2.08],['aEq',a+1.66,a+2.26,.28],['cZq',a+2.17,a+3.37,.21],['cg',a+3.28,a+4.14,.18]])
 paint(t,r)
 const z=row(t,r[3].r+3,y-.72*s,s*.67,[
  ['csq',a+4.01,a+5.66],['ca',a+5.24,a+6.18,.1],['cxn',a+5.95,a+6.95,.12]
 ],.075,0)
 return [...r,...z]
}
function physical(t){
 const k=E(t,1378.26,1384.55),y=451-282*k+183*(1-E(t,1359.32,1364.77))
 const x=960
 const s=100-30*k
 const r=row(t,x-s*2.93,y,s,[['cP',1356.21,1358.11],['aEq',1358.07,1358.75,.25]],.2)
 const start=x-.33*s
 at('ce',start,y-.69*s,s,t,1358.59,1359.26)
 const p=row(t,start+.27*s,y-1.18*s,.68*s,[['cm',1358.96,1359.41],['cb',1359.58,1360.53,.077],['cE',1360.54,1363.76,.084]],.06,0)
 const xe=(start-.39*s+p[2].r)/2
 rule(t,start-.38*s,y,p[2].r+.07*s,y,1363.51,1364.02,R,4.75-k)
 at('cZ',xe-.65*s,y+.71*s,s,t,1364.02,1364.68)
 at('cZb',xe+.47*s,y+.71*s,s*.92,t,1364.68,1365.88)
 const h=win(t,1365.97,1379.47,1.28)
 rule(t,p[1].x+65,y-2.65*s,p[1].x+9,y-1.83*s,1368.92,1370.33,Y,4,h,16)
 rule(t,xe+.88*s,y+2.43*s,xe+.46*s,y+1.41*s,1376.29,1377.89,Y,4,h,16)
}
function thermal(t){
 const first=E(t,1380.94,1384.14),g=E(t,1384.07,1386.39),m=E(t,1389.42,1392.82)
 const sz=67
 const init=layout(960,482,sz,['bf',['aEq',-1,0,.26],['csp',-1,0,.25],['cqtheta',-1,0,.08],['cEn',-1,0,.11],['aMinus',-1,0,.25],['csp',-1,0,.23],['cqtheta',-1,0,.08],['bln',-1,0,.11],['cnq',-1,0,.17]])
 const mid=layout(960,482,sz,['bf',['aEq',-1,0,.26],['csp',-1,0,.25],['cqtheta',-1,0,.08],['cb',1384.55,1386.21,.13],['cEn',-1,0,.04],['aMinus',-1,0,.25],['csp',-1,0,.23],['cqtheta',-1,0,.08],['bln',-1,0,.11],['cnq',-1,0,.17]])
 const end=layout(960,482,sz,['cf',['aEq',-1,0,.26],['csp',-1,0,.25],['cqtheta',-1,0,.08],['cb',1384.55,1386.21,.13],['cEn',-1,0,.04],['aMinus',-1,0,.25],['csp',-1,0,.23],['cqtheta',-1,0,.08],['bln',-1,0,.11],['cnq',-1,0,.17]])
 scope(first,()=>{
   if(t<=1389.44)morph(t,init,mid,g,[0,1,2,3,5,6,7,8,9,10])
   else{
    const old=mid.slice(1),next=end.slice(1)
    morph(t,old,next,m,old.map((_,i)=>i))
    const x=mix(mid[0].x,end[0].x,m)
    at('bf',x,482,sz,t,-2,-1,1-E(t,1389.44,1390.53))
    at('cf',x,482,sz,t,1390.39,1392.83)
   }
 })
 const pos=mid[4].x
 rule(t,pos+29,351,pos+7,422,1386.41,1388.11,Y,3.4,1-E(t,1389.37,1391.99),13)
 row(t,960,739,72,[['cf',1390.14,1393.23],['akge',1393.52,1394.92,.35],['cNeg',1394.85,1396.46,.38],['cZb',1396.47,1398.61,.03]])
}
function draw(t){
 if(t<1321.18)scope(1-E(t,1318.33,1319.92),()=>last.draw(1316.698))
 if(t>=1318.86&&t<1359.51){
   const v=E(t,1346.38,1351.36),a=E(t,1318.85,1321.95)
   scope(1-E(t,1356.39,1359.45),()=>frame(960,440-197*v,1-.33*v,()=>{
    const p=E(t,1324.24,1328.75)
    const r=energy(t,960,404-216*p,78,1319.19)
    const growth=1-E(t,1320.65,1326.67)
    frame(960+(960-r[0].x)*growth,440,1,()=>paint(t,r))
    under(t,r[5],1329.71,1331.39,Y,.82,1-E(t,1335.87,1338.05))
    pair(t,960,543,1.04,1326.65)
    dot('cnorm',960,794,62,t,1332.04,1334.15,1-E(t,1335.15,1338.01))
   }))
 }
 if(t>=1356)scope(1-E(t,1409.35,1412.46),()=>{
  const u=E(t,1405.44,1410.59)
  frame(960,440-104*u,1-.41*u,()=>{physical(t);if(t>1380)thermal(t)})
 })
}
module.exports={init,draw,pair,energy,qlamp}
