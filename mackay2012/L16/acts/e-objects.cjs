// Recall the two objects from L15 at 2019.67 and 3204 seconds.
// Same shapes as L15/acts/c-produce.cjs, no label assigned to either class.
const {c,E,scope,ink}=require('./ink.cjs'),{Path2D}=require('@napi-rs/canvas')
function local(x,y,s,f,angle=0){
 if(s<.0001)return
 c.save();c.translate(x,y);c.scale(s,s);if(angle)c.rotate(angle)
 f()
 c.restore()
}
function shape(d,fill,col,width=3,p=1,u=1){
 if(u<=.001||p<=.001)return
 const path=new Path2D(d)
 scope(u,()=>{
  if(fill&&p>.19)scope(E(p,.19,1),()=>{c.fillStyle=fill;c.fill(path)})
  if(col&&width>0){
   c.lineJoin=c.lineCap='round';c.lineWidth=width;c.strokeStyle=col
   c.stroke(p>=.99999?path:path.trim(0,p,false))
  }
 })
}
function raisin(k,x,y,z=1){
 local(x,y,z,()=>{
  shape('M-92 -11 C-98 -22 -92 -38 -70 -50 Q-38 -80 -16 -63 Q-2 -82 22 -65 Q49 -78 68 -54 Q92 -50 92 -21 Q105 12 84 27 Q75 46 61 48 Q52 68 14 60 Q-13 79 -25 56 Q-62 63 -76 47 Q-98 33 -92 -11 Z','#72314C','#FFBB9A',3.8,E(k,0,.55))
  const veins=[
  'M-81 -14 Q-66 -46 -43 -49 Q-60 -30 -49 -11 Q-64 -2 -65 19',
  'M-51 35 Q-23 20 -39 1 C-49 -11 -36 -27 -32 -50',
  'M-23 -48 Q-7 -48 -1 -35 Q22 -24 6 -3 Q-7 -5 -18 8 Q1 21 -4 45',
  'M51 -46 Q28 -31 38 -18 Q23 9 15 18 Q5 42 26 35',
  'M67 -31 Q43 -12 63 -5 Q75 9 52 26 Q44 50 23 52',
  'M74 -13 Q91 7 77 16',
  'M-72 22 Q-51 7 -54 1 Q-40 6 -50 27',
  'M-30 45 Q-5 35 -18 22']
  for(let [i,d] of veins.entries()){
   ink(d,i%2===0?'#AD5065':'#461E38',i%2===0?10.13:7.86,E(k,.26+.036*i,.79+.023*i))
   ink(d,i%2===0?'#F69378':'#BB5A5D',2.83,E(k,.31+.042*i,.85+.014*i))
  }
  ink('M-44 -57 L-29 -61 M-17 -47 Q-5 -43 -5 -32 M-66 -6 L-74 3 M32 22 L42 -2 M43 -31 L50 -39','#FFD89F',5.05,E(k,.59,1))
 },-.263)
}
function pebble(k,x,y,z=1){
 local(x,y,z,()=>{
   shape('M-99 22 Q-104 -16 -83 -38 Q-53 -63 -20 -70 Q19 -77 46 -59 Q103 -17 97 21 Q93 55 37 61 Q-61 80 -94 46 Q-99 34 -99 22 Z','#8F9EBA','#E1E0EE',3.59,E(k,0,.65))
   shape('M-97 23 Q-92 48 -36 32 Q9 38 56 16 Q82 13 88 -4 Q104 32 77 43 Q57 64 -33 64 Q-83 61 -97 39 Z','#465978',null,0,E(k,.5,.81))
   shape('M-79 -31 C-42 -58 -20 -71 9 -63 L45 -43 L3 -41 L-31 -23 L-69 -14 Z','#C7D4E5',null,0,E(k,.48,.795))
   ink('M-73 54 Q-62 45 -64 26 L-41 8 Q-35 -20 1 -23 L21 -42 L45 -48 M-66 54 Q-54 48 -51 24','#D9E9F4',4.25,E(k,.54,.898))
   ink('M-13 11 L-2 13 M23 16 L26 14 M22 -18 L26 -19 M59 -8 L67 -11 M32 47 L37 44','#6B7692',3.12,E(k,.68,.98))
 },.076)
}
module.exports={raisin,pebble}
