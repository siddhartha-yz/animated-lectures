// Parallel display is a transcript of sequential console runs. A row fills
// only when the corresponding input is spoken or the key is pressed.
const {c,W,C,T,Y,G,V,R,B,E,scope,win,pulse,mix,ramp,clamp,rgb,along,fly,ink,slant,mark,row,letters,
  load,M,local,disk,ring,box}=require('./ink.cjs')
const {mem,col,pixels,pt,dot,diff,silver}=require('./pixels.cjs')
const {runs,keys,compare,pass,describe,result}=require('./d-live.cjs')
const {name,paintImage,image}=require('./c-live.cjs')
const {clause}=require('./script.cjs')
const xs=[1297,1543,1780]
// [time for first discrepancy, time to read the fixed point] for each row.
// Several times differ from the raw cut back to the screen. In particular
// the D input spoken at 2888.47 is visible for a single PAL frame at 2890.08.
const timing=[
 [2661.29,2662.51],[2663.12,2664.24],[2664.67,2665.68],[2666,2667.56],
 [2675.88,2677.65],[2678.56,2679.67],[2680.03,2681.05],[2681.11,2682.23],
 [2694.77,2697.24],[2703.92,2705.35],[2705.77,2707.45],[2708.14,2710.42],
 [2720.07,2721.99],[2722.19,2723.18],[2723.16,2724.28],[2724.23,2725.79],
 [2732.22,2733.73],[2733.73,2734.55],[2734.35,2735.17],[2735.02,2735.96],
 [2740.83,2743.48],[2749.6,2750.69],[2750.48,2751.42],[2751.28,2752.63],
 [2759.22,2760.59],[2760.95,2762.14],[2762.21,2763.8],[2763.94,2765.29],
 [2771.98,2773.39],[2773.43,2774.38],[2774.34,2775.39],[2775.42,2777.24],
 [2819.83,2820.71],[2820.5,2821.29],[2821.03,2822.12],[2822.18,2823.53],
 [2834.14,2836.17],[2836.82,2838.33],[2867.93,2869.29],[2869.67,2870.92],
 [2871.7,2872.81],[2872.75,2873.67],[2873.59,2874.63],[2874.62,2875.72],
 [2875.93,2877.06],[2877.16,2878.24],[2878.12,2879.19],[2879.06,2880.92],
 [2888.58,2890.24],[2890.14,2891.07],[2890.93,2891.89],[2891.63,2892.72],
 [2901.26,2902.74],[2902.92,2904.14],[2904.1,2905.23],[2908.09,2909.32],
 [2961.44,2962.92],[2970.63,2971.69],[2971.75,2972.49],[2972.54,2973.58],[2973.86,2974.97],
 [2995.74,2998.52],[3003.19,3004.98],[3005.1,3006.58],[3007.03,3008.67],[3009.01,3011.31],
 [3036.28,3039.97],[3041.09,3042.22],[3042.45,3043.57],[3043.56,3044.89],[3045.76,3047.83]
]
const moments=timing.map(([a,b],i)=>{
 const q=runs[i+9]
 const d=b-a
 if(d<.68||Math.abs(a-q.ts)>1.76)throw Error('trial '+(i+9))
 return [a,a+d*.176,a+d*.408,b]
})
const y=(n,j)=>n===4?173+190*j:164+155*j
const size=n=>n===4?30:24
function zoom(t,n,j){
 if(n!==4)return 0
 if(j===3)return win(t,2783.21,2819.74,1.69)
 if(j===1)return win(t,2841.08,2867.92,1.82)
 return 0
}
function light(t,i,k){
 if(i===40){
   if(k===7)return win(t,2795.41,2803.16,.81)
   if(k===17)return win(t,2797.35,2803.16,.76)
 }
 if(i===46){
   // MacKay points to three places in this particular result, in this
   // order. Preserve ALL printed pixels, including row 5 col 4.
   const j=[0,8,20].indexOf(k)
   if(j!==-1)return win(t,[2850.49,2852.17,2853.8][j],2858.53,.59)
 }
 return 0
}
function focus(t,n,j){
 const z=zoom(t,n,j)
 return {z,x:[xs[0]+42*z,xs[1],xs[2]-83*z],y:mix(y(n,j),423,z),s:mix(size(n),54,z)}
}
function originals(t,n){
 const m=zoom(t,n,3),j=zoom(t,n,1)
 const start=n===4?2660.28:2960.36
 const stay=n===4?1-E(t,2937.56,2938.22):1
 for(let k=0;k<n;k++){
   const {s,x,y:v,z}=focus(t,n,k)
   const alpha=k===3?1-E(j,.012,.338):k===1?1-E(m,.012,.338):1-E(Math.max(m,j),.012,.338)
   const i=k===3?40:46
   const a=start+.184*k
   const clean=ramp(t,a,a+.844)
   pixels(mem[k],x[0],v,s,col[k],{p:clean,alpha,
    focus:(b,h,full)=>rgb(h,R,light(t,i,b)*z),
    visit:(b,X,Y,fill,h)=>{if(!fill&&z*light(t,i,b)>.01)dot(X,Y,s,h,1+.73*z*light(t,i,b))}})
   const line=E(z,.585,1)
   if(line>.002){
    mark(keys[k],x[0],671,72,t,-1,0,line)
    // Mark each visited position, regardless of whether the cell was on.
    for(let b=0;b<25;b++){
     const q=light(t,i,b)*line
     if(q<.001)continue
     for(let xx of [x[0],x[2]]){
      const [px,py]=pt(b,xx,v,s)
      along(px-s*.401,py+s*.58,px+s*.401,py+s*.58,1,R,4.89,q)
     }
    }
   }
 }
}
function fixed(t,i){
 const q=runs[i],n=q.n,j=q.j
 const [a,l,k,b]=moments[i-9]
 if(t<a)return
 const v=y(n,j),s=size(n)
 const alpha=1-E(t,n===4?2673.43:2982.23,n===4?2675.76:2984.7)
 if(!alpha)return
 scope(alpha,()=>{
   along(xs[0]+3.45*s,v,xs[2]-3.45*s,v,E(t,a,k),W,3.71,1,16)
   scope(E(t,l,k),()=>pass(t,q,xs[2],v,s,k,b))
 })
}
function scene(t,start,n,end){
 const a=moments[start-9][0]
 if(t<a||t>end)return
 const next=1-E(t,end-.42,end)
 for(let j=0;j<n;j++){
   const i=start+j,q=runs[i],z0=zoom(t,n,3),z1=zoom(t,n,1)
   const {z,x,y:v,s}=focus(t,n,j)
   const other=E(Math.max(z0,z1)-z,.012,.34)
   const visible=next*(1-other),hide=1-E(z,.01,.371)
   if(visible<=.001)continue
   const when=moments[i-9]
   if(t<when[0])continue
   const curtain=n===4?1-E(t,2935.86,2938.04):1
   compare(t,q,when,x,v,s,{alpha:visible*curtain,noiseAlpha:hide,light:k=>light(t,i,k)})
   if(n===4){
     const x0=1154
     mark('dmV'+q.v,x0,v,36,t,when[0],when[2],visible*hide*curtain)
   }
 }
 if(start===61){
   // "Aleph, or something like it" is a comparison, not an assertion of identity.
   const u=win(t,2905.24,2909.34,.52)
   scope(u,()=>{
     image(t,7,448,608,28,2905.19,2906.03)
     name(t,7,448,739,52,2905.38,2906.38)
     mark('lcQm',571,604,63,t,2906.51,2907.16)
   })
 }
}
function fields(t){
 const q=[[1,2676.15,2740.69],[2,2741.24,2834.39],[3,2834.69,2900.98],[4,2901.06,2937.68]]
 for(let [k,a,b]of q){
   if(t<a||t>b)continue
   const e=(1-E(t,b-.811,b))*(1-Math.max(zoom(t,4,1),zoom(t,4,3)))
   letters('noise',1155,49,38,V,t,a,a+.95,e)
   clause(t,1542,49,47,[['@lcCount'+k,a,a+.439],[k===1?'flip':'flips',a+.43,a+1.14]],e)
 }
 for(let j=0;j<2;j++){
   const a=j?2897.41:2829.39,off=j?2901.26:2834.04
   const u=1-E(t,off-.69,off)
   clause(t,508,610,57,[[j?'failures':'failure',a,a+.84],[j?'@dgTwo':'@dgOK',a+.71,a+1.78,W,.61]],u)
 }
}
function four(t){
 if(t<2660.13||t>=2938.22)return
 originals(t,4)
 for(let i=9;i<13;i++)fixed(t,i)
 for(let i=13;i<=61;i+=4)scene(t,i,4,i===61?2938.19:moments[i+4-9][0])
 fields(t)
}
function five(t){
 if(t<2960.22)return
 originals(t,5)
 for(let i=65;i<70;i++)fixed(t,i)
 const u=win(t,2985.67,3052.56,1.21)
 scope(u,()=>describe(t,1487,44,40,runs[70],2986.22,2989.57))
 scene(t,70,5,3036.26)
 const end=1-E(t,3050.73,3052.97)
 scope(end,()=>scene(t,75,5,3053.46))
 mark('dmBar',1780,46,54,t,2999.45,3000.69,1-E(t,3035.62,3036.21))
}
function draw(t){if(t<2940)four(t);else five(t)}
module.exports={draw,five,originals,xs,y,size}
