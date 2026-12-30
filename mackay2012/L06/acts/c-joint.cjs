'use strict'
const S=require('./c-kit.cjs')
const {E,mix,win,scope,letters,label,textFont,dot,row,rule,win:fade,under,underline,wrap,brace,line,c,box,ink,hand,curve,path,tip,pulse,rgb,C,G,Y,R,T,V,B,O,W,ring,disk,card,pair,prefs,layout,paint}=S
// Add one connected v to the alphabet in core/hand. The remaining letters
// in everything use the course's standard single strokes.
function everything(t,x,y,s,alpha=1){

 scope(alpha,()=>{
  c.translate(x,y);c.scale(s,s)
  hand('e',-214,0,1,t,1971.57,1971.93,Y)
  ink('M-184 -12 C-182 2 -177 31 -170 29 Q-153 16 -145 -14 Q-150 -3 -136 -6',Y,5.55,E(t,1971.92,1972.15))
  hand('erything',55,0,1,t,1972.13,1974.46,Y)
 })
}
function quote(t,small=false){
 // Word boundaries follow chalk, not the faster spoken quotation.
 const v=small?1:E(t,1997.12,2001.62)
 const x=mix(960,1370,v),y=mix(281,228,v)
 const s=mix(81,48,v)
 const words=[['Always',1960.74,1962.88],['write',1962.86,1964.47],['down',1964.39,1966.28],
  ['the',1966.25,1967.16],['probability',1967.12,1970.81],['of',1970.92,1971.69]]
 c.font=textFont(s)
 const w=words.map(r=>c.measureText(r[0]).width),gap=s*.25,total=w.reduce((a,b)=>a+b,0)+gap*5
 let q=x-total*.5
 for(let j=0;j<6;j++){
  const [txt,a,b]=words[j]
  letters(txt,q+w[j]/2,y,s,W,t,a,b)
  q+=w[j]+gap
 }
 const middle=mix(482,376,v)
 everything(t,x,middle,mix(2.01,1.44,v))
 underline(t,x,mix(645,482,v),mix(1324,717,v),1974.72,1976.41,Y,mix(4.2,3.4,v))
 const place=mix(1346,1530,v)
 const s2=mix(62,49,v)
 letters('©',place-2.69*s2,mix(737,556,v),s2,C,t,1977.04,1978.64)
 letters('Steve Gull',place+.16*s2,mix(737,556,v),s2,C,t,1978.66,1982.07)
 if(!small)underline(t,x+total*.27,y+s*.7,s*4,1989.28,1992.77,C,4,win(t,1989.28,1995.68,.92))
}
const left=377,top=318,w=228,h=218
const xx=i=>left+w*(i+.5),yy=i=>top+h*(i+.5)
function matrix(t,opt={}){
 const {tag=true,highlight=true}=opt

 const condition=highlight?E(t,2065.29,2067.19):0
 const tx=left+w
 letters('front',tx,116,73,C,t,2001.43,2004.33)
 letters('reverse',163,top+h,58,Y,t,2004.39,2006.82)
 for(let i=0;i<3;i++){
   let j=[0,2,1][i],x=left+w*j,y=top+h*j
   rule(t,x,top-27,x,top+h*2+25,2006.66+i*.53,2007.17+i*.53,W,3.75)
   rule(t,left-21,y,left+w*2+18,y,2007.50+i*.67,2008.13+i*.67,W,3.75)
 }
 for(let i=0;i<2;i++){
   const a=i?'cB':'cW'
   dot(a,xx(i),236,81,t,2014.54+1.15*i,2015.36+1.13*i)
   dot(a,309,yy(i),81,t,2017.04+.85*i,2017.93+.89*i)
 }
 const times=[2025.74,2042.25,2044.76,2029.37]
 for(let k=0;k<4;k++){
   const X=xx(k%2),Y0=yy(+(k>=2)),q=k===0||k===3?'fthird':'fsix'
   const b=times[k]
   dot(q,X,Y0,90,t,b,b+1.03)
 }
 if(tag){
   const t1=win(t,2024.93,2027.47,.61)
   const t2=win(t,2028.32,2030.89,.59)
   const t3=win(t,2033.07,2040.31,.64)
   const t4=win(t,2040.30,2044.71,.53),t5=win(t,2044.52,2046.31,.53)
   for(let [i,j,a] of [[0,0,t1],[1,1,t2],[1,0,t3+t4],[0,1,t3+t5]]){
    if(a>0)wrap(t,xx(i),yy(j),w-18,h-18,-1,0,i===j?C:Y,Math.min(1,a),3.8)
   }
   underline(t,tx,809,w*2.09,2046.26,2048.22,G,4,win(t,2046.26,2051.81,.74))
 }
 if(condition>0){
   const x=xx(0),y=493
   wrap(t,x,491,w-16,598,2065.13,2067.86,C,1,4)
   underline(t,x,281,108,2068.21,2069.46,C,4.6,win(t,2068.25,2077.04,.94))

 }
}
function examples(t){
 // The third card is the source of both off-diagonal cells. Unfold it
 // towards its two orientations only when he says fifty-fifty.
 const k=E(t,2036.01,2038.51),r=E(t,2039.31,2041.28)
 const x0=1371

 for(let j=0;j<3;j++){
   let x=x0+278*(j-1),y=367
   const m=[2021.24,2027.31,2032.32][j]
   const z=E(t,m,m+2)
   let a=j===2?1:1-E(t,2034.53,2036.14)
   scope(z*a,()=>{
    if(j<2)pair(t,prefs[j],x,y,112)
    if(j===2){
      const tx=mix(x,x0,k)-196*r
      pair(t,'BW',tx,y,112+22*k)
      if(r>0)scope(E(t,2040.59,2041.83),()=>pair(t,'WB',x0+196*r,y,134))
    }
   })
   if(j<2)scope(a,()=>dot('fthird',x,593,91,t,[2025.36,2029.12][j],[2026.77,2030.32][j]))
   else{
    const X=mix(x,x0,k)
    dot('fthird',X,593,91,t,2033.68,2034.81,1-r)
    rule(t,x0-197,523,x0-197,576,2041.94,2042.83,Y,4,1,16)
    rule(t,x0+197,523,x0+197,576,2043.45,2044.78,Y,4,1,16)
    dot('fsix',x0-197,679,94,t,2042.22,2043.91)
    dot('fsix',x0+197,679,94,t,2044.36,2045.95)
   }
 }
}
function conditioning(t){
 const x=1383
 const small=E(t,2069.49,2072.58)
 const y=mix(287,136,small)
 const yy=y+105
 letters('then',x-252,y,61,W,t,2054.05,2055.52)
 letters('we can',x-92,y,61,W,t,2055.50,2057.79)
 letters('condition',x+19,yy,63,C,t,2057.71,2060.02,1,{align:'right'})
 letters('on',x+67,yy,62,W,t,2060.02,2060.82)
 letters('data',x+174,yy,63,Y,t,2060.78,2062.52)
 underline(t,x+174,yy+49,138,2062.53,2063.63,Y,3.9)
 const formula=row(t,x,441,65,[
  ['pr',2076.12,2077.55],['htail',2077.61,2080.32],['eq',2080.48,2081.63],
  ['cW',2082.26,2083.97],['slash',2072.64,2073.11],
  ['hhead',2072.96,2074.17],['eq',2074.20,2074.71],['cW',2074.74,2075.63],
  ['clos',2075.44,2076.23]
 ],.116)
 if(t<2083.74)return
 const v=E(t,2085.44,2088.60),alpha=E(t,2083.96,2085.92)
 const l=x-350,m=700/3
 // Take the two masses of the selected column and rescale them together.
 // The frame of reference is the full unit, so their widths truly double.
 const total=3*m
 const y0=599,h=50
 const p=1+v
 scope(alpha,()=>{
  rule(t,l,y0+h+8,l+total,y0+h+8,2083.86,2085.11,W,3.2)
  rule(t,l,y0+h-2,l,y0+h+22,2083.88,2084.43,W,3.4)
  rule(t,l+total,y0+h-2,l+total,y0+h+22,2084.61,2085.22,W,3.4)
  box(l,y0,m*p,h,C,.96)
  box(l+m*p,y0,m*p*.5,h,Y,.96)
  underline(t,l+m*p*.5,y0-27,m*p-12,2088.27,2089.82,G,4.7)
 })
 const q=row(t,x,774,105,[['eq',2088.42,2088.96],['a23',2089.00,2090.14]],.26)
 under(t,q[1],2090.21,2090.87,G,.73)
 under(t,q[1],2090.85,2091.53,G,.816)
 if(t>2094){
   const v=win(t,2095.34,2101.50,.76)
   scope(v,()=>{
    const k=row(t,x+275,774,99,[['halfW',2095.70,2096.84],['qm',2096.97,2097.70]],.19)
    underline(t,x+235,846,121,2097.16,2097.99,V,4.5)
   })
 }
}
function draw(t){
 if(t<2021.43)scope(1-E(t,2019.23,2021.29),()=>quote(t))
 if(t>1998.70)matrix(t)
 if(t>2021.06&&t<2054.06)scope(1-E(t,2050.72,2053.73),()=>examples(t))
 if(t>2053.10)conditioning(t)
 if(t>2106.07)underline(t,605,814,597,2110.73,2113.28,C,4.4)
}
module.exports={draw,matrix,quote,everything}
