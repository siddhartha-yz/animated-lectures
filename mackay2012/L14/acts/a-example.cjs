const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
const {discrete,sum}=require('./a-kl.cjs')
const {bandwidth,trace}=require('./a-curve.cjs')
async function init(){
 await load({ae43:math`\frac43`,ae34:math`\frac34`,ae14:math`\frac14`,aePlus:'+',aeN:'1',ae4:'4',aeE:[math`\epsilon`,Y]})
}
// Write Q||P first in the vote. MacKay swaps the two rows on the board.
function board(t){
 const turn=E(t,384.21,387.53),leave=E(t,426.35,429.81)
 const x=mix(838,287,turn),sz=mix(61,79,turn)
 const vanish=E(t,383.94,386.4)
 if(vanish<1)scope(1-vanish,()=>frame(430-187*vanish,440,1-.508*vanish,()=>discrete(t),430,440))
 const y1=241-92*leave,y2=617
 const a=E(t,358.7,361.88)
 const mv=E(t,428.71,433.56)
 const q=t<433.56&&a>0?sum(t,true,mix(x,752,mv),mix(y2,136,mv),mix(sz,71,mv),false,358.98,362.07):null
 scope(a*(1-leave),()=>{
   if(!q)return
   const p=sum(t,false,x,y1,sz,false)
   const up=row(t,p.end+.28*sz,y1,sz,[['aApp',365.12,366.58],['akL',366.77,368.51,.53],['ae43',368.49,370.98,.17]],.18,0)
   const m=row(t,q.end+.28*sz,y2,sz,[['aApp',384.74,385.66],['ae34',385.76,388.24,.23],['akL',387.93,389.85,.24],['ae34',389.63,390.72,.16],['aePlus',390.84,391.47,.26],['ae14',391.44,392.5,.26],['akL',392.56,393.24,.22]],.17,0)
   const X=m.at(-1).r+1.11*sz
   at('aeN',X,y2-.67*sz,sz,t,393.08,393.58)
   rule(t,X-.91*sz,y2,X+.92*sz,y2,393.47,393.81,W,4.33)
   at('ae4',X-.27*sz,y2+.754*sz,sz,t,393.77,394.69)
   at('aeE',X+.29*sz,y2+.754*sz,sz,t,394.45,395.73)
   under(t,q.r[1],397,398.63,G,.73,1-E(t,399.47,401.36))
   underline(t,X+19,y2+112,55,399.37,400.85,Y,4.6,1-E(t,403.67,406.12))
   // The speaker adds the two quotation marks several seconds after "bad news".
   local(X-28,y2+169,.78,()=>{
    letters('bad news',0,0,67,Y,t,404.42,409.88)
    letters('“',-156,-13,73,Y,t,415.93,416.62)
    letters('”',156,-13,73,Y,t,416.78,417.64)
   },-.158)
   letters('BIG',X+119,361,58,Y,t,421.54,423.56)
   rule(t,X+99,398,X+43,499,423.32,424.56,Y,4.5,1,17)
 })
}
// Areas in the sketches are matched. Each bump is a smooth compact arch,
// so the zero in the trough of the red curve is a genuine zero.
function bump(x,mean,width,h=1){
 const d=Math.abs(x-mean)/width
 return d>=1?0:h*(1+Math.cos(Math.PI*d))*.5
}
function two(x){return bump(x,.346,.209)+bump(x,.739,.137,.268)}
const mass=.209+.137*.268
function green(x,u){
 const w=mix(.347,.196,u)
 return bump(x,mix(.473,.346,u),w,mass/w)
}
function many(x){return bump(x,.116,.092,.16)+bump(x,.302,.112)+bump(x,.56,.111,.48)+bump(x,.727,.092,.225)+bump(x,.861,.064,.11)}
function wide(x){return bump(x,.458,.579,(.092*.16+.112+.111*.48+.092*.225+.064*.11)/.579)}
function shade(z,f,l,r,col,u,density=16){
 if(u<.001)return
 for(let j=0;j<density;j++){
  const x=mix(l,r,(j+.5)/density)
  const p=f(x)
  if(p>.013)line(z.X(x),z.y-4,z.X(x),z.Y(p*u),col,3.3,.76)
 }
}
function first(t){
 const move=E(t,455.83,460.9),repeat=E(t,460.12,465.86),all=E(t,485.15,491.07)
 const close=E(t,508.49,511.62)
 const w=1195-507*move-58*all
 const z=bandwidth(mix(983,498,move),mix(665,598,move),w,385-62*move,0,1,1.32)
 const zoom=E(t,428.95,434.12)
 scope(zoom*(1-close),()=>{
  rule(t,z.X(0),z.y,z.X(1),z.y,439.22,440.41,W,3.15)
  if(t>=433.56)scope(1-E(t,457.02,460.32),()=>sum(t,true,752,136,71,false))
  // A real chalk interruption while drawing P, followed by the green arch.
  const p=.152*E(t,433.89,434.23)+.406*E(t,434.24,435.18)+.442*E(t,437.72,439.76)
  trace(two,z,R,p)
  trace(x=>green(x,0),z,G,E(t,442.25,444.12))
  const pen=win(t,444.77,457.79,2.26)
  shade(z,x=>green(x,0),.556,.601,G,pen,8)
  const X=z.X(.577)
  rule(t,X,z.y+29,X,z.y+114,446.81,448.14,Y,4,pen)
  at('akP',X-77,z.y+160,59,t,448.35,449.07,pen)
  at('aEq',X,z.y+160,59,t,448.91,449.61,pen)
  at('ak0',X+77,z.y+160,59,t,449.61,450.54,pen)
  // Highlight the original Q in the gap, then the approximation's support.
  if(move>0){
   const z2=bandwidth(1425-69*all,598,677,323,0,1,1.32)
   rule(t,z2.X(0),z2.y,z2.X(1),z2.y,458.6,460.62,W,3.15)
   trace(two,z2,R,repeat)
   const v=E(t,467.48,470.27)
   trace(x=>green(x,1),z2,G,v)
   shade(z2,x=>green(x,1),.161,.53,G,E(t,473.65,478.43),20)
   rule(t,904,465,1021,465,463.8,466.59,W,4.2,1,18)
   if(t>481){
    rule(t,1342,232,1263,343,481.14,483,Y,4.2,1,15)
    sum(t,true,1219,142,58,false,481.72,486.65)
   }
  }
 })
}
function binary(t){
 const turn=E(t,508.49,514.39)
 scope(1-E(t,539.81,542.67),()=>{
  const x=344-96*turn,y=140+68*turn,s=61+15*turn
  const p=t>=540.5?sum(t,false,x,y,s,false,9998,9999):sum(t,false,x,y,s,false,489.04,492.65)
  under(t,p.r[1],495.26,497.33,R,.74,1-E(t,504.18,506.61))
  const a=win(t,499.3,509.41,2.31)
  if(a>.001){
    ink('M1512 554 Q1619 658 1505 716',Y,4.2,E(t,499.61,501.46),a)
    scope(a,()=>row(t,1430,766,53,[['akP',499.8,500.97],['akgt',501.1,501.93],['ak0',501.86,502.74]],.13,.5))
  }
  if(turn>0)scope(E(turn,.65,1),()=>{
    const z=bandwidth(1332,443,892,289,0,1,1.23)
    rule(t,p.end+39,y,798,y,511.62,514.74,Y,4.3,1,17)
    rule(t,z.X(0),z.y,z.X(1),z.y,515.91,517.49,W,3.3)
    trace(many,z,R,E(t,517.21,521.86))
    trace(wide,z,G,E(t,522.07,525.71))
    for(let [k,xx] of [.116,.302,.56,.727,.861].entries()){
     const u=win(t,525.1+.54*k,532.07,.95)
     disk(z.X(xx),z.Y(many(xx)),7.3,R,u)
     line(z.X(xx),z.y+5,z.X(xx),z.y+38,R,3,u)
    }
    frame(415,668,.89,()=>sum(t,true,240,660,76,false),415,660)
    rule(t,695,661,796,661,513.64,516.34,Y,4.3,1,18)
    const zz=bandwidth(1328,807,730,264,0,1,1.35)
    scope(turn,()=>{
      line(zz.X(0),zz.y,zz.X(1),zz.y,W)
      trace(two,zz,R)
      trace(x=>green(x,1),zz,G)
      shade(zz,x=>green(x,1),.161,.53,G,1,21)
    })
  })
 })
}
function draw(t){
 if(t<433.59)board(t)
 if(t>=424&&t<516.1)first(t)
 if(t>488.53)binary(t)
}
module.exports={init,draw}
