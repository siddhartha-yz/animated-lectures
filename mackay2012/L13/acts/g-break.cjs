// 5510–5636, the live applet. Interlaced blends that fail the monotone
// height test are omitted, not replaced with another chain or a seed.
const S=require('./ink.cjs'),M=require('./g-rows.cjs'),P=require('./g-cubes.cjs')
const {W,K,C,G,Y,V,O,R,c,letters,label,E,scope,along,mark,mix,slip,slant,ink,line,win,disk,hand,curve,tip,ring,clamp,stroke,row,rgb}=S
const data={j512:'512',j128:['-128',Y],j256:['-256',Y],jLeft:['0',W],jRight:['1',W],jH:['\\mathrm{H}',Y]}
const blue='#539AFF',red=P.pal[0]
const states=M.runs.map(({n,seen,stop},k)=>{
 const start=seen[0][0],end=seen.at(-1)[0]
 const measured=seen.map(([t,...mat])=>{
    const heights=mat.map(d=>[...d].reduce((s,x)=>s+Number(x),0))
    return {t,mat,heights,s:(t-start)/(end-start)}
 })
 return {n,k,start,end,stop,measured,joined:measured.find(q=>q.mat.length===1)}
})
const r0=229,x0=265,x1=1655,Y0=805,Y1=600,ym=(Y1+Y0)/2
const height=v=>mix(Y0,Y1,v/512)
function plotPath(series,x,t,small=false,notable=false){
 const {measured:m,joined}=series
 let p=null
 for(let j=0;j<2;j++){
    const color=j?red:blue
    const off=small?0.57:1
    const segment=m.filter(v=>v.t<=t&&v.mat.length===2)
    if(joined&&joined.t<=t)segment.push(joined)
    const list=segment.map(q=>[x(q.s),height(q.heights[j]??q.heights[0])])
    if(list.length){
      c.beginPath();c.moveTo(...list[0])
      for(let pt of list.slice(1))c.lineTo(...pt)
      stroke(color,small?3.42:4.6,off)
      if(!small&&(!joined||joined.t>t))disk(...list.at(-1),6.13,color)
    }
 }
 if(joined&&joined.t<=t){
   const list=m.filter(v=>v.t<=t&&v.mat.length===1).map(q=>[x(q.s),height(q.heights[0])])
   const a=notable?G:W
   c.beginPath();c.moveTo(...list[0])
   for(let pt of list.slice(1))c.lineTo(...pt)
   stroke(a,5.22)
   const [u,v]=list[0]
   disk(u,v,7.27,G)
   disk(...list.at(-1),8.3,a)
 }
}
function plot(t,series,open){
 const {n,k,start,end,joined}=series
 const XL=s=>mix(x0,x1,s)
 const p=n===256?E(t,start-.02,start+.75):0
 const c0=win(t,5532.67,5536.48,.72)+win(t,5546.34,5548.35,.6)+win(t,5568.02,5570.38,.74)
 const role=win(t,5576.98,5582.99,1.05)+win(t,5591.67,5601.95,1.11)
 along(x0,Y0,x1+34,Y0,open,W,3.28,1,13.2)
 along(x0,Y0,x0,Y1-13,open,W,3.37)
 along(x0,ym,x1,ym,open,W,1.87,.55)
 along(x1,Y0,x1,Y1,open,W,2.38)
 along(x1,Y1,x0,Y1,open,W,2.38)
 mark('zero',213,Y0,41,t,5511.06,5511.64,open)
 mark('j512',199,Y1,41,t,5511.64,5512.53,open)
 mark(n===256?'j256':'j128',x0,853,48,t,k?start:5511.37,k?start+.37:5512.59)
 const tr=E(t,5576.17,5577.24)*(1-E(t,5600.54,5601.74))
 mark('zero',x1,853,42,t,5511.72,5512.47,1-E(t,5576.17,5576.71)+E(t,5601.74,5602.26))
 mark('hT0',x1,853,48,t,5576.71,5577.81,tr)
 if(c0>0)slant(x0,878,130,t,5532.92,5533.78,Y,c0)
 if(p>.09){
    mark('j128',XL(1-.5*p),853,44,t,start+.21,start+.78,p)
    along(XL(1-.5*p),Y0,XL(1-.5*p),Y0+9,p,W,2.41)
 }
 if(n===256)plotPath(states[k-1],s=>XL(.5*p+(1-.5*p)*s),t,true)
 plotPath(series,XL,t,false,role>0)
 if(role>.01&&joined){
    const x=XL(joined.s),y=height(joined.heights[0])
    const v=win(t,5577.08,5582.36,1.11)+win(t,5591.18,5595.29,.73)
    const a=win(t,5594.55,5601.71,.94)
    ring(x,y,18.2,Y,4.14,v)
    ring(x1,height(series.measured.at(-1).heights[0]),17.4,G,4.14,a)
    const go=E(t,5597.04,5598.83)
    if(a>0)along(x,641,x1-2,641,go,W,3.67,a,14)
 }
}
function atTime(t,series){
 let r=series.measured
 let i=0
 while(i+1<r.length&&r[i+1].t<=t)i++
 if(i===0&&series.start>t)return r[0]
 return r[i]
}
function cubePair(t,series,open){
 const {k,n,start,end,stop,joined}=series
 const a=atTime(t,series)
 const close=joined?E(t,joined.t-.08,joined.t+.70):0
 const q=E(t,5510.27,5512.05)
 const y=442-181*q
 const xs=[558,1362],rad=311-82*q
 const wd=win(t,5580.56,5595.21,1.86)
 const view=E(t,5634.63,5637.85)
 if(joined&&t>=joined.t){
    const X=mix(558,960,close)-474*wd
    P.paint(a.mat[0],X,y,rad)
    const two=1-E(t,joined.t,joined.t+.30)
    if(two>0)scope(two,()=>P.paint(a.mat[0],mix(1362,960,close),y,rad))
    if(t>end-.02){
      let ttl=states[k+1]?.start||5637.49
      const p=1-E(t,ttl-.73,ttl)
      letters('Height '+a.heights[0],X,539,43,G,t,end,end+.82,p)
    }
 }else{
    for(let j=0;j<2;j++){
       const h=a.mat[j],col=j?red:blue
       P.paint(h,xs[j],y,rad)
       const l=i=>i?1362:558
       letters(j?'full':'empty',l(j),817-278*q,58-12*q,j?red:C,t,5505,5506,1-E(t,5512.23,5512.62))
       const m=E(t,start,start+.59)*(1-E(t,joined?joined.t-.69:stop-.45,joined?joined.t:stop))
       if(m>0){
         const hs=series.measured.filter(r=>r.t<=t&&r.mat.length===2).map(r=>r.heights[j])
         const span=Math.min(438,rad*1.86)
         const y=538
         const x=xs[j]-span/2
         const len=hs.at(-1)/512
         along(x,y,x+span,y,m,W,2.43,m*.7)
         along(x,y,x+span,y,len,col,6.19,m)
         disk(x+span*len,y,6.03*m,col)
       }
    }
 }
}
function wall(t){
 const a=win(t,5580.78,5594.11,1.59)
 if(a<=0)return
 scope(a,()=>{
   const x=1091,y=369
   const dx=171,base=987
   along(base,y,1718,y,E(t,5581.49,5583.41),W,3.43,1,13)
   along(base,y,base,151,E(t,5582.03,5584.67),W,5)
   for(let i=0;i<6;i++)along(base,y-24-i*34,base-21,y-45-i*34,E(t,5582.39+i*.18,5583.77+i*.18),W,2.65)
   const n=E(t,5582.74,5583.57)
   for(let i=0;i<4;i++){
      along(x+i*dx,y,x+i*dx,y+12,n,W,3.8)
      if(i<2)mark(i?'jRight':'jLeft',x+i*dx,421,46,t,5583.18+i*.23,5583.81+i*.23)
   }
   mark('dots',1658,423,47,t,5583.73,5584.49)
   const step=E(t,5587.83,5588.61)
   const stay=1-E(t,5588.14,5588.61)
   disk(x,y,12.5*E(t,5582.83,5584.03),C)
   disk(x+dx*(1-step),y,12.5*E(t,5584.13,5584.89),Y)
   disk(x,y,12.5,G,step)
   const out=E(t,5586.82,5587.79)
   for(let j of [0,1]){
     const X=x+j*dx
     along(X,291,X-dx+19,291,out,j?Y:C,4.94,stay,17)
   }
   mark('jH',1176,191,70,t,5586.78,5587.57,stay)
   letters('coalesced',1318,226,55,G,t,5588.48,5589.82)
 })
}
function scene(t){
 let j=0
 while(j+1<states.length&&states[j+1].start<=t)j++
 const series=states[j]
 const entry=E(t,5511.97,5512.83)
 if(entry>0)scope(entry,()=>plot(t,series,entry))
 cubePair(t,series,entry)
 const caution=win(t,5575.33,5581.87,1.09)
 letters('Nota bene',1507,239,59,Y,t,5575.36,5577.16,caution)
 wall(t)
}
module.exports={data,scene,states}
