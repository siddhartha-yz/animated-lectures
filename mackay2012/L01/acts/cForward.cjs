// In the board derivation P(s-hat != s) refers to ONE bit, not a word.
const {W,Y,C,G,V,scope,mix,E,win,load,mark,row,layout,paint,along,slant,hand,line,brace,ink,label}=require('./cInk.cjs')
async function init(){
 await load({
  fw:['\\text{Forward}',C],prb:'\\text{probability}',
  src:['s',C],tx:['\\boldsymbol{t}',C],dec:['\\hat{s}',G],
  mvd:['\\mathrm{MVD}',G],bsc:'\\mathrm{BSC}',r3:['R_3',G],
  flip:['f',Y],stay:['(1-f)',G],onebit:'\\text{one bit}', bin:['\\text{Binomial}',V], approximate:'\\simeq',
  po:'P(',ne:'\\neq',end:')',eq:'=',plus:'+',dot:'\\times',
  count3:['3',V],count2:['2',V],f3:['f^3',Y],f2:['f^2',Y],
  threef:['3f^2',G],minus:'-',twof:['2f^3',Y]
 })
}
function flow(t,up,leave){
 const y=304-115*up+46*win(t,2456.84,2514.39,1.7)
 const q=E(t,2436.88,2439.92),h=E(t,2441.29,2444.3)
 const x=mix(1395,960,q),v=mix(430,128,q),dy=mix(0,-46,h)
 scope((1-E(t,2455.43,2457.19)),()=>{
    row(t,x,v+dy,69,[['fw',2429.64,2432.72],['prb',2432.76,2436.79]],.29)
    slant(x,v+dy+57,596,t,2436.72,2437.36,C)
 })
 scope(1-leave,()=>{
   const from=170,to=1740
   const focus=(a,b)=>win(t,a,b,.3)
   const s=focus(2444.8,2446.7)+focus(2465.9,2467.6)+focus(2474,2475.6)
   const out=focus(2459.01,2461.45)+focus(2470.2,2472.7)
   mark('src',from,y,118+11*s,t,2442.23,2442.78)
   const active=win(t,2466.23,2468.86,.56)
   function connection(x1,x2,a,b,lo,hi){
     const ink=E(t,a,b)
     along(x1,y,x2,y,ink,W,4.5,1,18)
     along(x1,y,x2,y,E(t,lo,hi),C,5,active,18)
   }
   connection(240,530,2442.66,2443.44,2466.29,2466.9)
   mark('r3',385,y-79,78,t,2443.42,2444.84)
   mark('tx',612,y,99,t,2443.28,2443.8)
   connection(692,1022,2446.34,2447.29,2466.84,2467.53)
   mark('bsc',857,y-82,66,t,2447.24,2448.75)
   const f=win(t,2495.26,2497.94,.49)
   mark('flip',857,y+91,80+9*f,t,2449.04,2450.32)
   slant(857,y+151,73,t,2495.37,2496.34,Y,f)
   mark('mvd',1211,y,78,t,2450.95,2453.05)
   connection(1372,1646,2453.45,2454.28,2467.52,2468.32)
   mark('dec',to,y-12,118+11*out,t,2454.27,2455.53)
   slant(from,y+62,98,t,2466.06,2466.5,C,s)
   slant(to,y+62,98,t,2459.11,2459.75,G,out)
 })
}
function combinations(t){
 // Three choices of the bit that did NOT flip (same coloured factors as the
 // 011 calculation). Nothing appears here before MacKay has given 3 f²(1-f).
 const q=E(t,2572.16,2572.96),z=1-E(t,2581.12,2583.22)
 scope(z,()=>{
   const tags=[2572.91,2573.62,2574.34]
   for(let j=0;j<3;j++){
     const y=535+j*123,x=1391
     const A=tags[j],hi=win(t,2577.13+j*.75,2578.32+j*.75,.32)
     for(let i=0;i<3;i++){
       const key=i===j?'stay':'flip',xs=x+232*(i-1)
       mark(key,xs,y,55,t,A+i*.18,A+.52+i*.18)
       if(i<2)mark('dot',xs+116,y,36,t,A+.12+i*.18,A+.47+i*.18)
       if(hi&&i!==j)slant(xs,y+45,50,t,2577+j*.75,2577.36+j*.75,Y,hi)
     }
     if(j>0)mark('plus',980,y,60,t,A-.15,A+.31)
   }
   const v=E(t,2574.91,2576.45)
   ink('M 1759 475 h 24 v 349 h -24',V,4.5,v)
   if(q>0)along(1030,447,1712,447,q,V,3,.67)
 })
}
function error(t){
 const q=E(t,2482.83,2485.02),solve=E(t,2531.97,2534.35),slide=E(t,2570.03,2572.71)
 const collapse=E(t,2595.42,2598.05)
 const x=mix(mix(mix(960,728,q),370,solve),317,collapse),y=mix(mix(mix(623,556,solve),313,slide),632,collapse)
 const sz=mix(mix(108,96,solve),75,collapse)
 const seq=[['po',2457.35,2459.11],['dec',2459.16,2460.75,1,.053],['ne',2461.13,2462.13,1,.23],
   ['src',2462.19,2463.45,1,.22],['end',2463.42,2463.97,1,.063]]
 const parts=row(t,x,y,sz,seq)

 const bit=1-E(t,2530.54,2532.04)
 mark('onebit',x,y+128,56,t,2464.35,2466.22,bit)
 const ask=win(t,2497.9,2502.82,.65)
 slant(x,y+72,451,t,2498.25,2500.64,Y,ask)

 scope(1-E(t,2530.86,2533.73),()=>{
   mark('bin',731,416,62,t,2514.58,2515.36)
   label('distribution',1039,415,58,W,E(t,2514.25,2515.31))
 })
 const right=parts.at(-1).r,eqx=right+91
 scope(1-E(t,2594.26,2596.04),()=>{
   // He adds the equals sign after the original discussion intertitle.
   mark('eq',eqx,y,91,t,2483.18,2484.06)

   const a=849,b=1391
   const writeTag=(k,x,a0,b0)=>{
     mark(k,x-61,y-226,63,t,a0,a0+.5)
     hand('flips',x+31,y-231,.61,t,a0+.43,b0,V)
     along(x,y-170,x,y-93,E(t,b0,b0+.54),V,3.8,1,15)
   }
   writeTag('count3',a,2540.13,2542.01)
   writeTag('count2',b,2545.58,2548.31)
   mark('f3',a,y-3,105,t,2538.88,2540.18)
   mark('plus',1001,y,90,t,2550.04,2550.56)
   const group=row(t,b,y,100,[['count3',2562.62,2563.3],['f2',2563.48,2565.06],['stay',2565.10,2566.77]],.054)

   slant(b,y+84,556,t,2553.34,2554.04,Y,1,4.4)
   slant(b+5,y+99,553,t,2554.09,2554.61,Y,1-slide,3)
   if(t>2570)combinations(t)
   const {x:x3}=group[0]
   slant(x3,y+54,68,t,2574.77,2575.25,V,win(t,2574.83,2577.02,.34),6)
 })
 // Down one line. Preserve the leading term and carry it into the chart comparison.
 const ly=mix(591,749,collapse),lx=mix(eqx,135,collapse)
 mark('approximate',lx,ly,91,t,2584.57,2585.11,1-E(t,2590.83,2591.08))
 mark('eq',lx,ly,mix(91,69,collapse),t,2591.06,2591.32)
 const line2=row(t,mix(eqx+156,208,collapse),ly,mix(104,67,collapse),[
    ['threef',2585.27,2587.79],['minus',2588.96,2589.65],['twof',2589.66,2591.37]
 ],.26,0)
 const {x:ux,w:uw}=line2[0]
 slant(ux,ly+mix(83,50,collapse),uw+14,t,2592.05,2593.66,G,1-E(t,2608.28,2609.78),5)

}
function draw(t){
 if(t<2540.26)flow(t,E(t,2512.91,2515.63),E(t,2538.19,2540.19))
 if(t>=2457.29)scope(1-E(t,2640.14,2643.41),()=>error(t))
}
module.exports={init,draw}
