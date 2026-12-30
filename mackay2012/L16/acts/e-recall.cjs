// pp. 41–42. Six more checks under the Hebb rule, then MacKay loads
// the alternate weights. Each sweep ends in the state on the projector.
const {c,W,C,T,Y,G,V,R,B,E,scope,win,pulse,mix,ramp,clamp,rgb,along,fly,ink,slant,mark,row,letters,
  load,M,local,disk,ring,box,hand}=require('./ink.cjs')
const {mem,col,pixels,pt,dot,diff,silver}=require('./pixels.cjs')
const {trial,keys,result,compare,pass,describe,w}=require('./d-live.cjs')
const {opposite}=require('./c-live.cjs')
const {trained,screen}=require('./e-projection.cjs')
const growth=require('./d-growth.cjs'), {matrix,key,sig}=require('./d-matrix.cjs')
const {race,hue}=require('./b-wiring.cjs')
const {clause}=require('./script.cjs')
const {raisin,pebble}=require('./e-objects.cjs')
const {equation}=require('./b-hebb.cjs')
const alt=(i,j)=>trained[i][j]
for(let i=0;i<25;i++)for(let j=0;j<25;j++){
 if(alt(i,j)!==alt(j,i)||i===j&&alt(i,i)!==0)throw Error('symmetry of W')
}
const measured=screen.map(([ts,...frames],k)=>{
 const j=k%6,src=mem[j],initial=frames[0],final=frames.at(-1),f=diff(src,initial),wrong=diff(src,final)
 if(k<6)return trial([ts,6,0,j,0,...frames])
 if(frames.at(-2)!==final||f.length!==(k<12?0:3))throw Error('record '+ts)
 if(k<12){
   for(let i=0;i<25;i++)if(alt(i,i)!==0||
    (trained[i].reduce((a,w,j)=>a+w*(+initial[j]*2-1),0)>0)!==(initial[i]==='1'))throw Error('fixed point '+ts)
 }
 const anti=mem.indexOf(opposite(final)),v=k>=12?15:0
 return {ts,n:6,d:0,j,v,src,initial,frames,final,f,wrong,anti}
})
async function init(){
 await load({eeBar:[M`\bar S`,col[5]],eePlus:['+1',C],eeMinus:['-1',Y],eeTry:'?',eeArr:M`\longrightarrow`})
}
const y=j=>112+131*j, x=1230, s=20.21
const clock=[
 [3073.4,3076.62,3078.81,3079.48,3081.42,3084.19],
 [3084.35,3085.54,3088.31],
 [3085.97,3087.39,3089.87,3090.07,3091.78,3093.87],
 [3093.54,3095.14,3099.97,3095.46,3097,3099.65],
 [3102.67,3104.42,3108.93,3103.69,3104.33,3106.14],
 [3104.92,3106.45,3110.24,3105.71,3106.47,3109.43]
]
function chart(t){
 const a=1-win(t,3066.37,3074.69,1.28)
 scope(a*(1-E(t,3122.75,3125.85)),()=>{
  growth.frame(t)
  for(let j=0;j<6;j++){
   const a=[3061.16,3061.48,3061.8,3062.12,3062.44,3063.73][j]
   mark(keys[j],194,growth.y(6,j),34.5,t,a,a+.436)
   result(t,growth.dx[0],growth.y(6,j),.655,clock[j][2],j===1||j===5,j===5?1:0)
  }
  ink('M655 636 Q641 644 619 649 C513 693 385 687 316 688 Q263 688 224 685',G,4.26,E(t,3114.49,3117.44))
 })
}
function originals(t){
 const v=E(t,3056.18,3059.56),z=win(t,3065.97,3073.47,1.666)
 for(let j=0;j<6;j++){
  const ox=mix(1297,x,v),oy=mix(164+j*155,y(j),v),os=mix(24,s,v)
  const hi=j===5?win(t,3063.62,3065.69,.57):win(t,3061.15+j*.282,3061.67+j*.282,.23)
  const h=mix(ox,1168+368*(j%2),z),k=mix(oy,166+268*(j>>1),z)
  const a=j===5?3063.61:0
  // Separate the two columns as the fifth memory is joined by S.
  pixels(mem[j],h,k,mix(os,33.2,z)-Math.sin(z*Math.PI)*9.24+hi*1.82,col[j],{p:ramp(t,a,a+1.44)})
  mark(keys[j],h+154,k,58,t,3067.11+j*.156,3067.77+j*.156,z*E(z,.52,.99))
 }
}
function sweep(t,q,x,y,s,a,b){
 const f=(q.frames.length-1)*ramp(t,a,b),step=Math.min(q.frames.length-2,Math.floor(f))
 const z=(f-step)*25
 const target=q.final===opposite(mem[5])||q.j===3&&q.wrong.length?V:
  q.wrong.length?col[5]:col[q.j]
 const shade=rgb(col[q.j],target,E(f,0,Math.max(.91,q.frames.length-2)))
 pixels(q.frames[step],x,y,s,shade,{target:q.frames[step+1],blend:i=>E(z,i-.32,i+1.02),focus:(i,h)=>{
    if(q.f.includes(i)&&step===0)return rgb(R,h,E(z,i-.32,i+1.02))
    return h
  },visit:(i,X,Y)=>{
    if(t<a||t>b||b-a<.57)return
    const u=win(z,i-.42,i+1.42,.51)
    if(u>0)along(X-.39*s,Y+.531*s,X+.39*s,Y+.531*s,1,W,3.72,u)
  }})
}
function first(t){
 if(t<3073.4||t>3124.24)return
 const leave=1-E(t,3121.28,3123.15)
 scope(leave,()=>{
  for(let j=0;j<6;j++){
   const [a,b,d,u,h,k]=clock[j]
   if(t<a)continue
   const q=measured[j],v=y(j),r=E(t,a,a+(b-a)*.188),z=E(t,a,a+(b-a)*.366)
   along(x+73,v,1402,v,z,W,3.77,1,16)
   const light=j===1?0:win(t,h-.24,k,.393)
   if(t<b)scope(r,()=>sweep(t,q,1481,v,s,a+(b-a)*.165,b))
   else pixels(q.final,1481,v,s,j===3?V:j===1?Y:col[5],{focus:(i,h)=>i===12?rgb(h,R,light):h,
    visit:(i,X,Y,full,h)=>{if(i===12&&!full)dot(X,Y,s,h,1+1.4*light)}})
   if(j===1||t<u)continue
   const anti=j===3,ref=anti?opposite(mem[5]):mem[5]
   const hue=anti?V:col[5]
   const op=E(t,u,u+.41)
   const hot=(i,h)=>i===12?rgb(h,R,light):h
   const altered=(i,X,Y,b,h)=>{if(i===12&&!b)dot(X,Y,s,h,1+1.4*light)}
   pixels(ref,1760,v,s,hue,{p:ramp(t,u,u+.745),focus:hot,visit:altered})
   mark(anti?'eeBar':keys[5],1636,v,44,t,u+.041,u+.53)
  }
 })
}
function six(t){
 chart(t)
 originals(t)
 const focus=E(t,3067.77,3068.26)*(1-E(t,3072.46,3073.36))
 if(focus>0)scope(focus,()=>matrix(t,541,437,.964,3067.89,3070.09,0,0,6,3070.91,3072.55))
 first(t)
}
const baseX=476,baseY=447,scale=.942
function wiring(t,travel=0){
 const x=baseX+travel*571,y=baseY
 const q=716.67+132.1*E(t,3124.42,3133.75)
 local(x,y,scale,()=>{
   race(q)
   for(let i=0;i<4;i++){
    const on=i===0?win(t,3138.36,3169.71,1.26):i===1?win(t,3168.92,3185.11,1.24):0
    const hi=Math.max(on,win(t,3135.97+.411*i,3136.81+.411*i,.343),win(t,3184.11+1.05*i,3185.88+1.05*i,.44))
    const cy=-144+142*i
    const bright=win(t,3154.03,3159.31,1.16)
    const selected=win(t,3179.4,3183.61,1.37)
    const a=hi*(.483+.26*bright+.245*selected)
    if(a>.01){
     disk(59,cy,39,hue[i],a)
     for(let j=0;j<4;j++)if(i!==j){
      const v=cy-28.5+19*j
      along(-158-78*j,v,16,v,hi,hue[j],5.65,a)
     }
    }
   }
   const h=win(t,3192.28,3197.31,.868)
   if(h>.001)for(let [i,j]of [[0,1],[1,0]]){
    const cy=-144+142*i+19*j-28.5
    along(11,cy,-158-78*j,cy,h,Y,7.55)
    disk(-158-78*j,cy,11,Y,h)
   }
 })
}
const x2=1114
function inputs(t){
 const move=E(t,3145.47,3147.98)
 const right=1-E(t,3135.35,3137.96)
 const away=win(t,3145.03,3157.36,1.42)
 const spread=win(t,3158.18,3172.13,2.84)
 const s0=s
 for(let j=0;j<6;j++){
   const v=y(j),u=mix(x,x2,move)
   const a=3125.01+.37*j
   if(j===0||away<.999){
    const p=j===0?E(spread,.112,1):0
    const early=j===0?1:1-E(spread,.013,.119)
    const id=t<3169.26?0:1
    const run=win(t,3160.34,3186.99,1.12)
    const b=E(t,3171.64+.643*j,3172.76+.643*j)
    const sel=j===0?run:run*b
    const ref=mem[j][id]==='1'?C:Y
    const xx=mix(u,1234,p),yy=mix(v,411,p),ss=mix(s0,55,p)
    const light=(i,h,f)=>i===id?rgb(h,ref,sel):h
    pixels(mem[j],xx,yy,ss,col[j],{alpha:(1-away)*early,focus:light,visit:(i,X,Y,full,h)=>{
      if(i!==id||sel<=.001)return
      if(!full)dot(X,Y,ss,h,1+.955*sel)
      along(X-.4*ss,Y+.528*ss,X+.4*ss,Y+.528*ss,sel,W,4.1,sel)
    }})
   }
   if(t<=3138.04){
     along(x+79,v,1645,v,E(t,a,a+.835),silver,3.77,right,16)
     pixels(mem[j],1741,v,s,col[j],{p:ramp(t,a+.513,a+1.86),alpha:right})
     mark('lcQm',1483,v-29,42,t,a+.271,a+.947,right)
   }
 }
 letters('Hebb rule',492,822,57,Y,t,3130.02,3133.55,1-E(t,3134.7,3136.91))
 const animals=win(t,3147.27,3155.96,1.11)
 if(animals>.001)scope(animals,()=>{
   letters('pigeons',1369,226,68,W,t,3147.4,3148.98,1-E(t,3149.17,3149.96))
   letters('pigeon replacements',1369,226,64,C,t,3149.31,3151.28)
   raisin(ramp(t,3151.18,3152.72),1161,492,1.343)
   pebble(ramp(t,3152.63,3153.96),1582,492,1.35)
 })
}
function lookup(t){
 const spread=win(t,3158.18,3172.13,2.84)
 const many=E(t,3184.03,3185.41)
 const intensity=1-E(t,3200.06,3201.63)
 for(let j=0;j<6;j++){
  const a=j===0?3161.31:3171.76+j*.606
  const p=j===0?E(spread,.112,1):0
  if(t<a)continue
  const xx=mix(1492,1638,p),yy=mix(y(j),411,p)
  const focus=win(t,3171.67+j*.652,3172.69+j*.652,.421)
  const blue=win(t,3177.07,3178.66,.473),yellow=win(t,3178.89,3179.79,.393)
  const q=mem[j][t<3169.26?0:1]==='1'
  const alpha=(j===0?1:1-E(spread,.013,.119))*intensity
  const arrow=E(t,a,a+.722)
  const X=mix(xx,1433,many)
  along(mix(1192,1411,p),yy,mix(X-77,1257,many),yy,arrow,silver,3.31,alpha,14)
  const tone=q?blue:yellow
  const sz=54+25*p-9*many+6*tone+5*focus
  mark(q?'eePlus':'eeMinus',X,yy,sz,t,a+.32,a+1.1,alpha)
  if(j===0){
   const x0=X
   mark(t<3169.18?'hbOut0':'hbOut1',x0,yy-43*p-79,43+21*p,t,3162.41,3163.52,intensity)
   mark('lcD',1234,yy+236,66,t,3160.23,3161.17,E(p,.21,.925))
  }
  for(let i=0;i<4;i++)if(i!==1&&t>=3184.16){
    const x=1433+125*(i-1),b=[3185.26,3184.16,3185.96,3186.81][i]+.191*j
    mark(mem[j][i]==='1'?'eePlus':'eeMinus',x,yy,45,t,b,b+.621,intensity)
  }
 }
 for(let i=0;i<4;i++)if(i!==1){
   const a=[3185.05,3184.34,3185.7,3186.68][i]
   mark('hbOut'+i,1433+125*(i-1),33,43,t,a,a+.61,intensity)
 }
 row(t,470,836,52,[['hbW',3192.55,3193.42],['hbEq',3193.46,3194.03],['hbRev',3194.01,3195.16]],.19)
 // A single brace collects the individual objectives as he describes their sum.
 ink('M 1268 838 Q 1266 858 1295 858 H 1462 Q 1494 858 1494 879 Q 1495 858 1522 858 H 1691 Q 1717 858 1717 838',G,4.59,E(t,3196.38,3198.35),intensity)
}
function train(t){
 if(t<3122.91||t>3204.09)return
 if(t>=3124.42)scope(1-E(t,3202.57,3204.08),()=>wiring(t))
 if(t>=3125.81)inputs(t)
 if(t>=3160.76)scope(1-E(t,3201.33,3203.15),()=>lookup(t))
}
module.exports={init,measured,six,train,sweep,wiring,inputs,x2,y}
