// pp.54–55. MacKay lifts each of the cards again. The mixed card
// drops out as he discards it; the two deterministic paths stay behind.
const {W,c,K,Y,C,V,G,T,R,E,M,mix,win,pulse,ramp,mark,at,load,geom,row,layout,paint,move,along,
       scope,slant,ink,hand,letters,underline,fly,arc,local,line,disk,ring,tau,curve}=require('./ink.cjs')
const Vt=require('./d-vote.cjs'),B=require('./d-ternary.cjs'),D=require('./d-cards.cjs')
async function init(){
 await load({d1bit:[M`1\,\mathrm{bit}`,C]})
}
function cardPick(t,i,x,y,unite){
 const u=E(t,2666.92+i*.4,2669.88+i*.4)
 const fresh=win(t,2669.97+i*1.18,2672.66+i*1.18,.82)
 const bob=win(t,2693.82,2697.02,1.15)
 const stray=i===1
 const raise=stray?win(t,2705.37,2707.46,.75):win(t,2709.11,2711.69,.59)
 const angle=E(t,2667.02+i*.39,2669.87+i*.39)+E(t,2671.48+i*.42,2673.48+i*.42)
 const x1=x+.041*i+18*Math.sin(pi*unite)*(i-1)
 const r=stray?ramp(t,2706.57,2707.99):0
 const rise=47*raise+24*bob+32*fresh
 const yy=y-rise
 const weight=.61+.07*u+.048*raise
 const save=1-E(r,.65,.978)
 if(save<.001)return
 const dx=stray?54*r:(i-1)*(-69)*E(t,2708.72,2711.39)
 const pitch=stray?.98*r:0
 const f=89*weight*(1-u)
 scope(save,()=>{
  const drop=176*r*r-54*r
  const c=y+drop-rise
  if(u<1)scope(1-E(u,.62,.99),()=>D.sheet(i,x1+f,c,weight,1))
  D.sheet(i,x1-f+dx,c,weight*(1-.44*r),angle+r,pitch,-.43*r)
  mark('da'+i,x1+dx,yy-123,58)
 })
}
const pi=Math.PI
function graph(t){
 const s=E(t,2660.86,2665.29)
 const h=E(t,2666.49,2670.31)
 const x=mix(442,473,s),y=mix(353,458,s)
 const q=.72+.21*s
 const quiet=E(t,2704.65,2708.55)
 B.diagram(t,x,y,q,{middle:quiet,rate:1-.21*quiet})
 B.prior(t,442,79,69,1-h)
 if(t>2719.54)for(let j=0;j<2;j++){
   const base=2719.73+j*.62
   const yy=y+(j-.5)*416*q
   along(x-185*q,yy,x+170*q,yy,E(t,base,base+.73),C,8.6,1,19*q)
 }
}
function deck(t){
 const u=E(t,2655.87,2662.76)
 for(let i=0;i<3;i++){
  const x=mix(442+(i-1)*250,1334+(i-1)*301,u)
  const y=mix(758,697,u)
  cardPick(t,i,x,y,u)
 }
}
function ask(t){
 const x=1328
 const y=216
 const r=E(t,2660.54,2664.09)
 const s=E(t,2693.63,2699.27)
 const b=E(t,2711.38,2713.43)
 const capY=349+68*r
 const cx=mix(1281,1174,b)
 // P_X^* and C are asked for separately. Do not fill in the blanks
 // during the classroom pause or under the off-mic first answer.
 const sol=layout(x,y,80,[
   'cOpt',['nq',2699.88,2701.21],['dLB',2700.32,2701.88],
   ['dHlfV',2702.13,2703.06],['dComma',2702.85,2703.22],
   ['dZeroV',2703.02,2703.69],['dComma',2703.55,2703.88],
   ['dHlfV',2703.71,2704.49],['dRB',2704.07,2704.91]],.15)
 mark('cOpt',mix(1267,sol[0].x,s),y,80,t,2662.29,2664.48)
 mark('dQ',1386,y,70,t,2664.27,2665.33,1-s)
 if(t>2699.79)paint(t,sol.slice(1))
 mark('cC',cx,capY,82,t,2657.18,2658.69)
 mark('dQ',1371,capY,72,t,2658.58,2659.74,1-b)
 mark('nq',cx+109,capY,72,t,2712.17,2713.48)
 mark('d1bit',1453,capY,80,t,2717.09,2719.72)
}
function draw(t){
 scope(1-E(t,2653.12,2657.84),()=>Vt.ballots(2651))
 scope(1-E(t,2733.41,2735.27),()=>graph(t))
 scope(1-E(t,2735.32,2737.33),()=>{deck(t);ask(t)})
}
module.exports={init,draw,graph}
