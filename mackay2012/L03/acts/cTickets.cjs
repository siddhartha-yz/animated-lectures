// L03, 24:37.15–30:43. From the three abbreviated tickets to the live Octave demo.
'use strict'
const {c,W,K,C,Y,G,R,V,B,T,E,mix,win,pulse,scope,ink,line,disk,brace,load,mark,row,along,label,textFont}=require('./cInk.cjs')
const {say,local,ellipse,fill}=require('./a-pen.cjs')
const prev=require('./b-end.cjs')
const runs=require('./cOutcomes.cjs')
const colours=[C,Y,V],tickets=['0'.repeat(20),'11'+'0'.repeat(18),'001'+'0'.repeat(16)+'1']
const counts=runs.map(([t,str],i)=>tickets.map(ticket=>runs.slice(0,i+1).filter(r=>r[1]===ticket).length))
if(runs.length!==66||counts.at(-1).join('/')!=='10/0/0'||runs.some(r=>r[1].length!==20))throw Error('Missing lottery output')
async function init(){
 await prev.init()
 const g={N:['N',C],f:['f',Y],eq:'=',N20:['20',C],N1000:['1000',C],bias:['0.1',Y],z:['0',C],i:['1',Y],
  a2:['2',Y],a18:['18',C],pct:['99\\%',Y],p2:['2',Y],allzero:['00\\cdots 00',C],q:['?',Y]}
 for(let i=0;i<3;i++)g['cap'+i]=['ABC'[i],colours[i]]
 for(let n=0;n<=10;n++)g['won'+n]=[String(n),G]
 await load(g)
}
// Octave variable names, assignment, boolean comparison and loop are quoted
// from the 1491.0 and 1503.0 projector views. The old prompt scroll is omitted.
const source=[
 ['N',' = ','20;'],['f',' = ','0.1;'],['answer',' = ','"";'],['for ','n',' = ','1:N'],
 ['  outcome',' = ','( rand(1,1) < f );'],['  answer',' = ','sprintf( "%s%d", answer, outcome );'],['endfor'],['disp','(answer);']
]
const demo=[['T',' = ','1000;'],['for ','t',' = ','1:T'],['  ans',' = ',"input('.');"],['  lottery'],['endfor']]
function listing(t,code,x,y,s,start,step){
 for(let i=0;i<code.length;i++){
  let parts=code[i],a=start+step*i
  c.font=textFont(s)
  let l=x
  for(let j=0;j<parts.length;j++){
   let col=parts.length===1?V:(j===0?(parts[j]==='for '?V:C):j===1?W:Y)
   let text=parts[j]
   label(text,l,y+i*1.43*s,s,col,E(t,a,a+.52),{align:'left'})
   l+=c.measureText(text).width
  }
 }
}
function program(t){
 let p=E(t,1482.18,1487.92),off=E(t,1512.15,1516.83)
 // The original tickets wait on the right as the two little programs are displayed.
 for(let i=0;i<3;i++)prev.ticket(i,mix(mix(960,1410,p),960,off),mix(mix(prev.ys[i],[259,445,641][i],p),prev.ys[i],off),mix(mix(1,.495,p),1,off))
 scope(1-E(off,.01,.14),()=>{
  listing(t,source,120,107,43,1487.32,.16)
  listing(t,demo,120,606,39,1501.46,.18)
  const refs=[[1490.97,1492.89],[1493.16,1494.84],null,[1495.03,1497.92],[1497.92,1499.21],[1499.19,1501.36]]
  refs.forEach((r,i)=>{
   if(!r)return
   const p=win(t,...r,.33),y=107+i*1.43*43
   along(59,y,100,y,E(p,0,.95),Y,4,p,14)
  })
  along(60,606,100,606,E(t,1502.16,1502.61),Y,4,win(t,1502.14,1505.84),14)
 })
}
function cookie(x,y,s=1,ang=0){
 // A short visual response to his warning about eating the chocolate biscuit.
 // An unbranded illustration; no picture of a lecturer or a confectionery logo.
 local(x,y,s,()=>{
  ellipse(0,10,98,84,'#BA5D34',0)
  ellipse(0,3,98,84,'#F1A85E',0)
  ellipse(0,0,99,83,'#71351E',0)
  ellipse(0,-4,98,83,'#A15333',0)
  c.save();c.beginPath();c.ellipse(0,-4,90,76,0,0,Math.PI*2);c.clip()
  for(let i=-5;i<=5;i++){
   let x=i*24
   const d='M '+(x+31)+' -95 q -63 83 -98 191'
   ink(d,'#72311F',10,1)
   const h='M '+(x+39)+' -95 q -63 83 -98 191'
   ink(h,'#C87548',4.7,1)
  }
  c.restore()
  ellipse(0,-4,91,76,'#E38E53',3.5)
  ink('M -74 -51 Q -52 -82 -7 -83','#FFCC91',4.3)
 },ang)
}
function snack(t){
 const m=E(t,1587.18,1588.99),p=win(t,1587.3,1595.62,.81)
 scope(p,()=>{
  const x=1700,y=464
  cookie(x,y+(1-m)*53,1.26,-.41+(1-m)*.4)
  ink('M '+(x-111)+' '+(y+139)+' L '+(x+113)+' '+(y-141),R,10,E(t,1590.29,1591.11))
 })
}
// Only the handout uses a full address space. Here every bit of the shorter
// classroom experiment is fixed by N=20, his two explicit positions and f=0.1.
function bits(str,x,y,d,size,t,a=-1,b=0,alpha=1){
 for(let i=0;i<str.length;i++){
  let u=a+(b-a)*i/str.length
  mark(str[i]==='1'?'i':'z',x+d*(i-(str.length-1)/2),y,size,t,u,u+(b-a)*1.2/str.length,alpha)
 }
}
function parameters(t,x,y,size,newN=0){
 const u=1-E(t,1797.47,1798.81)
 row(t,x-2.64*size,y,size,[['N',1520.44,1521.43],['eq',1521.45,1521.98],[newN?'N1000':'N20',newN?1802.24:1522.09,newN?1804.24:1523.39,newN?1:u]],.21)
 row(t,x+2.38*size,y,size,[['f',1524.09,1524.61],['eq',1524.67,1525.04],['bias',1525.06,1526.31]],.19)
}
function candidates(t){
 let edit=E(t,1517.09,1520.09),open=E(t,1585.95,1588.69)*(1-E(t,1595.23,1597.64))
 let run=E(t,1620.03,1625.22),post=E(t,1747.68,1751.37),p=run*(1-post),move=E(t,1764,1766.17)
 const x=mix(960,829,open),d=mix(mix(mix(62,56,open),60,p),54,move)
 const y0=mix(230,102,p),dy=mix(226,112,p)
 scope(1-E(run,0,.42),()=>parameters(t,x,79,57))
 for(let i=0;i<3;i++){
  const y=mix(y0+i*dy,[148,349,453][i],move)
  const key='cap'+i
  if(edit<1){
   scope(1-E(edit,.09,.95),()=>{
    c.beginPath();c.rect(48,0,1664,890);c.clip();prev.ticket(i,960,prev.ys[i],1)
   })
  }
  const named=win(t,...[[1610.87,1615.33],[1615.32,1616.88],[1616.88,1619.28]][i],.4)
  const capX=mix(mix(mix(mix(1766,1679,edit),1494,open),1719,p),1628,move)
  const capY=mix(prev.ys[i],y,edit)
  mark(key,capX,capY,mix(94,86,edit)-22*p-16*move,t,-1,0,1)
  let [a,b]=[[1533.64,1537.08],[1541.08,1547.63],[1558.27,1570.24]][i]
  if(i===1){
    bits('11',x-9*d,y,d,79-13*p,t,a,a+1.04)
    bits('0'.repeat(18),x+d,y,d,79-13*p,t,a+1.26,b)
    scope(win(t,1549.02,1558.18,.53),()=>{
     for(let k=0;k<2;k++){
      let m=k?1549.1:1551.62,v=E(t,m,m+1.06),X=x+d*(k?1:-9),w=(k?17.65:1.82)*d
      if(v)brace(X,y+49,w*v,33,k?C:Y,v)
      mark(k?'a18':'a2',X,y+122,50,t,m+1.02,m+1.75)
     }
    })
  }else bits(tickets[i],x,y,d,79-13*p,t,a,b)
  const cheering=i===0?win(t,1758.46,1764.4):0
  const emphasis=Math.max(named,cheering)
  along(x-9.92*d,y+51,x+9.92*d,y+51,E(emphasis,0,1),colours[i],5,emphasis)
  if(i===2){
   let u=win(t,1577.13,1585.07)
   for(let index of [2,19]){
    let xx=x+(index-9.5)*d
    along(xx,y+97,xx,y+43,E(u,0,.94),Y,4.5,u,17)
   }
  }
 }
 snack(t)
}
function record(t){
 let n=runs.findLastIndex(v=>v[0]<=t)
 let start=E(t,1623.74,1625.22),leave=E(t,1747.68,1751.37)
 scope(start*(1-E(leave,0,.1)),()=>{
  line(243,405,1765,405,B,4.2)
  label('wins',184,48,39,G)
  for(let j=0;j<3;j++){
   let tally=n<0?0:counts[n][j]
   const last=n>=0&&runs[n][1]===tickets[j]?runs[n][0]:-10
   const v=E(t,last,last+.28)
   if(v<1&&tally>0)mark('won'+(tally-1),184,102+j*112,62,t,-1,0,1-E(v,0,.43))
   mark('won'+tally,184,102+j*112,62,t,last+.065,last+.27)
   if(tally&&j===0)for(let k=0;k<tally;k++)disk(124+13.5*k,150,4.2,G,k===tally-1?v:1)
  }
 })
 if(t<1632.24){
  scope(win(t,1627.44,1632.23,.56),()=>{
   say('octave:1>  DEMO',960,536,50,W,t,1627.47,1628.84)
   say('warning: ans is no longer a built-in variable',960,661,46,Y,t,1629.08,1630.88)
  })
 }
 if(n<0)return
 const near=win(t,1714.02,1720.41,.53)
 scope(1-E(t,1747.52,1748.84),()=>{
  // The terminal advances even while he is still commenting on an older
  // result. Keep the last three draws legible, notably 1713.04 (B + 1 bit).
  for(let i=n;i>=Math.max(0,n-3);i--){
   let next=runs[n][0],v=E(t,next,next+.19)
   const age=n-i,pos=Math.max(0,age-1+v)
   let alpha=age===3?1-E(v,0,.32):1
   if(age===0)alpha=E(v,.44,1)
   const yy=502+140*pos
   if(yy>837)continue
   let w=runs[i][1]===tickets[0]
   bits(runs[i][1],960,yy,60,64,t,-1,0,alpha)
   if(w&&alpha>.001){
    const hit=E(t,runs[i][0]+.09,runs[i][0]+.37)
    along(359,yy+47,1559,yy+47,hit,G,5,alpha)
    mark('cap0',1719,yy,61,t,runs[i][0]+.17,runs[i][0]+.4,alpha)
   }
   if(i===35&&age===2){
    const xx=960-.5*60
    const m=near*E(v,.16,1)
    along(960-9.93*60,yy+43,960-8.09*60,yy+43,E(m,0,.85),Y,5,m)
    along(960-9.93*60,258,960-8.09*60,258,E(m,0,.85),Y,5,m)
    along(xx,yy-90,xx,yy-36,E(t,1717.67,1718.84),R,5,m,20)
    along(xx-17,yy+42,xx+17,yy+42,E(t,1718.82,1719.24),R,5,m)
   }
  }
 })
 if(t>=1765.26)return
 label('wins',184,129,48,G,win(t,1749.01,1765.25,.55))
 for(let i=0;i<3;i++)mark('won'+counts[n][i],184,230+226*i,76,t,[1749.63,1751.88,1753.53][i],[1751.27,1752.91,1754.85][i],1-E(t,1764.03,1765.18))
}
module.exports={init,program,candidates,record,cookie,bits,parameters,tickets,runs}


