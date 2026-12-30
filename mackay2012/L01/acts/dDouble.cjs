// Chapter 1, Fig 1.15(e). Two different noises, identical 110 syndrome.
// Re-use the lecturer's three chalk faces and the bit positions throughout.
const {c,W,K,Y,C,G,V,B,T,R,E,mix,scope,win,load,mark,at,row,label,disk,ring,box,line,arrow,stroke,brace,along,slant,ink,rgb,pulse,tex,write,arc,hand}=require('./cInk.cjs')
const {loc,centres,orig,pos,rad,circles,tx,other,lab}=require('./dEncode.cjs')
const {words,digits,syn,correct}=require('./dPlot.cjs')
const pilot=require('./pilot.cjs')
const {Path2D,PathOp}=require('@napi-rs/canvas')
const faces=[[1654,116],[1735,793],[1040,793]]
const status=[R,R,G]
function circle(j){const p=new Path2D();p.arc(...centres[j],rad,0,2*Math.PI);p.closePath();return p}
const solution=circle(0).op(circle(1),PathOp.Intersect).op(circle(2),PathOp.Difference)
const rx='1010100',guess=correct(rx)
async function init(){
 await load({dAny:'\\text{Any}',dSingle:['\\text{single flip}',G],dCan:'\\text{can be}',
 dDetected:['\\text{detected}',G],dAnd:'\\text{and}',dCorrect:['\\text{corrected}',G],
 dIf:'\\text{if}',dGt:['{}>1',R],dOccur:'\\text{flip occurs}',dNe:['\\ne',R],
 dBut:'\\text{But}',dWHat:['\\hat{\\boldsymbol s}',R],d1flip:['1\\ \\text{flip}',G],d2flip:['2\\ \\text{flips}',R]})
 if(guess!==other||syn(rx)!==syn('1100101'))throw Error('two errors')
}
function altered(bit,i,x,y,t,s=99){
 const q=E(t,i===2?3249.72:3251.06,i===2?3250.48:3251.89)
 if(i!==2&&i!==6)return tex('w'+bit,x,y,s)
 // Rotate the glyph edge-on about a horizontal axis and resolve it into its complement.
 c.save();c.translate(x,y);c.scale(1,Math.max(.01,Math.abs(Math.cos(Math.PI*q))));c.translate(-x,-y)
 tex((q<.5?'w':'y')+(q<.5?tx[i]:bit),x,y,s)
 c.restore()
}
function pair(t){
 const u=E(t,3245.42,3247.69)
 const back=E(t,3245.59,3246.51)
 const hi=E(t,3253.03,3255.78)
 const swap=E(t,3246.37,3247.02)
 const bad=E(t,3259.37,3261.39)
 // End of the approved example. A clipped hold keeps the right diagram static as the left rows move.
 if(u<1){
  c.save();c.beginPath();c.rect(937,0,983,899);c.clip()
  scope(1-u,()=>pilot.draw(174));c.restore()
 }
 scope(u,()=>{
   for(const [j,xy] of centres.entries()){
    disk(...xy,rad,rgb(orig[j],status[j],hi),.083+.064*hi)
   }
   const mark=E(t,3254.39,3256.19)
   scope(mark,()=>{c.fillStyle='#FFDA4C';c.fill(solution)})
   for(const j of [0,2,1]){
     ring(...centres[j],rad,rgb(orig[j],status[j],hi),4.8+5*hi)
     pilot.drawSmile(...faces[j],46,j===2,status[j],E(t,3252.67+j*.37,3253.53+j*.37))
   }
   for(const i of digits){
    altered(rx[i],i,...pos[i],t,102)
    if(i===1)tex('k0',...pos[i],102,mark)
   }
   ink('M 1543 359 L 1569 343 M 1556 335 L 1557 366 M 1543 343 L 1569 360',K,4.8,E(t,3255.61,3256.28))
 })
 const y=mix(219,345,u)
 scope(1-u,()=>{
   lab('tcap',453,t);lab('scap',718,t)
   for(const i of digits){
     tex((i===1?'g':i<4?'w':'v')+tx[i],loc(i),453,99)
     if(i<4)tex('g'+tx[i],loc(i),718,99)
   }
   arrow(loc(1),275,loc(1),394,G,4.4,1-back,15)
   brace(425,526,301,41,G)
   ink('M 249 778 Q 416 785 586 775',G,4.4)
 })
 lab('r',y,t)
 scope(u,()=>lab('t',121,t))
 for(const i of digits){
   const x=loc(i)
   if(i===1){
    c.save();c.translate(x,y);c.scale(1,Math.max(.008,Math.abs(Math.cos(Math.PI*swap))));c.translate(-x,-y)
    tex(swap<.5?'y1':'w0',x,y,99)
    c.restore()
    tex('y0',x,y,99,hi)
   }else altered(rx[i],i,x,y,t)
   if(u>0)tex((i<4?'w':'v')+tx[i],x,121,99,u)
   if([2,6].includes(i)){
    const h=E(t,i===2?3249.42:3250.76,i===2?3250.16:3251.66)
    along(x,179,x,285,h,Y,4,1,14)
   }
 }
 const a=E(t,3255.97,3257.12)
 along(loc(1),398,loc(1),510,a,Y,4,1,14)
 const yt=566
 lab('tcap',yt,t,3255.86,3256.86)
 for(const i of digits){
  const x=loc(i),sel=[1,2,6].includes(i)
  write((i===1?'y':i<4?'w':'v')+guess[i],x,yt,99,t,3256.21+.16*i,3256.71+.16*i)
  if(sel){
    const j=[1,2,6].indexOf(i)
    const p=E(t,3259.41+.54*j,3260.03+.54*j)
    tex('r'+guess[i],x,yt,99,p)
    along(x-25,yt+54,x+25,yt+54,p,R,5)
    along(x-25,70,x+25,70,p,R,4)
  }
 }
 if(bad>0){
   brace(425,650,301*bad,32,R,bad)
   mark('dWHat',143,777,86,t,3261.04,3261.91)
   write('eq',219,787,79,t,3261.29,3261.97)
   for(let i=0;i<4;i++)write((i===1||i===2?'r':'w')+guess[i],loc(i),787,99,t,3261.73+i*.31,3262.19+i*.31)
 }
}
function miniature(t,two){
 const when=two?3292.51:3266.36, y=two?646:226
 const show=E(t,when,when+1.27),reveal=two?E(t,3298.14,3302.01):E(t,3271.82,3274.06)
 const out=two?guess:tx,received=two?rx:'1100101'
 const q=two?win(t,3320.04,3322.97,.54):win(t,3314.02,3319.59,.66)
 scope(show,()=>{
  // Both received patterns have the same three checks.
  for(let j=0;j<3;j++)pilot.drawSmile(1288+116*j,y-138,37,j===2,status[j],E(t,when+.43+j*.17,when+1.34+j*.17))
  for(const i of digits){
   const x=1191+66*i+(i>=4?24:0)
   tex((tx[i]===received[i]?'w':'y')+received[i],x,y-26,78)
   const err=tx[i]!==out[i]
   if(q&&tx[i]!==received[i])line(x-18,y-67,x+18,y-67,Y,4.3,q)
   if(i===1)along(x,y+21,x,y+82,reveal,two?R:G,4,1,13)
   tex((err?'r':i===1?'g':i<4?'w':'v')+out[i],x,y+139,78,reveal)
   if(err)line(x-21,y+181,x+21,y+181,R,4.2,reveal)
  }
  tex('r',1033,y-26,71);tex('eq',1112,y-26,69)
  tex('tcap',1033,y+128,71,reveal);tex('eq',1112,y+139,69,reveal)
 })
}
function chalk(t){
 miniature(t,false);miniature(t,true)
 row(t,505,140,77,[['dAny',3274.39,3275.82],['dSingle',3275.7,3278.31]],.25)
 row(t,505,253,68,[['dCan',3278.55,3280.22],['dDetected',3280.31,3283.92]],.25)
 row(t,505,364,69,[['dAnd',3283.84,3284.78],['dCorrect',3284.68,3287.94]],.25)
 row(t,500,563,63,[['dBut',3289.94,3291.45],['dIf',3291.69,3293.42],['dGt',3293.81,3295.78],['dOccur',3295.95,3301.22]],.22)
 along(248,729,371,729,E(t,3301.58,3303.73),W,4.1,1,15)
 mark('dWHat',464,718,95,t,3303.64,3305.73)
 mark('dNe',581,729,92,t,3306.13,3307.79)
 write('s',702,729,97,t,3308.04,3309.69)
 slant(513,436,507,t,3314.4,3316.84,G,1-E(t,3319.16,3319.97))
 slant(585,815,354,t,3320.35,3321.97,R)
}
function draw(t){
 if(t<3265.09)pair(t)
 else if(t<3272.92){
  for(let side=0;side<2;side++){
   const keep=1-(side?E(t,3265.09,3266.38):E(t,3268.91,3272.92))
   scope(keep,()=>{c.beginPath();c.rect(side*940,0,side?980:940,890);c.clip();pair(t)})
  }
 }
 if(t>=3265.98)scope(1-E(t,3322.23,3323.86),()=>chalk(t))
}
module.exports={init,draw}
