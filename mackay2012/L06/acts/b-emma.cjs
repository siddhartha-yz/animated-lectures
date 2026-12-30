'use strict'
// Emma, PDF pp 11–14. The five blue matches and their successors are the
// five printed lines in the handout. Predictions never use the unseen word.
const S=require('./b-world.cjs')
const {c,E,scope,row,paint,layout,slide,dot,rule,underline,under,letters,textFont,mix,win,rgb,C,Y,R,W,G,T,B,V,O,ink,brace}=S
const clips=[
 ['to her to be secure of a comfortabl','v','ision,'],
 ['and b','v','ed in the right, when so many people said'],
 ['was an irresistibl','o','f of his great good sense,'],
 ['“Mrs. Bates, let m','p','ose your venturing on one of'],
 ['was so great a personage in Highbury, that th','s','pect']
]
const context='e pro'
const nextcols={v:Y,o:G,p:O,s:V}
const width=(txt,s)=>{c.font=textFont(s);return c.measureText(txt).width}
const end={align:'right'},start={align:'left'}
function predictor(t,x,y,s){
 const p=row(t,x,y,s,[['lp',824.18,825.37],['xt',826.31,828.47,.04],['mid',828.45,829.01],
  ['x1',829.07,829.84],['x2',829.77,830.46,.08],['x3',830.31,830.95,.08],
  ['dots',830.90,831.33,.09],['prev',831.24,832.61,.1],['rt',832.63,833.17,.04]],.12)
 const emph=win(t,833.37,838.68,.72)
 under(t,p[1],833.68,834.75,Y,.71,emph)
 const l=p[3].l,r=p[7].r
 underline(t,(l+r)/2,y+s*.69,r-l,834.75,836.88,C,3.7,emph)
}
function quote(t,x,y,s,mark,pin=1,reveal=true){
 const left='Harriet, rather alarmed at th'
 const second='Harriet, rather alarmed at the pro'
 const s1='… ‘I’m afraid I don’t know one,’ said'
 const x0=x-Math.max(width(second,s),width(s1,s))/2
 const dx=width(left,s)
 if(!reveal){
  letters(s1,x0,y-s*1.37,s,W,1,-2,-1,pin,start)
  letters(left,x0,y,s,W,1,-2,-1,pin,start)
 }else{
  letters(s1,x0,y-s*1.37,s,W,t,839.05,842.50,pin,start)
  letters(left,x0,y,s,W,t,842.23,845.82,pin,start)
 }
 const st=reveal?845.64:-1
 const eWidth=width('e',s)
 const ctx=x0+dx
 const v=width('e ',s)
 const col=rgb(W,R,mark)
 letters('e',ctx,y,s,col,t,st,st+.46,pin,start)
 letters('pro',ctx+v,y,s,col,t,st+.37,st+.98,pin,start)
 rule(t,ctx+eWidth+2,y+s*.36,ctx+v-2,y+s*.36,-1,0,col,2.9,mark*pin)
 const r=ctx+width(context,s),l=x0+width('Harriet, rather ',s)
 const u=win(t,846.43,849.81,.41)
 if(reveal)underline(t,(r+l)*.5,y+.60*s,r-l,846.43,849.35,C,4,u)
 return {l:ctx,r,x0}
}
function oracle(t){
 const u=E(t,835.87,839.19)
 scope(1-u,()=>{
  letters('oracle',960,mix(370,288,E(t,823.54,825.23)),82,G,t,821.78,824.62)
  underline(t,960,357,218,824.54,825.61,G,3.8)
 })
 const v=E(t,876.91,880.37)
 predictor(t,960,470-321*u,103-13*u)
 const p=quote(t,895,487,72,E(t,876.87,879.44))
 dot('qm',p.r+73,487,91,t,849.24,851.49,1-v)
 const w=E(t,863.55,865.64)
 letters('PPM',mix(960,438,w),697,78,G,t,860.07,862.49,1-v)
 letters('prediction by partial match',1113,697,72,W,t,864.64,868.27,1-v)
 underline(t,445,755,192,874.21,875.62,G,4,win(t,874.21,877.79,.58))
 const l=p.l,r=p.r
 scope(v,()=>{
  brace((l+r)*.5,537,r-l,31,R,E(t,877.85,879.85))
  const z=E(t,880.26,882.68)
  cells(t,mix((l+r)/2,960,z),mix(603,708,z),mix(64,93,z),0,878.91,884.31,R,1,1)
  dot('qm',1278,708,82,t,882.65,884.91)
  underline(t,960,777,445,889.90,892.20,R,4,win(t,889.89,896.31,.66))
 })
}
function cells(t,x,y,s,offset,a,b,col,u=1,space=1){
 const step=s*.99
 for(let j=offset;j<5;j++){
  const xx=x+(j-2)*step,k=context[j]
  const z=mix(a,b,(j-offset)/(5-offset))
  const end=z+Math.min(1.13,(b-a)*.37)
  if(j===1){
   rule(t,xx-step*.19,y+.26*s,xx+step*.19,y+.26*s,z,end,col,3.5,u*space)
  }else letters(k,xx,y,s,col,t,z,end,u)
 }
}
function concordance(t,ret=false){
 const back=ret?E(t,1029.16,1032.65):E(t,902.05,905.91)
 const remove=ret?0:E(t,913.58,917.91)
 const s=45
 const v=E(t,897.25,900.49)
 const claim=ret?1030.15:904.28
 const h=ret?423:168
 const sep=ret?83:116
 const data=[]
 for(const [i,[l,n,r]] of clips.entries()){
  const startAt=ret?1027.71+.19*i:895.92+.44*i
  const origin=879-width(context,s)*.45
  const L=width(l,s),R=width(r,s),q=width(context,s),q1=width(n,s)
  // Match centres travel to the same vertical rule before counting.
  const left=win(t,startAt,ret?1044:918.07,.66)
  const x1=960-(L+q+q1+R)/2+L
  const x=mix(x1,851,back)
  const y=mix(h+sep*i,234+120*i,remove)
  const gap=q+.02*s
  const lift=win(t,claim+.41*i,claim+1.14+.41*i,.28)
  const xx=mix(x,415,remove),nx=mix(x+gap+q1*.5,756,remove)
  const appear=E(t,startAt,startAt+1.15)
  const col=rgb(W,C,ret?1:v)
  const dim=ret?1:1-E(t,912.99,913.69)
  // Long prefixes and suffixes move only while the whole line fits.
  const p0=x-L<66?x-66:L
  const p1=x+gap+q1+R>1854?1854-x-gap-q1:R
  letters(l,x,y,s,W,t,startAt,startAt+.73,dim,{align:'right',maxWidth:p0})
  letters(r,x+gap+q1,y,s,W,t,startAt+.56,startAt+1.36,dim,{align:'left',maxWidth:p1})
  const right=xx+q
  if(remove<=.01){
    letters('e',xx,y,s,col,t,startAt+.27,startAt+.78,1,start)
    const k=width('e ',s)
    letters('pro',xx+k,y,s,col,t,startAt+.46,startAt+1.07,1,start)
    rule(t,xx+width('e',s),y+s*.33,xx+k-1,y+s*.33,startAt+.42,startAt+.79,col,2.3,ret?1:v)
  }else if(i!==2||t<943.57){
    letters('e',xx,y,s+22*remove,C,t,-2,-1,1,start)
    const k=width('e ',s+22*remove)
    letters('pro',xx+k,y,s+22*remove,C,t,-2,-1,1,start)
    rule(t,xx+width('e',s+22*remove),y+(s+22*remove)*.33,xx+k-1,y+(s+22*remove)*.33,-1,0,C,2.3)
  }
  const vNext=ret?E(t,1031.9,1033.84):E(t,908.92+.32*i,909.63+.33*i)
  const tint=rgb(W,nextcols[n],vNext)
  letters(n,nx,y,s+29*remove+11*lift,tint,t,startAt+.55,startAt+1.28)
  const solid=ret?win(t,1032.06,1038.94,.62):win(t,903.94,908.81,.48)
  underline(t,(xx+right)*.5,y+36,q,claim+.41*i,claim+.41*i+.48,C,4.1,solid)
  if(remove>.05)rule(t,604,y,687,y,914.17,917.88,C,3.4,remove,15)
  const count=win(t,924.04+.32*i,925.00+.33*i,.27)
  rule(t,nx-25,y+52,nx+25,y+52,910.44+.41*i,910.76+.41*i,tint,4.3,Math.max(count,win(t,910.39+.41*i,911.54+.41*i,.26)))
  data.push({n,x:nx,y,source:xx})
 }
}
function distribution(t){
 const show=E(t,916.06,920.50)
 letters('six-gram',651,97,66,C,t,914.84,917.48)
 // Only the four raw empirical frequencies. Smoothing is subsequently
 // discussed without specifying an interpolation rule or fictitious weights.
 const z=E(t,936.49,942.20)
 const time=[926.45,929.65,931.47,933.71]
 const ks='vops'
 const yy=[293,474,608,742]
 for(let i=0;i<ks.length;i++){
  const x=1150,y=yy[i],ch=ks[i],col=nextcols[ch],a=time[i]
  const r=E(t,a,a+1.81)
  if(i===0){
    const add=E(t,926.2,927.58)
    S.ink('M 841 229 Q 883 229 885 257 L 885 275 Q 885 296 915 296 Q 885 296 885 318 L 885 337 Q 882 359 841 359',col,4,add)
  }
  letters(ch,x-103,y,73,col,t,a,a+.77)
  const width=144*(i?1:2)*r
  if(width>0)S.box(x,y-26,width,52,col,.9)
  dot(i?'f15':'f25',x+width+89,y,87,t,a+.52,a+2.24)
 }
 dot('qm',1702,770,82,t,937.77,940.17)
}
function examples(t){
 const q=E(t,894.55,896.89)
 if(t<898.78)scope(1-q,()=>{c.translate(0,-119*q);oracle(t)})
 concordance(t)
 if(t>=913.47)distribution(t)
}
function backoff(t){
 const v=E(t,962.44,967.93),w=E(t,997.11,1002.52),r=E(t,1025.76,1027.63)
 const y=257-13*r
 predictor(t,960,89,73)
 const quoteAt=quote(t,883,y+45,59,1,1,false)
 const hi=win(t,982.02,986.96,1.02)
 underline(t,859,350,1270,982.12,984.01,C,4.2,hi)
 scope(1-r,()=>{
  const x=mix(1000,663,v),size=61
  const starts=[945.09,953.30,955.00,956.11,956.82,958.11]
  const offs=[0,1,2,3,4]
  for(let i=0;i<6;i++){
   const yy=403+i*82,start=starts[i]
   const delay=win(t,960.41+.60*i,961.39+.63*i,.28)
   if(i===0&&t<947.2)continue
   if(i<5)cells(t,x,yy,size,i,start,start+Math.min(1.25,(5-i)*.47),i?C:R)
   else letters('any context',x-7,yy,47,G,t,start,start+.90)
   const y0=yy+33
   underline(t,x+i*29.8,y0,i===5?272:(5-i)*60,960.39+.59*i,960.73+.59*i,i?C:R,4.0,delay)
   const points=[[x+192,yy],[x+361,yy],[x+330,605],[x+506,605]]
   S.curve(points,i?C:R,3.6,.92,E(t,963.81+.25*i,966.13+.28*i))
  }
  const X=1371
  letters('PPM',X,605,79,G,t,966.73,969.58)
  const token=win(t,989.82,996.12,1.31)
  rule(t,X-96,664,X+96,664,991.50,993.36,G,4,token)
  scope(win(t,1000.94,1025.79,.75),()=>{
   letters('on the fly',X,765,64,W,t,1006.55,1008.71)
   dot('qm',X+196,767,72,t,1008.49,1009.48,1-E(t,1023.45,1025.74))
   underline(t,X,823,297,1024.01,1025.47,G,4.6)
  })
 })
 if(t>1027.46)concordance(t,true)
}
// The very same five letters survive the change from a six-gram to backoff.
function carry(t){
 const u=E(t,944.48,946.95),y=mix(474,403,u),size=mix(67,61,u)
 const col=t<946.14?rgb(C,W,E(t,945.39,946.14)):rgb(W,R,E(t,946.14,946.89))
 const x=i=>mix(415+width(context.slice(0,i),67)+width(context[i],67)*.5,1000+(i-2)*61*.99,u)
 for(const i of [0,2,3,4])letters(context[i],x(i),y,size,col,t,-2,-1)
 const yy=y+size*mix(.33,.26,u)
 rule(t,mix(415+width('e',67),1000-61*.99*1.19,u),yy,mix(414+width('e ',67),1000-61*.99*.81,u),yy,-2,-1,col,mix(2.3,3.5,u))
}
function draw(t){
 if(t<894.55)oracle(t)
 else if(t<943.57)examples(t)
 else{
  if(t<945.31)scope(1-E(t,943.57,945.30),()=>examples(t))
  scope(E(t,944.73,946.97),()=>backoff(t))
  if(t<947.2)carry(t)
 }
}
module.exports={draw}