// His comparison is "two ones anywhere" versus one particular all-zero
// sequence. Use two more observed rows; not a histogram of this short run.
function compare(t){
 for(let j=0;j<2;j++)bits(runs[[0,6][j]][1],960,557+j*104,54,79,t,1766.24+.73*j,1766.94+.73*j)
 mark('dots',960,765,78,t,1767.76,1768.42)
 let a=E(t,1766.38,1768.21),b=E(t,1768.66,1770.31)
 if(a>.005)braceSide(342,290,771,'a2',a,Y)
 if(b>.005)braceSide(342,87,204,'z',b,C)
 const f=win(t,1775.38,1779.98),g=win(t,1780.15,1783.98)
 for(let j=0;j<4;j++)along(414,400+j*104,1504,400+j*104,E(f,0,.81),Y,3,f)
 along(413,204,1504,204,g,C,5,g)
}
function braceSide(x,y,y2,k,p,col){
 local(x,(y+y2)/2,1,()=>brace(0,0,(y2-y)*p,36,col,p),Math.PI/2)
 mark(k,x-179,(y+y2)/2,71,1,-1,0,p)
 label('ones',x-98,(y+y2)/2,50,W,p)
}
function recap(t){
 if(t<1789.84){
  // The ticket rows withdraw, leaving the original chalk parameters.
  scope(1-E(t,1788.11,1789.84),()=>{
   candidates(t)
   record(t)
   if(t>=1764)compare(t)
  })
 }
 if(t<1782.91)return
 const ret=E(t,1783.21,1787.89)
 const coda=E(t,1807.7,1810.52),lift=E(t,1808.36,1811.94)*(1-E(t,1820.37,1823.66))
 const x=960-206*lift
 scope(ret,()=>{
  // Spoken question from the original slide, then his very short board version.
  const chalk=E(t,1807.7,1810.52)
  const y=209+37*(1-E(t,1789.48,1790.56))
  say('To have a',x-276,y,70,W,t,1787.92,1788.77,1-chalk)
  mark('pct',x+2,y,77,t,1788.77,1789.44,1-chalk)
  say('chance',x+251,y,70,W,t,1789.39,1790.19,1-chalk)
  say('To have a',x-276,209,70,W,t,1826.37,1828.24)
  mark('pct',x+2,209,77,t,1828.32,1830.38)
  say('chance',x+251,209,70,W,t,1830.44,1832.78)
  say('of winning at lowest possible cost,',x,327,62,W,t,1790.11,1791.9,1-coda)
  say('which tickets would you buy?',x,689,67,W,t,1791.95,1794.03)
  if(t>=1801.65)parameters(t,x,490,69,1)
  if(coda>0)along(x-371,285,x+371,285,E(t,1832.78,1833.41),Y,4,1)
 })
 // Brown and gold crinkled wrapper in the live demonstration (1813–1818).
 scope(lift,()=>{
  local(1557,478,1,()=>{
   c.rotate(.09*lift+.012*Math.sin(21*t)*win(t,1810,1814))
   let opening=E(t,1811.16,1813.88)
   cookie(-14,-96*opening,1.06,-.29)
   const p='M -124 -66 l31 -21 20 19 19 -12 20 14 21 -20 22 10 19 -14 16 17 22 -14 21 22 25 -13 11 13 L122 177 -122 177 Z'
   fill(p,'#9A372D')
   ink(p,'#F7B552',4,1)
   fill('M-117 78 L118 -6 119 76 -117 160 Z','#D76236')
   ink('M-120 -27 L-119 155 L119 155',Y,5,1)
   for(let i=0;i<17;i++)line(-115+i*14,158,-115+i*14,174,'#FFC755',5)
   ink('M80 -56 L91 -31 109 -29 M -93 -43 l17 8 -10 43 M-58 143l-5 -23', '#FFD980',3.6)
  })
 })
}
module.exports.recap=recap
