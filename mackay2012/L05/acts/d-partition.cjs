// The left and right intervals share their y coordinate. Right-hand
// descendants grow to the left, so a small interval can be followed straight
// across. Under fixed probabilities the level-k leaves are actual products,
// not independently picked divisions.
const S=require('./ink.cjs'),Q=require('./c-oracle.cjs')
const {E,mix,win,W,C,Y,V,G,R,T,B,letters,scope,slant,ink,mark,along,box,writeBits,disk,brace,line,local,slip,row,paint,layout,move,c}=S
const top=84,height=720,base=top+height,left=141,right=1779,gap=726
const palette=[C,Y,G],characters=['coinA','coinB','dC'],edge='#84A4BD'
const first=[0,.425,.85,1]
// In the hand sketch the unknown second distribution has three chalk
// segments of roughly 34, 66 and 32 units. It is not the fixed-p demo.
const chalk=[0,34/132,100/132,1]
const py=x=>top+height*x
async function init(){
 await S.load({dC:['c',G],dPA:['42.5\\%',C],dPB:['42.5\\%',Y],dPC:['15\\%',G],
  dX:['\\underline{x}',C],dx1:['x_1',C],dx2:['x_2',C],dx3:['x_3',C],dxn:['x_N',C],dxs:['\\cdots',C]})
}
function ltr(t,s,x,y,a,b,col=W,size=65){letters(s,x,y,size,col,t,a,b,1,{align:'left'})}
function main(t){
 const y=E(t,2330.97,2335.16)
 const out=1-E(t,2397.91,2400.48)
 const pre=win(t,2319.93,2335.66,1.69)
 if(pre>0)scope(pre,()=>{
   const v=E(t,2322.36,2325.91);const drop=E(t,2332.36,2334.25);slip(1438-478*v,442+162*drop,.48+.52*v-.31*drop,()=>Q.end(2075.34))
   for(let [j,x,yy,start,width] of [[1,131,274,2328.61,59],[2,131,623,2330.21,59],[3,1343,291,2331.28,223]]){
    slant(x,yy+65,width,t,start,start+.43,G,win(t,start,2334.23,.36))
   }
 })
 scope(out,()=>{
   const push=E(t,2354.11,2358.62)
   slip(960-461*push,437,1-.14*push,()=>{
     ltr(t,'Use the',582,225,2334.04,2335.56,W,80)
     ltr(t,'probabilities',867,225,2335.63,2338.12,C,80)
     ltr(t,'from our',496,371,2338.13,2340.29,W,75)
     ltr(t,'probabilistic model',807,371,2340.34,2346.15,C,75)
     ltr(t,'to subdivide',738,520,2346.21,2350.68,W,76)
     ltr(t,'the current interval',647,663,2350.69,2356.52,G,76)
     slant(1039,722,425,t,2357.04,2358.65,G,win(t,2357.04,2363.83,1.03))
   })
 })
}
function frame(t,l,w,a=0,b=.93,rail=true,col=edge){
 const q=E(t,a,a+b*.45),z=E(t,a+b*.44,a+b)
 along(l,top,l+w,top,q,col,3)
 along(l+w,top,l+w,base,E(t,a+b*.29,a+b*.82),col,2.5)
 along(l+w,base,l,base,z,col,3)
 if(rail)along(l,base,l,top,E(t,a+b*.62,a+b*1.18),col,2.5)
}
function zeroOne(t,l,a,b){
 mark('zero',l,top,58,t,a,a+.66)
 mark('one',l,base,58,t,b,b+.66)
}
function part(t,l,r,st,en,j,a,b,opt={}){
 const {tag=true,percent=false,on=1,front=0,wa=0,wb=.5,size=74,accent=0,fore=0,doLine=true,lineTag=true}=opt
 const y=py(st),h=(en-st)*height
 const col=palette[j]
 const p=E(t,a,b)
 if(!p||on<=0)return
 scope(on,()=>{
   box(l+2,y+2,(r-l-4)*p,Math.max(0,h-4),col,.136+.147*accent)
   along(l+5,y+4,l+5,y+h-4,p,col,6)
   if(doLine)along(l,y+h,r,y+h,p,edge,2.6,lineTag?1:.70)
   if(tag)mark(characters[j],l+(r-l)*(percent?.185:.50),y+h*.5,size,t,wa,wb)
   if(percent)mark(['dPA','dPB','dPC'][j],l+(r-l)*.617,y+h*.5,60,t,a,b)
 })
}
function trio(t,x,amps,options={}){
 const {split=.0,child=0,inset=.45,when=amps,ab=0,mid=0,ratio=chalk,accent=0,second=0,off=0}=options
 const width=gap
 const r=x+width
 const span=width*(1-split*inset)
 const hgt=height
 for(let j=0;j<3;j++){
   const [a,b]=amps[j],st=first[j],en=first[j+1]
   part(t,x,x+span,st,en,j,a,b,{tag:true,percent:true,wa:when[j][0],wb:when[j][1],size:79,accent:j===1?accent:0})
 }
 if(split>0){
  const l=x+span
  if(child>0){
    for(let j=0;j<3;j++){
      let p=first[1]+.425*ratio[j],q=first[1]+.425*ratio[j+1]
      const a=2389.53+j*.77
      part(t,l,r,p,q,j,a,a+.53,{tag:false,on:child,accent:j===2?mid:0})
      mark(characters[j],(l+r)/2,py((p+q)/2),60,t,2391.54+j*.71,2392.00+j*.71,child)
    }
    for(let k of [first[1],first[2]])along(l,py(k),r,py(k),child,edge,2.6)
  }
  along(l,py(ab?first[1]:0),l,py(ab?first[2]:1),split,edge,3)
 }
}
const written=[[2364.87,2367.96],[2368.19,2370.14],[2370.16,2372.42]]
const when=[[2374.07,2374.88],[2374.85,2375.70],[2375.66,2376.48]]
function chalkScene(t){
 const u=E(t,2400.01,2404.66)
 const hide=1-E(t,2399.48,2403.27)
 const x=mix(1028,left,u)
 const root=1-E(t,2420.74,2426.98)
 const rail=E(t,2382.56,2388.16)
 const choose=win(t,2382.11,2402.45,.84)
 if(root<=0)return
 scope(root,()=>{
   frame(t,x,gap,2356.08,2.93)
   scope(1-E(t,2420.53,2422.53),()=>zeroOne(t,x+gap+93,2356.88,2358.45))
   trio(t,x,written,{split:rail*hide,child:hide,inset:.41,ab:1,when,accent:choose})
   const active=win(t,2382.27,2389.64,.90)
   if(active>0)slant(x+gap*(1-.41*rail)*.185,py(.6375)+57,82,t,2382.27,2383.54,Y,active)
 })
}
function pairedFrame(t){
 const r=right-gap
 const q=E(t,2420.59,2422.63)
 if(q){scope(q,()=>{frame(t,left,gap)})}
 frame(t,r,gap,2403.59,3.02)
 scope(q,()=>zeroOne(t,960,0,0))
 const u=win(t,2435.57,2438.71,.56)
 for(const y of [top,base])for(const [l,r] of [[left+gap,919],[right-gap,1001]])along(l,y,r,y,E(t,2435.78,2436.95),G,4,u)
}
// A partly expanded field before the live program resets.
function initial(t){
 const a=1-E(t,2420.51,2424.07)
 if(a<=0)return
 scope(a,()=>{
   binary(t,true)
   const q=win(t,2415.40,2422.07,1.38)
   along(left,py(.5),right,py(.5),E(t,2415.40,2418.93),R,3.7,q)
 })
}
const starts=[2438.65,2440.83,2442.01,2442.92]
function binary(t,first=false){
 const times=first?[2406.35,2409.24,2412.69]:starts
 const incr=times.map((a,i)=>i?E(t,a,a+(first?1.35:.76)):1)
 const dx=gap/incr.reduce((a,b)=>a+b,0)
 for(let i=0;i<times.length;i++){
   const a=times[i],n=2**(i+1)
   if(t<=a||incr[i]<=.0001)continue
   const r=right-dx*i
   const l=r-dx*incr[i]
   const from=first&&i===2?2:0
   const to=first&&i>0?2+from:n
   if(i>0)along(r,py(from/n),r,py(to/n),E(t,a,a+.58),edge,2.6)
   for(let j=from;j<to;j++){
     const y=py(j/n),q=a+.35*(j-from)/(to-from)
     const z=(j+.5)/n
     if(j!==from)along(r,y,l,y,E(t,q,q+.65),edge,2.4)
     const str=j.toString(2).padStart(i+1,'0')
     const offset=first?1.1:i?.51:.14
     writeBits(t,str,(l+r)/2,py(z),[83,65,53,41][i],q+offset,q+offset+.65)
   }
   if(i>0&&first){along(r,py(to/n),l,py(to/n),incr[i],edge,2.6);along(r,py(from/n),l,py(from/n),incr[i],edge,2.6)}
 }
}
// The corners and text move with their interval when the next depth grows.
function fixed(t){
 const p=E(t,2472.61,2476.01),q=E(t,2482.96,2486.27),z=E(t,2492.06,2499.12)
 const x=left,w=gap-276*p-107*q-51*z,x1=x+w
 const x2=x1+276*p,x3=x2+107*q,x4=x3+51*z
 const strength=win(t,2486.96,2501.04,1.52)
 for(let j=0;j<3;j++){
   const st=first[j],en=first[j+1],a=2455.85+j*.34,b=a+.75
   const y=py((st+en)/2)
   part(t,x,x1,st,en,j,a,b,{tag:false})
   mark(characters[j],x+w*(.5-.30*E(t,2457.06,2458.75)),y,78,t,a+.14,b+.12)
   const factor=E(t,2458.13,2459.03)
   if(t>=2458.13){
     // In the primary interval the letter leads, followed by the numerical mass.
     mark(['dPA','dPB','dPC'][j],x+w*.66,y,54,t,2458.51+1.38*j,2459.72+1.39*j)
   }
   if(j===0)along(x1,top,x1,base,p,edge,3)
   if(j===0)along(x2,top,x2,base,q,edge,2.6)
   if(j===0)along(x3,top,x3,base,z,edge,2.4)
   const f=[2476.34,2480.09,2481.77][j]
   if(t<=f)continue
   for(let k=0;k<3;k++){
     const lo=mix(st,en,first[k]),hi=mix(st,en,first[k+1])
     const d=(hi-lo)*height
     const v=f+.48*k,active=E(t,v,v+.83)
     const lit=j===1&&k===0?win(t,2495.45,2515.18,1.39):0
     part(t,x1,x2,lo,hi,k,v,v+.79,{tag:false,accent:lit})
     const my=py((lo+hi)/2)
     if(d>25){
       const size=Math.min(59,d*.92)
       row(t,(x1+x2)/2,my,size,[[characters[j],v,v+.45],[characters[k],v+.30,v+.75]],.07)
     }
     if(q>0&&d>16){
       for(let m=0;m<3;m++){
        const y1=mix(lo,hi,first[m]),y2=mix(lo,hi,first[m+1])
        const a=2483.65+j*.42+k*.20+m*.13
        const width=x3-x2
        if((y2-y1)*height<6)continue
        part(t,x2,x3,y1,y2,m,a,a+.74,{tag:false})
        if(z>0&&(y2-y1)*height>18)
          for(let n=0;n<3;n++){
            const h0=mix(y1,y2,first[n]),h1=mix(y1,y2,first[n+1])
            if((h1-h0)*height<3)continue
            part(t,x3,x4,h0,h1,n,2494+k*.11+m*.09+n*.07,2497.67+k*.24,{tag:false})
          }
       }
     }
   }
 }
}
function search(t){
 const q=win(t,2494.94,2515.28,1.46)
 const h=win(t,2502.48,2515.36,1.41)
 if(!q)return
 const lo=.425,hi=.425+.425*.425
 const r=right-gap,l=left+gap
 const tip=E(t,2506.54,2509.67)
 const shift=E(t,2503.23,2506.89)
 for(const y of [lo,hi])along(l-159,py(y),r,py(y),E(t,2496.73,2502.43),G,3.7,q)
 along(l+7,py(lo),l+7,py(hi),E(t,2495.57,2497.89),G,6,q)
 const v=mix(6,8,shift)/16
 const w=gap/4
 box(r+3,py(v)+3,w-6,height/16-6,C,.31*h)
 along(r-7,py(v),r-7,py(v+1/16),E(t,2503.04,2504.50),C,6.2,h)
 for(let y of [8,9])along(r,py(y/16),l+9,py(y/16),tip,C,3.1,h)
}
function both(t){
 const x=E(t,2521.26,2526.16)
 scope(1-E(t,2533.09,2535.76),()=>slip(960-463*x,444,1-.53*x,()=>{
  pairedFrame(t)
  if(t<2424.19)initial(t)
  if(t>2438.55)binary(t)
  if(t>2455.84)fixed(t)
  if(t>2494.92)search(t)
 }))
}
function rule(t){
 const up=E(t,2541.12,2546.51)
 const y=278-149*up
 const size=84
 const show=1-E(t,2578.48,2581.10)
 if(!show)return
 scope(show,()=>{
   letters('Encode the entire file',960,y,78,W,t,2526.23,2534.57)
   slant(1120,y+68,194,t,2531.27,2532.70,Y,win(t,2531.14,2542.78,.95))
   row(t,960,y+181,size,[['dX',2534.28,2535.35],['eq',2535.47,2536.07],['dx1',2536.19,2537.18],['dx2',2537.25,2537.96],['dx3',2537.99,2538.87],['dxs',2538.91,2540.79],['dxn',2540.99,2542.05]],.13)
   ltr(t,'by transmitting a',495,478,2543.61,2549.15,W,70)
   ltr(t,'binary string',1045,478,2549.19,2553.13,G,70)
   ltr(t,'whose interval',581,613,2553.18,2557.12,W,69)
   ltr(t,'lies within',1031,613,2557.29,2563.06,Y,69)
   ltr(t,'the source string’s interval',563,752,2563.09,2572.50,C,69)
 })
}
function draw(t){
 if(t>=2320.12&&t<2402.91)main(t)
 if(t>=2355.97&&t<2427.55)chalkScene(t)
 if(t>2403.17&&t<2535.79)both(t)
 if(t>=2526.22&&t<2581.13){const q=1-E(t,2535.12,2540.72)+E(t,2572.66,2576.81);slip(960+464*q,440,1-.31*q,()=>rule(t))}
}
module.exports={init,draw,frame,zeroOne,trio,part,py,first,chalk,written,when,characters,palette,edge,top,height,base,left,right,gap}
