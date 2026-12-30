// Source board 46:47, 55:23. Fig. 1.12 / 1.18, no interpolation between finite codes.
// Circles in the order top, right, left. First four transmitted bits are systematic.
const {c,W,K,Y,C,G,V,B,T,R,E,mix,scope,win,load,mark,at,label,disk,ring,box,line,arrow,stroke,brace,along,slant,ink,rgb,pulse}=require('./cInk.cjs')
const base=require('./cRate.cjs')
const {X,Yp,pb}=base
const words=[[0,1,2,4],[1,2,3,5],[0,2,3,6]]
const digits=[0,1,2,3,4,5,6]
const cols=digits.map(i=>words.reduce((v,w)=>2*v+(w.includes(i)?1:0),0))
function syn(bits){return digits.reduce((s,i)=>s^(Number(bits[i])?cols[i]:0),0)}
function correct(bits){
 const s=syn(bits)
 return digits.map(i=>Number(bits[i])^Number(cols[i]===s)).join('')
}
function encode(bits){return bits+words.map(w=>w.slice(0,3).reduce((s,i)=>s^+bits[i],0)).join('')}
function weight(bits){return bits.split('1').length-1}
function exact(f){
 let block=0,bit=0
 for(let i=0;i<128;i++){
  const n=i.toString(2).padStart(7,'0'),k=weight(n),p=f**k*(1-f)**(7-k)
  const out=correct(n).slice(0,4)
  bit+=p*weight(out)/4
  if(weight(out))block+=p
  if(!!weight(out)!==(k>1))throw Error('exercise 1.8')
 }
 if(Math.abs(block-(1-(1-f)**7-7*f*(1-f)**6))>1e-12)throw Error('block')
 return bit
}
const bit=exact(.1), codes=Array.from({length:31},(_,i)=>[2*i+1,pb(2*i+1)])
const XL=r=>1146+r*661,YL=p=>167+40*(-Math.log10(p)-1)
async function init(){
 await base.init()
 if(Math.abs(bit-.06688)>1e-10||correct('1010100')!=='1110100'||syn('1010100')!==6||encode('1000')!=='1000101'||encode('1110')!=='1110100')throw Error('H74')
 await load({
  dH:['H(7,4)',V],dR5:['R_5',T],dR61:['R_{61}',Y],
  dPb:'P_b',d0:'0',dA:'10^{-1}',dB:'10^{-5}',dC:'10^{-10}',dD:'10^{-15}',
  dQ:['?',Y],dFrac:['\\tfrac47',V],
  dBlock:'P_{\\mathrm{block\\ error}}',dBit:'P_b',dSim:'\\simeq',d21:['21f^2',Y],d9:['9f^2',Y],dDots:'{}+\\cdots',
 })
}
const dot=(x,y,r,col,u=1)=>{if(u<.006)return;disk(x,y,r*u+1.7,K);disk(x,y,r*u,col)}
function axes2(t){
 const q=E(t,2808.45,2810.2)
 const y0=727,x0=XL(0)
 along(x0,y0+15,x0,90,q,W,3.6,1,18)
 along(x0-18,y0,1861,y0,q,W,3.6,1,18)
 line(XL(1),y0-12,XL(1),y0+12,W,3.3,q)
 mark('rate',XL(.5),835,57,t,2809.31,2810.8)
 mark('r1tick',XL(1),780,55,t,2809.94,2810.7)
 mark('dPb',1070,88,57,t,2809.6,2810.6)
 for(const [i,[k,e]] of [['dA',1],['dB',5],['dC',10],['dD',15]].entries()){
  const y=YL(10**(-e)),s=2809.35+.31*i
  line(x0-9,y,x0+9,y,W,3.3,E(t,s,s+.47))
  mark(k,1068,y+4,45,t,s,s+.62)
 }
}
function scatter(t,small=true,log=true,h=true,hi=0){
 const start=2809.83
 for(const [i,[n,p]] of codes.entries()){
   const v=E(t,start+.104*i,start+.104*i+.63),col=i===0?C:i===1?G:i===30?Y:T
   const r=1/n,radius=i<2?10:i===30?8:i<8?6.5:5
   if(small&&i>=2)dot(X(r),Yp(p),radius,col,v)
   if(log)dot(XL(r),YL(p),radius,col,v)
 }
 if(small){
  mark('dR5',360,618,48,t,2810.57,2811.18)
  along(364,650,X(.2),Yp(pb(5))-13,E(t,2811.05,2811.53),T,2.4)
 }
 if(log){
  mark('r1',XL(1)-40,113,58,t,2810.03,2810.91)
  mark('r3',XL(1/3)+9,131,52,t,2810.39,2811.26)
  mark('dR5',XL(.2)+48,254,47,t,2810.86,2811.64)
  mark('dR61',XL(1/61)+72,683,51,t,2813.25,2814.1)
 }
 if(h){
  const cross=(h===true?1:h)*E(t,2824.85,2826.63)
  const rn=4/7
  if(small){
    dot(X(rn),Yp(bit),10+4*hi,V,cross)
    mark('dH',X(rn)+71,Yp(bit)-52,51,t,2825.93,2827.11,cross)
  }
  if(log){
    dot(XL(rn),YL(bit),10+4*hi,V,cross)
    mark('dH',XL(rn)+45,YL(bit)+58,48,t,2825.93,2827.11,cross)
  }
 }
}
function begin(t){
 base.draw(t)
 const q=1-E(t,2824.85,2826.18)
 scope(q,()=>{axes2(t);scatter(t,false,true,false)})
 scatter(t,true,false,true,win(t,2825.78,2828,.59))
 const ask=win(t,2811.75,2818.52,.95)
 mark('dQ',761,513,112,t,2811.75,2813.39,ask)
 mark('dQ',1571,513,112,t,2811.75,2813.39,ask)
}
function performance(t){
 const a=E(t,3324.87,3327.08)
 const hot=Math.max(win(t,3325.97,3329.63,.61),win(t,3334.67,3344.74,1.25),win(t,3384.78,3387.91,.6))
 const leave=1-E(t,3346.4,3348.68)
 base.graph(2810)
 scope(leave,()=>{axes2(2831);scatter(2830,false,true,a,hot)})
 scatter(2830,true,false,a,hot)
 const show=1-E(t,3377.55,3379.77)
 if(t<3346.7)return
 const p=win(t,3346.63,3373.76,1.79)
 const hit=E(t,3346.32,3348.5)
 const x=X(4/7)
 along(x,Yp(bit)+16,x,727,p,V,3,.87)
 mark('dFrac',x,774,48,t,3347.12,3348.48,p)
 scope(show,()=>{
  const u=E(t,3371.74,3374.85),j=328-73*u
  mark('dBlock',1181,j+8,82,t,3349.37,3352.82)
  mark('dSim',1400,j,72,t,3352.9,3353.58)
  mark('d21',1558,j,94,t,3353.87,3356.32)
  mark('dDots',1767,j+8,67,t,3356.38,3358.3)
  mark('dBit',1264,j+216,87,t,3360.23,3362.29)
  mark('dSim',1400,j+207,72,t,3362.37,3363.4)
  mark('d9',1556,j+207,94,t,3363.49,3365.77)
  mark('dDots',1767,j+215,67,t,3365.89,3367.56)
  slant(1557,j+72,222,t,3366.09,3367.61,Y,win(t,3366,3371.45,.56))
  slant(1557,j+282,178,t,3366.09,3367.61,Y,win(t,3366,3371.45,.56))
 })
 const ret=E(t,3378.28,3380.42)
 scope(ret,()=>{axes2(2830);scatter(2830,false,true,true,hot)})
}
module.exports={init,words,digits,syn,encode,correct,bit,base,begin,scatter,performance,X,Yp,XL,YL,axes2,dot}
