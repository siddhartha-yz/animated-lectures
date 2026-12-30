// 4808–4929. Keep the red profile through the contrast with a discarded
// Hamiltonian trajectory. Width changes reuse measured slices and x positions.
const S=require('./ink.cjs'),P=require('./f-program.cjs'),M=require('./f-measured.cjs'),D=require('./d-plot.cjs')
const {W,K,C,G,Y,V,O,R,c,letters,E,scope,along,mark,mix,slip,slant,ink,line,win,disk,hand,curve,tip,ring,clamp,stroke}=S
const {red,x0,w,slow,points,origin,base,sy,sx,first,again,freeze,left,right}=M
const {X,H,m,plot,shade,blue,cross,candidate,bracket,markCurrent,cond,xKey,fast}=P
const data={fTen:['10',G]}
function lineUp(t){
 const open=E(t,4809.33,4812.62)
 const end=E(t,4820.63,4823.36)
 scope(1-open,()=>fast(t,1))
 const centre=1569
 scope(1-end,()=>{
   letters('Radford Neal',centre,451,56,W,t,4813.18,4814.27)
   letters('John Skilling',centre,545,56,W,t,4814.27,4815.46)
   letters('free software',centre,663,53,C,t,4815.49,4817.19)
 })
 const p=E(t,4821.07,4823.85)
 const x=X(x0),y=H(red(x0,1))
 markCurrent(x0,1,p)
 disk(x,y,9.31*p,R,1-E(t,4825.28,4827.56))
}
function example(t){
 // Rerun the first move on the jagged profile, changing nothing about
 // the slice or the two actual proposal locations.
 const [a,b,s,l,nL,nR,y,props]=slow[1][0]
 const [,bad]=props[0],[,good]=props[1]
 const shrink=E(t,4833.89,4834.43)
 const place=E(t,4835.28,4836.48)

 const strut=1-E(t,4836.25,4837.68)
 if(t>=4823.36)markCurrent(x0,1,1,1-E(t,4851.25,4854.26))
 if(t<4837.7)scope(strut,()=>{
   const p=E(t,4827.01,4828.46)
   const L=l-w*p,H=l+w*(1+p)
   if(t<4833.86){
      bracket(l,l+w,y,E(t,4826.07,4827.08))
      bracket(l,L,y,p)
      bracket(l+w,H,y,p)
   }else bracket(L,mix(H,bad,shrink),y)
   cond(x0,y,E(t,4824.67,4825.99))
   const q=win(t,4832.53,4834.43,.38)
   if(q>0)candidate(X(bad),P.H(y),13.8,q)
 })
 const dep=E(t,4834.52,4835.32)
 candidate(X(good),H(y),13.2,dep*(1-E(t,4836.29,4837.05)))
 markCurrent(good,1,place)
 const x=X(x0),z=X(good)
 const start=win(t,4836.09,4856.01,.74)
 const v=win(t,4850.53,4858.98,1.22)
 if(start>0){
    disk(x,m.y,7.83,V,start)
    disk(z,m.y,7.83,C,start)
 }

 if(v>0){
    along(x,m.y+66,z,m.y+66,v,C,4.2,1,9)
    for(let q of [x,z])along(q,m.y+41,q,m.y+89,v,C,4.1)
    // The short horizontal measure sits between the ticks at −2 and 0.
 }
}
function discarded(t){
 const pts=D.M.runs.filter(p=>!p.star).at(-1).p
 const loc=([u,v])=>[1615+(u-1.667)*2867,392-(v-1.65)*2867]
 const go=E(t,4841.54,4846.21)
 const clear=E(t,4847.49,4848.76)
 const n=(pts.length-1)*go
 D.path(loc,pts,go,O,5.22,1-clear)
 for(let i=0;i<=Math.ceil(n);i++){
    const u=i?clamp(4*(n-i+.31)):E(t,4839.41,4841.37)
    D.square(loc(pts[i]),D.mag,22,u,4.62,i?1-clear:1)
 }
 const x=D.interpol(pts,n)
 if(go>0&&go<.998)disk(...loc(x),9.84,Y)
 const v=win(t,4843.97,4846.72,.65)
 if(v>0){
    const [z,h]=loc(x)
    const [u,y]=loc(pts[Math.min(5,Math.floor(n)+1)])
    const d=47/Math.max(.01,Math.hypot(u-z,y-h))
    along(z,h,z+d*(u-z),h+d*(y-h),1,G,5.2,v,18)
 }
 letters('momentum',1622,808,58,G,t,4844.14,4845.56,v)
 letters('Reject!',1622,808,83,R,t,4846.68,4847.39,1-E(t,4849.19,4850.88))
}
function endA(t){

 const v=E(t,4856.53,4858.49)

 scope(1-v,()=>{
   if(t<4823.36)lineUp(t)
   if(t>=4823.36)example(t)
   if(t>=4839.41&&t<4852.68)scope(1-E(t,4850.48,4852.65),()=>discarded(t))
 })
}
const m1={x:911,baseline:658}
function unmarked(t,spike,scale=1,shift=0){
 const x=m1.x+shift,y=m1.baseline
 const h=441
 const xx=z=>x+scale*2.65*(z-origin),hh=z=>y+(z-base)*h/(3*sy)
 return {xx,hh,y,x}
}
function baseline(t,f,k,a,b){
 const {xx,hh,y}=f
 along(xx(a)-24,y,xx(b)+24,y,1,W,3.4,1,17)
 c.beginPath();c.moveTo(xx(left),hh(base))
 for(let z=left;z<right;z+=.77)c.lineTo(xx(z),hh(mix(red(z),red(z,1),k)))
 stroke(R,6.67)
}
function ruler(t,f,l,r,y,q=1){
 const a=f.xx(l),b=f.xx(r),h=f.hh(y)
 if(q<.001)return
 along(a,h,b,h,q,G,6.44)
 for(let z of [a,mix(a,b,q)])along(z,h-17,z,h+17,1,G,5.03,clamp(6*q))
}
function measure(t,f,l,r,y,p,ink=G){
 const a=f.xx(l),b=f.xx(r),h=f.hh(y)+148
 const u=(a+b)*.5
 if(p<.001)return
 for(let [z,s] of [[a,1],[b,-1]]){
   along(u-s*33,h,z,h,p,ink,4.67,1,17)
   along(z,h-21,z,h+21,p,ink,4.29)
 }
 disk(u,h,27*p,K)
 mark('fW',u,h,62,t,-2,0,p)
}
function wide(t){
 const p=E(t,4868.31,4872.17)
 const shrink=E(t,4874.49,4876.21)
 const back=E(t,4876.67,4879.38)
 const v=p-back
 const x=387.8,old=slow[0][4],y=old[6]
 const r=old[3]+w*3
 const l=mix(mix(old[3],r-10*w,p),183,shrink)+29.7*E(t,4877.25,4878.97)
 const z=mix(old[3]+w,r,p)
 const a=mix(left,r-10*w-38,v)
 const f=unmarked(t,0,1-.315*v,412*v)
 baseline(t,f,0,a,right)
 const {xx,hh}=f
 const start=E(t,4861.32,4864.07)
 const q=E(t,4864.28,4865.82)
 along(xx(x),f.y,xx(x),hh(red(x)),start,V,5.3)
 ruler(t,f,l,z,y,q)
 disk(xx(x),hh(y),10.23*start,Y)
 const small=1-E(t,4868.23,4869.71)
 if(small>0)measure(t,f,l,z,y,q*small)
 const s=win(t,4870.21,4875.09,.72)
 if(s>0)scope(s,()=>{
    const u=(xx(l)+xx(z))/2
    for(let [d,v] of [[-1,xx(l)],[1,xx(z)]]){
       along(u+d*101,758,v,758,E(t,4870.02,4871.66),G,4.67,1,17)
    }
    S.row(t,u,758,71,[['fTen',4870.15,4871.33],['fW',4871.22,4872.22]],.1)
 })
 const spots=[183,212.7]
 for(let i=0;i<2;i++){
    const h=win(t,4873.19+2.39*i,4876.74+2.39*i,.78)
    if(h>0)candidate(xx(spots[i]),hh(y),16,h)
 }
}
function correct(t){
 const old=slow[0][0],y=old[6]
 const q=E(t,4880.19,4881.98)
 const f=unmarked(t,0)

 const x=mix(387.8,x0,q),slice=mix(418.1,y,q)
 const {xx,hh}=f
 baseline(t,f,0,left,right)
 const j=E(t,4883.42,4885.50)
 const k=E(t,4886.61,4888.47)
 const z=E(t,4889.31,4891.44)
 const l=mix(212.7,old[3],q),r=mix(329.4+w*3,old[3]+w,q)
 const hide=1-E(t,4907.26,4911.26)
 scope(hide,()=>{
   ruler(t,f,l-w*j,r+w*(k+z),slice)
   for(let [s,u] of [[l,j],[r,k],[r+w,z]])along(xx(s),hh(slice)-13,xx(s),hh(slice)+13,u,G,4.84)
 })
 along(xx(x),f.y,xx(x),hh(red(x)),1,V,5.67)
 disk(xx(x),hh(slice),11.87,Y,hide)
 const low=win(t,4882.09,4887.48,.83)
 measure(t,f,l,r,slice,low)
 const blade=win(t,4892.36,4904.29,1.31)
 if(blade>0){
    const a=l-w,b=r+2*w,u=xx(a),v=xx(b)
    along(u,754,v,754,E(t,4892.67,4894.77),G,4.62,blade)
    for(let x of [u,v])along(x,735,x,775,1,G,4.28,blade)
 }
 const good=488.4,time=E(t,4906.46,4908.61)
 const a=xx(x),b=xx(good)
 if(time>0){
    const fit=E(t,4908.96,4912.91)
    along(a,hh(y),b,hh(y),time,C,5.31,1,18)
    candidate(b,hh(y),16,time)
    along(b,hh(y),b,hh(red(good)),fit,C,5.17)
    along(b,hh(y),b,f.y,fit,C,5.17)
    mark('fX',a,752,66,t,4908.37,4910.39)
    mark('fPlus',b,752,66,t,4910.81,4913.18)
    const row=win(t,4915.09,4924.50,1.97)
    letters('step size',(a+b)/2,806,52,G,t,4915.59,4917.98,row)
 }
}
function ending(t){
 if(t<4880.19)wide(t)
 else correct(t)
 mark('fP',1630,188,67,t,4542,4543)
}
function scene(t){
 const s=E(t,4858.49,4860.34)
 if(t<4860.34){
    // The same horizontal axis is retained while the peaks fold
    // back to the familiar distribution of the first program.
    P.drawAxes(t,1-E(t,4858.43,4859.25))
    const f=unmarked(t,0)
    const x=mix(m.x,f.x,s),y=mix(m.y,f.y,s)
    const w=mix(m.width,(right-left)*2.65,s),h=mix(m.height,441,s)
    S.slip(x,y,1,()=>{
       c.scale(w/m.width,h/m.height)
       c.translate(-m.x,-m.y)
       if(s>0)along(X(left)-24*s,m.y,X(right)+24,m.y,1,W,3.4,s,17)
       plot(1-s)
    },0,0)
    mark('fP',mix(xKey,1630,s)-537*win(t,4835.94,4855.83,1.83),mix(201,188,s)-45*win(t,4835.94,4855.83,1.83),67)
    endA(t)
 }else ending(t)
}
module.exports={data,scene,ending}
