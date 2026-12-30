// L08 snapshot 9. This is the lecturer's qualitative error-rate sketch,
// no calibrated axes, fitted curve or simulated data.
const S=require('./board.cjs')
const {scope,c,E,mix,local,frame,letters,rule,load,row,layout,dot,at,line,ink,box,W,Y,C,V,T,G,B,O,R,win,clamp}=S
async function init(){
 for(const k of ['X','Y'])for(let j=0;j<4;j++)await load({['idx'+k+j]:[j===2?'\\ldots':k+'_'+['1','2','', 'N'][j],k==='X'?C:Y]})
 await load({reg1:['1',Y],reg2:['2',Y],reg3:['3',Y],f2:['f^2',V],four7:['\\tfrac47',V],n4:[String.raw`N{=}7`,V]})
}
function chart(t,rx=0){
 const x=504,y=719,w=1071,h=564,xc=1045
 const pick=rx?0:E(t,473.19,480.54)
 const begins=rx?1:E(t,447.1,451.38)
 const bottom=rx?0:E(t,475.29,487.73)
 if(!rx){
  for(let j=0;j<10;j++){
   const d=clamp((t-447.34-j*.31)/.6)
   if(!d)continue
   const left=x+14+49*j
   const hgt=(h-8)*d
   box(left,y-hgt,49,hgt,G,.136*begins)
  }
  scope(E(t,483.21,488.17),()=>{
   box(x+6,y-67,xc-x-8,59,Y,.24)
   box(xc-47,y-67,45,59,Y,.61)
  })
 }
 rule(t,x,y,x,y-h-62,424.95,426.87,W,4,1,21)
 rule(t,x,y,x+w,y,427.06,429.28,W,4,1,21)
 letters('Error',342,217,62,W,t,435.06,437.06)
 letters('rate',341,292,62,W,t,437.12,438.87)
 dot('R',x+w-24,y+77,81,t,429.8,431.5)
 const curve='M'+xc+' '+y+' Q '+(xc+85)+' 395 '+(xc+386)+' 175'
 ink(curve,R,5,E(t,456.41,457.94),rx?.45:1)
 dot('Cap',xc,795,77,t,457.86,459.16)
 if(!rx){
  rule(t,xc,y-3,xc,y-h,449.5,451.88,G,4.2)
  local(755,401,1,()=>letters('achievable',0,0,75,G,t,462.45,465.76),-.94)
  local(1421,485,1,()=>letters('non-achievable',0,0,60,R,t,465.96,470.52),-.81)
  // Copy the yellow chalk strokes in real board order: critical edge, then regions.
  rule(t,x+20,y-27,xc-8,y-27,476.71,483.7,Y,9)
  rule(t,xc-9,y-24,xc-9,y-282,484.03,487.38,Y,9)
  rule(t,x+19,y-19,x+19,175,486.22,487.12,Y,6)
  rule(t,x+19,175,xc-10,175,487.21,488.34,Y,6)
  rule(t,xc-10,175,xc-10,y-20,488.39,488.95,Y,6)
  dot('reg1',926,438,107,t,488.86,490.02)
  dot('reg2',1202,545,61,t,496.74,498.34)
  dot('reg3',1494,569,63,t,501.41,503.12)
 }
}
function draw(t){
 // Fold the solution up into the channel-rate plane.
 const scale=E(t,424.24,433.81)
 const lift=E(t,516.25,519.51)
 scope(1-lift,()=>frame(991+121*(1-scale),442+24*(1-scale)-202*lift,.86+.14*scale-.58*lift,()=>chart(t)))
 scope(1-E(t,426.3,429.92),()=>{
  for(let j=0;j<4;j++)dot('idxX'+j,1107+j*133,202,64,t,404.1+.8*j,405.1+.8*j)
  letters('N uses',1310,426,67,W,t,413.21,414.69)
  for(let j=0;j<4;j++){
   rule(t,1107+j*133,259,1107+j*133,349,405.44+.71*j,406.46+.71*j,T,3.5,1,15)
   rule(t,1107+j*133,511,1107+j*133,595,409.11+.71*j,410.1+.71*j,T,3.5,1,15)
   dot('idxY'+j,1107+j*133,651,64,t,410.11+.71*j,411.07+.71*j)
  }
 })
}
module.exports={init,draw,chart}
