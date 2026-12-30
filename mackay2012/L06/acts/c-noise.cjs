'use strict'
const S=require('./c-kit.cjs'),prev=require('./b-random.cjs'),{coin}=require('./b-coin.cjs')
const {E,mix,scope,letters,label,dot,row,rule,win,under,underline,wrap,brace,line,c,box,ink,curve,path,tip,pulse,rgb,C,G,Y,R,T,V,B,O,W,ring,disk}=S
// The same two parallel paths turn into the crossed binary channel on
// pp. 2 and 31. In the reprise the small channel really is at top right,
// where the lecturer points on the projector.
function binary(t,x,y,s,second=false){
 const points=[x-341*s,x+341*s],height=167*s
 const a=second?2207.42:1607.16
 const normal=second?2209.33:1608.29
 const cross=second?2211.05:1609.87
 const blink=second?win(t,2245.10,2247.84,.58):win(t,1610.03,1613,.8)+win(t,1645.48,1648.83,.9)
 const invert=second?win(t,2220.59,2224.51,.98)+win(t,2256.39,2259.74,.67):
  win(t,1613.70,1619.61,.9)+win(t,1621.65,1626.64,.77)+win(t,1649.86,1654.46,.68)
 for(let side=0;side<2;side++){
  const xx=points[side],left=side===0
  const focus=left?blink:invert
  const col=left?C:Y
  const d=a+1.05*side
  const first=left?'n0':'n0'
  dot(first,xx,y-height,107*s,t,d,d+.88)
  dot('n1',xx,y+height,107*s,t,d+.50,d+1.48)
  const when=left?normal+.95:cross+.16
  dot(left?'cx':'cy',xx+(side?1:-1)*154*s,y,113*s,t,when,when+1.58)
  if(!second)letters(left?'inputs':'outputs',xx,y+height+129*s,57*s,col,t,left?1610.14:1610.86,left?1611.31:1612.45)
  if(focus>0){
   const f=left?1610.1:1613.7
   rule(t,xx+(left?-1:1)*79*s,y-height-41*s,xx+(left?-1:1)*79*s,y+height+41*s,f,f+.60,col,4.7*s,focus)
  }
 }
 for(let j of [-1,1]){
  const yy=y+j*height,l=points[0]+69*s,r=points[1]-69*s
  const dt=(j+1)*.32
  const v=second?win(t,2247.06,2250.81,.71):0
  rule(t,l,yy,r,yy,normal+dt,normal+dt+1.18,G,5.2*s,1,25*s)
  rule(t,l,yy-j*36*s,r,y-j*height+j*36*s,cross+dt,cross+dt+1.71,rgb(B,R,v),(4.2+2.4*v)*s,1,23*s)
  if(second){
    const q=win(t,2227.17,2262.50,.75)
    dot('nf',x,yy+j*75*s,83*s,t,2227.77+dt,2229.15+dt,q)
    dot('fl',x,y+j*94*s,90*s,t,2229.21+dt,2230.64+dt,q)
  }
 }
 if(invert>.001){
  const yy=y-(second?0:0)
  rule(t,x+268*s,yy,x+126*s,yy,second?2220.78:1613.81,second?2222.3:1615.17,Y,s*4.2,invert,20*s)
  rule(t,x-126*s,yy,x-268*s,yy,second?2220.98:1614.74,second?2222.6:1616.36,C,s*4.2,invert,20*s)
 }
}
function intro(t){
 if(t<1608.57)for(let i=0;i<2;i++){
  scope(1-E(t,1605.03+i*.2,1607.11+i*1.22),()=>{
    c.beginPath();c.rect(0,399*i,1920,i?500:399);c.clip();prev.draw(1604.11)
  })
 }
 const q=E(t,1630.49,1634.97),r=E(t,1641.36,1645.94)
 const s=mix(1.30,.89,q-r)
 const x=mix(960,1389,q-r),y=mix(380,411,q-r)
 if(t>1606.39)binary(t,x,y,s)
 if(t>1618.82){
  scope(win(t,1619.81,1629.68,1.18),()=>{
   letters('inference',960,809,68,V,t,1621.79,1624.38)
   underline(t,960,864,304,1624.50,1626.17,V,3.6)
  })
  scope(win(t,1627.15,1633.22,1.08),()=>{
   letters('information',960,808,65,T,t,1627.22,1629.61)
  })
 }
 if(t>1631.02&&t<1645.21){
  const k=win(t,1632.02,1644.40,1.46)
  scope(k,()=>{
   const u=E(t,1635.03,1637.00)
   scope(E(t,1633.02,1635.04),()=>coin(282,295,.89,Math.PI*u))
   const alphabet=['upperA','upperB','upperC','dots','upperZ']
   row(t,678,303,68,S.chalk(alphabet,1636.93,1638.85),.13)
   const t0=row(t,488,622,106,[['log',1638.86,1639.89],['inv',1639.77,1641.49]],.23)
   under(t,t0[1],1641.38,1642.47,Y,1.43,k)
  })
 }
 if(t>1646.82){
   dot('qm',959,811,93,t,1647.64,1649.79)
   rule(t,1104,811,1042,811,1650.36,1651.86,V,4,1,20)
 }
}
// p.31 shows neighbouring letters, with a gap from H to Y. Reproduce the
// visible neighbours on either side of that break without inferring hidden edges.
function alphabet(t,x,y,s){
 const chars='ABCDEFGHYZ',left=x-166*s,right=x+166*s
 const dy=65*s
 const pos=i=>y+dy*i+(i>7?dy*.99:0)
 const rise=E(t,2250.42,2254.51)
 for(let j=0;j<2;j++)for(let i=0;i<chars.length;i++){
  const a=2207.93+.21*i+.60*j
  dot('upper'+chars[i],j?right:left,pos(i),58*s,t,a,a+.62)
 }
 for(let i=0;i<chars.length;i++){
  const a=2210.19+.29*i
  for(let j of [i,i+1,i-1]){
   if(j<0||j>=chars.length||(i===7&&j===8)||(i===8&&j===7))continue
   const q=i===j?G:B
   const z=+Math.abs(j-i)
   rule(t,left+45*s,pos(i),right-45*s,pos(j),a+.58*z,a+.91+.69*z,q,(2.95+1.06*rise)*s,.86,12.8*s)
  }
 }
 for(let x0 of [left,right])for(let j=0;j<3;j++){
   const v=E(t,2210.03+j*.21,2210.97+j*.20)
   if(v>0)disk(x0,pos(7)+(j-1)*dy*.26+dy,3.9*s,W,v)
 }
 // Two downward slants terminate in the omitted middle, like the projection.
 for(let j of [1,-1])rule(t,left+33*s,pos(j>0?7:8)+j*20*s,x+54*s,pos(7)+dy,2212.9,2214.45,B,3.15*s,.87)
}
function wireless(t,x,y,s){
 const a=E(t,2232.66,2235.45),b=E(t,2238.09,2238.65)
 // His actual wireless indicator was absent in the captured presentation feed.
 // Draw its three arcs only during the explicit aside.
 if(a<=0||b>=1)return
 c.save();c.translate(x+88*b,y-111*b)
 const r=s*(1-b*.84)
 for(let j=0;j<3;j++){
  const p=E(a,.18*j,.52+.18*j)
  if(p<=0)continue
  const curve=(col,w)=>ring(0,0,r*(49+42*j),col,w*r,1,p*.245,-Math.PI*.745)
  curve('#000000',30);curve(O,15)
 }
 disk(0,0,21*r,'#000000');disk(0,0,12*r,O)
 c.restore()
}
function reprise(t){
 const q=E(t,2238.84,2244.47)-E(t,2249.94,2254.43)
 const x=mix(1377,1189,q),y=mix(287,417,q)
 const s=mix(.85,1.21,q)
 const go=E(t,2258.92,2263.02)
 const left=mix(522,327,q)
 scope(1-go,()=>{
   alphabet(t,left,mix(105,190,q),mix(.98,.71,q))
   binary(t,x,y,s,true)
   wireless(t,x+235*s,y-49*s,1.16)
   scope(1-E(q,0,.20),()=>{
    letters('inference',1377,624,69,V,t,2221.24,2223.30)
    letters('information measures',1377,746,62,T,t,2223.88,2226.18)
    underline(t,1377,681,306,2256.27,2257.55,V,4)
   })
 })
}
module.exports={intro,reprise}
