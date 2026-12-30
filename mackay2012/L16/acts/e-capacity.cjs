// p.48 (= p.51). Centreline samples in units of the 876 x 657 scan.
// At the left plot's resolution the first section is less than one pixel
// from 1. The magnified graph on the right is a separate measurement.
const {c,W,C,T,Y,G,V,R,B,K,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,box,disk,along,fly,
       curve,ring,line,local,letters,ink,hand,slant,M,beam,stroke,layout,paint,move,pulse}=require('./ink.cjs')
const {clause}=require('./script.cjs')
const {extend}=require('./extend.cjs')
const left=[[119.5,133.85],[196.5,133.87],[250.5,133.87],[275.5,133.87],[291.5,134.18],
 [302.5,134.21],[310.5,134.56],[316.5,134.76],[321.5,135.04],[325.5,135.22],[330.5,135.50],
 [335.5,135.78],[338.5,136.03],[341.5,136.36],[344.5,136.67],[347.5,137.14],[350.5,137.50],
 [352.5,137.98],[354.5,138.44],[356.5,139.48],[358.02,140.96]]
const right=[[475.8,131.55],[483.5,132.18],[491.5,133.03],[499.5,133.87],[510.5,135.11],
 [522.5,136.5],[534.5,138.19],[546.5,140.17],[556.5,142.5],[567.5,144.52],[579.5,147.5],
 [589.5,150.14],[597.5,152.5],[605.5,155.5],[612.5,157.93],[619.5,161.19],[625.5,163.81],
 [631.5,167.2],[637.5,170.5],[643.5,174.06],[649.5,178.15],[655.5,182.9],[661.5,188],
 [666.5,193.26],[670.5,197.78],[674.5,203.12],[678.5,208.49],[681.5,213.56],[684.5,219.27],
 [687.5,226.36],[689.5,231.82],[691.5,238],[692.5,242.1],[693.5,246.26],[694.5,252.6],
 [695.5,259.78],[696.2,267.95],[696.82,276.75]]
