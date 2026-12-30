// pp.47-49. Write the acceptance ratio in the order it appears on the board.
// Specifically the two blank slots in the fraction stay empty until 3595 and 3601.
const {W,C,G,Y,V,R,T,B,K,c,scope,load,mark,M,row,layout,paint,move,at,E,win,mix,clamp,slant,letters,geom,
       ramp,pulse,ink,hand,fly,line,along,disk,local,stroke,underline,rgb}=require('./ink.cjs')
const {O,clause}=require('./e-location.cjs')
const {box,trace,axis,P,Q}=require('./density.cjs')
const {extend}=require('./extend.cjs')
const {five}=require('./e-marks.cjs')
async function init(){
 await load({
   eComma:',',
   eAt:[M`x^{(t)}`,C],
   eN3:'3'
 })
}
function qSlots(x,y,s,rev,times,star=false){
 const seq=[star?'qS':'eR','eLt',rev?'eT':'eu','esc',rev?'eu':'eT','eRt']
 const arr=seq.map((k,i)=>[k,times[i],times[i+1],1,[0,.015,.03,.055,.155,.036][i]])
 return layout(x,y,s,arr)
}
const forward=[3546.11,3547.82,3548.37,3549.54,3550.21,3552.33,3553.16]
const denominator=[3579.3,3580.49,3581.21,3582.59,3583.11,3585.49,3586.21]
const numerator=[3601.82,3603.54,3604.46,3620.61,3621.31,3623.71,3624.28]
function ratio(t,x,y,s,opts={}){
 const {shrink=0,cancel=0,attention=false}=opts
 const resize=E(shrink,.265,1)
 const left=x-s*(4.31-2.25*resize),right=x+s*(4.31-2.25*resize)
 const xR=x+1.92*s,xP=x-(1-resize)*2.37*s,up=y-1.04*s,down=y+1.047*s
 const head=row(t,left-s*.39,y,s,[['ea',3560.62,3562.16],['eEq',3562.24,3563.06]],.29,1)
 const a=layout(xP,up,s,[['ePu',3572.68,3576.56]])[0]
 const b=layout(xP,down,s,[['ePv',3595.01,3600.35]])[0]
 paint(t,[a,b])
 along(left,y,right,y,E(t,3576.77,3578.84),W,Math.max(s*.051,2.97))
 const top=qSlots(xR,up,s,true,numerator),base=qSlots(xR,down,s,false,denominator)
 scope(1-E(shrink,0,.24),()=>{
   // x^(t) sits between the parentheses only once the chalk resumes at 3616.
   for(let j=0;j<top.length;j++){
     const q=top[j]
     if(j===2)paint(t,[{...q,a:3616.55}]);else paint(t,[q])
   }
   paint(t,base)
   for(let slots of [base,top]){
      const yy=slots[0].y
      along(slots[0].l-.06*s,yy+.52*s,slots.at(-1).r+.06*s,yy-.63*s,cancel,Y,4.4)
   }
   if(!attention)return
   slant(xP,up+.7*s,2.8*s,t,3586.67,3587.97,R,1-E(t,3590.3,3591.74))
   slant(xR,down+.68*s,3.98*s,t,3588.02,3589.56,G,1-E(t,3590.3,3591.74))
   slant(xP,down+.7*s,3.48*s,t,3599.88,3601.92,R,1-E(t,3605.8,3607.37))
   const h=1-E(t,3643.4,3645.72)
   slant(xR,up+.7*s,3.98*s,t,3631.17,3632.84,G,h)
   slant(xR,down+.68*s,3.98*s,t,3632.26,3634.55,G,h)
   slant(head[0].x,y+.64*s,.92*s,t,3624.82,3626.31,Y,1-E(t,3628.15,3629.77))
   slant(head[0].x,y+.64*s,.92*s,t,3673.95,3675.64,Y,1-E(t,3679.45,3681.69))
 })
 return {top,base,a,b,head,left,right}
}
function generate(t,x,y,s){
 const px=layout(x,y,s,[['eu',3542.26,3544.26],['dSim',3544.21,3545.51]],.32,0)
 paint(t,px)
 const q=qSlots(px[1].r+s*2.39,y,s,false,forward)
 paint(t,q)
 return [...px,...q]
}
function thatWay(t,x,y,s,when){
 const [t0,t1,t2,t3]=when
 const left=x-s*1.75,right=x+s*1.75
 mark('eT',left,y,s,t,t0,t0+.78)
 mark('eu',right,y,s,t,t1,t1+.78)
 const arc=(sign,col,p)=>{
   const L=x-sign*s*1.68,H=x+sign*s*1.68
   fly([[L,y+sign*s*.61],[L,y+sign*s*1.8],[H,y+sign*s*1.8],[H,y+sign*s*.61]],p,col,s*.064,s*.272)
 }
 arc(1,O,E(t,t2,t2+1.49))
 arc(-1,V,E(t,t3,t3+1.95))
}
function normalizer(t){
 const x=1581,y=158,s=58
 const q=row(t,x-124,y,s,[['qQ',3648.31,3649.35],['eEq',3649.34,3650.31]],.28,1)
 const term=layout(x,y+s*.96,s,[['eZv',3652.3,3653.4]])[0]
 mark('qS',x,y-61,s,t,3650.68,3651.95)
 const half=s*(.92+.8*E(t,3658.2,3660.2))
 along(x-half,y,x+half,y,E(t,3651.68,3652.55),W,3.16)
 extend(t,term,'eZX',3658.64,3661.73)
 slant(x,y+102,176,t,3662.2,3665.33,Y,1-E(t,3671.73,3673.23))
}
function walk(t){
 // The first three proposals in the actual projection are all accepted.
 // Until he says "look at P star" we see only the green Gaussian and the point.
 const m=box(945,813,1115,202,3)
 const pts=five.slice(0,3).map(a=>a[3])
 const X=m.X
 const times=[3690.9,3692.74,3694.98]
 let current=0
 for(let i=0;i<3;i++)current=mix(current,pts[i],E(t,times[i]+.86,times[i]+1.51))
 axis(m,E(t,3683.89,3686.43))
 trace(m,x=>Q(x-current,1.5),G,ramp(t,3684.95,3687.36),6.46)
 mark('eR',m.X(3.33),m.Y(1.65),52,t,3685.84,3687.27)
 const u=E(t,3687.28,3688.86)
 along(X(current),m.y,X(current),m.Y(2),u,V,3.28)
 disk(X(current),m.y,9.8,V,u)
 for(let i=0;i<3;i++){
   const a=times[i],x=pts[i]
   const p=win(t,a,a+1.43,.52)
   along(X(x),m.y,X(x),m.Y(Q(x-current,1.5)),p,O,3.86)
   disk(X(x),m.y,10,O,p)
 }
 trace(m,P,R,ramp(t,3701.24,3704.11),6.18)
 mark('ePt',m.X(-3.41),m.Y(2.06),53,t,3703.39,3704.66)
 disk(X(current),m.Y(P(current)),10,R,E(t,3704,3705.69))
}
function stepThree(t){
 const x=213
 mark('eThree',118,659,56,t,3677.85,3678.81)
 const upper=clause(t,x,663,53,[['if',3679.13,3680.37],['@ea',3715.84,3716.53],['@eg1',3716.51,3717.26],['@eGt',3717.27,3718.34],
    ['accept',3718.53,3721.84,C,.78],['@eu',3721.91,3722.79]],1,0)
 const lower=clause(t,x,785,51,[['otherwise',3723.62,3727.87],['accept',3727.94,3729.64,C],['@eu',3729.64,3730.48],
    ['with probability',3730.45,3736.25],['@ea',3736.29,3737.48]],1,0)
 slant(upper[4].x,715,151,t,3741.09,3742.14,C,1-E(t,3744.88,3746.23))
 slant(lower.at(-1).x,836,56,t,3738.45,3740.22,Y,1-E(t,3741.84,3743.6))
 slant(upper[1].x+45,715,168,t,3759.25,3760.63,Y,1-E(t,3763.43,3764.81))
 slant(lower.at(-1).x,836,56,t,3760.64,3762.39,Y,1-E(t,3763.43,3764.81))
}
function states(t){
 const xx=1290
 const group=(y,k,name,on,off,parts,col)=>{
   letters(name,xx,y,50,col,t,on,off,1,{align:'right'})
   return row(t,xx+35,y-2,60,[['eNext',parts[0],parts[1]],['eEq',parts[1],parts[2]],[k,parts[2],parts[3]]],.24,0)
 }
 group(663,'eu','accept',3742.56,3745.21,[3747.85,3750.83,3751.47,3752.84],C)
 const no=group(785,'eT','reject',3756.21,3759.47,[3765.15,3767.01,3767.89,3769.74],Y)
 slant(no[2].x,843,no[2].w+30,t,3770.23,3771.62,V,1-E(t,3776.73,3778.04))
}
function chalk(t){
 // First line follows the lecturer from the old board to the clean board.
 const g=E(t,3533.94,3537.67),zoom=g*(1-E(t,3553.62,3558.48))
 c.translate(284*zoom,131*zoom);c.scale(1+.244*zoom,1+.244*zoom)
 clause(t,mix(1398,374,g),mix(239,98,g),58,[['At time',3527.47,3529.37],['@et',3529.42,3530.23],['@eComma',3530.23,3530.62,W,.014],['at',3530.74,3531.72],['@eT',3531.81,3533.94]])
 mark('eOne',118,219,56,t,3538.88,3539.86)
 letters('generate',213,219,55,W,t,3539.88,3542.78,1,{align:'left'})
 const q=generate(t,484,215,72)
 slant(q[6].x,277,q[6].w+18,t,3653.85,3655.65,V,1-E(t,3658.89,3660.44))
 slant(q[2].x+114,277,284,t,3684.35,3686.78,G,1-E(t,3694.58,3696.11))
 const fade=win(t,3680.76,3705.04,2.18)
 scope(1-fade,()=>{
   mark('eTwo',118,414,56,t,3554.9,3555.84)
   letters('compute',213,415,55,W,t,3555.97,3558.31,1,{align:'left'})
   letters('acceptance ratio',213,497,47,Y,t,3563.05,3568.37,1,{align:'left'})
   ratio(t,1109,429,75,{attention:true})
 })
 if(t>=3603.78&&t<3629.78)scope(1-E(t,3626.81,3629.68),()=>thatWay(t,1658,426,67,[3606.67,3604.19,3607.32,3611.78]))
 scope(1-E(t,3672.76,3675.73),()=>normalizer(t))
 if(t>3677.58)stepThree(t)
 if(t>3683.85&&t<3715.12)scope(1-E(t,3712.23,3715.11),()=>walk(t))
}
// x positions below are the turns and stops of the chalk trace on p.49.
// A stop still uses one step on the vertical time axis.
const raw=[310,339,286,347,425,484,428,342,672,611,611,611,779,779,741,687,723,723,723,723,732,728]
const beats=[3788.19,3788.63,3789.12,3789.7,3790.93,3791.69,3792.5,3793.59,3794.48,3795.32,
             3796.4,3797.25,3798.21,3799.58,3800.46,3801.38,3802.37,3803.15,3804.01,3804.84,3805.56,3806.02]
