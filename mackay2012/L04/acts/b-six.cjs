'use strict'
const S=require('./b-ink.cjs')
const {W,E,mix,win,scope,swipe,trace,line,brace,rect,disk,ink,smooth,label,say,put,write,symbols,probs,lengths,bits,baseys:ys,letter,A,Y,G,R,L,T,O,table,result6,ellipse}=S
const marks=[1499.47,1500.1,1500.92,1501.7],info=[1512.92,1513.57,1514.17,1514.94]
function five(t){
 const x=1236
 table(t,5,x,{w:285,fn:g=>g.x+=68})
 write(t,x,751,83,[['L',1439.02,1440.13],['eq',1440.17,1441.06],['l2',1442.14,1443.22]],.148)
}
function two(t){
 const x=476
 table(t,2,x,{plain:true})
 write(t,x,752,80,['L','eq','L2'],.17)
 swipe(x,828,333,G,smooth(t,1449.25,1450.29),win(t,1449.12,1455.4,1))
 const v=win(t,1469.01,1496.88,.76)
 scope(v,()=>{
  const k=E(t,1494.1,1495.96)
  swipe(x-33,652,180,A,smooth(t,1470.58,1471.55))
  if(t>=1486.17)rect(x+97,602,72,92,R,11,E(t,1486.19,1487.12))
  if(k)ink('M534 647 l76 -91',R,5,k)
  trace(707,85,991,85,G,smooth(t,1476.06,1479.22),4,19)
 })
}
function ent(t,x,xl){
 const start=E(t,1504.08,1508.44),leave=1-E(t,1536.15,1540.4)
 scope(start*leave,()=>{
  probs(t,1499)
  put('hi',1132,85,72,t,1510.41,1511.9)
  for(let i=0;i<4;i++){
   const y=ys[i],at=info[i]
   put('h'+[1,2,3,3][i],1132,y,82,t,at,at+.57)
   put('eq',(xl+1132)/2,y,63,t,at+.48,at+1.13)
  }
  const a=win(t,1520.66,1525.21,.97)
  if(a)rect(xl,410,124,504,G,21,a)
  const b=win(t,1525.21,1534.09,.85)
  if(b)rect(1132,410,124,504,L,21,b)
 })
}
const times=[1548.97,1549.44,1549.86,1550.56,1551.9,1553.27,1554.11]
function string(t,x){
 const input=[2,0,0,1]
 bits(t,'caab',1350,208,105,1541.99,1546.07,.94)
 trace(1349,286,1349,382,W,smooth(t,1546.71,1548.03),4.7,23)
 bits(t,'0011101',1350,503,114,times,.59,1)
 // At the receiver, scan once, stopping only at leaves of the new code.
 const a=[1587.98,1594.28,1595.96,1597.51],b=[1594.28,1595.92,1597.5,1599.47]
 let j=0
 for(let i=0;i<4;i++){
  const len=[3,1,1,2][i],start=times[j],end=times[j+len-1]+.58
  const u=win(t,start-.42,end+.15,.23)
  if(u){
   swipe(1350+(i-1.5)*98.7,269,70,A,1,u)
   rect(x,ys[input[i]],284,101,L,19,u)
  }
  const k=smooth(t,a[i],b[i]-.25),x0=1350+(j+(len-1)*.5-3)*114
  if(k){
   const p=1-E(t,b[i]-.1,b[i]+.05)
   const w=len*114-17
   scope(p,()=>swipe(x0,585,w,L,k))
   const q=E(t,b[i]-.38,b[i]+.13)
   if(q)brace(x0,573,w,30,A,q)
   put(letter(input[i]),x0,694,87,t,b[i]-.07,b[i]+.66)
   scope(p,()=>rect(x,ys[input[i]],288,103,L,16))
  }
  j+=len
 }
 const focus=win(t,1600.1,1608.4,.84)
 if(focus){
  rect(x,ys[2],286,108,G,12,focus)
  rect(1122,503,318,108,G,12,focus)
 }
}
function prefix(t){
 const leave=1-E(t,1641.72,1644.59)
 scope(leave,()=>{
  // A solitary C was left in chalk before the lecturer fills in CODE.
  say('This is a',1170,191,67,W,t,1614.67,1617.95)
  say('prefix',1501,191,81,L,t,1618,1620.96)
  swipe(1501,255,229,L,smooth(t,1620.95,1621.27))
  const lift=E(t,1612.7,1615.44)
  say('C',979+262*lift,104+269*lift,100,W,t,1570.27,1571.19)
  say('ODE',1391,373,100,W,t,1621.3,1623.32)
  swipe(1341,463,362,L,smooth(t,1623.4,1624.11))
 })
 const lift=E(t,1644.48,1649.25)
 say('No codeword is a prefix',1353,606-541*lift,68-18*lift,A,t,1625.38,1633.79)
 say('of any other.',1353,708-581*lift,65-16*lift,A,t,1633.83,1637.42)
}
function tree(t,x){
 const root=[937,648],n1=[1111,464],n2=[1289,304]
 const leaves=[[1148,782],[1303,600],[1494,433],[1494,220]]
 const visit=[1662.09,1673.24,1686.7,1688.02]
 const until=[1669.96,1683.69,1688.08,1690.96]
 const active=visit.map((a,i)=>win(t,a,until[i],.37))
 function edge(from,to,d,a,b,light){
   const [x,y]=from,[tx,ty]=to,progress=smooth(t,a,b),color=d?Y:A
   const dx=tx-x,dy=ty-y
   if(!progress)return
   const pos=ty>y?1:-1
   const h=Math.hypot(dx,dy)
   line(x,y,x+dx*progress,y+dy*progress,W,4)
   if(light)line(x,y,x+dx*progress,y+dy*progress,G,7,light)
   disk(x,y,6,W,progress)
   put('d'+d,x+dx*.47-pos*36*dy/h,y+dy*.47+pos*36*dx/h,47,t,b-.07,b+.51)
 }
 edge(root,n1,0,1650.58,1651.54,active[1]+active[2]+active[3])
 edge(root,leaves[0],1,1652.88,1653.97,active[0])
 edge(n1,n2,0,1654.56,1655.69,active[2]+active[3])
 edge(n1,leaves[1],1,1656.04,1656.99,active[1])
 edge(n2,leaves[3],0,1684.06,1685.02,active[3])
 edge(n2,leaves[2],1,1685.47,1686.28,active[2])
 for(let i=0;i<4;i++){
  const [cx,cy]=leaves[i],p=active[i]
  const arr=[1665.45,1675.31,1686.88,1688.23],at=arr[i],num=[1668.09,1678.03,1690.96,1693.06][i]
  if(p)rect(x,ys[i],288,107,G,17,p)
  const letterP=smooth(t,at+.43,at+1.16)
  put(letter(i),cx+47,cy,69,t,at,at+.58)
  if(letterP)ellipse(cx+47,cy,40*letterP,43*letterP,A,3,letterP)
  put('eq',cx+133,cy,50,t,num-.51,num-.08)
  bits(t,S.words[6][i],cx+185,cy,58,num,num+.92,.78,0)
 }
}
function draw(t){
 if(t<1470.09)scope(1-E(t,1465.74,1470.07),()=>five(t))
 if(t>1445.31&&t<1498.27)scope(win(t,1445.33,1498.25,1.76),()=>two(t))
 if(t<1506.74&&t>=1445.21)symbols(t,141+32*E(t,1499.31,1505.59))
 const u=E(t,1497.17,1506.63)
 const x=mix(1236,475,u),xl=mix(1577,781,u)
 if(t>=1477.33){
  table(t,6,x,{s:93,fn:g=>{
    const alpha=win(t,1562,1565.47,.72)
    const gold=win(t,1565.27,1567.11,.34)
    if(g.ch==='1')g.alpha=1-.47*alpha
    else g.alpha=1-.47*gold
  }})
  lengths(t,6,xl,ys,87,marks,1499.21)
 }
 if(t>=1506.74)symbols(t,173)
 if(t>=1503.94&&t<1540.51)ent(t,x,xl)
 if(t>=1528)result6(t,475)
 if(t>=1541.92&&t<1614.59)scope(1-E(t,1610.91,1614.52),()=>string(t,x))
 if(t>=1570.17&&t<1705.2)scope(1-E(t,1699.57,1704.97),()=>prefix(t))
 if(t>=1648.43)scope(1-E(t,1703.23,1710.34),()=>tree(t,x))
}
module.exports={init:S.init,draw}
