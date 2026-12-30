// Board 22–23. Keep the empirical sum and the expectation distinct.
const {W,C,G,Y,V,R,T,B,K,c,scope,load,mark,M,row,layout,paint,move,at,E,win,mix,clamp,slant,letters,geom,
    ramp,pulse,ink,hand,fly,line,along,disk,local,stroke,ring,tip,underline}=require('./ink.cjs')
const {extend}=require('./extend.cjs')
const physics=require('./b-physics.cjs')
const {first,second}=require('./b-tasks.cjs')
async function init(){
 await load({
   eF:[M`F`,V],eFhat:[M`\hat F`,V],eSmall:[M`f(\mathbf x)`,V],eSample:[M`f(\mathbf x^{(r)})`,V],
   eR:[M`R`,C],eSum:M`\sum_r`,
   eL:M`\bigl\{`,eClose:M`\bigr\}`,eFull:M`\bigr\}_{r=1}^{R}`,
   eArrow:[M`\longrightarrow`,C]
 })
}
function oldBoard(t){
 if(t<1610.01){
    physics.draw(t)
    if(t<1606.02)return
 }else if(t<1639.76){
    physics.draw(1610)
 }else return
 // The lecturer cleans off the nanomagnet, pauses, and walks back to finish.
 const strokes=[[1606.55,1609.26,684],[1609.45,1612.12,557],[1612.2,1613.94,456],
   [1624.01,1625.88,361],[1631.41,1633.75,275],[1633.87,1635.26,180],[1635.35,1637.58,103]]
 for(let n=0;n<strokes.length;n++){
   const [a,b,y]=strokes[n],u=ramp(t,a,b)
   if(!u)continue
   const l=n%2?1355:1788,r=n%2?1788:1355
   ink('M '+l+' '+y+' Q 1600 '+(y+27)+' '+r+' '+(y-36),K,196,u)
 }
}
function equation(t,x,y,a=1580.57){
 return row(t,x,y,65,[['eF',a,a+1.11],['dEq',a+1,a+1.79],['mOpen',a+1.61,a+2.28],
   ['eSmall',a+2.09,a+4.33],['mCloseP',a+4.15,a+7.96]],.113)
}
function average(t,x,y){
 const q=layout(x,y,63,[['eFhat',1595.28,1597.28],['dEq',1597.13,1598.43],
 ['eSum',1598.22,1600.06],['eSample',1599.86,1603.57]],.186)
 const [hat,eq,sum,sample]=q
 paint(t,[hat,eq])
 const u=sample.r+3,l=sum.l-5,mid=(u+l)*.5
 paint(t,[{...sum,y:y-96},{...sample,y:y-96}])
 along(l,y,u,y,E(t,1603.11,1604.71),W,4.2)
 at('eR',mid,y+69,65,t,1604.52,1606.64)
 return {...q,hat,mid,y}
}
function end(t){
 const pan=E(t,1633.68,1643.98)
 const shift=308*pan

 const p=250+shift,y=132
 letters('Problem 1',p,y,57,C,t,1520.87,1523.16)
 letters('Problem 2',p,y+156,57,G,t,1523.16,1525.71)
 first(t,849+shift,y,64,1525.83)
 const what=second(t,849+shift,y+156,62,1527.7)
 underline(what[3],t,1529.87,1531.75,1534.26,V)
 slant(p,y+56,247,t,1534.79,1536.35,C,1-E(t,1540.78,1542.11))
 fly([[p+162,y],[p+321,y],[p+321,y+156],[p+162,y+156]],E(t,1538.98,1541.36),Y,4.4,19)
 const place=E(t,1551.83,1555.44),x=644+shift
 scope(1-place,()=>{
   letters('Problem 2',229,505,53,G,t,1541.21,1543.22)
   letters('can be solved',525,505,53,W,t,1543.12,1546.43)
   letters('if',719,505,53,W,t,1546.44,1547.02)
   letters('Problem 1',878,505,53,C,t,1546.91,1548.96)
   letters('is solved',1116,505,53,W,t,1548.89,1550.81)
 })
 const sample=layout(x,477,68,[['eL',1555.65,1556.62],'bXr','eFull',['bSim',1567.73,1569.21,1,.35],['dPx',1569.01,1571.44,1,.23]],.14)
 paint(t,[sample[0],sample[3],sample[4]])
 extend(t,{...sample[1],k:'dX',a:1556.52,b:1557.74},'bXr',1557.94,1559.68)
 extend(t,{...sample[2],k:'eClose',a:1560.01,b:1560.96},'eFull',1561.1,1563.85)
 slant(p,y+56,247,t,1571.22,1572.79,C,1-E(t,1574.76,1576.68))
 letters('can estimate',290+shift,590,50,W,t,1574.04,1579.63,1-E(t,1607.99,1611.41))
 const act=equation(t,327+shift,729)
 const avg=average(t,914+shift,729)
 underline(act[3],t,1614.36,1616.74,1620.76,V)
 slant(sample[1].x,541,127,t,1617.79,1619.4,C,1-E(t,1620.96,1622.03))
 slant(avg.mid,843,71,t,1625.23,1626.56,C,1-E(t,1634.68,1636.42))
 const w=1-E(t,1635.93,1638.69)
 scope(w,()=>{
   fly([[757+shift,781],[733+shift,856],[494+shift,861],[444+shift,777]],E(t,1630.31,1634.87),V,4,16)
 })
 slant(p,y+56,247,t,1644.08,1645.72,C,1-E(t,1648.34,1649.66))
 slant(p,y+210,247,t,1648.59,1650.45,G,1-E(t,1651.21,1652.25))
 slant(p,y+210,247,t,1654.28,1656.17,G,1-E(t,1657.02,1657.96))
}
function draw(t){oldBoard(t);end(t)}
module.exports={init,draw,end,equation,average}
