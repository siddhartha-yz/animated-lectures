// pp.45,46. The position under the semicolon travels with the green density.
// The two red freehand sketches have no numerical scale.
const {c,W,C,G,Y,V,R,T,B,K,scope,load,mark,at,row,M,layout,paint,geom,E,win,mix,ramp,
       clamp,letters,textFont,ink,hand,fly,along,disk,line,slant,stroke,rgb,underline}=require('./ink.cjs')
const {box,axis,P,Q,trace}=require('./density.cjs')
const {rejection}=require('./d-samples.cjs')
const chart=require('./c-chart.cjs')
const board=require('./d-board.cjs')
const {all}=require('./d-rejection.cjs')
const {five}=require('./e-marks.cjs')
const O='#FFA755'
async function init(){
 await chart.init()
 await board.init()
 await load({
   eu:['x',O],ev:[M`x'`,V],ev2:[M`x''`,V],eLt:['(',G],eRt:[')',G],esc:[';',G],
   eCur:['x',V],ePt:[M`P^*`,R],eP:['P',R],eR:['Q',G],eOrd:[M`1`,Y],eLn:M`-\log`,
   eT:[M`x^{(t)}`,V],et:['t',Y],eEq:'=',eOne:'1.',eTwo:'2.',eThree:'3.',ea:['a',Y],
   eg1:'>',eGt:['1',Y],ePu:[M`P^*(x)`,R],ePv:[M`P^*(x^{(t)})`,R],eZv:[M`Z`,Y],
   eZX:[M`Z(x^{(t)})`,Y],eNext:[M`x^{(t+1)}`,C]
 })
}
// Compose ordinary text and chalk on one line without switching English faces.
function clause(t,x,y,s,tokens,alpha=1,align=.5){
 if(alpha<.001)return []
 c.save();c.font=textFont(s)
 const items=[];let w=0
 for(let z of tokens){
   const [txt,a,b,col=W,space=.265]=z,math=txt[0]==='@',k=txt.slice(1)
   const width=math?geom[k].w*s*1.17:c.measureText(txt).width
   if(w)w+=space*s
   items.push({txt,k,a,b,col,size:s,x:w+width/2,w:width,math})
   w+=width
 }
 c.restore()
 const left=x-align*w
 for(let q of items){
   q.x+=left;q.y=y
   if(q.math)at(q.k,q.x,y-.038*s,s*1.17,t,q.a,q.b,alpha)
   else letters(q.txt,q.x,y,s,q.col,t,q.a,q.b,alpha)
 }
 return items
}
function previous(t){
 const p=1-E(t,3236.9,3241.1),r=E(t,3278.57,3283.11)
 const end=1-E(t,3328.3,3331.46)
 const m=box(574,670,860,397+95*r,4)
 const green=x=>mix(2*Q(x,3),Q(x,1.5),r)
 scope(end,()=>{
   axis(m)
   trace(m,P,R,1,6.66,1-E(t,3277.31,3280.43))
   trace(m,green,G,1,6.7)
   mark('dcQ',830,m.Y(4)+6,56,t,0,1,1-E(t,3263.76,3266.81))
   mark('xLab',m.X(5)+54,m.y,53)
   scope(p,()=>all(m,0,{scale:.92}))
   const h=1-E(t,3264.01,3267.56)
   letters('rejection sampling',574,mix(793,828,E(t,3258.76,3261.68)),53,W,t,0,1,h)
   letters('importance sampling',574,758,52,W,t,3260.28,3262.88,h)
   slant(574,848,413,t,0,1,C,1-E(t,3231.12,3233.41))
   // Revisit three positions in the actual independent sample. No path joins them.
   for(const [i,a,b] of [[3,3244.79,3251.74],[17,3251.24,3255.87],[8,3255.42,3264.48]]){
      const x=rejection[0][0][i][0],X=m.X(x),p=win(t,a,b,.68),y=m.Y(P(x))
      scope(p,()=>{
       along(X,m.y,X,m.Y(green(x)),E(t,a,a+.83),W,3.64,1)
       disk(X,m.Y(green(x)),8.2,G,E(t,a+.32,a+.78))
       disk(X,y,9.8,R,E(t,a+.91,a+1.77))
       chart.asterisk(X,m.y+23,13,C,p,3.6)
       if(i===3)mark('ePt',X-70,y-128,55,t,3246.83,3248.09)
      })
   }
   // First observed proposal of the forthcoming projection. No decision yet.
   const xx=m.X(five[0][3])
   const cur=E(t,3281.78,3284.64),next=E(t,3287.3,3289.46)
   disk(m.X(0),m.y,11,V,cur)
   along(m.X(0),m.y,m.X(0),m.Y(green(0)),cur,V,4,1)
   along(xx,m.y,xx,m.Y(green(five[0][3])),next,O,4)
   disk(xx,m.y,11,O,next)
   mark('ev',m.X(0),m.y+69,69,t,3305.23,3306.66)
   mark('eu',xx,m.y+69,69,t,3303.31,3304.4)
   const x=xx+9,y=m.Y(2)-33
   fly([[m.X(0)-11,y],[m.X(0)-25,y-42],[x+23,y-49],[x,y+2]],next,O,4,18,1-E(t,3313.11,3315.23))
   slant(xx,m.y+122,66,t,3308.82,3310.36,O,1-E(t,3312.9,3314.14))
   slant(m.X(0),m.y+122,66,t,3313.47,3315.39,V,1-E(t,3316.99,3318.47))
   const weight=win(t,3326.19,3329.79,.81)
   disk(xx,m.Y(green(five[0][3])),10,G,weight)
 })
 const k=E(t,3262.89,3266.72),s=1-E(t,3299.06,3301.28)
 scope(s,()=>{
   const y=mix(349,298,k)
   letters('Metropolis',1438,y,68,Y)
   slant(1438,y+60,350,t,3241.73,3243.17,Y)
   letters('Gibbs sampling',1438,568,63,G,t,0,1,1-E(t,3229.68,3232.44))
   scope(1-k,()=>row(t,1438,556,76,[['xLab',3242.95,3244.6],['dSim',3244.32,3245.48],['qQ',3245.33,3246.46]],.35))
   letters('Markov chain',1438,479,64,C,t,3267.37,3271.34)
   letters('Monte Carlo',1438,571,64,C,t,3271.29,3274.54)
 })
}
function proposal(t){
 const x=1414,y=201
 const q=row(t,x,y,99,[
  ['eR',3301.64,3302.8],['eLt',3302.8,3303.37,1,.01],['eu',3303.33,3304.09],
  ['esc',3304.06,3304.84],['ev',3304.95,3306.49,1,.16],['eRt',3306.39,3307.17,1,.045]],.045)
 const here=q[4].x,there=q[2].x
 const txt=1-E(t,3422.51,3425.62)
 scope(txt,()=>{
   fly([[1178,366],[1228,366],[there,328],[there,254]],E(t,3307.53,3309.03),O,4.4)
   letters('next location',1189,415,48,O,t,3309.01,3312.67)
   fly([[1633,366],[1580,362],[here,334],[here,254]],E(t,3313.13,3314.51),V,4.4)
   letters('current location',1631,415,48,V,t,3314.52,3316.94)
 })
 scope(1-E(t,3330.89,3333.82),()=>{
   clause(t,x,577,54,[['draw from',3317.16,3319.37],['@eR',3319.28,3320.39]])
   clause(t,x,689,51,[['a Gaussian',3320.94,3323.47,C],['or',3323.54,3324.11],['bent coins',3324.07,3325.92,C]])
   clause(t,x,797,54,[['evaluate',3326.49,3328.03],['@eR',3328.01,3328.79]])
 })
 const y0=mix(552,393,E(t,3423.31,3425.98))
 scope(1-E(t,3467.56,3473.71),()=>{
   clause(t,x,y0,51,[['OK for',3401.69,3404.53],['@eR',3404.47,3405.24],['to be',3405.18,3406.62]])
   clause(t,x,y0+73,50,[['simple',3406.83,3408.07,C],['or',3408.07,3408.47],['complicated',3408.39,3411.87,C]])
   const line=clause(t,x,y0+195,48,[['OK for',3413.42,3415.56],['@eR',3415.51,3416.44],['to',3416.68,3417.44],['not',3417.44,3418.44,Y],['look like',3418.44,3420.55],['@eP',3420.41,3421.04]])
   slant(line[3].x,y0+234,80,t,3421.13,3422.44,Y)
   letters('importance sampling',x,708,53,C,t,3424.71,3426.15,1-E(t,3442.54,3444.94))
   letters('rejection sampling',x,792,53,C,t,3426.07,3427.69,1-E(t,3442.54,3444.94))
 })
}
const pathA='M 154 656 C 241 654 307 248 467 221 C 584 200 523 560 636 548 C 724 538 699 387 785 400 C 850 410 855 592 944 641'
const pathB='M 140 664 C 259 623 259 118 421 133 C 487 138 435 525 583 539 C 692 552 876 425 951 588'
function first(t){
 const left=319,right=784
 const widen=win(t,3390.74,3401.99,3.12)
 const vanish=1-E(t,3426.1,3429.44),back=E(t,3443.56,3446.18)
 const match=win(t,3427.52,3445.13,2.61)
 const m=box(544,670,840,449,1,[-420,420])
 const bell=(dx,s)=>Math.exp(-.5*(dx/s)**2)
 ink(pathA,R,7.37,ramp(t,3336.05,3339.41))
 mark('ePt',592,196,65,t,3339.78,3341.19)
 // A broad proposal is a possibility, not an additional draw.
 const q=win(t,3354.93,3389.48,1.74)
 scope(vanish+back,()=>{
   const x=m.X(left-544),sig=mix(37,173,widen),h=mix(.961,.45,widen)
   const y2=m.Y(h)
   trace(m,v=>h*bell(v-(left-544),sig),G,ramp(t,3344.09,3347.5),6.76,1,.004*(1-widen))
   along(x,670,x,y2-32,E(t,3347.51,3349.14),V,3.2)
   mark('ev',x,744,72,t,3349.32,3351.28)
   if(q>0){
     scope(q,()=>{
       along(right,670,right,228,E(t,3355.53,3357.49),C,3.14)
       mark('ev2',right,744,72,t,3359.43,3361.39)
       c.setLineDash([11.2,14.2])
       trace(m,v=>.918*bell(v-(right-544),39),G,ramp(t,3362.7,3367.13),6.6)
       c.setLineDash([])
     })
   }
   const small=win(t,3372.6,3379.91,1.24)+win(t,3388.82,3393.53,1.02)
   scope(small,()=>{
     for(let s of [-1,1])along(x+9*s,812,x+60*s,812,small,O,4.1,1,17)
   })
 })
 scope(match,()=>{
    c.save();c.translate(0,670*.24);c.scale(1,.76)
    ink(pathA,G,7.54,ramp(t,3427.56,3430.91));c.restore()
    mark('eR',401,463,62,t,3428.86,3430.19)
 })
}
function second(t){
 const red=ramp(t,3453.78,3457.61)
 ink(pathB,R,7.31,red)
 const go=E(t,3467.08,3473.44)
 const a=E(t,3509.11,3511.46),b=E(t,3511.53,3514.86)
 for(const [i,x,s,h,on] of [[0,239,1,1,3456.82],[1,796,.97,1.1,3460.21]]){
   const y=670,z=(i===0?1-go+a-b:1-a+b)
   scope(z,()=>{
     along(x,y+8,x,y-206,E(t,on,on+.74),V,3.54)
     mark('ev',x,y+78,69,t,on+.44,on+1.16)
     c.save();c.translate(x,y);c.scale(s,h)
     const p=i===0?'M-80 0 C-61 -4 -86 -203 -53 -136 S-41 -71 -24 -124 C-10 -184 -12 -64 11 -90 C29 -112 24 -177 44 -134 C65 -87 65 -137 79 -119 C91 -108 82 -31 96 -14':
       'M-88 0 C-67 -1 -91 -124 -66 -89 S-51 -62 -43 -134 C-28 -257 -15 -63 6 -87 C21 -117 16 -186 41 -118 C55 -63 67 -122 74 -98 Q82 -79 84 -20'
     ink(p,G,6.37,ramp(t,on+.68,on+3.06))
     c.restore()
   })
 }
 scope(1-E(t,3509.28,3512.31),()=>{
    const x=1398
    clause(t,x,379,55,[['if it’s going to work',3479.06,3485.83]])
    clause(t,x,481,53,[['then usually',3486.1,3490.18],['@eR',3490.23,3491.4],['makes',3491.38,3493.36]])
    clause(t,x,573,52,[['a',3493.26,3493.81],['small',3493.66,3494.27,Y],['change to',3494.1,3497.28]])
    row(t,x,691,69,[['dA',3497.25,3497.91],['eLn',3497.94,3499.11],['ePu',3499.02,3501.59,1,.18],['dB',3501.26,3502.24]],.04)
    clause(t,x,815,48,[['of order',3504.1,3505.69],['@eOrd',3505.66,3506.54]])
 })
}
function draw(t){
 if(t<3331.5)previous(t)
 if(t>3301.64&&t<3528.28)scope(1-E(t,3524.74,3528.28),()=>proposal(t))
 if(t>=3331.39){
   const m=box(544,670,840,449,1)
   scope(1-E(t,3531.36,3534.89),()=>{
     axis(m,E(t,3331.77,3333.16))
     scope(1-E(t,3451.24,3454),()=>first(t))
     if(t>=3453.78)second(t)
   })
 }
}
module.exports={init,draw,O,clause}
