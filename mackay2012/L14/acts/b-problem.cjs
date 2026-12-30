const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
const F=require('./b-field.cjs'),M=require('./b-mesh.cjs')
async function init(){
 await load({bmu:[math`\mu`,C],bsigma:[math`\sigma`,Y],bvar:[math`\sigma^2`,Y],bsep:',',bparR:')',bN:math`\mathcal N(`,bdata:[math`\{x\}_{1}^{N}`,V],
  bpost:[math`P(`,R],bcond:[math`\mid`,R],bclose:[')',R],bxx:[math`\{x\}`,V],bbeta:math`\beta=1.4`,bxi:[math`\bar{x}`,C]})
}
function preview(t){
 const move=E(t,904.46,909.4),leave=E(t,922.48,927.36)
 const wt=E(t,892.05,894.28)*(1-leave)
 const z=F.graph(197,654,688,527)
 scope(wt,()=>{
  frame(960+move*417+467*E(t,919.83,924.69),440-13*move,1+.117*move-.405*E(t,919.83,924.69),()=>{
   F.grid(t,z,892.04,45)
   F.red(t,z,893.18,.27,1.54,4.9)
   scope(E(t,894.67,896.87),()=>F.green(1229,z,4.15))
   F.arrows(t,z,897.16,3.4)
   letters('Inferring mu and sigma',537,815,55,W,t,894.03,897.44)
  })
 })
 scope((1-E(t,902.66,906.42))*E(t,893.63,894.59),()=>{
  const p=M.camera(1399,410,526,.478+.121*E(t,893.41,905.66),.489,.91)
  M.axis(t,p,892.67,false,2.2,B,.72)
  M.mesh(p,1.4,23,2.16,E(t,893.35,896.58))
  M.axis(t,p,892.66,true,2.73,B,.96)
  letters('Two coupled spins',1399,815,55,W,t,896.47,898.82)
 })
}
function model(t){
 const xi=960,up=E(t,935.81,939.81)
 const y=378-187*up
 const r=row(t,xi-218,y,97,[['bN',924,925.88],['bmu',927.35,928.87,.034],['bsep',928.91,929.18,.08],['bvar',929.14,930.94,.19],['bparR',930.55,931.43,.035]],.12)
 rule(t,r[4].r+58,y,1131,y,931.26,932.43,W,4.9,1,20)
 dot('bdata',1299,y,96,t,932.34,935.35)
 const x=960
 const b=E(t,935.83,938.35)
 if(b>0){
  ink('M 608 384 L 608 525 L 1312 525 L 1312 384 Z',V,3.9,b)
  for(let [j,v] of F.values.entries()){
   const xx=x+(v-1)*254,yy=456
   const a=938.28+j*.46
   rule(t,xx-12,yy-12,xx+12,yy+12,a,a+.29,V,4.65)
   rule(t,xx+12,yy-12,xx-12,yy+12,a+.17,a+.48,V,4.65)
  }
 }
 const p=row(t,511,719,77,[['akP',946.51,947.97],['aEq',948.26,949.02,.26]],.1)
 letters('inference of',892,719,77,W,t,949.82,953.29)
 row(t,1260,722,82,[['bmu',953.2,954.09],['bsep',954.12,954.4,.11],['bvar',954.45,956.27,.18]])
}
function draw(t){
 if(t<925)preview(t)
 if(t>923.95)scope(1-E(t,965.96,970.12),()=>{
  const p=E(t,957.51,961.12)
  frame(960+398*p,440-192*p,1-.34*p,()=>model(t))
 })
}
module.exports={init,draw}
