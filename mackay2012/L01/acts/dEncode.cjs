// Original chalk Venn positions and codeword layout shared with the approved extract.
// The index name moves straight to the corresponding slot. Its algebra stays systematic.
const {c,W,K,Y,C,G,V,B,T,R,E,mix,scope,win,load,mark,at,row,paint,layout,label,disk,ring,box,line,arrow,stroke,brace,along,slant,ink,rgb,pulse,tex,write,arc,hand}=require('./cInk.cjs')
const {words,digits,syn,encode}=require('./dPlot.cjs')
const centres=[[1388,289],[1540,553],[1236,553]],rad=243
const pos=[[1258,391],[1518,391],[1388,465],[1388,614],[1388,190],[1623,606],[1153,606]]
const orig=[C,B,T],loc=i=>311+i*76+(i>=4?32:0)
const tx=encode('1000'),other=encode('1110')
const circles=(t,a,b,u,accent,colour=G)=>{
 for(let j=0;j<3;j++){
  const step=[0,2,1][j],m=E(t,a+(b-a)*step/3,a+(b-a)*(step+1)/3)
  if(m>0){
   const hue=rgb(orig[j],colour,accent[j])
   disk(...centres[j],rad,hue,m*u*(.083+.114*accent[j]))
  }
 }
 for(let j of [0,2,1]){
  const step=[0,2,1][j],m=E(t,a+(b-a)*step/3,a+(b-a)*(step+1)/3)
  if(m>0)ring(...centres[j],rad,rgb(orig[j],colour,accent[j]),4.8+3*accent[j],u,m)
 }
}
async function init(){
 const vars={}
 for(let i of digits)vars['dm'+i]=[(i<4?'s':'t')+'_{'+(i+1)+'}',i<4?C:V]
 await load({...vars,
 dLP:'(',dRP:')',dSeven:['7',V],dFour:['4',C],dComma:',',dWord:'\\text{Hamming code}',
 dEven:['\\text{even}',G],dTS:['\\boldsymbol t(\\boldsymbol s)',C],
 dDec:['\\text{Decoder}',W],dFew:['\\text{fewest flips}',Y],
 dLike:['P(\\boldsymbol r\\mid\\boldsymbol s)',Y],
 dPrior:['P(\\boldsymbol s)',V],dNorm:['P(\\boldsymbol r)',C],
 dPost:['P(\\boldsymbol s\\mid\\boldsymbol r)',G],
 dWhy:['\\text{likelihood}',Y],dFlip:['\\text{flips}',Y],dOr:['?',Y]})
}
function lab(k,y,t,a=-2,b=-1,u=1){
 write(k,143,y-(k.endsWith('cap')?10:0),86,t,a,b,u)
 write('eq',219,y,79,t,a+.20,b+.2,u)
}
function name(t){
 const u=E(t,2842.19,2844.91)
 const x=1418-960*u
 const parts=layout(x,382-146*u,82,[['dLP',2825.99,2826.38],['dSeven',2826.27,2827.27],['dComma',2827.24,2827.5],['dFour',2827.53,2828.18],['dRP',2828.14,2828.47],['dWord',2828.46,2834.35,1,.27]],.045)
 const four=parts[3],seven=parts[1],clear=E(t,2847.2,2848.38)
 const s=E(t,2847.88,2850.34),v=E(t,2848.21,2852.53)
 scope(1-clear,()=>{
   paint(t,parts.filter(o=>o!==four&&o!==seven))
   slant(x,459-146*u,726,t,2843.65,2845.28,Y)
 })
 // The 4 and 7 in the name become lengths. They never stand for a repeated bit.
 at('dFour',mix(four.x,424,s),mix(four.y,133,s),82-9*s,t,four.a,four.b,1-E(t,2880.1,2882.8))
 at('dSeven',mix(seven.x,554,Math.sqrt(v)),mix(seven.y,653,v)+41*Math.sin(Math.PI*v),82-9*v,t,seven.a,seven.b,1-E(t,2880.1,2882.8))
}
function index(t){
 name(t)
 const clear=1-E(t,2880.07,2882.33)
 const q=[0,1,2].map(j=>win(t,2876.02+j*.82,2877.66+j*.82,.36))
 if(t<2880.40)circles(t,2844.86,2848.38,1,q)
 scope(clear,()=>{
  lab('s',267,t,2850.32,2851.05)
  lab('t',490,t,2852.64,2854.48)
  along(144,319,144,418,E(t,2851.16,2852.58),C,4,1,14)
  const l=E(t,2849.42,2851.10),m=E(t,2853.05,2854.85)
  if(l>0)brace(424,208,302*l,-27,C,l)
  if(m>0)brace(554,553,566*m,31,V,m)
  const par=win(t,2857.63,2861.89,.65)
  for(const i of digits){
   const x=loc(i)
   if(i<4)along(x-25,318,x+25,318,E(t,2849.6+.22*i,2850.53+.22*i),C,4,1)
   along(x-25,538,x+25,538,E(t,2852.98+.2*i,2853.71+.2*i),i<4?C:V,i<4?4:4+3*par,1)
   const a=[2861.72,2862.80,2863.92,2865.04,2871.83,2873.14,2874.78][i]
   if(i<4)mark('dm'+i,x,264,69,t,a-.01,a+.58)
   mark('dm'+i,x,485,69,t,a+.25,a+.97)
   mark('dm'+i,...pos[i],72,t,a,a+.82)
  }
  mark('dEven',555,391,58,t,2876.55,2878.96)
 })
}
// The old diagram remains a thin guide for the second pass of the chalk.
function redraw(t,a,b,u=1){
 for(const j of [0,2,1]){
   const n=[0,2,1][j],q=E(t,a+n*(b-a)/3,a+(n+1)*(b-a)/3)
   ring(...centres[j],rad,W,6.2,q>0?u:0,q)
 }
}
function digitsInRow(t,bits,y,fs,clock,k=0,hot=()=>0){
 for(let i=0;i<clock.length;i++){
  const j=i+k,x=loc(j),v=clock[i],tone=j<4?'w':'v'
  write(tone+bits[j],x,y,fs,t,v,v+.42)
  tex('y'+bits[j],x,y,fs,hot(j)*E(t,v,v+.42))
 }
}
function example(t,n){
 const bits=n?other:tx
 const starts=n?[2932.19,2933.37,2934.24,2935.01,2938.96,2942.68,2944.75]:[2897.66,2898.62,2899.55,2900.61,2907.51,2911.21,2912.85]
 const ends=n?[2941.05,2943.46,2946.19]:[2911,2912.73,2914.26]
 const levels=n?[2935.91,2941.18,2943.52]:[2902.02,2910.94,2912.66]
 const q=levels.map((u,j)=>win(t,u,ends[j],.40))
 const read=n?[2950.39,2951.06,2951.74]:[2915.74,2916.39,2917.02]
 const hi=i=>i>=4?win(t,read[i-4]-.38,read[i-4]+.81,.33):0
 const begin=n?2924.09:2880.41
 const lift=n?0:E(t,2922.42,2925.83)
 const take=n?1:1-E(t,2922.95,2924.02)
 const ys=n?504:mix(204,115,lift),yt=n?700:mix(393,280,lift)
 const ask=n?[2928.70,2929.29,2929.81,2930.30]:[2885.85,2886.48,2887.13,2887.93]
 const out=n?[2947.58,2948.07,2948.60,2949.08]:[2890.43,2890.98,2891.65,2892.31]
 // Keep both completed examples visible at the end.
 lab('s',ys,t,n?2927.77:2883.94,n?2928.52:2885.17)
 digitsInRow(t,bits,ys,97,ask)
 along(144,ys+49,144,yt-68,E(t,n?2930.69:2888.75,n?2931.87:2889.60),C,4,1,14)
 lab('t',yt,t,n?2946.28:2889.40,n?2947.23:2890.53)
 digitsInRow(t,bits,yt,99,out)
 digitsInRow(t,bits,yt,99,read,4,hi)
 const bracket=n?win(t,2949.26,2956.73,.64):win(t,2892.7,2923.24,1.21)
 if(bracket>0)brace(723,yt-64,222*bracket,-24,V,bracket)
 const oldLine=n?0:win(t,2892.8,2918.48,.43)
 if(oldLine)for(let i=4;i<7;i++)line(loc(i)-26,yt+49,loc(i)+26,yt+49,V,3.3,oldLine*(1-E(t,read[i-4],read[i-4]+.35)))
 if(n&&t<2924.02)return
 if(!n&&t>=2924.02)return
 const visible=1
 circles(t,-1,0,visible,q)
 redraw(t,begin,n?2928.21:2883.41,n?1-E(t,2928.64,2930.88):1-E(t,2884.33,2886.11))
 for(const i of digits){
  const [x,y]=pos[i],v=starts[i]
  const count=Math.max(hi(i),...q.map((u,j)=>words[j].includes(i)&&bits[i]==='1'?u:0))
  const fs=100+7*count
  write((i<4?'w':'v')+bits[i],x,y,fs,t,v,v+(i<4?.49:.56),take)
  tex('y'+bits[i],x,y,fs,E(t,v,v+.56)*count*take)
 }
}
function decode(t){
 // The lecturer first says s, then corrects himself to the actual comparison t(s) against r.
 // Clear t(s) and r in place before lifting the label into that space.
 const compare=1-E(t,2992.8,2996.8)
 const rise=E(t,2996.8,3001.21)
 const end=1-E(t,3025.02,3027.07)
 scope(end,()=>{
  const x=1380,y=263
  const p=E(t,2966.62,2970.07)
  write('r',1066,y,96,t,2961.26,2962.69)
  along(1128,y,1216,y,E(t,2962.47,2963.87),W,4,1,15)
  mark('dDec',x,y,73,t,2963.05,2966.54)
  along(1541,y,1642,y,E(t,2969.81,2972.63),W,4,1,15)
  write('scap',1731,y-11,96,t,2972.81,2975.45)
  ink('M 1212 198 V 181 H 1544 V 198 M 1212 327 V 343 H 1544 V 327',C,3.7,p)
  scope(compare,()=>{
   mark('dTS',1380,477,90,t,2977.64,2982.88)
   write('r',1380,758,89,t,2983.21,2984.51)
   along(1309,544,1309,693,E(t,2984.35,2986.37),Y,4,1,14)
   along(1276,693,1276,544,E(t,2984.36,2986.38),Y,4,1,14)
  })
  mark('dFew',mix(1515,1380,rise),mix(617,496,rise),59+14*rise,t,2984.52,2987.53)
  slant(1380,560,385,t,3017.25,3020.13,Y)
 })
 scope(1-E(t,3070.89,3073.49),()=>{
  const s=76,x=656,y=410
  mark('dPost',221,y,s,t,3007.24,3009.34)
  write('eq',407,y,s,t,3009.30,3009.81)
  const pair=row(t,x+15,y-.82*s,s,[['dLike',3009.71,3011.16],['dPrior',3011.09,3012.16]],.18)
  along(pair[0].l-6,y,pair[1].r+5,y,E(t,3012.18,3012.89),W,4.5)
  at('dNorm',x+15,y+.86*s,s,t,3012.65,3014.02)
  const hint=E(t,3014.04,3015.55)
  if(hint>0)brace(pair[0].x,y-117,(pair[0].w+4)*hint,-33,Y,hint)
  mark('dWhy',pair[0].x,203,55,t,3014.82,3016.57)
  const u=E(t,3028.34,3030.87)
  mark('dFew',477,646,66,t,3028.41,3030.92)
  if(u>0)ink('M 386 691 Q 474 698 562 690',Y,3.8,u)
 })
 if(t>=3026.7){
  const q=[0,1,2].map(j=>Math.max(win(t,3057.54+j*1.08,3059.25+j*1.08,.45),win(t,3064.62+1.33*j,3066.54+1.33*j,.57)))
  circles(t,3027.06,3030.2,1,q,Y)
  for(const i of digits){
   const a=[3037.37,3039.14,3040.71,3042.68,3044.26,3046.21,3047.88][i]
   write('index'+i,...pos[i],72,t,a,a+.89)
  }
 }
 if(t>=3072.74){
  const u=E(t,3072.85,3075.85)
  scope(u,()=>{
   lab('s',204,t);lab('t',393,t)
   for(const i of digits){
    if(i<4)tex('w'+tx[i],loc(i),204,97)
    tex((i<4?'w':'v')+tx[i],loc(i),393,99)
   }
   arrow(144,253,144,323,C,4,1,14)
  })
 }
}
function draw(t){
 if(t<2883.05)index(t)
 // A completely erased board must never return to the unclipped pass.
 const wipeEnd=2992.21+3*3
 if(t>=2880.4&&t<wipeEnd){
  // In the gap before a second example, keep the same circles in position.
  const ctxEnd=1-E(t,2957.86,2961.42)
  const keep=t>2957.86
  const left=fn=>{
    if(!keep){fn();return}
    c.save();c.beginPath()
    // Each sweep erases one band of chalk as the lecturer changes boards.
    for(let j=0;j<4;j++){
      const u=E(t,2987.9+3*j,2992.21+3*j)
      c.rect(0,j*214,940*(1-u),214)
    }
    c.clip();fn();c.restore()
  }
  const right=fn=>{
    if(!keep||!ctxEnd)return
    scope(ctxEnd,()=>{c.beginPath();c.rect(930,0,990,890);c.clip();fn()})
  }
  const go=()=>{example(t,0);if(t>2923.22)example(t,1)}
  left(go);right(go)
 }
 if(t>=2959.75&&t<3076.5)decode(t)
}
module.exports={init,draw,loc,centres,orig,pos,rad,circles,tx,other,lab}
