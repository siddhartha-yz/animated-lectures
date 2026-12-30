// Projector pp.53,61. Measured mouse dwells and energy changes in f-seq.
// Drawing the coloured rows from the same entries as the activation calculation
// keeps the number under the cursor, both endpoints and the readout consistent.
const {c,W,C,T,Y,G,V,R,B,K,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,box,disk,along,fly,
       curve,ring,line,local,letters,ink,hand,slant,M,beam,stroke,layout,paint,move,pulse}=require('./ink.cjs')
const {clause}=require('./script.cjs')
const {D,matrix,state,spans,changes,check}=require('./f-seq.cjs')
const {colors,names,key,rc,bank,town,cityPt,abdc,acdb,adcb,distances,edge,chalkValues}=require('./f-road.cjs')
const orange='#FF9E41',purp='#D892FF',inkGreen='#40F486',off='#F34445'
const lin=i=>i>>2,col=i=>i%4
const xt=i=>938+i*54.5+(i>>2)*11,yt=i=>122+i*46.1+(i>>2)*10
const white='#EBF5FF',mute='#99B4CD'
const matColors=[white,inkGreen,purp,R,Y,mute]
async function init(){
 check()
 const d={fdE:['E',V],fdZero:['0.0',K],fdBias:['-8',orange],fdPlus:['+8',Y]}
 for(let k of [0,1,4,5,6,7])for(let i=0;i<matColors.length;i++)d['fdw'+i+k]=[String(k),matColors[i]]
 for(let n of new Set([0,...changes.map(q=>q[2])])){
   d['fde'+n]=[n.toFixed(1),V]
   d['fdk'+n]=[String(n),white]
 }
 for(let i of new Set(spans.filter(([a,b,n])=>Number.isInteger(n)).map(([a])=>state(a).h)))d['fdh'+i]=[String(i),K]
 for(let i=0;i<16;i++)d['fdn'+i]=[names[lin(i)]+(col(i)+1),colors[lin(i)]]
 await load(d)
}
function linkKind(i,j){
 if(i===j)return -1
 if(lin(i)===lin(j))return 7
 if(col(i)===col(j))return 5
 return (i+j)%2===1?1:0
}
const cue=[4289.22,4290.53,4291.64,4292.19]
function weights(t,opt={}){
 const {j=-1,pair=null,cities=null,on=[]}=opt
 const opening=t<3900
 const begin=opening?3847.24:4272.84
 const finish=opening?3859.33:4278.72
 if(t<begin)return
 const show=E(t,begin,finish)
 const u=opening?1-E(t,3888.34,3895.49):1
 const hi=win(t,4287.24,4288.89,.37)
 const dim=E(t,4297.06,4297.31)*(1-E(t,4348.39,4348.92))
 const msg=t>=4289.16&&t<4293.25?[7,5,1,4][cue.filter(x=>x<=t).length-1]:-1
 const heavy=win(t,4470.33,4626.62,.81)
 const spin=j>=0&&t>=4283.59
 const red=!!cities
 const pairI=pair?.[0]??-1,pairJ=pair?.[1]??-1
 const steady=dim>0||red||spin
 const purpleHeight=yt(15)-yt(0)+48
 const focus=xt(0)+.5*(xt(15)-xt(0))
 letters('Negative weights',focus,46,53+4.79*hi,rgb(W,R,hi),t,begin,begin+1.48,opening?1-E(t,3887.81,3890.11):1)
 if(t<=begin+.178)return
 if(spin){
   box(xt(0)-24,yt(j)-22,xt(15)-xt(0)+48,44,G,.17,3)
   box(xt(j)-25,yt(0)-24,50,purpleHeight,purp,.166,3)
 }
 if(pair&&dim&&pairI>=0){
   // Two orthogonal brushes meet on one measured matrix entry.
   box(xt(0)-24,yt(pairI)-22,xt(15)-xt(0)+48,44,G,.155,3)
   box(xt(pairJ)-25,yt(0)-24,50,purpleHeight,purp,.142,3)
   box(xt(pairJ)-24,yt(pairI)-22,48,44,Y,.307,3)
 }
 const fade=k=>opening?1-E(t,3888.47+k*.35,3889.49+k*.35):1
 for(let k=1;k<4;k++){
   const l=k*4,v=.743*fade(l-1)
   const q=.18+.17*k
   const p=E(show,q,q+.19)
   along((xt(l-1)+xt(l))*.5,yt(0)-17,(xt(l-1)+xt(l))*.5,yt(15)+17,p,edge,1.38,v*.69)
   along(xt(0)-17,(yt(l-1)+yt(l))*.5,xt(15)+17,(yt(l-1)+yt(l))*.5,p,edge,1.38,v*.69)
 }
 for(let i=0;i<16;i++){
   const f=fade(i)
   const h1=win(t,3885.12+lin(i)*.608,3886.61+lin(i)*.608,.47)
   if(f<.001)continue
   for(let k=0;k<16;k++){
     if(k===i)continue
     let value=matrix[i][k]
     const q=begin+(finish-begin)*(.047+.04*i+.012*k)
     if(t<=q)continue
     let color=steady?5:h1>.13?1:0
     let big=0
     if(pair){
       if(i===pairI)color=1
       if(k===pairJ)color=2
       if(k===pairJ&&i===pairI){color=4;big=1}
     }
     if(red){
       const x=lin(i),y=lin(k)
       if((i+k)%2===1&&cities===''+Math.min(x,y)+Math.max(x,y)){color=3;big=.76}
     }
     if(spin){
       if(i===j)color=1
       if(k===j)color=2
       if((i===j||k===j)&&value===msg){color=4;big=.93}
       if(i===j&&on[k]){
          box(xt(k)-21,yt(i)-18,42,36,W,.14*heavy,4)
          big=.69*heavy
       }
     }
     mark('fdw'+color+value,xt(k),yt(i),38.5+big*4.9,t,q,q+(finish-begin)*.119,f)
   }
 }
}
const boardX=348,boardY=352,pitch=83
function squareCell(x,y,s,border,fill,p,active=0,blink=0){
 const k=.331*s
 if(p<=0)return
 const d=k*(1+.107*blink)
 if(p<.99)ink('M '+(x-d)+' '+(y-d)+' h '+(2*d)+' v '+(2*d)+' h '+(-2*d)+' Z',border,3.56,clamp(1.4*p))
 else {
  c.beginPath();c.rect(x-d,y-d,2*d,2*d);stroke(border,3.6+1.83*active)
 }
 const z=E(p,.16,.95)
 if(z>0)box(x-d+4,y-d+4,(2*d-8)*z,2*d-8,fill)
}
function bunny(t,x,y,s,i){
 const t0=4620.02+[.04,.07,.12,.1][lin(i)]
 const u=win(t,t0,4622.43,.31)
 if(u<.002)return
 // Directly on the 'on' square, and only for MacKay's "happy bunnies".
 const k=s*.278
 const h=E(t,t0,t0+.394)
 local(x,y,k/24,()=>{
   for(let q of [-1,1])scope(u,()=>{
     c.save();c.scale(q,1)
     ink('M 6 -22 C 1 -45 28 -56 13 -21',W,4.68,h)
     disk(9,-3,2.36,K,u)
     c.restore()
   })
   ink('M -8 6 Q 0 16 8 6',K,2.62,h,u)
 })
}
function stateGrid(t,o,fade=1){
 const intro=t<3900,a=intro?3849.45:4274.71
 if(t<a||fade<.001)return
 const open=E(t,a,a+1.75)
 const end=E(t,4625.26,4628.52)
 const x=boardX+107*end,y=boardY+68*end,s=pitch+35*end
 const {on,j,pair}=o
 const rep=win(t,4485.53,4489.99,.629)
 scope(fade,()=>{
  for(let i=0;i<4;i++){
   const b=a+.102*i
   mark(key(i),x-2.434*s,y+(i-1.5)*s,.549*s,t,b,b+1)
   mark('fti'+(i+1),x+(i-1.5)*s,y-2.397*s,.56*s,t,b,b+1)
  }
  if(pair){
    const [m,n]=pair
    if(lin(m)===lin(n))box(x-1.975*s,y+(lin(m)-1.96)*s,3.95*s,.92*s,R,.176,5)
    if(col(m)===col(n))box(x+(col(m)-1.96)*s,y-1.975*s,.92*s,3.95*s,R,.176,5)
  }
  if(rep>0)box(x-1.974*s,y-1.98*s,1.956*s,.96*s,R,.256*rep,4)
  for(let k=0;k<16;k++){
    const [p,q]=rc(k,x,y,s)
    const hot=k===j
    const u=a+.326+.073*k
    const g=pair?.[0]===k,h=pair?.[1]===k
    const click=changes.reduce((d,[s,i])=>i===k?Math.max(d,pulse(t,s-.086,.411)):d,0)
    const col=g?inkGreen:h?purp:on[k]?W:off
    const edge=hot?Y:g?inkGreen:h?purp:on[k]?W:'#FF776E'
    const z=E(t,u,u+.641)
    const note=win(t,3881.1+lin(k)*.493,3882.51+lin(k)*.493,.47)
    squareCell(p,q,s,rgb(edge,colors[lin(k)],note),col,z,hot?1:note,Math.max(click,hot?.5:0))
    if(on[k]&&t>4619.9&&t<4622.5)bunny(t,p,q,s,k)
  }
  if(rep>0)slant(x-s,y-s*.991,s*1.76,t,4485.74,4486.58,R,rep,4.16)
  if(t>4625.4)for(let [n,[h]] of adcb.entries()){
     const l=4625.91+n*.35
     mark(key(h),x+(n-1.5)*s,783,63,t,l,l+1.09)
  }
 })
}
function top(t,o){
 const intro=t<3900,a=intro?3850.03:4274.68
 const exit=intro?1-E(t,3892.62,3894.51):1-E(t,4624.41,4625.96)
 const {h,j,energy,fixed}=o
 const val=intro?'fdZero':h===null?null:'fdh'+h
 const up=win(t,4495.73,4498.29,.45)
 const p=E(t,a+.9,a+1.77)
 scope(exit,()=>{
   letters('Energy',139,61,48,V,t,a,a+.817)
   mark('fde'+energy,298,61,52,t,a+.415,a+1.413)
   letters('Activation',526,61,46,orange,t,a+.81,a+1.816)
   box(666,27,87,68,orange,p*(val||up>.01?1:.17),4)
   if(val)mark(val,709,61,48,t,a+1.23,a+1.94)
   if(up>0)ink('M658 18 H761 V104 H658 Z',orange,3.4,E(t,4495.93,4496.5),up)
 })
}
function side(t,o){
 const intro=t<3900,a=intro?3851.09:4275
 if(t<=a)return
 const x=718,y=205
 const {j,pair,h,fixed}=o
 const k=E(t,4453.37,4454.55)
 const exit=intro?1-E(t,3890.53,3894.16):1-E(t,4624.92,4626.58)
 scope(exit,()=>{
   letters('Bias',x-51,y,43+3*k,orange,t,a,a+1.28)
   mark('fdBias',x+59,y,51+7*k,t,a+.23,a+1.57)
   const end=1-E(t,4451.08,4453.44)
   if(end>.001){
     clause(t,x,y+91,40,[['penalty 1',a+1.58,a+3,W],['@hbEq',a+2.31,a+2.96],['@fti5',a+2.58,a+3.32]],end)
     clause(t,x,y+162,40,[['penalty 2',a+2.81,a+4.4,W],['@hbEq',a+3.61,a+4.13],['@fti7',a+3.87,a+4.86]],end)
   }
   if(j>=0&&t>=4283.64){
     mark('fdn'+j,x,y+211,53)
     letters(fixed?'stable':'unstable',x,y+276,44,fixed?G:orange)
   }
   if(pair&&t>4296&&t<4348.48){
     const v=matrix[pair[0]][pair[1]]
     mark('fdn'+pair[0],x-61,y+262,43)
     mark('fdn'+pair[1],x+61,y+262,43)
     if(v>0)along(x-25,y+262,x+25,y+262,1,linkKind(...pair)===1?G:R,3.95)
   }
   if(t>=4456.89&&t<4468.95){
     const u=win(t,4461.67,4468.95,.6)
     mark('fdPlus',x,y+112,64,t,4462.37,4463.32,u)
     fly([[843,217],[876,277],[856,318],[790,318]],E(t,4461.73,4462.61),Y,3.75,14,u)
   }
 })
}
function stepPlot(t){
 // The abscissa is the real recording clock. B4 and B1 have no drop:
 // their measured pre-click activations are exactly zero.
 if(t<4466.46||t>4627.04)return
 const lineY=e=>625-e*8.65
 const lineX=s=>148+654*(s-4470.68)/148.85
 const end=1-E(t,4624.64,4625.94)
 scope(end,()=>{
   mark('fdE',114,577,51,t,4466.77,4467.73)
   along(147,846,147,579,E(t,4467.04,4468.84),edge,3.2,1,15)
   along(147,846,844,846,E(t,4468.33,4470.13),edge,3.2,1,15)
   mark('fdk0',108,lineY(0),39,t,4469.43,4470.54)
   let x=147,y=lineY(0)
   for(let [a,i,e] of changes){
     if(t<a)break
     const nx=lineX(a),ny=lineY(e),k=E(t,a,a+.31)
     line(x,y,nx,y,V,4.6)
     along(nx,y,nx,ny,k,V,4.92)
     if(Math.abs(ny-y)<.1)disk(nx,ny,5.95,orange)
     x=nx;y=ny
   }
   if(t>=4470.68)line(x,y,lineX(Math.min(t,4619.53)),y,V,4.57)
   mark('fdk-23',96,lineY(-23),38,t,4616.43,4617.35)
 })
}
function mouse(t){
 if(t<4516.08||t>4541.58)return
 scope(win(t,4516.08,4541.54,.83),()=>{
   if(t<4528.06)letters('heads or tails?',708,292,44,Y,t,4517.13,4519.72,1-E(t,4526.77,4527.88))
   scope(win(t,4528.93,4532.12,.42),()=>{mark('fdn6',634,297,44,t,4528.93,4529.41);hand('tails',756,298,.641,t,4530.27,4531.64,Y,6.16)})
   scope(win(t,4536.26,4540.87,.48),()=>{mark('fdn7',623,297,44,t,4536.28,4536.97);hand('heads',757,298,.652,t,4537,4538.4,Y,6.13)})
 })
}
function draw(t){
 if(t<3846.56||t>=4641.04||t>3899.81&&t<4272.71)return
 const o=state(t)
 const early=t<3900
 const into=E(t,4378.66,4381.82),out=E(t,4427.71,4430.74),full=into-out
 const fade=1-E(t,4376.66,4378.89)+E(t,4430.63,4432.54)
 const erase=early?1-E(t,3897.53,3899.32):1
 const leave=1-E(t,4638.28,4641.04)
 scope(leave,()=>{
   const r=E(t,4624.05,4625.53)
   const enter=early?1:E(t,4272.67,4273.61)
   scope(fade*(1-r)*enter,()=>weights(t,o))
   if(!early&&t>=4625.39)scope(E(t,4625.4,4626.18),()=>town(t,1374,430,421,{tour:adcb,green:true,numb:1,roadsOn:0}))
   if(!early&&t>=4383.04&&t<4429.61)scope(E(t,4383.07,4385.43),()=>chalkValues(t))
   scope(fade*enter,()=>{
     top(t,o);side(t,o)
     stateGrid(t,o,erase)
     if(t>=4466.46)stepPlot(t)
     if(t>=4516)mouse(t)
   })
   const window=early?1-E(t,3893.31,3895.95):1-E(t,4459.78,4465.13)
   const wait=win(t,3862.54,3866.71,.59)
   if(window>0)distances(t,351+148*full,720-243*full,61.6+67*full+wait*3,{
    a:early?3856.09:4275.21,span:early?7.99:3.42,cities:full>.1?null:o.cities,visual:full>.1,alpha:window})
 })
}
module.exports={init,draw,weights,stateGrid}