const chalkStates=raw.map((x,i)=>[beats[i],x])
function trajectory(t,x,y,w,h,opt={}){
 const {start=3782.62,times=chalkStates,top=times.length-1,lo=173,hi=806,labels=true,
        axis=1,markLast=0}=opt
 const X=r=>x+w*(r-lo)/(hi-lo),Y=i=>y-h*i/top
 const dy=h/top
 along(x-28,y,x+w+17,y,E(t,start,start+1.85),W,3.55,axis,16)
 along(x,y+29,x,y-h-39,E(t,start+1.47,start+4.09),W,3.5,axis,17)
 mark('et',x-61,y-h+7,54,t,start+3.21,start+4.91,axis)
 mark('eT',x+w-22,y+74,59,t,labels?3812.27:start+2.55,labels?3814.54:start+4.42,axis)
 if(labels)for(let i=0;i<times.length;i++){
   const when=3814.58+.36*Math.min(i,5)+.12*Math.max(0,i-5)
   const p=E(t,when,when+.37)
   along(x,Y(i),x-9,Y(i),p,W,2.73)
   if(i<5)at(i===3?'eN3':'v'+i,x-32,Y(i),Math.min(33,dy*.88),t,when,when+.43)
 }
 let prev
 for(let i=0;i<times.length;i++){
   const [a,v]=times[i],x1=X(v),y1=Y(i)
   const u=E(t,a,Math.min(a+.48,(times[i+1]?.[0]||a+1)-.016))
   const stay=i>0&&times[i-1][1]===v
   if(i&&u>0){
     const [x0,y0]=prev
     along(x0,y0,x1,y1,u,stay?YELLOW:V,4.38,1)
   }
   const p=E(u,.44,1)
   if(p>.001)disk(x1,y1,(i===times.length-1?6.56+3.8*markLast:6.15)*p,stay?YELLOW:V,p)
   prev=[x1,y1]
 }
}
const YELLOW=Y
function limit(t,x,y,opt={}){
 const {a=3825.4}=opt
 letters('asymptotically',x,y-115,56,W,t,a,a+2.26)
 const q=row(t,x,y,82,[['eAt',a+2.21,a+3.96],['dSim',a+4.81,a+5.59],['eP',a+5.95,a+6.73]],.33)
}
function draw(t){
 if(t<3783.99){
   const h=E(t,3779.71,3781.59)
   scope(1-h,()=>chalk(t))
 }
 if(t>3742.56&&t<3787.08){
   scope(1-E(t,3784.31,3787.08),()=>{
      const shift=E(t,3781.09,3784.05);c.translate(95*shift,-386*shift);states(t)
   })
 }
 if(t>3782.31&&t<3847.65){
   const s=E(t,3818.26,3824.94)
   scope(1-E(t,3841.23,3843.79),()=>trajectory(t,337-137*s,761,1234-460*s,648))
   scope(1-E(t,3844.96,3847.65),()=>limit(t,1439,482))
 }
}
module.exports={init,draw,ratio,generate,qSlots,trajectory,limit,chalkStates}
