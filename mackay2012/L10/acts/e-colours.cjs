'use strict'
// pp.44 and 48–50. The new factor corrects his previous chalk line.
// Retain the actual horizontal positions of the eight marks on p.48.
const {c,E,win,mix,scope,math,load,layout,paint,row,at,under,rule,underline,line,disk,stroke,letters,label,hand,curve,tip,ink,rgb,C,T,G,Y,W,R,L,V,B,O,wrap}=require('./chalk.cjs')
const A=require('./d-odds.cjs'),U=require('./d-mixture.cjs'),P=require('./d-prior.cjs'),S=require('./c-sum.cjs'),M=require('./window.cjs')
const blue='#51BBFF',K='#FF85A1'
async function init(){
 await A.init()
 await load({
  'ec.Z':['Z',Y],'ec.ab':[math`(a,b,`,Y],
  'ec.l1':[math`\lambda_1`,W],'ec.l2':[math`\lambda_2`,R],
  'ec.k':[math`k_n`,K],'ec.small':[math`\{k\}`,K],
  'ec.data':[math`\{x_n\}_1^N`,C],'ec.colours':[math`\{k_n\}_1^N`,K],
  'ec.X':[math`\{x\}_1^N`,C],'ec.K':[math`\{k_n\}_{n=1}^N`,K],
  'ec.{':math`\big\{`,'ec.}':math`\big\}`,
  'ec.given':math`\bigm|`,'ec.left':math`P\big(`,'ec.right':math`\big)`,
  'ec.N8':[math`N=8`,C],'ec.10':['10',G],'ec.8':['8',K],'ec.2':['2',Y],
  'ec.a':[math`\lambda_1`,Y],'ec.b':[math`\lambda_2`,O],
  'ec.ord':[math`k_1,\ldots,k_N`,K],
 })
}
// Preserve the previous board to the pixel. Cut out the numerator only
// to carry it up before drawing the division line under both summands.
function restored(t){
 const u=E(t,3106.83,3108.44)
 if(u<.00001)U.board(2860)
 else{
  const cut=()=>c.rect(364,245,1031,413)
  c.save();c.beginPath();c.rect(0,0,1920,884);cut();c.clip('evenodd')
  U.board(2860);c.restore()
  c.save();c.translate(888,450-u*53);c.scale(1-u*.19,1-u*.19);c.translate(-888,-450)
  c.beginPath();cut();c.clip()
  U.board(2860);c.restore()
 }
 const p=win(t,3101.12,3106.16,.51)+win(t,3117.62,3125.87,.94)
 if(p>.001){
  const items=layout(690,156,78,['cb.(','cb.x',['cb.|',0,1,.123],['dh.L1',0,1,.125],'dh.comma',['dh.L2',0,1,.08],'dh.comma',['dh.pi1',0,1,.08],'dh.comma',['dh.pi2',0,1,.08],'dh.comma',['cb.H',0,1,.08],['cb.)',0,1,.404]],.025)
  const start=t<3107?[3101.94,3103.32,3104.39]:[3118.88,3119.49,3120.14]
  for(let j=0;j<3;j++)under(t,items[1+2*j],start[j],start[j]+.62,[C,Y,O][j],.73,p)
 }
 rule(t,447,557,1326,557,3108.05,3109.1,W,4.27)
 row(t,882,619,61,[['ec.Z',3109.12,3109.97],['ec.ab',3110.06,3112.37,.045],['ec.a',3112.41,3113.17,.09],['dh.comma',3113.14,3113.55,.025],['ec.b',3113.63,3114.55,.094],['cb.)',3114.58,3115.29,.06]],.09)
 underline(t,882,666,392,3121.72,3123.27,Y,3.51,1-E(t,3125.11,3126.66))
}
const positions=[234,251,271,319,342,379,426,558]
const inked=[3144.73,3145.04,3145.45,3145.89,3141.72,3146.23,3146.69,3142.67]
const white=i=>i===4||i===6||i===7
function strip(t){
 const rise=E(t,3175.33,3180.12)
 const small=E(t,3221.87,3228.13)
 const shrunk=E(t,3274.61,3282.64)
 const y=410-231*rise-46*small-25*shrunk,h=207-72*rise-46*small-16*shrunk
 const w=1353-66*rise-122*small,x=960-w/2
 const points=positions.map((p,i)=>[x+w*(p-225)/611,y+([9,17,-4,3,4,-6,7,-8][i])*h/185])
 M.strip(t,[x,y-h/2,w,h],3137.18,3.76,W)

 for(let i=0;i<8;i++){
  const a=inked[i],b=a+(white(i)?.58:.38)
  const fade=E(t,3166.03+i*.14,3167.56+i*.14)
  const one=white(i)
  const mark=one?W:R
  const selected=i===4?win(t,3209.17,3217.86,.96):i===2?win(t,3218.15,3224.71,.86):0
  const z=1-fade*(1-selected)
  const col=rgb(blue,mark,z)
  const r=mix(12,one?14:9.37,z)*(1-shrunk*.227)
  const [X,Yp]=points[i]
  M.cross(t,X,Yp,r,a,b,col)
  if(selected>.001){
   const v=i===4?3209.15:3218.12,side=i===4?-1:1
   rule(t,X,Yp+side*(h*.43),X,Yp+side*23,v+1.78,v+2.96,col,3.04,selected,12.16)
  }
 }
 const vanish=1-E(t,3223.96,3227.48)
 const gap=70-rise*11
 const emph=win(t,3151.61,3164.68,.95)
 for(let j=0;j<2;j++){
  const X=points[j?2:6][0],sgn=j?1:-1
  const yy=y+sgn*(h/2+gap),a=j?3157.67:3153.87
  at('ec.l'+(j+1),X,yy,71-16*rise,t,a,a+1.82,vanish)
  const v=j?win(t,3159.67,3164.53,1.02):win(t,3155.17,3158.09,.84)
  underline(t,X,yy+49,75,a+1.66,a+2.44,j?R:W,3.44,v*emph)
 }
 if(t>=3170.41&&t<3178.77){
  const u=win(t,3170.42,3178.7,.91)
  const xx=points[5][0],Y1=y+h/2+gap
  at('ec.k',xx,Y1,66,t,3171.11,3172.51,u)
  rule(t,xx,Y1-51,xx,points[5][1]+28,3172.27,3173.96,K,3.7,u,13)
 }
}
const names={'p':'ec.left','q':'ec.right','x':'cb.nset','k':'ec.K','|':'ec.given','H':'dm.H2',',':'dh.comma','1':'ec.a','2':'ec.b','X':'cb.xn','K':'ec.k','d':'ec.data','c':'ec.colours','s':'ec.X','a':'cb.(','b':'cb.)','v':'cb.|','r':'ec.small','n':'cb.x'}
function cond(t,x,y,s,text,a,b,custom=[],align=.5,edit={}){
 const tokens=text.split('')
 const w=[0],keys=tokens.map((k,j)=>{
   const pad=k===','?.011:k==='q'||k==='b'?.051:k==='|'||k==='v'?.176:tokens[j-1]==='|'||tokens[j-1]==='v'?.174:tokens[j-1]===','?.102:tokens[j-1]==='x'&&k==='k'?.226:.052
   w.push(w.at(-1)+(k===','?.26:k==='|'||k==='v'?.52:k==='q'||k==='b'?.62:'xkcsd'.includes(k)?1.93:k==='p'?1.44:1))
   return [names[k],pad]
 })
 const entries=keys.map(([k,pad],i)=>[k,custom[i]?.[0]??mix(a,b,w[i]/w.at(-1)),custom[i]?.[1]??mix(a,b,w[i+1]/w.at(-1)),pad,edit[i]?.alpha??1])
 return row(t,x,y,s,entries,0,align)
}
function joint(t){
 const m=E(t,3221.86,3227.33),r=E(t,3274.37,3281.13)
 const y=544-216*m-92*r,s=85-17*m-9*r
 const p=cond(t,960,y,s,'pxk|H,1,2q',3180,3204,
  [[3192.01,3194.48],[3194.53,3198.61],[3198.74,3204.31],[3180.36,3181.72],[3181.91,3183.71],[3185.76,3186.23],[3186.29,3187.91],[3188.41,3188.68],[3188.58,3189.87],[3190.32,3191.57]])
 for(const [i,a,b,col] of [[6,3207.03,3210.65,Y],[8,3207.78,3210.84,O],[2,3209.28,3212.42,K],[1,3211.87,3217.26,C],[2,3220.75,3225.08,K],[1,3218.45,3221.63,C],[6,3277.76,3282.18,Y],[8,3279.53,3282.18,O]]){
  under(t,p[i],a,a+.93,col,.81,win(t,a,b,.72))
 }
}
function each(t){
 const rise=E(t,3274.34,3281.15)
 const y=563-rise*146,s=70-rise*11
 const A=mix(351,430,rise),B=mix(740,793,rise),D=mix(1288,1246,rise)
 at('cb.eq',A-171+26*rise,y,s,t,3227.04,3228.28)
 const z=E(t,3257.42,3259.36)
 const before=cond(t,B,y,s,'arv1,2b',3235.11,3242.61,
  [[3234.95,3236.58],[3236.66,3238.37],[3239.28,3239.67],[3239.68,3240.66],[3240.77,3240.97],[3240.94,3241.78],[3241.83,3242.68]],.5,{1:{alpha:1-z}})
 if(z>.001)at('ec.k',before[1].x,y,s,t,3258.77,3260.19)
 const w=E(t,3261.86,3263.15)
 const after=cond(t,D,y,s,'aXvK,1,2b',3246.13,3253.84,
  [[3246.05,3247.29],[3261.1,3263.04],[3248.95,3249.54],[3249.52,3250.53],[3250.58,3250.92],[3250.87,3251.98],[3251.96,3252.19],[3252.19,3253.03],[3253.05,3253.92]],.5,{1:{alpha:w}})
 at('cb.x',after[1].x,y,s,t,3247.51,3248.64,1-w)
 const left=before[0].l-s*.44,right=after.at(-1).r+s*.44
 at('ec.{',left,y,s,t,3263.72,3264.67)
 at('ec.}',right,y,s,t,3264.69,3265.33)
 at('cb.prod',A,y,s,t,3260.09,3261.6)
 at('cb.base',A,y+s*1.05,s*.57,t,3261.52,3262.98)
 at('cb.N',A,y-s*1.04,s*.61,t,3263.04,3263.65)
 for(const [f,a,b,col] of [[before,3265.02,3267.09,K],[after,3266.71,3270.6,C]]){
  underline(t,(f[0].l+f.at(-1).r)/2,y+.729*s,f.at(-1).r-f[0].l,a,a+.81,col,4.39,win(t,a,b,.6))
 }
}
function infer(t){
 const p=cond(t,960,609,71,'pc|d,Hq',3283.07,3299.18,
  [[3282.74,3284.69],[3285.86,3290.53],[3290.82,3291.75],[3292.11,3296.07],[3296.22,3296.46],[3296.52,3298.16],[3298.22,3299.81]])
 const r=cond(t,960,768,71,'p1,2|d,Hq',3303.49,3312.43,
  [[3303.1,3304.46],[3304.72,3306.37],[3306.42,3306.83],[3306.8,3308.66],[3308.78,3309.48],[3309.53,3311.12],[3311.14,3311.34],[3311.37,3312.01],[3312.03,3312.45]])
 underline(t,960,835,r.at(-1).r-r[0].l,3313.08,3314.94,Y,3.57,1-E(t,3315.47,3317.36))
 for(const [i,a,b,j] of [[1,3325.72,3326.51,Y],[3,3326.36,3327.26,O],[0,3327.22,3328.97,K]])under(t,i?r[i]:p[1],a,b,j,.752,1-E(t,3331.38,3334.68))
}
function board(t){
 strip(t)
 if(t>3178)joint(t)
 if(t>3226.9)each(t)
 if(t>3282.51)infer(t)
}
function equation(t,f=0){
 const x=mix(960,506,f),y=mix(377,283,f),s=mix(92,63,f)
 const q=cond(t,x,y,s,'ps|1,2,kq',3341.18,3358.99,
  [[3341.46,3343.45],[3344.74,3348.14],[3348.19,3349.02],[3349.23,3350.47],[3350.69,3350.89],[3350.91,3352.11],[3352.44,3352.88],[3353.87,3358.17],[3358.18,3358.93]])
 const n0=q[3].l,n1=q[5].r
 const p=win(t,3362.31,3379.51,.87),d=win(t,3366.94,3383.47,.98)
 if(p>.001){
  underline(t,(n0+n1)/2,y+85,n1-n0,3362.37,3363.88,Y,3.54,p)
  underline(t,q[7].x,y+85,q[7].w,3364.11,3366.45,K,3.54,p)
 }
 if(d>.001)scope(d,()=>{
  at('ec.N8',960,182,67,t,3366.91,3368.33)
  const c=row(t,960,611,82,[['ec.2',3371.23,3372.31],['dm.plus',3372.85,3373.54],['ec.8',3374.77,3375.39],['cb.eq',3368.83,3369.61],['ec.10',3369.64,3370.71]],.221)
  const v=win(t,3376.81,3380.09,.66)
  if(v>.001){
    M.cross(t,c[2].x-32,732,12,3377.02,3377.69,R,v)
    M.cross(t,c[2].x+32,732,12,3377.78,3378.54,W,v)
  }
 })
 return q
}
function draw(t){
 if(t<3095.28)return A.board(t)
 if(t<3099.75)return S.pan(E(t,3095.28,3099.75),()=>A.board(t),()=>restored(t))
 if(t<3134.02)return restored(t)
 if(t<3140.29)return S.pan(E(t,3134.02,3140.29),()=>restored(t),()=>board(t))
 if(t<3338.16)return board(t)
 if(t<3345.37)return S.pan(E(t,3338.16,3345.37),()=>board(t),()=>equation(t))
 equation(t)
}
module.exports={init,draw,cond,equation,board,blue,K}
