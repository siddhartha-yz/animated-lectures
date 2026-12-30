const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S

const {scene,cols}=require('./d-screen.cjs')
const forms=require('./d-forms.cjs')
async function init(){
 await load({
  qmg:[math`\mu`,R],qs:[math`\sigma`,Y],qt:[math`t`,O],
  qg:[math`\mathcal N`,C],qp:[math`p_k`,V],qx:[math`x`,C],
  qd:[math`(\,\cdots\,)^2`,V],qfun:[math`f`,G],
  qb:[math`\phantom{.}\mid\phantom{.}`,W],
  qnp:[math`p_k(x^{(n)}\mid\mu_k,\sigma_k)`,V],qnpp:[math`p_{k'}(x^{(n)}\mid\mu_{k'},\sigma_{k'})`,V],
  q1:[math`\text{1}`,Y],qlog:[math`\ln`,W],
  qconst:[math`\propto`,W],
  qup:[math`(\mu_k,\sigma_k)`,Y],
  qgaussian:[math`\mathcal N(x\mid\mu,\sigma^2)`,C],
  qwidth:[math`\sigma^2`,Y], qN:[math`\mathcal N`,C],qdots:[math`\cdots`,W]
 })
}
function loop(t){
 const v=E(t,3116.49,3119.67)
 scope(1-v,()=>scene(3116.11))
 const z=E(t,3121.97,3126.77)
 const u=E(t,3137.25,3138.53)
 const h=1-E(t,3168.55,3174.67)
 scope(h,()=>{
   letters('variational methods',1404,397,70,C,t,3117.69,3120.57,1-z)
   const x=mix(1385,959,z)
   letters('optimisation',x,mix(534,237,z),74,W,t,3122.63,3125.13,1-u)
   at('cask',x+239,mix(534,237,z),82,t,3124.29,3125.68,1-u)
   letters('objective function',960,242,83,W,t,3138.54,3140.63,1-E(t,3141.29,3142.06))
   letters('variational free energy',960,242,87,Y,t,3142.04,3144.45)
   underline(t,960,326,841,3145.11,3146.38,Y,4.5,win(t,3145.08,3153.09,1.83))
 })
 const a=E(t,3166.94,3169.03)
 const y=509
 // Each of the three pairs of words has its own beat. Keep the same
 // two arrows while the lecturer asks whether the iteration settles.
 const hi=(T)=>Math.max(...[0,.683,1.356].map(d=>win(t,T+d,T+d+.36,.135)))
 scope(1-a,()=>{
  for(let j=0;j<=1;j++){
   const start=3129.66+.353*j,q=hi(start)
   const x=j?1328:594
   letters(j?'Update':'Assign',x,y,84,j?G:C,t,start-.23,start+.37)
   underline(t,x,y+71,253,start,start+.16,Y,5.1,q)
  }
  const r=E(t,3130.32,3131.56),s=E(t,3131.29,3133.36)
  ink('M 768 490 Q 952 414 1145 489',C,4.5,r)
  if(r>.9)arrow(1113,477,1148,490,C,4.8,(r-.9)*10,18)
  ink('M 1144 551 Q 959 668 775 551',G,4.6,s)
  if(s>.9)arrow(801,567,771,550,G,4.9,(s-.9)*10,18)
  const turn=win(t,3133.55,3138.98,.83)
  if(turn){
   const u=(t-3133.55)%1.872/1.872
   const path=u<.5?'M 768 490 Q 952 414 1145 489':'M 1144 551 Q 959 668 775 551'
   ink(path,Y,4.8,Math.min(1,2*(u%.5)*1.47),turn*Math.sin(2*Math.PI*(u%.5)))
  }
 })
}
const mark=[
 [274,225],[297,232],[320,233],[331,226],[335,180],[352,179],[359,171],[344,150],[351,129],
 [326,106],[310,107],[315,85],[278,96],[268,98],[262,121],[247,132],[244,145],[239,157],[228,176],[237,198],[246,206],[249,212]
]
// Visible groups of chalk strokes sampled at 3186.0. Grouping does not
// assert that the teacher used this as an input matrix or ran an EM fit.
const loops=[
 [298,227,36,15,.16,3221.93,3222.58],
 [345,168,30,15,-1.18,3222.91,3223.55],
 [318,108,33,15,.48,3223.61,3224.29],
 [260,121,32,14,-.88,3224.39,3225.09],
 [241,151,17,8,-1.16,3225.36,3225.81],
 [229,176,9.1,7.7,-.69,3225.94,3226.37],
 [241,204,17.5,14.6,1.06,3226.58,3227.12]
]
const CC=[Y,T,C,V,O,R,G]
function ringdata(t){
 const x=z=>527+(z-292)*3.72,y=z=>401+(z-161)*3.72
 const hi=E(t,3268.49,3273.15)
 const fade=1-E(t,3289.34,3294.06)
 scope(fade,()=>{
   rule(t,155,99,155,853,3178.43,3178.92,W,4.3)
   rule(t,95,831,934,831,3178.96,3179.39,W,4.3)
   for(const [i,[a,b]] of mark.entries()){
    const start=3179.53+i*.142
    disk(x(a),y(b),8.9,W,E(t,start,start+.129))
   }
   for(const [j,[a,b,w,h,phi,st,en]] of loops.entries()){
    const f=E(t,st,en)
    if(!f)continue
    const k=win(t,3228.24+j*.215,3229.75+j*.215,.45)
    c.beginPath();c.ellipse(x(a),y(b),w*3.72,h*3.72,phi,1.18,1.18+Math.PI*2*f);stroke(CC[j],4.4+k*2,1-hi)
   }
   if(t>3268.49){
    const u=E(t,3269.06,3273.33)
    const a=3276.67
    const v=E(t,a,3281.97)
    c.beginPath();c.ellipse(x(293),y(162),231,254,0,0,Math.PI*2*u);stroke(G,4.3,.9)
    // One parameter runs around the same noisy ring. Coordinates of the
    // observed chalk marks stay where MacKay put them.
    const p=v*2*Math.PI+.09,xx=x(293)+231*Math.cos(p),yy=y(162)+254*Math.sin(p)
    const show=win(t,3275.55,3284.09,1.22)
    line(xx,yy,155,yy,'#66C6EC',2.9,.92*show)
    line(xx,yy,xx,831,Y,2.9,.92*show)
    ring(xx,yy,15.5,G,4.4,show)
   }
 })
}


