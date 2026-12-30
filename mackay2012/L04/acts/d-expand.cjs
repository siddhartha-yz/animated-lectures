// Boards 46–48. Same terms as the lecturer moves down the board. All times are source seconds.
const {E,mix,win,along,scope,paint,row,layout,mark,at,move,ink,under,slip,qdef,zdef,say,W,C,G,Y,V,O}=require('./d-board.cjs')
const {conditions}=require('./d-ideal.cjs')
function timed(t,q,times){
 const slots=q.map((v,j)=>times[j]?{...v,a:times[j][0],b:times[j][1]}:v)
 paint(t,slots);return slots
}
function aligned(x,y,s,keys,i,g=.15){
 const p=layout(0,y,s,keys,g)
 const d=x-p[i].x
 return p.map(q=>({...q,x:q.x+d,l:q.l+d,r:q.r+d}))
}
function braces(t,x1,x2,y,col,u,a=1,w=3){
 if(u<=0||a<.001)return
 const m=(x1+x2)/2
 ink(`M `+x1+` `+y+` q 0 12 14 12 H `+(m-22)+` q 17 0 22 15 q 5 -15 22 -15 H `+(x2-14)+` q 14 0 14 -12`,col,w,u,a)
}
function definition(t){
 const v=E(t,2725.23,2729.54),u=E(t,2738.07,2742.56)
 scope(1-v,()=>{
   zdef(t,1380,214,93)
   conditions(t,960,572,.97)
 })
 scope(1-E(t,2738.04,2739.99),()=>{
   qdef(t,mix(522,384,v),214+127*v,93+6*v)
   along(635,341,748,341,E(t,2729.22,2731.07),G,4,1,22)
 })
 // log base two of the normalizer is subtracted. Keep the orange Z as it passes to the next chalk line.
 const y=mix(341,154-40*E(t,2771.90,2777.09),u),s=mix(98,91-10*E(t,2771.90,2777.22),u),x=mix(1289,960,u)
 const r=layout(x,y,s,['ell','eq','log','lq','sub','log','Z'],.19)
 timed(t,r,[[2730.75,2731.58],[2731.67,2732.15],[2732.28,2733.90],[2734.00,2735.63],[2735.72,2736.04],[2736.10,2737.46],[2737.56,2738.42]])
 under(t,r[0],2740.38,2742.35,G,.74)
 return r
}
function frac(t,p,a,b){
 const {x,y,size:s}=p,d=b-a
 at('p',x,y-.715*s,s,t,a,a+.36*d)
 along(x-s*.51,y,x+s*.51,y,E(t,a+.37*d,a+.54*d),W,.046*s)
 at('q',x,y+.685*s,s,t,a+.54*d,b)
}
function substituted(t,s1,s2,show=true){
 const p=aligned(mix(591,479,s1),495-128*s1-217*s2,94-14*s1-5*s2,
  ['len','eq','sum','p','left','log','lq','sub','log','Z','right'],1,.18)
 if(!show)return p
 const a=[[2742.29,2745.03],[2745.18,2745.58],[2745.61,2747.29],[2747.35,2748.13],[2748.16,2748.71],[2748.73,2750.44],[2750.86,2752.52],[2752.69,2752.97],[2753.00,2754.94],[2756.0,2757.32],[2770.61,2771.34]]
 timed(t,p,a)
 // The right delimiter really is left open during the erasing aside.
 if(t>2740.57&&t<2749.31){
   const x=p[4].l+16,y=p[4].y-137
   const v=win(t,2742.18,2749.29,.64)
   scope(v,()=>{
    const u=E(t,2742.87,2745.48)
    ink('M585 219 C576 339 762 326 '+(x+162)+' '+(y-31),G,3.4,u)
    along(x+162,y-31,x+232,y+5,E(t,2745.42,2746.27),G,3.6,.99,16)
   })
 }
 under(t,p[6],2773.81,2779.78,C,1.37)
 return p
}
function middle(t,v2){
 const p=aligned(479,685-294*v2,74+2*v2,['eq','sum','p','log','lp',['plus',-1,0,1,.34],['sum',-1,0,1,.25],'p','log','pq',['sub',-1,0,1,.29],'log','Z'],0,.17)
 const a=[[2779.22,2779.88],[2779.97,2780.94],[2781.07,2781.47],[2781.54,2782.68],[2782.78,2784.08],[2785.54,2786.00],[2787.08,2789.40],[2790.16,2790.83],[2791.06,2792.21],null,[2795.13,2795.52],[2795.57,2796.65],[2796.70,2797.68]]
 timed(t,p.slice(0,9),a.slice(0,9));frac(t,p[9],2792.27,2794.99)
 timed(t,p.slice(10),a.slice(10))
 return p
}
function reduced(t,p,show=true){
 // No equality omitting the last term. Point to the log in the previous line until the divergence has its name.
 const x=p[0].x,y=706
 const r=aligned(x,y,83,['eq','H','plus','kl0',['klP',-1,0,1,.07],'P','klD','Q','klF',['sub',-1,0,1,.30],'log','Z'],0,.137)
 if(!show)return r
 const spans=[[2812.70,2813.05],[2813.06,2814.53],[2814.87,2815.30],[2819.51,2821.63],[2821.78,2822.36],[2822.50,2823.01],[2823.17,2823.82],[2824.10,2824.69],[2824.83,2825.33]]
 timed(t,r.slice(0,9),spans)
 const keep=E(t,2824.69,2826.02)
 // The last term is copied from the row above, directly under the lecturer's hand.
 for(let i=9;i<=11;i++){
  const u=move({...p[i+1],y:p[i+1].y+196},r[i],keep)
  scope(Math.min(1,keep*1.68),()=>paint(t,[u]))
 }
 const sections=[[1,4,2812.30,2815.24,V],[6,9,2814.77,2821.75,C],[10,12,2816.37,2818.78,O]]
 for(const [from,to,a,b,col] of sections){
  const u=win(t,a,b,.34)
  braces(t,p[from].l,p[to].r,p[from].y+108,col,E(t,a,a+.53),u)
 }
 return r
}
function collapsed(y=102,s=80){
 return layout(960,y,s,['len','eq','H','plus','kl0',['klP',-1,0,1,.07],'P','klD','Q','klF',['sub',-1,0,1,.30],'log','Z'],.137)
}
function gibbsRow(){
 return layout(505,426,74,['sum','p','log','pq',['ge',-1,0,1,.26],'zero'],.19)
}
function draw(t){
 const s1=E(t,2771.83,2778.36),s2=E(t,2804.29,2809.76)
 if(t<2805.83)scope(1-E(t,2803.50,2805.74),()=>definition(t))
 if(t<2740.5)return
 if(t<2826.03){
  const p=substituted(t,s1,s2)
  if(t>=2779.14){
    const m=middle(t,s2)
    if(t>=2798.53&&t<2804.62){
     const u=win(t,2798.71,2804.57,.56)
     braces(t,p[2].l,p[3].r,p[2].y+113,Y,E(t,2798.68,2799.08),u)
     scope(u,()=>{
      row(t,(p[2].l+p[3].r)/2,p[2].y+186,61,[['eq',2799.12,2799.52],['one',2799.58,2800.32]],.18)
      under(t,p[9],2801.48,2804.17,O)
     })
    }
    if(t>2811.93)reduced(t,m)
  }
  return
 }
 // Keep L on the left. Slide it down the empty margin as the long sums clear.
 const p=substituted(t,1,1,false),r=reduced(t,p.slice(1),false),q=collapsed()
 const u=E(t,2826.03,2828.45),v=E(t,2828.36,2830.76)
 scope(1-E(t,2826.02,2827.27),()=>{
  paint(t,p.slice(1))
  middle(t,1)
 })
 const h={...p[0],y:706,x:291,size:78}
 paint(t,[move(move(p[0],h,u),q[0],v)])
 paint(t,r.map((k,i)=>move(k,q[i+1],v)))
}
module.exports={draw,collapsed,gibbsRow,frac,timed,aligned,braces}
