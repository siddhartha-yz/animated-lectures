// First ten 60-digit rows reprojected in lecture 4, pp.2,5,7,8.
const bits=[
 '000000000000000001001001000000000000000000100001000101000000',
 '000101000000000000000000000100000000010000000000000100000110',
 '000010000000000000001000000000001000010000010000000000000000',
 '000010000001000000000001000000000000000000000000010000000000',
 '000000010001000000100000010010000000000001000000001000000000',
 '000100100001010100000011000010000000000001000000000000000000',
 '000000000000000000000000010100000010000000000000100010100001',
 '100000000010000000000000000000000000000000000000000000000000',
 '010000000000000100000000000000000100001000000000110110000000',
 '101000101000000000000000000000000000100010100000100001000000',
]
const {c,K,W,local,gold,green,aqua,lav,box,disk,ring,mark,load,ink,line,label}=require('./a-pen.cjs')
async function init(){
 await load({fc0:['0',aqua],fc1:['1',gold]})
}
function coin(x,y,radius,side=0){
 const co=Math.cos(side*Math.PI),u=Math.abs(co),v=Math.abs(Math.sin(side*Math.PI))
 const front=co>=0,main=front?aqua:gold,dark=front?'#0A293D':'#3C2411'
 local(x,y,radius/100,()=>{
  // Rim width remains visible edge-on.
  const edge=11*v
  for(let j=0;j<3;j++)local(0,edge*(1-j),1,()=>{
   c.scale(1,Math.max(.03,u))
   disk(0,0,99,j===2?dark:main)
  })
  c.translate(0,-edge)
  if(u<.03)return
  c.scale(1,u)
  ring(0,0,96,main,6)
  ring(0,0,77,main,2.7)
  for(let j=0;j<60;j++){
   const a=2*Math.PI*j/60
   const r=j%5===0?81:84
   line(r*Math.sin(a),r*Math.cos(a),90*Math.sin(a),90*Math.cos(a),main,2.3)
  }
  label(front?'T':'H',0,8,116,main,1,{weight:600})
 })
}
module.exports={init,coin,bits}
