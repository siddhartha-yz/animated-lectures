'use strict'
const S=require('./c-kit.cjs')
const {c,E,mix,scope,letters,rule,dot,ink,underline,win,pulse,wrap,card,face,pair,trio,prefs,marks,vote,values,row,layout,paint,slide,under,C,B,W,K,Y,G,T,V,R,O,white,brown,copper}=S
const pi=Math.PI,phases=[[1670.46,1671.86,1672.49,1673.58],[1679.25,1680.52,1681.14,1682.62],[1688.66,1689.99,1690.34,1691.44]]
function tableau(t){
 const lift=E(t,1668.42,1672.12)
 const y=mix(459,570,lift)
 for(let i=0;i<3;i++){
   const a=1657.02+1.14*i,z=E(t,a,a+1.97)
   const [b,d,u,v]=phases[i]
   const turn=E(t,u,v)
   const k=E(t,b,d)
   const f=win(t,b,v+1.43,.9)
   const theta=(i-1)*.17*(1-lift)
   const x=960+(i-1)*mix(341,530,lift)
   card(x,y+34*Math.abs(i-1)*(1-lift)-36*f,1.56+.13*f,prefs[i][0],prefs[i][1],turn,{spin:theta,p:z,unknown:1-k})
 }
}
// During shuffling, depth determines which card is on top. Neutral, unmarked
// silhouettes keep the turn hidden once the cards meet, until the white face
// is shown. The real reverse isn't displayed until 2118.
function shuffle(t){
 const meet=E(t,1697.94,1701.51),hiding=E(t,1699.25,1701.13)
 const grab=win(t,1702.24,1713.39,2.07)
 const trial=E(t,1704.78,1706.19)
 const selected=E(t,1722.43,1724.81)
 const drop=E(t,1725.21,1725.77)
 const spread=win(t,1711.26,1722.92,1.29)
 const other=E(t,1727.93,1730.17)
 const reveal=E(t,1730.66,1733.90)
 const tuck=E(t,1735.42,1737.30)
 const hide2=E(t,1736.92,1737.84)
 const offset=E(t,1712.16,1715.71)+E(t,1719.63,1721.71)
 const cards=[]
 for(let i=0;i<3;i++){
   const phi=(i-1)*2*pi/3+offset*2*pi+.41
   const side=i===2?1:0
   const xx=mix(960+(i-1)*530,960+16*(i-1),meet)
   const yy=mix(570,571-10*(i-1),meet)
   const turn1=E(t,1698.07+.32*i,1699.61+.42*i)*(i===1?1:2)
   const tap=side*61*trial*grab
   const x=xx+spread*287*Math.cos(phi)+(.74*side-.32)*(720*grab+790*selected)-side*348*other
   const y=yy+spread*74*Math.sin(phi)-grab*side*49+tap+side*(-60*selected+112*drop)-side*46*other
   const s=1.56+.16*grab*side+.17*selected*side
   const spin=(i-1)*.089*meet+spread*.26*Math.sin(phi)
   const pitch=-spread*.15+side*(-.29*drop+.29*other)
   const u=(side?1:1-other)*(1-hide2)
   const turn=1+turn1+spread*Math.sin(phi*.5)+reveal
   cards.push({depth:i+spread*(5*Math.sin(phi)-i),x,y,s,i,turn,alpha:u,spin,pitch})
 }
 cards.sort((a,b)=>a.depth-b.depth)
 for(const p of cards){
  const {x,y,s,i,turn,spin,pitch,alpha}=p
  const blind=i===2?reveal:0
  const a=E(blind,.53,.76)
  const z=E(t,1728.18,1730.29)

  const targetY=mix(570,498,tuck)
  const tx=mix(x,960-96*tuck,i===2?z:0),ty=mix(y,targetY,i===2?z:0)
  const rev=i===2&&a>0?'W':prefs[i][1],front=i===2&&a>0?'W':prefs[i][0]
  card(tx,ty,mix(s,1.015,tuck),front,rev,turn,{alpha,spin:spin*(1-z),pitch,unknown:hiding*(1-a)})
 }
}
function hypothesis(t,u,v){
 // Solve by counting *faces*, not by sampling another card. The question
 // uses the two actual oral events; the condition is written first.
 const x=mix(960,538,v),y=mix(744,710,v),s=mix(79,61,v)
 const parts=layout(x,y,s,[
   ['pr',1747.97,1749.01],['hov',1749.10,1749.86],['eq',1749.86,1750.44],['cW',1750.46,1751.78],
   ['slash',1743.61,1744.29],['hhead',1744.29,1745.67],['eq',1745.54,1746.19],['cW',1746.02,1747.26],
   ['clos',1751.04,1751.68],['eq',1751.66,1752.31],['qm',1752.27,1753.48]
 ],.16)
 paint(t,parts)
 if(t>1743){
   underline(t,(parts[5].l+parts[7].r)/2,y+.85*s,parts[7].r-parts[5].l,1746.21,1747.61,C,3.3,win(t,1746.21,1751.01,.81))
 }
 const w=mix(192,162,v)
 const X=mix(960,538,v),Y0=mix(498,482,v)
 pair(t,'W?',X,Y0,w,[1735.88,1737.14,1737.95,1738.76],
     [win(t,1743.26,1748.33,.88),win(t,1749.03,1753.37,.70)],u)
}
function query(t,finish=0){
 const v=E(t,1757.08,1761.63)
 const u=E(t,1735.99,1738.66)
 const head=win(t,1697.71,1736.52,2.51)
 const x=mix(960,538,v),y=mix(193,170,v)-51*head,sz=mix(154,120,v)-18*head,gap=mix(530,316,v)
 trio(t,y,sz,x,gap)
 if(t<1739.72)shuffle(t)
 if(t>1735.85)hypothesis(t,u,v)
}
function choices(t){

 const x=1398
 vote(t,x,216,83,{answer:false})
 const starts=[[1769.01,1775.72],[1775.75,1781.32],[1781.36,1786.71],[1762.24,1768.86]]
 for(let i=0;i<4;i++){
  const [a,b]=starts[i],y=216+i*137
  const u=win(t,a,b,.64)+((i===1||i===2)?win(t,1786.91,1793.17,.77):0)+(i===2?win(t,1794.53,1806.81,1.07):0)
  const col=[C,Y,V,G][i]
  rule(t,x-105,y+58,x+105,y+58,a,a+.78,col,4.3,u)
 }
}
function draw(t){

 if(t<1697.71){
   trio(t,193,154)
   tableau(t)
 }else query(t)
 if(t>=1759.70)choices(t)
}
module.exports={draw,hypothesis,choices}
