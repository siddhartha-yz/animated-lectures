// pp.39,42. Keep a separate chalk position for every run through DJCM.
// The line is a freehand conjecture, not an interpolated classification rule.
const {c,W,C,T,Y,G,V,R,B,E,scope,win,pulse,mix,ramp,clamp,rgb,along,fly,ink,slant,mark,row,letters,
  load,M,local,disk,ring,box}=require('./ink.cjs')
const {mem,col,pixels,pt,dot,diff,silver}=require('./pixels.cjs')
const {runs,keys,result}=require('./d-live.cjs')
const {state}=require('./c-state.cjs')
const {clause}=require('./script.cjs')
const {view}=require('./c-live.cjs')
async function init(){
 const pack={dgOK:[M`\frac{1}{16}`,R],dgTwo:[M`\frac{2}{16}`,R]}
 for(let p of [0,5,8,15,17,29])pack['dg'+p]=[p+M`\%`,W]
 await load(pack)
}
const left=233,right=1107
const y3=160,y4=328,y5=543,y6=757
const y=(n,j=0)=>[0,0,0,y3,y4,y5,y6][n]+(j-(n-1)/2)*[0,0,0,39,40,34,34][n]
const dx=[299,426,608,788,962,1044]
const form=(j,k)=>dx[j]+(k-1.5)*36
function wavy(t){
 const z=E(t,2578.14,2580.73)
 ink('M 1024 87 q -12 5 0 11 t 0 11 t 0 11 t 0 11 t 0 11 t 0 11 t 0 11 t 0 11 t 0 11 t 0 11 t 0 11 t 0 11',G,3.63,z)
}
function board(t){
 // The camera stays on the damaged-weight table while the chalk from the
 // adjacent board is heard.  The lecturer returns with both axes already drawn.
 along(left,861,left,82,E(t,2536.27,2538.16),W,3.74)
 along(left,82,right,82,E(t,2538.25,2539.97),W,3.74)
 letters('Noise',124,49,46,W,t,2540.59,2542.25)
 mark('dg0',dx[0],45,44,t,2542.98,2544.35)
 mark('dg15',dx[3],45,44,t,2545.72,2547.98)
 mark('dg29',dx[5],45,44,t,2574.99,2577.32)
 mark('dg5',dx[1],45,44,t,2688.02,2690.12)
 mark('dg8',dx[2],45,44,t,2743.89,2745.57)
 mark('dg17',908,45,44,t,2912.19,2914.87)
 const times=[[2551.41,2551.99,2552.55],[2553.82,2554.51,2555.19,2555.75],
   [2965.02,2965.47,2965.92,2966.4,2966.92],[]]
 for(let n=3;n<=6;n++){
   if(n>3){
    const a=[2557.49,2559.86,2561.91][n-4]
    row(t,116,y(n,(n-1)/2),44,[['hN',a,a+.535],['hbEq',a+.541,a+.915],['dmN'+n,a+.941,a+1.49]],.151)
   }
   for(let [i,a] of times[n-3].entries())mark(keys[i],194,y(n,i),34.5,t,a,a+.487)
 }
 wavy(t)
 for(let i=0;i<6;i++){
  const u=[317,461,589,684,831,970][i],a=2581.57+.311*i
  result(t,u,y3,1.097,a,true)
 }
}
const moment=[
 [2683.27,2683.65,2684.09,2684.41],
 [2713.49,2713.93,2714.31,2714.72],
 [2727.07,2727.47,2727.82,2728.16],
 [2737.03,2737.41,2737.8,2738.21],
 [2755.61,2756.1,2756.51,2756.91],
 [2767.07,2767.51,2767.9,2768.31],
 [2802.74,2803.15,2803.5,2803.84],
 [2827.31,2827.81,2828.25,2828.66],
 [2843.25,2843.73,2871.45,2871.82],
 [2883.13,2883.5,2883.81,2884.11],
 [2884.48,2884.79,2885.16,2885.69],
 [2894.3,2894.57,2894.93,2895.31],
]
function tally(t){
 if(t<2669)return
 for(let i=0;i<4;i++)result(t,dx[0],y(4,i),.773,2669.5+i*.406,true)
 for(let r=0;r<12;r++){
  const col=1+Math.floor(r/4),u=form(col,r%4)
  if(t<moment[r][0])break
  for(let i=0;i<4;i++){
    const q=runs[13+4*r+i],v=y(4,i),a=moment[r][i]
    const hi=col===2&&r===6&&i===3?win(t,2829.26,2833.93,.7):
      col===3&&q.wrong.length?win(t,2897.05,2900.92,.65):0
    result(t,u,v,.698+hi*.111,a,!q.wrong.length)
  }
 }
 // Arrow from 5% after the first block of four ticks.
 fly([[429,94],[451,163],[381,186],[384,237]],E(t,2690.43,2691.48),silver,3.18,13)
 // His two curls for the M result below the 8% column.
 const a=form(2,2),b=y(4,3)
 fly([[a+13,b+6],[a+35,b+33],[a+26,b+36],[a+3,b+52]],E(t,2804.42,2805.03),Y,2.97,12)
 ink('M '+(a-36)+' '+(b+51)+' q 6 -14 12 0 t12 0 t12 0 t12 0',Y,3.51,E(t,2805,2806.41))
 ink('M '+(a-30)+' '+(b+59)+' C '+(a-73)+' '+(b+28)+' '+(a+52)+' '+(b+21)+' '+(a+11)+' '+(b+60)+
    ' q -21 16 -42 0',W,2.76,E(t,2806.49,2807.32))
 // The first J in the three-flip block gets its curls only at 2859.
 for(let j=0;j<3;j++){
   const x=form(3,0)-29+j*12,A=2859.71+j*.312
   ink('M '+x+' '+(y(4,1)+18)+' q 3 -9 6 0 t 6 0',Y,3.14,E(t,A,A+.347))
 }
 // At 2919 the lecturer erases the bottom part of his *arrow* and redirects
 // it to an open column, then writes just the two crosses for J and C.
 const bend=1-E(t,2919.37,2920.41)
 ink('M908 89 q -26 44 -4 91',silver,3.27,E(t,2915.11,2915.76))
 fly([[904,180],[901,195],[885,215],[885,237]],E(t,2915.71,2916.63),silver,3.27,14,bend)
 fly([[904,180],[907,205],[956,195],[965,244]],E(t,2920.42,2922.34),silver,3.27,14)
 for(let j=1;j<=2;j++)result(t,dx[4],y(4,j),.749,2923.79+.452*(j-1),false)
 // Tentative boundary. Preserve room for the actual marks to either side.
 ink('M1024 217 Q 1017 231 997 253 Q 971 277 943 289 q -8 9 -8 21 Q 920 347 896 388 q -7 15 -28 27'+
     ' Q 846 422 835 438',G,4.05,E(t,2930.67,2932.94))
}
function five(t){
 if(t<2974.5)return
 for(let i=0;i<5;i++)result(t,dx[0],y(5,i),.655,2975.03+i*.397,true)
 ink('M 750 39 C 749 -1 844 3 842 44 C835 80 740 86 735 41 C733 14 758 10 776 10',Y,3.16,E(t,2986.64,2988.31))
 // Direct chalk line from the 15% heading to the next experiment.
 ink('M 770 81 C 757 143 691 199 698 248 Q 702 331 704 387 Q 699 451 727 488',W,3.11,E(t,2988.92,2991.59))
 ink('M 758 456 C 652 424 655 655 772 654 C 918 658 925 411 759 458',W,3.48,E(t,2991.58,2993.83))
 mark('lcQm',751,y5,50,t,2992.66,2993.8)
 for(let i=0;i<5;i++){
   const b=[3014.35,3015.71,3016.15,3016.7,3017.77][i]
   result(t,790,y(5,i),.665,b,i>0&&i<4)
   result(t,829,y(5,i),.656,3050.62+i*.457,true)
 }
 ink('M 835 437 q -41 9 -88 22 q -28 5 -37 38 Q 709 554 694 600 q -21 8 -39 36',G,4.12,E(t,3019.78,3022.55))
}
function erase(t){
 if(t<2520.43||t>2597.36)return
 const grow=win(t,2520.43,2535.51,1.67)
 scope(grow,()=>{
   const walk=E(t,2525.79,2529.44)
   const x=1532-227*walk,sz=.541+.293*walk
   c.save()
   const wipe=E(t,2530.24,2535.05)
   c.beginPath();c.rect(788+1034*wipe,0,1034*(1-wipe),889);c.clip()
   state(2115,x,440,sz)
   c.restore()
 })
 const travel=E(t,2534.79,2538.49)
 for(let j=0;j<3;j++){
   const a=2525.96+.352*j,hide=1-E(t,2594.31+j*.31,2595.64+j*.31)
   const X=mix(216+j*229,1498,travel),Y=mix(454,182+j*261,travel)
   const s=36-1.5*travel-10.2*Math.sin(travel*Math.PI)
   const hot=win(t,2551.41+j*.57,2552.27+j*.57,.291)
   pixels(mem[j],X,Y,s+hot*2.5,col[j],{p:ramp(t,a,a+1.22),alpha:hide})
   mark(keys[j],X+192,Y,65,t,2551.41+j*.61,2551.97+j*.61,hide)
 }
}
function frame(t){
 if(t<2597.35)erase(t)
 if(t<2535.19)return
 const alpha=(1-E(t,2591.11,2593.36)+E(t,2658.93,2660.61))*
    (1-E(t,2938.95,2940.92)+E(t,2959.11,2960.61))
 scope(alpha,()=>{board(t);tally(t);five(t)})
}
module.exports={init,frame,board,tally,five,dx,y,y3,y4,y5,y6}
