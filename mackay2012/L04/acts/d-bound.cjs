// Gibbs plus Kraft. Leave both nonnegative terms on the board until the lower bound lands.
const {E,mix,win,slip,scope,paint,row,layout,mark,at,move,ink,under,along,formal,say,slant,W,C,G,Y,V,O}=require('./d-board.cjs')
const {collapsed,gibbsRow,frac,timed,aligned,braces}=require('./d-expand.cjs')
function gText(t,mini=0){
 const r=gibbsRow()
 timed(t,r.slice(0,3),[[2832.52,2832.97],[2833.00,2833.42],[2833.45,2834.08]])
 frac(t,r[3],2834.06,2835.60)
 timed(t,r.slice(4),[[2837.20,2838.52],[2838.56,2839.59]])
 say('Gibbs’ inequality',505,259,69,C,t,2840.17,2845.08)
 say('with equality only if',505,595,62,W,t,2850.16,2857.56)
 const j=row(t,505,732,94,[['Q',2857.61,2858.18],['eq',2858.62,2859.13],['P',2859.41,2860.30]],.18)
 under(t,j[0],2915.65,2919.80,C)
 under(t,j[2],2914.16,2919.80,Y)
}
function rhs(t){
 // He corrects "log Z" to "Z" at 2865. The inequality is only written after the correction.
 const u=E(t,2867.42,2869.08)
 const a=layout(1428,302,80,['Z','le','one'],.16)
 const b=layout(1428,302,80,['log','Z','le','zero'],.18)
 under(t,a[0],2865.17,2867.48,O)
 timed(t,[move(a[0],b[1],u),move(a[1],b[2],u)],[[2865.10,2865.56],[2865.62,2866.38]])
 paint(t,[{...a[2],x:mix(a[2].x,b[3].x,u),a:2866.43,b:2867.13,u:1-u}])
 paint(t,[{...b[0],a:2867.64,b:2869.28},{...b[3],a:2869.54,b:2870.43}])
 const r=row(t,1428,452,84,[['sub',2870.79,2871.24],['log',2871.29,2871.83],['Z',2871.83,2872.21],['ge',2872.36,2873.18],['zero',2873.19,2873.60]],.155)
 say('if code is UD',1428,560,54,O,t,2886.78,2892.48)
 say('with equality only if',1428,676,62,W,t,2874.12,2881.36)
 say('the code is',1266,774,62,W,t,2881.58,2883.06)
 say('complete',1579,774,68,O,t,2883.06,2886.35)
}
function nonneg(t,r){
 const p=E(t,2895.14,2897.03)
 if(t<2895.13||t>2904.73)return
 let parts=[[4,9,C,2895.16,2896.37],[10,12,O,2896.28,2897.78]]
 for(const [a,b,col,A,B] of parts){
   let x=r[a].l,y=r[b].r
   const g=E(t,A,B-.39)
   braces(t,x,y,167,col,g,1,4)
   row(t,(x+y)/2,261,61,[['ge',A+.62,B-.19],['zero',B-.13,B+.31]],.13)
 }
}
function premise(t){
 const r=collapsed()
 const u=E(t,2900.77,2904.39),w=u
 const d=layout(960,171,124,['len','ge','H'],.24)
 // Keep H where it is until the divergence has cleared its way.
 paint(t,[move(r[0],d[0],u),move(r[2],d[2],w)])
 scope(1-E(t,2899.10,2901.28),()=>paint(t,[r[1]]))
 scope(1-E(t,2899.45,2901.24),()=>{
   paint(t,r.slice(3))
   nonneg(t,r)
 })
 paint(t,[{...d[1],x:mix(r[1].x,d[1].x,u),y:mix(r[1].y,d[1].y,u),size:mix(r[1].size,d[1].size,u),a:2901.44,b:2904.29}])
 const m=win(t,2830.75,2849.84,1.4)
 scope(m,()=>{
  ink('M1154 174 C1092 289 966 263 918 341',C,3.4,E(t,2830.79,2832.32))
  along(918,341,893,382,E(t,2832.28,2832.61),C,3.4,1,18)
 })
 under(t,r[12],2861.62,2865.41,O)
 const v=win(t,2872.82,2894.27,.88)
 braces(t,r[10].l,r[12].r,174,O,E(t,2872.82,2874.01),v,4)
 // Make space for the two short braces without crossing either inequality.
 const drop=E(t,2892.90,2895.09),rise=E(t,2902.62,2907.17)
 const level=442+111*drop-40*rise,scale=1-.20*drop+.07*rise
 scope(1-E(t,2922.37,2927.49),()=>{
  slip(960,level,scale,()=>{gText(t);rhs(t)})
 })
}
function claim(t){
 row(t,960,171,124,['len','ge','H'],.24)
 say('equality iff',960,346,69,W,t,2928.00,2931.63)
 const j=row(t,960,547,105,[['ell',2932.19,2933.16],['eq',2933.48,2934.04],['log',2934.16,2936.13],['lp',2936.31,2937.90]],.205)
 say('&',703,777,75,W,t,2938.23,2939.16)
 say('complete code',1018,777,75,O,t,2939.20,2943.49)
 under(t,j.at(-1),2953.36,2956.61,Y,1.32)
 under(t,j[0],2955.20,2957.34,G)
 const u=win(t,2968.65,2992.57,1.10)
 if(u){
   under(t,j[0],2969.34,2973.93,G)
   under(t,j.at(-1),2974.17,2982.44,Y,1.33)
 }
}
function draw(t){
 if(t<2927.6)premise(t)
 else claim(t)
}
module.exports={draw,gText,claim}
