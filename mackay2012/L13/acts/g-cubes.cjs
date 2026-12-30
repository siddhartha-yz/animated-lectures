// A plane partition viewed along a body diagonal. Render its exposed
// squares only, including the far walls of an empty box. As the camera
// tilts, the three families of rhombi become sides of real cubes.
const S=require('./ink.cjs'),M=require('./g-rows.cjs')
const {W,K,C,G,Y,V,O,R,c,letters,E,scope,along,mark,mix,slip,slant,ink,line,win,disk,hand,curve,tip,ring,clamp,stroke,row,rgb}=S
const pal=['#FF4254','#4274FF','#43E981']
const f=Math.asin(1/Math.sqrt(3)),q=Math.PI/4,rear='8'.repeat(64),empty='0'.repeat(64)
function point(cx,cy,rad,n=8,theta=q,phi=f){
 const s=rad*Math.sqrt(1.5)/n,a=Math.sin(theta),b=Math.cos(theta),d=Math.sin(phi),e=Math.cos(phi)
 return ([i,j,k])=>{
   i-=n*.5;j-=n*.5;k-=n*.5
   return [cx+(i*a-j*b)*s,cy-((i*b+j*a)*d+k*e)*s]
 }
}
const piles=new Map()
function faces(h){
 if(piles.has(h))return piles.get(h)
 const m=typeof h==='string'?Array.from({length:8},(_,i)=>h.slice(i*8,i*8+8).split('').map(Number)):h
 const n=m.length,a=[]
 // a[0],a[1] have normals toward the two foreground walls; a[2] is up.
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const k=m[i][j]
   a.push([2,[[i,j,k],[i+1,j,k],[i+1,j+1,k],[i,j+1,k]]])
   const u=i===n-1?n:m[i+1][j],v=j===n-1?n:m[i][j+1]
   for(let z=k;z<u;z++)a.push([0,[[i+1,j,z],[i+1,j+1,z],[i+1,j+1,z+1],[i+1,j,z+1]]])
   for(let z=k;z<v;z++)a.push([1,[[i,j+1,z],[i+1,j+1,z],[i+1,j+1,z+1],[i,j+1,z+1]]])
   if(i===0)for(let z=0;z<k;z++)a.push([0,[[0,j,z],[0,j+1,z],[0,j+1,z+1],[0,j,z+1]]])
   if(j===0)for(let z=0;z<k;z++)a.push([1,[[i,0,z],[i+1,0,z],[i+1,0,z+1],[i,0,z+1]]])
 }
 if(a.length!==3*n*n)throw Error('not monotone')
 if(piles.size>8)piles.clear()
 piles.set(h,a);return a
}
function poly(ctx,ps,col,edge='#090C21',w=1.51){
 ctx.beginPath()
 ctx.moveTo(ps[0][0],ps[0][1])
 for(let j=1;j<ps.length;j++)ctx.lineTo(ps[j][0],ps[j][1])
 ctx.closePath()
 if(col){ctx.fillStyle=col;ctx.fill()}
 if(edge){ctx.lineWidth=w;ctx.strokeStyle=edge;ctx.stroke()}
}
function paint(h,x,y,r,{theta=q,phi=f,colors=pal,context=c,n=8,outline='#090C21',weight=r*.0057}={}){
 const project=point(x,y,r,n,theta,phi)
 for(let [k,ps] of faces(h))poly(context,ps.map(project),colors[k],outline,weight)
}
function hexagon(x,y,r,col,p=1,w=4.42){
 let vs=[]
 for(let j=0;j<=6;j++){
   const z=j*Math.PI/3
   vs.push([x+r*Math.sin(z),y-r*Math.cos(z)])
 }
 ink('M'+vs.map(v=>v.join(' ')).join(' L'),col,w,p)
}
function compose(t){
 const pair=E(t,5452.34,5456.20)
 // Show the very two piles first visible at 5448, then turn to the
 // live display. The visible diagram at 5456 has 229 bricks.
 if(t<5456.21){
   for(let i=0;i<2;i++){
     const X=572+776*i+(2*i-1)*230*E(t,5451.09,5454.16),r=338-61*pair,L=E(t,5448.12+.44*i,5451.09+.57*i)
     scope(1-pair,()=>{
       hexagon(X,446,r,W,E(t,5447.13+.24*i,5448.75+.36*i),3.42)
       const project=point(X,446,r)
       for(let [k,ps] of faces(M.p92[i])){
          const sheet=ps.map(project),mid=(sheet[0][1]+sheet[2][1])*.5
          const cy=(mid-446+r)/(2*r)
          const d=E(L,cy*.87,cy*.87+.13)
          if(d<=0)continue
          const cx=(sheet[0][0]+sheet[2][0])*.5
          poly(c,sheet.map(([x,y])=>[mix(cx,x,d),mix(mid,y,d)]),pal[k])
       }
     })
   }
 }
 if(t<5453.07)return
 const r=370,u=E(t,5463.42,5466.09),v=E(t,5471.36,5475.34)
 const x=960-u*239+v*239,y=441,project=point(x,y,r)
 if(t<5474.93){
   const p=E(t,5453.08,5457.70)
   scope(1-E(t,5472.95,5474.71),()=>hexagon(x,y,r,W,p))
   if(p<.001)return
   const sets=faces(M.initial).map(([k,q])=>[k,q.map(project)])
   const times=[5460.32,5461.75,5462.68]
   const out=1-E(t,5473.56,5474.92)
   for(let [k,ps] of sets){
     const midY=(ps[0][1]+ps[2][1])*.5
     const h=(midY-y+r)/(2*r)
     const a=5457.89+h*1.27,b=times[k]+h*.73
     const e=E(t,a,a+.77),d=E(t,b,b+.72)
     if(e<.003)continue
     scope(e,()=>poly(c,ps,d?rgb('#101A2C',pal[k],d):'#101A2C',rgb('#7C91B5','#090C21',d),1.72))
   }
   if(!u||v===1)return
   const indices=[0,1,2].map(k=>{
      const subset=sets.filter(([co])=>co===k)
      return subset.reduce((a,b)=>{
         const dst=ps=>Math.hypot(ps[1][0]-x-160,ps[1][1]-164-275*k)
         return dst(a)<dst(b)?a:b
      })
   })
   // Lift only one rhombus in each family out into the margin.
   for(let k=0;k<3;k++){
     const [color,ps]=indices[k],cx=(ps[0][0]+ps[2][0])/2,cy=(ps[0][1]+ps[2][1])/2
     const a=E(t,5464.21+.49*k,5466.20+.59*k)*(1-E(t,5471.18+.34*k,5473.97+.29*k))
     if(a>0)scope(out,()=>{
       const m=1+1.46*a
       const shape=ps.map(([z,u])=>[mix(cx,1432,a)+(z-cx)*m,mix(cy,175+264*k,a)+(u-cy)*m])
       poly(c,shape,pal[color],W,1.78)
     })
   }
 }
}
function cubic(t){
 const tilt=win(t,5474.77,5485.94,3.69)
 const phi=f+.196*tilt,theta=q-.419*tilt+.69*win(t,5478.61,5486.18,3.48)
 const move=E(t,5486.75,5489.44),x=960-211*move,y=441
 const multi=E(t,5502.94,5506.13)
 const r=(370-11*move)-87*multi
 if(t<5506.18)scope(1-multi,()=>{
    paint(M.initial,x,y,r,{theta,phi})
    const subject=win(t,5486.88,5503.59,1.66)
    letters('Markov chain',1390,319,66,C,t,5487.23,5489.39,subject)
    if(subject>0){
      const w=win(t,5493.93,5500.35,1.12)
      letters('How long?',1390,490,67,W,t,5493.81,5495.48,w)
      mark('hInfty',1390,666,123,t,5499.44,5500.63,subject)
    }
    // One legal cube flip. Height 2 can rise to 3 at (3,3), staying
    // below neighbours 3 and 4. Reversing that step recovers the exact
    // 229-brick pattern before the two extremal configurations appear.
    if(t>5489.75&&t<5494.26){
      const project=point(x,y,r),a=E(t,5489.75,5490.88),b=E(t,5491.03,5492.86)
      const d=a*(1-b),height=2+d
      const [X,Y0]=project([3.5,3.5,2.5])
      const lift=win(t,5489.83,5493.54,.73)
      if(lift>0){
        const k=2,i=3,j=3
        const z=[[[i,j,k],[i,j+1,k],[i,j+1,height],[i,j,height]],
                [[i,j,k],[i+1,j,k],[i+1,j,height],[i,j,height]],
                [[i,j,height],[i+1,j,height],[i+1,j+1,height],[i,j+1,height]]]
        for(let u=0;u<3;u++)poly(c,z[u].map(project),pal[u],W,3.06*lift+.28)
        const key=t<5491.02?'adding':'removing',st=t<5491.02?5489.83:5491.04
        letters(key,1390,476,57,G,t,st,st+.62,lift)
        along(1222,474,X+48,Y0,Math.min(1,lift*2),W,3.84,lift,15)
      }
    }
 })
 if(t>=5503.43){
   for(let i=0;i<2;i++){
     const p=E(t,i?5503.45:5505.61,i?5505.92:5507.54)
     const h=i?rear:empty
     if(p>0){
       const X=i?1362:558
       scope(p,()=>{
         paint(h,X,442,311)
         letters(i?'full':'empty',X,817,58,i?pal[0]:C,t,i?5504.51:5506.24,i?5505.96:5507.82)
       })
     }
   }
 }
}
function intro(t){
 if(t<5474.93)compose(t)
 else cubic(t)
}
module.exports={pal,faces,paint,point,poly,hexagon,empty,rear,intro}