function about(t){
 const v=E(t,3187.46,3190.87)
 const x=1400
 scope(1-v,()=>{
  letters('data on a ring',x,396,79,W,t,3169.01,3171.82)
  letters('mixture of Gaussians',x,551,63,C,t,3173.07,3175.36)
  at('cask',1749,549,71,t,3174.33,3175.47)
 })
 const up=E(t,3192.38,3195.29)
 scope(1-E(t,3207.46,3210.41),()=>{
  at('bK',1127,374-up*209,77,t,3191.02,3191.87)
  letters('Gaussians',1406,374-up*209,76,W,t,3191.69,3193.33)
  const zz=E(t,3193.39,3195.45)
  if(zz){
   const y=436
   const s=E(t,3196.43,3199.27)
   const rx=170+76*s,ry=169-58*s
   c.beginPath();c.ellipse(x,y,rx,ry,0,0,2*Math.PI*zz);stroke(G,4.3)
   rule(t,x,y,x+rx,y,3194.65,3196.24,Y,4.3,1,16)
   rule(t,x,y,x,y-ry,3195.13,3196.88,C,4.3,1,16)
   at('dsx',x+rx*.51,y+54,54,t,3196.34,3197.74)
   at('dsy',x-79,y-ry*.413,47,t,3197.73,3198.91)
   disk(x,y,8.3,R)
   at('dfamily',x,703,71,t,3201.07,3203.67)
  }
 })
 scope(win(t,3210.48,3227.18,2.58),()=>{
  frame(x,452,.64,()=>forms.form(2745.66))
 })
 if(t>3226.39){
  scope(1-E(t,3243.37,3247.35),()=>{
    row(t,x,363,95,[['bK',3227.34,3228.14],['beq',3227.93,3228.58],['d7',3228.43,3229.34]],.25)
    letters('mixture of Gaussians',x,525,64,C,t,3238.51,3241.68)
  })
  scope(1-E(t,3256.77,3261.11),()=>{
    letters('a better model',x,394,74,G,t,3247.55,3249.65)
    at('cask',x+295,392,94,t,3252.19,3253.91)
  })
  const end=1-E(t,3288.33,3290.15)
  scope(end,()=>{
   const u=E(t,3266.74,3270.32)
   const y=415-172*u
   hand('soft',1176,y,.95,t,3260.34,3261.34,C)
   at('bK',1332,y,81,t,3261.27,3262.38)
   letters('means',1518,y,82,W,t,3262.05,3263.21)
   letters('low-dimensional',x,468,76,G,t,3269.24,3271.23)
   letters('explanations',x,562,76,W,t,3271.08,3272.65)
   underline(t,x,633,420,3279.16,3281.78,G,4.3)
  })
 }
}
function draw(t){
 if(t<3175)loop(t)
 if(t>3168.61&&t<3295){ringdata(t);about(t)}
}
module.exports={draw,init}
