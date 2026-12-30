'use strict'
// L15 pp.66–69. The extra stub at the output is the "+1" that the
// lecturer adds at 2884. The later red, purple and grey words refer
// to connections, not neurons.
const {c,mix,E,ramp,win,scope,local,rule,line,stroke,curve,arrowPath,box,ring,disk,rect,shape,ink,at,dot,layout,row,letters,load,math,underline,under,W,C,R,Y,G,L,O,B,V}=require('./ink.cjs')
const {unit}=require('./b-circuits.cjs')
const red='#FF5659',bias='#CF75FF',grey='#CDE0ED'
async function init(){
 await load({
  'dn.H':['H',G],'dn.K':['K',O],'dn.approx':math`\simeq`,
  'dn.eq':'=','dn.3':['3',G],'dn.H3':['3H',G],
  'dn.1':['1',O],'dn.10':['10',G],'dn.25':['25',G],
  'dn.6':['6',C],'dn.4':['4',C],'dn.plus':'+','dn.kt':['10',O],
  'dn.in':[math`\sigma_{\mathrm{in}}`,red],
  'dn.bias':[math`\sigma_{\mathrm{bias}}`,bias],
  'dn.out':[math`\sigma_{\mathrm{out}}`,grey],
  'dn.s':[math`\sigma_w`,O],
  'dn.±':[math`\pm 1`,C],'dn.negone':[-1+'',C],'dn.one':['+1',C],
  'dn.tanh':[math`\tanh`,G]
 })
}
function classroom(t){
 const a=E(t,2894.94,2899.32)
 const dx=-50*E(t,2870.29,2873.04)

 const x=273,X=869,F=1453,yi=443,y=425,first=188,dy=103

 const hot2=win(t,2881.62,2886.43,.79)
 const hot3=win(t,2884.06,2889.79,.71)
 const later=E(t,3079.96,3082.12)
 const col1=E(t,3083.13,3084.66),col2=E(t,3085.22,3087.72),col3=E(t,3088.33,3092.56)

 local(960+dx,451-33*a,1-.061*a,()=>{
  c.translate(-960,-451)
  at('bn.x1',159,yi,86+32*(1-E(t,2853.88,2855.47)),t,2852.08,2853.24)
  disk(x,yi,13,E(t,2853.63,2854.32)>=1?C:W,E(t,2853.63,2854.32))
  for(let i=0;i<6;i++){
   const v=first+dy*i
   const a=2854.43+i*.56+(i===0?0:.399),b=2858.5+i*.44
   const h=win(t,2880.03+i*.143,2881.53+i*.147,.321)
   rule(t,x,yi,X,v,a,a+.68,C,4.58+h*3.07)
   rule(t,X,v,F,y,b,b+.491,W,4.57+hot2*2.22)
   const sa=2868.71+i*.55
   rule(t,X,v,X-58,v-54,sa,sa+.61,O,5.13+h*2.61)
   if(col1>.001)line(x,yi,X,v,red,4.98,col1)
   if(col2>.001)line(X,v,X-58,v-54,bias,5.5,col2)
   if(col3>.001)line(X,v,F,y,grey,4.92,col3)
  }
  rule(t,F,y,F-71,y-97,2883.32,2884.34,col2>.5?bias:O,5.61+hot3*2.75)
  for(let i=0;i<6;i++){
   const v=first+dy*i
   const a=2863.27+i*.506
   unit(t,X,v,27,G,a,a+.601,5.24)
  }
  unit(t,F,y,31,Y,2860.88,2861.67,5.52)
  at('bn.y',1565,y,87,t,2861.74,2862.78)
  at('dn.H',X,74,78,t,2866.63,2868.22)
  const q=E(t,2886.86,2887.73)
  const form=row(t,1463,155,81,[
    ['dn.K',2872.65,2873.58],['dn.approx',2873.62,2874.26,.32,1-q],
    ['dn.H3',2874.29,2875.91,.328],['dn.plus',2886.74,2887.31,.257],['dn.1',2887.27,2888.17,.233]
  ])
  at('dn.eq',form[1].x,155,81,t,2886.84,2887.72,q)
  underline(t,form[2].x,217,form[2].w,2876.26,2877.18,G,4.2,win(t,2876.21,2879.85,.71))
  underline(t,form[4].x-41,217,171,2887.79,2888.62,O,4.5,win(t,2887.74,2891.51,.94))
  underline(t,X,130,76,2908.28,2909.48,G,4.2,win(t,2908.14,2911.57,.49))
  if(later>.001){
    letters('red',481,255,55,red,t,3082.86,3084.66)
    rule(t,511,290,560,307,3084.49,3085.06,red,3.74,1,12)
    letters('purple',614,78,56,bias,t,3085.27,3087.58)
    rule(t,701,101,802,139,3087.46,3088.41,bias,3.93,1,14)
    letters('grey',1131,161,55,grey,t,3089.76,3092.08)
    rule(t,1138,199,1138,287,3092.12,3093.33,grey,3.7,1,14)
  }
 })
 letters('“multi-layer',746,795,78,C,t,2898.86,2902.83)
 letters('perceptron”',1156,795,78,C,t,2902.71,2906.75)
}
function fan(t,opt={}){
 const {h=25,previous=h,p=1,start=2815.19,span=5.78,x=1548,y=309,s=1,intro=false,bar=null}=opt
 const n=Math.max(previous,h)
 const u=E(t,start,start+span)
 const stretch=q=>q<=3?172:q<=10?233:268
 const spread=mix(stretch(previous),stretch(h),p)
 const r=mix(previous<=3?19:previous<=10?10:7.3,h<=3?19:h<=10?10:7.3,p)
 const firstTime=i=>start+span*(.057+.42*i/Math.max(1,n-1))
 const h1=win(t,2828.01,2831.47,.73)
 const h2=win(t,2834.05,2838.31,.61)+win(t,2846.33,2851.28,.66)+win(t,2932.56,2933.38,.25)+win(t,3075.83,3078.48,.61)
 const h3=win(t,2838.31,2841.12,.61)+win(t,2932.56,2933.38,.25)+win(t,3078.49,3080.11,.43)
 const h4=win(t,2840.94,2843.24,.61)+win(t,2933.11,2934.86,.36)+win(t,3080,3081.39,.34)
 const sw=mix(previous<=10?4.55:3.29,h<=10?4.55:3.29,p)
 const col=[red,bias,grey]
 local(x,y,s,()=>{
  const input=[96,167],bb=[-119,167],out=[26,-181]
  const hots=[h2,h3,h4]
  function weight(from,to,a,b,k,alpha){
    const f=hots[k]
    let w=sw+1.82*f
    if(bar)w+=Math.max(-.68,Math.min(1.2,Math.log(bar[k])*.61))
    rule(t,...from,...to,a,b,col[k],w,alpha)
  }
  for(let i=0;i<n;i++){
    const a=firstTime(i)
    const dest=[-spread+2*spread*(i+1)/n,0]
    const alpha=i<previous?1:E(p,.01+.32*i/n,.61+.38*i/n)
    const old=i<previous?-stretch(previous)+2*stretch(previous)*(i+1)/previous:dest[0]
    dest[0]=mix(old,dest[0],p)
    weight(input,dest,a,a+.233*span,0,alpha)
    weight(bb,dest,a+.178*span,a+.363*span,1,alpha)
    weight(dest,out,a+.267*span,a+.485*span,2,alpha)
  }
  const aux=[-spread,0]
  weight(aux,out,start+.28*span,start+.499*span,2,1)
  for(let i=0;i<n;i++){
   const a=firstTime(i)
   const dest=-spread+2*spread*(i+1)/n
   const old=i<previous?-stretch(previous)+2*stretch(previous)*(i+1)/previous:dest
   const X=mix(old,dest,p)
   const g=E(t,a+.198*span,a+.334*span)*(i<previous?1:E(p,.01+.32*i/n,.61+.38*i/n))
   if(g>0){
    const k=h1+win(t,2844.21,2846.57,.62)
    disk(X,0,r+2.2,'#000',g)
    disk(X,0,r*(1+.147*k),G,g)
    if(r>10)disk(X,0,.5*r,'#000',g)
   }
  }
  if(u>.03){
   const a=start+.3*span
   const f=E(t,a,a+.2*span)
   const w=13
   box(aux[0]-w,-w,2*w,2*w,'#000',f)
   rect(t,aux[0]-w,-w,w*2,w*2,a,a+.13*span,grey,4)
  }
  for(const [i,loc] of [input,bb,out].entries()){
   const f=start+(i===2?.49:0)*span
   unit(t,...loc,17+6*hots[i],col[i],f,f+.16*span,5.1)
  }
  if(intro){
   letters('input',96,251,54,red,t,2834.34,2835.78)
   letters('bias',-119,251,54,bias,t,2838.52,2840.51)
   letters('output',146,-182,52,grey,t,2841.11,2842.8)
   letters('hidden neurons',0,284,57,G,t,2827.93,2830.57,win(t,2827.74,2833.89,.91))
  }
 })
}
function reading(t,h,x,y,a,b,u=1){
 const f=row(t,x,y,65,[['dn.H',a,mix(a,b,.37)],['dn.eq',mix(a,b,.35),mix(a,b,.58),.289],['dn.'+h,mix(a,b,.53),b,.292]])
}
function count(t){
 const h=t<2988.72?3:t<3011.18?10:25
 const a=h===3?2924.1:h===10?2988.53:3011.02
 const b=[2926.53,2990.29,3012.54][h===3?0:h===10?1:2]
 reading(t,h,1554,82,a,b)
 const sum=win(t,2931.79,2942.27,1.04)
 if(sum>0)scope(sum,()=>{
  row(t,1549,746,68,[['dn.K',2932.03,2932.39],['dn.eq',2932.33,2932.65,.22],
   ['dn.6',2932.51,2932.96,.22],['dn.plus',2932.99,2933.37,.166],
   ['dn.4',2933.29,2933.71,.142],['dn.eq',2933.59,2934.02,.22],['dn.kt',2934.06,2934.93,.22]])
 })
}
function sigma(t){
 // One projection frame at 10 and one at .10 on the way back. The
 // nominal stops shown for several seconds are 7.20, .14 and 1.00.
 const opt=[
   [3117.28,3117.48,3131.24,3131.72,3142.4,3142.68],
   [3144.93,3145.12,3152.12,3152.56,3166.56,3166.8],
   [3177.18,3177.36,3181.23,3181.64,3183.2,3183.44]
 ]
 const result=opt.map(([a,b,d,e,f,g])=>{
   const hi=E(t,d-.45,d)*(1-E(t,d,e+.66))
   const lo=E(t,f-.47,f)*(1-E(t,f,g+.32))
   const u=6*(E(t,a-.78,b+.71)-2*E(t,d,e+.66)+E(t,f,g+.32))+hi-lo
   return Math.pow(10,u/7)
 })
 return result
}
function bars(t,z=sigma(t)){
 const begin=3068.43
 if(t<begin)return

 const X=[1302,1536,1776],keys=['dn.in','dn.bias','dn.out'],col=[red,bias,grey]
 for(let i=0;i<3;i++){
  const a=begin+i*.313
  const x=X[i],y=682,h=z[i]*20
  const g=E(t,a,a+1.43)
  const length=82,width=65
  if(g>.001){
    const r=h*g*.91
    box(x-width*.5,y-r,width,r,col[i],.92)
    rule(t,x-length,y+2,x+length,y+2,a,a+1.17,col[i],3.25)
  }
  at(keys[i],x,742,52,t,a+.14,a+1.56)
  const value=z[i].toFixed(2)
  letters(value,x,833,54,W,t,a+.88,a+2.36)
 }
}
module.exports={init,classroom,fan,count,sigma,bars,red,bias,grey}
