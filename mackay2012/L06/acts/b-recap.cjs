'use strict'
const S=require('./b-world.cjs')
const {E,mix,scope,underline,row,letters,layout,paint,slide,rule,dot,under,win,partitions,boundary,box,G,W,Y,C,V,O,T,R,brace}=S
// Begin on the final relation of a. Separate its L=H(X) equality into the
// two endpoints of the general bound only once the symbol code is named.
function length(t){
 const u=E(t,713.44,719.42)
 scope(1-E(t,713.21,716.92),()=>{
  rule(t,901,427,1078,427,-1,0,G,5.2,1,24)
  row(t,1405,427,147,'p1 eq half',.21)
  letters('no correlations',960,709,71,C)
 })
 const prev=layout(527,427,130,'L eq HX',.2)
 const top=E(t,742.45,747.24)
 const p=layout(960,469-167*top,120-13*top,[['HX'],['le',722.24,723.53],'L',['lt',728.52,729.36],['HX',729.23,730.89],['plus',730.90,731.57],['n1',731.56,732.62]],.182)
 // The two sides separate through distinct arcs rather than writing over each other.
 const left=slide(prev[2],p[0],u)
 const middle=slide(prev[0],p[2],u)
 left.y-=175*Math.sin(Math.PI*u)
 middle.y+=190*Math.sin(Math.PI*u)
 paint(t,[left,middle,p[1],...p.slice(3)])
 scope(1-E(t,713.69,714.98),()=>paint(t,[prev[1]]))
 scope(1-E(t,742.44,745.21),()=>{
   row(t,966,160,94,[['len',715.74,717.41],['eq',718.51,719.21],['log',719.26,720.40],['invP',720.42,721.49]],.18)
   letters('Huffman',960,702,78,W,t,726.82,728.74)
   under(t,p[2],728.92,729.76,G,.65,win(t,728.92,731.28,.43))
   under(t,p[6],731.46,732.92,Y,.65,win(t,731.46,735.15,.41))
 })
 if(t>741.2){
   const x=558
   const s=E(t,743.82,746.55),v=E(t,748.72,751.40)
   const y=540
   box(x,y,740*s,72,Y,.89)
   box(x,y+151,74*v,72,V,.95)
   dot('n1',444,y+36,90,t,744.34,745.54)
   dot('n01',444,y+187,89,t,749.89,751.51)
   letters('bit per character',1571,y+35,49,W,t,745.38,747.08)
   letters('bits per character',891,y+187,49,W,t,751.47,753.08)
   underline(t,444,y+244,110,754.08,755.01,V,3.8)
 }
}
function twins(t){
 // Same symbols, two copies of the sequence, as in the identical twin game.
 const v=E(t,758,761),sep=mix(0,437,v)
 for(const j of [-1,1]){
  const x=960+j*sep
  scope(j===1?v:1,()=>{
   row(t,x,475,103,[['x1',757.20,757.88],['x2',757.78,758.59],['dots',758.69,759.31],['xN',759.43,760.03]],.20)
   letters(j<0?'sender':'receiver',x,317,68,W,t,j<0?760.45:761.53,j<0?761.94:762.70)
   const z=E(t,761.42,763.47)
   brace(x,572,458,34,C,z)
  })
 }
 rule(t,800,475,1123,475,762.47,764.24,Y,4,1,25)
}
function worlds(t){
 const u=E(t,781.75,789.65)
 const x=mix(945,1286,E(t,776.85,780.09)),y=244
 letters('binary file',x+148,119,65,C,t,768.81,770.84)
 partitions(t,x,y,522,false,771.14)
 rule(t,x-191,505,x+297,505,773.92,776.13,R,3.9)
 if(t>776.87){
  letters('source file',529,119,65,Y,t,777.38,779.54)
  partitions(t,463,y,522,true,779.97)
  const point=E(t,781.99,784.09)
  const bounds=[y+522*.435,y+522*.87]
  for(const yy of bounds)rule(t,613,yy,1079,yy,782.45,784.51,Y,2.9)
  const lo=bounds[0],hi=bounds[1]
  rule(t,858,lo+9,858,hi-9,782.84,784.88,Y,4.2,1,18)
  rule(t,858,hi-9,858,lo+9,782.84,784.88,Y,4.2,1,18)
 }
}
function whole(t){
 const q=E(t,799.36,804.10)
 const p=row(t,960+384*(1-E(t,789.19,790.77)),369-135*q,121-14*q,[['ld',788.43,789.93],['le',790.00,792.53],
   ['log',793.27,794.53],['invX',794.38,796.97],['plus',795.31,796.34],['n2',795.95,797.04]],.22)
 row(t,960,642-166*q,94-16*q,[['X',796.15,796.76],['eq',796.81,797.24],['x1',797.25,797.63],
  ['x2',797.64,798.00,.06],['dots',797.98,798.54],['xN',798.43,799.15]],.15)
 const l=p[4].l,r=p[5].r
 underline(t,(l+r)/2,p[4].y+85,r-l,799.32,801.12,Y,4.4)
 const y=729
 const q2=row(t,960,y,77,[['HX',802.55,803.55],['le',803.53,804.39],['L',804.16,804.92],
  ['lt',804.67,805.25],['HX',805.17,806.43],['plus',806.00,806.58],['n1',806.47,807.15]],.17)
 letters('per character',1534,y,54,W,t,805.86,807.52)
 letters('whole file',1480,475,54,W,t,807.58,809.18)
 underline(t,(q2[5].l+q2[6].r)/2,y+62,q2[6].r-q2[5].l,807.19,807.95,Y,4.2)
}
function draw(t){
 if(t<759.91)scope(1-E(t,756.53,758.92),()=>length(t))
 if(t>757.12&&t<767.41)scope(1-E(t,764.45,767.34),()=>twins(t))
 if(t>764.39&&t<790.88)scope(1-E(t,788.12,789.52),()=>{
  letters('arithmetic coding',960,mix(751,110,E(t,766.14,768.91)),67,G,t,764.44,766.83,1-E(t,768.50,769.54))
  worlds(t)
 })
 if(t>788.12)whole(t)
}
module.exports={draw}
