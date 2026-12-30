// Two classroom runs and the earlier setup (pp.81,84,85). Keep the
// red curve, current abscissa, slice and history in separate layers so
// a rejected blue proposal actually becomes the end of the next interval.
const S=require('./ink.cjs'),D=require('./density.cjs'),A=require('./a-demo.cjs'),M=require('./f-measured.cjs'),P=require('./d-plot.cjs')
const {W,K,C,G,Y,V,O,R,c,letters,E,scope,along,mark,mix,slip,slant,ink,line,win,disk,hand,curve,tip,ring,clamp,stroke}=S
const {red,x0,w,slow,points,origin,base,sy,sx,first,again,freeze,left,right}=M
const data={...A.data,fEnergy:['E(x)',Y]}
const blue='#4FC6FF'
const m=D.box(798,730,1294,586)
const X=z=>m.X((z-origin)/sx),H=z=>m.Y((base-z)/sy)
const xKey=1653
function cross(x,y,p=1,r=11,col=G){
 if(p<=.001)return
 along(x-r,y-r,x+r,y+r,clamp(2*p),col,4.45)
 along(x-r,y+r,x+r,y-r,clamp(2*p-1),col,4.45)
}
function shade(k,p){
 if(p<.001)return
 scope(p,()=>{
    c.beginPath()
    const g=c.createLinearGradient(0,m.y-m.height,0,m.y)
    g.addColorStop(0,'#592448');g.addColorStop(1,'#173D50')
    c.fillStyle=g;c.moveTo(X(left),m.y)
    for(let z=left;z<right;z+=.64)c.lineTo(X(z),H(red(z,k)))
    c.lineTo(X(right),m.y);c.closePath();c.fill()
 })
}
function plot(k,u=1,alpha=1,q=0){
 if(u<=.001)return
 c.beginPath()
 c.moveTo(X(left),m.y)
 const mx=mix(left,right,u)
 if(k===1){
   for(let [a,b] of M.spiky){
     if(a>=mx)break
     c.lineTo(X(a),H(b))
   }
 }else{
  for(let z=left;z<mx;z+=.66)c.lineTo(X(z),H(mix(red(z,0),red(z,1),k)))
 }
 c.lineTo(X(mx),H(mix(red(mx,0),red(mx,1),k)))
 stroke(R,6.42+q,alpha)
}
function before(t){
 const p=E(t,4182.05,4188.01)
 const f=D.box(mix(671,m.x,p),mix(694,m.y,p),mix(1085,m.width,p),mix(542,m.height,p))
 const q=E(t,4186.34,4191.75)
 D.axis(f)
 D.trace(f,D.P,R,1,6.7)
 along(f.X(-.9),f.y,f.X(-.9),f.Y(D.P(-.9)),1,V,5.6)
 mark('fP',mix(852,xKey,p),mix(211,215,p),63)
 const s=E(t,4183.18,4192.92),xs=f.X(-.9)
 const phase=E(s,0,.66)
 mark('fX',mix(xs,xKey,phase),mix(f.y+65,324,E(s,.66,1)),60)
 if(q>0)scope(q,()=>A.axes(t,f,clamp((t-4187.06)/4.95),1,true,91))
 const art=win(t,4207.34,4224.91,1.81)
 if(art>0)scope(art,()=>{
   const a=-Math.PI*.5*E(t,4212.03,4214.96)+Math.PI*.84*E(t,4215.31,4219.21)-Math.PI*.26*E(t,4220.94,4223.83)
   const p=P.frame(xKey,602,286,2,2,1)
   const g=([x,y])=>p([x*.97,(y+x)*.29+(y-x)*3.92])
   P.contour(g,E(t,4208.29,4210.51),C,4.35)
   const dx=Math.cos(a)*172,dy=Math.sin(a)*172
   along(xKey-dx,602+dy,xKey+dx,602-dy,E(t,4210.14,4211.93),Y,4.39,1,17)
   disk(xKey,602,8.46,W,E(t,4209.12,4210.54))
 })
}
function front(t){
 const form=E(t,4683.53,4687.54)
 const blend=win(t,4654.14,4669.74,2.01)
 shade(0,blend)
 A.axes(t,m,clamp((t-4526.31)/2.29),1,true,94)
 plot(form,E(t,4527.04,4530.42))
 mark('fP',xKey,201,67,t,4528.34,4530.65)
}
function candidate(x,y,r,p,col=blue){
 if(p<.001)return
 disk(x,y,r*p,K)
 ring(x,y,r,col,5.36,1,p)
}
function bracket(x,z,y,u=1,tail=false){
 const a=X(x),b=X(z),v=H(y)
 along(a,v,b,v,u,G,5.21)
 cross(a,v,clamp(u*2.6))
 if(!tail)cross(b,v,clamp(u*3.1-2.1))
}
function markCurrent(x,k,p=1,a=1,y=base){
 along(X(x),H(y),X(x),H(red(x,k)),p,V,5.81,a)
}
function count(t,n,when,p=1){
 const a=String(n)
 // The program counts from 1 at the start of a move. It freezes on
 // the last number when the points are lifted into the two-dimensional plot.
 const label=n===1?'sample':'samples'
 letters(a,xKey,647,88,C,t,when,when+.27,p)
 letters(label,xKey,742,49,W,t,when,when+.34,p)
}
function history(t,k,r,move){
 for(let j=0;j<r;j++){
   const row=slow[k][j],x=row[7].at(-1)[1],y=row[6]
   const b=E(t,row[8],row[8]+.25)
   const a=E(t,row[8],row[8]+.47)
   const lift=E(move,.1*j,.58+.1*j)
   const v=j===4?H(y):mix(mix(H(y),m.y+41,a),H(y),lift)
   A.star(X(x),v,12.18*b,C,3.4)
 }
}
function cond(x,y,p,a=1){
 const b=H(y),z=X(x)
 if(p<=0)return
 disk(z,b,14.47*p,K,a)
 scope(a,()=>A.star(z,b,15.94*p,Y,4.21))
}
function strut(t,k,j,row){
 const [yellow,bar,step,l,nL,nR,y,props,end]=row
 const x=j?slow[k][j-1][7].at(-1)[1]:x0
 const fin=E(t,end-.05,end+.23)
 const line=H(y)
 const age=t-bar
 const expand=E(t,step,step+Math.min(.72,.8*(props[0][0]-step)))
 let a=l,b=l+w,draw=true
 if(age>=0){
   for(let [when,z,cut] of props){
      if(cut&&t>=cut){
        const q=E(t,cut,cut+.37)
        if(draw){a-=w*nL;b+=w*nR}
        if(z<x)a=mix(a,z,q);else b=mix(b,z,q)
        draw=false
      }
   }
   if(draw){
      bracket(a,b,y,E(t,bar,Math.min(bar+.66,step)))
      for(let h=1;h<=nL;h++)bracket(l-(h-1)*w,l-h*w,y,clamp(expand*nL-h+1))
      for(let h=1;h<=nR;h++)bracket(l+h*w,l+(h+1)*w,y,clamp(expand*nR-h+1))
   }else bracket(a,b,y)
 }
 cond(x,y,E(t,yellow,yellow+.31))
 for(let i=0;i<props.length;i++){
   const [when,z,cut]=props[i]
   const p=E(t,when,when+Math.min(.29,(end-when)*.53))
   const nx=props[i+1]?.[0]??end
   if(p<=0)continue
   const q=cut?1-E(t,Math.min(nx-.34,cut+.34),nx):1-fin
   const accepted=!cut
   scope(q,()=>candidate(X(z),line,13.72,p))
   const duration=nx-when
   if(duration>1.67){
     const g=win(t,when+.34,nx-.23,Math.min(.67,duration*.29))
     const from=H(red(z,k))
     if(g>0&&Math.abs(line-from)>39){
       const xx=X(z)
       const col=accepted?C:O
       along(xx,line+19*Math.sign(from-line),xx,from,E(t,when+.35,when+1.24),col,3.9,g)
       disk(xx,from,7.68,col,g)
     }
   }
 }
}
function run(t,k){
 const rows=slow[k],start=first[k],show=E(t,start-.27,start+.91)
 const last=rows.at(-1).at(-1)
 let j=0
 while(j<5&&rows[j][8]<=t)j++
 const active=j<5,lastRow=rows[Math.min(4,j)],n=Math.min(5,j+1)
 const finish=E(t,last,last+.72)
 const x=j?rows[j-1][7].at(-1)[1]:x0
 const birth=j?rows[j-1][8]:start
 const reveal=j?E(t,birth,birth+.34):show
 const exit=1-E(t,again[k]-.71,again[k])
 if(exit<=0)return
 scope(exit,()=>{
   history(t,k,j,finish)
   scope(1-finish,()=>{
      if(active)markCurrent(x,k,reveal)
      if(j&&t<birth+.28){
        const old=rows[j-1]
        scope(1-E(t,birth,birth+.28),()=>{
           markCurrent(j>1?rows[j-2][7].at(-1)[1]:x0,k)
           strut(t,k,j-1,old)
        })
      }
      if(active)strut(t,k,j,lastRow)
      mark('fX',xKey,319,60,t,start+.02,start+1.22)
      const q=rows[0][1]
      letters('interval',xKey,443,56,G,t,q-.16,q+.91)
   })
   count(t,n,j===5?birth-.36:j?birth-.25:birth,show*(1-win(t,4759.65,4767.28,1.27)))
 })
}
function fast(t,k){
 const rows=points[k],start=again[k],to=rows.at(-1)[0]
 if(t<start)return
 let j=0
 while(j<rows.length&&t>=rows[j][0])j++
 const rise=E(t,to,to+.84),release=E(t,to-.04,to+.34)
 mark('fX',xKey,319,60,1,-1,0,1-release)
 letters('interval',xKey,443,56,G,1,-1,0,1-release)
 for(let i=0;i<j;i++){
   const [when,x,y]=rows[i]
   const q=i===24?1:E(rise,.34*i/25,.65+.34*i/25)
   A.star(X(x),mix(m.y+41,H(y),q),11.9*E(t,when,when+.12),C,3.09)
 }
 scope(1-release,()=>{
   const row=rows[Math.min(24,j)],z=j?rows[j-1][1]:x0
   markCurrent(z,k,.985)
   const [d,x,y]=row
   if(t>=freeze[k]-.09){
      const a=E(t,freeze[k]-.09,freeze[k]+.08)
      if(k)bracket(384.5,425.5,y,a)
      else for(let u=0;u<5;u++)bracket(183+w*u,183+w*(u+1),y,a)
      cond(z,y,1)
      candidate(X(x),H(y),13.87,a)
   }else cond(z,y,1)
 })
 // Display the fast numerical readout, without re-writing the word
 // "samples" twenty-five times a second.
 const n=Math.min(25,j+1)
 S.label(String(n),xKey,647,88,C)
 S.label(n===1?'sample':'samples',xKey,742,49,W)
}
function notable(t,k){
 if(k===0){
    const v=win(t,4587.55,4592.59,1.16)
    if(v>0){
      const a=X(slow[0][0][7][0][1]),b=X(slow[0][1][7][0][1])
      along(a,657,b,657,E(t,4587.83,4590.82),C,5.24,v,20)
    }
    const hl=win(t,4608.03,4613.26,1.06)
    if(hl>0)along(X(442.77),H(292.7),X(442.77),H(red(442.77)),hl,O,4.32)
    return
 }
 const y=slow[1][0][6]
 const a=win(t,4707.39,4713.80,1.03)
 const b=win(t,4719.88,4725.64,.91)
 if(a>0)along(X(427.65)+126,H(y)-80,X(427.65)+17,H(y)-14,E(t,4708.94,4710.34),W,4.54,a,16)
 if(b>0){
    const l=slow[1][0][3]-w,h=l+3*w
    const r=E(t,4720.01,4722.74)
    for(let x=l;x<h;x+=1)if(red(x,1)<y)along(X(x),H(y),X(x+1),H(y),r,G,10.5,b)
    cond(x0,y,1)
 }
 // MacKay's jump between the two peaks, and the same gap in energy.
 const gate=win(t,4747.49,4766.12,1.45)
 if(gate>0){
    const yy=H(slow[1][1][6]),u=X(361.9),v=X(404.3)
    along(u+21,yy,v-20,yy,E(t,4747.52,4749.04),Y,6.57,gate,15)
 }
 const hill=win(t,4760.88,4766.33,1.12)
 if(hill>0)scope(hill,()=>{
    const a=361,b=405,q=(t-4761.1)/1.97,n=clamp(q)*112
    const fx=x=>xKey+(x-383)*7.59
    const energy=x=>(Math.log((base-red(x,1))/sy)-.2)*69+649
    c.beginPath();c.moveTo(fx(a),energy(a))
    for(let z=1;z<=n;z++){
      const x=mix(a,b,z/112)
      c.lineTo(fx(x),energy(x))
    }
    stroke(Y,4.5)
    const level=(Math.log((base-345.4)/sy)-.2)*69+649
    along(fx(a),level,fx(b),level,E(t,4763.95,4765.12),G,4.88,1,15)
    mark('fEnergy',xKey,827,47,t,4761.12,4762.27)
 })
 const lo=win(t,4769.03,4775.26,1.02)
 if(lo>0)along(X(404)+93,m.y-134,X(404)+15,m.y-22,lo,Y,4.46,1,16)
}
function live(t){
 front(t)
 if(t<4529.83)return
 const k=t<4695.01?0:1
 const f=1-E(t,4672.95,4680.22)
 if(!k&&f<=0)return
 scope(k?1:f,()=>{
   if(k===0||t>=4695.01)run(t,k)
   fast(t,k);notable(t,k)
 })
}
function drawAxes(t,p=1){scope(p,()=>A.axes(t,m,1,1,true,94))}
module.exports={data,before,live,drawAxes,X,H,m,plot,shade,blue,cross,candidate,bracket,markCurrent,cond,xKey,fast}