const xt=[[0,2,4,6,8,10,12,14,16],[9,10,11,12,13,14,15]]
const yt=[[0,20,40,60,80,100],[95,96,97,98,99,100]]
const tick=k=>'ec'+k
async function init(){
 const list={ecX:[M`N/I`,Y],ecCrit:[M`N_{\mathrm{crit}}`,V],ecSim:M`\sim`,
   ecApp:M`\simeq`,ecI2:[M`I^2`,Y],ecHalf:[M`\frac{I^2}{2}`,Y],ec138:['0.138',G],
   ec24:['0.24',G],ecTwo:['2',C],ecI:['I',Y],ecN:['N',V],ecLt:'<',ecGt:'>',ec014:['0.14',R]}
 for(let v of [...xt.flat(),...yt.flat()])list[tick(v)]=String(v/100)
 await load(list)
}
const lift=t=>E(t,3663.78,3669.79)
function track(t,u,x,y,w,h,start,fade=1){
 if(t<start||fade<.001)return
 const mode=u===1
 const f=v=>x+w*(v-xt[u][0])/(xt[u].at(-1)-xt[u][0])
 const g=v=>y-h*(v-yt[u][0])/(100-yt[u][0])
 const X=v=>x+w*((v-(mode?475.8:119.5))/(mode?277:277)),Y=v=>y-h*(361.57-v)/(mode?235:227.72)
 const src=mode?right:left
 const [v0,v1]=src.at(-1),x1=X(v0),y1=Y(v1)
 const range=E(t,start,start+1.94)
 const width=E(w,571,741)
 const sz=29.4+4.69*width
 const onset=start+1.4
 scope(fade,()=>{
  const active=win(t,3699.4,3702.88,.83)+win(t,3717.64,3723.32,1.26)
  const fail=win(t,3702.89,3705.9,.84)+win(t,3723.34,3728.01,.968)
  const reference=win(t,3732.64,3744.51,1.23)
  const trace=E(t,onset,onset+4.55)
  const plunge=E(t,onset+4.28,onset+5.54)
  if(active>.001)box(x+2,y-h,x1-x-4,h-2,G,.082*active)
  if(fail>.001)box(x1+2,y-h,x+w-x1-3,h-2,R,.176*fail)
  along(x,y,x,y-h-38,range,W,3.48,1,16)
  along(x,y,x+w+34,y,range,W,3.48,1,16)
  for(let [i,k] of xt[u].entries()){
    const a=start+.14+i*.186
    const vv=E(t,a,a+.558)
    along(f(k),y-7,f(k),y+9,vv,W,3.13)
    mark(tick(k),f(k),y+35,sz,t,a+.1,a+.541)
  }
  for(let [i,k] of yt[u].entries()){
    const a=start+.12+i*.309
    along(x-8,g(k),x+7,g(k),E(t,a,a+.426),W,3.13)
    mark(tick(k),x-(u?55:43),g(k),sz,t,a+.1,a+.665)
  }
  mark('ecX',x+w*.901,y+104,49,t,start+2.2,start+3.22)
  if(trace>.001){
    scope(reference,()=>{c.setLineDash([10,9]);along(x,y-h,x+w,y-h,1,W,2.57)})
    const path=src.map(([a,b],i)=>(i?'L':'M')+X(a)+' '+Y(b)).join(' ')
    const shade=rgb(C,G,active)
    // Keep a black interior so the spoken pointer to the black line has a target.
    ink(path,shade,7.76+3.65*reference,trace)
    ink(path,K,2.43+2.04*reference,trace)
    scope(plunge,()=>{
      c.setLineDash([13,12])
      along(x1,y1,x1,y,plunge,rgb(T,R,fail),3.78+3.81*fail)
    })
    ring(x1,y1,6.81,shade,3.78,plunge,plunge)
    if(!u)ring(x1,y,6.81,rgb(T,R,fail),3.78,plunge,plunge)
  }
 })
}
function graphs(t){
 if(t>3780.25)return
 const l=lift(t),z=E(t,3693.68,3698.41),v=l-z
 const off=1-E(t,3743.16,3745.52)
 const swap=E(t,3743.77,3747.96)
 const y=629-22*v
 if(off>.001)track(t,0,159+951*v,y,686,441,3653.2,off)
 track(t,1,1102+98*swap,y-57*swap,668-87*swap,441-42*swap,3698.38,1-E(t,3776.71,3780.12))
 const label=1-E(t,3663.53,3666.18)
 letters('overlap',1488,281,67,C,t,3656.28,3658.36,label)
 letters('for random patterns',1488,397,60,W,t,3658.4,3661.42,label)
 const intro=win(t,3706.31,3717.58,1.84)
 clause(t,962,810,51,[['Overlap',3707.58,3709.35,C],['between a desired memory',3709.47,3713.33,W],
    ['and the nearest stable state',3713.44,3716.4,G]],intro)
}
function first(t){
 if(t<3667.04)return
 const alpha=1-E(t,3692.51,3694.57)+E(t,3745.72,3747.94)
 const exit=1-E(t,3786.01,3789.11)
 const slide=E(t,3744.11,3746.91)
 const x=267-58*slide,y=201-94*slide
 const v=win(t,3691.99,3694.39,.67)
 scope(alpha*exit,()=>{
  mark('hbI',x,y,78+7*v,t,3668.37,3670.72)
  hand('neurons',x+239,y,.81,t,3670.76,3674.02,W)
  mark('hN',x,y+169-43*slide,77+7*v,t,3674.35,3676.95)
  hand('patterns',x+253,y+169-43*slide,.809,t,3677.13,3680.73,W)
  const y2=572-163*slide
  mark('rHash',x,y2,67,t,3681.72,3683.22)
  hand('parameters',x+221,y2,.687,t,3683.27,3686.71,W)
  mark('ecSim',x+472,y2,69,t,3686.92,3687.91)
  mark('ecHalf',x+639,y2,77,t,3687.86,3691.48)
 })
}
function bitcount(t){
 if(t<3728.74||t>3789.41)return
 const move=E(t,3745.84,3748.51)
 const exit=1-E(t,3786.01,3789.11)
 scope(exit,()=>{
   const x=mix(825,363,move),y=mix(810,596,move)
   row(t,x,y,67,[
     ['ecCrit',3728.78,3731.57],['hbEq',3748.84,3749.61],['ec138',3749.57,3752.14],['hbI',3752.11,3753.27]
   ],.159,0)
   if(t<3756.11)return
   const h=win(t,3769.53,3774.42,1.1)
   mark('rHash',242,774,63,t,3756.24,3757.73)
   letters('bits',345,774,59,W,t,3757.64,3761.01)
   const b=row(t,447,774,61,[
    ['ecApp',3763.82,3765.73],['ecCrit',3765.79,3767.29],['hbT',3767.33,3768.03],
    ['hbI',3768.09,3769.36],['ecApp',3774.91,3776.2],['ec138',3776.17,3778.05,1,1.29],['ecI2',3778.09,3779.24]
   ],.198,0)
   if(h>.001){
    slant(b[1].x,831,b[1].w,t,3770.01,3771.34,V,h)
    slant(b[3].x,831,b[3].w,t,3772.08,3773.16,Y,h)
   }
   const u=E(t,3779.36,3781.46)
   const left=b[5].l-36,right=b[6].r+39
   const xm=(right+left)*.5
   ink('M '+(xm+11)+' 686 C '+(left-3)+' 663 '+(left-48)+' 805 '+(left+3)+' 831 '+
       'Q '+xm+' 909 '+(right-7)+' 822 C '+(right+54)+' 708 '+(right-44)+' 673 '+(xm-31)+' 683',Y,4.23,u)
   ink('M875 279 C662 228 699 588 863 531 C988 489 933 287 907 274',Y,4.19,E(t,3782.32,3784.68))
 })
}
function result(t){
 // As stated on pp.48,51 and twice in the recording. The blackboard
 // estimates do not divide to 0.24, so do not insert a new numerical equality.
 if(t<3785.18)return
 const u=E(t,3788.63,3791.51)
 const x=mix(1451,1336,u),y=mix(437,611,u)
 const hi=win(t,3809.1,3813.25,1.34)
 clause(t,x,y,68+hi*4,[['@ec24',3785.91,3787.35],['bits per weight',3787.37,3788.77,W]],1)
 letters('Hopfield network',579,573,63,V,t,3790.72,3792.38)
 letters('Hebb rule',579,666,55,W,t,3791.66,3793.51)
 letters('single neuron',579,252,65,C,t,3793.42,3795.31)
 letters('random labels',579,337,52,W,t,3801.31,3803.44)
 clause(t,1336,289,61,[['up to',3803.95,3804.89],['@ecTwo',3804.88,3805.4],['bits per weight',3805.37,3806.6]])
 letters('random patterns',1336,717,48,G,t,3813.69,3815.48)
}
function draw(t){
 if(t<3653.22)return
 if(t<3780.25)graphs(t)
 first(t)
 bitcount(t)
 result(t)
}
module.exports={init,draw,result}
