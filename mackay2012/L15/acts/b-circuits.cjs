'use strict'
// The two wiring diagrams follow the actual board (pp. 22–23).
// The lines go on first. He adds most arrow heads AFTER connecting
// two layers (986–993). The central unit feeds the top hidden unit.
const {c,E,enter,win,scope,mix,local,ink,line,disk,ring,at,math,load,underline,letters,rule,arrowPath,curve,tip,box,clamp,W,C,G,Y,L,B,O}=require('./ink.cjs')
const {brain}=require('./a-brain.cjs')
async function init(){
 const d={'bn.x1':[math`x_1`,C],'bn.x2':[math`x_2`,C],
 'bn.xI':[math`x_I`,C],'bn.dots':[math`\vdots`,C],'bn.y':['y',Y]}
 await load(d)
}
function unit(t,x,y,r,col,a,b,sw=6){
 const p=E(t,a,b)
 if(p<.0001)return
 disk(x,y,r-1,'#000')
 ring(x,y,r,col,sw,1,p)
 const d=E(p,.57,1)
 if(d>.0001)disk(x,y,.48*r*d,col)
}
function pdp(t){
 const f=E(t,920.66,928.72)
 const g=E(t,938.94,944.84)
 const x=960+282*g
 const y=mix(326,560,f)-21*g
 const w=682-87*f
 // Let the two sides of the brain and their individual outlines fade
 // as a single layer, then put down the first unit on the vacated spot.
 if(g<1){
  brain(t,x,y,w,900.31,911.22)
  if(g>0)box(x-w*.53,y-w*.411,w*1.06,w*.829,'#000',g)
 }
 letters('Storing and recalling memories',960,739,75,C,t,905.01,909.53,1-E(t,920.57,924.27))
 if(t<926.86)return
 const a=1-E(t,960.71,966.37)
 const b=E(t,937.31,943.73)
 local(960,mix(170,144,b),mix(1,.887,b),()=>{
   letters('Parallel',-520,0,99,C,t,926.93,929.56,a)
   letters('Distributed',-36,0,99,G,t,929.86,933.07,a)
   letters('Processing',541,0,99,W,t,933.23,936.12,a)
   underline(t,0,86,1617,936.13,937.41,W,4.82,a)
 })
}
function single(t,x,y,s,opacity=1){
 if(t<944.43||opacity<.001)return
 scope(opacity,()=>local(x,y,s,()=>{
  // Keep canvas coordinates in the same positive range as prep().
  c.translate(-960,-487)
  const X=1141,Y0=469
  unit(t,X,Y0,92,G,944.45,945.34,8.1)
  for(const [i,[u,v,y1,k,start,end]] of [
    [807,302,434,'bn.x1',955.62,956.99],
    [807,454,472,'bn.x2',957.13,957.95],
    [807,675,515,'bn.xI',958.39,959.22]
  ].entries()){
    const y=i===0?301:i===1?454:662
    const a=[945.47,945.87,946.28][i]
    rule(t,u,v,X-Math.sqrt(92**2-(y1-Y0)**2),y1,a,a+.63,W,5.95)
    at(k,717,y,86,t,start,end)
  }
  at('bn.dots',714,555,69,t,957.83,958.47)
  rule(t,1235,Y0,1533,Y0,947.04,948.48,W,6,1,21)
  at('bn.y',1622,Y0,99,t,959.43,960.39)
  letters('Single',375,415,87,G,t,949.45,951.36)
  letters('neuron',376,530,87,G,t,951.51,953.71)
 }))
}
function arrowMark(p,q,t,a,b,sz=15,u=.59){
 const dx=q[0]-p[0],dy=q[1]-p[1]
 const ang=Math.atan2(dy,dx)
 local(p[0]+u*dx,p[1]+u*dy,sz/15,()=>{
   rule(t,-12,-11,3,0,a,mix(a,b,.57),W,4.22)
   rule(t,3,0,-12,11,mix(a,b,.54),b,W,4.22)
 },ang)
}
function forwards(t){
 if(t<=972.77)return
 letters('feedforward',-263,0,74,C,t,972.85,976.74)
 const cells=[[-248,-154],[-248,0],[-248,154],[0,-80],[0,80],[241,0]]
 const colors=[C,C,C,G,G,Y]
 const edges=[[-361,-210,0],[-356,-74,0],[-361,-111,2],[-358,-31,1],[-355,62,1],[-346,84,2],[-333,233,2],[0,3],[0,4],[1,3],[2,3],[2,4],[3,5],[4,5],[5,373,-35]]
 const first=[978.92,979.63,979.95,980.51,980.85,981.37,981.87,983.09,991.04,983.58,984.19,991.74,993,993.64,994.75]
 const heads=[989.88,989.23,989,988.71,988.47,988.14,987.76,989.94,991.45,986.61,986.96,992.17,993.81,994.37,995.15]
 const hot=[1004.31,1005.75,1007.42].map(a=>win(t,a,a+1.74,.45))
 local(391,-4,1.184,()=>{
   for(const [i,[u,v,j]] of edges.entries()){
    const [x,y]=u<0?[u,v]:cells[u]
    const [X,Y0]=u<0?cells[j]:j===undefined?cells[v]:[v,j]
    const d=Math.hypot(Y0-y,X-x),dx=(X-x)/d,dy=(Y0-y)/d
    const l=u<0?0:30.9,r=u>=0&&j!==undefined?0:32
    const p=[x+dx*l,y+dy*l],q=[X-dx*r,Y0-dy*r]
    const t0=first[i],t1=t0+(i===14?.97:.54)
    rule(t,...p,...q,t0,t1,W,4.12,1,i===14?13.04:0)
    if(i<14)arrowMark(p,q,t,heads[i],heads[i]+.364,i<7?11.5:15.17,[.49,.68,.824,.83,.26,.61,.58,.49,.317,.32,.364,.54][i])
   }
   for(let i=0;i<6;i++){
    const a=[979.13,980.24,981.47,982.26,985.51,994.07][i]
    const b=i<3?0:i<5?1:2
    const r=hot[b]
    unit(t,...cells[i],29,colors[i],a,a+.66,6.24)
    if(r>.001)disk(...cells[i],23.61,colors[i],r)
   }
 })
}
// p.23 has two arcs from the upper-right unit back to the
// upper-left one. Do not replace the drawing with a complete graph.
const arcs=[
 [[151,245],[192,96],[357,-17],[533,72]],
 [[523,116],[385,79],[288,147],[204,247]],
 [[528,185],[450,322],[313,196],[246,277]],
 [[549,198],[434,417],[339,327],[172,534]],
 [[199,754],[344,468],[295,313],[484,248]],
 [[553,212],[513,294],[552,330],[623,418]],
 [[537,211],[385,459],[545,535],[507,714]],
 [[198,774],[289,677],[335,648],[431,777]],
 [[216,728],[339,561],[477,499],[611,469]],
 [[172,770],[214,717],[153,658],[131,635]],
 [[92,509],[76,451],[94,389],[117,374]],
 [[215,739],[432,599],[337,446],[223,332]]
]
function feedback(t){
 if(t<1010.74)return
 letters('feedback',-235,0,76,L,t,1010.74,1015.25)
 const units=[[175,326],[109,574],[153,818],[577,141],[666,454],[492,803]]
 local(348,0,.403,()=>{
   c.translate(-384,-452)
   for(const [i,pos] of units.entries()){
    const a=1015.68+i*.524
    unit(t,...pos,52.2,L,a,a+.69,11.94)
   }
   for(const [i,q] of arcs.entries()){
    const a=1019.21+i*.962
    arrowPath(t,q,a,a+1.36,W,7.55,31)
   }
 })
}
function compare(t){
 const q=E(t,1008.54,1015.77),v=E(t,1042.45,1048.25),z=E(t,1067.35,1077.93)
 const center=760+476*v
 const s=mix(1.247,.796,q)-.073*v
 if(t<1071.87){
  c.save();c.beginPath();c.rect(48,0,1824,884);c.clip()
  local(center,mix(462,218,q),s,()=>{
   forwards(t)
   underline(t,-256,69,457,1052.81,1054.34,C,4.46,win(t,1052.81,1058.63,1.16))
  })
  if(t>=1010.74)local(center,660,.933-.107*v,()=>{
   feedback(t)
   underline(t,-238,69,344,1058.03,1059.59,L,4.7,win(t,1058.03,1062.74,.82))
  })
  c.restore()
  // The lecturer wipes the old comparisons on the adjacent board
  // in a few horizontal passes before going back to the lectern.
  if(t>1062.69){
    for(let i=0;i<8;i++){
     const y=i*110,a=1062.69+i*.957
     const x=E(t,a,a+2)*1032
     if(x>.01)box(i%2?1872-x:840,y,x,111,'#000')
    }
  }
 }
 if(t>=1042.52){
   const x=mix(428,960,z),y=mix(444,468,z)
   single(t,x,y,mix(.48,1.117,z),E(t,1043.71,1048.23))
 }
}
function draw(t){
 if(t<970.05){
  pdp(t)
  const u=E(t,960.78,968.37)
  single(t,960,mix(503,466,u),1.075+.042*u)
  return
 }
 return enter(t,971.95,976.74,()=>single(t,960,466,1.117),compare)
}
module.exports={init,draw,forwards,feedback,single,unit}
