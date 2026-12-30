'use strict'
const S=require('./d-kit.cjs'),{strips}=require('./d-strips.cjs')
const {E,mix,win,scope,letters,hand,dot,row,rule,under,underline,layout,paint,slide,at,wrap,box,line,ink,curve,tip,channel,W,Y,R,T,G,C,B,V,O,c}=S
function chain(t){
 const alpha=1-E(t,3156.28,3159.51)
 if(alpha<=0)return
 scope(alpha,()=>{
  const a=layout(934,97,77,[['dHXY',3116.77,3119.56],['eq',3119.61,3120.91],['dHY',3120.92,3122.75],
   ['plus',3123.01,3124.02],['dHXYc',3124.36,3128.11]],.21)
  const delta=1058-a[1].l
  for(let q of a){q.x+=delta;q.l+=delta;q.r+=delta}
  paint(t,a)
  const b=row(t,1058,258,77,[['eq',3129.59,3130.54],['dHX',3131.42,3133.87],['plus',3133.97,3134.68],['dHYX',3134.78,3136.87]],.21,0)
  under(t,b[1],3137.43,3138.32,C,.74,win(t,3137.28,3141.17,.77))
  under(t,b[3],3138.05,3139.07,O,.74,win(t,3137.59,3141.17,.77))
  under(t,a[0],3139.04,3140.03,G,.74,win(t,3138.95,3141.41,.77))
  letters('chain rule for entropy',480,258,62,T,t,3151.66,3155.06)
 })
}
// Keep both equivalent subtractions aligned on their equals signs.
// Each character is written as it is put on the board, then both lines
// and the diagram move together to make room for the returning channel.
function identity(t,o,s){
 const tuck=E(t,3219.10,3222.44)
 const x=mix(1051,166,s),a=mix(208,161,tuck),b=mix(314,249,tuck),em=mix(60,62,s)
 const l=row(t,x,a,em,[['dI',3179.13,3185.88],['eq',3186.57,3187.61],['dHX',3194.29,3196.78],
   ['dmin',3196.72,3197.58],['dHXYc',3197.21,3200.22]],.195,0)
 const r=row(t,l[1].l,b,em,[['eq',3201.42,3202.76],['dHY',3203.03,3205.86],
    ['dmin',3206.08,3206.95],['dHYX',3207.28,3210.73]],.195,0)
 const d=E(t,3218.21,3219.81)
 if(d<1)rule(t,1046,157,o.mid+10,o.cy-12,3161.42,3163.91,V,4.8,1-d,20)
 hand('mutual information',mix(1365,532,s),68,mix(.91,.80,s),t,3164.97,3178.94,V,5.62)
 const q=win(t,3213.72,3219.16,1.32)
 under(t,l[0],3213.64,3216.06,V,.82,q)
}
function finale(t){
 const settle=E(t,3262.81,3267.83)
 const v=E(t,3250.62,3254.73)
 const x=1435,y=mix(342,200,settle)
 channel(t,x,y,mix(.797,.55,settle),true)
 if(t<=3225.38)return
 const lineY=mix(700,429,settle)
 const base=layout(x,lineY,mix(75,63,settle),[
   ['dxy',3253.37,3255.89],['eq',3255.68,3256.92],['dpx',3256.8,3259.56],['dyx',3226.04,3229.82]],.18)
 const old=layout(x,lineY,98,[['dyx',3226.04,3229.82]])[0]
 base[3]=slide(old,base[3],v)
 paint(t,base)
 under(t,base[3],3246.8,3248.44,O,.77,win(t,3246.63,3251.86,.83))
 under(t,base[2],3259.22,3260.66,C,.77,win(t,3259.15,3263.12,.81))
 if(t<=3266.41)return
 // Only the principal recommendations shown on the final projection.
 letters('Chapters',1362,566,57,W,t,3266.78,3268.04,1,{align:'right'})
 dot('d1to6',1518,566,56,t,3267.78,3269.29)
 letters('Advance reading',1444,673,53,T,t,3269.06,3270.87,1,{align:'right'})
 dot('d8to10',1621,673,50,t,3270.62,3272.18)
 letters('Handout',1362,780,57,W,t,3272.69,3274.37,1,{align:'right'})
 dot('d2',1486,780,57,t,3274.11,3274.95)
}
function draw(t){
 const s=E(t,3219.07,3224.98)
 const o=strips(t,{x:mix(192,104,s),p:mix(56.7,31.4,s),y:mix(447,517,s),
   h:mix(139,112,s),dy:mix(163,137,s),full:true})
 if(t>3116.57&&t<3159.88)chain(t)
 if(t>3160.82)identity(t,o,s)
 if(t>3221.63)finale(t)
}
module.exports={draw}
