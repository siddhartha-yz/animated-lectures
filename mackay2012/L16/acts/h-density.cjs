// pp.73,75,79. Keep the two chalk matrices distinct. Use the small one
// to read off the three non-zero entries, not to claim a magnified view
// of any particular columns of the 20,000-column example.
const {c,W,C,T,Y,G,V,R,B,scope,load,mark,E,win,mix,ramp,rgb,clamp,along,fly,
       curve,line,letters,ink,slant,M,layout,paint,move,geom,local,hand,brace}=require('./ink.cjs')
const board=require('./h-board.cjs')
const {matrix,register}=require('./h-grid.cjs')
const {clause}=require('./script.cjs')
async function init(){
 await load({
   hd3:['3',Y],hdCols:[M`20{,}000`,C],hdRows:[M`10{,}000`,G],
   hdSource:[M`10{,}000`,C],hdParity:[M`10{,}000`,V]
 })
}
function compare(t){
 if(t<5524.11||t>5578.78)return
 const side=E(t,5530.65,5534.35),central=E(t,5545.87,5548.91)
 const detail=E(t,5559.36,5563.47)
 const far=side-central
 const x=1043+455*far+465*detail,y=360+21*far+42*detail
 const w=1260-556*far-603*detail,h=518-161*far-167*detail
 const left=win(t,5540.59,5544.39,.584),right=win(t,5543.94,5546.88,.516)
 const shift=E(t,5525.17,5528.92)
 const u=E(t,5546.6,5550.11)
 const label=1-E(t,5558.12,5561.55)
 scope(1-E(t,5545.16,5546.23),()=>{
   if(t>5533.49)board.generators(5353.58+(t-5533.49)*1.19,585,381,720,357,5353.58,{left,right})
   letters('low-density generator matrix codes',498,671,49,C,t,5532.16,5535.64)
 })
 scope(1-E(t,5576.38,5578.26),()=>{
   const read=t<5553.21?0:t<5568.3?11:7
   const peek=Math.max(win(t,5548.76,5550.17,.43),win(t,5555.73,5559.95,.87),win(t,5570.56,5576.73,.86))
   board.sparse(t,x,y,w,h,5525.34,{trace:1,read,peek,label:1-E(t,5560.19,5562.9)})
   letters('low-density parity-check codes',748+212*shift+466*far,827-66*shift-90*far+52*u,
     62-11*far-8*u,G,t,5524.32,5527.75,label)
   const xx=960+478*detail,yy=692-21*detail
   const size=59-9*detail
   const terms=clause(t,xx,yy,size,[['@hd3',5548.8,5549.12],['ones per column',5549.14,5550.67,W]])
   const reset=win(t,5556.08,5559.51,.602)
   if(reset>0)slant(terms[0].x,yy+57,56,t,5556.08,5556.73,Y,reset,4.53)
   const count=win(t,5571.32,5575.88,.613)
   if(count>0)slant(terms[0].x,yy+50,51,t,5571.58,5572.63,Y,count,4.81)
 })
}
function master(t){
 if(t<5562.42||t>5607.63)return
 const enter=ramp(t,5562.59,5567.34)
 const verify=E(t,5595.14,5603.08)
 scope(1-E(t,5604.46,5606.41),()=>{
   mark('hmH',108,414,71,t,5562.5,5563.4)
   mark('gEq',175,414,61,t,5563.02,5563.53)
   matrix(t,631,414,810,421,enter,verify)
   const col=clause(t,631,116,55,[['@hdCols',5566.72,5567.55],['columns',5567.38,5568.46]])
   slant(col[0].x,164,187,t,5574.21,5575.46,C,win(t,5573.93,5577.65,.83))
   const s=E(t,5594.21,5596.87)
   const x=631-74*s
   mark('hdRows',x-66,722,62,t,5568.52,5569.47)
   letters('rows',x+122,722,55,W,t,5569.39,5570.36,1-E(t,5594.72,5595.98))
   letters('constraints',x+199,722,55,G,t,5595.93,5598.02)
   ink('M 911 723 l 20 25 l 46 -68',G,7.09,E(t,5602.26,5603.41))
 })
}
function stream(t){
 if(t<5577.43||t>5628.87)return
 const up=win(t,5585.81,5589.42,.77),low=win(t,5590.92,5594.57,.69)
 const u=E(t,5605.3,5609.74),leave=E(t,5623.86,5628.84)
 const x=1302-850*u,y=455,w=287
 scope(1-leave,()=>{
   letters('transmitted',x,87,54,C,t,5577.65,5582.09)
   register(x,y,w,{source:E(t,5578.46,5586.61),parity:E(t,5589.5,5593.42),up,low})
   scope(1-E(t,5604.17,5606.72),()=>{
     for(let [i,k,text,col,a] of [[0,'hdSource','source bits',C,5582.2],[1,'hdParity','parity bits',V,5589.76]]){
       const xx=x+175,yy=y+(i-.5)*w
       scope(E(t,a,a+.64),()=>{
         c.translate(xx,yy);c.rotate(-Math.PI/2)
         brace(0,0,w-13,35,col)
       })
       mark(k,x+397,yy-44,60,t,a+.381,a+1.45)
       letters(text,x+397,yy+39,50,col,t,a+1.29,a+3.51)
     }
   })
 })
}
function draw(t){compare(t);master(t);stream(t)}
module.exports={init,draw}
