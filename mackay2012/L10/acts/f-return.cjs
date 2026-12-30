'use strict'
// At 4312 he returns to the two upper lines from the parameter board.
// Keep each object attached to its original conditioning statement.
const {c,E,win,mix,scope,math,load,at,row,rule,line,disk,stroke,letters,label,ink,rgb,curve,tip,underline,under,C,G,Y,R,W,L,T,B,O}=require('./chalk.cjs')
const {cond}=require('./d-prior.cjs'),{pan}=require('./c-sum.cjs')
const K=require('./f-speech.cjs')
const A=require('./d-odds.cjs')
function formula(t,j,v=0){
 const base=j?4326.97:4311.14
 const s=j?62:mix(78,62,v),y=j?630:mix(429,228,v)
 const lhs=j?'L1 , L2':'λ',n=j+1
 const a=base,d=j?2.16:4.32
 const m=j?1:v
 const p=cond(t,mix(425,406,m),y,s,lhs+' | set , H',a,a+d,{index:n})
 at('cb.eq',mix(717,685,m),y,s,t,a+d-.08,a+d+.62)
 const top=y-82
 const l=cond(t,1013,top,s,'set | '+lhs+' , H',a+d+.61,a+d+2.52,{index:n})
 const prior=cond(t,1573,top,s,lhs+' | H',a+d+2.64,a+d+4.4,{index:n})
 rule(t,761,y,1822,y,a+d+3.99,a+d+5.16,W,3.83)
 const ev=cond(t,1284,y+92,s,'set | H',a+d+4.87,a+d+6.91,{index:n})
 if(j===0)under(t,p[1],4318.59,4319.65,Y,.712,win(t,4318.53,4324.33,.79))
 if(j===1){
  for(const k of [0,1]){
   const time=4331.42+.46*k
   under(t,p[1+2*k],time,time+.58,k?O:Y,.72,win(t,4331.1,4334.56,.64))
  }
 }
 const col=j?O:Y
 const width=ev.r-ev.l+43
 const mark=win(t,4336.96,4343.92,1.19)
 if(mark>.001){
  const fn=j?A.ellipse:A.frill
  scope(mark,()=>fn(t,ev.mid,y+92,width*.5,55,4337.04+j*.34,4338.51+j*.34,R,3.67))
 }
}
function pair(t){
 const v=E(t,4324.67,4327.61)
 formula(t,0,v)
 if(t>4326.97)formula(t,1,v)
}
function draw(t){
 if(t<4345.96)return pair(t)
 if(t<4348.72)return pan(E(t,4345.96,4348.72),()=>pair(t),()=>K.clusters(t))
 if(t<4364.57)return K.clusters(t)
 if(t<4366.83)return pan(E(t,4364.57,4366.83),()=>K.clusters(t),()=>K.sound(t))
 if(t<4402.42)return K.sound(t)
 if(t<4405.33)return pan(E(t,4402.42,4405.33),()=>K.sound(t),()=>K.clusters(t,4402.65,true))
 return K.clusters(t,4402.65,true)
}
module.exports={draw,pair,formula}
