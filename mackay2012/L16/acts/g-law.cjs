// p.63, p.65, p.69, p.71. Same expression in all four views.
// Give each factor its own ink and each x_n its own address.
const {c,W,C,T,Y,G,V,R,B,K,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,box,disk,along,fly,
       curve,ring,line,local,letters,ink,hand,slant,M,beam,stroke,layout,paint,move,pulse,geom}=require('./ink.cjs')
const groups=[[1,2,3,5],[2,3,4,6],[1,3,4,7]]
const hues=[C,Y,G],orange='#FF985D'
const chalk='#B6D3E4'
async function init(){
 const d={
   gLaw0:[M`P_0(\mathbf{x})`,R],gLaw1:[M`P_1(\mathbf{x})`,R],
   gInv0:M`\frac{1}{Z_0}`,gInv1:M`\frac{1}{Z_1}`,gE:'e',
   gBeta:[M`\beta`,V],gSum:[M`\sum_{n=1}^{N}`,B],gBN:['b_n',orange],
   gXN:['x_n',W],gOpen:'[',gClose:']',gAdd:'+',gEq:'=',
   gVec:M`\mathbf{x}`,gLP:'(',gRP:')',gComma:',',gEll:M`\ldots`,
   gPM:M`\pm1`,gIn:M`\in`,gOne:['+1',G],gSeven:['7',V],gFour:['4',C],
   g74:M`(7,4)`,gBiasT:['t_n',V]
 }
 for(let i=1;i<=7;i++){
   d['gmX'+i]=['x_'+i,W]
   for(let j=0;j<3;j++)d['gv'+j+i]=['x_'+i,hues[j]]
 }
 await load(d)
}
const symbol=(k,space,clock)=>[k,clock[0],clock[1],1,space]
function plan(level,x,y,width,start=-100,end=-90){
 const interval=(p,q)=>[mix(start,end,p),mix(start,end,q)]
 const head=[symbol('gLaw'+level,0,interval(.01,.174)),symbol('gEq',.181,interval(.134,.213)),
  symbol('gInv'+level,.132,interval(.184,.31)),symbol('gE',.044,interval(.292,.366))]
 const ex=[symbol('gBeta',0,interval(.324,.397)),symbol('gOpen',.106,interval(.371,.423))]
 const ids=[]
 for(let j=0;j<3;j++){
   const base=.405+.188*j
   if(j)ex.push(symbol('gAdd',.229,interval(base-.026,base+.033)))
   const arr=[]
   for(const [k,i] of groups[j].entries()){
     arr.push(ex.length)
     ex.push(symbol('gv'+j+i,k?.045:j?.22:.04,interval(base+k*.042,base+k*.042+.071)))
   }
   ids.push(arr)
 }
 ex.push(symbol('gClose',.051,interval(.96,1.02)))
 const tail=ex.length
 if(level)ex.push(
   symbol('gAdd',.18,interval(1.036,1.137)),
   symbol('gSum',.209,interval(1.118,1.43)),
   symbol('gBN',.107,interval(1.394,1.516)),
   symbol('gXN',.072,interval(1.451,1.592)))
 const hs=layout(0,0,1,head,.08,0),es=layout(0,0,.726,ex,.08,0)
 const off=hs.at(-1).r+.084
 const u=width/(off+es.at(-1).r)
 const h=layout(x-width*.5,y,u,head,.08,0)
 const e=layout(x-width*.5+u*off,y-u*(level?.893:.679),u*.726,ex,.08,0)
 return {h,e,tail,ids,u}
}
function law(t,level,x,y,width,spec={}){
 const {start=-100,end=-90,from,p=1,read=[0,0,0],flash=0,tailFocus=0,name=0,beta=0,mask=[]}=spec
 const m=plan(level,x,y,width,start,end)
 if(from&&p<1){
   m.h=m.h.map((q,i)=>move(q,from.h[i],1-p))
   m.e=m.e.map((q,i)=>i<from.e.length?move(q,from.e[i],1-p):q)
 }
 const {h,e,ids,u,tail}=m
 for(let i=0;i<h.length;i++){
   if(mask.includes(i))continue
   const q=h[i]
   if(i===0&&name>.001)slant(q.x,q.y+u*.61,q.w+8,t,-1,0,R,name,4.63)
   paint(t,[q])
 }
 for(let [i,q] of e.entries()){
   if(spec.omitBias&&i>=tail)continue
   let hot=0
   for(let j=0;j<3;j++)if(ids[j].includes(i)){
     const v=ids[j].indexOf(i)
     const a=Array.isArray(flash)?flash[groups[j][v]-1]:0
     hot=t>=4866&&t<=4873&&j!==0?0:a||0
     if(hot>.001)slant(q.x,q.y+q.size*.581,q.w*1.02,t,-1,0,W,hot,3.5)
   }
   if(i===0&&beta>.001){
     slant(q.x,q.y+q.size*.70,q.w+9,t,-1,0,V,beta,4.54)
     hot=beta
   }
   if(i>=tail&&spec.tailAt){
    const [a,b]=spec.tailAt,d=b-a
    const z=[0,.16,.71,.86][i-tail],w=[.18,.74,.92,1][i-tail]
    q={...q,a:a+d*z,b:a+d*w}
   }
   if(spec.fromBias&&i>=tail+2){
    const s=spec.fromBias[i-tail-2]
    q=move(q,s,1-spec.biasProgress)
   }
   paint(t,[{...q,size:q.size*(1+.093*hot)}])
 }
 for(let j=0;j<3;j++){
    const r=read[j]||0
    if(r<.001)continue
    const lo=e[ids[j][0]].l,hi=e[ids[j][3]].r
    const y0=e[0].y+e[0].size*.671
    slant((lo+hi)*.5,y0,(hi-lo)*clamp(r*1.76),t,-1,0,hues[j],r,4.63)
 }
 if(tailFocus>.001){
    const q=e[tail+2],r=e[tail+3]
    const y0=q.y+q.size*.653
    slant((q.l+r.r)*.5,y0,(r.r-q.l),t,-1,0,orange,tailFocus,4.56)
 }
 return m
}
function conditions(t,x,y,s,opt={}){
 const {flash=[],pm=0,beta=0,hideVec=0}=opt
 const a=[['gVec',4721.85,4722.86],['gEq',4722.63,4723.11,1,.21],['gLP',4723.02,4723.55,1,.181],
  ['gmX1',4723.26,4724.23],['gComma',4724.06,4724.41],['gmX2',4724.18,4725.22],
  ['gComma',4724.97,4725.44],['gmX3',4725.21,4726.26],['gComma',4726.06,4726.38],
  ['gEll',4726.3,4726.96,1,.11],['gComma',4726.74,4727.04],['gmX7',4726.92,4727.64],['gRP',4727.55,4728.02]]
 scope(1-hideVec,()=>{
   const m=row(t,x,y,s,a,.049)
   for(let [j,n]of [[3,1],[5,2],[7,3],[11,7]]){
    const q=m[j]
    slant(q.x,y+.566*s,q.w*1.09,t,-1,0,W,flash[n-1]||0,3.66)
   }
 })
 const f=s*(1+.07*pm)
 const u=x-2.58*s,v=x+1.88*s,b=y+1.995*s
 row(t,u,b,f,[['gXN',4728.31,4729.19],['gIn',4729.03,4729.68],['gPM',4729.56,4730.87]],.137)
 slant(u,b+f*.663,f*4.17,t,-1,0,C,pm,4)
 row(t,v-.965*s,b,s*(1+.058*beta),[['gBeta',4731.14,4731.97],['gEq',4731.92,4732.62]],.185)
 letters('large',v+1.132*s,b,s*(.867+.094*beta),V,t,4732.26,4733.95)
 slant(v+.124*s,b+s*.696,4.09*s,t,-1,0,V,beta,4.6)
}
function code(t,x,y,s,a=4850.22,b=4858.17){
 const d=b-a
 const v=layout(x-3.08*s,y,s,[
  ['gLP',a,a+d*.068],['gSeven',a+d*.053,a+d*.117],['gComma',a+d*.109,a+d*.146],
  ['gFour',a+d*.142,a+d*.237],['gRP',a+d*.234,a+d*.318]
 ],.025)
 paint(t,v)
 letters('Hamming code',v.at(-1).r+.312*s,y+.027*s,s*.898,W,t,a+d*.301,b,1,{align:'left'})
}
module.exports={init,groups,hues,orange,chalk,plan,law,conditions,code}
