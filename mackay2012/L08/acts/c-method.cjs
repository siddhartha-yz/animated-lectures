const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
// The matrix on p.30 has a different upper-left block from the (7,4) code.
const {bracket}=require('./b-matrix.cjs'),{bag}=require('./c-tickets.cjs')
async function init(){
 await load({mcGt:math`>0`,mcG:math`\geq`,mcEx:[math`\exists`,T],mcAv:[math`\left\langle P(\text{error})\right\rangle`,W],mcAvH:[math`\left\langle P(\text{error})\right\rangle_{\mathbf H}`,W],
 mcCap:[math`\max_{P_X} I(X;Y)`,W],mcR0:[math`R_{\text{code}}`,C],mcH:['H',G],mcE:[math`P(\text{error})`,Y],mcVar:[math`\mathbf H`,G]})
}
// See the slide, including the positions of all the continuation marks.
const corner=['1110010','0111001','1011100']
function huge(t,x,y,s,a=0,col=W,values=1){
 local(x,y,s,()=>{
  const u=a+1.05
  bracket(t,-380,-212,212,1,a,a+.91,col,5,31)
  bracket(t,380,-212,212,-1,a+.39,a+1.34,col,5,31)
  scope(values,()=>{
   for(let j=0;j<3;j++)for(let i=0;i<7;i++){
    const q=u+.33*j+.14*i
    dot('h'+corner[j][i],-314+i*60,-155+j*62,57,t,q,q+.5)
   }
   for(let l=0;l<3;l++)for(let j=0;j<3;j++)for(let i=-1;i<=1;i++){
    const f=E(t,u+1.34+l*.28+j*.06+.084*i,u+1.65+l*.28+j*.06+.083*i)
    disk(141+l*88+i*14,-93,3.6,G,f)
    disk(-314+j*180,31+64*l+i*13,3.6,G,f)
    disk(147+l*81+i*14,30+l*62+i*11,3.6,G,f)
   }
  })
 })
}
function given(t,x,y,s,a=0){
 row(t,x,y,s,[['sye',a,a+1.09],['mcGt',a+.79,a+1.56]],.16)
 row(t,x,y+146*s/81,s,[['syR',a+1.46,a+2.13],['sylt',a+2.12,a+2.74],['syC',a+2.69,a+3.48]],.16)
}
function approach(t){
 const bye=1-E(t,1817.58,1821.06)
 const m=E(t,1756.47,1761.77),step=E(t,1777.31,1782.62)

 scope(bye,()=>{
  const x=mix(965,393,m)
  scope(1-m,()=>{
   rule(t,966,440,575,634,1750.02,1751.45,T,4,1,19)
   rule(t,966,440,1350,634,1750.91,1752.37,Y,4,1,19)
   for(let j=0;j<2;j++)dot('hQ',j?1404:520,661,78,t,1751.26+.33*j,1752.3+.31*j)
  })
  dot('mcEx',x-178,246-91*m,105-18*m,t,1748.26,1750.06)
  letters('a good code',x+61,245-90*m,81-21*m,G,t,1748.74,1752.52)
  given(t,373,335,77,1762.87)
  const v=E(t,1806.43,1810.55)
  scope(1-v,()=>{
   letters('algorithm',1015-125*step,369,69,C,t,1759.79,1764.14)
   rule(t,531,372,801-122*step,372,1765.43,1767.5,C,4.25,1,24)
   scope(win(t,1768.2,1778.46,1.46),()=>{
    letters('symbol code',1410,634,62,W,t,1769.4,1771.9)
    letters('Huffman',1017,184,74,Y,t,1771.15,1773.38)
    rule(t,1128,444,1296,565,1772.89,1774.87,Y,4,1,20)
   })
   rule(t,1086,372,1192,372,1781.1,1782.72,C,4,1,19)
   dot('Hmat',1252,367,74,t,1783.22,1785.1)
   huge(t,1580,371,.687,1784.08)
  })
  const q=E(t,1795.58,1799.46)

  scope(1-v,()=>{
   const X=1553-26*q
   row(t,X,599,61,[['mcR0',1788.21,1789.78],['mcG',1790.18,1792.25],['syR',1790.47,1791.74]],.17)
   row(t,X,719,56,[['syb',1792.65,1794.2],['sylt',1794.19,1794.81],['sye',1794.72,1795.43]],.14)
  })
  letters('constructive proof',698+128*v,646,74,G,t,1795.78,1798.83)
  scope(win(t,1798.12,1806.99,1.11),()=>hand('polite',697,755,.89,t,1799.27,1801.06,Y,5.1))
  // "non" is a physical insertion; keep the position of the original phrase.
  letters('non-',462,646,74,Y,t,1809.13,1810.32)
  if(v>0)scope(v,()=>{
   const h=E(t,1812.75,1815.72)
   for(let i=0;i<5;i++){
    const a=1809.68+.502*i
    const X=847+218*i
    huge(t,X,373-111*h,.237,a,i<4?T:G,0)
    dot('Hmat',X,373-111*h,55,t,a+.64,a+1.45)
   }
   letters('almost all',1294,430,68,Y,t,1813.25,1815.31)
  })
 })
}
module.exports={init,approach,huge,given}
