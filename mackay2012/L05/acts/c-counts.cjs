// Position 0 has four rejected guesses, so the number transmitted is five.
// No rejected guess is needed on the channel: only the green row travels.
const S=require('./ink.cjs'),B=require('./b-board.cjs')
const {E,mix,scope,win,slant,along,mark,letters,writeBits,slip,local,W,C,Y,G,B:blue,R,V,O,disk,box,row,hand,brace,layout,paint,move,ink,line,c}=S
const n=B.text.length
const counts=Array.from(B.text,(_,j)=>1+(B.no[j]?.[0].length||0))
async function init(){
 const list={}
 for(const k of new Set(counts))list['g'+k]=[String(k),G]
 await S.load(list)
}
function guess(t,j,x,y,size,a=-1,b=0,col=Y,u=1){
 if(x<-50||x>1980||u<.001)return
 B.letter(t,B.text[j],x,y,size,a,b,col,u)
}
function number(t,j,x,y,size,a=-1,b=0,u=1){
 if(x<77||x>1841||u<.001)return
 mark('g'+counts[j],x,y,size*(j===9?.83:1),t,a,b,u)
}
function sequence(t,opt={}){
 const {first=120,dx=52,y=441,size=47,a=-1,b=0,single=.31,u=1,count=true}=opt
 const last=opt.last??n-1
 for(let j=opt.from??0;j<=last;j++){
   const x=first+dx*j
   const at=opt.at?opt.at(j):mix(a,b,j/(last+1))
   const v=typeof u==='function'?u(j):u
   if(count)number(t,j,x,y,size,at,at+single,v)
   else guess(t,j,x,y,size,at,at+single,opt.col?.(j)??Y,v)
 }
}
function restore(t){
 const open=E(t,1414.84,1416.20),pull=E(t,1430.85,1435.91)
 const ch=133-39*pull
 const r=E(t,1416.45,1418.06)
 scope(open,()=>slip(453+507*r,440,.459+.541*r,()=>{
   let first=401-265*pull
   const y=295+65*pull
   for(let j=0;j<16;j++){
      const x=first+j*ch
      const edge=1-E(x,1760,1838)
      if(!edge)continue
      const alpha=(1-pull)*edge
      const erased=1-E(t,1417.35,1418.86)
      const original=j===0?erased:1
      if(t>=1418.86&&j===0)guess(t,j,x,y,100-21*pull,1420.40,1421.89,Y,edge)
      else guess(t,j,x,y,100-21*pull,-1,0,Y,edge*original)
      const h=j===1?1-E(t,1417.80,1419.40):original
      if(j<2&&h<=.001){
        const a=j===0?1426.82:1425.24
        number(t,j,x,y-114,68,a,a+1.10,alpha)
      }else number(t,j,x,y-114,68,-1,0,h*alpha)
      const wrong=B.no[j]?.[0]||''
      for(let i=0;i<Math.min(4,wrong.length);i++){
        const v=j===0?1-E(t,1417.08+.14*(3-i),1417.98+.14*(3-i)):1
        B.letter(t,wrong[i],x,y+117+i*87,75,-1,0,C,v*alpha)
      }
      if(wrong.length>4&&x>90&&x<1804)mark('dots',x,y+483,67,1,-1,0,alpha)
   }
   along(first-48,y+61,Math.min(1829,first+10.9*ch),y+61,1,W,3.3,1-pull)
 }))
}
function bracket(t,x,y,w,a,b,col,alpha,h=26){
 const d=E(t,a,b)
 if(d*alpha<=.001)return
 const path='M'+(x-w/2)+' '+y+' q '+w*.012+' '+h*.54+' '+w*.095+' '+h*.54+
  ' H '+(x-w*.072)+' Q '+(x-w*.010)+' '+(y+h*.54)+' '+x+' '+(y+h)+
  ' Q '+(x+w*.010)+' '+(y+h*.54)+' '+(x+w*.072)+' '+(y+h*.54)+
  ' H '+(x+w*.405)+' q '+w*.083+' 0 '+w*.095+' '+(-h*.54)
 ink(path,col,4,d,alpha)
}
function blocks(t){
 const k=E(t,1436.38,1440.76),six=E(t,1449.76,1450.80),full=E(t,1451.49,1453.60)
 const up=E(t,1453.44,1456.88)
 const turn=E(t,1472.58,1477.98)
 const alpha=1-E(t,1472.34,1475.29)
 const first=136-15*turn
 const dx=94-42*turn
 const y=360-113*up+155*turn
 const size=79-31*turn
 const center=first+dx*(2.5+5*full)
 const on=E(t,1436.41,1438.74)
 // At six and sixteen he is pointing at blocks of successive characters,
 // not at six or sixteen independent draws from a new toy distribution.
 if(t>=1435.91)sequence(t,{count:false,first,dx,y,size,last:32,u:j=>j<16?1:(1-E(first+j*dx,1750,1843))*turn,
   col:j=>S.rgb(Y,C,on*alpha*(j<6?1:full))})
 if(t<1435.91)return
 const end=1-E(t,1453.71,1455.37)
 const q=E(t,1438.63,1441.74)
 bracket(t,center,y+67,dx*(5.91+10*full),1437.16,1439.16,C,end,29)
 letters('block',center,y+166,68,W,t,1437.48,1438.65,1-q)
 mark('N',center,y+166,84,t,1439.84,1440.75,(1-E(t,1449.21,1449.61))*end)
 mark('c6',center,y+166,84,t,1449.56,1450.33,(1-E(t,1451.11,1451.57))*end)
 mark('c16',center,y+166,84,t,1451.49,1452.46,end)
 if(t>1453){
  scope(alpha,()=>{
   const yy=466
   const x0=first-18
   const pin=E(t,1463.75,1467.47)
   const w=dx*.72
   for(let j=0;j<16;j++){
     const x=first+j*dx
     const a=1453.91+j*.19
     along(x-w*.5,yy+55,x+w*.5,yy+55,E(t,a,a+.48),C,4)
     mark('hQuestion',x,yy,63,t,a+.23,a+.73)
   }
   bracket(t,center,yy-83,15.87*dx,1455.48,1458.74,Y,1,-28)
   const xb=1540+88*E(t,1461,1463.90)
   const mid=first+7.5*dx
   mark('c50',mid,670,103,t,1462.55,1464.41)
   letters('sequences',mid+245,683,66,W,t,1465.03,1466.31)
   letters('Huffman algorithm',960,804,62,G,t,1471.17,1472.63)
  })
 }
}
function runs(t){
 const z=E(t,1472.58,1477.98)
 const center=E(t,1485.63,1492.84)
 const out=E(t,1511.99,1516.36)
 const x0=121+228*center-125*out
 const dx=52+63*center
 const y=402-143*E(t,1478.01,1482.82)
 const size=48+35*center
 if(t>=1477.98){
  for(let j=0;j<33;j++){
   const x=x0+dx*j
   const edge=1-E(x,1744,1830)
   guess(t,j,x,y,size,-1,0,Y,edge)
  }
 }
 const show=E(t,1476.03,1478.82)
 if(show<=0)return
 for(let j=0;j<33;j++){
   const x=x0+dx*j
   const edge=1-E(x,1744,1830)
   number(t,j,x,y+size*1.69,size*.84,1476.39+.049*j,1476.87+.049*j,edge*show)
 }
 const groups=[[4,3],[8,1],[11,6],[18,4],[25,3],[30,3]]
 const h=y+size*1.69
 for(let j=0;j<groups.length;j++){
    const [start,n]=groups[j]
    const u=1-E(x0+(start+n-.5)*dx,1732,1844)
    const x=x0+(start+(n-1)*.5)*dx
    if(u<.001)continue
    bracket(t,x,h+size*.69,n*dx*.91,1479.06+j*.43,1479.49+j*.43,G,u)
 }
 hand('runs',938,660,1.18,t,1477.03,1478.24,G)
}
// Zero first guesses before M. Then zero before I. MacKay trails off
// and skips to the three adjacent ones just before the second word.
function examples(t){
 const alpha=1-E(t,1513.87,1518.13)
 scope(alpha,()=>{
    const lean=E(t,1502.31,1506.05)
    const y=651-84*lean
    const a0=1495.17,a1=1495.89
    const specs=[[0,a0,a1,0,302],[1,1496.71,1497.51,0,604],[7,1499.16,1501.07,3,1168]]
    for(const [j,a,b,num,x] of specs){
      const top=j===7?349+5*115:349+j*115
      const xx=j===7?349+7*115:top
      const tip=1-lean
      const left=x-43
      if(j===7)along(top,516,left,y-66,E(t,a-.31,a+.37),G,3.2,tip)
      along(xx,454,x+45,y-66,E(t,b-.19,b+.20),V,3.2,tip)
      row(t,x,y,68,[['lp',a-.12,a+.08],[num?'g3':'cRun',a,a+.43],['comma',a+.38,a+.59],['tally'+counts[j],b,b+.37],['rp',b+.37,b+.55]],.07)
    }
    mark('dots',858,y,70,t,1498.04,1498.42)
    mark('dots',1396,y,70,t,1501.83,1502.24)
    letters('run lengths',823,714,60,G,t,1505.35,1506.52)
    letters('Huffman algorithm',1277,714,60,C,t,1507.59,1508.99)
    hand('phew',1584,610,.89,t,1509.54,1510.58,Y)
 })
}
function shift(t){
 const p=E(t,1512.07,1515.87)
 const j=E(t,1529.23,1534.00)
 const v=win(t,1515.40,1528.81,1.01)
 const first=mix(349,111,p)+64*j
 const dx=mix(115,52,p)+68*j
 const y=188+17*p+151*j
 const size=83-35*p+49*j
 for(let k=0;k<33;k++){
   const x=first+dx*k-7*dx*j
   const edge=E(x,80,107)*(1-E(x,1798,1852))
   const partial=k>=7&&k<=9?1:1-j
   guess(t,k,x,y,size,-1,0,Y,edge*partial)
   if(p<1)number(t,k,x,y+size*1.69,size*.84,-1,0,(1-p)*edge)
 }
 if(p<1)bracket(t,first+dx*5,y+size*2.38,3*dx*.91,1479.06,1479.49,G,1-p)
 if(v>0){
   letters('symbol codes',960,445,72,W,t,1516.34,1518.98,v)
   mark('Q',1226,444,74,t,1518.97,1519.74,v)
   scope(v,()=>{
     row(t,960,618,84,[['L',1516.09,1516.61],['minus',1516.84,1517.21],['H',1517.47,1517.98]],.17)
   })
 }
 const active=win(t,1527.21,1533.26,1.05)
 if(active>0){
   const x=first+dx*(12-7*j)
   bracket(t,x,y+55,4.84*dx,1527.71,1529.28,C,active)
   letters('joint probabilities',960,663,65,C,t,1530.08,1531.64,active)
 }
}
function five(t){
 const up=E(t,1543.82,1547.98)
 const out=E(t,1561.86,1565.14)
 const use=E(t,1551.91,1555.93)
 const big=E(t,1534.62,1538.11)
 const dx=120
 const y=356+62*up-191*out
 const tx=175+136*big
 scope(1-out,()=>{
  for(let j=0;j<3;j++){
    const x=tx+j*dx
    const a=1536.00+j*.33
    guess(t,j+7,x,y,97,-1,0,Y)
    const v=win(t,a,a+1.39,.51)
    if(v)slant(x,y+62,89,t,a,a+.38,C,v)
  }
  // Each repeated prompt adds one more possible five-character continuation.
  const off=1-use
  const sep=93+11*(1-up)
  const rows=[0,1,-1,2,-2,3,-3]
  const add=[1538.63,1542.31,1542.79,1543.22,1544.42,1545.61,1547.19]
  for(let i=0;i<7;i++){
    const k=rows[i]
    const a=add[i]
    if(t<a)continue
    const yy=y+sep*k
    const v=i===0?1:off
    const u=E(t,a,a+(i===0?1.33:.68))
    if(v<.001)continue
    const x0=986
    const h=E(t,1543.52,1549.18)
    const end=1549.49
    const d='M'+(tx+2*dx+83)+' '+y+' C 819 '+y+' 803 '+yy+' 915 '+yy
    ink(d,i===0?G:C,4,u,v)
    for(let j=0;j<5;j++){
      const x=x0+j*dx
      const ta=a+j*(i===0?.265:.07)
      const rr=E(t,ta,ta+.31)
      const hot=win(t,1553.17+j*.36,1559.64,.61)
      const size=55+21*(1-h)+23*use
      along(x-40,yy+sep*.34,x+40,yy+sep*.34,rr,i?C:G,4,v*off)
      const left=(i===0?1-E(t,1551.92+j*.44,1552.59+j*.44):off)
      mark('hQuestion',x,yy,size,t,ta,ta+.46,v*left)
      if(i===0)guess(t,10+j,x,yy,size,1552.59+j*.44,1553.34+j*.44,G)
    }
  }
 })
}
function summary(t){
 const spread=E(t,1566.85,1572.59)
 const shift=E(t,1584.03,1588.97)
 const peel=E(t,1607.48,1611.09)
 const fade=1-E(t,1636.68,1639.48)
 const retreat=E(t,1634.11,1637.57)
 const returnOn=win(t,1560.83,1587.96,1.63)
 if(returnOn>0){
  scope(returnOn,()=>{
    const k=E(t,1577.69,1580.47)
    const x=960-435*k
    const y=409-115*spread
    letters('context-dependent',x,y,71,C,t,1569.57,1570.71)
    letters('adaptive',x,y+129,71,G,t,1571.11,1571.86)
    letters('probabilistic models',x,y+258,71,W,t,1572.12,1573.87)
    const u=1-E(t,1569.26,1570.47)
    letters('data compression',960,533-87*E(t,1565,1568.71),88,W,t,1562.88,1566.41,u)
    slant(x,y+55,556,t,1574.16,1575.71,C,win(t,1574.16,1576.13,.42))
    slant(x,y+181,252,t,1576.32,1577.52,G,win(t,1576.28,1578.53,.42))
    if(k>0){
      scope(1-E(t,1583.46,1585.58),()=>{
      mark('probc',1223,347,74,t,1578.71,1579.27)
      mark('cPro',1452,347,78,t,1579.20,1580.12)
      box(1133,458,594*E(t,1580.02,1582.05),30,Y)
      for(let j=0;j<10;j++)box(1133,506+24*j,4,12,C,E(t,1581.76+j*.14,1582.11+j*.14))
      })
    }
  })
 }
 if(t<1584.16)return
 scope(fade,()=>slip(960+471*retreat,440,1-.49*retreat,()=>{
   // His heading is a temporary chalk word, erased when the actual clause begins.
   scope(1-E(t,1592.24,1594.27),()=>{
    hand('summary',1223,463,1.26,t,1585.48,1588.58,Y)
    slant(1223,569,482,t,1588.70,1589.17,Y)
   })
   const x=950+268*peel
   const y=259
   letters('context-dependent',x,y,79,C,t,1592.00,1597.60)
   letters('adaptive',x-202,y+116,72,G,t,1597.80,1600.59)
   letters('probabilistic',x+147,y+116,72,W,t,1600.72,1604.01)
   letters('models',x,y+218,75,W,t,1604.37,1606.99)
   letters('want to use',457,370,65,W,t,1608.07,1612.93)
   along(663,370,825,370,E(t,1612.54,1613.33),Y,4,1,17)
   letters('want to get rid of',624,656,67,W,t,1615.08,1620.71)
   const q=E(t,1623.49,1627.67)
   row(t,1250,651,85,[['lp',1620.55,1620.92],['L',1620.91,1621.37],['minus',1621.50,1622.26],['H',1622.33,1622.92],['rp',1622.94,1623.52]],.13)
   along(925,656,1031,656,E(t,1620.16,1620.73),Y,4,1,17)
   if(q){
    box(1113,747,469*q,19,G)
    box(1113,798,469*q*.11401/1.034,19,V)
    bracket(t,1373,825,415,1626.82,1628.83,W,1,28)
   }
 }))
}
function draw(t){
 if(t<1435.91)restore(t)
 if(t>=1435.91&&t<1477.98)blocks(t)
 if(t>=1475.91&&t<1511.84)scope(1-E(t,1490.45,1492.70),()=>runs(t))
 if(t>=1490.45&&t<1511.84){
    // Same positions as in runs, with room below for the recorded counts.
    const p=E(t,1490.45,1492.70)
    scope(p,()=>rowsAtStart(t))
 }
 if(t>=1492.51&&t<=1518.19)examples(t)
 if(t>=1511.84&&t<1534)shift(t)
 if(t>=1534&&t<=1565.15)five(t)
 if(t>=1560.56)summary(t)
}
function rowsAtStart(t){
 const center=E(t,1485.63,1492.84)
 const first=121+228*center,dx=52+63*center,y=259,size=48+35*center
 const h=y+size*1.69
 const up=E(t,1502.31,1506.05)
 for(let j=0;j<33;j++){
   const x=first+dx*j
   const edge=1-E(x,1744,1830)
   guess(t,j,x,y-71*up,size,-1,0,Y,edge)
   number(t,j,x,h-71*up,size*.84,-1,0,edge)
 }
 bracket(t,first+dx*5,h+size*.69-71*up,3*dx*.91,1479.06,1479.49,G,1)
}
module.exports={init,draw,number,guess,counts,sequence,bracket}
