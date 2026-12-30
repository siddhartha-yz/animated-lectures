// Ch.5 Fig 5.1 as shown in lecture 4, slides 33–40. Code numbers here
// and in b-ink are the lecturer's numbers, not the textbook's.
'use strict'
const S=require('./b-ink.cjs')
const end=require('./c-end.cjs')
const {c,load,mark,row,ink,line,label,trace,scope,local,mix,E,win,say,stroke,swipe,rect,box,bits,words,A,B,G,Y,R,W,T,L}=S
const [top,H]=[126,720]
const blue='#519BFF',cols={1:R,2:T,4:'#F27CF6',5:R,6:blue,7:G}
const key=k=>'cm_'+k
const put=(k,...args)=>mark(key(k),...args)
const total=ss=>ss.reduce((q,w)=>q+2**(-w.length),0)
const byLength=n=>Array.from({length:2**n},(_,i)=>i.toString(2).padStart(n,'0'))
const stocks=[1,2,3,4].map(byLength)
async function init(){
 await end.init()
 const data={cost:['2^{-\\ell}',G],ell:['\\ell',G],amount:['1',Y],none:'\\not\\Rightarrow'}
 for(let i=1;i<=4;i++)data[i]=[String(i),G]
 for(let i of [1,2,4,5,6,7]){
  data['sel'+i]=['C_'+i,cols[i]]
  if(total(words[i])!==[0,.25,.9375,null,1.125,1,1,1][i])throw Error('Check classroom table '+i)
 }
 await load(Object.fromEntries(Object.entries(data).map(([k,v])=>[key(k),v])))
}
// The codebook is also a bag of packages at right: the selected word and
// the piece of the unit budget it consumes have precisely the same height.
function shelf(t,x,w,ss,co,fillAlpha,mini){
 const open=E(t,2242.05,2244.16)
 scope(open,()=>{
  const body='#95B6D8'
  for(let i=0;i<=4;i++)line(x+i*w,top,x+i*w,top+H,body,i===0||i===4?3.5:2.4)
  line(x,top,x+4*w,top,body,3.5)
  line(x,top+H,x+4*w,top+H,body,3.5)
  for(let m=1;m<16;m++){
   const y=top+H*m/16
   let left=m%8===0?0:m%4===0?1:m%2===0?2:3
   line(x+w*left,y,x+4*w,y,body,2.35)
  }
 })
 // At 2458 the three selected intervals are nested. Keep their common
 // horizontal clear of the numerals; the line is a genuine shared ordinate.
 const shared=E(t,2461.19,2463.64)*(1-E(t,2466.34,2468.23))
 const common=top+H*.52
 for(let i=0;i<4;i++){
  let n=i+1,dx=x+w*(i+.5),h=H/2**n
  const a=2242.36+i*.37,b=a+1.08
  const enter=E(t,a,a+.67)
  const focus=win(t,2244.08+.46*i,2245.05+.46*i,.22)+win(t,2258.35+.56*i,2259.69+.56*i,.31)
  put(n,dx,65,54,t,2258.36+.56*i,2258.82+.56*i)
  if(focus>.001)rect(dx,top+H/2,w-9,H-8,Y,6,focus,3.5)
  for(let j=0;j<2**n;j++){
   let str=stocks[i][j],cy=top+(j+.5)*h
   const k=ss.indexOf(str),selected=k>-1?fillAlpha[k]:0
   const wordH=[79,65,51,39][i]
   if(selected>0){
    const side=n===4?2.6:5,ht=h-side*2
    box(dx-w/2+7,cy-ht/2,w-14,ht,co,.21*selected,7)
    rect(dx,cy,w-14,ht,co,7,selected,n===4?3:4.5)
   }
   // Retain the same bit colours even after the shelf selection changes.
   const aa=a+(b-a)*j/(2**n)
   for(let u=0;u<n;u++){
    S.put(str[u]==='1'?'d1':'d0',dx+(u-(n-1)/2)*.685*wordH,cy,wordH,t,aa+.04*u,aa+.4+.04*u)
   }
  }
 }
 if(shared>.001){
  const until=x+3*w
  line(x+3,common,mix(x+3,until,shared),common,Y,3.5,Math.min(1,shared*4))
 }
}
function current(t){
 let k=0,list=[],co=A,s=0,b=0,sw=0,stagger=.17,dt=.48
 if(t<2284.62){list=stocks[0];s=2274.74;b=2284.53;stagger=1.86}
 else if(t<2287.04){list=stocks[1];s=2285.02;b=2287.04;stagger=.18;dt=.34}
 else if(t<2291.88){list=stocks[2];s=2287.16;b=2290.36;stagger=.085;dt=.38}
 else if(t<2364.49){k=1;s=2292.32;b=2364.49}
 else if(t<2368.7){k=5;s=2364.55;b=2368.7}
 else if(t<2397.78){k=2;s=2368.82;b=2397.78;sw=E(t,2390.77,2393.65)}
 else if(t<2427.38){k=4;s=2398.09;b=2427.38}
 else if(t<2433.38){k=6;s=2427.48;b=2433.38}
 else if(t<2442.54){k=7;s=2433.47;b=2442.54}
 else if(t<2452.41){k=6;s=2442.57;b=2452.41}
 else {k=7;s=2452.55;b=2477.36}
 if(k){list=words[k];co=cols[k]}
 let alpha=list.map((_,i)=>win(t,s+stagger*i,b,dt)),active=win(t,s,b,.39)
 return {list,k,co,alpha,active,s,sw}
}
function basket(t,x,w,o){
 const {list,k,co,alpha,active,s,sw}=o
 let intro=E(t,2269.74,2273.49)
 const topX=1697,base=top+H
 scope(intro,()=>{
  const l=topX-88,r=topX+88,hh=H*intro
  line(l,base,r,base,Y,3.7)
  for(let a of [l,r])line(a,base,a,base-hh,Y,3.7)
  line(l-9,base-hh,r+9,base-hh,Y,4.2)
  put('amount',1830,top,52,t,2271.65,2273.44)
 })
 if(t<2274.64)return
 let y=base
 for(let i=0;i<list.length;i++){
   let str=list[i],cnt=str.length,h=H/2**cnt
   if(k===2&&i===3)h*=1+sw
   let p=alpha[i],yy=y-h/2
   // The 2-bit last package straddles the budget line. The label stays
   // well inside its protruding upper half, never on the boundary.
   if(k===4&&i===3)yy-=44
   const chosen=win(t,2404.3+i*.47,2405.09+i*.47,.17)*+(k===4)

   if(p>.001){
    let qt=h*E(t,s+(k?.17:.05)*i,s+(k?.17:.05)*i+.44),z=y-qt/2
    if(qt>3)box(topX-79,y-qt+1,158,qt-2,co,.27*p+.18*chosen,3)
    if(qt>=9)rect(topX,z,158,qt-3.5,co,4,p,2.7)
    let who=E(qt/h,.9,1)*p
    let size=str.length===4?38:45
    scope(who,()=>{
     if(k===2&&i===3){
      bits(t,'000',topX-13*(1-sw),yy,size)
      S.put('d1',topX+size,yy,size,t,-2,-1,1-E(sw,0,.28))
     }else bits(t,str,topX,yy,size)
    })
   }
   y-=h
 }
 if(k===2){
   const gap=win(t,2381.51,2391.91,.58)*(1-E(sw,0,.21))
   trace(1542,top+21,1602,top+21,Y,E(t,2381.52,2382.48),4,14,gap)
 }
 if(k===4){
  let p=win(t,2407.21,2427.31,.67)
  trace(1543,top-50,1602,top-50,R,E(t,2407.21,2408.31),5,17,p)
 }
}
function picked(t,x,w,o){
 let {list,k,co,alpha,active,s,sw}=o
 if(!k)return
 const ys=[276,398,520,642]
 const y=119,xx=265
 // During the exchange the old label leaves before the new one is named.
 put('sel'+k,xx,y,86,t,s,s+.84,active*(1-sw))
 if(k===2)put('sel6',xx,y,86,t,2393.45,2394.58,active)
 for(let i=0;i<4;i++){
  const word=list[i],a=alpha[i],yy=ys[i],len=word.length
  scope(a,()=>{
   if(k===2&&i===3){
    bits(t,'000',xx-23.1*(1-sw),yy,70)
    S.put('d1',xx+1.5*.66*70,yy,70,t,-2,-1,1-E(sw,0,.22))
   }else bits(t,word,xx,yy,70)
  })
  if(k===4||k===7){
   const q=k===4?2404.41+i*.43:2458.21+[0,.57,1.14,10000][i]
   let p=win(t,q,q+(k===4?.64:1.14),.21)
   swipe(xx,yy+38,len*70*.66,Y,E(t,q,q+.29),p)
  }
 }
 if(k===2){
  let p=win(t,2386.76,2391.32,.58)
  trace(xx+69,721,xx+69,678,Y,E(t,2387,2388.34),4,16,p)
 }
 if(k===6){
  let p=E(t,2447.16,2451.67)*(1-E(t,2452,2452.42))
  if(p>0){
   // Follow the chosen shelves, top to bottom. Every horizontal
   // level belongs to exactly one package. Run along the common borders,
   // with a tick between 000 and 001 and a left turn at each shorter word.
   let pt=[[3,0],[3,1],[3,2],[2,2],[2,4],[1,4],[1,8]]
   let lens=[0,1,2,3.6,5.4,7,10]
   for(let j=0;j<6;j++){
    const a=Math.max(0,Math.min(1,(10*p-lens[j])/(lens[j+1]-lens[j])))
    if(a<=0)break
    let [i0,u0]=pt[j],[i1,u1]=pt[j+1]
    line(x+w*i0,top+H*u0/8,x+w*mix(i0,i1,a),top+H*mix(u0,u1,a)/8,blue,6.5)
    if(j===0&&a>=.99)line(x+w*3-13,top+H/8,x+w*3+10,top+H/8,blue,5)
   }
  }
 }
}
function draw(t){
 const board=E(t,2314.11,2318.22)*(1-E(t,2359.48,2363.03))
 const finish=E(t,2467.48,2472.53),u=Math.max(board,finish)
 const x=mix(504,944,u),w=mix(249,219,u)
 const o=current(t)
 if(t<2478.1){
  const hold=1-E(t,2474.23,2478.04)
  scope(hold,()=>{
   const list=o.list.slice(),alpha=o.alpha.slice()
   if(o.k===2){
    alpha[3]*=1-o.sw
    list.push('000');alpha.push(o.sw*o.active)
   }
   shelf(t,x,w,list,o.co,alpha,u)
   scope(1-E(u,.02,.31),()=>{basket(t,x,w,o);picked(t,x,w,o)})
   if(o.k===2&&o.sw>.001&&o.sw<1){
    // Trade the top package for the one in the next aisle.
    const a=o.sw
    trace(x+3.5*w,108,x+2.5*w,108,T,a,4,15,Math.min(1,3*Math.sin(a*Math.PI)))
   }
  })
 }
 let intro=t<2243.76?0:1-E(t,2275.96,2276.89)
 scope(intro,()=>{
   say('cost',252,324,73,W,t,2230.3,2232.3)
   put('cost',252,452,102,t,2233.12,2235.47)
 })
 if(t>=2318.5&&t<=2361.63)end.kraft(t,1-E(t,2359.37,2360.92),436)
 if(t>2468.25)end.kraft(t,E(t,2469.42,2471.99),mix(436,517,E(t,2475,2480)))
 if(t>=2483.5)end.complete(t)
}
module.exports={init,draw}
