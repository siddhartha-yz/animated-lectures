'use strict'
// p.30. MacKay puts 1/l in p and changes his definition of Z. Keep a
// single visible lambda going from the front of the bracket to the
// denominator. None of the displayed code is executed.
const {E,mix,math,load,row,layout,paint,at,letters,rule,underline,under,hand,line,ink,win,scope,C,Y,W,L,G,O,B}=require('./chalk.cjs')
const M=require('./window.cjs'),P=require('./c-board.cjs')
async function init(){
 await P.init()
 await load({
  'cg.p':[math`\mathtt{p(x,l)}`,G],'cg.exp':[math`\mathtt{exp(-x/l)}`,W],
  'cg.div':math`\mathtt{/}`,'cg.Z':[math`\mathtt{Z(l)}`,Y],
  'cg.l':[math`\mathtt l`,Y],'cg.-':math`\mathtt{-}`,'cg.eq':math`\mathtt{=}`,
  'cg.expa':math`\mathtt{exp(-a/l)}`,'cg.expb':math`\mathtt{exp(-b/l)}`,
  'cg.a':[math`\mathtt{a=1}`,Y],'cg.b':[math`\mathtt{b=20}`,Y],
  'cg.lam':[math`\lambda`,Y],'cg.arrow':math`\longrightarrow`,
  'cg.Zcall':[math`(\lambda)`,Y],'cg.ell':['l',Y],
  'cg.like':[math`\mathtt{like(l)}`,G],'cg.*':math`\ast`,
  'cg.3':[math`\mathtt{p(3,l)}`,C],'cg.5':[math`\mathtt{p(5,l)}`,B],'cg.12':[math`\mathtt{p(12,l)}`,L],
  'cg.a1':[math`a=1`,Y],'cg.b20':[math`b=20`,Y],
 })
}
function statement(t,id,x,y,size,a,b,align=0){
 const entries=[
  ['cg.p','cg.eq','cg.exp','cg.div','cg.Z','cg.div','cg.l'],
  ['cg.Z','cg.eq','cg.expa','cg.-','cg.expb'],
  ['cg.like','cg.eq','cg.3','cg.*','cg.5','cg.*','cg.12'],
 ][id]
 const widths=layout(0,0,size,entries,.11,0)
 const w=widths.at(-1).r
 const ps=entries.map((k,i)=>[k,a+(b-a)*widths[i].l/w,a+(b-a)*(widths[i].r/w)])
 return row(t,x,y,size,ps,.11,align)
}
function chalk(t,u){
 const y=253,z=491,s=56
 P.cond(t,318,y,s,'plot',1755.08,1757.12)
 at('cb.eq',479,y,s,t,1757.21,1757.69)
 P.power(t,670,y-s*.87,s,'x',[1757.47,1757.88,1758.12,1758.59,1759.18])
 const width=95+42*u
 rule(t,670-width,y,670+width,y,1758.81,1759.38,W,3.23)
 const d=E(t,1768.91,1770.17)
 const Zx=670-17*d
 at('cb.Z',Zx,y+52,s,t,1759.45,1760.3)
 at('cg.Zcall',Zx+61,y+52,s,t,1769.18,1770.62)
 const Zl=189-78*d
 at('cb.Z',Zl,z,s,t,1760.53,1761.12)
 at('cg.Zcall',Zl+61,z,s,t,1769.82,1770.66)
 at('cb.eq',265,z,s,t,1761.1,1761.48)
 at('cb.λ',mix(342,574,u)-56*4*u*(1-u),mix(z,y+52,u)-23*4*u*(1-u),s,t,1761.5,1762.45)
 at('cb.[',397-49*u,z,s,t,1762.39,1762.82)
 P.power(t,496-49*u,z+5,s,'a',[1762.89,1763.21,1763.42,1763.71,1764.16])
 at('cb.minus',613-49*u,z,s,t,1764.07,1764.45)
 P.power(t,730-49*u,z+5,s,'b',[1764.42,1764.83,1764.99,1765.09,1765.49])
 at('cb.]',837-49*u,z,s,t,1765.36,1765.87)
}
function draw(t){
 const up=E(t,1768.93,1771.31)
 const curtain=1-E(t,1775.05,1779.95)
 if(curtain>0)scope(curtain,()=>{
  chalk(t,up)
  const a=statement(t,0,986,250,49,1747.21,1751.22)
  const b=statement(t,1,986,492,49,1751.01,1754.42)
  letters('gnuplot',1282,773,63,L,t,1744.37,1746.43,1-E(t,1758.82,1761.27))
  row(t,1327,702,52,[['cg.lam',1761.23,1761.81],['cg.arrow',1761.68,1762.49],['cg.ell',1762.31,1763.15]],.17)
  under(t,a[0],1754.62,1756.77,G,.78,1-E(t,1758.33,1761.68))
  const from=(p,y,a,b,u,col)=>underline(t,(p[0].l+p.at(-1).r)/2,y,p.at(-1).r-p[0].l,a,b,col,3.3,u)
  from(a,305,1763.52,1764.93,1-E(t,1765.24,1766.89),G)
  from(b,549,1764.98,1766.39,1-E(t,1767.6,1770.36),Y)
  from(a.slice(-2),304,1768.91,1770.14,1-E(t,1773.32,1775.12),Y)
  at('cg.a',1570,702,48,t,1773.93,1774.94)
  at('cg.b',1756,702,48,t,1774.89,1776.04)
 })
}
module.exports={init,draw,statement}
