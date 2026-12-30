const S=require('./ink.cjs'),P=require('./d-plot.cjs'),B=require('./d-basin.cjs'),J=require('./d-joint.cjs'),K=require('./c-strip.cjs')
const {W,C,R,O,Y,G,c,mark,slip,along,slant,line,letters,disk,stroke,E,win,clamp,mix,scope}=S
const {M,mag,burn,blue,square,path,axes,contour,frame,star,pointer,interpol}=P
const {runs,measure}=M
function drawPath(f,p,v,col=mag,size=18,weight=3.42,edgeOnly=false){
 if(v<=0)return
 const u=clamp(v)
 path(f,p,u,'#FF9958',3.17)
 const n=(p.length-1)*u
 for(let i=0;i<=Math.ceil(n);i++){
   if(edgeOnly&&(i===p.length-1||!i))continue
   square(f(p[i]),col,size,i?clamp(4*(n-i+.31)):1,weight)
 }
}
function steps(t,i,start){
 if(!i)return 1
 const dur=[0,3.06,2.55,1.14,1.08,1.54,1.5,2.05,.94,.64,1.68,1.12,.97,1.09,.66,.61,.76,.64,.71,.65,.72][i]
 return clamp((t-start)/dur)
}
function plot(t,f){
 axes(f)
 contour(f,1,burn,4.81)
 pointer(f,runs[0].p[0])
 for(let i=0;i<runs.length;i++){
    const {p,start}=runs[i]
    if(t<start)break
    const u=steps(t,i,start)
    drawPath(f,p,u,mag,i<2?20:16.46,i<2?3.77:2.84)
    if(u>0&&u<1)disk(...f(interpol(p,u*(p.length-1))),8.32,Y)
 }
 const hue=win(t,3268.24,3280.96,1.67)
 if(hue>.001)scope(hue,()=>contour(f,E(t,3268.27,3271.63),'#FF9549',6.46))
 const length=win(t,3201.33,3212.96,1.8)
 if(length>.001){
    const pts=runs[1].p
    const v=clamp((t-3202.18)/7.46)
    scope(length,()=>{
       path(f,pts,v,Y,4.58)
       disk(...f(interpol(pts,v*(pts.length-1))),8.94,W)
    })
 }
 for(let i=0;i<runs.length;i++){
    const {p,start,star:accept}=runs[i]
    if(t<start)break
    if(!accept)continue
    const u=steps(t,i,start)
    star(f(p.at(-1)),clamp((u-.91)/.09),i<3?18:15.33)
 }
}
function refresh(t){
 const show=win(t,3216.11,3250.91,1.89)
 if(!show)return
 const x=1412,base=735
 scope(show,()=>{
    const p=runs[1].p,begin=B.energy(p[0]),end=B.energy(p.at(-1))
    const change=E(t,3219.13,3224.09),redraw=E(t,3232.62,3236.46)
    const potential=618*mix(1,end/begin,change)
    const left=x-309,top=258,split=left+potential
    const kin=(618-potential)*(1-redraw)
    const shift=E(t,3235.04,3237.52)
    letters('total energy',x,133,64,W,t,3223.89,3226.58,1-shift)
    scope(E(t,3218.56,3220.41)*(1-shift),()=>{
       c.fillStyle=J.xr;c.fillRect(left,top-15,potential,30)
       c.fillStyle=C;c.fillRect(split,top-15,kin,30)
       for(let d of [left,x+309])line(d,top-25,d,top+25,W,3.3)
    })
    mark('dPot',x-207,352,71,t,3219.18,3221.07,1-shift)
    mark('dK2',x+125,352,76,t,3226.58,3228.42,1-E(t,3235.69,3237.68))
    // An unscaled sketch of the same gaussian momentum density as on
    // the board. Don't mark a new numerical value for the refreshed p.
    const p0=E(t,3236.52,3239.87)
    along(1085,base,1719,base,p0,W,3.53,1,15)
    mark('dMom',1769,base,64,t,3238.46,3239.81)
    const g=E(t,3237.72,3242.83)
    if(g>.001){
       c.beginPath()
       for(let j=0;j<=132;j++){
         const v=603*(j*g/132-.5)
         c.lineTo(x+v,base-181*Math.exp(-.5*(v/80)**2))
       }
       stroke(C,5.43)
    }
    letters('randomise the momentum',x,483-252*E(t,3237.54,3239.93),53,C,t,3229.29,3232.39)
    for(let d of [-1,1])along(x+d*5,base+47,x+80*d,base+47,E(t,3245.91,3248.04),Y,4,1,17)
 })
}
function many(t){
 const p=E(t,3195.28,3197.61)
 const broad=E(t,3300.78,3302.59),last=E(t,3314.31,3316.82)
 const w=2+.5*(broad+last),h=2+.5*(p+last)
 const move=win(t,3213.95,3252.65,3.19)
 const f=frame(960-430*move,430,730,w,h,1)
 const clear=E(t,3334.83,3337.69)
 scope(1-clear,()=>plot(t,f))
 refresh(t)
}
const wrong=M.wrongBlue.map(q=>measure(q))
function wrongOne(t,f){
 const a=win(t,3340.47,3345.43,.57)
 scope(a,()=>{
   pointer(f,wrong[0])
   drawPath(f,wrong,E(t,3340.53,3341.65),blue)
 })
}
function cost(t){
 const p=win(t,3355.42,3403.82,2.62)
 if(p>.001)scope(p,()=>{
   const x=1193,u=1594,y=205
   const a=E(t,3356.34,3357.54)
   square([x,y],blue,46,a,5.8)
   mark('dPot',x,470,95,t,3357.31,3358.78)
   const b=E(t,3368.29,3370.76)
   square([u,y],mag,46,b,5.8)
   if(b>.001)scope(b,()=>J.laws(t,u,449,.79,false))
   for(let [v,w,low,s,h,col] of [[x,173,567,3360.13,3368.17,blue],[u,98,439,3376.92,3380.34,C],[u+118,125,666,3380.52,3385.58,G],[x,174,562,3385.34,3388.45,blue]]){
      const m=win(t,s,h,.69)
      slant(v,low,w,t,s,s+.79,col,m)
   }
   letters('computer time',1393,769,64,W,t,3359.87,3361.57)
   const eq=E(t,3387.21,3390.49)
   if(eq>.001){
      along(x,254,x,282,eq,blue,4.2)
      along(u,254,u,282,eq,mag,4.2)
      along(x,282,u,282,eq,Y,3.53)
   }
 })
 const q=win(t,3405.03,3417.61,1.4)
 if(q>.001)scope(q,()=>{
    K.bound(t,1403,435,1.26,[3407.74,3408.27,3408.49,3408.81,3409.23,3409.54,3410.12,3410.63,3411.61])
 })
}
const off=M.wrongHMC.map(p=>measure(p,2,2))
const cyan=M.cyan.map(seq=>seq.map(z=>measure(z)))
function fresh(t,f){
 const c0=E(t,3425.77,3426.77)
 const f0=frame(f.x,f.y,f.s,2+.2*c0,2+.2*c0,1+.1*c0)
 scope(E(t,3421.53,3422.29),()=>{axes(f0);contour(f0)})
 const a=win(t,3421.82,3425.77,.66)
 if(a>.001)scope(a,()=>{
   const g=frame(f.x,f.y,f.s,2,2,1)
   pointer(g,off[0])
   drawPath(g,off,E(t,3421.83,3423.61))
   star(g(off.at(-1)),E(t,3423.44,3423.91))
 })
 const b=E(t,3426.63,3427.29)
 if(b>.001)scope(b,()=>{
   pointer(f,cyan[0][0],1,1,f([0,-.5])[1])
   // In this comparison the MATLAB marker really was cyan. The last
   // two accepted locations are outside the frame: only paint the ink
   // within the plotting window. No extra star is put at the boundary.
   c.save();c.beginPath();c.rect(f.X-7,f.Y-f.s-7,f.s+14,f.s+14);c.clip()
   const init=clamp((t-3426.81)/7.91)
   drawPath(f,cyan[0],init,blue,18)
   drawPath(f,cyan[1],clamp((t-3436.58)/2.32),blue,18,3.52,true)
   drawPath(f,cyan[2],clamp((t-3439.76)/2.45),blue,18,3.52,true)
   star(f(cyan[0].at(-1)),E(t,3434.41,3435.32))
   c.restore()
 })
}
function match(t){
 const apart=E(t,3353.66,3357.89)
 const lift=E(t,3414.94,3418.11)
 const size=730-69*lift,y=430-54*lift
 const f=frame(960-442*apart,y,size)
 const h=E(t,3337.69,3340.33)
 if(t<3345.37){
    const g=frame(f.x,f.y,size,3-.8*h,3-.8*h,1+.1*h)
    scope(E(t,3334.83,3337.69),()=>{axes(g);contour(g)})
    wrongOne(t,f)
 }else{
    const rewind=win(t,3425.41,3427.15,.81)
    const times=3346.09+2.46*E(t,3427.08,3434.55)+.71*E(t,3436.58,3438.86)+.63*E(t,3439.77,3442.11)
    // The class compares a single batch, not the entire walk. Return to
    // the beginning of that same run as the two copies of the axes settle.
    const until=t<3426.29?Math.min(3415.08,t):times
    axes(f);contour(f)
    scope(1-rewind,()=>P.blueTrace(until,f,false))
 }
 if(t<3418)cost(t)
 if(t>3415.73){
   const newf=frame(1430,y,size)
   letters('Metropolis',518,829,57,blue,t,3417.96,3419.44)
   letters('Hamiltonian Monte Carlo',1430,829,55,C,t,3419.09,3421.73)
   fresh(t,newf)
 }
}
function scene(t){
 if(t<3337.69)many(t)
 if(t>=3334.83)match(t)
}
module.exports={scene,match}
