'use strict'
const S=require('./a-table.cjs')
const {hypothesis,expression}=require('./a-guess.cjs')
const {c,E,mix,scope,letters,ink,rgb,dot,at,row,paint,layout,slide,rule,under,underline,win,box,words,probs,table,bucket,hint,bit,Y,C,G,T,V,O,W,B,R,K}=S
// MacKay's bucket, 510–607. One slot per bit. A row's height is p_i, not
// a count obtained from a made-up file. Area counts expected bits directly.
// The four possible words retain their order and colour throughout.
const height=[224,112,56,56], yTop=[278,510,630,694]
function bowl(t,u){
 const x=mix(1504,480,u),y=440
 const a=E(t,511.79,514.45)
 scope(1,()=>{
  c.translate(x-1504,0)
  ink('M1184 232 C1231 182 1790 183 1837 232',B,4,E(t,511.86,512.67))
  ink('M1186 232 L1241 780 C1245 830 1778 833 1781 781 L1837 232',C,5,a)
  ink('M1184 232 C1237 274 1783 274 1837 232',C,4.7,E(t,514.04,514.76))
  ink('M1202 302 C1228 -3 1799 -12 1822 302',C,3.8,E(t,512.61,514.62),.82*(1-E(t,526.25,528.96)))
  // A narrow handle that lifts away as he puts the first word in.
 })
 const au=win(t,551.92,567.84,1.29)+win(t,601.36,603.66,.53)
 const nu=win(t,524.72,529.61,.88)+win(t,539.76,548.29,.83)+win(t,569.05,578.09,.81)+win(t,596.94,601.28,.64)
 const reveal=E(t,534.87,541.12)
 for(let i=3;i>=0;i--){
   const width=127,lo=[521.22,519.03,516.17,514.47][i],s=[74,72,52,52][i]
   const h=height[i],w=words[i]
   const tx=x-125, ty=yTop[i]+h/2
   const py=yTop[i]
   const value=win(t,[542.37,543.9,545.36,546.46][i],[544.00,545.36,546.46,548.22][i],.44)
   const p=E(t,lo,lo+2.13)
   if(p<=.0001)continue
   const stabilise=E(t,lo+1.39,lo+2.13)
   dot(probs[i],x-185,ty,Math.min(s,h*.780),1,-1,0,stabilise)
   for(let j=0;j<w.length;j++){
    const [X,Y0]=bit(bucket,i,j)
    const target=tx+(j+.5)*width
    const jump=p<.62?E(p,0,.62):1
    const fall=E(p,.62,1)
    const xx=mix(X,target,jump), yy=mix(mix(Y0,145,jump),ty,fall)
    const one=w[j]==='1', col=one?Y:C
    const fg=one?rgb(Y,'#FFF15C',nu*.86):C
    const g=one?nu:0,hot=value*one
    const from=mix(.78,.97,one?nu:au)
    const opacity=stabilise*(one?.68+.16*g+.11*hot:.70-.47*nu)
    scope(stabilise,()=>{
      box(target-width/2,py,width-4,h,fg,opacity*.57)
      const q=col
      rule(t,target-width/2,py+h,target+width/2-4,py+h,lo+1.70,lo+2.19,q,3+2*hot,from)
      if(au>.01||g>.01)S.wrap(t,target-2,ty,width-6,h-2,-1,0,one?Y:C,(au+g)*.98,2.7)
    })
    // Delay the travelling copy until it has cleared the table.
    dot(one?'b1':'b0',xx,yy,mix(73,s,fall),1,-1,0,E(jump,.48,.84))
   }
 }
}
function denominator(t,x,y,s){
 const p=layout(x,y,s,[['sum',562.09,564.69],['pr',564.79,565.72],['len',565.91,567.55,.075]],.14)
 return paint(t,p)
}
function numerator(t,x,y,s){
 const p=layout(x,y,s,[['sum',572.44,574.08],['pr',574.11,575.19],['num',575.37,577.06,.075]],.14)
 return paint(t,p)
}
function ratio(t,x,y,s,dy=1.29){
 const ctx=x+s*1.34
 const main=row(t,x-s*.95,y,s,[['p1',529.13,531.24],['eq',531.25,532.37]],.17,1)
 rule(t,ctx-2.05*s,y,ctx+2.05*s,y,560.41,562.11,W,.061*s)
 const den=denominator(t,ctx,y+dy*s,s*.84),num=numerator(t,ctx,y-dy*s,s*.84)
 return {ctx,main,den,num}
}
function filling(t){
 const turn=E(t,548.98,554.41)
 scope(1-E(t,548.27,551.47),()=>{
  table(t,bucket)
  hint(t,bucket,'f',536.18,539.05,O,.37)
  for(let i=0;i<4;i++){
   const a=[542.31,544.09,545.27,546.60][i],y=bucket.y+bucket.dy*i
   const alpha=win(t,a,a+1.78,.4)
   rule(t,bucket.w+112,y+52,bucket.n-31,y+52,a,a+.6,T,3.6,alpha,16)
  }
 })
 const swap=win(t,578.33,596.94,1.49)
 if(t<610.4)scope((1-swap)*(1-E(t,606.61,610.18)),()=>bowl(t,turn))
 if(swap>0)scope(swap,()=>{
  const p=hypothesis(t,482,564,97,true)
  const y=p[2].y,x=p[2].x
  rule(t,x-141,y-118,x+130,y+139,578.38,579.64,R,5)
  rule(t,x+136,y-118,x-141,y+139,579.69,580.46,R,5)
  // f_i = n_i / l_i, with the lecturer's arrow back to the f_i in the old sum.
  const z=row(t,460,210,88,[['frac',582.82,583.99],['eq',584.02,584.68]],.15,1)
  dot('num',537,131,80,t,584.75,586.44)
  rule(t,474,210,609,210,586.62,587.35,W,4.5)
  dot('len',537,291,80,t,587.77,589.42)
  const ext=p[4].x
  ink('M 619 238 Q 749 281 '+ext+' 457',O,4,E(t,585.30,587.06))
  rule(t,ext,457,ext,497,587.03,587.44,O,4,1,19)
 })
}
function averaging(t,exit=0){
 const turn=E(t,551.52,556.29)
 const x=mix(mix(1504,1364,turn),470,exit)
 const y=mix(mix(101,465,turn),162,exit)
 const s=mix(101,70,exit)
 const r=ratio(t,x,y,s)
 const spans=[[r.den,565.10,567.83,G],[r.num,575.26,578.67,T],
   [r.num,589.88,592.82,T],[r.den,593.29,596.38,G],
   [r.num,596.91,601.31,T],[r.den,601.51,603.84,G]]
 for(const [p,a,b,col] of spans){
  const z=win(t,a,b,.64)
  if(!z)continue
  const side=p===r.den?1:-1
  const yy=p[1].y+side*21
  rule(t,p[2].r+92,yy,p[2].r+17,yy,a,a+.54,col,4.9,z,18)
 }
 return r
}
function count(t){
 const exit=E(t,607.59,612.50)
 if(t<610.18)filling(t)
 averaging(t,exit)
 if(t<609.71)return
 const away=E(t,664.09,669.07)
 const x=mix(959,691,away),s=mix(91,72,away),y=552+6*away
 const width=6.88*s
 rule(t,x-width,y+1.24*s,x+width,y+1.24*s,610.70,615.33,W,5.4)
 const p=expression(t,x,y,s,true)
 // The board gives the denominator from memory; the extra L=H(X) is
 // already established. Keep that equality visible as the 7/4 arrives.
 const q=row(t,1386,158,95,[['L',633.14,635.57],['eq',635.62,636.13],
   ['HX',636.18,638.14],['eq',639.85,640.82],['seven4',640.94,644.42]],.24)
 const den=layout(x,y+2.62*s,s,[['seven4',640.69,643.99]])[0]
 paint(t,[den])
 under(t,den,646.52,647.69,V,.87,win(t,646.52,650.18,.51))
 // Draw overbraces in the order of his chalk (third, fourth, second).
 for(const [j,a,b,k] of [[2,652.73,655.44,'quar'],[3,656.67,659.88,'thr8'],[1,660.24,662.53,'quar']]){
   const l=p[j*4].l,r=p[j*4+2].r
   const st=(l+r)/2
   const v=E(t,a,a+.91)
   if(v>0){
    scope(v,()=>S.brace(st,y-.87*s,r-l,-.25*s,T,1))
    dot(k,st,y-1.73*s,s*.74,t,a+.88,b)
    underline(t,st,y+.827*s,r-l,663.85+j*.45,664.49+j*.45,T,4,win(t,663.85+j*.45,666.44+.38*j,.52))
   }
 }
 if(t<666.21)return
 const x2=1458
 dot('eq',1288,642,89,t,666.47,667.43)
 dot('seven8',x2,559,92,t,667.36,669.16)
 rule(t,x2-88,642,x2+88,642,668.87,669.43,W,5.5)
 const z=E(t,669.41,670.94)
 dot('seven4',mix(den.x,x2,z),mix(den.y,724,z),mix(s,92,z),1,-1,0,z)
 const f=row(t,1713,642,107,[['eq',670.67,671.50],['half',671.51,672.77]],.21)
 under(t,f[1],672.73,673.82,Y,.87,win(t,672.72,675.16,.44))
}
function last(t) {
 const u=E(t,675.47,679.33),v=E(t,674.43,675.47)
 if(v<1)scope(1-v,()=>count(t))
 if(v<=0)return
 scope(v,()=>{
  const x=960,y=427
  const p=layout(x-433,y,130,'L eq HX',.20)
  const start=layout(1386,158,95,'L eq HX eq seven4',.24)
  paint(t,p.map((r,i)=>slide(start[i],r,u)))
  rule(t,901,y,1078,y,678.72,680.42,G,5.2,1,24)
  const r=layout(x+445,y,147,['p1','eq','half'],.21)
  const end=layout(1713,642,107,'eq half',.21)
  const letter=layout(1496,642,107,[['p1',675.42,676.78]])[0]
  paint(t,[slide(letter,r[0],u),slide(end[0],r[1],u),slide(end[1],r[2],u)])
  const emphasis=win(t,680.02,685.94,.65)
  underline(t,x-433,y+117,579,680.34,681.62,G,4.8,emphasis)
  letters('no correlations',x,709,71,C,t,685.07,687.58)
  const emph=win(t,691.82,699.73,1.01)
  underline(t,x,777,470,695.04,696.80,C,4,emph)
  // A single broad stroke on the implication, as he contrasts this with the long sum.
  rule(t,901,y,1078,y,703.89,705.48,Y,6.2,win(t,703.88,709.88,.72),24)
 })
}
function draw(t){
 if(t<674.43)count(t)
 else last(t)
}
module.exports={draw,last}
