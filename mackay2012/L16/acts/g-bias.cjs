// p.63 and p.65. Copy the factorisation visibly before adding the bias
// sum. The graphical model is extended in place, with the same old squares.
const {c,W,C,T,Y,G,V,R,B,K,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,box,disk,along,fly,
       curve,ring,line,local,letters,ink,hand,slant,M,beam,stroke,layout,paint,move,pulse}=require('./ink.cjs')
const L=require('./g-law.cjs'),net=require('./g-factor.cjs')
const {orange,groups}=L
async function init(){
 const obj={}
 for(let i=1;i<=7;i++)obj['gB'+i]=['b_'+i,orange]
 await load(obj)
}
function single(t,m){
 if(t<5004.42)return
 const lift=E(t,5053.47,5056.74)
 const x=1375,y=542-127*lift
 let u=win(t,5009.26,5011.52,.4)
 const target=layout(x,y,93+6*u,['gBN','gXN'],.11)
 for(let j=0;j<2;j++){
   const v=E(t,5007.52+j*.613,5008.59+j*.896)
   if(v<=.001)continue
   const q=move(m.e.at(j-2),target[j],v)
   q.x=mix(m.e.at(j-2).x,target[j].x,E(v,.375,1))
   paint(t,[{...q,a:-1,b:0,u:E(v,.196,.52)}])
 }
 const wait=win(t,5018.97,5036.46,.94)
 for(let i=0;i<7;i++){
   const a=5012.36+i*.553
   if(t<a)continue
   const x=1375+(i<4?i-1.5:i-5)*184
   const Yt=(i<4?680:789)-73*lift
   const u=win(t,5043.68+i*.464,5045.01+i*.474,.34)+win(t,5048.59+i*.23,5049.55+i*.252,.35)
   const d=layout(x,Yt,57+5*u,['gB'+(i+1),'gmX'+(i+1)],.074)
   const fade=1-wait*.38
   for(const [j,q]of d.entries())paint(t,[{...q,a:a+j*.172,b:a+.446+j*.172,u:fade}])
   slant(x-33,Yt+38,61,t,a+.38,a+.76,orange,u,4.32)
 }
}
function draw(t){
 const up=E(t,4960.42,4963.26)
 const carry=E(t,5050.64,5054.06)
 const focus=win(t,5004.78,5011.72,.677)+win(t,5047.77,5051.37,.671)
 const space=E(t,4961.76,4965.37)
 const reveal=E(t,4962.58,4965.74)
 const first=L.plan(0,960-133*up,146-38*up,1467-131*up)
 scope(1-E(t,5049.66,5051.61),()=>L.law(t,0,960-133*up,146-38*up,1467-131*up))
 if(t>4962.58){
   let m
   scope(E(reveal,.369,.806),()=>{
   m=L.law(t,1,960,308-137*carry,1602+120*carry,{
    from:first,p:reveal,mask:reveal<1?[0,2]:[],tailAt:[4965.71,4969.63],tailFocus:focus,
    name:win(t,4994.74,4997.56,.562)+win(t,5039.69,5042.91,.572)
   })
   if(reveal<1){
      for(let i of [0,2]){
        const q=m.h[i]
        paint(t,[{...q,a:i===2?4964.98:4964.38,b:4965.71}])
      }
   }
   })
   scope(1-E(t,5067.43,5070.8),()=>{
    single(t,m)
    letters('What is this?',1375,621,77,W,t,4963.64,4965.48,1-E(t,5003.86,5006.88))
    letters('What is this?',1375,424,57,W,t,5019.43,5020.59,1-E(t,5024.41,5026.36))
   })
 }
 scope(1-E(t,5066.35,5069.87),()=>net.graph(t,476,537+102*space-74*carry,.868-.213*space+.163*carry))
}
module.exports={init,draw}
