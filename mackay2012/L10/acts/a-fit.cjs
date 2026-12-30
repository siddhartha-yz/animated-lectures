'use strict'
// pp.8–10. Keep the observed counts in cyan and expected counts in orange.
// The indices are chalk alternatives, not a ranking of the two measures.
const {c,E,mix,win,pulse,scope,letters,label,math,at,row,layout,load,paint,rule,line,curve,tip,underline,under,hand,brace,ring,disk,ink,rgb,C,Y,G,W,L,O,B,T}=require('./chalk.cjs')
const M=require('./window.cjs')
async function init(){
 await load({
  'fit.i1':['1',C],'fit.i2':['2',O],'fit.=':'=','fit.S':math`\sum_b`,'fit.l':math`\bigl(`,'fit.r':math`\bigr)`,
  'fit.f':['F_b',C],'fit.-':'-','fit.+':'+','fit.E':[math`\langle F_b\rangle`,O],
  'fit.g':[math`\vert\lambda`,Y],'fit.sq':'2','fit.d':math`\cdot`,
  'fit.min':[math`\min_\lambda`,G],'fit.max':[math`\max_\lambda`,G],
  'fit.x2':['2',Y],'fit.Q1':['Q_1',L],'fit.Q2':['Q_2',L],'fit.q':['?',L],
  'fit.λ':[math`\lambda`,Y]
 })
}
const initial=[
 [['fit.=',300.01,301.07],['fit.S',301.8,304.35,.36],['fit.l',304.67,305.43,.25],
 ['fit.f',305.65,307.51,.04],['fit.-',307.6,307.96,.2],['fit.E',308.15,311.09,.18],
 ['fit.g',311.14,312.36,.01],['fit.r',312.39,313.48,.03]],
 [['fit.=',331.19,331.69],['fit.S',332,334.64,.36],['fit.f',335.04,337.42,.24],['fit.d',337.56,337.94,.29],['fit.E',338.14,342.35,.24]]
]
function equations(t){
 const compact=E(t,345.44,349.21),leave=E(t,414.74,421.6)
 const axes=[mix(237,123,compact)+leave*143,mix(585,729,compact)-leave*161]
 const cx=mix(1080,862,compact)+leave*330
 const scale=mix(57,71,compact)-leave*10
 const eq0=layout(cx,axes[0],scale,initial[0],.16,0)
 const eq1=layout(cx,axes[1],scale,initial[1],.16,0)
 for(let i of [0,1]){
  const y=axes[i],x=cx-60
  const f=i?O:C,d=i?329.36:295.61
  // The label is on its own line until the chart has made way.
  const nx=mix(1328,554,E(t,344.91,347.31))+leave*330,ny=i?y-149*(1-E(t,346.94,349.13)):mix(88,y,E(t,346.94,349.13))
  letters('Goodness of fit',nx,ny,51+compact*6,f,t,d,d+(i?1.53:3.75))
  at(i?'fit.i2':'fit.i1',nx+mix(175,193,compact),ny+19,35,t,d+(i?1.46:3.65),d+(i?1.95:4.29))
 }
 paint(t,eq0);paint(t,eq1)
 const q=eq0[eq0.length-1]
 at('fit.sq',q.r+scale*.17,q.y-scale*.62,scale*.67,t,313.56,314.17)
 const cols=[eq0[3],eq0[5]]
 if(t<321){
  under(t,cols[0],305.8,307.18,C,.85,1-E(t,311,313.06))
  under(t,cols[1],308.4,310.46,O,.85,1-E(t,311,313.06))
 }
 if(t>347)underline(t,q.r+scale*.19,q.y-scale*.35,39,347.77,348.87,Y,4,1-E(t,352.03,353.1))
 const u=win(t,378.23,415.8,1.27)
 if(u>.001){
  at('fit.min',171,axes[0],61,t,378.35,382.64,u)
  at('fit.max',171,axes[1],61,t,384.48,387.14,u)
  rule(t,245,axes[0],323,axes[0],382.38,383.64,G,3.3,u,14)
  rule(t,245,axes[1],323,axes[1],386.95,387.77,G,3.3,u,14)
 }
 return [eq0,eq1]
}
const terms=[
 ['fit.=',349.27,349.84],['fit.S',349.93,351.21,.47],['fit.f',355.93,358,.21],
 ['fit.-',361.35,362.25,.61],['fit.x2',363.63,364.79,.18],
 ['fit.S',364.9,366.78,.15],['fit.f',366.8,367.96,.21],['fit.E',367.99,369.85,.06],
 ['fit.+',370.04,370.82,.5],['fit.S',370.91,373.08,.25],['fit.E',373.19,375.83,.19]
]
function expansion(t,e){
 const p=E(t,414.2,417.49),s=75
 const y=361
 const ps=row(t,949,y,s,terms,.16)
 at('fit.sq',ps[2].r+12,y-36,s*.66,t,358,359.51)
 at('fit.sq',ps[10].r+12,y-44,s*.66,t,375.92,376.89)
 const marks=[[1,2,391.57,393.91,C],[5,7,388.67,391.42,O],[9,10,400.31,401.51,L]]
 marks.forEach(([a,b,u,v,col],i)=>{
   const l=ps[a].l-11,r=ps[b].r+(i===1?10:39),x=(l+r)/2
   if(i===0){
    rule(t,l,y+117,r,y+117,u,u+1.17,col,3.5)
    rule(t,l,y+126,r,y+126,u+1.13,v,col,3.1)
    letters('constant',x,y+185,47,C,t,394.6,398.68)
   }else{
    const w=r-l
    const q=E(t,u,v)
    if(q>.001){
     c.save();c.beginPath();c.rect(l-5,y+99,(w+11)*q,70);c.clip()
     brace(x,y+104,w,41,col)
     c.restore()
    }
    if(i===2){
     hand('hmm',x-14,y+201,.74,t,401.49,402.47,L,5)
     at('fit.q',x+89,y+204,57,t,402.48,402.81)
    }
   }
 })
 under(t,ps[4],406.52,407.5,Y,.72,1-E(t,410.39,412.32))
 const l=e[1][1].l,r=e[1][4].r
 // The central sum survives as the dot product in line two.
 const u=win(t,409.07,415.61,.56)
 if(u>.001){
  underline(t,(l+r)/2,840,r-l,409.29,410.48,O,4,u)
  const q=[[(ps[5].l+ps[7].r)/2,542],[(ps[5].l+ps[7].r)/2,606],[(l+r)/2,573],[(l+r)/2,635]]
  curve(q,O,3.65,u,E(t,409.78,411));tip(q,O,14,u*E(t,410.7,411.15))
 }
 const d=ps.at(-1)
 underline(t,(ps[9].l+d.r+25)/2,462,d.r-ps[9].l+25,413.07,414.27,L,3.6,1-E(t,415.2,416.44))
}
function choices(t){
 const a=E(t,443.26,446.33)
 const d=1-E(t,444.28,446.95)
 scope(d,()=>{
  const x=160,y=147
  at('fit.Q1',x,y,53,t,424.19,425.51)
  ring(x,y,57,L,3.5,1,E(t,425.56,426.76),-.82)
  rule(t,x+69,y,x+159,y,426.17,427,L,3.4,1,14)
  at('win.Δ',x+252,y,63,t,425.61,426.75)
  M.bracket(t,x+191,y+59,123,426.74,427.53,L,1,10)
  const h=408
  at('fit.Q2',x,h,56,t,430.32,431.88)
  ring(x,h,57,L,3.5,1,E(t,431.92,433.01),-.82)
  for(let i=0;i<2;i++){
   const dep=i?433.79:432.9,sy=h+(i?22:-22),ey=i?565:267
   rule(t,x+57,sy,623,ey,dep,dep+1,L,3.5,1,15)
  }
 })
 if(a>.001){
  letters('Optimise',277,169,54,W,t,444.33,446.2)
  letters('by',277,245,50,W,t,446.4,447.06)
  letters('gradient descent',277,316,54,G,t,447.18,449.92)
  const v=E(t,451.04,453.57)
  const a=[[273,367],[272,452],[277,469],[277,516]]
  curve(a,G,3.6,1,v);tip(a,G,15,E(t,453.04,453.73))
  at('fit.λ',277,606,91,t,454.3,456.92)
  underline(t,277,675,97,457.5,459.16,Y,4,1-E(t,460.52,462))
 }
}
function draw(t){
 if(t<295.6)return
 const e=equations(t)
 if(t>=349&&t<418)scope(1-E(t,414.31,417.86),()=>expansion(t,e))
 if(t>=421)choices(t)
}
module.exports={init,draw}
